import { parseArgs } from 'node:util';

import { createJiti } from 'jiti';

import { isMainModule } from './lib/is-main-module.mjs';

/**
 * Nova Run Scripts - TypeScript Loader.
 *
 * Loads the canonical TypeScript source before Nova's compiled CLI exists.
 * Both filesystem and module caches stay disabled for deterministic runs.
 *
 * @since 0.0.0
 */
const typescriptLoader = createJiti(import.meta.url, {
  fsCache: false,
  interopDefault: false,
  moduleCache: false,
});

/**
 * Nova Run Scripts - TypeScript Module Loader.
 *
 * The one loader method the script calls, so tests can pass a loader that
 * returns a stand-in module instead of the TypeScript source.
 *
 * @typedef {{
 *   import: (id: string) => Promise<unknown>,
 * }} NovaRunScriptsTypescriptModuleLoader
 *
 * @since 0.0.0
 */

/**
 * Nova Run Scripts - Nova Run Scripts.
 *
 * Parses repository-only arguments and delegates every script-running behavior
 * to the same pre-build-safe implementation used by Nova's public CLI.
 *
 * @param {string[]}                             [args]   - Args.
 * @param {NovaRunScriptsTypescriptModuleLoader} [loader] - Loader.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function novaRunScripts(args = process.argv.slice(2), loader = typescriptLoader) {
  const runScriptsModule = /** @type {typeof import('../packages/nova/src/lib/run-scripts.ts')} */ (
    await loader.import('../packages/nova/src/lib/run-scripts.ts')
  );
  const runScriptsRunner = runScriptsModule['Runner'];
  const parsedArgs = parseArgs({
    args,
    allowPositionals: true,
    options: {
      'buffer': {
        type: 'string',
        short: 'b',
      },
      'dry-run': {
        type: 'boolean',
        short: 'd',
      },
      'node-env': {
        type: 'string',
      },
      'parallel': {
        type: 'boolean',
        short: 'p',
      },
      'sequential': {
        type: 'boolean',
        short: 's',
      },
    },
    strict: false,
  });
  const positionals = parsedArgs.positionals;
  const values = parsedArgs.values;
  const bufferValue = values['buffer'];
  const nodeEnvValue = values['node-env'];
  const pattern = positionals[0];
  const buffer = (typeof bufferValue === 'string') ? bufferValue : undefined;
  const nodeEnv = (typeof nodeEnvValue === 'string') ? nodeEnvValue : undefined;
  const dryRun = (values['dry-run'] === true) ? true : undefined;
  const parallel = (values['parallel'] === true) ? true : undefined;
  const sequential = (values['sequential'] === true) ? true : undefined;
  const exitCode = await runScriptsRunner.run({
    buffer,
    dryRun,
    nodeEnv,
    parallel,
    pattern,
    printError,
    printInfo,
    printWarn,
    sequential,
    writeStderr,
    writeStdout,
  });

  if (exitCode > 0) {
    process.exitCode = exitCode;
  }

  return;
}

/**
 * Nova Run Scripts - Print Error.
 *
 * Writes a canonical fatal diagnostic to stderr for repository bootstrap runs.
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
 * Nova Run Scripts - Print Info.
 *
 * Writes a canonical status line to stdout for repository bootstrap runs.
 * Keeping presentation here leaves the shared runner output-agnostic.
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

/**
 * Nova Run Scripts - Print Warn.
 *
 * Writes a canonical non-fatal diagnostic to stderr for bootstrap runs.
 * The shared runner only decides severity, not terminal presentation.
 *
 * @param {string} message - Message.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function printWarn(message) {
  process.stderr.write(`${message}\n`);

  return;
}

/**
 * Nova Run Scripts - Write Stderr.
 *
 * Writes formatted child-process output directly to standard error.
 * Keeping raw stream access here preserves the core's bootstrap independence.
 *
 * @param {string} message - Message.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function writeStderr(message) {
  process.stderr.write(message);

  return;
}

/**
 * Nova Run Scripts - Write Stdout.
 *
 * Writes formatted child-process output directly to standard output.
 * Keeping raw stream access here preserves the core's bootstrap independence.
 *
 * @param {string} message - Message.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function writeStdout(message) {
  process.stdout.write(message);

  return;
}

if (isMainModule(import.meta.url) === true) {
  await novaRunScripts();
}
