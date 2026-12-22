import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import {
  loadBuiltDockerPackaging,
  verifyGeneratedDockerRuntime,
} from '../../lib/generated-docker-runtime.mjs';
import { dockerRuntimePackageManagers } from '../../lib/scaffold-plan.mjs';
import { createFakeDocker } from './fixtures/fake-docker.mjs';
import { writeFixtureFile } from './fixtures/generated-project.mjs';

/**
 * Tests - Lib - Generated Docker Runtime - Temporary Directory.
 *
 * Options passed to the Docker runtime check in these tests: a short health
 * poll and the fake packaging loader.
 *
 * @typedef {{
 *   healthAttempts: number,
 *   healthPollInterval: number,
 *   loadDockerPackaging: () => ReturnType<typeof fakePackaging>,
 * }} TestsLibGeneratedDockerRuntimeRunOptions
 *
 * @since 0.0.0
 */

let temporaryDirectory = '';
let generatedTargets = /** @type {Array<Record<string, unknown>>} */ ([]);

/**
 * Tests - Lib - Generated Docker Runtime - Nothing Left.
 *
 * The fake engine state after a run that removed every container and image
 * it created.
 *
 * @since 0.0.0
 */
const nothingLeft = {
  builders: [],
  containers: [],
  images: [],
  networks: [],
};

/**
 * Tests - Lib - Generated Docker Runtime - Fake Packaging.
 *
 * Stands in for Nova's Docker packaging runner by recording each target and
 * writing a Dockerfile the fake engine can build.
 *
 * @returns {Promise<import('../../lib/generated-docker-runtime.mjs').LibGeneratedDockerRuntimeDockerPackaging>}
 *
 * @since 0.0.0
 */
async function fakePackaging() {
  return {
    generateForTarget: async (target) => {
      generatedTargets.push(target);

      writeFileSync(join(target['projectDirectory'], 'Dockerfile'), 'FROM scratch\n', 'utf-8');

      return undefined;
    },
  };
}

/**
 * Tests - Lib - Generated Docker Runtime - Run Options.
 *
 * Uses the fake packaging runner and a one-millisecond health poll so the
 * tests stay fast.
 *
 * @param {number} [healthAttempts] - Health attempts.
 *
 * @returns {TestsLibGeneratedDockerRuntimeRunOptions}
 *
 * @since 0.0.0
 */
function runOptions(healthAttempts = 5) {
  return {
    healthAttempts,
    healthPollInterval: 1,
    loadDockerPackaging: fakePackaging,
  };
}

/**
 * Tests - Lib - Generated Docker Runtime - Generated Docker Runtime.
 *
 * Runs the Docker appliance check against an in-memory engine and a fake
 * scaffold, checking project edits, health handling, and cleanup.
 *
 * @since 0.0.0
 */
describe('Generated Docker runtime', () => {
  beforeEach(() => {
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'nova-generated-docker-runtime-'));
    generatedTargets = [];

    return;
  });

  afterEach(() => {
    rmSync(temporaryDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('builds one appliance per package manager and removes every container and image', async () => {
    const fake = createFakeDocker({
      healthSequence: [
        'starting',
        'healthy',
      ],
    });

    await verifyGeneratedDockerRuntime(fake.runner, '/nova/bin/nova.mjs', temporaryDirectory, runOptions());

    expect(fake.scaffolds).toEqual(dockerRuntimePackageManagers.map((runtime) => `docker-runtime-${runtime['label']}-project`));

    for (const runtime of dockerRuntimePackageManagers) {
      const projectDirectory = join(temporaryDirectory, `docker-runtime-${runtime['label']}-project`);
      const rootPackage = JSON.parse(readFileSync(join(projectDirectory, 'package.json'), 'utf-8'));
      const apiPackage = JSON.parse(readFileSync(join(projectDirectory, 'apps', 'api', 'package.json'), 'utf-8'));

      expect(rootPackage['packageManager']).toBe(runtime['packageManager']);

      expect(apiPackage['dependencies']).toEqual({ 'docker-runtime-shared': 'workspace:*' });

      expect(apiPackage['devDependencies']).toEqual({});

      expect(apiPackage['scripts']).toEqual({ build: 'mkdir -p build && cp src/index.js build/index.js' });

      expect(readFileSync(join(projectDirectory, 'packages', 'shared', 'src', 'index.js'), 'utf-8')).toBe('export const healthyResponse = \'healthy\';\n');

      expect(readFileSync(join(projectDirectory, 'apps', 'api', 'src', 'index.js'), 'utf-8')).toContain('import { healthyResponse } from \'docker-runtime-shared\';');
    }

    expect(generatedTargets.map((target) => [
      target['profile'],
      target['workspaceName'],
      target['replaceFile'],
    ])).toEqual(dockerRuntimePackageManagers.map(() => [
      'http-service',
      'api',
      true,
    ]));

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('includes container logs when the appliance turns unhealthy, then cleans up', async () => {
    const fake = createFakeDocker({
      healthSequence: ['unhealthy'],
      logs: 's6-rc: fatal: unable to start api\n',
    });

    await expect(verifyGeneratedDockerRuntime(fake.runner, '/nova/bin/nova.mjs', temporaryDirectory, runOptions())).rejects.toThrow([
      'The generated s6 appliance did not become healthy (status: unhealthy).',
      's6-rc: fatal: unable to start api',
    ].join('\n'));

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('stops waiting after the health attempts run out', async () => {
    const fake = createFakeDocker({ healthSequence: ['starting'] });

    await expect(verifyGeneratedDockerRuntime(fake.runner, '/nova/bin/nova.mjs', temporaryDirectory, runOptions(2))).rejects.toThrow('(status: starting)');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('names the runtime property that the appliance got wrong', async () => {
    const cases = [
      {
        exec: { pidOne: '/init' },
        message: 'The generated container should run s6-svscan as PID 1 after /init hands off; received "/init".',
      },
      {
        exec: { pidOneIdentity: '1234:1234' },
        message: 'The generated s6 supervisor should run as root; received "1234:1234".',
      },
      {
        exec: { serviceIdentity: '0:0' },
        message: 'The generated service should run as 1234:1234; received "0:0".',
      },
      {
        exec: { timezone: 'UTC' },
        message: 'The generated service should observe America/New_York; received "UTC".',
      },
    ];

    for (const testCase of cases) {
      const fake = createFakeDocker({ exec: testCase['exec'] });

      await expect(verifyGeneratedDockerRuntime(fake.runner, '/nova/bin/nova.mjs', temporaryDirectory, runOptions())).rejects.toThrow(testCase['message']);

      expect(fake.leftovers()).toEqual(nothingLeft);
    }

    return;
  });

  it('rejects s6 compatibility or deprecation warnings in the logs', async () => {
    for (const logs of [
      'warning: s6-rc.d/user bundle is in use\n',
      'NOTICE: this option is DEPRECATED\n',
    ]) {
      const fake = createFakeDocker({ logs });

      await expect(verifyGeneratedDockerRuntime(fake.runner, '/nova/bin/nova.mjs', temporaryDirectory, runOptions())).rejects.toThrow('The generated container emitted an s6 compatibility or deprecation warning.');
    }

    return;
  });

  it('requires a clean stop', async () => {
    const fake = createFakeDocker({ exitCode: '137' });

    await expect(verifyGeneratedDockerRuntime(fake.runner, '/nova/bin/nova.mjs', temporaryDirectory, runOptions())).rejects.toThrow('The generated s6 appliance should stop cleanly; received exit code 137.');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('removes the image when the container cannot start', async () => {
    const fake = createFakeDocker({
      failWhen: (args) => (args[0] === 'run') ? 'docker run failed' : undefined,
    });

    await expect(verifyGeneratedDockerRuntime(fake.runner, '/nova/bin/nova.mjs', temporaryDirectory, runOptions())).rejects.toThrow('docker run failed');

    expect(fake.leftovers()).toEqual(nothingLeft);

    return;
  });

  it('loads the Docker packaging runner from the build beside the CLI', async () => {
    const novaDirectory = join(temporaryDirectory, 'nova');

    writeFixtureFile(join(novaDirectory, 'build', 'lib', 'docker-packaging.js'), 'export const Runner = { generateForTarget: async () => \'generated\' };\n');

    const packaging = await loadBuiltDockerPackaging(join(novaDirectory, 'bin', 'nova.mjs'));

    await expect(packaging.generateForTarget({
      profile: 'http-service',
      projectDirectory: temporaryDirectory,
      replaceFile: true,
      workspaceDirectory: temporaryDirectory,
      workspaceName: 'api',
    })).resolves.toBe('generated');

    expect(existsSync(join(novaDirectory, 'bin'))).toBe(false);

    return;
  });

  return;
});
