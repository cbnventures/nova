import { parseArgs } from 'node:util';

import { createJiti } from 'jiti';

import { isMainModule } from './lib/is-main-module.mjs';

/**
 * Nova Type Check - TypeScript Loader.
 *
 * Loads the canonical TypeScript source before Nova's compiled CLI exists.
 * Both filesystem and module caches stay disabled for deterministic checks.
 *
 * @since 0.0.0
 */
const typescriptLoader = createJiti(import.meta.url, {
  fsCache: false,
  interopDefault: false,
  moduleCache: false,
});

/**
 * Nova Type Check - TypeScript Module Loader.
 *
 * The one loader method the script calls, so tests can pass a loader that
 * returns a stand-in module instead of the TypeScript source.
 *
 * @typedef {{
 *   import: (id: string) => Promise<unknown>,
 * }} NovaTypeCheckTypescriptModuleLoader
 *
 * @since 0.0.0
 */

/**
 * Nova Type Check - Nova Type Check.
 *
 * Parses the repository-only command arguments and delegates all TypeScript
 * project behavior to the same pre-build-safe module used by Nova's public CLI.
 *
 * @param {string[]}                            [args]   - Args.
 * @param {NovaTypeCheckTypescriptModuleLoader} [loader] - Loader.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function novaTypeCheck(args = process.argv.slice(2), loader = typescriptLoader) {
  const typeCheckModule = /** @type {typeof import('../packages/nova/src/lib/type-check.ts')} */ (
    await loader.import('../packages/nova/src/lib/type-check.ts')
  );
  const runTypeCheck = typeCheckModule['runTypeCheck'];
  const parsedArgs = parseArgs({
    args,
    options: {
      'project': {
        type: 'string',
        short: 'p',
      },
      'pass-with-no-inputs': {
        type: 'boolean',
      },
    },
    strict: false,
  });
  const values = parsedArgs.values;
  const projectValue = values['project'];
  const project = (typeof projectValue === 'string') ? projectValue : undefined;
  const passWithNoInputs = values['pass-with-no-inputs'] === true;
  const exitCode = runTypeCheck({
    project,
    passWithNoInputs,
    printError,
    printInfo,
  });

  if (exitCode > 0) {
    process.exitCode = exitCode;
  }

  return;
}

/**
 * Nova Type Check - Print Error.
 *
 * Writes a canonical diagnostic line to stderr for repository bootstrap runs.
 * The public CLI supplies its own Logger adapter to the shared implementation.
 *
 * @param {string} message - Message.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function printError(message) {
  process.stderr.write(`${message}\n`);

  return;
}

/**
 * Nova Type Check - Print Info.
 *
 * Writes a canonical summary line to stdout for repository bootstrap runs.
 * Keeping stream selection here leaves the shared checker output-agnostic.
 *
 * @param {string} message - Message.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function printInfo(message) {
  process.stdout.write(`${message}\n`);

  return;
}

if (isMainModule(import.meta.url) === true) {
  await novaTypeCheck();
}
