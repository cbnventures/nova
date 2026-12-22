import { fail } from 'node:assert/strict';
import {
  existsSync,
  mkdtempSync,
  realpathSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { checkScaffolds } from '../check-scaffolds.mjs';

let temporaryDirectory = '';
let stoppedEngines = /** @type {unknown[]} */ ([]);

/**
 * Tests - Check Scaffolds - Owned Engine.
 *
 * A Docker engine the check reports it started itself, so teardown must
 * stop exactly this engine.
 *
 * @since 0.0.0
 */
const ownedEngine = {
  label: 'Colima',
  stopArgs: ['stop'],
  stopCommand: 'colima',
};

/**
 * Tests - Check Scaffolds - Failing Runner.
 *
 * A runner whose Nova build step fails, so tests can check what the
 * scaffold check leaves behind after an early failure.
 *
 * @param {string} message - Message.
 *
 * @returns {import('../lib/scaffold-commands.mjs').LibScaffoldCommandsRunner}
 *
 * @since 0.0.0
 */
function failingRunner(message) {
  return {
    attempt: () => fail(message),
    discard: () => undefined,
    read: () => fail(message),
    run: () => fail(message),
  };
}

/**
 * Tests - Check Scaffolds - Written.
 *
 * Joins everything written to one mocked output stream.
 * The global setup replaces both streams with spies.
 *
 * @param {NodeJS.WriteStream} stream - Stream.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function written(stream) {
  return vi.mocked(stream.write).mock.calls.map((call) => String(call[0])).join('');
}

/**
 * Tests - Check Scaffolds - Check Scaffolds.
 *
 * Checks the scaffold check's teardown contract: the temporary directory is
 * removed and only a Docker engine it started is stopped, even on failure.
 *
 * @since 0.0.0
 */
describe('Check scaffolds', () => {
  beforeEach(() => {
    temporaryDirectory = realpathSync(mkdtempSync(join(tmpdir(), 'nova-check-scaffolds-')));
    stoppedEngines = [];

    vi.stubEnv('GRADLE_OPTS', '');

    return;
  });

  afterEach(() => {
    vi.unstubAllEnvs();

    rmSync(temporaryDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('removes the temporary directory and stops its own engine when the build fails', async () => {
    await expect(checkScaffolds({
      createTemporaryDirectory: () => temporaryDirectory,
      ensureDockerEngine: () => ({
        available: true,
        startedEngine: ownedEngine,
      }),
      repositoryDirectory: temporaryDirectory,
      runner: failingRunner('nova build failed'),
      stopDockerEngine: (startedEngine) => {
        stoppedEngines.push(startedEngine);

        return;
      },
    })).rejects.toThrow('nova build failed');

    expect(existsSync(temporaryDirectory)).toBe(false);

    expect(stoppedEngines).toEqual([ownedEngine]);

    expect(process.env['GRADLE_OPTS']).toBe('-Dorg.gradle.daemon=false');

    return;
  });

  it('passes an engine it did not start to teardown as not owned', async () => {
    await expect(checkScaffolds({
      createTemporaryDirectory: () => temporaryDirectory,
      ensureDockerEngine: () => ({
        available: false,
        startedEngine: undefined,
      }),
      repositoryDirectory: temporaryDirectory,
      runner: failingRunner('nova build failed'),
      stopDockerEngine: (startedEngine) => {
        stoppedEngines.push(startedEngine);

        return;
      },
    })).rejects.toThrow('nova build failed');

    expect(stoppedEngines).toEqual([undefined]);

    return;
  });

  it('skips engine teardown when no engine check completed', async () => {
    await expect(checkScaffolds({
      createTemporaryDirectory: () => temporaryDirectory,
      ensureDockerEngine: () => fail('docker probe crashed'),
      repositoryDirectory: temporaryDirectory,
      runner: failingRunner('unused'),
      stopDockerEngine: (startedEngine) => {
        stoppedEngines.push(startedEngine);

        return;
      },
    })).rejects.toThrow('docker probe crashed');

    expect(stoppedEngines).toEqual([]);

    expect(existsSync(temporaryDirectory)).toBe(false);

    return;
  });

  it('keeps the primary error and reports a cleanup failure separately', async () => {
    await expect(checkScaffolds({
      createTemporaryDirectory: () => temporaryDirectory,
      ensureDockerEngine: () => ({
        available: true,
        startedEngine: ownedEngine,
      }),
      removeTemporaryDirectory: () => fail('EBUSY: directory in use'),
      repositoryDirectory: temporaryDirectory,
      runner: failingRunner('nova build failed'),
      stopDockerEngine: () => fail('colima stop timed out'),
    })).rejects.toThrow('nova build failed');

    expect(written(process.stderr)).toBe([
      'Scaffold cleanup also failed without replacing the primary error: EBUSY: directory in use\n',
      'Scaffold cleanup also failed without replacing the primary error: colima stop timed out\n',
    ].join(''));

    return;
  });

  return;
});
