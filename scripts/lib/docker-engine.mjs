import {
  execFileSync,
  spawnSync,
} from 'node:child_process';
import { existsSync } from 'node:fs';

import { PATTERN_COLIMA_STOPPED_STATUS } from './regex.mjs';

/**
 * Lib - Docker Engine - Docker Engine Poll Interval.
 *
 * Spaces repeated Docker API readiness probes without busy-waiting during
 * local engine startup.
 *
 * @since 0.0.0
 */
const dockerEnginePollInterval = 1000;

/**
 * Lib - Docker Engine - Docker Engine Probe Timeout.
 *
 * Bounds an individual engine status or readiness probe so a stalled command
 * cannot hold up scaffold validation indefinitely.
 *
 * @since 0.0.0
 */
const dockerEngineProbeTimeout = 10000;

/**
 * Lib - Docker Engine - Docker Engine Launcher Timeout.
 *
 * Gives first-time local VM creation enough time to download, provision, and
 * boot without allowing a broken launcher to block validation indefinitely.
 *
 * @since 0.0.0
 */
const dockerEngineLauncherTimeout = 600000;

/**
 * Lib - Docker Engine - Docker Engine Start Timeout.
 *
 * Bounds both the launcher process and the following Docker API readiness
 * probes so scaffold validation cannot wait forever.
 *
 * @since 0.0.0
 */
const dockerEngineStartTimeout = 180000;

/**
 * Lib - Docker Engine - Docker Engine Stop Timeout.
 *
 * Bounds local engine shutdown during scaffold teardown so a wedged engine
 * cannot hang verification indefinitely.
 *
 * @since 0.0.0
 */
const dockerEngineStopTimeout = 120000;

/**
 * Lib - Docker Engine - Engine Candidate.
 *
 * Describes a local Docker engine launcher, its running-state probe, and the
 * shutdown command used only when Nova positively started it.
 *
 * @typedef {{
 *   label: string,
 *   probeArgs: string[],
 *   probeCommand: string,
 *   probeMode: 'colima-status' | 'orbstack-stdout' | 'osascript-bool' | 'rancher-api',
 *   startArgs: string[],
 *   startCommand: string,
 *   stopArgs: string[],
 *   stopCommand: string,
 * }} LibDockerEngineCandidate
 *
 * @since 0.0.0
 */

/**
 * Lib - Docker Engine - Start Attempt Result.
 *
 * Reports whether the Docker API became reachable during a candidate attempt
 * and whether Nova has positive proof that it started that exact engine.
 *
 * @typedef {{
 *   owned: boolean,
 *   ready: boolean,
 * }} LibDockerEngineStartAttempt
 *
 * @since 0.0.0
 */

/**
 * Lib - Docker Engine - Started Docker Engine.
 *
 * Records the local Docker engine that Nova started so scaffold teardown can
 * stop only that engine and leave pre-existing user engines untouched.
 *
 * @typedef {{
 *   label: string,
 *   stopArgs: string[],
 *   stopCommand: string,
 * }} LibDockerEngineStartedEngine
 *
 * @since 0.0.0
 */

/**
 * Lib - Docker Engine - Docker Engine State.
 *
 * Reports whether a Docker engine is available for container smoke builds and
 * which local engine Nova started, if any.
 *
 * @typedef {{
 *   available: boolean,
 *   startedEngine: LibDockerEngineStartedEngine | undefined,
 * }} LibDockerEngineState
 *
 * @since 0.0.0
 */

/**
 * Lib - Docker Engine - Command Exists.
 *
 * Checks whether an executable can be launched without relying on a
 * platform-specific path lookup command.
 *
 * @param {string} command - Command.
 *
 * @returns {boolean}
 *
 * @since 0.0.0
 */
function commandExists(command) {
  const result = spawnSync(command, ['--version'], {
    stdio: 'ignore',
  });

  return result.error === undefined;
}

/**
 * Lib - Docker Engine - Current Context.
 *
 * Reads the selected Docker context so its matching local engine receives the
 * first startup attempt.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function currentContext() {
  try {
    return execFileSync('docker', [
      'context',
      'show',
    ], {
      encoding: 'utf-8',
    }).trim();
  } catch {
    return '';
  }
}

/**
 * Lib - Docker Engine - Has Docker Engine.
 *
 * Reports whether the Docker CLI can reach its selected engine and request its
 * server version successfully.
 *
 * @returns {boolean}
 *
 * @since 0.0.0
 */
function hasDockerEngine() {
  try {
    execFileSync('docker', [
      'info',
      '--format',
      '{{.ServerVersion}}',
    ], {
      stdio: 'ignore',
      timeout: dockerEngineProbeTimeout,
    });

    return true;
  } catch {
    return false;
  }
}

/**
 * Lib - Docker Engine - Pause.
 *
 * Waits synchronously between engine probes while keeping the scaffold runner
 * itself synchronous.
 *
 * @param {number} duration - Duration.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function pause(duration) {
  const waitBuffer = new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT));

  Atomics.wait(waitBuffer, 0, 0, duration);

  return;
}

/**
 * Lib - Docker Engine - Wait For Docker Engine.
 *
 * Polls the Docker API until the selected engine is ready or the startup
 * deadline expires.
 *
 * @returns {boolean}
 *
 * @since 0.0.0
 */
function waitForDockerEngine() {
  const deadline = Date.now() + dockerEngineStartTimeout;

  while (Date.now() < deadline) {
    if (hasDockerEngine() === true) {
      return true;
    }

    pause(dockerEnginePollInterval);
  }

  return false;
}

/**
 * Lib - Docker Engine - Probe Engine State.
 *
 * Checks whether a specific local Docker engine is already running, confirmed
 * stopped, or in an indeterminate state so Nova never claims ownership of an
 * engine it did not start.
 *
 * @param {LibDockerEngineCandidate} candidate - Candidate.
 *
 * @returns {'running' | 'stopped' | 'unknown'}
 *
 * @since 0.0.0
 */
function probeEngineState(candidate) {
  const result = spawnSync(candidate['probeCommand'], candidate['probeArgs'], {
    encoding: 'utf-8',
    stdio: 'pipe',
    timeout: dockerEngineProbeTimeout,
  });

  if (result.error !== undefined || result.signal !== null) {
    return 'unknown';
  }

  if (candidate['probeMode'] === 'colima-status') {
    if (result.status === 0) {
      return 'running';
    }

    const output = String(result.stderr ?? '').trim();

    return (result.status === 1 && PATTERN_COLIMA_STOPPED_STATUS.test(output) === true) ? 'stopped' : 'unknown';
  }

  if (result.status !== 0) {
    return 'unknown';
  }

  const output = String(result.stdout ?? '').trim().toLowerCase();

  if (candidate['probeMode'] === 'rancher-api') {
    // A live API means the application is already running, even if its VM is stopped.
    return 'running';
  }

  if (candidate['probeMode'] === 'osascript-bool') {
    if (output === 'true') {
      return 'running';
    }

    if (output === 'false') {
      return 'stopped';
    }

    return 'unknown';
  }

  if (output === 'running') {
    return 'running';
  }

  if (output === 'stopped') {
    return 'stopped';
  }

  return 'unknown';
}

/**
 * Lib - Docker Engine - Start Docker Engine.
 *
 * Starts a candidate if needed and requires a successful launch between
 * confirmed stopped and running states before assigning cleanup ownership.
 *
 * @param {LibDockerEngineCandidate} candidate - Candidate.
 *
 * @returns {LibDockerEngineStartAttempt}
 *
 * @since 0.0.0
 */
function startDockerEngine(candidate) {
  const beforeState = probeEngineState(candidate);

  if (beforeState === 'running' && candidate['probeMode'] !== 'rancher-api') {
    process.stdout.write(`${candidate['label']} is already running; waiting for its Docker API...\n`);

    return {
      owned: false,
      ready: waitForDockerEngine(),
    };
  }

  process.stdout.write(`Docker is installed but its API is unavailable; starting ${candidate['label']}...\n`);

  const result = spawnSync(candidate['startCommand'], candidate['startArgs'], {
    stdio: 'inherit',
    timeout: dockerEngineLauncherTimeout,
  });

  if (
    result.status !== 0
    || result.error !== undefined
    || result.signal !== null
  ) {
    return {
      owned: false,
      ready: hasDockerEngine(),
    };
  }

  const ready = waitForDockerEngine();
  const afterState = probeEngineState(candidate);
  const owned = beforeState === 'stopped' && afterState === 'running';

  if (ready === false) {
    if (owned === true) {
      try {
        stopDockerEngine({
          label: candidate['label'],
          stopArgs: candidate['stopArgs'],
          stopCommand: candidate['stopCommand'],
        });
      } catch (cleanupError) {
        const cleanupMessage = (cleanupError instanceof Error) ? cleanupError.message : String(cleanupError);

        process.stderr.write(`Failed to stop ${candidate['label']} after readiness timeout: ${cleanupMessage}\n`);
      }
    }

    return {
      owned: false,
      ready: false,
    };
  }

  return {
    owned,
    ready: true,
  };
}

/**
 * Lib - Docker Engine - Ensure Docker Engine.
 *
 * Uses an already-running Docker engine or starts an installed local engine. A
 * machine without the Docker CLI may skip container-only smoke builds, while
 * an installed but unusable Docker setup fails validation.
 *
 * @returns {LibDockerEngineState}
 *
 * @since 0.0.0
 */
export function ensureDockerEngine() {
  if (commandExists('docker') === false) {
    return {
      available: false,
      startedEngine: undefined,
    };
  }

  if (hasDockerEngine() === true) {
    return {
      available: true,
      startedEngine: undefined,
    };
  }

  const context = currentContext();
  const candidates = /** @type {LibDockerEngineCandidate[]} */ ([]);
  const colimaCandidate = /** @type {LibDockerEngineCandidate} */ ({
    label: 'Colima',
    probeArgs: ['status'],
    probeCommand: 'colima',
    probeMode: 'colima-status',
    startArgs: ['start'],
    startCommand: 'colima',
    stopArgs: ['stop'],
    stopCommand: 'colima',
  });
  const orbstackCandidate = /** @type {LibDockerEngineCandidate} */ ({
    label: 'OrbStack',
    probeArgs: ['status'],
    probeCommand: 'orbctl',
    probeMode: 'orbstack-stdout',
    startArgs: ['start'],
    startCommand: 'orbctl',
    stopArgs: ['stop'],
    stopCommand: 'orbctl',
  });
  const rancherCandidate = /** @type {LibDockerEngineCandidate} */ ({
    label: 'Rancher Desktop',
    probeArgs: [
      'api',
      '/v1/backend_state',
    ],
    probeCommand: 'rdctl',
    probeMode: 'rancher-api',
    startArgs: ['start'],
    startCommand: 'rdctl',
    stopArgs: ['shutdown'],
    stopCommand: 'rdctl',
  });
  const dockerDesktopCandidate = /** @type {LibDockerEngineCandidate} */ ({
    label: 'Docker Desktop',
    probeArgs: [
      '-e',
      'application "Docker" is running',
    ],
    probeCommand: 'osascript',
    probeMode: 'osascript-bool',
    startArgs: [
      '-a',
      'Docker',
    ],
    startCommand: 'open',
    stopArgs: [
      '-e',
      'quit app "Docker"',
    ],
    stopCommand: 'osascript',
  });

  if (context === 'colima' && commandExists('colima') === true) {
    candidates.push(colimaCandidate);
  }

  if (context === 'orbstack' && commandExists('orbctl') === true) {
    candidates.push(orbstackCandidate);
  }

  if (context === 'rancher-desktop' && commandExists('rdctl') === true) {
    candidates.push(rancherCandidate);
  }

  if (process.platform === 'darwin' && existsSync('/Applications/Docker.app') === true) {
    candidates.push(dockerDesktopCandidate);
  }

  if (context !== 'colima' && commandExists('colima') === true) {
    candidates.push(colimaCandidate);
  }

  if (context !== 'orbstack' && commandExists('orbctl') === true) {
    candidates.push(orbstackCandidate);
  }

  if (context !== 'rancher-desktop' && commandExists('rdctl') === true) {
    candidates.push(rancherCandidate);
  }

  for (const candidate of candidates) {
    const attempt = startDockerEngine(candidate);

    if (attempt['ready'] === true) {
      return {
        available: true,
        startedEngine: (attempt['owned'] === true) ? {
          label: candidate['label'],
          stopArgs: candidate['stopArgs'],
          stopCommand: candidate['stopCommand'],
        } : undefined,
      };
    }
  }

  throw new Error([
    'Docker is installed, but Nova could not start or reach a local Docker engine.',
    'Start the engine configured for the current Docker context, then rerun "npm run check:scaffolds".',
  ].join('\n'));
}

/**
 * Lib - Docker Engine - Stop Docker Engine.
 *
 * Stops the local Docker engine that Nova started for scaffold validation.
 * Pre-existing engines are left running because no started engine is recorded.
 *
 * @param {LibDockerEngineStartedEngine | undefined} startedEngine - Started engine.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function stopDockerEngine(startedEngine) {
  if (startedEngine === undefined) {
    return;
  }

  process.stdout.write(`Stopping ${startedEngine['label']} started for scaffold validation...\n`);

  const result = spawnSync(startedEngine['stopCommand'], startedEngine['stopArgs'], {
    stdio: 'inherit',
    timeout: dockerEngineStopTimeout,
  });

  if (result.error !== undefined) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(`Failed to stop ${startedEngine['label']} (exit code ${String(result.status)}).`);
  }

  return;
}
