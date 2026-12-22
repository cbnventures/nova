import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { novaTranspile } from '../nova-transpile.mjs';

/**
 * Tests - Nova Transpile - Captured Options.
 *
 * Holds the options the stand-in runTranspile received, so a test can check
 * how arguments were mapped and call the output callbacks.
 *
 * @type {Record<string, unknown>}
 *
 * @since 0.0.0
 */
let capturedOptions = {};

/**
 * Tests - Nova Transpile - Stand In Loader.
 *
 * Returns a loader whose module records its options and returns the given
 * result instead of running the TypeScript compiler.
 *
 * @param {number | { close: () => void }} result - Result.
 *
 * @returns {import('../nova-transpile.mjs').NovaTranspileTypescriptModuleLoader}
 *
 * @since 0.0.0
 */
function standInLoader(result) {
  return {
    import: async () => {
      return {
        runTranspile: (/** @type {Record<string, unknown>} */ options) => {
          capturedOptions = options;

          return result;
        },
      };
    },
  };
}

/**
 * Tests - Nova Transpile - Callback.
 *
 * Returns one output callback the entry point passed to the compiler module,
 * failing the test when it is missing.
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
    throw new TypeError(`The module did not receive "${name}".`);
  }

  return /** @type {(message: string) => void} */ (value);
}

/**
 * Tests - Nova Transpile - Written.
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
 * Tests - Nova Transpile - Nova Transpile.
 *
 * Checks the repository entry point's argument mapping, exit codes, and
 * output routing, and runs one real call through the TypeScript source.
 *
 * @since 0.0.0
 */
describe('Nova transpile', () => {
  afterEach(() => {
    process.exitCode = undefined;
    capturedOptions = {};

    return;
  });

  it('maps the project and watch flags', async () => {
    await novaTranspile([
      '-p',
      'tsconfig.build.json',
      '-w',
    ], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      project: 'tsconfig.build.json',
      watch: true,
    });

    expect(process.exitCode).toBeUndefined();

    return;
  });

  it('leaves unset flags undefined', async () => {
    await novaTranspile([], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      project: undefined,
      watch: undefined,
    });

    return;
  });

  it('passes a failing exit code to the process', async () => {
    await novaTranspile([], standInLoader(2));

    expect(process.exitCode).toBe(2);

    return;
  });

  it('keeps the exit code unset while watching', async () => {
    await novaTranspile(['--watch'], standInLoader({ close: () => undefined }));

    expect(process.exitCode).toBeUndefined();

    return;
  });

  it('writes status to stdout and diagnostics to stderr', async () => {
    await novaTranspile([], standInLoader(0));

    callback('printInfo')('info');

    callback('printError')('error');

    expect(written(process.stdout)).toBe('info\n');

    expect(written(process.stderr)).toBe('error\n');

    return;
  });

  it('reports a missing project through the TypeScript source', async () => {
    await novaTranspile([
      '--project',
      'scripts/tests/missing/tsconfig.json',
    ]);

    expect(written(process.stderr)).toContain('No tsconfig.json found. Use --project to specify a path.');

    expect(process.exitCode).toBe(1);

    return;
  });

  return;
});
