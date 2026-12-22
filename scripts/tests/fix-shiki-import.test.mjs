import {
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import {
  fixShikiImport,
  main,
  watchShikiImport,
} from '../fix-shiki-import.mjs';
import { writeFixtureFile } from './lib/fixtures/generated-project.mjs';

/**
 * Tests - Fix Shiki Import - Compiled Shim.
 *
 * The CommonJS dynamic-import shim TypeScript emits for shiki, which the
 * script must turn back into a native import.
 *
 * @since 0.0.0
 */
const compiledShim = 'const shiki = await Promise.resolve().then(() => __importStar(require("shiki")));\n';

let packageDirectory = '';
let compiledPath = '';

/**
 * Tests - Fix Shiki Import - Wait For Contents.
 *
 * Polls a file until it holds the expected text or the time runs out, so
 * watch-mode tests do not depend on exact timer order.
 *
 * @param {string} filePath            - File path.
 * @param {string} expected            - Expected.
 * @param {number} [attemptsRemaining] - Attempts remaining.
 *
 * @returns {Promise<string>}
 *
 * @since 0.0.0
 */
async function waitForContents(filePath, expected, attemptsRemaining = 100) {
  const contents = readFileSync(filePath, 'utf-8');

  if (contents === expected || attemptsRemaining <= 1) {
    return contents;
  }

  await delay(20);

  return waitForContents(filePath, expected, attemptsRemaining - 1);
}

/**
 * Tests - Fix Shiki Import - Fix Shiki Import.
 *
 * Runs the rewrite against compiled-module fixtures under the system
 * temporary directory, once and in watch mode.
 *
 * @since 0.0.0
 */
describe('Fix shiki import', () => {
  beforeEach(() => {
    packageDirectory = mkdtempSync(join(tmpdir(), 'nova-fix-shiki-import-'));
    compiledPath = join(packageDirectory, 'build', 'lib', 'rehype-shiki.js');

    return;
  });

  afterEach(() => {
    rmSync(packageDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('rewrites every CommonJS shiki shim to a native import', () => {
    writeFixtureFile(compiledPath, `${compiledShim}${compiledShim}`);

    fixShikiImport(compiledPath);

    expect(readFileSync(compiledPath, 'utf-8')).toBe([
      'const shiki = await import("shiki");',
      'const shiki = await import("shiki");',
      '',
    ].join('\n'));

    return;
  });

  it('leaves an already native module untouched', () => {
    writeFixtureFile(compiledPath, 'const shiki = await import("shiki");\n');

    const before = statSync(compiledPath).mtimeMs;

    fixShikiImport(compiledPath);

    expect(statSync(compiledPath).mtimeMs).toBe(before);

    return;
  });

  it('does nothing before the module is compiled', () => {
    expect(() => fixShikiImport(compiledPath)).not.toThrow();

    return;
  });

  it('patches the module under the working directory once without --watch', () => {
    writeFixtureFile(compiledPath, compiledShim);

    expect(main([], packageDirectory)).toBeUndefined();

    expect(readFileSync(compiledPath, 'utf-8')).toBe('const shiki = await import("shiki");\n');

    return;
  });

  it('patches each rebuild in watch mode until stopped', async () => {
    const stop = main(['--watch'], packageDirectory);

    try {
      expect(stop).toBeTypeOf('function');

      await delay(250);

      writeFixtureFile(compiledPath, compiledShim);

      expect(await waitForContents(compiledPath, 'const shiki = await import("shiki");\n')).toBe('const shiki = await import("shiki");\n');
    } finally {
      if (stop !== undefined) {
        stop();
      }
    }

    return;
  });

  it('stops patching once the watcher is stopped', async () => {
    writeFixtureFile(compiledPath, 'const shiki = await import("shiki");\n');

    const stop = watchShikiImport(compiledPath, 20);

    stop();

    writeFixtureFile(compiledPath, compiledShim);

    await delay(120);

    expect(readFileSync(compiledPath, 'utf-8')).toBe(compiledShim);

    return;
  });

  return;
});
