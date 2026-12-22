import { parseArgs } from 'node:util';

import { createJiti } from 'jiti';

import { isMainModule } from './lib/is-main-module.mjs';

/**
 * Nova Transpile - TypeScript Loader.
 *
 * Loads the canonical TypeScript source before Nova's compiled CLI exists.
 * Both filesystem and module caches stay disabled for deterministic builds.
 *
 * @since 0.0.0
 */
const typescriptLoader = createJiti(import.meta.url, {
  fsCache: false,
  interopDefault: false,
  moduleCache: false,
});

/**
 * Nova Transpile - TypeScript Module Loader.
 *
 * The one loader method the script calls, so tests can pass a loader that
 * returns a stand-in module instead of the TypeScript source.
 *
 * @typedef {{
 *   import: (id: string) => Promise<unknown>,
 * }} NovaTranspileTypescriptModuleLoader
 *
 * @since 0.0.0
 */

/**
 * Nova Transpile - Nova Transpile.
 *
 * Parses repository-only arguments and delegates one-shot and watch behavior
 * to the same pre-build-safe module used by Nova's public CLI.
 *
 * @param {string[]}                            [args]   - Args.
 * @param {NovaTranspileTypescriptModuleLoader} [loader] - Loader.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function novaTranspile(args = process.argv.slice(2), loader = typescriptLoader) {
  const transpileModule = /** @type {typeof import('../packages/nova/src/lib/transpile.ts')} */ (
    await loader.import('../packages/nova/src/lib/transpile.ts')
  );
  const runTranspile = transpileModule['runTranspile'];
  const parsedArgs = parseArgs({
    args,
    options: {
      project: {
        type: 'string',
        short: 'p',
      },
      watch: {
        type: 'boolean',
        short: 'w',
      },
    },
    strict: false,
  });
  const values = parsedArgs.values;
  const projectValue = values['project'];
  const project = (typeof projectValue === 'string') ? projectValue : undefined;
  const watch = (values['watch'] === true) ? true : undefined;
  const result = runTranspile({
    project,
    watch,
    printError,
    printInfo,
  });

  if (typeof result === 'number' && result > 0) {
    process.exitCode = result;
  }

  return;
}

/**
 * Nova Transpile - Print Error.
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
 * Nova Transpile - Print Info.
 *
 * Writes a canonical compiler status line to stdout for bootstrap runs.
 * Keeping stream selection here leaves the shared emitter output-agnostic.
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
  await novaTranspile();
}
