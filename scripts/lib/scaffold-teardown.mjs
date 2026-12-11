/**
 * Lib - Scaffold Teardown - Signal Target.
 *
 * Minimal signal subscription surface shared by Node's global process object
 * and EventEmitter test doubles without coupling tests to full Process types.
 *
 * @typedef {object} LibScaffoldTeardownSignalTarget
 * @property {(event: 'SIGINT' | 'SIGTERM', listener: () => void) => unknown} off - Removes a signal listener.
 * @property {(event: 'SIGINT' | 'SIGTERM', listener: () => void) => unknown} on  - Registers a signal listener.
 *
 * @since 0.0.0
 */

/**
 * Lib - Scaffold Teardown - Handle.
 *
 * Exposes listener disposal and one-shot cleanup controls for scaffold smoke runs
 * so both normal completion and signal termination share the same teardown path.
 *
 * @typedef {object} LibScaffoldTeardownHandle
 * @property {() => void}      dispose        - Unregisters signal listeners.
 * @property {() => unknown[]} runCleanupOnce - Runs teardown at most once.
 *
 * @since 0.0.0
 */

/**
 * Lib - Scaffold Teardown - Register Scaffold Teardown.
 *
 * Registers one-shot SIGINT and SIGTERM handlers so an interrupted or timed-out
 * scaffold smoke run still removes its temporary directory and stops any
 * Nova-owned Docker engine before exiting.
 *
 * @param {object}                                options                          - Options.
 * @param {(exitCode: number) => void}            [options.exitProcess]            - Exit process callback.
 * @param {() => void}                            options.removeTemporaryDirectory - Removes the scaffold temporary directory.
 * @param {LibScaffoldTeardownSignalTarget}      [options.signalTarget]           - Event target for signal listeners.
 * @param {() => void}                            options.stopOwnedDockerEngine    - Stops an owned Docker engine when started.
 * @param {(message: string) => void}             [options.writeError]             - Writes cleanup errors during signal exit.
 *
 * @returns {LibScaffoldTeardownHandle}
 *
 * @since 0.0.0
 */
export function registerScaffoldTeardown(options) {
  const signalTarget = options['signalTarget'] ?? process;
  const exitProcess = options['exitProcess'] ?? ((exitCode) => process.exit(exitCode));
  const writeError = options['writeError'] ?? ((message) => {
    process.stderr.write(message);

    return;
  });
  let cleanedUp = false;

  /**
   * Lib - Scaffold Teardown - Register Scaffold Teardown - Run Cleanup Once.
   *
   * Executes temporary directory removal and owned Docker engine teardown at most
   * once, isolating failures so both cleanup steps always attempt to run.
   *
   * @returns {unknown[]}
   *
   * @since 0.0.0
   */
  function runCleanupOnce() {
    if (cleanedUp === true) {
      return [];
    }

    cleanedUp = true;

    const cleanupErrors = [];

    try {
      options.removeTemporaryDirectory();
    } catch (cleanupError) {
      cleanupErrors.push(cleanupError);
    }

    try {
      options.stopOwnedDockerEngine();
    } catch (cleanupError) {
      cleanupErrors.push(cleanupError);
    }

    return cleanupErrors;
  }

  /**
   * Lib - Scaffold Teardown - Register Scaffold Teardown - Handle Signal.
   *
   * Unregisters signal listeners, runs one-shot cleanup, logs any teardown
   * errors, and exits with the conventional POSIX signal exit code.
   *
   * @param {number} exitCode - Exit code.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  function handleSignal(exitCode) {
    dispose();

    const cleanupErrors = runCleanupOnce();

    for (const cleanupError of cleanupErrors) {
      const cleanupMessage = (cleanupError instanceof Error) ? cleanupError.message : String(cleanupError);

      writeError(`Scaffold signal cleanup failed: ${cleanupMessage}\n`);
    }

    exitProcess(exitCode);

    return;
  }

  /**
   * Lib - Scaffold Teardown - Register Scaffold Teardown - On Sigint.
   *
   * Handles interactive interrupt signals by tearing down owned resources and
   * exiting with status 130.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  function onSigint() {
    handleSignal(130);

    return;
  }

  /**
   * Lib - Scaffold Teardown - Register Scaffold Teardown - On Sigterm.
   *
   * Handles termination signals by tearing down owned resources and exiting
   * with status 143.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  function onSigterm() {
    handleSignal(143);

    return;
  }

  /**
   * Lib - Scaffold Teardown - Register Scaffold Teardown - Dispose.
   *
   * Removes the SIGINT and SIGTERM listeners once normal execution finishes
   * so the process exits cleanly without retaining signal hooks.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  function dispose() {
    signalTarget.off('SIGINT', onSigint);
    signalTarget.off('SIGTERM', onSigterm);

    return;
  }

  signalTarget.on('SIGINT', onSigint);
  signalTarget.on('SIGTERM', onSigterm);

  return {
    dispose,
    runCleanupOnce,
  };
}
