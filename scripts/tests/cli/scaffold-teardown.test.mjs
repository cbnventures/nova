import { EventEmitter } from 'node:events';

import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { registerScaffoldTeardown } from '../../lib/scaffold-teardown.mjs';

/**
 * Tests - CLI - Scaffold Teardown - Scaffold Teardown.
 *
 * Verifies one-shot SIGINT/SIGTERM teardown stops an owned Docker engine and
 * removes the temporary scaffold directory once without double-running cleanup.
 *
 * @since 0.0.0
 */
describe('Scaffold teardown', () => {
  it('cleans up once and exits with 130 on SIGINT', () => {
    const signalTarget = new EventEmitter();
    const removeTemporaryDirectory = vi.fn();
    const stopOwnedDockerEngine = vi.fn();
    const exitProcess = vi.fn();

    registerScaffoldTeardown({
      exitProcess,
      removeTemporaryDirectory,
      signalTarget,
      stopOwnedDockerEngine,
    });

    signalTarget.emit('SIGINT');
    signalTarget.emit('SIGINT');

    expect(removeTemporaryDirectory).toHaveBeenCalledTimes(1);

    expect(stopOwnedDockerEngine).toHaveBeenCalledTimes(1);

    expect(exitProcess).toHaveBeenCalledTimes(1);

    expect(exitProcess).toHaveBeenCalledWith(130);

    expect(signalTarget.listenerCount('SIGINT')).toBe(0);

    expect(signalTarget.listenerCount('SIGTERM')).toBe(0);

    return;
  });

  it('cleans up once and exits with 143 on SIGTERM', () => {
    const signalTarget = new EventEmitter();
    const removeTemporaryDirectory = vi.fn();
    const stopOwnedDockerEngine = vi.fn();
    const exitProcess = vi.fn();

    registerScaffoldTeardown({
      exitProcess,
      removeTemporaryDirectory,
      signalTarget,
      stopOwnedDockerEngine,
    });

    signalTarget.emit('SIGTERM');
    signalTarget.emit('SIGINT');

    expect(removeTemporaryDirectory).toHaveBeenCalledTimes(1);

    expect(stopOwnedDockerEngine).toHaveBeenCalledTimes(1);

    expect(exitProcess).toHaveBeenCalledTimes(1);

    expect(exitProcess).toHaveBeenCalledWith(143);

    expect(signalTarget.listenerCount('SIGINT')).toBe(0);

    expect(signalTarget.listenerCount('SIGTERM')).toBe(0);

    return;
  });

  it('does not double-run cleanup when runCleanupOnce is called multiple times', () => {
    const signalTarget = new EventEmitter();
    const removeTemporaryDirectory = vi.fn();
    const stopOwnedDockerEngine = vi.fn();
    const exitProcess = vi.fn();

    const teardown = registerScaffoldTeardown({
      exitProcess,
      removeTemporaryDirectory,
      signalTarget,
      stopOwnedDockerEngine,
    });

    const firstErrors = teardown.runCleanupOnce();
    const secondErrors = teardown.runCleanupOnce();

    teardown.dispose();

    expect(firstErrors).toStrictEqual([]);

    expect(secondErrors).toStrictEqual([]);

    expect(removeTemporaryDirectory).toHaveBeenCalledTimes(1);

    expect(stopOwnedDockerEngine).toHaveBeenCalledTimes(1);

    expect(exitProcess).not.toHaveBeenCalled();

    expect(signalTarget.listenerCount('SIGINT')).toBe(0);

    expect(signalTarget.listenerCount('SIGTERM')).toBe(0);

    return;
  });

  it('still stops the Docker engine when temporary directory removal throws', () => {
    const signalTarget = new EventEmitter();
    const directoryError = new Error('directory busy');
    const removeTemporaryDirectory = vi.fn(() => {
      if (directoryError instanceof Error) {
        throw directoryError;
      }

      return;
    });
    const stopOwnedDockerEngine = vi.fn();
    const exitProcess = vi.fn();

    const teardown = registerScaffoldTeardown({
      exitProcess,
      removeTemporaryDirectory,
      signalTarget,
      stopOwnedDockerEngine,
    });

    const cleanupErrors = teardown.runCleanupOnce();

    teardown.dispose();

    expect(cleanupErrors).toStrictEqual([directoryError]);

    expect(removeTemporaryDirectory).toHaveBeenCalledTimes(1);

    expect(stopOwnedDockerEngine).toHaveBeenCalledTimes(1);

    return;
  });

  return;
});
