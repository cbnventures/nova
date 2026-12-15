import { strictEqual } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import prompts from 'prompts';
import {
  afterAll,
  afterEach,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as CliScaffoldToolServerless } from '../../../../cli/scaffold/tool/serverless.js';
import { getScaffoldVersion } from '../../../../lib/scaffold-versions.js';

import type {
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_BinCliExists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_CloudflareSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_Config,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_ConfigIoSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_ConfigPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_ConfigSample,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_DeploySource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_Gitignore,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_GitignorePatterns,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_IgnoreEntry,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_InteractiveSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_OutputPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_PackageJson,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkerConfigurationExists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkerSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkspaceConfig,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkspacePath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WranglerSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WranglerTomlExists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_ApiSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_OutputPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_PackageJson,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_VercelConfig,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_WorkspacePath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_WranglerExists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FailureRecord,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FailureResult,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FailureTempConfigExists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FakeWranglerSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_GeneratedTypes,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_LocalConfigPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_LocalConfigRecord,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_LocalConfigResult,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_NoConfigRecord,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_NoConfigResult,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_OutputFilePath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_OutputPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RecordPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RootConfigPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RootConfigRecord,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RootConfigResult,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_ScriptPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_TempConfigExists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_WorkspacePath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_WranglerDir,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_OriginalCwd,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_RejectsAnInvalidTargetBeforeWriting_Exists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_RejectsAnInvalidTargetBeforeWriting_OutputPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ResolvesTheTargetInteractivelyBeforeConfirmingTheScaffold_ApiSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ResolvesTheTargetInteractivelyBeforeConfirmingTheScaffold_OutputPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_SandboxRoot,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_TemporaryBase,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_TemporaryDirectory,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_IndexSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_LandingPageSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_NovaConfig,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_NovaConfigPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_PackageJson,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_PackageJsonPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_ProjectDirectory,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ValidatesDryRunWithoutWriting_Exists,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ValidatesDryRunWithoutWriting_OutputPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_CliIndexSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_ConfigIoSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_DeploySource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_InteractiveSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_ItemSource,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_OutputPath,
  Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_WorkspacePath,
  Tests_Cli_Scaffold_Tool_Serverless_Prompts_MockModule,
} from '../../../../types/tests/cli/scaffold/tool/serverless.test.d.ts';

vi.mock('prompts', () => {
  return {
    default: vi.fn(),
  } satisfies Tests_Cli_Scaffold_Tool_Serverless_Prompts_MockModule;
});

/**
 * Tests - CLI - Scaffold - Tool - Serverless - Run.
 *
 * @since 0.32.0
 */
describe.sequential('CliScaffoldToolServerless.run', async () => {
  const originalCwd: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_OriginalCwd = process.cwd();
  const temporaryDirectory: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_TemporaryDirectory = tmpdir();
  const temporaryBase: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_TemporaryBase = join(temporaryDirectory, 'nova-serverless-test-');
  const sandboxRoot: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_SandboxRoot = await mkdtemp(temporaryBase);

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      force: true,
      recursive: true,
    });

    return;
  });

  afterEach(() => {
    process.chdir(originalCwd);
    process.exitCode = undefined;

    vi.mocked(prompts).mockReset();

    return;
  });

  it('creates the default Cloudflare Workers target as a trackable tool', async () => {
    const outputPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_OutputPath = join(sandboxRoot, 'cloudflare-target');

    process.chdir(sandboxRoot);

    await CliScaffoldToolServerless.run({
      install: false,
      name: 'cloudflare-target',
      nonInteractive: true,
      output: outputPath,
      workspaceName: 'gateway',
    });

    const workspacePath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkspacePath = join(outputPath, 'packages', 'gateway');
    const configSample: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_ConfigSample = await readFile(join(outputPath, 'config.sample.json'), 'utf-8');
    const packageJson: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_PackageJson = await readFile(join(workspacePath, 'package.json'), 'utf-8');
    const configIoSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_ConfigIoSource = await readFile(join(workspacePath, 'src', 'cli', 'commands', 'config-io.ts'), 'utf-8');
    const deploySource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_DeploySource = await readFile(join(workspacePath, 'src', 'cli', 'commands', 'deploy.ts'), 'utf-8');
    const interactiveSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_InteractiveSource = await readFile(join(workspacePath, 'src', 'cli', 'menu', 'interactive.ts'), 'utf-8');
    const workerSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkerSource = await readFile(join(workspacePath, 'src', 'worker', 'index.ts'), 'utf-8');
    const cloudflareSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_CloudflareSource = await readFile(join(workspacePath, 'src', 'lib', 'cloudflare.ts'), 'utf-8');
    const wranglerSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WranglerSource = await readFile(join(workspacePath, 'src', 'lib', 'wrangler.ts'), 'utf-8');
    const gitignore: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_Gitignore = await readFile(join(outputPath, '.gitignore'), 'utf-8');
    const configPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_ConfigPath = join(outputPath, 'nova.config.json');
    const config: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_Config = JSON.parse(await readFile(configPath, 'utf-8')) as Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_Config;
    const workspaceConfig: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkspaceConfig = config['workspaces']['./packages/gateway'];
    const ignoreEntry: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_IgnoreEntry = (config['ignoreFiles'] !== undefined) ? config['ignoreFiles']['./.gitignore'] : undefined;
    const gitignorePatterns: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_GitignorePatterns = (ignoreEntry !== undefined && ignoreEntry['patterns'] !== undefined) ? ignoreEntry['patterns'] : [];

    if (workspaceConfig === undefined) {
      throw new Error('The generated serverless tool should be registered in nova.config.json.');
    }

    let wranglerTomlExists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WranglerTomlExists = true;

    try {
      await access(join(workspacePath, 'wrangler.toml'));
    } catch {
      wranglerTomlExists = false;
    }

    let binCliExists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_BinCliExists = true;

    try {
      await access(join(workspacePath, 'bin', 'cli.mjs'));
    } catch {
      binCliExists = false;
    }

    let workerConfigurationExists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheDefaultCloudflareWorkersTargetAsATrackableTool_WorkerConfigurationExists = true;

    try {
      await access(join(workspacePath, 'worker-configuration.d.ts'));
    } catch {
      workerConfigurationExists = false;
    }

    strictEqual(wranglerTomlExists, false);
    strictEqual(workerConfigurationExists, false);
    strictEqual(binCliExists, false);
    strictEqual(configSample.includes('"worker_name": "cloudflare-target-tool-gateway"'), true);
    strictEqual(packageJson.includes('"gateway": "./build/cli/index.js"'), true);
    strictEqual(packageJson.includes('"manage": "tsx src/cli/index.ts"'), true);
    strictEqual(packageJson.includes('"deploy:worker": "node ./build/cli/index.js deploy"'), true);
    strictEqual(packageJson.includes('"build:copy-config"'), true);
    strictEqual(configIoSource.includes('\'config-subdirs\''), true);
    strictEqual(configIoSource.includes('Bootstrap.getConfigSubdir'), true);
    strictEqual(configIoSource.includes('Bootstrap.listConfigSubdirs'), true);
    strictEqual(configIoSource.includes('Bootstrap.isValidConfigSubdirName'), true);
    strictEqual(configIoSource.includes('ZodError'), true);
    strictEqual(configIoSource.includes('ENOENT'), true);
    strictEqual(configIoSource.includes('worker create <name>'), true);
    strictEqual(deploySource.includes('onCancel'), true);
    strictEqual(deploySource.includes('Logger.warn(\'Deployment cancelled.\')'), true);
    strictEqual(deploySource.includes('Logger.warn(\'Update your user API token at https://dash.cloudflare.com/profile/api-tokens, or your account API token under Manage account > Account API tokens.\')'), true);
    strictEqual(deploySource.includes('".env" or the environment'), true);
    strictEqual(interactiveSource.includes('Bootstrap.isValidConfigSubdirName'), true);
    strictEqual(workerSource.includes('export function createWorker'), true);
    strictEqual(cloudflareSource.includes('verifyToken'), true);
    strictEqual(cloudflareSource.includes('findZone'), true);
    strictEqual(cloudflareSource.includes('findMissingPermissions'), true);
    strictEqual(cloudflareSource.includes('listWorkerDomains'), true);
    strictEqual(wranglerSource.includes('getWranglerCliPath'), true);
    strictEqual(gitignorePatterns.includes('!worker-configuration.d.ts'), false);
    strictEqual(gitignorePatterns.includes('wrangler.toml'), true);
    strictEqual(gitignorePatterns.includes('config.json'), true);
    strictEqual(gitignore.includes('!worker-configuration.d.ts'), false);
    strictEqual(gitignore.includes('wrangler.toml'), true);
    strictEqual(gitignore.includes('config.json'), true);
    strictEqual(workspaceConfig['name'], 'cloudflare-target-tool-gateway');
    strictEqual(workspaceConfig['role'], 'tool');
    strictEqual(workspaceConfig['policy'], 'trackable');

    return;
  });

  it('generates wrangler types without a local config and preserves local or root configs', async () => {
    const outputPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_OutputPath = join(sandboxRoot, 'wrangler-types-target');

    process.chdir(sandboxRoot);

    await CliScaffoldToolServerless.run({
      install: false,
      name: 'wrangler-types-target',
      nonInteractive: true,
      output: outputPath,
      workspaceName: 'gateway',
    });

    const workspacePath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_WorkspacePath = join(outputPath, 'packages', 'gateway');
    const scriptPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_ScriptPath = join(workspacePath, 'scripts', 'generate-wrangler-types.mjs');
    const outputFilePath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_OutputFilePath = join(workspacePath, 'worker-configuration.d.ts');
    const wranglerDir: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_WranglerDir = join(workspacePath, 'node_modules', 'wrangler');
    const recordPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RecordPath = join(outputPath, 'wrangler-invocation.json');

    await mkdir(wranglerDir, { recursive: true });
    await writeFile(join(wranglerDir, 'package.json'), `${JSON.stringify({
      main: './index.cjs',
      name: 'wrangler',
      version: '0.0.0',
    }, null, 2)}\n`, 'utf-8');

    const fakeWranglerSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FakeWranglerSource = [
      'const fs = require("node:fs");',
      'const args = process.argv.slice(2);',
      'const configIndex = args.indexOf("--config");',
      'const configPath = args[configIndex + 1];',
      'const outPath = args[args.length - 1];',
      'const configContent = fs.readFileSync(configPath, "utf-8");',
      'fs.writeFileSync(process.env.RECORD_PATH, JSON.stringify({ configPath, configContent }), "utf-8");',
      'if (process.env.FAKE_WRANGLER_FAIL === "1") { process.exit(2); }',
      'fs.writeFileSync(outPath, [',
      '  "declare namespace Cloudflare {",',
      '  "\\tinterface Env {}",',
      '  "\\tinterface GlobalProps {",',
      '  "\\t\\tmainModule: typeof import(\'./build/worker/index.js\');",',
      '  "\\t}",',
      '  "}",',
      '  "",',
      '].join(String.fromCharCode(10)), "utf-8");',
    ].join('\n');

    await writeFile(join(wranglerDir, 'index.cjs'), `${fakeWranglerSource}\n`, 'utf-8');

    // Case 1: No wrangler.toml exists (CI path) — uses a temporary config in tmpdir() and cleans it up.
    const noConfigResult: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_NoConfigResult = spawnSync(process.execPath, [scriptPath], {
      cwd: workspacePath,
      encoding: 'utf-8',
      env: {
        ...process.env,
        RECORD_PATH: recordPath,
      },
    });

    strictEqual(noConfigResult.status, 0, noConfigResult.stderr);

    const noConfigRecord: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_NoConfigRecord = JSON.parse(await readFile(recordPath, 'utf-8')) as Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_NoConfigRecord;
    const generatedTypes: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_GeneratedTypes = await readFile(outputFilePath, 'utf-8');

    strictEqual(noConfigRecord['configPath'].startsWith(tmpdir()), true);
    strictEqual(noConfigRecord['configContent'].includes('name ='), true);
    strictEqual(noConfigRecord['configContent'].includes(`compatibility_date = "${getScaffoldVersion('cloudflareCompatibilityDate')}"`), true);
    strictEqual(generatedTypes.includes('interface Env {}'), true);
    strictEqual(generatedTypes.includes('GlobalProps'), false);

    let tempConfigExists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_TempConfigExists = true;

    try {
      await access(dirname(noConfigRecord['configPath']));
    } catch {
      tempConfigExists = false;
    }

    strictEqual(tempConfigExists, false);

    // Case 2: Non-zero wrangler exit still cleans up the temporary config directory.
    const failureResult: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FailureResult = spawnSync(process.execPath, [scriptPath], {
      cwd: workspacePath,
      encoding: 'utf-8',
      env: {
        ...process.env,
        FAKE_WRANGLER_FAIL: '1',
        RECORD_PATH: recordPath,
      },
    });

    strictEqual(failureResult.status, 2);

    const failureRecord: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FailureRecord = JSON.parse(await readFile(recordPath, 'utf-8')) as Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FailureRecord;

    let failureTempConfigExists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_FailureTempConfigExists = true;

    try {
      await access(dirname(failureRecord['configPath']));
    } catch {
      failureTempConfigExists = false;
    }

    strictEqual(failureTempConfigExists, false);

    // Case 3: Root wrangler.toml exists — uses root config and leaves it on disk.
    const rootConfigPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RootConfigPath = join(outputPath, 'wrangler.toml');

    await writeFile(rootConfigPath, [
      'name = "root-worker"',
      'compatibility_date = "2025-01-01"',
      '',
    ].join('\n'), 'utf-8');

    const rootConfigResult: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RootConfigResult = spawnSync(process.execPath, [scriptPath], {
      cwd: workspacePath,
      encoding: 'utf-8',
      env: {
        ...process.env,
        RECORD_PATH: recordPath,
      },
    });

    strictEqual(rootConfigResult.status, 0, rootConfigResult.stderr);

    const rootConfigRecord: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RootConfigRecord = JSON.parse(await readFile(recordPath, 'utf-8')) as Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_RootConfigRecord;

    strictEqual(rootConfigRecord['configPath'], rootConfigPath);
    await access(rootConfigPath);

    // Case 4: Local wrangler.toml takes precedence over root config and stays on disk.
    const localConfigPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_LocalConfigPath = join(workspacePath, 'wrangler.toml');

    await writeFile(localConfigPath, [
      'name = "local-worker"',
      'compatibility_date = "2025-01-01"',
      '',
    ].join('\n'), 'utf-8');

    const localConfigResult: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_LocalConfigResult = spawnSync(process.execPath, [scriptPath], {
      cwd: workspacePath,
      encoding: 'utf-8',
      env: {
        ...process.env,
        RECORD_PATH: recordPath,
      },
    });

    strictEqual(localConfigResult.status, 0, localConfigResult.stderr);

    const localConfigRecord: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_LocalConfigRecord = JSON.parse(await readFile(recordPath, 'utf-8')) as Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_GeneratesWranglerTypesWithoutALocalConfigAndPreservesLocalOrRootConfigs_LocalConfigRecord;

    strictEqual(localConfigRecord['configPath'], localConfigPath);
    await access(localConfigPath);

    return;
  });

  it('creates the Vercel Functions target without Cloudflare files', async () => {
    const outputPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_OutputPath = join(sandboxRoot, 'vercel-target');

    process.chdir(sandboxRoot);

    await CliScaffoldToolServerless.run({
      install: false,
      name: 'vercel-target',
      nonInteractive: true,
      output: outputPath,
      target: 'vercel-functions',
      workspaceName: 'gateway',
    });

    const workspacePath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_WorkspacePath = join(outputPath, 'packages', 'gateway');
    const apiSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_ApiSource = await readFile(join(workspacePath, 'api', 'index.ts'), 'utf-8');
    const packageJson: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_PackageJson = await readFile(join(workspacePath, 'package.json'), 'utf-8');
    const vercelConfig: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_VercelConfig = await readFile(join(workspacePath, 'vercel.json'), 'utf-8');

    let wranglerExists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_CreatesTheVercelFunctionsTargetWithoutCloudflareFiles_WranglerExists = true;

    try {
      await access(join(workspacePath, 'wrangler.toml'));
    } catch {
      wranglerExists = false;
    }

    strictEqual(apiSource.includes('return landingPage'), true);
    strictEqual(apiSource.includes('message: \'Not found\''), true);
    strictEqual(packageJson.includes(`"vercel": "${getScaffoldVersion('vercel')}"`), true);
    strictEqual(vercelConfig.includes('"destination": "/api?path=:path*"'), true);
    strictEqual(wranglerExists, false);

    return;
  });

  it('uses the configured repository on the homepage', async () => {
    const projectDirectory: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_ProjectDirectory = join(sandboxRoot, 'repository-homepage');

    await mkdir(projectDirectory, { recursive: true });

    const packageJson: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_PackageJson = JSON.stringify({
      name: 'repository-homepage-project',
      workspaces: ['packages/*'],
    }, null, 2);
    const packageJsonPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_PackageJsonPath = join(projectDirectory, 'package.json');
    const novaConfig: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_NovaConfig = JSON.stringify({
      project: {
        name: {
          slug: 'repository-homepage',
          title: 'Repository Homepage',
        },
      },
      urls: {
        repository: 'https://github.com/example/serverless',
      },
      workspaces: {
        './': {
          name: 'repository-homepage-project',
          role: 'project',
          policy: 'freezable',
        },
      },
    }, null, 2);
    const novaConfigPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_NovaConfigPath = join(projectDirectory, 'nova.config.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');
    await writeFile(novaConfigPath, `${novaConfig}\n`, 'utf-8');

    process.chdir(projectDirectory);

    await CliScaffoldToolServerless.run({
      install: false,
      nonInteractive: true,
      output: './packages/gateway',
      target: 'cloudflare-workers',
      workspaceName: 'gateway',
    });

    const indexSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_IndexSource = await readFile(join(projectDirectory, 'packages', 'gateway', 'src', 'worker', 'index.ts'), 'utf-8');
    const landingPageSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_UsesTheConfiguredRepositoryOnTheHomepage_LandingPageSource = await readFile(join(projectDirectory, 'packages', 'gateway', 'src', 'worker', 'landing-page.ts'), 'utf-8');

    strictEqual(indexSource.includes('landingPage(\'repository-homepage\', \'https://github.com/example/serverless\', request.method === \'HEAD\')'), true);
    strictEqual(indexSource.includes('[__PROJECT_REPOSITORY__]'), false);
    strictEqual(landingPageSource.includes('class="button ghost"'), true);
    strictEqual(landingPageSource.includes('target="_blank" rel="noopener noreferrer"'), true);

    return;
  });

  it('resolves the target interactively before confirming the scaffold', async () => {
    const outputPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ResolvesTheTargetInteractivelyBeforeConfirmingTheScaffold_OutputPath = join(sandboxRoot, 'interactive-target');

    vi.mocked(prompts)
      .mockResolvedValueOnce({ target: 'vercel-functions' })
      .mockResolvedValueOnce({ confirmed: true });

    process.chdir(sandboxRoot);

    await CliScaffoldToolServerless.run({
      install: false,
      name: 'interactive-target',
      output: outputPath,
      workspaceName: 'serverless',
    });

    const apiSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ResolvesTheTargetInteractivelyBeforeConfirmingTheScaffold_ApiSource = await readFile(join(outputPath, 'packages', 'serverless', 'api', 'index.ts'), 'utf-8');

    strictEqual(apiSource.includes('Vercel Function'), true);
    strictEqual(vi.mocked(prompts).mock.calls.length, 2);

    return;
  });

  it('rejects an invalid target before writing', async () => {
    const outputPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_RejectsAnInvalidTargetBeforeWriting_OutputPath = join(sandboxRoot, 'invalid-target');

    process.chdir(sandboxRoot);

    await CliScaffoldToolServerless.run({
      install: false,
      name: 'invalid-target',
      nonInteractive: true,
      output: outputPath,
      target: 'unsupported',
      workspaceName: 'serverless',
    });

    let exists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_RejectsAnInvalidTargetBeforeWriting_Exists = true;

    try {
      await access(outputPath);
    } catch {
      exists = false;
    }

    strictEqual(process.exitCode, 1);
    strictEqual(exists, false);

    return;
  });

  it('validates dry run without writing', async () => {
    const outputPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ValidatesDryRunWithoutWriting_OutputPath = join(sandboxRoot, 'dry-run');

    process.chdir(sandboxRoot);

    await CliScaffoldToolServerless.run({
      dryRun: true,
      install: false,
      name: 'dry-run',
      nonInteractive: true,
      output: outputPath,
      target: 'cloudflare-workers',
      workspaceName: 'serverless',
    });

    let exists: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_ValidatesDryRunWithoutWriting_Exists = true;

    try {
      await access(outputPath);
    } catch {
      exists = false;
    }

    strictEqual(process.exitCode, undefined);
    strictEqual(exists, false);

    return;
  });

  it('wires namespaced default seeding, worker-scoped env, non-creating validators, and worker folder management', async () => {
    const outputPath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_OutputPath = join(sandboxRoot, 'cloudflare-worker-management');

    process.chdir(sandboxRoot);

    await CliScaffoldToolServerless.run({
      install: false,
      name: 'cloudflare-worker-management',
      nonInteractive: true,
      output: outputPath,
      target: 'cloudflare-workers',
      workspaceName: 'gateway',
    });

    const workspacePath: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_WorkspacePath = join(outputPath, 'packages', 'gateway');
    const itemSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_ItemSource = await readFile(join(workspacePath, 'src', 'lib', 'item.ts'), 'utf-8');
    const configIoSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_ConfigIoSource = await readFile(join(workspacePath, 'src', 'cli', 'commands', 'config-io.ts'), 'utf-8');
    const deploySource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_DeploySource = await readFile(join(workspacePath, 'src', 'cli', 'commands', 'deploy.ts'), 'utf-8');
    const cliIndexSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_CliIndexSource = await readFile(join(workspacePath, 'src', 'cli', 'index.ts'), 'utf-8');
    const interactiveSource: Tests_Cli_Scaffold_Tool_Serverless_CliScaffoldToolServerlessRun_WiresNamespacedDefaultSeedingWorkerScopedEnvNonCreatingValidatorsAndWorkerFolderManagement_InteractiveSource = await readFile(join(workspacePath, 'src', 'cli', 'menu', 'interactive.ts'), 'utf-8');

    // 1. Default namespaced first-run seeding + legacy root entries constant
    strictEqual(itemSource.includes('DEFAULT_WORKER_FOLDER'), true);
    strictEqual(itemSource.includes('\'default\''), true);
    strictEqual(itemSource.includes('legacyRootConfigEntries'), true);
    strictEqual(configIoSource.includes('Bootstrap.getConfigSubdir(APP_NAME, DEFAULT_WORKER_FOLDER)'), true);
    strictEqual(configIoSource.includes('Bootstrap.getConfigDir(APP_NAME)'), false);
    strictEqual(configIoSource.includes('Bootstrap.getConfigSubdirPath(APP_NAME, workerFolder)'), true);
    strictEqual(configIoSource.includes('Bootstrap.migrateRootConfigToSubdir'), true);
    strictEqual(configIoSource.includes('Bootstrap.renameConfigSubdir'), true);
    strictEqual(configIoSource.includes('Bootstrap.deleteConfigSubdir'), true);

    // 2. Active worker .env placement (never falls back to un-namespaced root)
    strictEqual(deploySource.includes('Bootstrap.getConfigDir(APP_NAME)'), false);
    strictEqual(deploySource.includes('writeEnvValue(ENV_CLOUDFLARE_TOKEN_KEY, token, configDir)'), true);

    // 3. Non-creating prompt validators in interactive.ts
    strictEqual(interactiveSource.includes('Bootstrap.getConfigSubdirPath(APP_NAME,'), true);
    strictEqual(interactiveSource.includes('Bootstrap.getConfigSubdir('), false);

    // 4. CLI worker migrate/rename/delete commands
    strictEqual(cliIndexSource.includes('.command(\'migrate [target]\')'), true);
    strictEqual(cliIndexSource.includes('.command(\'rename <old> <new>\')'), true);
    strictEqual(cliIndexSource.includes('.command(\'delete <name>\')'), true);
    strictEqual(cliIndexSource.includes('-y, --yes'), true);

    // 5. Interactive TUI worker folder management & explicit delete confirmation
    strictEqual(interactiveSource.includes('Manage Worker Folders'), true);
    strictEqual(interactiveSource.includes('Migrate Legacy Root Config'), true);
    strictEqual(interactiveSource.includes('Rename Worker Folder'), true);
    strictEqual(interactiveSource.includes('Delete Worker Folder'), true);
    strictEqual(interactiveSource.includes('initial: false'), true);

    // 6. UX guards: pre-delete validation before --yes/prompt, migrate short-circuit, post-delete status log
    strictEqual(cliIndexSource.includes('Bootstrap.getConfigSubdirPath(APP_NAME, name)'), true);
    strictEqual(cliIndexSource.indexOf('Bootstrap.getConfigSubdirPath(APP_NAME, name)') < cliIndexSource.indexOf('Refusing to delete worker folder'), true);
    strictEqual(interactiveSource.includes('if (legacyPresent === false)'), true);
    strictEqual(interactiveSource.indexOf('if (legacyPresent === false)') < interactiveSource.indexOf('Target worker folder name:'), true);
    strictEqual(interactiveSource.includes('const remainingConfigs: Cli_Menu_Interactive_StringList = discoverConfigDirs();'), true);
    strictEqual(interactiveSource.includes('No configs remaining. Created a fresh'), true);
    strictEqual(interactiveSource.includes('Switched active worker config to'), true);

    return;
  });

  return;
});
