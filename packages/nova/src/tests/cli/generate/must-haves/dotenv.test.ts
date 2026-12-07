import { ok, strictEqual } from 'node:assert/strict';
import {
  existsSync, mkdirSync, mkdtempSync, promises as fsPromises, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import {
  basename,
  join,
} from 'node:path';

import prompts from 'prompts';
import {
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as CliGenerateMustHavesDotenv } from '../../../../cli/generate/must-haves/dotenv.js';
import { Runner as LibNovaConfig } from '../../../../lib/nova-config.js';
import * as utility from '../../../../lib/utility.js';

import type {
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_CwdSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_PromptMessage,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_Result,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_RootPlainFilePath,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_TempDir,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_WebDirectory,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_WebPlainFilePath,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_EnvTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_ExistingEnvContent,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_CwdSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_Result,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_StagingFilePath,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_TempDir,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_SampleTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_EnvTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_ExistingEnvContent,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_SampleTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_EnvTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_ExistingEnvContent,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_EnvTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_ExistingEnvContent,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_CwdSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_PlainFilePath,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_Result,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_TempDir,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_SetsExitCodeWhenNotAtProjectRoot_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_Result,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_RootEnvCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_WebEnvCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_EnvTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_SampleTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_SaveSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_ActualReadFile,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_Calls,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_EnvTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_IsProjectRootSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_LoadSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_ReadFileSpy,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_SampleTargetCall,
  Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_SaveSpy,
} from '../../../../types/tests/cli/generate/must-haves/dotenv.test.d.ts';

vi.mock('prompts', () => {
  return {
    default: vi.fn(),
  };
});

/**
 * Tests - CLI - Generate - Must Haves - Dotenv - Run.
 *
 * @since 0.15.0
 */
describe('CliGenerateMustHavesDotenv.run', () => {
  it('preserves existing env values', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [
              {
                key: 'CLOUDFLARE_API_TOKEN',
                secret: false,
                reach: 'runtime',
                defaultValue: 'changeme',
              },
              {
                key: 'NEW_KEY',
                secret: false,
                reach: 'runtime',
                defaultValue: 'fresh',
              },
            ],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // The existing ".env" already holds real values that must survive the regenerate.
    const existingEnvContent: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_ExistingEnvContent = [
      'NODE_ENV="production"',
      'CLOUDFLARE_API_TOKEN="real-token"',
    ].join('\n');

    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (typeof filePath === 'string' && basename(filePath) === '.env') {
        return Promise.resolve(existingEnvContent);
      }

      return actualReadFile(filePath, encoding);
    });

    await CliGenerateMustHavesDotenv.run({ replaceFile: true });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_Calls = saveSpy['mock']['calls'];

    const envTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_EnvTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env');

    ok(envTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env');

    ok(envTargetCall[1].includes('CLOUDFLARE_API_TOKEN="real-token"'), 'Expected .env content to preserve the filled config variable value');

    ok(envTargetCall[1].includes('NODE_ENV="production"'), 'Expected .env content to preserve the filled template value');

    ok(envTargetCall[1].includes('NEW_KEY=""'), 'Expected .env content to blank the newly-added config variable');

    const sampleTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesExistingEnvValues_SampleTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env.sample');

    ok(sampleTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env.sample');

    ok(sampleTargetCall[1].includes('CLOUDFLARE_API_TOKEN="changeme"'), 'Expected .env.sample content to use the config default value');

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  it('drops keys not declared in the config or template', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [{
              key: 'API_KEY',
              secret: false,
              reach: 'runtime',
              defaultValue: 'abc',
            }],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // The existing ".env" carries a key that is neither a template baseline nor a config variable.
    const existingEnvContent: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_ExistingEnvContent = [
      'NODE_ENV="production"',
      'OLD_TOKEN="secret"',
    ].join('\n');

    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (typeof filePath === 'string' && basename(filePath) === '.env') {
        return Promise.resolve(existingEnvContent);
      }

      return actualReadFile(filePath, encoding);
    });

    // Only "--prune" with a confirmed prompt may strip the undeclared filled line.
    vi.mocked(prompts).mockResolvedValue({
      confirm: true,
    });

    await CliGenerateMustHavesDotenv.run({
      replaceFile: true,
      prune: true,
    });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_Calls = saveSpy['mock']['calls'];

    const envTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DropsKeysNotDeclaredInTheConfigOrTemplate_EnvTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env');

    ok(envTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env');

    ok(envTargetCall[1].includes('OLD_TOKEN') === false, 'Expected .env content to drop the undeclared key after a confirmed prune');

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    vi.mocked(prompts).mockReset();

    return;
  });

  it('preserves undeclared keys without prune', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [{
              key: 'API_KEY',
              secret: false,
              reach: 'runtime',
              defaultValue: 'abc',
            }],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // The existing ".env" carries a filled key that is neither a template baseline nor a config variable.
    const existingEnvContent: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_ExistingEnvContent = [
      'NODE_ENV="production"',
      'OLD_TOKEN="secret"',
    ].join('\n');

    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (typeof filePath === 'string' && basename(filePath) === '.env') {
        return Promise.resolve(existingEnvContent);
      }

      return actualReadFile(filePath, encoding);
    });

    await CliGenerateMustHavesDotenv.run({ replaceFile: true });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_Calls = saveSpy['mock']['calls'];

    const envTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesUndeclaredKeysWithoutPrune_EnvTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env');

    ok(envTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env');

    ok(envTargetCall[1].includes('OLD_TOKEN="secret"'), 'Expected .env content to keep the undeclared filled line when prune is not requested');

    ok(vi.mocked(prompts).mock.calls.length === 0, 'Expected no prune prompt without the prune flag');

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  it('preserves multi-line quoted values', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [{
              key: 'CLOUDFLARE_API_TOKEN',
              secret: false,
              reach: 'runtime',
              defaultValue: 'changeme',
            }],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // The existing ".env" holds a multi-line quoted PEM value that must survive the regenerate intact.
    const existingEnvContent: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_ExistingEnvContent = [
      'CLOUDFLARE_API_TOKEN="-----BEGIN KEY-----',
      'MIDDLE',
      '-----END KEY-----"',
    ].join('\n');

    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (typeof filePath === 'string' && basename(filePath) === '.env') {
        return Promise.resolve(existingEnvContent);
      }

      return actualReadFile(filePath, encoding);
    });

    await CliGenerateMustHavesDotenv.run({ replaceFile: true });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_Calls = saveSpy['mock']['calls'];

    const envTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_PreservesMultiLineQuotedValues_EnvTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env');

    ok(envTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env');

    ok(envTargetCall[1].includes('CLOUDFLARE_API_TOKEN="-----BEGIN KEY-----'), 'Expected .env content to preserve the first line of the multi-line value');

    ok(envTargetCall[1].includes('MIDDLE'), 'Expected .env content to preserve the middle line of the multi-line value');

    ok(envTargetCall[1].includes('-----END KEY-----"'), 'Expected .env content to preserve the last line of the multi-line value');

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  it('deletes defunct dotenv files after the user confirms', async () => {
    const tempDir: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_TempDir = mkdtempSync(join(tmpdir(), 'nova-dotenv-defunct-'));
    const rootPlainFilePath: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_RootPlainFilePath = join(tempDir, '.env');
    const webDirectory: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_WebDirectory = join(tempDir, 'apps', 'web');
    const webPlainFilePath: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_WebPlainFilePath = join(webDirectory, '.env');
    const cwdSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        profiles: {
          enabled: true,
        },
        workspaces: {
          './apps/web': {
            prefix: 'WEB_',
            variables: [],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    mkdirSync(webDirectory, { recursive: true });

    writeFileSync(rootPlainFilePath, 'FAKE_ROOT_KEY="fake-root-secret"\n');

    writeFileSync(webPlainFilePath, 'FAKE_WEB_KEY="fake-web-secret"\n');

    vi.mocked(prompts).mockClear();

    vi.mocked(prompts).mockResolvedValue({ confirm: true });

    try {
      const result: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_Result = await CliGenerateMustHavesDotenv.run({});
      const promptMessage: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_DeletesDefunctDotenvFilesAfterTheUserConfirms_PromptMessage = JSON.stringify(vi.mocked(prompts).mock.calls);

      strictEqual(result, 'completed');

      ok(promptMessage.includes(rootPlainFilePath) && promptMessage.includes(webPlainFilePath), `the prompt lists both defunct files; got: ${promptMessage}`);

      strictEqual(promptMessage.includes('fake-'), false, 'the prompt never prints a value');

      strictEqual(existsSync(rootPlainFilePath), false, 'the root ".env" is deleted');

      strictEqual(existsSync(webPlainFilePath), false, 'the workspace ".env" is deleted');

      ok(saveSpy.mock.calls.length > 0, 'the generator proceeds to write profile files');
    } finally {
      cwdSpy.mockRestore();

      isProjectRootSpy.mockRestore();

      loadSpy.mockRestore();

      saveSpy.mockRestore();

      rmSync(tempDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('fails and keeps defunct dotenv files when the user refuses', async () => {
    const tempDir: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_TempDir = mkdtempSync(join(tmpdir(), 'nova-dotenv-defunct-'));
    const stagingFilePath: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_StagingFilePath = join(tempDir, '.env.staging');
    const cwdSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    writeFileSync(stagingFilePath, 'FAKE_KEY="fake-staging-secret"\n');

    vi.mocked(prompts).mockResolvedValue({ confirm: false });

    process.exitCode = 0;

    try {
      const result: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_FailsAndKeepsDefunctDotenvFilesWhenTheUserRefuses_Result = await CliGenerateMustHavesDotenv.run({});

      strictEqual(result, 'cancelled');

      strictEqual(process.exitCode, 1, 'a refusal fails the command');

      strictEqual(existsSync(stagingFilePath), true, 'the defunct file is kept');

      strictEqual(saveSpy.mock.calls.length, 0, 'nothing is generated after a refusal');
    } finally {
      process.exitCode = 0;

      vi.mocked(prompts).mockResolvedValue({ confirm: true });

      cwdSpy.mockRestore();

      isProjectRootSpy.mockRestore();

      loadSpy.mockRestore();

      saveSpy.mockRestore();

      rmSync(tempDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('reports defunct dotenv files without deleting them during a dry run', async () => {
    const tempDir: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_TempDir = mkdtempSync(join(tmpdir(), 'nova-dotenv-defunct-'));
    const plainFilePath: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_PlainFilePath = join(tempDir, '.env');
    const cwdSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        profiles: {
          enabled: true,
        },
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    writeFileSync(plainFilePath, 'FAKE_KEY="fake-plain-secret"\n');

    vi.mocked(prompts).mockClear();

    try {
      const result: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_ReportsDefunctDotenvFilesWithoutDeletingThemDuringADryRun_Result = await CliGenerateMustHavesDotenv.run({ dryRun: true });

      strictEqual(result, 'completed');

      strictEqual(vi.mocked(prompts).mock.calls.length, 0, 'a dry run never prompts');

      strictEqual(existsSync(plainFilePath), true, 'a dry run never deletes');
    } finally {
      cwdSpy.mockRestore();

      isProjectRootSpy.mockRestore();

      loadSpy.mockRestore();

      saveSpy.mockRestore();

      rmSync(tempDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('sets exit code when not at project root', async () => {
    process.exitCode = 0;

    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_SetsExitCodeWhenNotAtProjectRoot_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(false);

    await CliGenerateMustHavesDotenv.run({});

    strictEqual(process.exitCode, 1);

    isProjectRootSpy.mockRestore();

    process.exitCode = 0;

    return;
  });

  it('writes config variables to env and env sample', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [
              {
                key: 'API_KEY',
                secret: false,
                reach: 'runtime',
                defaultValue: 'abc',
              },
              {
                key: 'SECRET_TOKEN',
                secret: true,
                reach: 'runtime',
              },
              {
                key: 'SITE_URL',
                secret: false,
                reach: [
                  'build',
                  'runtime',
                ],
                defaultValue: 'https://example.com',
              },
            ],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // Force the existing ".env" read to resolve empty so the blank-value assertion is deterministic.
    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (typeof filePath === 'string' && basename(filePath) === '.env') {
        return Promise.resolve('');
      }

      return actualReadFile(filePath, encoding);
    });

    await CliGenerateMustHavesDotenv.run({ replaceFile: true });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_Calls = saveSpy['mock']['calls'];

    const envTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_EnvTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env');

    ok(envTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env');

    ok(envTargetCall[1].includes('API_KEY=""'), 'Expected .env content to include the blank-valued config variable');

    ok(envTargetCall[1].includes('SECRET_TOKEN=""'), 'Expected .env content to include the secret config variable as a blank line');

    strictEqual(envTargetCall[1].split('SITE_URL=').length - 1, 1, 'Expected .env content to list the build-and-runtime variable once');

    strictEqual((envTargetCall[3] !== undefined) ? envTargetCall[3]['mode'] : undefined, 'fillable');

    const sampleTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesConfigVariablesToEnvAndEnvSample_SampleTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env.sample');

    ok(sampleTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env.sample');

    ok(sampleTargetCall[1].includes('API_KEY="abc"'), 'Expected .env.sample content to seed the non-secret default value');

    ok(sampleTargetCall[1].includes('SECRET_TOKEN=""'), 'Expected .env.sample content to leave the secret variable blank');

    strictEqual(sampleTargetCall[1].split('SITE_URL=').length - 1, 1, 'Expected .env.sample content to list the build-and-runtime variable once');

    ok(sampleTargetCall[1].includes('SITE_URL="https://example.com"'), 'Expected .env.sample content to seed the build-and-runtime default value');

    strictEqual((sampleTargetCall[3] !== undefined) ? sampleTargetCall[3]['mode'] : undefined, 'strict');

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  it('warns when no workspace declares dotenv', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      workspaces: {
        './': {
          name: 'demo-project',
          role: 'project',
          policy: 'freezable',
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    const result: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WarnsWhenNoWorkspaceDeclaresDotenv_Result = await CliGenerateMustHavesDotenv.run({});

    strictEqual(result, 'completed');

    strictEqual(saveSpy['mock']['calls'].length, 0);

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  it('writes a file for each workspace that declares dotenv', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'ROOT_',
            variables: [{
              key: 'ROOT_KEY',
              secret: false,
              reach: 'runtime',
              defaultValue: 'root',
            }],
          },
          'apps/web': {
            prefix: 'WEB_',
            variables: [{
              key: 'WEB_KEY',
              secret: false,
              reach: 'runtime',
              defaultValue: 'web',
            }],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // Force every existing ".env" read to resolve empty so blank-value assertions stay deterministic.
    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (typeof filePath === 'string' && basename(filePath) === '.env') {
        return Promise.resolve('');
      }

      return actualReadFile(filePath, encoding);
    });

    await CliGenerateMustHavesDotenv.run({ replaceFile: true });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_Calls = saveSpy['mock']['calls'];

    const rootEnvCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_RootEnvCall = calls.find((call) => call[0] === join(process.cwd(), '.env'));

    ok(rootEnvCall !== undefined, 'Expected saveGeneratedFile to be called for the root .env');

    ok(rootEnvCall[1].includes('ROOT_KEY=""'), 'Expected the root .env to include the root workspace variable');

    const webEnvCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesAFileForEachWorkspaceThatDeclaresDotenv_WebEnvCall = calls.find((call) => typeof call[0] === 'string' && call[0] === join(process.cwd(), 'apps', 'web', '.env'));

    ok(webEnvCall !== undefined, 'Expected saveGeneratedFile to be called for the apps/web .env');

    ok(webEnvCall[1].includes('WEB_KEY=""'), 'Expected the apps/web .env to include the web workspace variable');

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  it('keeps managed values in the sample', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'DEMO_',
            variables: [
              {
                key: 'MANAGED_KEY',
                secret: false,
                reach: 'managed',
              },
              {
                key: 'LOCAL_KEY',
                reach: 'local',
                defaultValue: 'here',
              },
            ],
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // Force the existing ".env" read to resolve empty so the sample assertions stay deterministic.
    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (typeof filePath === 'string' && basename(filePath) === '.env') {
        return Promise.resolve('');
      }

      return actualReadFile(filePath, encoding);
    });

    await CliGenerateMustHavesDotenv.run({ replaceFile: true });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_Calls = saveSpy['mock']['calls'];

    const sampleTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_KeepsManagedValuesInTheSample_SampleTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env.sample');

    ok(sampleTargetCall !== undefined, 'Expected saveGeneratedFile to be called for .env.sample');

    ok(sampleTargetCall[1].includes('LOCAL_KEY="here"'), 'Expected .env.sample content to include the local value line');

    // A managed app value belongs in the universal ".env"/".env.sample" scaffold; "reach" governs only GitHub provisioning + CI delivery.
    ok(sampleTargetCall[1].includes('MANAGED_KEY=""'), 'Expected .env.sample content to keep the managed value line');

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  it('writes the root env when the root workspace is declared with no variables', async () => {
    const isProjectRootSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_IsProjectRootSpy = vi.spyOn(utility, 'isProjectRoot').mockResolvedValue(true);
    const loadSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_LoadSpy = vi.spyOn(LibNovaConfig.prototype, 'load').mockResolvedValue({
      environment: {
        workspaces: {
          './': {
            prefix: 'ROOT_',
          },
        },
      },
    });
    const saveSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_SaveSpy = vi.spyOn(utility, 'saveGeneratedFile').mockResolvedValue(undefined);

    // Force the existing target reads to resolve empty so only the reserved-key template baseline remains.
    const actualReadFile: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_ActualReadFile = fsPromises.readFile;
    const readFileSpy: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_ReadFileSpy = vi.spyOn(fsPromises, 'readFile').mockImplementation((filePath, encoding) => {
      if (
        typeof filePath === 'string'
        && (
          basename(filePath) === '.env'
          || basename(filePath) === '.env.sample'
        )
      ) {
        return Promise.resolve('');
      }

      return actualReadFile(filePath, encoding);
    });

    await CliGenerateMustHavesDotenv.run({ replaceFile: true });

    const calls: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_Calls = saveSpy['mock']['calls'];

    const envTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_EnvTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env');

    ok(envTargetCall !== undefined, 'Expected saveGeneratedFile to be called for the root .env');

    ok(
      envTargetCall[1].includes('NODE_ENV=') === true
      && envTargetCall[1].includes('LOG_LEVEL=') === true
      && envTargetCall[1].includes('LOG_TIME=') === true,
      'Expected the root .env to carry the reserved keys',
    );

    const sampleTargetCall: Tests_Cli_Generate_MustHaves_Dotenv_CliGenerateMustHavesDotenvRun_WritesTheRootEnvWhenTheRootWorkspaceIsDeclaredWithNoVariables_SampleTargetCall = calls.find((call) => typeof call[0] === 'string' && basename(call[0]) === '.env.sample');

    ok(sampleTargetCall !== undefined, 'Expected saveGeneratedFile to be called for the root .env.sample');

    ok(
      sampleTargetCall[1].includes('NODE_ENV=') === true
      && sampleTargetCall[1].includes('LOG_LEVEL=') === true
      && sampleTargetCall[1].includes('LOG_TIME=') === true,
      'Expected the root .env.sample to carry the reserved keys',
    );

    isProjectRootSpy.mockRestore();

    loadSpy.mockRestore();

    readFileSpy.mockRestore();

    saveSpy.mockRestore();

    return;
  });

  return;
});
