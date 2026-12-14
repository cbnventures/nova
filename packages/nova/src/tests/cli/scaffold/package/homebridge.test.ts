import {
  deepStrictEqual,
  notStrictEqual,
  ok,
  strictEqual,
} from 'node:assert/strict';
import {
  mkdtemp,
  readFile,
  rm,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner as CliScaffoldPackageHomebridge } from '../../../../cli/scaffold/package/homebridge.js';
import { Runner as LibNovaConfig } from '../../../../lib/nova-config.js';

import type {
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ContinuesWhenProjectKeywordsIncludeHomebridgePluginOrAreNotSet_FirstResult,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ContinuesWhenProjectKeywordsIncludeHomebridgePluginOrAreNotSet_ResolveReplacements,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ContinuesWhenProjectKeywordsIncludeHomebridgePluginOrAreNotSet_SecondResult,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_OriginalCwd,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_SandboxRoot,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_ConfigTsconfig,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_OutputPath,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_PackageJson,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_RootTsconfig,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_TestsTsconfig,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_VitestConfig,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_VitestSetup,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_WorkspaceDirectory,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_WritesNoFilesWhenProjectKeywordsLackHomebridgePlugin_ResolveReplacements,
  Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_WritesNoFilesWhenProjectKeywordsLackHomebridgePlugin_Result,
} from '../../../../types/tests/cli/scaffold/package/homebridge.test.d.ts';

/**
 * Tests - CLI - Scaffold - Package - Homebridge - CLI Scaffold Package Homebridge.
 *
 * @since 0.49.0
 */
describe.sequential('CliScaffoldPackageHomebridge', async () => {
  const originalCwd: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_OriginalCwd = process.cwd();
  const sandboxRoot: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_SandboxRoot = await mkdtemp(join(tmpdir(), 'nova-scaffold-homebridge-'));

  afterEach(() => {
    vi.restoreAllMocks();

    process.chdir(originalCwd);
    process.exitCode = 0;

    return;
  });

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('writes no files when project keywords lack homebridge-plugin', async () => {
    vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      project: {
        keywords: ['homekit'],
      },
    });

    vi.spyOn(process['stderr'], 'write').mockImplementation(() => true);

    const resolveReplacements: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_WritesNoFilesWhenProjectKeywordsLackHomebridgePlugin_ResolveReplacements = Reflect.get(CliScaffoldPackageHomebridge, 'resolveReplacements') as Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_WritesNoFilesWhenProjectKeywordsLackHomebridgePlugin_ResolveReplacements;
    const result: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_WritesNoFilesWhenProjectKeywordsLackHomebridgePlugin_Result = await Reflect.apply(resolveReplacements, CliScaffoldPackageHomebridge, [
      'example',
      '/example/project',
    ]);

    strictEqual(result, undefined);

    strictEqual(process.exitCode, 1);

    expect(process['stderr']['write']).toHaveBeenCalledWith(expect.stringContaining('does not include "homebridge-plugin", which the npm keywords of the Homebridge plugin "./packages/example" must contain.'));

    return;
  });

  it('continues when project keywords include homebridge-plugin or are not set', async () => {
    vi.spyOn(LibNovaConfig.prototype, 'load')
      .mockResolvedValueOnce({
        project: {
          keywords: [
            'homekit',
            'homebridge-plugin',
          ],
        },
      })
      .mockResolvedValueOnce({});

    const resolveReplacements: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ContinuesWhenProjectKeywordsIncludeHomebridgePluginOrAreNotSet_ResolveReplacements = Reflect.get(CliScaffoldPackageHomebridge, 'resolveReplacements') as Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ContinuesWhenProjectKeywordsIncludeHomebridgePluginOrAreNotSet_ResolveReplacements;
    const firstResult: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ContinuesWhenProjectKeywordsIncludeHomebridgePluginOrAreNotSet_FirstResult = await Reflect.apply(resolveReplacements, CliScaffoldPackageHomebridge, [
      'example',
      '/example/project',
    ]);
    const secondResult: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ContinuesWhenProjectKeywordsIncludeHomebridgePluginOrAreNotSet_SecondResult = await Reflect.apply(resolveReplacements, CliScaffoldPackageHomebridge, [
      'example',
      '/example/project',
    ]);

    ok(firstResult instanceof Map);
    ok(secondResult instanceof Map);

    notStrictEqual(process.exitCode, 1);

    return;
  });

  it('scaffolds root tsconfig, vitest setup, and relative plugin path', async () => {
    const outputPath: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_OutputPath = join(sandboxRoot, 'generic-plugin');
    const workspaceDirectory: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_WorkspaceDirectory = join(outputPath, 'packages', 'lights');

    process.chdir(sandboxRoot);

    await CliScaffoldPackageHomebridge.run({
      install: false,
      name: 'generic-plugin',
      nonInteractive: true,
      output: outputPath,
      workspaceName: 'lights',
    });

    const packageJson: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_PackageJson = JSON.parse(await readFile(join(workspaceDirectory, 'package.json'), 'utf-8')) as Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_PackageJson;
    const rootTsconfig: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_RootTsconfig = JSON.parse(await readFile(join(workspaceDirectory, 'tsconfig.json'), 'utf-8')) as Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_RootTsconfig;
    const configTsconfig: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_ConfigTsconfig = JSON.parse(await readFile(join(workspaceDirectory, 'tsconfig.config.json'), 'utf-8')) as Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_ConfigTsconfig;
    const testsTsconfig: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_TestsTsconfig = JSON.parse(await readFile(join(workspaceDirectory, 'tsconfig.tests.json'), 'utf-8')) as Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_TestsTsconfig;
    const vitestConfig: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_VitestConfig = await readFile(join(workspaceDirectory, 'vitest.config.mts'), 'utf-8');
    const vitestSetup: Tests_Cli_Scaffold_Package_Homebridge_CliScaffoldPackageHomebridge_ScaffoldsRootTsconfigVitestSetupAndRelativePluginPath_VitestSetup = await readFile(join(workspaceDirectory, 'vitest.setup.ts'), 'utf-8');

    strictEqual(packageJson['scripts']['prod:homebridge'], 'npm run build && homebridge --debug --keep-orphans --plugin-path .');
    deepStrictEqual(rootTsconfig, {
      files: [],
      references: [
        { path: './tsconfig.config.json' },
        { path: './tsconfig.source.json' },
        { path: './tsconfig.tests.json' },
      ],
    });
    ok(configTsconfig['include'].includes('./vitest.setup.ts'));
    ok(testsTsconfig['include'].includes('./vitest.config.mts'));
    ok(vitestConfig.includes('setupFiles: [\'./vitest.setup.ts\']'));
    ok(vitestSetup.includes('VitestSetup.register('));

    return;
  });

  return;
});
