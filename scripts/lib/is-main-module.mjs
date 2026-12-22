import { realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Lib - Is Main Module - Is Main Module.
 *
 * Reports whether a module is the script Node.js was asked to run, so each
 * repository script can be imported by tests without running its main task.
 *
 * @param {string}             moduleUrl   - Module url.
 * @param {string | undefined} [entryPath] - Entry path.
 *
 * @returns {boolean}
 *
 * @since 0.0.0
 */
export function isMainModule(moduleUrl, entryPath = process.argv[1]) {
  if (entryPath === undefined) {
    return false;
  }

  try {
    return pathToFileURL(realpathSync(entryPath)).href === moduleUrl;
  } catch {
    return false;
  }
}
