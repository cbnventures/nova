import type prompts from 'prompts';
import type { PromptObject } from 'prompts';
import type { Mock, MockInstance } from 'vitest';

/**
 * Deploy Test.
 *
 * @since 0.0.0
 */
export type Cli_Commands_DeployTest_PromptsMock = Mock;

export type Cli_Commands_DeployTest_TempRoot = string;

export type Cli_Commands_DeployTest_TempRoots = string[];

export type Cli_Commands_DeployTest_OriginalCwd = string;

export type Cli_Commands_DeployTest_OriginalEnv = Record<string, string | undefined>;

export type Cli_Commands_DeployTest_OriginalValue = string | undefined;

export type Cli_Commands_DeployTest_TrackedKeys = string[];

export type Cli_Commands_DeployTest_Workspace = {
  workDir: string;
  workerAConfigPath: string;
  workerBConfigPath: string;
};

export type Cli_Commands_DeployTest_WorkDir = string;

export type Cli_Commands_DeployTest_ConfigHome = string;

export type Cli_Commands_DeployTest_WorkerDir = string;

export type Cli_Commands_DeployTest_WorkerName = string;

export type Cli_Commands_DeployTest_ConfigPath = string;

export type Cli_Commands_DeployTest_WranglerDeploySpy = MockInstance;

export type Cli_Commands_DeployTest_TomlPath = string;

export type Cli_Commands_DeployTest_EnvPath = string;

export type Cli_Commands_DeployTest_EnvKeys = string[];

export type Cli_Commands_DeployTest_FileTime = Date;

export type Cli_Commands_DeployTest_StderrSpy = MockInstance;

export type Cli_Commands_DeployTest_Warnings = string[];

export type Cli_Commands_DeployTest_Spy = MockInstance;

export type Cli_Commands_DeployTest_Rejection = Promise<unknown>;

export type Cli_Commands_DeployTest_TomlContent = string;

export type Cli_Commands_DeployTest_PromptCall = Parameters<typeof prompts> | undefined;

export type Cli_Commands_DeployTest_CancelPrompt_Questions = Parameters<typeof prompts>[0];

export type Cli_Commands_DeployTest_CancelPrompt_Options = Parameters<typeof prompts>[1];

export type Cli_Commands_DeployTest_CancelPrompt_Returns = Promise<Record<string, never>>;

export type Cli_Commands_DeployTest_PromptQuestion = PromptObject | PromptObject[] | undefined;
