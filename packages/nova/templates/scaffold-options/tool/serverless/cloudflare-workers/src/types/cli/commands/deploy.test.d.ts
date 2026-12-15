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
