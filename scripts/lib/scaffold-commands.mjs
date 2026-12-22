import {
  execFileSync,
  spawnSync,
} from 'node:child_process';
import { readdirSync } from 'node:fs';
import {
  dirname,
  join,
} from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Lib - Scaffold Commands - Corepack package.json Path.
 *
 * Locates Nova's installed Corepack package without a global executable.
 * The package boundary stays stable across supported operating systems.
 *
 * @since 0.0.0
 */
const corepackPackageJsonPath = fileURLToPath(import.meta.resolve('corepack/package.json'));

/**
 * Lib - Scaffold Commands - Corepack Script Path.
 *
 * Resolves the JavaScript entry point every package-manager probe launches.
 * Node runs that entry point directly when Corepack is absent from PATH.
 *
 * @since 0.0.0
 */
const corepackScriptPath = join(dirname(corepackPackageJsonPath), 'dist', 'corepack.js');

/**
 * Lib - Scaffold Commands - Attempt.
 *
 * Describes one captured child process that may fail without throwing, so
 * callers can inspect its exit status and both output streams.
 *
 * @typedef {{
 *   error: Error | undefined,
 *   status: number | null,
 *   stderr: string,
 *   stdout: string,
 * }} LibScaffoldCommandsAttempt
 *
 * @since 0.0.0
 */

/**
 * Lib - Scaffold Commands - Runner.
 *
 * The single seam through which scaffold checks start child processes. The
 * real runner launches commands; tests pass a double that models the tools.
 *
 * @typedef {{
 *   attempt: (command: string, args: string[], cwd: string, env?: NodeJS.ProcessEnv) => LibScaffoldCommandsAttempt,
 *   discard: (command: string, args: string[]) => void,
 *   read: (command: string, args: string[], cwd: string, env?: NodeJS.ProcessEnv) => string,
 *   run: (command: string, args: string[], cwd: string) => void,
 * }} LibScaffoldCommandsRunner
 *
 * @since 0.0.0
 */

/**
 * Lib - Scaffold Commands - Corepack Invocation.
 *
 * Describes one Corepack process launch.
 * Arguments remain separate from every command shell.
 *
 * @typedef {{
 *   command: string,
 *   commandArguments: string[],
 * }} LibScaffoldCommandsCorepackInvocation
 *
 * @since 0.0.0
 */

/**
 * Lib - Scaffold Commands - Create Colorless Environment.
 *
 * Copies the current environment with color output disabled so assertions on
 * consumer output never depend on terminal styling.
 *
 * @returns {NodeJS.ProcessEnv}
 *
 * @since 0.0.0
 */
export function createColorlessEnvironment() {
  const childEnvironment = {
    ...process.env,
    NO_COLOR: '1',
  };

  Reflect.deleteProperty(childEnvironment, 'FORCE_COLOR');

  return childEnvironment;
}

/**
 * Lib - Scaffold Commands - Create Command Runner.
 *
 * Builds the runner that launches real child processes for the scaffold check.
 * Each method keeps arguments separate from any command shell.
 *
 * @returns {LibScaffoldCommandsRunner}
 *
 * @since 0.0.0
 */
export function createCommandRunner() {
  return {
    attempt: (command, args, cwd, env = undefined) => {
      const result = spawnSync(command, args, {
        cwd,
        encoding: 'utf-8',
        env,
      });

      return {
        error: result.error,
        status: result.status,
        stderr: result.stderr ?? '',
        stdout: result.stdout ?? '',
      };
    },
    discard: (command, args) => {
      spawnSync(command, args, {
        stdio: 'ignore',
      });

      return;
    },
    read: (command, args, cwd, env = createColorlessEnvironment()) => {
      return execFileSync(command, args, {
        cwd,
        encoding: 'utf-8',
        env,
      });
    },
    run: (command, args, cwd) => {
      execFileSync(command, args, {
        cwd,
        stdio: 'inherit',
      });

      return;
    },
  };
}

/**
 * Lib - Scaffold Commands - Read Combined Output.
 *
 * Runs one consumer command and combines stdout with stderr so runtime warnings
 * cannot evade assertions merely because the child chose another stream.
 *
 * @param {LibScaffoldCommandsRunner} runner  - Runner.
 * @param {string}                    command - Command.
 * @param {string[]}                  args    - Args.
 * @param {string}                    cwd     - Cwd.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function readCombinedOutput(runner, command, args, cwd) {
  const result = runner.attempt(command, args, cwd, createColorlessEnvironment());

  if (result.error !== undefined) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error([
      `Command failed with exit code ${String(result.status)}: ${command} ${args.join(' ')}`,
      result.stdout,
      result.stderr,
    ].filter((line) => line !== '').join('\n'));
  }

  return `${result.stdout}${result.stderr}`;
}

/**
 * Lib - Scaffold Commands - Expect Command Failure.
 *
 * Runs an invalid consumer command and verifies the installed CLI rejects it
 * with the intended diagnostic instead of partially generating a workspace.
 *
 * @param {LibScaffoldCommandsRunner} runner          - Runner.
 * @param {string}                    command         - Command.
 * @param {string[]}                  args            - Args.
 * @param {string}                    cwd             - Cwd.
 * @param {string}                    expectedMessage - Expected message.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function expectCommandFailure(runner, command, args, cwd, expectedMessage) {
  const result = runner.attempt(command, args, cwd, createColorlessEnvironment());
  const output = [
    result.stdout,
    result.stderr,
  ].join('\n');

  if (result.status === 0 || output.includes(expectedMessage) === false) {
    throw new Error([
      `Expected command failure containing "${expectedMessage}".`,
      output,
    ].join('\n'));
  }

  return;
}

/**
 * Lib - Scaffold Commands - Resolve Corepack Invocation.
 *
 * Launches Nova's installed Corepack JavaScript entry point through the active
 * Node.js executable, so Node 26 needs no global Corepack installation.
 *
 * @param {string[]} args - Args.
 *
 * @returns {LibScaffoldCommandsCorepackInvocation}
 *
 * @since 0.0.0
 */
export function resolveCorepackInvocation(args) {
  return {
    command: process.execPath,
    commandArguments: [
      corepackScriptPath,
      ...args,
    ],
  };
}

/**
 * Lib - Scaffold Commands - Run npm.
 *
 * Routes direct npm invocations through Corepack so installs and package
 * operations use the declared packageManager version.
 *
 * @param {LibScaffoldCommandsRunner} runner - Runner.
 * @param {string[]}                  args   - Args.
 * @param {string}                    cwd    - Cwd.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function runNpm(runner, args, cwd) {
  const invocation = resolveCorepackInvocation([
    'npm',
    ...args,
  ]);

  runner.run(invocation['command'], invocation['commandArguments'], cwd);

  return;
}

/**
 * Lib - Scaffold Commands - Read npm Output.
 *
 * Routes direct npm invocations through Corepack so they use the
 * packageManager version declared by the current project.
 *
 * @param {LibScaffoldCommandsRunner} runner - Runner.
 * @param {string[]}                  args   - Args.
 * @param {string}                    cwd    - Cwd.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function readNpmOutput(runner, args, cwd) {
  const invocation = resolveCorepackInvocation([
    'npm',
    ...args,
  ]);

  return runner.read(invocation['command'], invocation['commandArguments'], cwd);
}

/**
 * Lib - Scaffold Commands - Expect npm Command Failure.
 *
 * Executes one installed package command through npm so Windows consumers do
 * not ask Node.js to launch a generated `.cmd` shim directly.
 *
 * @param {LibScaffoldCommandsRunner} runner          - Runner.
 * @param {string[]}                  args            - Args.
 * @param {string}                    cwd             - Cwd.
 * @param {string}                    expectedMessage - Expected message.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function expectNpmCommandFailure(runner, args, cwd, expectedMessage) {
  const invocation = resolveCorepackInvocation([
    'npm',
    ...args,
  ]);

  expectCommandFailure(runner, invocation['command'], invocation['commandArguments'], cwd, expectedMessage);

  return;
}

/**
 * Lib - Scaffold Commands - Find Tarball.
 *
 * Finds the package archive produced by npm pack without coupling the smoke
 * test to the current lock-step package version.
 *
 * @param {string} directory   - Directory.
 * @param {string} packageStem - Package stem.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function findTarball(directory, packageStem) {
  const tarballName = readdirSync(directory).find((entry) => {
    return entry.startsWith(packageStem) === true && entry.endsWith('.tgz') === true;
  });

  if (tarballName === undefined) {
    throw new Error(`Unable to find the packed archive for "${packageStem}" in "${directory}".`);
  }

  return join(directory, tarballName);
}
