import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  copyStyles,
  failureMessage,
  resolveStylePaths,
} from '../copy-styles.mjs';
import { writeFixtureFile } from './lib/fixtures/generated-project.mjs';

let packageDirectory = '';
let closeWatcher = /** @type {(() => Promise<void>) | undefined} */ (undefined);

/**
 * Tests - Copy Styles - Wait Until.
 *
 * Polls a condition until it holds or two seconds pass, so watcher tests
 * do not depend on file-system event timing.
 *
 * @param {() => boolean} condition           - Condition.
 * @param {number}        [attemptsRemaining] - Attempts remaining.
 *
 * @returns {Promise<boolean>}
 *
 * @since 0.0.0
 */
async function waitUntil(condition, attemptsRemaining = 100) {
  if (condition() === true || attemptsRemaining <= 1) {
    return condition();
  }

  await delay(20);

  return waitUntil(condition, attemptsRemaining - 1);
}

/**
 * Tests - Copy Styles - Written.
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
 * Tests - Copy Styles - Copy Styles.
 *
 * Runs the preset style copy against a package fixture under the system
 * temporary directory, once and with a real file watcher.
 *
 * @since 0.0.0
 */
describe('Copy styles', () => {
  beforeEach(() => {
    packageDirectory = realpathSync(mkdtempSync(join(tmpdir(), 'nova-copy-styles-')));

    writeFixtureFile(join(packageDirectory, 'src', 'styles', 'base.css'), 'body {}\n');
    writeFixtureFile(join(packageDirectory, 'src', 'styles', 'presets', 'foundry.css'), '.foundry {}\n');

    return;
  });

  afterEach(async () => {
    if (closeWatcher !== undefined) {
      await closeWatcher();

      closeWatcher = undefined;
    }

    rmSync(packageDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('resolves every folder from the package directory', () => {
    expect(resolveStylePaths(packageDirectory)).toEqual({
      backup: join(packageDirectory, 'build', '.styles-old'),
      build: join(packageDirectory, 'build'),
      dest: join(packageDirectory, 'build', 'styles'),
      root: packageDirectory,
      src: join(packageDirectory, 'src', 'styles'),
      staging: join(packageDirectory, 'build', '.styles-new'),
    });

    return;
  });

  it('copies the nested styles tree into build/styles', async () => {
    await expect(copyStyles({ cwd: packageDirectory })).resolves.toBeUndefined();

    expect(readFileSync(join(packageDirectory, 'build', 'styles', 'base.css'), 'utf-8')).toBe('body {}\n');

    expect(readFileSync(join(packageDirectory, 'build', 'styles', 'presets', 'foundry.css'), 'utf-8')).toBe('.foundry {}\n');

    return;
  });

  it('replaces the previous build and leaves no staging or backup folder', async () => {
    writeFixtureFile(join(packageDirectory, 'build', 'styles', 'removed.css'), '.removed {}\n');
    writeFixtureFile(join(packageDirectory, 'build', '.styles-new', 'partial.css'), '');
    writeFixtureFile(join(packageDirectory, 'build', '.styles-old', 'stale.css'), '');

    await copyStyles({ cwd: packageDirectory });

    expect(existsSync(join(packageDirectory, 'build', 'styles', 'removed.css'))).toBe(false);

    expect(existsSync(join(packageDirectory, 'build', 'styles', 'base.css'))).toBe(true);

    expect(existsSync(join(packageDirectory, 'build', '.styles-new'))).toBe(false);

    expect(existsSync(join(packageDirectory, 'build', '.styles-old'))).toBe(false);

    return;
  });

  it('fails when the package has no styles source', async () => {
    rmSync(join(packageDirectory, 'src'), {
      force: true,
      recursive: true,
    });

    await expect(copyStyles({ cwd: packageDirectory })).rejects.toThrow('ENOENT');

    return;
  });

  it('mirrors added, changed, and removed files and folders in watch mode', async () => {
    const watcher = await copyStyles({
      cwd: packageDirectory,
      watch: true,
    });
    const srcDirectory = join(packageDirectory, 'src', 'styles');
    const destDirectory = join(packageDirectory, 'build', 'styles');

    if (watcher === undefined) {
      throw new Error('Watch mode should return the watcher.');
    }

    closeWatcher = () => watcher.close();

    await new Promise((resolveReady) => {
      watcher.on('ready', resolveReady);

      return;
    });

    writeFixtureFile(join(srcDirectory, 'added.css'), '.added {}\n');

    expect(await waitUntil(() => existsSync(join(destDirectory, 'added.css')))).toBe(true);

    writeFixtureFile(join(srcDirectory, 'base.css'), 'body { margin: 0; }\n');

    expect(await waitUntil(() => readFileSync(join(destDirectory, 'base.css'), 'utf-8') === 'body { margin: 0; }\n')).toBe(true);

    rmSync(join(srcDirectory, 'added.css'));

    expect(await waitUntil(() => existsSync(join(destDirectory, 'added.css')) === false)).toBe(true);

    mkdirSync(join(srcDirectory, 'themes'));

    expect(await waitUntil(() => existsSync(join(destDirectory, 'themes')))).toBe(true);

    rmSync(join(srcDirectory, 'presets'), {
      force: true,
      recursive: true,
    });

    expect(await waitUntil(() => existsSync(join(destDirectory, 'presets')) === false)).toBe(true);

    const output = written(process.stdout);

    expect(output).toContain('[copy-styles:watch] ready - watching src/styles\n');

    expect(output).toContain('[copy-styles:watch] add: added.css\n');

    expect(output).toContain('[copy-styles:watch] change: base.css\n');

    expect(output).toContain('[copy-styles:watch] unlink: added.css\n');

    expect(output).toContain('[copy-styles:watch] addDir: themes\n');

    expect(output).toContain('[copy-styles:watch] unlinkDir: presets\n');

    return;
  });

  it('reports watcher errors on stderr without stopping', async () => {
    const watcher = await copyStyles({
      cwd: packageDirectory,
      watch: true,
    });

    if (watcher === undefined) {
      throw new Error('Watch mode should return the watcher.');
    }

    closeWatcher = () => watcher.close();

    watcher.emit('error', new Error('EMFILE: too many open files'));

    expect(written(process.stderr)).toBe('[copy-styles:watch] error: Error: EMFILE: too many open files\n');

    return;
  });

  it('names the failed package script for one-shot and watch runs', () => {
    expect(failureMessage(new Error('boom'), false)).toBe('build:copy-styles failed: Error: boom\n');

    expect(failureMessage(new Error('boom'), true)).toBe('dev:watch-styles failed: Error: boom\n');

    return;
  });

  return;
});
