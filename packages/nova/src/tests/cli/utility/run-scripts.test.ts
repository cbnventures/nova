import { strictEqual } from 'node:assert/strict';
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  realpath,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';

import { afterAll, describe, it } from 'vitest';

import { Runner as CliUtilityRunScripts } from '../../../cli/utility/run-scripts.js';
import { Runner as LibRunScripts } from '../../../lib/run-scripts.js';

import type {
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_DelegatesTheRepositoryBootstrapToTheSharedRunner_BootstrapScriptContents,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_DelegatesTheRepositoryBootstrapToTheSharedRunner_BootstrapScriptPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_CapturedStderr,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_CapturedStdout,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalSigintListeners,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalSigtermListeners,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalStderrWrite,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalStdoutWrite,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_Output,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_OutputPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_OriginalCwd,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_NodeEnv,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_OriginalNodeEnv,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_Output,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_OutputPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_OutputExists,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_CapturedOutput,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_CapturedOutputWithoutControlCharacters,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_CapturedWrites,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_ChunkString,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_ExpectedColoredHelloA,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesClosingSectionA,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesClosingSectionB,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesColoredHelloA,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesHelloA,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesHelloB,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesOpeningSectionA,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesOpeningSectionB,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesTaskA,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesTaskB,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_OriginalStdoutWrite,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileA,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileAPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileB,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileBPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_Output,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_OutputPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SandboxRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_NodeEnv,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_OriginalNodeEnv,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_Output,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_OutputPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_NodeEnv,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_OriginalNodeEnv,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_Output,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_OutputPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ConfigPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitOutput,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitOutputPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitRealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitOutput,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitOutputPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitRealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_OriginalCloudflareEnvironment,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_MissingFilePath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_SecondRan,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_CapturedStderr,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_CapturedStdout,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_OriginalStderrWrite,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_OriginalStdoutWrite,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_Summary,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TemporaryDirectory,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TemporaryPrefix,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_ExitCode,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_Infos,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_OutputExists,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_RealProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_PackageJson,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_PackageJsonPath,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_ProjectRoot,
  Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_RealProjectRoot,
} from '../../../types/tests/cli/utility/run-scripts.test.d.ts';

/**
 * Tests - CLI - Utility - Run Scripts - Run.
 *
 * @since 0.14.0
 */
describe('CliUtilityRunScripts.run', async () => {
  const originalCwd: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_OriginalCwd = process.cwd();
  const temporaryDirectory: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TemporaryDirectory = tmpdir();
  const temporaryPrefix: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TemporaryPrefix = join(temporaryDirectory, `nova-${'test'}-`);
  const sandboxRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SandboxRoot = await mkdtemp(temporaryPrefix);

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('delegates the repository bootstrap to the shared runner', async () => {
    const bootstrapScriptPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_DelegatesTheRepositoryBootstrapToTheSharedRunner_BootstrapScriptPath = join(originalCwd, '..', '..', 'scripts', 'nova-run-scripts.mjs');
    const bootstrapScriptContents: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_DelegatesTheRepositoryBootstrapToTheSharedRunner_BootstrapScriptContents = await readFile(bootstrapScriptPath, 'utf-8');

    strictEqual(bootstrapScriptContents.includes('../packages/nova/src/lib/run-scripts.ts'), true);
    strictEqual(bootstrapScriptContents.includes('from \'node:child_process\''), false);
    strictEqual(bootstrapScriptContents.includes('fsCache: false'), true);
    strictEqual(bootstrapScriptContents.includes('moduleCache: false'), true);
    strictEqual(bootstrapScriptContents.includes('\'dry-run\''), true);

    return;
  });

  it('runs scripts sequentially', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_ProjectRoot = join(sandboxRoot, 'sequential');

    await mkdir(projectRoot, { recursive: true });

    // Create a "package.json" with scripts that write to a shared file.
    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_PackageJson = JSON.stringify({
      name: 'test-sequential',
      scripts: {
        'build:first': 'node -e "require(\'fs\').appendFileSync(\'output.txt\', \'first\\n\')"',
        'build:second': 'node -e "require(\'fs\').appendFileSync(\'output.txt\', \'second\\n\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'build:*',
      sequential: true,
    });

    strictEqual(process.exitCode, undefined);

    const outputPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_OutputPath = join(realProjectRoot, 'output.txt');
    const output: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsSequentially_Output = await readFile(outputPath, 'utf-8');

    strictEqual(output, 'first\nsecond\n');

    return;
  });

  it('sets an explicit production environment without mutating the parent', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_ProjectRoot = join(sandboxRoot, 'production-environment');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_PackageJson = JSON.stringify({
      name: 'test-production-environment',
      scripts: {
        'compile:environment': 'node -e "require(\'fs\').writeFileSync(\'environment.txt\', process.env.NODE_ENV ?? \'\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_RealProjectRoot = await realpath(projectRoot);
    const originalNodeEnv: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_OriginalNodeEnv = process.env['NODE_ENV'];

    process.chdir(realProjectRoot);

    Reflect.set(process.env, 'NODE_ENV', 'development');

    try {
      await CliUtilityRunScripts.run({
        nodeEnv: 'production',
        pattern: 'compile:*',
        sequential: true,
      });

      const nodeEnv: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_NodeEnv = process.env['NODE_ENV'];

      strictEqual(nodeEnv, 'development');
    } finally {
      if (originalNodeEnv === undefined) {
        Reflect.deleteProperty(process.env, 'NODE_ENV');
      } else {
        Reflect.set(process.env, 'NODE_ENV', originalNodeEnv);
      }
    }

    const outputPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_OutputPath = join(realProjectRoot, 'environment.txt');
    const output: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitProductionEnvironmentWithoutMutatingTheParent_Output = await readFile(outputPath, 'utf-8');

    strictEqual(output, 'production');

    return;
  });

  it('sets an explicit development environment in parallel', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_ProjectRoot = join(sandboxRoot, 'development-environment');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_PackageJson = JSON.stringify({
      name: 'test-development-environment',
      scripts: {
        'watch:environment': 'node -e "require(\'fs\').writeFileSync(\'environment.txt\', process.env.NODE_ENV ?? \'\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_RealProjectRoot = await realpath(projectRoot);
    const originalNodeEnv: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_OriginalNodeEnv = process.env['NODE_ENV'];

    process.chdir(realProjectRoot);

    Reflect.set(process.env, 'NODE_ENV', 'production');

    try {
      await CliUtilityRunScripts.run({
        nodeEnv: 'development',
        pattern: 'watch:*',
        parallel: true,
        buffer: '100',
      });

      const nodeEnv: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_NodeEnv = process.env['NODE_ENV'];

      strictEqual(nodeEnv, 'production');
    } finally {
      if (originalNodeEnv === undefined) {
        Reflect.deleteProperty(process.env, 'NODE_ENV');
      } else {
        Reflect.set(process.env, 'NODE_ENV', originalNodeEnv);
      }
    }

    const outputPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_OutputPath = join(realProjectRoot, 'environment.txt');
    const output: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsAnExplicitDevelopmentEnvironmentInParallel_Output = await readFile(outputPath, 'utf-8');

    strictEqual(output, 'development');

    return;
  });

  it('sets Cloudflare environment only for explicit profiles', async () => {
    const explicitProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitProjectRoot = join(sandboxRoot, 'cloudflare-explicit');
    const implicitProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitProjectRoot = join(sandboxRoot, 'cloudflare-implicit');
    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_PackageJson = JSON.stringify({
      name: 'test-cloudflare-environment',
      scripts: {
        'show:cloudflare': 'node -e "require(\'fs\').writeFileSync(\'cloudflare.txt\', process.env.CLOUDFLARE_ENV ?? \'\')"',
      },
    }, null, 2);
    const originalCloudflareEnvironment: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_OriginalCloudflareEnvironment = process.env['CLOUDFLARE_ENV'];

    await mkdir(explicitProjectRoot, { recursive: true });
    await mkdir(implicitProjectRoot, { recursive: true });

    try {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_ENV');

      for (const projectRoot of [
        explicitProjectRoot,
        implicitProjectRoot,
      ]) {
        const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_PackageJsonPath = join(projectRoot, 'package.json');

        await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');
      }

      const configPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ConfigPath = join(explicitProjectRoot, 'nova.config.json');

      await writeFile(configPath, `${JSON.stringify({
        environment: {
          profiles: {
            enabled: true,
          },
        },
      }, null, 2)}\n`, 'utf-8');

      const explicitRealProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitRealProjectRoot = await realpath(explicitProjectRoot);

      process.chdir(explicitRealProjectRoot);

      await CliUtilityRunScripts.run({
        pattern: 'show:*',
        sequential: true,
      });

      const explicitOutputPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitOutputPath = join(explicitRealProjectRoot, 'cloudflare.txt');
      const explicitOutput: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ExplicitOutput = await readFile(explicitOutputPath, 'utf-8');

      strictEqual(explicitOutput, 'development');

      const implicitRealProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitRealProjectRoot = await realpath(implicitProjectRoot);

      process.chdir(implicitRealProjectRoot);

      await CliUtilityRunScripts.run({
        pattern: 'show:*',
        sequential: true,
      });

      const implicitOutputPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitOutputPath = join(implicitRealProjectRoot, 'cloudflare.txt');
      const implicitOutput: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SetsCloudflareEnvironmentOnlyForExplicitProfiles_ImplicitOutput = await readFile(implicitOutputPath, 'utf-8');

      strictEqual(implicitOutput, '');
    } finally {
      if (originalCloudflareEnvironment === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_ENV');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_ENV', originalCloudflareEnvironment);
      }
    }

    return;
  });

  it('preserves the inherited environment when --node-env is omitted', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_ProjectRoot = join(sandboxRoot, 'inherited-environment');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_PackageJson = JSON.stringify({
      name: 'test-inherited-environment',
      scripts: {
        'build:environment': 'node -e "require(\'fs\').writeFileSync(\'environment.txt\', process.env.NODE_ENV ?? \'\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_RealProjectRoot = await realpath(projectRoot);
    const originalNodeEnv: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_OriginalNodeEnv = process.env['NODE_ENV'];

    process.chdir(realProjectRoot);

    Reflect.set(process.env, 'NODE_ENV', 'staging');

    try {
      await CliUtilityRunScripts.run({
        pattern: 'build:*',
        sequential: true,
      });

      const nodeEnv: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_NodeEnv = process.env['NODE_ENV'];

      strictEqual(nodeEnv, 'staging');
    } finally {
      if (originalNodeEnv === undefined) {
        Reflect.deleteProperty(process.env, 'NODE_ENV');
      } else {
        Reflect.set(process.env, 'NODE_ENV', originalNodeEnv);
      }
    }

    const outputPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_OutputPath = join(realProjectRoot, 'environment.txt');
    const output: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreservesTheInheritedEnvironmentWhenNodeEnvIsOmitted_Output = await readFile(outputPath, 'utf-8');

    strictEqual(output, 'staging');

    return;
  });

  it('rejects unsupported --node-env values', async () => {
    process.exitCode = undefined;

    await CliUtilityRunScripts.run({
      nodeEnv: 'staging',
      pattern: 'build:*',
      sequential: true,
    });

    strictEqual(process.exitCode, 1);

    process.exitCode = undefined;

    return;
  });

  it('runs scripts in parallel', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_ProjectRoot = join(sandboxRoot, 'parallel');

    await mkdir(projectRoot, { recursive: true });

    // Create a "package.json" with scripts that create individual marker files.
    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_PackageJson = JSON.stringify({
      name: 'test-parallel',
      scripts: {
        'task:a': 'node -e "require(\'fs\').writeFileSync(\'a.txt\', \'done\')"',
        'task:b': 'node -e "require(\'fs\').writeFileSync(\'b.txt\', \'done\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'task:*',
      parallel: true,
    });

    strictEqual(process.exitCode, undefined);

    const fileAPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileAPath = join(realProjectRoot, 'a.txt');
    const fileBPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileBPath = join(realProjectRoot, 'b.txt');
    const fileA: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileA = await readFile(fileAPath, 'utf-8');
    const fileB: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_RunsScriptsInParallel_FileB = await readFile(fileBPath, 'utf-8');

    strictEqual(fileA, 'done');
    strictEqual(fileB, 'done');

    return;
  });

  it('produces prefixed output in parallel mode', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_ProjectRoot = join(sandboxRoot, 'parallel-output');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_PackageJson = JSON.stringify({
      name: 'test-parallel-output',
      scripts: {
        'task:a': 'node -e "process.stdout.write(String.fromCharCode(27) + \'[35mhello-a\' + String.fromCharCode(27) + \'[39m\\n\')"',
        'task:b': 'node -e "process.stdout.write(\'hello-b\\n\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    // Capture stdout writes.
    const capturedWrites: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_CapturedWrites = [];
    const originalStdoutWrite: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_OriginalStdoutWrite = process.stdout.write;

    process.stdout.write = ((chunk) => {
      const chunkString: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_ChunkString = String(chunk);

      capturedWrites.push(chunkString);

      return true;
    }) as Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_OriginalStdoutWrite;

    try {
      await CliUtilityRunScripts.run({
        pattern: 'task:*',
        parallel: true,
        buffer: '100',
      });
    } finally {
      process.stdout.write = originalStdoutWrite;
    }

    strictEqual(process.exitCode, undefined);

    const capturedOutput: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_CapturedOutput = capturedWrites.join('');
    const capturedOutputWithoutControlCharacters: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_CapturedOutputWithoutControlCharacters = stripVTControlCharacters(capturedOutput);
    const expectedColoredHelloA: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_ExpectedColoredHelloA = `${String.fromCharCode(27)}[35mhello-a${String.fromCharCode(27)}[39m`;

    const includesTaskA: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesTaskA = capturedOutputWithoutControlCharacters.includes('[task:a]');
    const includesTaskB: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesTaskB = capturedOutputWithoutControlCharacters.includes('[task:b]');
    const includesHelloA: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesHelloA = capturedOutputWithoutControlCharacters.includes('hello-a');
    const includesHelloB: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesHelloB = capturedOutputWithoutControlCharacters.includes('hello-b');
    const includesOpeningSectionA: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesOpeningSectionA = capturedOutputWithoutControlCharacters.includes('┌─ task:a ──');
    const includesOpeningSectionB: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesOpeningSectionB = capturedOutputWithoutControlCharacters.includes('┌─ task:b ──');
    const includesClosingSectionA: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesClosingSectionA = capturedOutputWithoutControlCharacters.includes('└─ task:a ── ✔');
    const includesClosingSectionB: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesClosingSectionB = capturedOutputWithoutControlCharacters.includes('└─ task:b ── ✔');
    const includesColoredHelloA: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ProducesPrefixedOutputInParallelMode_IncludesColoredHelloA = capturedOutput.includes(expectedColoredHelloA);

    strictEqual(includesTaskA, true);
    strictEqual(includesTaskB, true);
    strictEqual(includesHelloA, true);
    strictEqual(includesHelloB, true);
    strictEqual(includesOpeningSectionA, true);
    strictEqual(includesOpeningSectionB, true);
    strictEqual(includesClosingSectionA, true);
    strictEqual(includesClosingSectionB, true);
    strictEqual(includesColoredHelloA, true);

    return;
  });

  it('keeps stdout and stderr partial lines independent and removes signal listeners', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_ProjectRoot = join(sandboxRoot, 'parallel-streams');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_PackageJson = JSON.stringify({
      name: 'test-parallel-streams',
      scripts: {
        'task:streams': 'node -e "process.stdout.write(\'out-part\'); process.stderr.write(\'err-part\\n\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_RealProjectRoot = await realpath(projectRoot);
    const capturedStdout: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_CapturedStdout = [];
    const capturedStderr: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_CapturedStderr = [];
    const originalStdoutWrite: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalStdoutWrite = process.stdout.write;
    const originalStderrWrite: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalStderrWrite = process.stderr.write;
    const originalSigintListeners: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalSigintListeners = process.listenerCount('SIGINT');
    const originalSigtermListeners: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalSigtermListeners = process.listenerCount('SIGTERM');

    process.chdir(realProjectRoot);

    process.stdout.write = ((chunk) => {
      capturedStdout.push(String(chunk));

      return true;
    }) as Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalStdoutWrite;

    process.stderr.write = ((chunk) => {
      capturedStderr.push(String(chunk));

      return true;
    }) as Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_KeepsStdoutAndStderrPartialLinesIndependentAndRemovesSignalListeners_OriginalStderrWrite;

    try {
      await CliUtilityRunScripts.run({
        pattern: 'task:*',
        parallel: true,
        buffer: '100',
      });
    } finally {
      process.stdout.write = originalStdoutWrite;
      process.stderr.write = originalStderrWrite;
    }

    strictEqual(stripVTControlCharacters(capturedStdout.join('')).includes('[task:streams] out-part'), true);
    strictEqual(stripVTControlCharacters(capturedStderr.join('')).includes('[task:streams] err-part'), true);
    strictEqual(process.listenerCount('SIGINT'), originalSigintListeners);
    strictEqual(process.listenerCount('SIGTERM'), originalSigtermListeners);

    return;
  });

  it('errors when --buffer value is not a positive integer', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_ProjectRoot = join(sandboxRoot, 'bad-buffer');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_PackageJson = JSON.stringify({
      name: 'test-bad-buffer',
      scripts: {
        'task:a': 'echo hello',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBufferValueIsNotAPositiveInteger_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'task:*',
      parallel: true,
      buffer: 'abc',
    });

    strictEqual(process.exitCode, 1);

    return;
  });

  it('stops on first failure in sequential mode', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_ProjectRoot = join(sandboxRoot, 'seq-fail');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_PackageJson = JSON.stringify({
      name: 'test-seq-fail',
      scripts: {
        'step:first': 'node -e "process.exit(1)"',
        'step:second': 'node -e "require(\'fs\').writeFileSync(\'should-not-exist.txt\', \'bad\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'step:*',
      sequential: true,
    });

    strictEqual(process.exitCode, 1);

    // The second script should not have run.
    let secondRan: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_SecondRan = true;

    try {
      const missingFilePath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_StopsOnFirstFailureInSequentialMode_MissingFilePath = join(realProjectRoot, 'should-not-exist.txt');

      await readFile(missingFilePath, 'utf-8');
    } catch {
      secondRan = false;
    }

    strictEqual(secondRan, false);

    return;
  });

  it('summarizes every parallel failure', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_ProjectRoot = join(sandboxRoot, 'parallel-failures');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_PackageJson = JSON.stringify({
      name: 'test-parallel-failures',
      scripts: {
        'task:first': 'node -e "process.exit(2)"',
        'task:second': 'node -e "process.exit(3)"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_RealProjectRoot = await realpath(projectRoot);
    const capturedStdout: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_CapturedStdout = [];
    const capturedStderr: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_CapturedStderr = [];
    const originalStdoutWrite: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_OriginalStdoutWrite = process.stdout.write;
    const originalStderrWrite: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_OriginalStderrWrite = process.stderr.write;

    process.chdir(realProjectRoot);

    process.stdout.write = ((chunk) => {
      capturedStdout.push(String(chunk));

      return true;
    }) as Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_OriginalStdoutWrite;

    process.stderr.write = ((chunk) => {
      capturedStderr.push(String(chunk));

      return true;
    }) as Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_OriginalStderrWrite;

    process.exitCode = undefined;

    try {
      await CliUtilityRunScripts.run({
        pattern: 'task:*',
        parallel: true,
        buffer: '100',
      });
    } finally {
      process.stdout.write = originalStdoutWrite;
      process.stderr.write = originalStderrWrite;
    }

    const summary: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_SummarizesEveryParallelFailure_Summary = stripVTControlCharacters(capturedStderr.join(''));

    strictEqual(summary.includes('Failed scripts:'), true);
    strictEqual(summary.includes('task:first — exit code 2'), true);
    strictEqual(summary.includes('task:second — exit code 3'), true);
    strictEqual(process.exitCode, 1);

    process.exitCode = undefined;

    return;
  });

  it('warns when no scripts match the pattern', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_ProjectRoot = join(sandboxRoot, 'no-match');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_PackageJson = JSON.stringify({
      name: 'test-no-match',
      scripts: {
        'build:transpile': 'echo transpile',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_WarnsWhenNoScriptsMatchThePattern_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'nonexistent:*',
      sequential: true,
    });

    strictEqual(process.exitCode, undefined);

    return;
  });

  it('previews matched scripts without running them with --dry-run', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_ProjectRoot = join(sandboxRoot, 'dry-run-flag');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_PackageJson = JSON.stringify({
      name: 'test-dry-run-flag',
      scripts: {
        'build:first': 'node -e "require(\'fs\').writeFileSync(\'output.txt\', \'ran\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'build:*',
      sequential: true,
      dryRun: true,
    });

    const outputExists: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_PreviewsMatchedScriptsWithoutRunningThemWithDryRun_OutputExists = await access(join(realProjectRoot, 'output.txt')).then(() => true, () => false);

    strictEqual(process.exitCode, undefined);
    strictEqual(outputExists, false);

    return;
  });

  it('treats npm dry run as a dry run without running scripts', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_ProjectRoot = join(sandboxRoot, 'dry-run-npm');
    const infos: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_Infos = [];

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_PackageJson = JSON.stringify({
      name: 'test-dry-run-npm',
      scripts: {
        'check:first': 'node -e "require(\'fs\').writeFileSync(\'output.txt\', \'ran\')"',
        'check:second': 'node -e "require(\'fs\').writeFileSync(\'output.txt\', \'ran\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    // "npm run check --dry-run" still runs the script; npm only sets this variable.
    Reflect.set(process.env, 'npm_config_dry_run', 'true');

    try {
      const exitCode: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_ExitCode = await LibRunScripts.run({
        pattern: 'check:*',
        sequential: true,
        parallel: undefined,
        buffer: undefined,
        dryRun: undefined,
        nodeEnv: undefined,
        printError: () => undefined,
        printInfo: (message) => {
          infos.push(stripVTControlCharacters(message));

          return;
        },
        printWarn: () => undefined,
        writeStderr: () => undefined,
        writeStdout: () => undefined,
      });
      const outputExists: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_TreatsNpmDryRunAsADryRunWithoutRunningScripts_OutputExists = await access(join(realProjectRoot, 'output.txt')).then(() => true, () => false);

      strictEqual(exitCode, 0);
      strictEqual(outputExists, false);
      strictEqual(infos[0], 'Matched 2 script(s): check:first, check:second');
      strictEqual(infos[1], 'Dry run complete. No scripts were executed.');
    } finally {
      Reflect.deleteProperty(process.env, 'npm_config_dry_run');
    }

    return;
  });

  it('errors when both --sequential and --parallel are set', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_ProjectRoot = join(sandboxRoot, 'both-modes');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_PackageJson = JSON.stringify({
      name: 'test-both-modes',
      scripts: {
        'build:transpile': 'echo transpile',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_ErrorsWhenBothSequentialAndParallelAreSet_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'build:*',
      sequential: true,
      parallel: true,
    });

    strictEqual(process.exitCode, 1);

    return;
  });

  it('matches exact script name without wildcard', async () => {
    const projectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_ProjectRoot = join(sandboxRoot, 'exact-match');

    await mkdir(projectRoot, { recursive: true });

    const packageJson: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_PackageJson = JSON.stringify({
      name: 'test-exact-match',
      scripts: {
        build: 'node -e "require(\'fs\').writeFileSync(\'exact.txt\', \'done\')"',
      },
    }, null, 2);

    const packageJsonPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_PackageJsonPath = join(projectRoot, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const realProjectRoot: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_RealProjectRoot = await realpath(projectRoot);

    process.chdir(realProjectRoot);

    await CliUtilityRunScripts.run({
      pattern: 'build',
      sequential: true,
    });

    strictEqual(process.exitCode, undefined);

    const outputPath: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_OutputPath = join(realProjectRoot, 'exact.txt');
    const output: Tests_Cli_Utility_RunScripts_CliUtilityRunScriptsRun_MatchesExactScriptNameWithoutWildcard_Output = await readFile(outputPath, 'utf-8');

    strictEqual(output, 'done');

    return;
  });

  return;
});
