import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { novaTypeCheck } from '../nova-type-check.mjs';

/**
 * Tests - Nova Type Check - Captured Options.
 *
 * Holds the options the stand-in runTypeCheck received, so a test can check
 * how arguments were mapped and call the output callbacks.
 *
 * @type {Record<string, unknown>}
 *
 * @since 0.0.0
 */
let capturedOptions = {};

/**
 * Tests - Nova Type Check - Stand In Loader.
 *
 * Returns a loader whose module records its options and returns the given
 * result instead of running the TypeScript compiler.
 *
 * @param {number} result - Result.
 *
 * @returns {import('../nova-type-check.mjs').NovaTypeCheckTypescriptModuleLoader}
 *
 * @since 0.0.0
 */
function standInLoader(result) {
  return {
    import: async () => {
      return {
        runTypeCheck: (/** @type {Record<string, unknown>} */ options) => {
          capturedOptions = options;

          return result;
        },
      };
    },
  };
}

/**
 * Tests - Nova Type Check - Callback.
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
 * Tests - Nova Type Check - Written.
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
 * Tests - Nova Type Check - Nova Type Check.
 *
 * Checks the repository entry point's argument mapping, exit codes, and
 * output routing, and runs one real call through the TypeScript source.
 *
 * @since 0.0.0
 */
describe('Nova type check', () => {
  afterEach(() => {
    process.exitCode = undefined;
    capturedOptions = {};

    return;
  });

  it('maps the project and pass-with-no-inputs flags', async () => {
    await novaTypeCheck([
      '-p',
      'tsconfig.scripts.json',
      '--pass-with-no-inputs',
    ], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      passWithNoInputs: true,
      project: 'tsconfig.scripts.json',
    });

    expect(process.exitCode).toBeUndefined();

    return;
  });

  it('defaults to no project and failing on empty inputs', async () => {
    await novaTypeCheck([], standInLoader(0));

    expect(capturedOptions).toMatchObject({
      passWithNoInputs: false,
      project: undefined,
    });

    return;
  });

  it('passes a failing exit code to the process', async () => {
    await novaTypeCheck([], standInLoader(2));

    expect(process.exitCode).toBe(2);

    return;
  });

  it('writes status to stdout and diagnostics to stderr', async () => {
    await novaTypeCheck([], standInLoader(0));

    callback('printInfo')('info');

    callback('printError')('error');

    expect(written(process.stdout)).toBe('info\n');

    expect(written(process.stderr)).toBe('error\n');

    return;
  });

  it('reports a missing project through the TypeScript source', async () => {
    await novaTypeCheck([
      '--project',
      'scripts/tests/missing/tsconfig.json',
    ]);

    expect(written(process.stderr)).toContain('No tsconfig.json found. Use --project to specify a path.');

    expect(process.exitCode).toBe(1);

    return;
  });

  return;
});
