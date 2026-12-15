import type { Shared_BootstrapEnvConfig, Shared_BootstrapMigrateRootConfigResult } from '../../shared.d.ts';

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ConfigSubdirs Discovery.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SandboxDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_OriginalCwd = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ConfigSubdirs Discovery - Discovers Cwd Project Root Config Dir And Sorted Config Subdirs Deduplicated.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_ProjectDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_NestedDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_AlphaDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_BetaDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_FirstSubdirMatch = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_AllMatches = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ConfigSubdirs Discovery - Preserves Backward Compatibility Without Config Subdirs Keyword.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_AlphaDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_SingleResult = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_AllResults = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ConfigSubdirs Discovery - Stays Read Only When Config Dir Is Missing And Config Subdirs Is Searched.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_SingleResult = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_AllResults = string[];

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_MissingConfigDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ConfigSubdirs Discovery - Supports Per Folder Env Override With Shared Root Fallback.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SupportsPerFolderEnvOverrideWithSharedRootFallback_RootConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SupportsPerFolderEnvOverrideWithSharedRootFallback_WorkConfigDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap DeleteConfigSubdir.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_SandboxDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap DeleteConfigSubdir - Deletes An Existing Subdirectory And Its Nested Contents Cleanly.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_SubdirPath = string;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_OutsideFile = string;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_NestedDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap DeleteConfigSubdir - Throws On Invalid Subdirectory Names Including Traversal And Windows Reserved Names.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_InvalidNames = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap DeleteConfigSubdir - Throws When Subdirectory Does Not Exist Is A Symlink Or Is A Regular File.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_AppConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_OutsideDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_OutsideFile = string;

export type Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_PlainFile = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Env Mismatch.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_TempDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Env Mismatch - Allows A Project With No Dotenv Files In Either Mode.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_AllowsAProjectWithNoDotenvFilesInEitherMode_ConfigFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Env Mismatch - Rejects A Plain Env File Beside The Config When Loading A Nested Workspace.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_ConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_PlainFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_NestedDirectory = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_NestedProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Env Mismatch - Rejects A Plain Env File When Profiles Are Enabled Without Printing Its Values.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_ConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_PlainFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_DevelopmentFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_ErrorMessage = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Env Mismatch - Rejects Profile Env Files When Profiles Are Disabled.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_ConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_StagingFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_ProductionFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_PlainFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Env Mismatch - Uses The Nearest Nova Config As The Boundary.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_ParentConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_ParentPlainFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedDirectory = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedPlainFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedEnvConfig = Shared_BootstrapEnvConfig;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetCacheDir - Creates Directory.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_CreatesDirectory_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_CreatesDirectory_DirectoryExists = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetCacheDir - Result Includes App Name.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_ResultIncludesAppName_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_ResultIncludesAppName_IncludesAppName = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigDir.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_SandboxDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_TempTmpDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigDir - Creates Directory.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesDirectory_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesDirectory_DirectoryExists = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigDir - Creates The Directory Readable Only By The Current User.
 *
 * @since 0.64.1
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesTheDirectoryReadableOnlyByTheCurrentUser_Result = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigDir - Result Includes App Name.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_ResultIncludesAppName_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_ResultIncludesAppName_IncludesAppName = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdir.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_SandboxDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdir - Creates And Returns The Absolute Subdirectory Path.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesAndReturnsTheAbsoluteSubdirectoryPath_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesAndReturnsTheAbsoluteSubdirectoryPath_ExpectedPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdir - Creates The Subdirectory And Its App Folder Readable Only By The Current User.
 *
 * @since 0.64.1
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesTheSubdirectoryAndItsAppFolderReadableOnlyByTheCurrentUser_Result = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdir - Throws On Invalid Subdirectory Names Without Creating Directories.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsOnInvalidSubdirectoryNamesWithoutCreatingDirectories_InvalidNames = string[];

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsOnInvalidSubdirectoryNamesWithoutCreatingDirectories_AppConfigDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdir - Throws When Subdirectory Path Exists As A Symlink Or Regular File.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_OutsideDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_InsideDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdirPath.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_SandboxDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdirPath - Returns The Absolute Subdirectory Path Without Creating Directories.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_ExpectedPath = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_AppConfigDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdirPath - Returns The Path When The Subdirectory Already Exists As A Real Directory.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsThePathWhenTheSubdirectoryAlreadyExistsAsARealDirectory_ExistingDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsThePathWhenTheSubdirectoryAlreadyExistsAsARealDirectory_Result = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdirPath - Throws On Invalid Subdirectory Names Including Traversal And Windows Reserved Names.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_InvalidNames = string[];

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_AppConfigDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdirPath - Throws When The Target Exists As A Symlink Or Regular File.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_OutsideDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_InsideDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetDataDir - Creates Directory.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetDataDir_CreatesDirectory_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetDataDir_CreatesDirectory_DirectoryExists = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetDataDir - Result Includes App Name.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetDataDir_ResultIncludesAppName_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetDataDir_ResultIncludesAppName_IncludesAppName = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetProjectRoot - Result Contains Package Json.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_Result = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_PackageJsonPath = string;

export type Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_PackageJsonExists = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetProjectRoot - Returns AString When Run From ADirectory With Package Json.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ReturnsAStringWhenRunFromADirectoryWithPackageJson_Result = string | undefined;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap IsValidConfigSubdirName - Accepts Valid Config Subdirectory Names.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapIsValidConfigSubdirName_AcceptsValidConfigSubdirectoryNames_ValidNames = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap IsValidConfigSubdirName - Rejects Invalid Config Subdirectory Names.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapIsValidConfigSubdirName_RejectsInvalidConfigSubdirectoryNames_InvalidNames = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ListConfigSubdirs.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_SandboxDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ListConfigSubdirs - Filters Subdirectories By Filename When Provided.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_AlphaDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_BetaDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_GammaDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_Result = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ListConfigSubdirs - Lists Valid Direct Subdirectories In Deterministic Sorted Order.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_AlphaDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_Result = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ListConfigSubdirs - Returns Empty Array When Config Dir Is A Regular File.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWhenConfigDirIsARegularFile_ConfigDirPath = string;

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWhenConfigDirIsARegularFile_Result = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ListConfigSubdirs - Returns Empty Array Without Creating Config Dir When Missing.
 *
 * @since 0.63.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWithoutCreatingConfigDirWhenMissing_Result = string[];

export type Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWithoutCreatingConfigDirWhenMissing_MissingConfigDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempTmpDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv - Does Not Override Existing Vars.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotOverrideExistingVars_OriginalValue = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotOverrideExistingVars_EnvFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv - Does Not Throw When No Env Exists.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotThrowWhenNoEnvExists_EnvDirectory = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv - Ignores Comments.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresComments_EnvFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresComments_EnvContent = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv - Ignores Empty Lines.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresEmptyLines_EnvFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresEmptyLines_EnvContent = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv - Loads Double Quoted Value.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsDoubleQuotedValue_EnvFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv - Loads KEYValue.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsKEYValue_EnvFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv - Loads Single Quoted Value.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsSingleQuotedValue_EnvFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap MigrateRootConfigToSubdir.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_SandboxDir = string | undefined;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap MigrateRootConfigToSubdir - Creates The Target Subdirectory Readable Only By The Current User.
 *
 * @since 0.64.1
 */
export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_CreatesTheTargetSubdirectoryReadableOnlyByTheCurrentUser_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_CreatesTheTargetSubdirectoryReadableOnlyByTheCurrentUser_Result = Shared_BootstrapMigrateRootConfigResult;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap MigrateRootConfigToSubdir - Does Not Create Target Subdir When No Legacy Root Entries Exist.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_AppConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_ExpectedTarget = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_MissingRootResult = Shared_BootstrapMigrateRootConfigResult;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_EmptyRootResult = Shared_BootstrapMigrateRootConfigResult;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap MigrateRootConfigToSubdir - Moves Existing Legacy Root Files And Directories Into Target Subdir.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_WranglerDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_Result = Shared_BootstrapMigrateRootConfigResult;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_TargetDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap MigrateRootConfigToSubdir - Never Clobbers Existing Destination Entries And Reports Them As Skipped.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_TargetDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_Result = Shared_BootstrapMigrateRootConfigResult;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap MigrateRootConfigToSubdir - Rejects Invalid Target Subdir Invalid Entry Names Self Move And Escaping Symlinks Before Moving Anything.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_OutsideFile = string;

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_InvalidTargets = string[];

export type Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_InvalidEntries = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env.
 *
 * @since 0.42.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_TempDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_OriginalNodeEnv = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_TempDirPath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ConfigContent = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Does Not Fall Back To Another Profile When The Selected Profile File Is Missing.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_DoesNotFallBackToAnotherProfileWhenTheSelectedProfileFileIsMissing_ProductionFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Keeps An Inherited Value When Profiles Are Disabled.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWhenProfilesAreDisabled_ConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWhenProfilesAreDisabled_PlainFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Keeps An Inherited Value Without Reading Env When The Profile File Is Missing.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWithoutReadingEnvWhenTheProfileFileIsMissing_InheritedValue = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Keeps Inherited Runner Control Values When The Profile File Declares Them.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ProfileFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ProductionFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ControlKeys = string[];

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_OriginalControls = Record<string, string | undefined>;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_OriginalControl = string | undefined;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Keeps Inherited Values For Keys The Profile File Does Not Declare.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedValuesForKeysTheProfileFileDoesNotDeclare_ProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Loads A Distinct Value For Each Profile.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_DevelopmentFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_StagingFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_ProductionFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Loads A Profile File With Windows Line Endings And Emoji Values.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsAProfileFileWithWindowsLineEndingsAndEmojiValues_ProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Loads Env When Profiles Are Disabled.
 *
 * @since 0.42.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsEnvWhenProfilesAreDisabled_ConfigFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsEnvWhenProfilesAreDisabled_PlainFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Loads The Development Profile File By Default.
 *
 * @since 0.42.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsTheDevelopmentProfileFileByDefault_ProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Loads The Profile File Named By The Node Env.
 *
 * @since 0.42.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsTheProfileFileNamedByTheNodeEnv_ProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Prefers An Explicit Profile Over The Node Env.
 *
 * @since 0.42.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_PrefersAnExplicitProfileOverTheNodeEnv_ProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Replaces An Inherited Value With The Selected Profile Value.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ReplacesAnInheritedValueWithTheSelectedProfileValue_ProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Reports Profiles Enabled From The Nearest Nova Config Json.
 *
 * @since 0.42.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ReportsProfilesEnabledFromTheNearestNovaConfigJson_NestedDirectory = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Selects The Profile Named By NOVA_ENV_PROFILE Over The Node Env.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SelectsTheProfileNamedByNOVAENVPROFILEOverTheNodeEnv_ProfileFilePath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env - Skips Unset Runner Control Keys When The Profile File Declares Them.
 *
 * @since 0.59.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ProfileFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ProductionFilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ControlKeys = string[];

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_OriginalControls = Record<string, string | undefined>;

export type Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_OriginalControl = string | undefined;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap RenameConfigSubdir.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_SandboxDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_OriginalXdgConfigHome = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap RenameConfigSubdir - Atomically Renames An Existing Subdirectory And Preserves Nested Contents.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_OldDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_NestedDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_Result = string;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_ExpectedNewDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap RenameConfigSubdir - Throws On Invalid Old Or New Subdirectory Names.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsOnInvalidOldOrNewSubdirectoryNames_InvalidNames = string[];

/**
 * Tests - Toolkit - Bootstrap - Bootstrap RenameConfigSubdir - Throws When Destination Already Exists Or Matches Old Name.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_SourceDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_ExistingDestDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap RenameConfigSubdir - Throws When Source Does Not Exist Is A Symlink Or Is A Regular File.
 *
 * @since 0.64.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenSourceDoesNotExistIsASymlinkOrIsARegularFile_ConfigDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenSourceDoesNotExistIsASymlinkOrIsARegularFile_OutsideDir = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDir.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempTmpDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempDirPath = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDir - Finds File At Absolute Path.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_FindsFileAtAbsolutePath_FilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_FindsFileAtAbsolutePath_Result = string | undefined;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDir - Respects Search Order.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_RespectsSearchOrder_FilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_RespectsSearchOrder_Result = string | undefined;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDir - Returns Undefined When Not Found.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_ReturnsUndefinedWhenNotFound_Result = string | undefined;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDirs.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir2 = string | undefined;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempTmpDir = string;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDirPath = string;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir2Path = string;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDirs - Returns All Matching Dirs.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_FilePath = string;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_FilePath2 = string;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_Result = string[];

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_IncludesFirst = boolean;

export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_IncludesSecond = boolean;

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDirs - Returns Empty Array When None Found.
 *
 * @since 0.14.0
 */
export type Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsEmptyArrayWhenNoneFound_Result = string[];
