import {
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import { isMainModule } from '../../lib/is-main-module.mjs';
import { createCommandRunner } from '../../lib/scaffold-commands.mjs';

let temporaryDirectory = '';

/**
 * Tests - Lib - Is Main Module - Is Main Module.
 *
 * Checks the run-directly guard against real script files, symlinks, and a
 * real Node.js launch under the system temporary directory.
 *
 * @since 0.0.0
 */
describe('Is main module', () => {
  beforeEach(() => {
    temporaryDirectory = realpathSync(mkdtempSync(join(tmpdir(), 'nova-is-main-module-')));

    return;
  });

  afterEach(() => {
    rmSync(temporaryDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('matches the module Node.js was asked to run, including through a symlink', () => {
    const scriptPath = join(temporaryDirectory, 'script.mjs');
    const linkPath = join(temporaryDirectory, 'link.mjs');

    writeFileSync(scriptPath, '', 'utf-8');
    symlinkSync(scriptPath, linkPath);

    expect(isMainModule(pathToFileURL(scriptPath).href, scriptPath)).toBe(true);

    expect(isMainModule(pathToFileURL(scriptPath).href, linkPath)).toBe(true);

    return;
  });

  it('does not match another module, a missing entry, or no entry', () => {
    const scriptPath = join(temporaryDirectory, 'script.mjs');
    const otherPath = join(temporaryDirectory, 'other.mjs');

    writeFileSync(scriptPath, '', 'utf-8');
    writeFileSync(otherPath, '', 'utf-8');

    expect(isMainModule(pathToFileURL(scriptPath).href, otherPath)).toBe(false);

    expect(isMainModule(pathToFileURL(scriptPath).href, join(temporaryDirectory, 'missing.mjs'))).toBe(false);

    expect(isMainModule(pathToFileURL(scriptPath).href, undefined)).toBe(false);

    return;
  });

  it('reads the running script from process.argv by default', () => {
    expect(isMainModule(import.meta.url)).toBe(false);

    return;
  });

  it('runs a guarded main task only when the script is launched directly', () => {
    const helperUrl = pathToFileURL(join(process.cwd(), 'scripts', 'lib', 'is-main-module.mjs')).href;
    const scriptPath = join(temporaryDirectory, 'guarded.mjs');
    const importerPath = join(temporaryDirectory, 'importer.mjs');
    const runner = createCommandRunner();

    writeFileSync(scriptPath, [
      `import { isMainModule } from ${JSON.stringify(helperUrl)};`,
      'if (isMainModule(import.meta.url) === true) {',
      '  process.stdout.write(\'main ran\');',
      '}',
      '',
    ].join('\n'), 'utf-8');
    writeFileSync(importerPath, `import ${JSON.stringify(pathToFileURL(scriptPath).href)};\n`, 'utf-8');

    expect(runner.read(process.execPath, [scriptPath], temporaryDirectory)).toBe('main ran');

    expect(runner.read(process.execPath, [importerPath], temporaryDirectory)).toBe('');

    return;
  });

  return;
});
