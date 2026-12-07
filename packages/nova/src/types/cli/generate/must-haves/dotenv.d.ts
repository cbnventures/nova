import type { Answers } from 'prompts';

import type {
  Shared_BootstrapEnvConfig,
  Shared_GeneratorRunResult,
  Shared_NovaConfig,
  Shared_NovaConfig_Environment,
  Shared_NovaConfigEnvironment_Workspaces,
  Shared_NovaConfigEnvironmentWorkspace,
  Shared_NovaConfigEnvironmentWorkspace_Variables,
} from '../../../shared.d.ts';

/**
 * CLI - Generate - Must Haves - Dotenv - Clear Defunct Files.
 *
 * @since 0.59.0
 */
export type Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_DefunctFiles = string[];

export type Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_ProfilesEnabled = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_IsDryRun = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Returns = Promise<boolean>;

export type Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_FileList = string;

export type Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Reason = string;

export type Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Response = Answers<'confirm'>;

/**
 * CLI - Generate - Must Haves - Dotenv - Confirm Prune.
 *
 * @since 0.21.0
 */
export type Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_FilePath = string;

export type Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Keys = string[];

export type Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Returns = Promise<boolean>;

export type Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Response = Answers<'confirm'>;

/**
 * CLI - Generate - Must Haves - Dotenv - Find Defunct Files.
 *
 * @since 0.59.0
 */
export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_CurrentDirectory = string;

export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_WorkspacePaths = string[];

export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_ProfilesEnabled = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_Returns = string[];

export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_EnvConfig = Shared_BootstrapEnvConfig;

export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_SearchDirectories = string[];

export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_DefunctFiles = Set<string>;

export type Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_Mismatches = string[];

/**
 * CLI - Generate - Must Haves - Dotenv - Run.
 *
 * @since 0.15.0
 */
export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Options_DryRun = true;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Options_ReplaceFile = true;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Options_Prune = true;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Options = {
  dryRun?: Cli_Generate_MustHaves_Dotenv_Runner_Run_Options_DryRun;
  replaceFile?: Cli_Generate_MustHaves_Dotenv_Runner_Run_Options_ReplaceFile;
  prune?: Cli_Generate_MustHaves_Dotenv_Runner_Run_Options_Prune;
};

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Returns = Promise<Shared_GeneratorRunResult>;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_CurrentDirectory = string;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_IsAtProjectRoot = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_IsDryRun = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_IsReplaceFile = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_IsPrune = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_ReplaceFileNotice = string;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkingFile = Shared_NovaConfig;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Environment = Shared_NovaConfig_Environment;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Workspaces = Shared_NovaConfigEnvironment_Workspaces;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_ProfilesEnabled = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkspacePaths = string[];

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_DefunctFiles = string[];

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_IsCleared = boolean;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_GeneratedCount = number;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkspacePath = string;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Workspace = Shared_NovaConfigEnvironmentWorkspace;

export type Cli_Generate_MustHaves_Dotenv_Runner_Run_Variables = Shared_NovaConfigEnvironmentWorkspace_Variables;
