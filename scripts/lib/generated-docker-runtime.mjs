import {
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

import { readCombinedOutput } from './scaffold-commands.mjs';
import { dockerRuntimePackageManagers } from './scaffold-plan.mjs';

/**
 * Lib - Generated Docker Runtime - Docker Packaging.
 *
 * The part of Nova's built Docker packaging runner this check uses to write
 * the canonical Docker output for one workspace.
 *
 * @typedef {{
 *   generateForTarget: (options: {
 *     profile: string,
 *     projectDirectory: string,
 *     replaceFile: boolean,
 *     workspaceDirectory: string,
 *     workspaceName: string,
 *   }) => Promise<unknown>,
 * }} LibGeneratedDockerRuntimeDockerPackaging
 *
 * @since 0.0.0
 */

/**
 * Lib - Generated Docker Runtime - Load Packaging.
 *
 * Resolves the Docker packaging runner for a Nova CLI path, so tests can pass
 * a double instead of importing Nova's build output.
 *
 * @typedef {(novaCliPath: string) => Promise<LibGeneratedDockerRuntimeDockerPackaging>} LibGeneratedDockerRuntimeLoadPackaging
 *
 * @since 0.0.0
 */

/**
 * Lib - Generated Docker Runtime - Load Built Docker Packaging.
 *
 * Imports the Docker packaging runner from the Nova build next to the CLI
 * entry point, the same output the packed package ships.
 *
 * @param {string} novaCliPath - Nova cli path.
 *
 * @returns {Promise<LibGeneratedDockerRuntimeDockerPackaging>}
 *
 * @since 0.0.0
 */
export async function loadBuiltDockerPackaging(novaCliPath) {
  const dockerPackagingModulePath = join(novaCliPath, '..', '..', 'build', 'lib', 'docker-packaging.js');
  const dockerPackagingModule = await import(pathToFileURL(dockerPackagingModulePath).href);

  return dockerPackagingModule.Runner;
}

/**
 * Lib - Generated Docker Runtime - Verify Generated Docker Runtime.
 *
 * Builds and starts an isolated one-service scaffold so the canonical Docker
 * output is exercised through s6 startup, aggregate health, numeric privilege
 * dropping, timezone propagation, read-only operation, and graceful shutdown.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner                        - Runner.
 * @param {string}                                                      novaCliPath                   - Nova cli path.
 * @param {string}                                                      temporaryDirectory            - Temporary directory.
 * @param {object}                                                      [options]                     - Options.
 * @param {number}                                                      [options.healthAttempts]      - Health attempts.
 * @param {number}                                                      [options.healthPollInterval]  - Health poll interval.
 * @param {LibGeneratedDockerRuntimeLoadPackaging}                      [options.loadDockerPackaging] - Loads Docker packaging.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function verifyGeneratedDockerRuntime(runner, novaCliPath, temporaryDirectory, options = {}) {
  const healthAttempts = options['healthAttempts'] ?? 60;
  const healthPollInterval = options['healthPollInterval'] ?? 1000;
  const loadDockerPackaging = options['loadDockerPackaging'] ?? loadBuiltDockerPackaging;
  const dockerPackaging = await loadDockerPackaging(novaCliPath);

  /**
   * Lib - Generated Docker Runtime - Verify Generated Docker Runtime - Verify Package Manager Runtime.
   *
   * Builds one manager-specific fixture serially so each image proves that an
   * internal workspace dependency remains resolvable in the final appliance.
   *
   * @param {string} runtimePackageManager      - Runtime package manager.
   * @param {string} runtimePackageManagerLabel - Runtime package manager label.
   *
   * @returns {Promise<void>}
   *
   * @since 0.0.0
   */
  const verifyPackageManagerRuntime = async (runtimePackageManager, runtimePackageManagerLabel) => {
    const runtimeProjectName = `docker-runtime-${runtimePackageManagerLabel}-project`;
    const runtimeProjectDirectory = join(temporaryDirectory, runtimeProjectName);
    const runtimeRootPackagePath = join(runtimeProjectDirectory, 'package.json');
    const runtimeSharedDirectory = join(runtimeProjectDirectory, 'packages', 'shared');
    const runtimeSharedPackagePath = join(runtimeSharedDirectory, 'package.json');
    const runtimeSharedSourcePath = join(runtimeSharedDirectory, 'src', 'index.js');
    const runtimeWorkspaceDirectory = join(runtimeProjectDirectory, 'apps', 'api');
    const runtimePackagePath = join(runtimeWorkspaceDirectory, 'package.json');
    const runtimeSourcePath = join(runtimeWorkspaceDirectory, 'src', 'index.js');
    const runtimeImageTag = `nova-scaffold-runtime-${runtimePackageManagerLabel}:${String(process.pid)}`;
    const runtimeContainerName = `nova-scaffold-runtime-${runtimePackageManagerLabel}-${String(process.pid)}`;
    const shellVariableMarker = '$';

    try {
      runner.run(process.execPath, [
        novaCliPath,
        'scaffold',
        'app',
        'expressjs',
        '--docker-image',
        '--non-interactive',
        '--no-install',
        '--name',
        runtimeProjectName,
        '--workspace-name',
        'api',
        '--output',
        `./${runtimeProjectName}`,
      ], temporaryDirectory);

      const runtimeRootPackage = JSON.parse(readFileSync(runtimeRootPackagePath, 'utf-8'));
      const runtimePackage = JSON.parse(readFileSync(runtimePackagePath, 'utf-8'));

      runtimeRootPackage.packageManager = runtimePackageManager;
      runtimePackage.dependencies = {
        'docker-runtime-shared': 'workspace:*',
      };
      runtimePackage.devDependencies = {};
      runtimePackage.scripts = {
        build: 'mkdir -p build && cp src/index.js build/index.js',
      };

      mkdirSync(join(runtimeSharedDirectory, 'src'), { recursive: true });
      writeFileSync(runtimeRootPackagePath, `${JSON.stringify(runtimeRootPackage, null, 2)}\n`, 'utf-8');
      writeFileSync(runtimeSharedPackagePath, `${JSON.stringify({
        name: 'docker-runtime-shared',
        private: true,
        type: 'module',
        version: '0.0.0',
        exports: './src/index.js',
      }, null, 2)}\n`, 'utf-8');
      writeFileSync(runtimeSharedSourcePath, 'export const healthyResponse = \'healthy\';\n', 'utf-8');
      writeFileSync(runtimePackagePath, `${JSON.stringify(runtimePackage, null, 2)}\n`, 'utf-8');
      writeFileSync(runtimeSourcePath, [
        'import { createServer } from \'node:http\';',
        'import { healthyResponse } from \'docker-runtime-shared\';',
        '',
        'const port = Number.parseInt(process.env[\'PORT\'] ?? \'3000\', 10);',
        '',
        'createServer((_request, response) => response.end(healthyResponse)).listen(port, \'0.0.0.0\');',
        '',
      ].join('\n'), 'utf-8');

      await dockerPackaging.generateForTarget({
        profile: 'http-service',
        projectDirectory: runtimeProjectDirectory,
        replaceFile: true,
        workspaceDirectory: runtimeWorkspaceDirectory,
        workspaceName: 'api',
      });

      runner.run('docker', [
        'build',
        '--tag',
        runtimeImageTag,
        '.',
      ], runtimeProjectDirectory);

      runner.run('docker', [
        'run',
        '--detach',
        '--name',
        runtimeContainerName,
        '--health-interval',
        '1s',
        '--health-retries',
        '10',
        '--health-start-period',
        '1s',
        '--health-timeout',
        '3s',
        '--read-only',
        '--tmpfs',
        '/run:rw,exec,nosuid,size=64m',
        '--tmpfs',
        '/tmp:rw,noexec,nosuid,size=64m',
        '--tmpfs',
        '/config:rw,nosuid,size=64m',
        '--env',
        'PGID=1234',
        '--env',
        'PUID=1234',
        '--env',
        'S6_READ_ONLY_ROOT=1',
        '--env',
        'TZ=America/New_York',
        runtimeImageTag,
      ], runtimeProjectDirectory);

      /**
     * Lib - Generated Docker Runtime - Verify Generated Docker Runtime - Wait For Health.
     *
     * Polls the isolated container without hiding a terminal unhealthy state.
     * Bounds startup time so a broken supervision graph fails the smoke test.
     *
     * @param {number} attemptsRemaining - Attempts remaining.
     *
     * @returns {Promise<string>}
     *
     * @since 0.0.0
     */
      const waitForHealth = async (attemptsRemaining) => {
        const currentHealthStatus = runner.read('docker', [
          'inspect',
          '--format',
          '{{.State.Health.Status}}',
          runtimeContainerName,
        ], runtimeProjectDirectory).trim();

        if (
          currentHealthStatus === 'healthy'
          || currentHealthStatus === 'unhealthy'
          || attemptsRemaining <= 1
        ) {
          return currentHealthStatus;
        }

        await wait(healthPollInterval);

        return waitForHealth(attemptsRemaining - 1);
      };
      const healthStatus = await waitForHealth(healthAttempts);

      if (healthStatus !== 'healthy') {
        const containerLogs = readCombinedOutput(runner, 'docker', [
          'logs',
          runtimeContainerName,
        ], runtimeProjectDirectory);

        throw new Error([
          `The generated s6 appliance did not become healthy (status: ${healthStatus}).`,
          containerLogs,
        ].join('\n'));
      }

      const pidOneCommand = runner.read('docker', [
        'exec',
        runtimeContainerName,
        'sh',
        '-c',
        'tr "\\000" " " < /proc/1/cmdline',
      ], runtimeProjectDirectory).trim();
      const pidOneIdentity = runner.read('docker', [
        'exec',
        runtimeContainerName,
        'sh',
        '-c',
        'awk \'/^Uid:/{uid=$2} /^Gid:/{gid=$2} END{print uid ":" gid}\' /proc/1/status',
      ], runtimeProjectDirectory).trim();
      const serviceIdentity = runner.read('docker', [
        'exec',
        runtimeContainerName,
        'sh',
        '-c',
        `service_pid="$(pidof node)"; awk '/^Uid:/{uid=$2} /^Gid:/{gid=$2} END{print uid ":" gid}' "/proc/${shellVariableMarker}{service_pid}/status"`,
      ], runtimeProjectDirectory).trim();
      const effectiveTimezone = runner.read('docker', [
        'exec',
        runtimeContainerName,
        'node',
        '-e',
        'process.stdout.write(Intl.DateTimeFormat().resolvedOptions().timeZone)',
      ], runtimeProjectDirectory).trim();
      const runtimeLogs = readCombinedOutput(runner, 'docker', [
        'logs',
        runtimeContainerName,
      ], runtimeProjectDirectory);

      if (pidOneCommand.includes('s6-svscan') === false) {
        throw new Error(`The generated container should run s6-svscan as PID 1 after /init hands off; received "${pidOneCommand}".`);
      }

      if (pidOneIdentity !== '0:0') {
        throw new Error(`The generated s6 supervisor should run as root; received "${pidOneIdentity}".`);
      }

      if (serviceIdentity !== '1234:1234') {
        throw new Error(`The generated service should run as 1234:1234; received "${serviceIdentity}".`);
      }

      if (effectiveTimezone !== 'America/New_York') {
        throw new Error(`The generated service should observe America/New_York; received "${effectiveTimezone}".`);
      }

      if (runtimeLogs.includes('s6-rc.d/user') === true || runtimeLogs.toLowerCase().includes('deprecated') === true) {
        throw new Error('The generated container emitted an s6 compatibility or deprecation warning.');
      }

      runner.run('docker', [
        'stop',
        '--time',
        '15',
        runtimeContainerName,
      ], runtimeProjectDirectory);

      const exitCode = runner.read('docker', [
        'inspect',
        '--format',
        '{{.State.ExitCode}}',
        runtimeContainerName,
      ], runtimeProjectDirectory).trim();

      if (exitCode !== '0') {
        throw new Error(`The generated s6 appliance should stop cleanly; received exit code ${exitCode}.`);
      }
    } finally {
      runner.discard('docker', [
        'container',
        'rm',
        '--force',
        runtimeContainerName,
      ]);

      runner.discard('docker', [
        'image',
        'rm',
        '--force',
        runtimeImageTag,
      ]);
    }

    return;
  };

  for (const runtime of dockerRuntimePackageManagers) {
    await verifyPackageManagerRuntime(runtime['packageManager'], runtime['label']);
  }

  process.stdout.write('Generated Docker s6 runtime passed.\n');

  return;
}
