import type { Dirent, Stats } from 'node:fs';

import type { Shared_BootstrapEnvConfig, Shared_BootstrapMigrateRootConfigResult, Shared_NovaConfigEnvironmentProfile } from '../shared.d.ts';

/**
 * Toolkit - Bootstrap - Delete Config Subdir.
 *
 * @since 0.64.0
 */
export type Toolkit_Bootstrap_Runner_DeleteConfigSubdir_AppName = string;

export type Toolkit_Bootstrap_Runner_DeleteConfigSubdir_SubdirName = string;

export type Toolkit_Bootstrap_Runner_DeleteConfigSubdir_Returns = void;

export type Toolkit_Bootstrap_Runner_DeleteConfigSubdir_SubdirPath = string;

export type Toolkit_Bootstrap_Runner_DeleteConfigSubdir_ErrorCode = string | undefined;

/**
 * Toolkit - Bootstrap - Describe Env Mismatches.
 *
 * @since 0.59.0
 */
export type Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Mismatches = string[];

export type Toolkit_Bootstrap_Runner_DescribeEnvMismatches_EnvConfig = Shared_BootstrapEnvConfig;

export type Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Returns = string;

export type Toolkit_Bootstrap_Runner_DescribeEnvMismatches_ConfigPath = string;

export type Toolkit_Bootstrap_Runner_DescribeEnvMismatches_FileList = string;

/**
 * Toolkit - Bootstrap - Find Env Mismatches.
 *
 * @since 0.59.0
 */
export type Toolkit_Bootstrap_Runner_FindEnvMismatches_Directory = string;

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_EnvConfig = Shared_BootstrapEnvConfig | undefined;

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_Returns = string[];

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_ResolvedEnvConfig = Shared_BootstrapEnvConfig;

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_ConfigDirectory = string | undefined;

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_Mismatches = string[];

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_WrongFileNames = string[];

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_SearchDirectories = string[];

export type Toolkit_Bootstrap_Runner_FindEnvMismatches_WrongFilePath = string;

/**
 * Toolkit - Bootstrap - Get Cache Dir.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_GetCacheDir_AppName = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_Returns = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_HomeDirPath = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_WindowsCachePath = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_WindowsBasePath = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_DarwinCachePath = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_DarwinBasePath = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_CachePath = string;

export type Toolkit_Bootstrap_Runner_GetCacheDir_BasePath = string;

/**
 * Toolkit - Bootstrap - Get Config Dir.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_GetConfigDir_AppName = string;

export type Toolkit_Bootstrap_Runner_GetConfigDir_Returns = string;

export type Toolkit_Bootstrap_Runner_GetConfigDir_BasePath = string;

/**
 * Toolkit - Bootstrap - Get Config Dir Path.
 *
 * @since 0.63.0
 */
export type Toolkit_Bootstrap_Runner_GetConfigDirPath_AppName = string;

export type Toolkit_Bootstrap_Runner_GetConfigDirPath_Returns = string;

export type Toolkit_Bootstrap_Runner_GetConfigDirPath_HomeDirPath = string;

export type Toolkit_Bootstrap_Runner_GetConfigDirPath_WindowsDefaultPath = string;

export type Toolkit_Bootstrap_Runner_GetConfigDirPath_DefaultPath = string;

/**
 * Toolkit - Bootstrap - Get Config Subdir.
 *
 * @since 0.63.0
 */
export type Toolkit_Bootstrap_Runner_GetConfigSubdir_AppName = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_SubdirName = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_Returns = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_ConfigDir = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_ResolvedConfigDir = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_SubdirPath = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_RelativePath = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_ExistingStats = Stats | undefined;

export type Toolkit_Bootstrap_Runner_GetConfigSubdir_ErrorCode = string | undefined;

/**
 * Toolkit - Bootstrap - Get Config Subdir Path.
 *
 * @since 0.64.0
 */
export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_AppName = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_SubdirName = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_Returns = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ConfigDir = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ResolvedConfigDir = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_SubdirPath = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_RelativePath = string;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ExistingStats = Stats | undefined;

export type Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ErrorCode = string | undefined;

/**
 * Toolkit - Bootstrap - Get Data Dir.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_GetDataDir_AppName = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_Returns = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_HomeDirPath = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_WindowsDataPath = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_WindowsBasePath = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_DarwinDataPath = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_DarwinBasePath = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_DataPath = string;

export type Toolkit_Bootstrap_Runner_GetDataDir_BasePath = string;

/**
 * Toolkit - Bootstrap - Get Env Profile.
 *
 * @since 0.42.0
 */
export type Toolkit_Bootstrap_Runner_GetEnvProfile_Profile = string | undefined;

export type Toolkit_Bootstrap_Runner_GetEnvProfile_Returns = Shared_NovaConfigEnvironmentProfile;

export type Toolkit_Bootstrap_Runner_GetEnvProfile_ExplicitProfile = Shared_NovaConfigEnvironmentProfile | undefined;

export type Toolkit_Bootstrap_Runner_GetEnvProfile_NovaEnvProfileValue = string | undefined;

export type Toolkit_Bootstrap_Runner_GetEnvProfile_NovaEnvProfile = Shared_NovaConfigEnvironmentProfile | undefined;

export type Toolkit_Bootstrap_Runner_GetEnvProfile_NodeEnvProfile = Shared_NovaConfigEnvironmentProfile | undefined;

/**
 * Toolkit - Bootstrap - Get Project Root.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_GetProjectRoot_Returns = string | undefined;

export type Toolkit_Bootstrap_Runner_GetProjectRoot_Dir = string;

export type Toolkit_Bootstrap_Runner_GetProjectRoot_FirstPackageDir = string | undefined;

export type Toolkit_Bootstrap_Runner_GetProjectRoot_FilePath = string;

export type Toolkit_Bootstrap_Runner_GetProjectRoot_Content = string;

export type Toolkit_Bootstrap_Runner_GetProjectRoot_Parsed = Record<string, unknown>;

export type Toolkit_Bootstrap_Runner_GetProjectRoot_Parent = string;

/**
 * Toolkit - Bootstrap - Is Env Profiles Enabled.
 *
 * @since 0.42.0
 */
export type Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Directory = string;

export type Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Returns = boolean;

export type Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_EnvConfig = Shared_BootstrapEnvConfig;

/**
 * Toolkit - Bootstrap - Is Env Value Tail.
 *
 * @since 0.59.0
 */
export type Toolkit_Bootstrap_Runner_IsEnvValueTail_Tail = string;

export type Toolkit_Bootstrap_Runner_IsEnvValueTail_Returns = boolean;

export type Toolkit_Bootstrap_Runner_IsEnvValueTail_TrimmedTail = string;

/**
 * Toolkit - Bootstrap - Is Valid Config Subdir Name.
 *
 * @since 0.63.0
 */
export type Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_SubdirName = string;

export type Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_Returns = boolean;

/**
 * Toolkit - Bootstrap - List Config Subdirs.
 *
 * @since 0.63.0
 */
export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_AppName = string;

export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_Filename = string | undefined;

export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_Returns = string[];

export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_ConfigDir = string;

export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_Entries = Dirent[];

export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_MatchingEntries = Dirent[];

export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_Subdirs = string[];

export type Toolkit_Bootstrap_Runner_ListConfigSubdirs_SubdirPath = string;

/**
 * Toolkit - Bootstrap - Load Env.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_LoadEnv_Directory = string;

export type Toolkit_Bootstrap_Runner_LoadEnv_Profile = string | undefined;

export type Toolkit_Bootstrap_Runner_LoadEnv_EnvConfig = Shared_BootstrapEnvConfig | undefined;

export type Toolkit_Bootstrap_Runner_LoadEnv_Returns = void;

export type Toolkit_Bootstrap_Runner_LoadEnv_ResolvedEnvConfig = Shared_BootstrapEnvConfig;

export type Toolkit_Bootstrap_Runner_LoadEnv_ProfilesEnabled = boolean;

export type Toolkit_Bootstrap_Runner_LoadEnv_Mismatches = string[];

export type Toolkit_Bootstrap_Runner_LoadEnv_MismatchMessage = string;

export type Toolkit_Bootstrap_Runner_LoadEnv_FileName = string;

export type Toolkit_Bootstrap_Runner_LoadEnv_EnvProfile = Shared_NovaConfigEnvironmentProfile;

export type Toolkit_Bootstrap_Runner_LoadEnv_FilePath = string;

export type Toolkit_Bootstrap_Runner_LoadEnv_Content = string;

export type Toolkit_Bootstrap_Runner_LoadEnv_Lines = string[];

export type Toolkit_Bootstrap_Runner_LoadEnv_OverriddenKeys = string[];

export type Toolkit_Bootstrap_Runner_LoadEnv_ProtectedKeys = string[];

export type Toolkit_Bootstrap_Runner_LoadEnv_TrimmedLine = string;

export type Toolkit_Bootstrap_Runner_LoadEnv_Match = RegExpMatchArray | null;

export type Toolkit_Bootstrap_Runner_LoadEnv_Key = string;

export type Toolkit_Bootstrap_Runner_LoadEnv_Value = string | undefined;

export type Toolkit_Bootstrap_Runner_LoadEnv_ControlKeys = readonly string[];

export type Toolkit_Bootstrap_Runner_LoadEnv_InheritedValue = string | undefined;

/**
 * Toolkit - Bootstrap - Migrate Root Config To Subdir.
 *
 * @since 0.64.0
 */
export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_AppName = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_TargetSubdir = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Entries = string[];

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Returns = Shared_BootstrapMigrateRootConfigResult;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_TargetPath = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_ConfigDir = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_ResolvedConfigDir = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_UniqueEntries = string[];

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_CandidatePath = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_CandidateRelativePath = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealConfigDir = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_EntriesToMove = string[];

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Skipped = string[];

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Missing = string[];

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourcePath = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourceStats = Stats | undefined;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourceErrorCode = string | undefined;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealSourcePath = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealRelativePath = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestPath = string;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestExists = boolean;

export type Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestErrorCode = string | undefined;

/**
 * Toolkit - Bootstrap - Parse Env Value.
 *
 * @since 0.59.0
 */
export type Toolkit_Bootstrap_Runner_ParseEnvValue_RawValue = string;

export type Toolkit_Bootstrap_Runner_ParseEnvValue_Returns = string | undefined;

export type Toolkit_Bootstrap_Runner_ParseEnvValue_TrimmedValue = string;

export type Toolkit_Bootstrap_Runner_ParseEnvValue_ClosingIndex = number;

export type Toolkit_Bootstrap_Runner_ParseEnvValue_Result = string;

export type Toolkit_Bootstrap_Runner_ParseEnvValue_Escaped = boolean;

export type Toolkit_Bootstrap_Runner_ParseEnvValue_Position = number;

/**
 * Toolkit - Bootstrap - Rename Config Subdir.
 *
 * @since 0.64.0
 */
export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_AppName = string;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldName = string;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewName = string;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_Returns = string;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldPath = string;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewPath = string;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldErrorCode = string | undefined;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewExists = boolean;

export type Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewErrorCode = string | undefined;

/**
 * Toolkit - Bootstrap - Resolve Dir.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_ResolveDir_AppName = string;

export type Toolkit_Bootstrap_Runner_ResolveDir_Keyword = string;

export type Toolkit_Bootstrap_Runner_ResolveDir_Returns = string;

/**
 * Toolkit - Bootstrap - Resolve Env Config.
 *
 * @since 0.59.0
 */
export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_Directory = string;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_Returns = Shared_BootstrapEnvConfig;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_Dir = string;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_ConfigPath = string;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawConfig = Record<string, unknown>;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawEnvironmentValue = unknown;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawEnvironment = Record<string, unknown>;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawProfilesValue = unknown;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawProfiles = Record<string, unknown>;

export type Toolkit_Bootstrap_Runner_ResolveEnvConfig_Parent = string;

/**
 * Toolkit - Bootstrap - Resolve File Dir.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_ResolveFileDir_AppName = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDir_Filename = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDir_SearchOrder = string[];

export type Toolkit_Bootstrap_Runner_ResolveFileDir_Returns = string | undefined;

export type Toolkit_Bootstrap_Runner_ResolveFileDir_TypedLocation = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDir_ConfigSubdirs = string[];

export type Toolkit_Bootstrap_Runner_ResolveFileDir_Directory = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDir_FilePath = string;

/**
 * Toolkit - Bootstrap - Resolve File Dirs.
 *
 * @since 0.14.0
 */
export type Toolkit_Bootstrap_Runner_ResolveFileDirs_AppName = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_Filename = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_SearchOrder = string[];

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_Returns = string[];

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_Results = string[];

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_TypedLocation = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_ConfigSubdirs = string[];

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_Directory = string;

export type Toolkit_Bootstrap_Runner_ResolveFileDirs_FilePath = string;
