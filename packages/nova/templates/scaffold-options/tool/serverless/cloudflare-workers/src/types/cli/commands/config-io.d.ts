import type { ZodError } from 'zod';

import type { Lib_Schema_Config } from '../../lib/schema.d.ts';

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_FormatZodError_Error = ZodError;

export type Cli_Commands_ConfigIo_FormatZodError_ConfigPath = string;

export type Cli_Commands_ConfigIo_FormatZodError_IssuePath = string;

export type Cli_Commands_ConfigIo_FormatZodError_Lines = string[];

export type Cli_Commands_ConfigIo_FormatZodError_Header = string;

export type Cli_Commands_ConfigIo_FormatZodError_Returns = string;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_ParseConfigOrThrow_Input = unknown;

export type Cli_Commands_ConfigIo_ParseConfigOrThrow_ConfigPath = string;

export type Cli_Commands_ConfigIo_ParseConfigOrThrow_Returns = Lib_Schema_Config;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns = string[];

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_ListWorkerFolders_Returns = string[];

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_SampleConfig = Lib_Schema_Config;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_StarterConfig = Lib_Schema_Config;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_Returns = string;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir = string;

export type Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns = boolean;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Result = {
  targetPath: string;
  moved: string[];
  skipped: string[];
  missing: string[];
  takenEntries: string[];
};

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries = string[];

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns = Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Result;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_PrivateFolderMode = number;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_FolderDir = string;

export type Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_Returns = void;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName = string;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse = boolean;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote = string;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns = string;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_IsOwnTemporaryFileName_FileName = string;

export type Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Stem = string;

export type Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Suffix = string;

export type Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Returns = boolean;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_StaleTemporaryFileAge = number;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_FolderDir = string;

export type Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_Cutoff = number;

export type Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_EntryPath = string;

export type Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_Returns = void;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_WriteSecretFileSync_TargetPath = string;

export type Cli_Commands_ConfigIo_WriteSecretFileSync_Content = string;

export type Cli_Commands_ConfigIo_WriteSecretFileSync_FolderDir = string;

export type Cli_Commands_ConfigIo_WriteSecretFileSync_FileName = string;

export type Cli_Commands_ConfigIo_WriteSecretFileSync_HiddenName = string;

export type Cli_Commands_ConfigIo_WriteSecretFileSync_TemporaryPath = string;

export type Cli_Commands_ConfigIo_WriteSecretFileSync_Returns = void;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_PairedConfigEntries = string[];

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result = Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Result;

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames = string;

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns = string;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_RenameWorkerFolder_OldName = string;

export type Cli_Commands_ConfigIo_RenameWorkerFolder_NewName = string;

export type Cli_Commands_ConfigIo_RenameWorkerFolder_Returns = string;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName = string;

export type Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns = void;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv = Record<string, string | undefined>;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_BlockedKeys = string[];

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_Returns = void;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_LoadedEnvEntry = {
  originalValue: string | undefined;
  loadedValue: string | undefined;
};

export type Cli_Commands_ConfigIo_LoadedEnvEntries = Map<string, Cli_Commands_ConfigIo_LoadedEnvEntry>;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_RestoreLoadedEnv_Key = string;

export type Cli_Commands_ConfigIo_RestoreLoadedEnv_Entry = Cli_Commands_ConfigIo_LoadedEnvEntry;

export type Cli_Commands_ConfigIo_RestoreLoadedEnv_Returns = void;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath = string | undefined;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder = string | undefined;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir = string | undefined;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns = string;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_LoadConfigSync_ConfigPath = string;

export type Cli_Commands_ConfigIo_LoadConfigSync_ResolvedPath = string;

export type Cli_Commands_ConfigIo_LoadConfigSync_RawContent = string;

export type Cli_Commands_ConfigIo_LoadConfigSync_Parsed = unknown;

export type Cli_Commands_ConfigIo_LoadConfigSync_Returns = Lib_Schema_Config;

/**
 * Config IO.
 *
 * @since 0.0.0
 */
export type Cli_Commands_ConfigIo_SaveConfigSync_ConfigPath = string;

export type Cli_Commands_ConfigIo_SaveConfigSync_Config = Lib_Schema_Config;

export type Cli_Commands_ConfigIo_SaveConfigSync_Validated = Lib_Schema_Config;

export type Cli_Commands_ConfigIo_SaveConfigSync_Normalized = Lib_Schema_Config;

export type Cli_Commands_ConfigIo_SaveConfigSync_Returns = Lib_Schema_Config;
