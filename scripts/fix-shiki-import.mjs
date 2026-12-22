import {
  existsSync,
  readFileSync,
  unwatchFile,
  watchFile,
  writeFileSync,
} from 'node:fs';
import { resolve } from 'node:path';

import { isMainModule } from './lib/is-main-module.mjs';
import { PATTERN_SHIKI_CJS_REQUIRE } from './lib/regex.mjs';

/**
 * Fix Shiki Import - Fix Shiki Import.
 *
 * Reads the compiled module and rewrites the CommonJS shiki shim to a native
 * import, writing the file back only when the content actually changed.
 *
 * @param {string} file - File.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function fixShikiImport(file) {
  if (existsSync(file) === false) {
    return;
  }

  const original = readFileSync(file, 'utf-8');

  const rewritten = original.replace(
    new RegExp(PATTERN_SHIKI_CJS_REQUIRE, 'g'),
    'import("shiki")',
  );

  if (rewritten !== original) {
    writeFileSync(file, rewritten, 'utf-8');
  }

  return;
}

/**
 * Fix Shiki Import - Watch Shiki Import.
 *
 * Polls the target file so the watcher can start before it exists, and runs
 * the rewrite after each rebuild settles. Returns a function that stops it.
 *
 * @param {string} file       - File.
 * @param {number} [interval] - Interval.
 *
 * @returns {() => void}
 *
 * @since 0.0.0
 */
export function watchShikiImport(file, interval = 200) {
  let timeout = /** @type {NodeJS.Timeout | undefined} */ (undefined);

  /**
   * Fix Shiki Import - Watch Shiki Import - On Change.
   *
   * Restarts the settle timer on every poll that saw a change, so the rewrite
   * runs once the compiler has finished writing.
   *
   * @returns {void}
   *
   * @since 0.0.0
   */
  const onChange = () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fixShikiImport(file), interval);

    return;
  };

  watchFile(file, { interval }, onChange);

  return () => {
    clearTimeout(timeout);
    unwatchFile(file, onChange);

    return;
  };
}

/**
 * Fix Shiki Import - Main.
 *
 * Patches the preset's compiled rehype-shiki module once, and with --watch
 * keeps patching it after every rebuild.
 *
 * @param {string[]} [args] - Args.
 * @param {string}   [cwd]  - Cwd.
 *
 * @returns {(() => void) | undefined}
 *
 * @since 0.0.0
 */
export function main(args = process.argv.slice(2), cwd = process.cwd()) {
  const file = resolve(cwd, 'build/lib/rehype-shiki.js');

  fixShikiImport(file);

  if (args.includes('--watch') === true) {
    return watchShikiImport(file);
  }

  return undefined;
}

if (isMainModule(import.meta.url) === true) {
  main();
}
