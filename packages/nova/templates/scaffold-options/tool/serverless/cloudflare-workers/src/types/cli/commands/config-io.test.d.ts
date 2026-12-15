import type { MockInstance } from 'vitest';

import type { Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns } from './config-io.d.ts';

/**
 * Config IO Test.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIoTest_MigrateResult = Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns;

export type Cli_Commands_ConfigIoTest_StderrSpy = MockInstance;

export type Cli_Commands_ConfigIoTest_FileTime = Date;

export type Cli_Commands_ConfigIoTest_FileNames = string[];

export type Cli_Commands_ConfigIoTest_TempRoot = string;

export type Cli_Commands_ConfigIoTest_TempRoots = string[];

export type Cli_Commands_ConfigIoTest_OriginalCwd = string;

export type Cli_Commands_ConfigIoTest_OriginalEnv = Record<string, string | undefined>;

export type Cli_Commands_ConfigIoTest_OriginalValue = string | undefined;

export type Cli_Commands_ConfigIoTest_TrackedKeys = string[];

export type Cli_Commands_ConfigIoTest_Workspace = {
  workDir: string;
  workerADir: string;
  workerBDir: string;
};

export type Cli_Commands_ConfigIoTest_WorkDir = string;

export type Cli_Commands_ConfigIoTest_ConfigHome = string;

export type Cli_Commands_ConfigIoTest_WorkerADir = string;

export type Cli_Commands_ConfigIoTest_WorkerBDir = string;

export type Cli_Commands_ConfigIoTest_AppConfigDir = string;

export type Cli_Commands_ConfigIoTest_EnvContent = string;

export type Cli_Commands_ConfigIoTest_WorkerDir = string;

export type Cli_Commands_ConfigIoTest_LoadEnvDirectory = string;

export type Cli_Commands_ConfigIoTest_ConfigPath = string;

export type Cli_Commands_ConfigIoTest_FilePath = string;

export type Cli_Commands_ConfigIoTest_FileMode = string;

export type Cli_Commands_ConfigIoTest_PackageRuntimeModule = Record<string, unknown>;

export type Cli_Commands_ConfigIoTest_SampleHolder = {
  samplePath: string;
};
