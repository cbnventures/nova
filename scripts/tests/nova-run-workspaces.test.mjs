import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { novaRunWorkspaces } from '../nova-run-workspaces.mjs';

/**
 * Tests - Nova Run Workspaces - Captured Options.
 *
 * Holds the options the stand-in runner received, so a test can check how
 * arguments were mapped and call the output callbacks.
 *
 * @type {Record<string, unknown>}
 *
 * @since 0.0.0
 */
let capturedOptions = {};

/**
 * Tests - Nova Run Workspaces - Stand In Loader.
 *
 * Returns a loader whose run-workspaces module records its options and returns
 * the given exit code instead of running workspace tasks.
 *
 * @param {number} exitCode - Exit code.
 *
 * @returns {import('../nova-run-workspaces.mjs').NovaRunWorkspacesTypescriptModuleLoader}
 *
 * @since 0.0.0
 */
function standInLoader(exitCode) {
  return {
    import: async () => {
      return {
        Runner: {
          run: async (/** @type {Record<string, unknown>} */ options) => {
            capturedOptions = options;

            return exitCode;
          },
        },
      };
    },
  };
}

/**
 * Tests - Nova Run Workspaces - Callback.
 *
 * Returns one output callback the entry point passed to the runner, failing
 * the test when it is missing.
 *
 * @param {string} name - Name.
 *
 * @returns {(message: string) => void}
 *
 * @since 0.0.0
 */
function callback(name) {
  const value = capturedOptions[name];

  if (typeof value !== 'function') {
    throw new TypeError(`The runner did not receive "${name}".`);
  }

  return /** @type {(message: string) => void} */ (value);
}

/**
 * Tests - Nova Run Workspaces - Written.
 *
 * Joins everything a test wrote to one mocked output stream.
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
 * Tests - Nova Run Workspaces - Nova Run Workspaces.
 *
 * Checks the repository entry point's argument mapping, exit codes, and
 * output routing, and runs one real dry run through the TypeScript source.
 *
 * @since 0.0.0
 */
describe('Nova run workspaces', () => {
  afterEach(() => {
    process.exitCode = undefined;
    capturedOptions = {};

    return;
  });

  it('maps every flag to the shared runner options', async () => {
    await novaRunWorkspaces([
      'check',
      '-b',
      '2',
      '-c',
      '3',
      '-k',
      '-d',
      '-x',
      'docs',
      '-x',
      'demo',
      '-f',
      '-n',
      'production',
      '-w',
      'nova',
    ], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      buffer: '2',
      concurrency: '3',
      continueOnError: true,
      dryRun: true,
      excludeWorkspace: [
        'docs',
        'demo',
      ],
      force: true,
      nodeEnv: 'production',
      task: 'check',
      workspace: ['nova'],
    });

    return;
  });

  it('passes arguments after the task through to the scripts', async () => {
    await novaRunWorkspaces([
      'test',
      'extra',
    ], standInLoader(0));

    expect(capturedOptions['scriptArgs']).toEqual(['extra']);

    return;
  });

  it('leaves unset flags undefined', async () => {
    await novaRunWorkspaces(['check'], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      buffer: undefined,
      concurrency: undefined,
      continueOnError: undefined,
      dryRun: undefined,
      excludeWorkspace: undefined,
      force: undefined,
      nodeEnv: undefined,
      scriptArgs: [],
      workspace: undefined,
    });

    return;
  });

  it('rejects an unknown flag', async () => {
    await expect(novaRunWorkspaces([
      'check',
      '--unknown',
    ], standInLoader(0))).rejects.toThrow('Unknown option \'--unknown\'');

    return;
  });

  it('passes a failing exit code to the process', async () => {
    await novaRunWorkspaces(['check'], standInLoader(3));

    expect(process.exitCode).toBe(3);

    return;
  });

  it('writes status to stdout and diagnostics to stderr', async () => {
    await novaRunWorkspaces(['check'], standInLoader(0));

    callback('printInfo')('info');

    callback('writeStdout')('raw-out');

    callback('printError')('error');

    callback('printWarn')('warn');

    callback('writeStderr')('raw-err');

    expect(written(process.stdout)).toBe([
      'info',
      'raw-out',
    ].join('\n'));

    expect(written(process.stderr)).toBe([
      'error',
      'warn',
      'raw-err',
    ].join('\n'));

    return;
  });

  it('plans workspace tasks through the TypeScript source without running them', async () => {
    await novaRunWorkspaces([
      'check',
      '--dry-run',
      '--workspace',
      '@cbnventures/nova',
    ]);

    expect(written(process.stdout)).toContain('Dry run complete. No workspace scripts were executed.');

    expect(process.exitCode).toBeUndefined();

    return;
  });

  return;
});
