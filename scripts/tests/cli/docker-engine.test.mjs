import {
  execFileSync,
  spawnSync,
} from 'node:child_process';
import { existsSync } from 'node:fs';

import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  ensureDockerEngine,
  stopDockerEngine,
} from '../../lib/docker-engine.mjs';

vi.mock('node:child_process');
vi.mock('node:fs');

let engineRunning = false;
let engineProcessRunning = false;
let launcherStarted = false;
let stopCommands = /** @type {string[]} */ ([]);

/**
 * Tests - CLI - Docker Engine - Spawn Result.
 *
 * Creates the complete result shape returned by spawnSync while keeping each
 * test focused on the status, stdout, and launch error used by the production probe.
 *
 * @param {number | null} status   - Status.
 * @param {Error}         [error]  - Error.
 * @param {string}        [stdout] - Stdout.
 * @param {string}        [stderr] - Stderr.
 *
 * @returns {ReturnType<typeof spawnSync>}
 *
 * @since 0.0.0
 */
function spawnResult(status, error, stdout = '', stderr = '') {
  const result = {
    pid: 1,
    output: [
      null,
      stdout,
      stderr,
    ],
    signal: null,
    status,
    stderr,
    stdout,
  };

  if (error === undefined) {
    return result;
  }

  return {
    ...result,
    error,
  };
}

/**
 * Tests - CLI - Docker Engine - Configure Commands.
 *
 * Models installed command-line tools without relying on POSIX executable
 * permissions, shebangs, or symlinks that Windows cannot execute.
 *
 * @param {object}  options                           - Options.
 * @param {boolean} [options.colimaInstalled]         - Colima installed.
 * @param {string}  [options.colimaStoppedStderr]     - Colima stopped stderr.
 * @param {string}  options.context                   - Context.
 * @param {boolean} [options.dockerDesktopInstalled]  - Docker desktop installed.
 * @param {boolean} options.dockerInstalled           - Docker installed.
 * @param {boolean} [options.engineAlreadyRunning]    - Engine already running.
 * @param {number}  [options.infoReadyAfterCalls]     - Info ready after calls.
 * @param {boolean} [options.orbstackInstalled]       - Orbstack installed.
 * @param {boolean} [options.probeUnknown]            - Probe unknown.
 * @param {boolean} [options.probeRefusedBeforeLaunch] - Probe refused before launch.
 * @param {boolean} [options.rancherInstalled]        - Rancher installed.
 * @param {boolean} options.running                   - Running.
 * @param {number}  [options.startExitCode]           - Start exit code.
 * @param {number}  [options.stopExitCode]            - Stop exit code.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function configureCommands(options) {
  engineRunning = options['running'];
  engineProcessRunning = options['engineAlreadyRunning'] ?? options['running'];
  launcherStarted = false;
  stopCommands = [];
  let infoCalls = 0;

  vi.mocked(existsSync).mockImplementation((targetPath) => {
    return targetPath === '/Applications/Docker.app' && options['dockerDesktopInstalled'] === true;
  });

  vi.mocked(spawnSync).mockImplementation((command, args = []) => {
    if (command === 'docker' && args[0] === '--version') {
      if (options['dockerInstalled'] === true) {
        return spawnResult(0);
      }

      return spawnResult(null, new Error('docker missing'));
    }

    if (command === 'colima' && args[0] === '--version') {
      if (options['colimaInstalled'] === true) {
        return spawnResult(0);
      }

      return spawnResult(null, new Error('colima missing'));
    }

    if (command === 'orbctl' && args[0] === '--version') {
      if (options['orbstackInstalled'] === true) {
        return spawnResult(0);
      }

      return spawnResult(null, new Error('orbctl missing'));
    }

    if (command === 'rdctl' && args[0] === '--version') {
      if (options['rancherInstalled'] === true) {
        return spawnResult(0);
      }

      return spawnResult(null, new Error('rdctl missing'));
    }

    const commandLine = `${String(command)} ${args.join(' ')}`;

    if (
      [
        'colima status',
        'orbctl status',
        'rdctl api /v1/backend_state',
        'osascript -e application "Docker" is running',
      ].includes(commandLine) === true
    ) {
      if (options['probeUnknown'] === true) {
        return spawnResult(null, new Error('probe failed'));
      }

      if (options['probeRefusedBeforeLaunch'] === true && launcherStarted === false) {
        return spawnResult(1, undefined, '', 'Error: connection refused');
      }

      if (commandLine === 'orbctl status') {
        return spawnResult(0, undefined, (engineProcessRunning === true) ? 'Running\n' : 'Stopped\n');
      }

      if (commandLine === 'osascript -e application "Docker" is running') {
        return spawnResult(0, undefined, (engineProcessRunning === true) ? 'true\n' : 'false\n');
      }

      if (engineProcessRunning === true) {
        return spawnResult(0);
      }

      if (commandLine === 'colima status') {
        return spawnResult(1, undefined, '', options['colimaStoppedStderr'] ?? 'FATA[0000] colima is not running\n');
      }

      return spawnResult(1, undefined, '', 'Error: connection refused');
    }

    if (
      [
        'colima start',
        'orbctl start',
        'rdctl start',
        'open -a Docker',
      ].includes(commandLine) === true
    ) {
      const startExitCode = options['startExitCode'] ?? 0;

      engineProcessRunning = true;
      launcherStarted = true;

      if (startExitCode === 0) {
        engineRunning = true;
      }

      return spawnResult(startExitCode);
    }

    if (
      [
        'colima stop',
        'orbctl stop',
        'rdctl shutdown',
        'osascript -e quit app "Docker"',
      ].includes(commandLine) === true
    ) {
      const stopExitCode = options['stopExitCode'] ?? 0;

      stopCommands.push(commandLine);

      if (stopExitCode === 0) {
        engineRunning = false;
        engineProcessRunning = false;
      }

      return spawnResult(stopExitCode);
    }

    return spawnResult(1, new Error(`unexpected command: ${String(command)}`));
  });

  vi.mocked(execFileSync).mockImplementation((command, args = []) => {
    if (command === 'docker' && args[0] === 'context') {
      return options['context'];
    }

    if (command === 'docker' && args[0] === 'info') {
      infoCalls += 1;

      const delayedReady = options['infoReadyAfterCalls'] !== undefined && infoCalls >= options['infoReadyAfterCalls'];

      if (engineRunning === true || delayedReady === true) {
        engineRunning = true;

        return '';
      }
    }

    throw new Error(`unavailable command: ${String(command)}`);
  });

  return;
}

/**
 * Tests - CLI - Docker Engine - Docker Engine Startup.
 *
 * Verifies scaffold validation distinguishes an absent Docker installation
 * from an installed engine that can be started for container smoke builds.
 *
 * @since 0.0.0
 */
describe('Docker engine startup', () => {
  afterEach(() => {
    vi.resetAllMocks();
    engineRunning = false;
    engineProcessRunning = false;
    launcherStarted = false;
    stopCommands = [];

    return;
  });

  it('allows container-only builds to be skipped when Docker is not installed', () => {
    configureCommands({
      colimaInstalled: false,
      context: '',
      dockerInstalled: false,
      running: false,
    });

    expect(ensureDockerEngine()).toStrictEqual({
      available: false,
      startedEngine: undefined,
    });

    return;
  });

  it('uses an already-running Docker engine without launching or stopping it', () => {
    configureCommands({
      colimaInstalled: false,
      context: 'default',
      dockerInstalled: true,
      running: true,
    });

    const state = ensureDockerEngine();

    expect(state).toStrictEqual({
      available: true,
      startedEngine: undefined,
    });

    expect(launcherStarted).toBe(false);

    stopDockerEngine(state['startedEngine']);

    expect(stopCommands).toStrictEqual([]);

    expect(engineRunning).toBe(true);

    return;
  });

  it('starts and stops Colima when Nova launches it for container smoke builds', () => {
    configureCommands({
      colimaInstalled: true,
      context: 'colima',
      dockerInstalled: true,
      running: false,
    });

    const state = ensureDockerEngine();

    expect(state).toStrictEqual({
      available: true,
      startedEngine: {
        label: 'Colima',
        stopArgs: ['stop'],
        stopCommand: 'colima',
      },
    });

    expect(launcherStarted).toBe(true);

    stopDockerEngine(state['startedEngine']);

    expect(stopCommands).toStrictEqual(['colima stop']);

    expect(engineRunning).toBe(false);

    return;
  });

  it('starts and stops OrbStack when the active context selects it', () => {
    configureCommands({
      context: 'orbstack',
      dockerInstalled: true,
      orbstackInstalled: true,
      running: false,
    });

    const state = ensureDockerEngine();

    expect(state).toStrictEqual({
      available: true,
      startedEngine: {
        label: 'OrbStack',
        stopArgs: ['stop'],
        stopCommand: 'orbctl',
      },
    });

    stopDockerEngine(state['startedEngine']);

    expect(stopCommands).toStrictEqual(['orbctl stop']);

    expect(engineRunning).toBe(false);

    return;
  });

  it('uses Rancher Desktop after a refused status probe without claiming ownership', () => {
    configureCommands({
      context: 'rancher-desktop',
      dockerInstalled: true,
      rancherInstalled: true,
      running: false,
    });

    const state = ensureDockerEngine();

    expect(state).toStrictEqual({
      available: true,
      startedEngine: undefined,
    });

    stopDockerEngine(state['startedEngine']);

    expect(stopCommands).toStrictEqual([]);

    expect(engineRunning).toBe(true);

    return;
  });

  it('starts and quits Docker Desktop on macOS when it is the fallback launcher', () => {
    const platformDescriptor = Object.getOwnPropertyDescriptor(process, 'platform');

    Object.defineProperty(process, 'platform', {
      configurable: true,
      value: 'darwin',
    });

    try {
      configureCommands({
        context: 'default',
        dockerDesktopInstalled: true,
        dockerInstalled: true,
        running: false,
      });

      const state = ensureDockerEngine();

      expect(state).toStrictEqual({
        available: true,
        startedEngine: {
          label: 'Docker Desktop',
          stopArgs: [
            '-e',
            'quit app "Docker"',
          ],
          stopCommand: 'osascript',
        },
      });

      stopDockerEngine(state['startedEngine']);

      expect(stopCommands).toStrictEqual(['osascript -e quit app "Docker"']);

      expect(engineRunning).toBe(false);
    } finally {
      if (platformDescriptor !== undefined) {
        Object.defineProperty(process, 'platform', platformDescriptor);
      }
    }

    return;
  });

  it('throws when stopping a Nova-started Docker engine fails', () => {
    configureCommands({
      colimaInstalled: true,
      context: 'colima',
      dockerInstalled: true,
      running: false,
      stopExitCode: 1,
    });

    const state = ensureDockerEngine();

    expect(() => {
      stopDockerEngine(state['startedEngine']);

      return;
    }).toThrow('Failed to stop Colima (exit code 1).');

    return;
  });

  it('does not claim or quit an already-running Docker Desktop that becomes reachable during startup', () => {
    const platformDescriptor = Object.getOwnPropertyDescriptor(process, 'platform');

    Object.defineProperty(process, 'platform', {
      configurable: true,
      value: 'darwin',
    });

    try {
      configureCommands({
        context: 'default',
        dockerDesktopInstalled: true,
        dockerInstalled: true,
        engineAlreadyRunning: true,
        infoReadyAfterCalls: 2,
        running: false,
      });

      const state = ensureDockerEngine();

      expect(state).toStrictEqual({
        available: true,
        startedEngine: undefined,
      });

      expect(launcherStarted).toBe(false);

      stopDockerEngine(state['startedEngine']);

      expect(stopCommands).toStrictEqual([]);
    } finally {
      if (platformDescriptor !== undefined) {
        Object.defineProperty(process, 'platform', platformDescriptor);
      }
    }

    return;
  });

  it('leaves ownership unset when engine state before launch cannot be confirmed', () => {
    configureCommands({
      colimaInstalled: true,
      context: 'colima',
      dockerInstalled: true,
      probeUnknown: true,
      running: false,
    });

    const state = ensureDockerEngine();

    expect(state).toStrictEqual({
      available: true,
      startedEngine: undefined,
    });

    stopDockerEngine(state['startedEngine']);

    expect(stopCommands).toStrictEqual([]);

    return;
  });

  it.each([
    'colima',
    'rancher-desktop',
  ])('leaves %s running when its launcher fails and Docker becomes reachable', (context) => {
    const isColima = context === 'colima';

    configureCommands({
      colimaInstalled: isColima,
      context,
      dockerInstalled: true,
      infoReadyAfterCalls: 2,
      probeRefusedBeforeLaunch: isColima === false,
      rancherInstalled: isColima === false,
      running: false,
      startExitCode: 1,
    });

    const state = ensureDockerEngine();

    expect(state).toStrictEqual({
      available: true,
      startedEngine: undefined,
    });

    stopDockerEngine(state['startedEngine']);

    expect(stopCommands).toStrictEqual([]);

    return;
  });

  it.each([
    'time="2026-12-11T14:01:51-05:00" level=fatal msg="colima is not running"\n',
    'time="2026-12-11T14:01:51-05:00" level=fatal msg="colima (default) is not running"\n',
  ])('detects non-TTY logfmt stopped status from Colima and stops it on teardown (%s)', (colimaStoppedStderr) => {
    configureCommands({
      colimaInstalled: true,
      colimaStoppedStderr,
      context: 'colima',
      dockerInstalled: true,
      running: false,
    });

    const state = ensureDockerEngine();

    expect(state).toStrictEqual({
      available: true,
      startedEngine: {
        label: 'Colima',
        stopArgs: ['stop'],
        stopCommand: 'colima',
      },
    });

    stopDockerEngine(state['startedEngine']);

    expect(stopCommands).toStrictEqual(['colima stop']);

    return;
  });

  return;
});
