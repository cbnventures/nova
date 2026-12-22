import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { novaRunScripts } from '../nova-run-scripts.mjs';

/**
 * Tests - Nova Run Scripts - Captured Options.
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
 * Tests - Nova Run Scripts - Stand In Loader.
 *
 * Returns a loader whose run-scripts module records its options and returns
 * the given exit code instead of running package scripts.
 *
 * @param {number} exitCode - Exit code.
 *
 * @returns {import('../nova-run-scripts.mjs').NovaRunScriptsTypescriptModuleLoader}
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
 * Tests - Nova Run Scripts - Callback.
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
 * Tests - Nova Run Scripts - Written.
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
 * Tests - Nova Run Scripts - Nova Run Scripts.
 *
 * Checks the repository entry point's argument mapping, exit codes, and
 * output routing, and runs one real dry run through the TypeScript source.
 *
 * @since 0.0.0
 */
describe('Nova run scripts', () => {
  afterEach(() => {
    process.exitCode = undefined;
    capturedOptions = {};

    return;
  });

  it('maps every flag to the shared runner options', async () => {
    await novaRunScripts([
      'check:*',
      '-b',
      '2',
      '-d',
      '--node-env',
      'production',
      '-p',
      '-s',
    ], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      buffer: '2',
      dryRun: true,
      nodeEnv: 'production',
      parallel: true,
      pattern: 'check:*',
      sequential: true,
    });

    expect(process.exitCode).toBeUndefined();

    return;
  });

  it('leaves unset flags undefined', async () => {
    await novaRunScripts([], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      buffer: undefined,
      dryRun: undefined,
      nodeEnv: undefined,
      parallel: undefined,
      pattern: undefined,
      sequential: undefined,
    });

    return;
  });

  it('passes a failing exit code to the process', async () => {
    await novaRunScripts(['check'], standInLoader(3));

    expect(process.exitCode).toBe(3);

    return;
  });

  it('writes status to stdout and diagnostics to stderr', async () => {
    await novaRunScripts(['check'], standInLoader(0));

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

  it('dry-runs matching root scripts through the TypeScript source', async () => {
    await novaRunScripts([
      'check:types-*',
      '--dry-run',
      '--sequential',
    ]);

    expect(written(process.stdout)).toContain('Matched 3 script(s): check:types-config, check:types-scripts, check:types-tests');

    expect(process.exitCode).toBeUndefined();

    return;
  });

  return;
});
