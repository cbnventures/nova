import {
  mkdtempSync,
  rmSync,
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

import { verifyModuleLoading } from '../verify-docusaurus-module-loading.mjs';
import { writeFixtureFile } from './lib/fixtures/generated-project.mjs';

/**
 * Tests - Verify Docusaurus Module Loading - Fixture Root.
 *
 * Choices that shape one fixture preset package and its stand-in Docusaurus
 * install, each defaulting to a package that loads correctly.
 *
 * @typedef {{
 *   jitiVersion?: string,
 *   loader?: 'missing' | 'present',
 *   nativeOptions?: string,
 *   runner?: boolean,
 *   theme?: 'absent' | 'default' | 'named' | 'null-default' | 'unloaded',
 *   themeOptions?: string,
 *   validateExport?: boolean,
 * }} TestsVerifyDocusaurusModuleLoadingScenario
 *
 * @since 0.0.0
 */

let fixtureRoot = '';

/**
 * Tests - Verify Docusaurus Module Loading - Healthy Options.
 *
 * Validator body that normalizes options itself, as the real preset does,
 * without calling the external validation callback.
 *
 * @since 0.0.0
 */
const healthyOptions = 'return { ...options, persistentCache: false };';

/**
 * Tests - Verify Docusaurus Module Loading - Write Package.
 *
 * Writes a fixture preset build plus the Docusaurus core, utils, and nested
 * Jiti package files the verifier resolves, and returns the package URL.
 *
 * @param {TestsVerifyDocusaurusModuleLoadingScenario} [scenario] - Scenario.
 *
 * @returns {URL}
 *
 * @since 0.0.0
 */
function writePackage(scenario = {}) {
  const packageDirectory = mkdtempSync(join(fixtureRoot, 'preset-'));
  const nodeModules = join(packageDirectory, 'node_modules', '@docusaurus');
  const themeOptions = scenario['themeOptions'] ?? healthyOptions;
  const themeModules = {
    'absent': 'undefined',
    'default': `{ default: { validateOptions: ({ validate, options }) => { ${themeOptions} } } }`,
    'named': `{ validateOptions: ({ validate, options }) => { ${themeOptions} } }`,
    'null-default': `{ default: null, validateOptions: ({ validate, options }) => { ${themeOptions} } }`,
    'unloaded': '{ default: {} }',
  };
  const theme = scenario['theme'] ?? 'default';
  const themeEntry = (theme === 'unloaded') ? '\'missing.js\'' : '\'index.js\'';

  writeFixtureFile(join(packageDirectory, 'package.json'), JSON.stringify({ name: 'fixture-preset' }));
  writeFixtureFile(join(packageDirectory, 'build', 'options.js'), (scenario['validateExport'] === false) ? 'export const validateOptions = undefined;\n' : `export function validateOptions({ validate, options }) { ${scenario['nativeOptions'] ?? healthyOptions} }\n`);
  writeFixtureFile(join(packageDirectory, 'build', 'lib', 'i18n', 'site-context.js'), (scenario['runner'] === false) ? 'export const Runner = undefined;\n' : 'export class Runner {}\n');
  writeFixtureFile(join(packageDirectory, 'build', 'index.js'), 'export default function theme() { return {}; }\n');
  writeFixtureFile(join(nodeModules, 'core', 'package.json'), JSON.stringify({
    name: '@docusaurus/core',
    version: '3.9.2',
  }));
  writeFixtureFile(join(nodeModules, 'core', 'lib', 'server', 'plugins', 'configs.js'), (scenario['loader'] === 'missing') ? 'exports.loadPluginConfigs = undefined;\n' : [
    'const { join } = require(\'node:path\');',
    'exports.loadPluginConfigs = async ({ siteDir, siteConfig }) => {',
    '  const presetName = siteConfig.presets[0][0];',
    `  const themeModule = ${themeModules[theme]};`,
    '  return [',
    '    { entryPath: join(siteDir, \'build\', \'other.js\'), plugin: () => ({}) },',
    `    { entryPath: join(siteDir, 'build', ${themeEntry}), plugin: () => ({ name: presetName }), pluginModule: (themeModule === undefined) ? undefined : { module: themeModule } },`,
    '  ];',
    '};',
    '',
  ].join('\n'));
  writeFixtureFile(join(nodeModules, 'utils', 'package.json'), JSON.stringify({
    name: '@docusaurus/utils',
    version: '3.9.2',
  }));
  writeFixtureFile(join(nodeModules, 'utils', 'node_modules', 'jiti', 'package.json'), JSON.stringify({
    name: 'jiti',
    version: scenario['jitiVersion'] ?? '1.21.7',
  }));

  return pathToFileURL(`${packageDirectory}/`);
}

/**
 * Tests - Verify Docusaurus Module Loading - Verify Docusaurus Module Loading.
 *
 * Runs the native ESM and Docusaurus loader checks against fixture packages
 * under the system temporary directory, one broken export at a time.
 *
 * @since 0.0.0
 */
describe('Verify Docusaurus module loading', () => {
  beforeEach(() => {
    fixtureRoot = mkdtempSync(join(tmpdir(), 'nova-verify-module-loading-'));

    return;
  });

  afterEach(() => {
    rmSync(fixtureRoot, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('accepts a package whose native and Docusaurus-loaded validators work', async () => {
    await expect(verifyModuleLoading(writePackage())).resolves.toBeUndefined();

    return;
  });

  it('finds validateOptions as a named theme export too', async () => {
    await expect(verifyModuleLoading(writePackage({ theme: 'named' }))).resolves.toBeUndefined();

    await expect(verifyModuleLoading(writePackage({ theme: 'null-default' }))).resolves.toBeUndefined();

    return;
  });

  it('requires validateOptions and the site-context Runner from native ESM', async () => {
    await expect(verifyModuleLoading(writePackage({ validateExport: false }))).rejects.toThrow('The native ESM loader did not load validateOptions.');

    await expect(verifyModuleLoading(writePackage({ runner: false }))).rejects.toThrow('The native ESM loader did not load the site-context Runner.');

    return;
  });

  it('requires the native schema to normalize the preset options', async () => {
    await expect(verifyModuleLoading(writePackage({ nativeOptions: 'return { ...options, persistentCache: true };' }))).rejects.toThrow('The native ESM loader did not expose a working Joi options schema.');

    return;
  });

  it('rejects a validator that delegates to the external validation callback', async () => {
    await expect(verifyModuleLoading(writePackage({ nativeOptions: 'return validate(undefined, options);' }))).rejects.toThrow('Nova delegated schema normalization to an external validation callback.');

    return;
  });

  it('requires the Jiti version that Docusaurus bundles', async () => {
    await expect(verifyModuleLoading(writePackage({ jitiVersion: '2.4.0' }))).rejects.toThrow('Expected Docusaurus\' nested Jiti 1.21.7, received 2.4.0.');

    return;
  });

  it('requires the Docusaurus plugin configuration loader', async () => {
    await expect(verifyModuleLoading(writePackage({ loader: 'missing' }))).rejects.toThrow('Docusaurus did not expose its plugin configuration loader.');

    return;
  });

  it('requires Docusaurus to load the theme and its validator', async () => {
    for (const theme of [
      'absent',
      'unloaded',
    ]) {
      await expect(verifyModuleLoading(writePackage({ theme: /** @type {'absent' | 'unloaded'} */ (theme) }))).rejects.toThrow('Docusaurus did not load the preset theme and its validation exports through Jiti.');
    }

    return;
  });

  it('requires the Docusaurus-loaded schema to normalize the preset options', async () => {
    await expect(verifyModuleLoading(writePackage({ themeOptions: 'return { ...options, preset: \'other\', persistentCache: false };' }))).rejects.toThrow('Docusaurus Jiti did not expose a working Joi options schema.');

    return;
  });

  return;
});
