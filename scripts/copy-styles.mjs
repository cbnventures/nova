import {
  copyFile,
  mkdir,
  readdir,
  rename,
  rm,
  stat,
} from 'node:fs/promises';
import {
  dirname,
  join,
  relative,
  resolve,
} from 'node:path';

import chokidar from 'chokidar';

import { isMainModule } from './lib/is-main-module.mjs';

/**
 * Copy Styles - Style Paths.
 *
 * The folders one copy works with, all resolved from the package directory
 * the script runs in.
 *
 * @typedef {{
 *   backup: string,
 *   build: string,
 *   dest: string,
 *   root: string,
 *   src: string,
 *   staging: string,
 * }} CopyStylesStylePaths
 *
 * @since 0.0.0
 */

/**
 * Copy Styles - Resolve Style Paths.
 *
 * Resolves the source styles tree, the built tree webpack and the demos read,
 * and the staging and backup folders used for the atomic swap.
 *
 * @param {string} [cwd] - Cwd.
 *
 * @returns {CopyStylesStylePaths}
 *
 * @since 0.0.0
 */
export function resolveStylePaths(cwd = process.cwd()) {
  return {
    backup: resolve(cwd, './build/.styles-old'),
    build: resolve(cwd, './build'),
    dest: resolve(cwd, './build/styles'),
    root: cwd,
    src: resolve(cwd, './src/styles'),
    staging: resolve(cwd, './build/.styles-new'),
  };
}

/**
 * Copy Styles - Exists.
 *
 * Resolves whether a path is present on disk, swallowing the stat rejection so
 * callers can branch without a try/catch.
 *
 * @param {string} path - Path.
 *
 * @returns {Promise<boolean>}
 *
 * @since 0.0.0
 */
async function exists(path) {
  return stat(path).then(() => true).catch(() => false);
}

/**
 * Copy Styles - Copy Dir.
 *
 * Recursively copies a directory tree using only stable fs/promises primitives
 * (readdir + copyFile), so the engines range can stay at `^22` without relying
 * on `cp`, which remains experimental until Node.js 22.3.
 *
 * @param {string} from - From.
 * @param {string} to   - To.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function copyDir(from, to) {
  await mkdir(to, { recursive: true });

  const entries = await readdir(from, { withFileTypes: true });

  await Promise.all(entries.map((entry) => {
    const fromPath = join(from, entry.name);
    const toPath = join(to, entry.name);

    if (entry.isDirectory() === true) {
      return copyDir(fromPath, toPath);
    }

    return copyFile(fromPath, toPath);
  }));

  return;
}

/**
 * Copy Styles - One Shot Copy.
 *
 * Copies the source tree into a staging dir then atomically swaps it into
 * place, so webpack watchers only ever see a complete destination.
 *
 * @param {CopyStylesStylePaths} paths - Paths.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function oneShotCopy(paths) {
  const backup = paths['backup'];
  const build = paths['build'];
  const dest = paths['dest'];
  const src = paths['src'];
  const staging = paths['staging'];

  // Clean any leftover staging or backup from a prior failure.
  await rm(staging, {
    recursive: true,
    force: true,
  });

  await rm(backup, {
    recursive: true,
    force: true,
  });

  // Ensure build/ exists so the renames below have a destination.
  await mkdir(build, { recursive: true });

  // Copy the source tree into staging. Target is untouched during this step.
  await copyDir(src, staging);

  // Atomic swap: target -> backup, then staging -> target.
  if (await exists(dest) === true) {
    await rename(dest, backup);
  }

  await rename(staging, dest);

  // Remove the old backup. Failure here doesn't affect correctness.
  await rm(backup, {
    recursive: true,
    force: true,
  });

  return;
}

/**
 * Copy Styles - Dest Of.
 *
 * Maps a source path to its matching destination path by rebasing it from the
 * source tree onto the built tree.
 *
 * @param {CopyStylesStylePaths} paths   - Paths.
 * @param {string}               srcPath - Src path.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function destOf(paths, srcPath) {
  return resolve(paths['dest'], relative(paths['src'], srcPath));
}

/**
 * Copy Styles - Log.
 *
 * Writes a single watch-mode line to stdout describing which file changed,
 * normalizing the path to be relative to the source tree.
 *
 * @param {CopyStylesStylePaths} paths   - Paths.
 * @param {string}               action  - Action.
 * @param {string}               srcPath - Src path.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function log(paths, action, srcPath) {
  process.stdout.write(`[copy-styles:watch] ${action}: ${relative(paths['src'], srcPath) || '.'}\n`);

  return;
}

/**
 * Copy Styles - Start Watcher.
 *
 * Watches the source tree with chokidar and mirrors each add, change, and
 * removal into the built tree so dev demos see edits without a rebuild.
 *
 * @param {CopyStylesStylePaths} paths - Paths.
 *
 * @returns {chokidar.FSWatcher}
 *
 * @since 0.0.0
 */
export function startWatcher(paths) {
  const src = paths['src'];
  const watcher = chokidar.watch(src, { ignoreInitial: true });

  watcher.on('add', async (path) => {
    const target = destOf(paths, path);

    await mkdir(dirname(target), { recursive: true });
    await copyFile(path, target);
    log(paths, 'add', path);

    return;
  });

  watcher.on('change', async (path) => {
    const target = destOf(paths, path);

    await copyFile(path, target);
    log(paths, 'change', path);

    return;
  });

  watcher.on('unlink', async (path) => {
    const target = destOf(paths, path);

    await rm(target, { force: true });
    log(paths, 'unlink', path);

    return;
  });

  watcher.on('addDir', async (path) => {
    if (path === src) {
      return;
    }

    const target = destOf(paths, path);

    await mkdir(target, { recursive: true });
    log(paths, 'addDir', path);

    return;
  });

  watcher.on('unlinkDir', async (path) => {
    const target = destOf(paths, path);

    await rm(target, {
      recursive: true,
      force: true,
    });
    log(paths, 'unlinkDir', path);

    return;
  });

  watcher.on('error', (err) => {
    process.stderr.write(`[copy-styles:watch] error: ${err}\n`);

    return;
  });

  watcher.on('ready', () => {
    process.stdout.write(`[copy-styles:watch] ready - watching ${relative(paths['root'], src)}\n`);

    return;
  });

  return watcher;
}

/**
 * Copy Styles - Copy Styles.
 *
 * Performs the initial one-shot copy and, in watch mode, hands off to the
 * chokidar watcher for incremental updates.
 *
 * @param {object}  [options]       - Options.
 * @param {string}  [options.cwd]   - Cwd.
 * @param {boolean} [options.watch] - Watch.
 *
 * @returns {Promise<chokidar.FSWatcher | undefined>}
 *
 * @since 0.0.0
 */
export async function copyStyles(options = {}) {
  const paths = resolveStylePaths(options['cwd']);

  await oneShotCopy(paths);

  if (options['watch'] === true) {
    return startWatcher(paths);
  }

  return undefined;
}

/**
 * Copy Styles - Failure Message.
 *
 * Names the package script that failed, so the build log points at the
 * one-shot copy or the dev watcher.
 *
 * @param {unknown} error     - Error.
 * @param {boolean} watchMode - Watch mode.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function failureMessage(error, watchMode) {
  const failureLabel = (watchMode === true) ? 'dev:watch-styles failed:' : 'build:copy-styles failed:';

  return `${failureLabel} ${error}\n`;
}

if (isMainModule(import.meta.url) === true) {
  const watchMode = process.argv.includes('--watch');

  copyStyles({ watch: watchMode }).catch((err) => {
    process.stderr.write(failureMessage(err, watchMode));

    return process.exit(1);
  });
}
