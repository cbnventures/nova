import type { Dirent } from 'node:fs';

import type {
  Shared_CargoManifestPlan,
  Shared_NativeVersionAssignments,
  Shared_NativeVersionFiles,
  Shared_NativeVersionStrictScan,
  Shared_NovaConfig_RecipeEntry,
  Shared_NovaConfig_Recipes_Miscellaneous,
  Shared_NovaConfigConfig,
  Shared_NovaConfigSettings_VersionStrategy,
  Shared_NovaConfigWorkspace,
} from '../../../shared.d.ts';

/**
 * CLI - Recipe - Miscellaneous - Sync Versions - Detect Platforms.
 *
 * @since 0.60.0
 */
export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_WorkspaceDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_Returns = Promise<('cargo' | 'android' | 'apple')[]>;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_Platforms = ('cargo' | 'android' | 'apple')[];

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_HasAndroid = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_DirectoryEntries = Dirent[];

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_HasApple = boolean;

/**
 * CLI - Recipe - Miscellaneous - Sync Versions - Is Test Build Version.
 *
 * @since 0.70.1
 */
export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_NativeVersion = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_PackageVersion = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_VersionStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Source = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Returns = boolean;

/**
 * CLI - Recipe - Miscellaneous - Sync Versions - Read Package Version.
 *
 * @since 0.60.0
 */
export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_WorkspaceDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_Returns = Promise<string | undefined>;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_PackageJson = Record<string, unknown>;

/**
 * CLI - Recipe - Miscellaneous - Sync Versions - Report.
 *
 * @since 0.60.0
 */
export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Level = 'info' | 'warn';

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Message = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Returns = void;

/**
 * CLI - Recipe - Miscellaneous - Sync Versions - Run.
 *
 * @since 0.60.0
 */
export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options_DryRun = true;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options_ReplaceFile = true;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options = {
  dryRun?: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options_DryRun;
  replaceFile?: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options_ReplaceFile;
};

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Returns = Promise<void>;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_CurrentDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsAtProjectRoot = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkingFile = Shared_NovaConfigConfig;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_MiscellaneousRecipes = Shared_NovaConfig_Recipes_Miscellaneous | undefined;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_SyncVersions = Shared_NovaConfig_RecipeEntry | undefined;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsDryRun = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsReplaceFile = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_ReplaceFileNotice = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_VersionStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Workspaces = [string, Shared_NovaConfigWorkspace][];

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_TargetCount = number;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_UpdatedCount = number;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_UpToDateCount = number;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_SkippedCount = number;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkspaceDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkspaceConfig = Shared_NovaConfigWorkspace;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Platforms = ('cargo' | 'android' | 'apple')[];

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_PackageVersion = string | undefined;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Result = 'updated' | 'up-to-date' | 'skipped' | 'none';

/**
 * CLI - Recipe - Miscellaneous - Sync Versions - Sync Cargo.
 *
 * @since 0.60.0
 */
export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_CurrentDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_WorkspaceDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_PackageVersion = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsDryRun = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsReplaceFile = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Returns = Promise<'updated' | 'up-to-date' | 'skipped' | 'none'>;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_DisplayPath = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Plan = Shared_CargoManifestPlan | undefined;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Reason = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_WritePath = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_AppliedPath = string;

/**
 * CLI - Recipe - Miscellaneous - Sync Versions - Sync Native.
 *
 * @since 0.60.0
 */
export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_CurrentDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_WorkspaceDirectory = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Platform = 'android' | 'apple';

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_PackageVersion = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_VersionStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsDryRun = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsReplaceFile = boolean;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Returns = Promise<'updated' | 'up-to-date' | 'skipped' | 'none'>;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FieldLabel = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_WorkspacePath = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_ScannedAssignments = Map<string, Shared_NativeVersionAssignments>;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_ReadFiles = Shared_NativeVersionFiles;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Reason = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_DisplayPath = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StrictScan = Shared_NativeVersionStrictScan;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_DistinctVersions = string[];

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StaleFiles = Shared_NativeVersionFiles;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FileAssignments = Shared_NativeVersionAssignments | undefined;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeAssignments = Shared_NativeVersionAssignments;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeVersions = string[];

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeVersion = string | undefined;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StaleAssignments = Shared_NativeVersionAssignments;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StalePath = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FromVersion = string;

export type Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_UpdatedContent = string;
