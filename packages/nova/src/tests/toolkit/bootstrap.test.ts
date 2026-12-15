import {
  deepStrictEqual, doesNotThrow, ok, strictEqual, throws,
} from 'node:assert/strict';
import {
  existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, isAbsolute, join } from 'node:path';

import {
  afterEach, beforeEach, describe, it,
} from 'vitest';

import { Bootstrap } from '../../toolkit/index.js';

import type {
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_AllMatches,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_AlphaDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_BetaDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_FirstSubdirMatch,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_NestedDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_ProjectDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_OriginalCwd,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_AllResults,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_AlphaDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_SingleResult,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_AllResults,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_MissingConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_SingleResult,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SupportsPerFolderEnvOverrideWithSharedRootFallback_RootConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SupportsPerFolderEnvOverrideWithSharedRootFallback_WorkConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_NestedDir,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_OutsideFile,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_SubdirPath,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_InvalidNames,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_AppConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_OutsideDir,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_OutsideFile,
  Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_PlainFile,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_AllowsAProjectWithNoDotenvFilesInEitherMode_ConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_ConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_NestedDirectory,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_NestedProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_PlainFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_ConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_DevelopmentFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_ErrorMessage,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_PlainFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_ConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_PlainFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_ProductionFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_StagingFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_TempDir,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedDirectory,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedEnvConfig,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedPlainFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_ParentConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_ParentPlainFilePath,
  Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_CreatesDirectory_DirectoryExists,
  Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_CreatesDirectory_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_ResultIncludesAppName_IncludesAppName,
  Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_ResultIncludesAppName_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesDirectory_DirectoryExists,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesDirectory_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesTheDirectoryReadableOnlyByTheCurrentUser_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_ResultIncludesAppName_IncludesAppName,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_ResultIncludesAppName_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_TempTmpDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesAndReturnsTheAbsoluteSubdirectoryPath_ExpectedPath,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesAndReturnsTheAbsoluteSubdirectoryPath_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesTheSubdirectoryAndItsAppFolderReadableOnlyByTheCurrentUser_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsOnInvalidSubdirectoryNamesWithoutCreatingDirectories_AppConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsOnInvalidSubdirectoryNamesWithoutCreatingDirectories_InvalidNames,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_InsideDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_OutsideDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_AppConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_ExpectedPath,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsThePathWhenTheSubdirectoryAlreadyExistsAsARealDirectory_ExistingDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsThePathWhenTheSubdirectoryAlreadyExistsAsARealDirectory_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_AppConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_InvalidNames,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_InsideDir,
  Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_OutsideDir,
  Tests_Toolkit_Bootstrap_BootstrapGetDataDir_CreatesDirectory_DirectoryExists,
  Tests_Toolkit_Bootstrap_BootstrapGetDataDir_CreatesDirectory_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetDataDir_ResultIncludesAppName_IncludesAppName,
  Tests_Toolkit_Bootstrap_BootstrapGetDataDir_ResultIncludesAppName_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_PackageJsonExists,
  Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_PackageJsonPath,
  Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_Result,
  Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ReturnsAStringWhenRunFromADirectoryWithPackageJson_Result,
  Tests_Toolkit_Bootstrap_BootstrapIsValidConfigSubdirName_AcceptsValidConfigSubdirectoryNames_ValidNames,
  Tests_Toolkit_Bootstrap_BootstrapIsValidConfigSubdirName_RejectsInvalidConfigSubdirectoryNames_InvalidNames,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_AlphaDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_BetaDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_GammaDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_Result,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_AlphaDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_Result,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWhenConfigDirIsARegularFile_ConfigDirPath,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWhenConfigDirIsARegularFile_Result,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWithoutCreatingConfigDirWhenMissing_MissingConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWithoutCreatingConfigDirWhenMissing_Result,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotOverrideExistingVars_EnvFilePath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotOverrideExistingVars_OriginalValue,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotThrowWhenNoEnvExists_EnvDirectory,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresComments_EnvContent,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresComments_EnvFilePath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresEmptyLines_EnvContent,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresEmptyLines_EnvFilePath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsDoubleQuotedValue_EnvFilePath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsKEYValue_EnvFilePath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsSingleQuotedValue_EnvFilePath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempDir,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempTmpDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_CreatesTheTargetSubdirectoryReadableOnlyByTheCurrentUser_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_CreatesTheTargetSubdirectoryReadableOnlyByTheCurrentUser_Result,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_AppConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_EmptyRootResult,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_ExpectedTarget,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_MissingRootResult,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_Result,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_TargetDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_WranglerDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_Result,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_TargetDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_InvalidEntries,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_InvalidTargets,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_OutsideFile,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ConfigContent,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_DoesNotFallBackToAnotherProfileWhenTheSelectedProfileFileIsMissing_ProductionFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWhenProfilesAreDisabled_ConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWhenProfilesAreDisabled_PlainFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWithoutReadingEnvWhenTheProfileFileIsMissing_InheritedValue,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ControlKeys,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_OriginalControl,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_OriginalControls,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ProductionFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedValuesForKeysTheProfileFileDoesNotDeclare_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_DevelopmentFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_ProductionFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_StagingFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsAProfileFileWithWindowsLineEndingsAndEmojiValues_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsEnvWhenProfilesAreDisabled_ConfigFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsEnvWhenProfilesAreDisabled_PlainFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsTheDevelopmentProfileFileByDefault_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsTheProfileFileNamedByTheNodeEnv_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_OriginalNodeEnv,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_PrefersAnExplicitProfileOverTheNodeEnv_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ReplacesAnInheritedValueWithTheSelectedProfileValue_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ReportsProfilesEnabledFromTheNearestNovaConfigJson_NestedDirectory,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SelectsTheProfileNamedByNOVAENVPROFILEOverTheNodeEnv_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ControlKeys,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_OriginalControl,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_OriginalControls,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ProductionFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ProfileFilePath,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_TempDir,
  Tests_Toolkit_Bootstrap_BootstrapProfileEnv_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_ExpectedNewDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_NestedDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_OldDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_Result,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_OriginalXdgConfigHome,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_SandboxDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsOnInvalidOldOrNewSubdirectoryNames_InvalidNames,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_ExistingDestDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_SourceDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenSourceDoesNotExistIsASymlinkOrIsARegularFile_ConfigDir,
  Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenSourceDoesNotExistIsASymlinkOrIsARegularFile_OutsideDir,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_FindsFileAtAbsolutePath_FilePath,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_FindsFileAtAbsolutePath_Result,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_RespectsSearchOrder_FilePath,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_RespectsSearchOrder_Result,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_ReturnsUndefinedWhenNotFound_Result,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempDir,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempTmpDir,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_FilePath,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_FilePath2,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_IncludesFirst,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_IncludesSecond,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_Result,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsEmptyArrayWhenNoneFound_Result,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir2,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir2Path,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDirPath,
  Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempTmpDir,
} from '../../types/tests/toolkit/bootstrap.test.d.ts';

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigDir.
 *
 * @since 0.14.0
 */
describe('Bootstrap getConfigDir', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_OriginalXdgConfigHome = undefined;

  beforeEach(() => {
    const tempTmpDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_TempTmpDir = tmpdir();
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_TempDirPath = join(tempTmpDir, 'nova-bootstrap-config-');

    sandboxDir = mkdtempSync(tempDirPath);
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', sandboxDir);

    return;
  });

  afterEach(() => {
    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('result includes app name', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_ResultIncludesAppName_Result = Bootstrap.getConfigDir('nova-test-app');
    const includesAppName: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_ResultIncludesAppName_IncludesAppName = result.includes('nova-test-app');

    ok(includesAppName);

    return;
  });

  it('creates directory', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesDirectory_Result = Bootstrap.getConfigDir('nova-test-app');
    const directoryExists: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesDirectory_DirectoryExists = existsSync(result);

    ok(directoryExists);

    return;
  });

  it('creates the directory readable only by the current user', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetConfigDir_CreatesTheDirectoryReadableOnlyByTheCurrentUser_Result = Bootstrap.getConfigDir('nova-test-app');

    strictEqual(statSync(result).mode.toString(8).slice(-3), '700');

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetDataDir.
 *
 * @since 0.14.0
 */
describe('Bootstrap getDataDir', async () => {
  it('result includes app name', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetDataDir_ResultIncludesAppName_Result = Bootstrap.getDataDir('nova-test-app');
    const includesAppName: Tests_Toolkit_Bootstrap_BootstrapGetDataDir_ResultIncludesAppName_IncludesAppName = result.includes('nova-test-app');

    ok(includesAppName);

    return;
  });

  it('creates directory', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetDataDir_CreatesDirectory_Result = Bootstrap.getDataDir('nova-test-app');
    const directoryExists: Tests_Toolkit_Bootstrap_BootstrapGetDataDir_CreatesDirectory_DirectoryExists = existsSync(result);

    ok(directoryExists);

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetCacheDir.
 *
 * @since 0.14.0
 */
describe('Bootstrap getCacheDir', async () => {
  it('result includes app name', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_ResultIncludesAppName_Result = Bootstrap.getCacheDir('nova-test-app');
    const includesAppName: Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_ResultIncludesAppName_IncludesAppName = result.includes('nova-test-app');

    ok(includesAppName);

    return;
  });

  it('creates directory', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_CreatesDirectory_Result = Bootstrap.getCacheDir('nova-test-app');
    const directoryExists: Tests_Toolkit_Bootstrap_BootstrapGetCacheDir_CreatesDirectory_DirectoryExists = existsSync(result);

    ok(directoryExists);

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetProjectRoot.
 *
 * @since 0.14.0
 */
describe('Bootstrap getProjectRoot', async () => {
  it('returns a string when run from a directory with package.json', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ReturnsAStringWhenRunFromADirectoryWithPackageJson_Result = Bootstrap.getProjectRoot();

    strictEqual(typeof result, 'string');

    return;
  });

  it('result contains package.json', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_Result = Bootstrap.getProjectRoot();
    const packageJsonPath: Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_PackageJsonPath = join(result!, 'package.json');
    const packageJsonExists: Tests_Toolkit_Bootstrap_BootstrapGetProjectRoot_ResultContainsPackageJson_PackageJsonExists = existsSync(packageJsonPath);

    ok(packageJsonExists);

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDir.
 *
 * @since 0.14.0
 */
describe('Bootstrap resolveFileDir', async () => {
  let tempDir: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempDir = undefined;

  beforeEach(() => {
    const tempTmpDir: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempTmpDir = tmpdir();
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_TempDirPath = join(tempTmpDir, 'nova-bootstrap-test-');

    tempDir = mkdtempSync(tempDirPath);

    return;
  });

  afterEach(() => {
    rmSync(tempDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('finds file at absolute path', () => {
    const filePath: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_FindsFileAtAbsolutePath_FilePath = join(tempDir!, 'config.json');

    writeFileSync(filePath, '{}');

    const result: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_FindsFileAtAbsolutePath_Result = Bootstrap.resolveFileDir('nova-test-app', 'config.json', [tempDir!]);

    strictEqual(result, tempDir!);

    return;
  });

  it('returns undefined when not found', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_ReturnsUndefinedWhenNotFound_Result = Bootstrap.resolveFileDir('nova-test-app', 'missing.json', [tempDir!]);

    strictEqual(result, undefined);

    return;
  });

  it('respects search order', () => {
    const filePath: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_RespectsSearchOrder_FilePath = join(tempDir!, 'config.json');

    writeFileSync(filePath, '{}');

    const result: Tests_Toolkit_Bootstrap_BootstrapResolveFileDir_RespectsSearchOrder_Result = Bootstrap.resolveFileDir('nova-test-app', 'config.json', [
      '/nonexistent-path',
      tempDir!,
    ]);

    strictEqual(result, tempDir!);

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ResolveFileDirs.
 *
 * @since 0.14.0
 */
describe('Bootstrap resolveFileDirs', async () => {
  let tempDir: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir = '';
  let tempDir2: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir2 = '';

  beforeEach(() => {
    const tempTmpDir: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempTmpDir = tmpdir();
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDirPath = join(tempTmpDir, 'nova-bootstrap-test-');
    const tempDir2Path: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_TempDir2Path = join(tempTmpDir, 'nova-bootstrap-test2-');

    tempDir = mkdtempSync(tempDirPath);
    tempDir2 = mkdtempSync(tempDir2Path);

    return;
  });

  afterEach(() => {
    rmSync(tempDir!, {
      recursive: true,
      force: true,
    });
    rmSync(tempDir2!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('returns all matching dirs', () => {
    const filePath: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_FilePath = join(tempDir!, 'config.json');
    const filePath2: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_FilePath2 = join(tempDir2!, 'config.json');

    writeFileSync(filePath, '{}');
    writeFileSync(filePath2, '{}');

    const result: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_Result = Bootstrap.resolveFileDirs('nova-test-app', 'config.json', [
      tempDir!,
      tempDir2!,
    ]);
    const includesFirst: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_IncludesFirst = result.includes(tempDir!);
    const includesSecond: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsAllMatchingDirs_IncludesSecond = result.includes(tempDir2!);

    strictEqual(result.length, 2);
    ok(includesFirst);
    ok(includesSecond);

    return;
  });

  it('returns empty array when none found', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapResolveFileDirs_ReturnsEmptyArrayWhenNoneFound_Result = Bootstrap.resolveFileDirs('nova-test-app', 'missing.json', [
      tempDir!,
      tempDir2!,
    ]);

    strictEqual(result.length, 0);

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap LoadEnv.
 *
 * @since 0.14.0
 */
describe('Bootstrap loadEnv', async () => {
  let tempDir: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempDir = undefined;

  beforeEach(() => {
    const tempTmpDir: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempTmpDir = tmpdir();
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_TempDirPath = join(tempTmpDir, 'nova-bootstrap-env-');

    tempDir = mkdtempSync(tempDirPath);

    return;
  });

  afterEach(() => {
    rmSync(tempDir!, {
      recursive: true,
      force: true,
    });

    Reflect.deleteProperty(process.env, 'NOVA_TEST_KEY');
    Reflect.deleteProperty(process.env, 'NOVA_TEST_QUOTED');
    Reflect.deleteProperty(process.env, 'NOVA_TEST_SINGLE');

    return;
  });

  it('loads KEY=value', () => {
    const envFilePath: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsKEYValue_EnvFilePath = join(tempDir!, '.env');

    writeFileSync(envFilePath, 'NOVA_TEST_KEY=hello\n');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'hello');

    return;
  });

  it('loads double-quoted value', () => {
    const envFilePath: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsDoubleQuotedValue_EnvFilePath = join(tempDir!, '.env');

    writeFileSync(envFilePath, 'NOVA_TEST_QUOTED="hello world"\n');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_QUOTED'], 'hello world');

    return;
  });

  it('loads single-quoted value', () => {
    const envFilePath: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_LoadsSingleQuotedValue_EnvFilePath = join(tempDir!, '.env');

    writeFileSync(envFilePath, 'NOVA_TEST_SINGLE=\'hello world\'\n');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_SINGLE'], 'hello world');

    return;
  });

  it('does not override existing vars', () => {
    const originalValue: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotOverrideExistingVars_OriginalValue = 'original';

    Reflect.set(process.env, 'NOVA_TEST_KEY', originalValue);

    const envFilePath: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotOverrideExistingVars_EnvFilePath = join(tempDir!, '.env');

    writeFileSync(envFilePath, 'NOVA_TEST_KEY=overridden\n');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'original');

    return;
  });

  it('ignores comments', () => {
    const envFilePath: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresComments_EnvFilePath = join(tempDir!, '.env');
    const envContent: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresComments_EnvContent = [
      '# This is a comment',
      'NOVA_TEST_KEY=hello',
    ].join('\n');

    writeFileSync(envFilePath, envContent);

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'hello');

    return;
  });

  it('ignores empty lines', () => {
    const envFilePath: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresEmptyLines_EnvFilePath = join(tempDir!, '.env');
    const envContent: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_IgnoresEmptyLines_EnvContent = [
      '',
      '',
      'NOVA_TEST_KEY=hello',
      '',
    ].join('\n');

    writeFileSync(envFilePath, envContent);

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'hello');

    return;
  });

  it('does not throw when no .env exists', () => {
    const envDirectory: Tests_Toolkit_Bootstrap_BootstrapLoadEnv_DoesNotThrowWhenNoEnvExists_EnvDirectory = tempDir!;

    doesNotThrow(() => {
      Bootstrap.loadEnv(envDirectory);

      return;
    });

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Profile Env.
 *
 * @since 0.42.0
 */
describe('Bootstrap profile env', async () => {
  let tempDir: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_TempDir = undefined;
  let originalNodeEnv: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_OriginalNodeEnv = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_TempDirPath = join(tmpdir(), 'nova-bootstrap-profile-env-');

    tempDir = mkdtempSync(tempDirPath);

    originalNodeEnv = process.env['NODE_ENV'];

    Reflect.deleteProperty(process.env, 'NODE_ENV');

    const configFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ConfigFilePath = join(tempDir, 'nova.config.json');
    const configContent: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ConfigContent = JSON.stringify({
      environment: {
        profiles: {
          enabled: true,
        },
      },
    });

    Reflect.deleteProperty(process.env, 'NOVA_ENV_PROFILE');

    writeFileSync(configFilePath, configContent);

    return;
  });

  afterEach(() => {
    rmSync(tempDir!, {
      recursive: true,
      force: true,
    });

    if (originalNodeEnv === undefined) {
      Reflect.deleteProperty(process.env, 'NODE_ENV');
    } else {
      Reflect.set(process.env, 'NODE_ENV', originalNodeEnv);
    }

    Reflect.deleteProperty(process.env, 'NOVA_ENV_PROFILE');
    Reflect.deleteProperty(process.env, 'NOVA_TEST_KEY');
    Reflect.deleteProperty(process.env, 'NOVA_TEST_OTHER');

    return;
  });

  it('reports profiles enabled from the nearest nova.config.json', () => {
    const nestedDirectory: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ReportsProfilesEnabledFromTheNearestNovaConfigJson_NestedDirectory = join(tempDir!, 'apps', 'site');

    mkdirSync(nestedDirectory, { recursive: true });

    strictEqual(Bootstrap.isEnvProfilesEnabled(nestedDirectory), true);

    return;
  });

  it('loads the development profile file by default', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsTheDevelopmentProfileFileByDefault_ProfileFilePath = join(tempDir!, '.env.development');

    writeFileSync(profileFilePath, 'NOVA_TEST_KEY="development"\n');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'development');

    return;
  });

  it('loads the profile file named by the node env', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsTheProfileFileNamedByTheNodeEnv_ProfileFilePath = join(tempDir!, '.env.production');

    writeFileSync(profileFilePath, 'NOVA_TEST_KEY="production"\n');

    Reflect.set(process.env, 'NODE_ENV', 'production');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'production');

    return;
  });

  it('prefers an explicit profile over the node env', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_PrefersAnExplicitProfileOverTheNodeEnv_ProfileFilePath = join(tempDir!, '.env.staging');

    writeFileSync(profileFilePath, 'NOVA_TEST_KEY="staging"\n');

    Reflect.set(process.env, 'NODE_ENV', 'production');

    Bootstrap.loadEnv(tempDir!, 'staging');

    strictEqual(process.env['NOVA_TEST_KEY'], 'staging');

    return;
  });

  it('selects the profile named by NOVA_ENV_PROFILE over the node env', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SelectsTheProfileNamedByNOVAENVPROFILEOverTheNodeEnv_ProfileFilePath = join(tempDir!, '.env.staging');

    writeFileSync(profileFilePath, 'NOVA_TEST_KEY="fake-staging"\n');

    Reflect.set(process.env, 'NODE_ENV', 'production');

    Reflect.set(process.env, 'NOVA_ENV_PROFILE', 'staging');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging');

    return;
  });

  it('does not fall back to another profile when the selected profile file is missing', () => {
    const productionFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_DoesNotFallBackToAnotherProfileWhenTheSelectedProfileFileIsMissing_ProductionFilePath = join(tempDir!, '.env.production');

    writeFileSync(productionFilePath, 'NOVA_TEST_KEY="fake-production"\n');

    Bootstrap.loadEnv(tempDir!, 'staging');

    strictEqual(process.env['NOVA_TEST_KEY'], undefined);

    return;
  });

  it('loads a distinct value for each profile', () => {
    const developmentFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_DevelopmentFilePath = join(tempDir!, '.env.development');
    const stagingFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_StagingFilePath = join(tempDir!, '.env.staging');
    const productionFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsADistinctValueForEachProfile_ProductionFilePath = join(tempDir!, '.env.production');

    writeFileSync(developmentFilePath, 'NOVA_TEST_KEY="fake-development"\n');

    writeFileSync(stagingFilePath, 'NOVA_TEST_KEY="fake-staging"\n');

    writeFileSync(productionFilePath, 'NOVA_TEST_KEY="fake-production"\n');

    Bootstrap.loadEnv(tempDir!, 'development');

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-development');

    Bootstrap.loadEnv(tempDir!, 'staging');

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging', 'a later staging load replaces the development value');

    Bootstrap.loadEnv(tempDir!, 'production');

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-production', 'a later production load replaces the staging value');

    return;
  });

  it('loads a profile file with windows line endings and emoji values', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsAProfileFileWithWindowsLineEndingsAndEmojiValues_ProfileFilePath = join(tempDir!, '.env.staging');

    writeFileSync(profileFilePath, [
      'NOVA_TEST_KEY="🚀 fake \\"quoted\\" rocket 🌕"',
      'NOVA_TEST_OTHER=\'fake-single\'',
      '',
    ].join(String.fromCharCode(13, 10)));

    Bootstrap.loadEnv(tempDir!, 'staging');

    strictEqual(process.env['NOVA_TEST_KEY'], '🚀 fake "quoted" rocket 🌕', 'an emoji value survives the double-quoted parser');

    strictEqual(process.env['NOVA_TEST_OTHER'], 'fake-single', 'a CRLF line ending never leaks into the value');

    return;
  });

  it('replaces an inherited value with the selected profile value', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_ReplacesAnInheritedValueWithTheSelectedProfileValue_ProfileFilePath = join(tempDir!, '.env.staging');

    writeFileSync(profileFilePath, 'NOVA_TEST_KEY="fake-staging"\n');

    Reflect.set(process.env, 'NOVA_TEST_KEY', 'fake-inherited-production');

    Bootstrap.loadEnv(tempDir!, 'staging');

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging');

    return;
  });

  it('keeps inherited runner control values when the profile file declares them', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ProfileFilePath = join(tempDir!, '.env.staging');
    const productionFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ProductionFilePath = join(tempDir!, '.env.production');
    const controlKeys: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_ControlKeys = [
      'NOVA_ENV_PROFILE',
      'DEPLOY_ENVIRONMENT',
      'CLOUDFLARE_ENV',
    ];
    const originalControls: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_OriginalControls = {};

    for (const controlKey of controlKeys) {
      Reflect.set(originalControls, controlKey, process.env[controlKey]);

      Reflect.set(process.env, controlKey, 'staging');
    }

    writeFileSync(profileFilePath, [
      'NOVA_ENV_PROFILE="production"',
      'DEPLOY_ENVIRONMENT="production"',
      'CLOUDFLARE_ENV="production"',
      'NOVA_TEST_KEY="fake-staging"',
      '',
    ].join(String.fromCharCode(10)));

    writeFileSync(productionFilePath, 'NOVA_TEST_KEY="fake-production"\n');

    try {
      Bootstrap.loadEnv(tempDir!);

      for (const controlKey of controlKeys) {
        strictEqual(process.env[controlKey], 'staging', `the profile file cannot replace the inherited ${controlKey}`);
      }

      strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging');

      Bootstrap.loadEnv(tempDir!);

      strictEqual(process.env['NOVA_ENV_PROFILE'], 'staging', 'a second load keeps the staging profile');

      strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging', 'a second load still reads .env.staging');
    } finally {
      for (const controlKey of controlKeys) {
        const originalControl: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedRunnerControlValuesWhenTheProfileFileDeclaresThem_OriginalControl = Reflect.get(originalControls, controlKey);

        if (originalControl === undefined) {
          Reflect.deleteProperty(process.env, controlKey);
        } else {
          Reflect.set(process.env, controlKey, originalControl);
        }
      }
    }

    return;
  });

  it('skips unset runner control keys when the profile file declares them', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ProfileFilePath = join(tempDir!, '.env.staging');
    const productionFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ProductionFilePath = join(tempDir!, '.env.production');
    const controlKeys: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_ControlKeys = [
      'NOVA_ENV_PROFILE',
      'DEPLOY_ENVIRONMENT',
      'CLOUDFLARE_ENV',
    ];
    const originalControls: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_OriginalControls = {};

    for (const controlKey of controlKeys) {
      Reflect.set(originalControls, controlKey, process.env[controlKey]);

      Reflect.deleteProperty(process.env, controlKey);
    }

    writeFileSync(profileFilePath, [
      'NOVA_ENV_PROFILE="production"',
      'DEPLOY_ENVIRONMENT="production"',
      'CLOUDFLARE_ENV="production"',
      'NOVA_TEST_KEY="fake-staging"',
      '',
    ].join(String.fromCharCode(10)));

    writeFileSync(productionFilePath, 'NOVA_TEST_KEY="fake-production"\n');

    try {
      Bootstrap.loadEnv(tempDir!, 'staging');

      for (const controlKey of controlKeys) {
        strictEqual(process.env[controlKey], undefined, `the profile file cannot populate unset ${controlKey}`);
      }

      strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging');

      Bootstrap.loadEnv(tempDir!);

      strictEqual(process.env['NOVA_ENV_PROFILE'], undefined, 'a follow-up load does not inherit a fake NOVA_ENV_PROFILE');

      strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging', 'a follow-up load does not switch to .env.production');
    } finally {
      for (const controlKey of controlKeys) {
        const originalControl: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_SkipsUnsetRunnerControlKeysWhenTheProfileFileDeclaresThem_OriginalControl = Reflect.get(originalControls, controlKey);

        if (originalControl === undefined) {
          Reflect.deleteProperty(process.env, controlKey);
        } else {
          Reflect.set(process.env, controlKey, originalControl);
        }
      }
    }

    return;
  });

  it('keeps inherited values for keys the profile file does not declare', () => {
    const profileFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsInheritedValuesForKeysTheProfileFileDoesNotDeclare_ProfileFilePath = join(tempDir!, '.env.staging');

    writeFileSync(profileFilePath, 'NOVA_TEST_KEY="fake-staging"\n');

    Reflect.set(process.env, 'NOVA_TEST_OTHER', 'fake-inherited');

    Bootstrap.loadEnv(tempDir!, 'staging');

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-staging');

    strictEqual(process.env['NOVA_TEST_OTHER'], 'fake-inherited');

    return;
  });

  it('keeps an inherited value without reading .env when the profile file is missing', () => {
    const inheritedValue: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWithoutReadingEnvWhenTheProfileFileIsMissing_InheritedValue = 'fake-inherited';

    Reflect.set(process.env, 'NOVA_TEST_KEY', inheritedValue);

    Bootstrap.loadEnv(tempDir!, 'production');

    strictEqual(process.env['NOVA_TEST_KEY'], inheritedValue);

    return;
  });

  it('keeps an inherited value when profiles are disabled', () => {
    const configFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWhenProfilesAreDisabled_ConfigFilePath = join(tempDir!, 'nova.config.json');
    const plainFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_KeepsAnInheritedValueWhenProfilesAreDisabled_PlainFilePath = join(tempDir!, '.env');

    writeFileSync(configFilePath, '{}');

    writeFileSync(plainFilePath, 'NOVA_TEST_KEY="fake-plain"\n');

    Reflect.set(process.env, 'NOVA_TEST_KEY', 'fake-inherited');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-inherited');

    return;
  });

  it('loads .env when profiles are disabled', () => {
    const configFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsEnvWhenProfilesAreDisabled_ConfigFilePath = join(tempDir!, 'nova.config.json');
    const plainFilePath: Tests_Toolkit_Bootstrap_BootstrapProfileEnv_LoadsEnvWhenProfilesAreDisabled_PlainFilePath = join(tempDir!, '.env');

    writeFileSync(configFilePath, '{}');

    writeFileSync(plainFilePath, 'NOVA_TEST_KEY="fake-plain"\n');

    Bootstrap.loadEnv(tempDir!);

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-plain');

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap Env Mismatch.
 *
 * @since 0.59.0
 */
describe('Bootstrap env mismatch', async () => {
  let tempDir: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_TempDir = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_TempDirPath = join(tmpdir(), 'nova-bootstrap-env-mismatch-');

    tempDir = mkdtempSync(tempDirPath);

    return;
  });

  afterEach(() => {
    rmSync(tempDir!, {
      recursive: true,
      force: true,
    });

    Reflect.deleteProperty(process.env, 'NOVA_TEST_KEY');

    return;
  });

  it('rejects a plain env file when profiles are enabled without printing its values', () => {
    const configFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_ConfigFilePath = join(tempDir!, 'nova.config.json');
    const plainFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_PlainFilePath = join(tempDir!, '.env');
    const developmentFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_DevelopmentFilePath = join(tempDir!, '.env.development');
    let errorMessage: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileWhenProfilesAreEnabledWithoutPrintingItsValues_ErrorMessage = '';

    writeFileSync(configFilePath, JSON.stringify({
      environment: {
        profiles: {
          enabled: true,
        },
      },
    }));

    writeFileSync(plainFilePath, 'NOVA_TEST_KEY="fake-plain-secret"\n');

    writeFileSync(developmentFilePath, 'NOVA_TEST_KEY="fake-development"\n');

    deepStrictEqual(Bootstrap.findEnvMismatches(tempDir!), [plainFilePath]);

    try {
      Bootstrap.loadEnv(tempDir!);
    } catch (error) {
      errorMessage = (error instanceof Error) ? error.message : String(error);
    }

    ok(errorMessage.includes(plainFilePath), 'the error names the file to delete');

    ok(errorMessage.includes('nova generate must-haves dotenv'), 'the error names the cleanup command');

    strictEqual(errorMessage.includes('fake-plain-secret'), false, 'the error never prints a value');

    strictEqual(process.env['NOVA_TEST_KEY'], undefined, 'nothing loads when the files mismatch');

    return;
  });

  it('rejects profile env files when profiles are disabled', () => {
    const configFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_ConfigFilePath = join(tempDir!, 'nova.config.json');
    const stagingFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_StagingFilePath = join(tempDir!, '.env.staging');
    const productionFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_ProductionFilePath = join(tempDir!, '.env.production');
    const plainFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsProfileEnvFilesWhenProfilesAreDisabled_PlainFilePath = join(tempDir!, '.env');

    writeFileSync(configFilePath, '{}');

    writeFileSync(stagingFilePath, 'NOVA_TEST_KEY="fake-staging"\n');

    writeFileSync(productionFilePath, 'NOVA_TEST_KEY="fake-production"\n');

    writeFileSync(plainFilePath, 'NOVA_TEST_KEY="fake-plain"\n');

    deepStrictEqual(Bootstrap.findEnvMismatches(tempDir!), [
      stagingFilePath,
      productionFilePath,
    ]);

    throws(() => {
      Bootstrap.loadEnv(tempDir!);

      return;
    }, Error);

    strictEqual(process.env['NOVA_TEST_KEY'], undefined);

    return;
  });

  it('allows a project with no dotenv files in either mode', () => {
    const configFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_AllowsAProjectWithNoDotenvFilesInEitherMode_ConfigFilePath = join(tempDir!, 'nova.config.json');

    writeFileSync(configFilePath, JSON.stringify({
      environment: {
        profiles: {
          enabled: true,
        },
      },
    }));

    deepStrictEqual(Bootstrap.findEnvMismatches(tempDir!), []);

    doesNotThrow(() => {
      Bootstrap.loadEnv(tempDir!);

      return;
    });

    writeFileSync(configFilePath, '{}');

    deepStrictEqual(Bootstrap.findEnvMismatches(tempDir!), []);

    doesNotThrow(() => {
      Bootstrap.loadEnv(tempDir!);

      return;
    });

    return;
  });

  it('rejects a plain env file beside the config when loading a nested workspace', () => {
    const configFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_ConfigFilePath = join(tempDir!, 'nova.config.json');
    const plainFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_PlainFilePath = join(tempDir!, '.env');
    const nestedDirectory: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_NestedDirectory = join(tempDir!, 'apps', 'site');
    const nestedProfileFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_RejectsAPlainEnvFileBesideTheConfigWhenLoadingANestedWorkspace_NestedProfileFilePath = join(nestedDirectory, '.env.development');

    writeFileSync(configFilePath, JSON.stringify({
      environment: {
        profiles: {
          enabled: true,
        },
      },
    }));

    writeFileSync(plainFilePath, 'NOVA_TEST_KEY="fake-plain"\n');

    mkdirSync(nestedDirectory, { recursive: true });

    writeFileSync(nestedProfileFilePath, 'NOVA_TEST_KEY="fake-development"\n');

    deepStrictEqual(Bootstrap.findEnvMismatches(nestedDirectory), [plainFilePath]);

    throws(() => {
      Bootstrap.loadEnv(nestedDirectory);

      return;
    }, Error);

    return;
  });

  it('uses the nearest nova config as the boundary', () => {
    const parentConfigFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_ParentConfigFilePath = join(tempDir!, 'nova.config.json');
    const parentPlainFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_ParentPlainFilePath = join(tempDir!, '.env');
    const nestedDirectory: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedDirectory = join(tempDir!, 'packages', 'tool');
    const nestedConfigFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedConfigFilePath = join(nestedDirectory, 'nova.config.json');
    const nestedPlainFilePath: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedPlainFilePath = join(nestedDirectory, '.env');

    writeFileSync(parentConfigFilePath, JSON.stringify({
      environment: {
        profiles: {
          enabled: true,
        },
      },
    }));

    writeFileSync(parentPlainFilePath, 'NOVA_TEST_KEY="fake-parent"\n');

    mkdirSync(nestedDirectory, { recursive: true });

    writeFileSync(nestedConfigFilePath, '{}');

    writeFileSync(nestedPlainFilePath, 'NOVA_TEST_KEY="fake-nested"\n');

    const nestedEnvConfig: Tests_Toolkit_Bootstrap_BootstrapEnvMismatch_UsesTheNearestNovaConfigAsTheBoundary_NestedEnvConfig = Bootstrap.resolveEnvConfig(nestedDirectory);

    deepStrictEqual(nestedEnvConfig, {
      configDirectory: nestedDirectory,
      profilesEnabled: false,
    });

    deepStrictEqual(Bootstrap.findEnvMismatches(nestedDirectory, nestedEnvConfig), []);

    Bootstrap.loadEnv(nestedDirectory, undefined, nestedEnvConfig);

    strictEqual(process.env['NOVA_TEST_KEY'], 'fake-nested');

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap IsValidConfigSubdirName.
 *
 * @since 0.63.0
 */
describe('Bootstrap isValidConfigSubdirName', async () => {
  it('accepts valid config subdirectory names', () => {
    const validNames: Tests_Toolkit_Bootstrap_BootstrapIsValidConfigSubdirName_AcceptsValidConfigSubdirectoryNames_ValidNames = [
      'a',
      '0',
      'work',
      'my-profile_1',
      'a0-_b',
      'a'.repeat(64),
    ];

    for (const validName of validNames) {
      strictEqual(Bootstrap.isValidConfigSubdirName(validName), true, `expected "${validName}" to be valid`);
    }

    return;
  });

  it('rejects invalid config subdirectory names', () => {
    const invalidNames: Tests_Toolkit_Bootstrap_BootstrapIsValidConfigSubdirName_RejectsInvalidConfigSubdirectoryNames_InvalidNames = [
      '',
      '.',
      '..',
      '.hidden',
      '-work',
      '_work',
      'Work',
      'WORK',
      'a/b',
      'a\\b',
      'my profile',
      ' work',
      'work ',
      'a.b',
      'a@b',
      'a'.repeat(65),
      'con',
      'prn',
      'aux',
      'nul',
      'com1',
      'com9',
      'lpt1',
      'lpt9',
    ];

    for (const invalidName of invalidNames) {
      strictEqual(Bootstrap.isValidConfigSubdirName(invalidName), false, `expected "${invalidName}" to be invalid`);
    }

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdir.
 *
 * @since 0.63.0
 */
describe('Bootstrap getConfigSubdir', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_OriginalXdgConfigHome = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_TempDirPath = join(tmpdir(), 'nova-bootstrap-config-subdir-');

    sandboxDir = mkdtempSync(tempDirPath);
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', sandboxDir);

    return;
  });

  afterEach(() => {
    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('creates and returns the absolute subdirectory path', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesAndReturnsTheAbsoluteSubdirectoryPath_Result = Bootstrap.getConfigSubdir('nova-test-app', 'work');
    const expectedPath: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesAndReturnsTheAbsoluteSubdirectoryPath_ExpectedPath = join(sandboxDir!, 'nova-test-app', 'work');

    ok(isAbsolute(result));
    strictEqual(result, expectedPath);
    strictEqual(existsSync(result), true);

    return;
  });

  it('creates the subdirectory and its app folder readable only by the current user', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_CreatesTheSubdirectoryAndItsAppFolderReadableOnlyByTheCurrentUser_Result = Bootstrap.getConfigSubdir('nova-test-app', 'work');

    strictEqual(statSync(result).mode.toString(8).slice(-3), '700');
    strictEqual(statSync(dirname(result)).mode.toString(8).slice(-3), '700');

    return;
  });

  it('throws on invalid subdirectory names without creating directories', () => {
    const invalidNames: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsOnInvalidSubdirectoryNamesWithoutCreatingDirectories_InvalidNames = [
      '',
      '..',
      '../escape',
      '.hidden',
      'BadName',
      'a/b',
      'con',
      'prn',
      'aux',
      'nul',
      'com1',
      'lpt9',
    ];
    const appConfigDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsOnInvalidSubdirectoryNamesWithoutCreatingDirectories_AppConfigDir = join(sandboxDir!, 'nova-test-app');

    for (const invalidName of invalidNames) {
      throws(() => {
        Bootstrap.getConfigSubdir('nova-test-app', invalidName);

        return;
      }, (error) => error instanceof Error && error.message.includes('Invalid configuration subdirectory name'));
    }

    strictEqual(existsSync(appConfigDir), false);

    return;
  });

  it('throws when subdirectory path exists as a symlink or regular file', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const outsideDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_OutsideDir = join(sandboxDir!, 'outside');
    const insideDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdir_ThrowsWhenSubdirectoryPathExistsAsASymlinkOrRegularFile_InsideDir = join(configDir, 'inside');

    mkdirSync(outsideDir);
    mkdirSync(insideDir);
    symlinkSync(outsideDir, join(configDir, 'link-outside'));
    symlinkSync(insideDir, join(configDir, 'link-inside'));
    writeFileSync(join(configDir, 'plain-file'), 'content');

    throws(() => {
      Bootstrap.getConfigSubdir('nova-test-app', 'link-outside');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    throws(() => {
      Bootstrap.getConfigSubdir('nova-test-app', 'link-inside');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    throws(() => {
      Bootstrap.getConfigSubdir('nova-test-app', 'plain-file');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ListConfigSubdirs.
 *
 * @since 0.63.0
 */
describe('Bootstrap listConfigSubdirs', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_OriginalXdgConfigHome = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_TempDirPath = join(tmpdir(), 'nova-bootstrap-list-subdirs-');

    sandboxDir = mkdtempSync(tempDirPath);
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', sandboxDir);

    return;
  });

  afterEach(() => {
    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('returns empty array without creating config dir when missing', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWithoutCreatingConfigDirWhenMissing_Result = Bootstrap.listConfigSubdirs('nova-test-app');
    const missingConfigDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWithoutCreatingConfigDirWhenMissing_MissingConfigDir = join(sandboxDir!, 'nova-test-app');

    deepStrictEqual(result, []);
    strictEqual(existsSync(missingConfigDir), false);

    return;
  });

  it('returns empty array when config dir is a regular file', () => {
    const configDirPath: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWhenConfigDirIsARegularFile_ConfigDirPath = join(sandboxDir!, 'nova-test-app');

    writeFileSync(configDirPath, 'not a directory');

    const result: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ReturnsEmptyArrayWhenConfigDirIsARegularFile_Result = Bootstrap.listConfigSubdirs('nova-test-app');

    deepStrictEqual(result, []);

    return;
  });

  it('lists valid direct subdirectories in deterministic sorted order', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const alphaDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_AlphaDir = join(configDir, 'alpha');

    mkdirSync(join(configDir, 'zebra'));
    mkdirSync(alphaDir);
    mkdirSync(join(configDir, 'beta-1'));
    mkdirSync(join(configDir, '01_init'));
    mkdirSync(join(configDir, '.hidden'));
    mkdirSync(join(configDir, 'UpperCase'));
    mkdirSync(join(configDir, '-invalid'));
    mkdirSync(join(alphaDir, 'nested'));
    writeFileSync(join(configDir, 'plain-file'), 'content');
    symlinkSync(alphaDir, join(configDir, 'linked'));

    const result: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_ListsValidDirectSubdirectoriesInDeterministicSortedOrder_Result = Bootstrap.listConfigSubdirs('nova-test-app');

    deepStrictEqual(result, [
      join(configDir, '01_init'),
      alphaDir,
      join(configDir, 'beta-1'),
      join(configDir, 'zebra'),
    ]);

    return;
  });

  it('filters subdirectories by filename when provided', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const alphaDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_AlphaDir = join(configDir, 'alpha');
    const betaDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_BetaDir = join(configDir, 'beta');
    const gammaDir: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_GammaDir = join(configDir, 'gamma');

    mkdirSync(alphaDir);
    mkdirSync(betaDir);
    mkdirSync(gammaDir);
    writeFileSync(join(alphaDir, '.env'), 'KEY=alpha\n');
    writeFileSync(join(gammaDir, '.env'), 'KEY=gamma\n');

    const result: Tests_Toolkit_Bootstrap_BootstrapListConfigSubdirs_FiltersSubdirectoriesByFilenameWhenProvided_Result = Bootstrap.listConfigSubdirs('nova-test-app', '.env');

    deepStrictEqual(result, [
      alphaDir,
      gammaDir,
    ]);

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap ConfigSubdirs Discovery.
 *
 * @since 0.63.0
 */
describe('Bootstrap configSubdirs discovery', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_OriginalXdgConfigHome = undefined;
  let originalCwd: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_OriginalCwd = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_TempDirPath = join(tmpdir(), 'nova-bootstrap-discovery-');

    sandboxDir = realpathSync(mkdtempSync(tempDirPath));
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];
    originalCwd = process.cwd();

    Reflect.set(process.env, 'XDG_CONFIG_HOME', join(sandboxDir, 'xdg'));

    return;
  });

  afterEach(() => {
    if (originalCwd !== undefined) {
      process.chdir(originalCwd);
    }

    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    Reflect.deleteProperty(process.env, 'NOVA_TEST_SHARED');
    Reflect.deleteProperty(process.env, 'NOVA_TEST_OVERRIDE');
    Reflect.deleteProperty(process.env, 'NOVA_TEST_WORK');

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('discovers cwd, project-root, config-dir, and sorted config-subdirs deduplicated', () => {
    const projectDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_ProjectDir = join(sandboxDir!, 'project');
    const nestedDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_NestedDir = join(projectDir, 'packages', 'app');
    const configDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const alphaDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_AlphaDir = Bootstrap.getConfigSubdir('nova-test-app', 'alpha');
    const betaDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_BetaDir = Bootstrap.getConfigSubdir('nova-test-app', 'beta');

    mkdirSync(nestedDir, { recursive: true });
    writeFileSync(join(projectDir, 'package.json'), JSON.stringify({ workspaces: ['packages/*'] }));
    writeFileSync(join(projectDir, 'config.json'), '{}');
    writeFileSync(join(nestedDir, 'config.json'), '{}');
    writeFileSync(join(configDir, 'config.json'), '{}');
    writeFileSync(join(alphaDir, 'config.json'), '{}');
    writeFileSync(join(betaDir, 'config.json'), '{}');

    process.chdir(nestedDir);

    const firstSubdirMatch: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_FirstSubdirMatch = Bootstrap.resolveFileDir('nova-test-app', 'config.json', ['config-subdirs']);
    const allMatches: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_DiscoversCwdProjectRootConfigDirAndSortedConfigSubdirsDeduplicated_AllMatches = Bootstrap.resolveFileDirs('nova-test-app', 'config.json', [
      'cwd',
      'project-root',
      'config-dir',
      alphaDir,
      'config-subdirs',
    ]);

    strictEqual(firstSubdirMatch, alphaDir);
    deepStrictEqual(allMatches, [
      nestedDir,
      projectDir,
      configDir,
      alphaDir,
      betaDir,
    ]);

    return;
  });

  it('preserves backward compatibility without config-subdirs keyword', () => {
    const alphaDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_AlphaDir = Bootstrap.getConfigSubdir('nova-test-app', 'alpha');

    writeFileSync(join(alphaDir, 'config.json'), '{}');

    const singleResult: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_SingleResult = Bootstrap.resolveFileDir('nova-test-app', 'config.json', ['config-dir']);
    const allResults: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_PreservesBackwardCompatibilityWithoutConfigSubdirsKeyword_AllResults = Bootstrap.resolveFileDirs('nova-test-app', 'config.json', ['config-dir']);

    strictEqual(singleResult, undefined);
    deepStrictEqual(allResults, []);

    return;
  });

  it('stays read-only when config dir is missing and config-subdirs is searched', () => {
    const singleResult: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_SingleResult = Bootstrap.resolveFileDir('nova-test-app', 'config.json', ['config-subdirs']);
    const allResults: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_AllResults = Bootstrap.resolveFileDirs('nova-test-app', 'config.json', ['config-subdirs']);
    const missingConfigDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_StaysReadOnlyWhenConfigDirIsMissingAndConfigSubdirsIsSearched_MissingConfigDir = join(sandboxDir!, 'xdg', 'nova-test-app');

    strictEqual(singleResult, undefined);
    deepStrictEqual(allResults, []);
    strictEqual(existsSync(missingConfigDir), false);

    return;
  });

  it('supports per-folder env override with shared root fallback', () => {
    const rootConfigDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SupportsPerFolderEnvOverrideWithSharedRootFallback_RootConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const workConfigDir: Tests_Toolkit_Bootstrap_BootstrapConfigSubdirsDiscovery_SupportsPerFolderEnvOverrideWithSharedRootFallback_WorkConfigDir = Bootstrap.getConfigSubdir('nova-test-app', 'work');

    writeFileSync(join(rootConfigDir, '.env'), [
      'NOVA_TEST_SHARED=from-root',
      'NOVA_TEST_OVERRIDE=from-root',
      '',
    ].join('\n'));
    writeFileSync(join(workConfigDir, '.env'), [
      'NOVA_TEST_OVERRIDE=from-work',
      'NOVA_TEST_WORK=only-work',
      '',
    ].join('\n'));

    Bootstrap.loadEnv(workConfigDir);
    Bootstrap.loadEnv(rootConfigDir);

    strictEqual(process.env['NOVA_TEST_OVERRIDE'], 'from-work');
    strictEqual(process.env['NOVA_TEST_WORK'], 'only-work');
    strictEqual(process.env['NOVA_TEST_SHARED'], 'from-root');

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap GetConfigSubdirPath.
 *
 * @since 0.64.0
 */
describe('Bootstrap getConfigSubdirPath', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_OriginalXdgConfigHome = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_TempDirPath = join(tmpdir(), 'nova-bootstrap-subdir-path-');

    sandboxDir = mkdtempSync(tempDirPath);
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', sandboxDir);

    return;
  });

  afterEach(() => {
    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('returns the absolute subdirectory path without creating directories', () => {
    const result: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_Result = Bootstrap.getConfigSubdirPath('nova-test-app', 'work');
    const expectedPath: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_ExpectedPath = join(sandboxDir!, 'nova-test-app', 'work');
    const appConfigDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsTheAbsoluteSubdirectoryPathWithoutCreatingDirectories_AppConfigDir = join(sandboxDir!, 'nova-test-app');

    ok(isAbsolute(result));
    strictEqual(result, expectedPath);
    strictEqual(existsSync(appConfigDir), false);
    strictEqual(existsSync(result), false);

    return;
  });

  it('returns the path when the subdirectory already exists as a real directory', () => {
    const existingDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsThePathWhenTheSubdirectoryAlreadyExistsAsARealDirectory_ExistingDir = Bootstrap.getConfigSubdir('nova-test-app', 'work');
    const result: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ReturnsThePathWhenTheSubdirectoryAlreadyExistsAsARealDirectory_Result = Bootstrap.getConfigSubdirPath('nova-test-app', 'work');

    strictEqual(result, existingDir);

    return;
  });

  it('throws on invalid subdirectory names including traversal and Windows reserved names', () => {
    const invalidNames: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_InvalidNames = [
      '',
      '..',
      '../escape',
      '.hidden',
      'BadName',
      'a/b',
      'a\\b',
      'con',
      'prn',
      'aux',
      'nul',
      'com1',
      'lpt9',
    ];
    const appConfigDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_AppConfigDir = join(sandboxDir!, 'nova-test-app');

    for (const invalidName of invalidNames) {
      throws(() => {
        Bootstrap.getConfigSubdirPath('nova-test-app', invalidName);

        return;
      }, (error) => error instanceof Error && error.message.includes('Invalid configuration subdirectory name'));
    }

    strictEqual(existsSync(appConfigDir), false);

    return;
  });

  it('throws when the target exists as a symlink or regular file', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const outsideDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_OutsideDir = join(sandboxDir!, 'outside');
    const insideDir: Tests_Toolkit_Bootstrap_BootstrapGetConfigSubdirPath_ThrowsWhenTheTargetExistsAsASymlinkOrRegularFile_InsideDir = join(configDir, 'inside');

    mkdirSync(outsideDir);
    mkdirSync(insideDir);
    symlinkSync(outsideDir, join(configDir, 'link-outside'));
    symlinkSync(insideDir, join(configDir, 'link-inside'));
    writeFileSync(join(configDir, 'plain-file'), 'content');

    throws(() => {
      Bootstrap.getConfigSubdirPath('nova-test-app', 'link-outside');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    throws(() => {
      Bootstrap.getConfigSubdirPath('nova-test-app', 'link-inside');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    throws(() => {
      Bootstrap.getConfigSubdirPath('nova-test-app', 'plain-file');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap MigrateRootConfigToSubdir.
 *
 * @since 0.64.0
 */
describe('Bootstrap migrateRootConfigToSubdir', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_OriginalXdgConfigHome = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_TempDirPath = join(tmpdir(), 'nova-bootstrap-migrate-');

    sandboxDir = mkdtempSync(tempDirPath);
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', sandboxDir);

    return;
  });

  afterEach(() => {
    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('moves existing legacy root files and directories into target subdir', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const wranglerDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_WranglerDir = join(configDir, '.wrangler');

    mkdirSync(wranglerDir, { recursive: true });
    writeFileSync(join(configDir, 'config.json'), '{"name":"legacy"}');
    writeFileSync(join(configDir, '.env'), 'API_KEY=secret\n');
    writeFileSync(join(configDir, 'wrangler.toml'), 'name = "app"\n');
    writeFileSync(join(wranglerDir, 'state.json'), '{"ok":true}');

    const result: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_Result = Bootstrap.migrateRootConfigToSubdir('nova-test-app', 'default', [
      'config.json',
      '.env',
      'wrangler.toml',
      '.wrangler',
      'absent.txt',
      '.env',
    ]);
    const targetDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_MovesExistingLegacyRootFilesAndDirectoriesIntoTargetSubdir_TargetDir = join(configDir, 'default');

    deepStrictEqual(result, {
      targetPath: targetDir,
      moved: [
        'config.json',
        '.env',
        'wrangler.toml',
        '.wrangler',
      ],
      skipped: [],
      missing: ['absent.txt'],
    });
    strictEqual(existsSync(join(configDir, 'config.json')), false);
    strictEqual(existsSync(join(configDir, '.env')), false);
    strictEqual(existsSync(join(configDir, 'wrangler.toml')), false);
    strictEqual(existsSync(join(configDir, '.wrangler')), false);
    strictEqual(readFileSync(join(targetDir, 'config.json'), 'utf-8'), '{"name":"legacy"}');
    strictEqual(readFileSync(join(targetDir, '.env'), 'utf-8'), 'API_KEY=secret\n');
    strictEqual(readFileSync(join(targetDir, 'wrangler.toml'), 'utf-8'), 'name = "app"\n');
    strictEqual(readFileSync(join(targetDir, '.wrangler', 'state.json'), 'utf-8'), '{"ok":true}');

    return;
  });

  it('does not create target subdir when no legacy root entries exist', () => {
    const appConfigDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_AppConfigDir = join(sandboxDir!, 'nova-test-app');
    const expectedTarget: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_ExpectedTarget = join(appConfigDir, 'default');
    const missingRootResult: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_MissingRootResult = Bootstrap.migrateRootConfigToSubdir('nova-test-app', 'default', [
      'config.json',
      '.env',
    ]);

    deepStrictEqual(missingRootResult, {
      targetPath: expectedTarget,
      moved: [],
      skipped: [],
      missing: [
        'config.json',
        '.env',
      ],
    });
    strictEqual(existsSync(appConfigDir), false);
    strictEqual(existsSync(expectedTarget), false);

    Bootstrap.getConfigDir('nova-test-app');

    const emptyRootResult: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_DoesNotCreateTargetSubdirWhenNoLegacyRootEntriesExist_EmptyRootResult = Bootstrap.migrateRootConfigToSubdir('nova-test-app', 'default', [
      'config.json',
      '.env',
    ]);

    deepStrictEqual(emptyRootResult, {
      targetPath: expectedTarget,
      moved: [],
      skipped: [],
      missing: [
        'config.json',
        '.env',
      ],
    });
    strictEqual(existsSync(expectedTarget), false);

    return;
  });

  it('never clobbers existing destination entries and reports them as skipped', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const targetDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_TargetDir = Bootstrap.getConfigSubdir('nova-test-app', 'default');

    writeFileSync(join(configDir, 'config.json'), '{"source":"root"}');
    writeFileSync(join(configDir, '.env'), 'ROOT_ENV=1\n');
    writeFileSync(join(targetDir, 'config.json'), '{"source":"existing-dest"}');

    const result: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_NeverClobbersExistingDestinationEntriesAndReportsThemAsSkipped_Result = Bootstrap.migrateRootConfigToSubdir('nova-test-app', 'default', [
      'config.json',
      '.env',
      'missing.json',
    ]);

    deepStrictEqual(result, {
      targetPath: targetDir,
      moved: ['.env'],
      skipped: ['config.json'],
      missing: ['missing.json'],
    });
    strictEqual(readFileSync(join(targetDir, 'config.json'), 'utf-8'), '{"source":"existing-dest"}');
    strictEqual(readFileSync(join(configDir, 'config.json'), 'utf-8'), '{"source":"root"}');
    strictEqual(readFileSync(join(targetDir, '.env'), 'utf-8'), 'ROOT_ENV=1\n');
    strictEqual(existsSync(join(configDir, '.env')), false);

    return;
  });

  it('rejects invalid target subdir, invalid entry names, self-move, and escaping symlinks before moving anything', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const outsideFile: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_OutsideFile = join(sandboxDir!, 'outside-secret.txt');

    writeFileSync(outsideFile, 'outside');
    writeFileSync(join(configDir, '.env'), 'KEEP_ME=1\n');
    symlinkSync(outsideFile, join(configDir, 'escape-link'));

    const invalidTargets: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_InvalidTargets = [
      '',
      '../escape',
      'BadName',
      'con',
    ];

    for (const invalidTarget of invalidTargets) {
      throws(() => {
        Bootstrap.migrateRootConfigToSubdir('nova-test-app', invalidTarget, ['.env']);

        return;
      }, (error) => error instanceof Error && error.message.includes('Invalid configuration subdirectory name'));
    }

    const invalidEntries: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_RejectsInvalidTargetSubdirInvalidEntryNamesSelfMoveAndEscapingSymlinksBeforeMovingAnything_InvalidEntries = [
      '',
      '.',
      '..',
      'nested/file',
      'nested\\file',
      '../outside-secret.txt',
      'default',
      'DEFAULT',
    ];

    for (const invalidEntry of invalidEntries) {
      throws(() => {
        Bootstrap.migrateRootConfigToSubdir('nova-test-app', 'default', [
          '.env',
          invalidEntry,
        ]);

        return;
      });
    }

    throws(() => {
      Bootstrap.migrateRootConfigToSubdir('nova-test-app', 'default', [
        '.env',
        'escape-link',
      ]);

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink'));

    strictEqual(existsSync(join(configDir, '.env')), true);
    strictEqual(existsSync(join(configDir, 'default')), false);

    return;
  });

  it('creates the target subdirectory readable only by the current user', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_CreatesTheTargetSubdirectoryReadableOnlyByTheCurrentUser_ConfigDir = join(sandboxDir!, 'nova-test-app');

    mkdirSync(configDir, { recursive: true });
    writeFileSync(join(configDir, 'config.json'), '{}');

    const result: Tests_Toolkit_Bootstrap_BootstrapMigrateRootConfigToSubdir_CreatesTheTargetSubdirectoryReadableOnlyByTheCurrentUser_Result = Bootstrap.migrateRootConfigToSubdir('nova-test-app', 'default', ['config.json']);

    strictEqual(result['moved'].join(','), 'config.json');
    strictEqual(statSync(result['targetPath']).mode.toString(8).slice(-3), '700');

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap RenameConfigSubdir.
 *
 * @since 0.64.0
 */
describe('Bootstrap renameConfigSubdir', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_OriginalXdgConfigHome = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_TempDirPath = join(tmpdir(), 'nova-bootstrap-rename-');

    sandboxDir = mkdtempSync(tempDirPath);
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', sandboxDir);

    return;
  });

  afterEach(() => {
    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('atomically renames an existing subdirectory and preserves nested contents', () => {
    const oldDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_OldDir = Bootstrap.getConfigSubdir('nova-test-app', 'old-site');
    const nestedDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_NestedDir = join(oldDir, '.wrangler');

    mkdirSync(nestedDir, { recursive: true });
    writeFileSync(join(oldDir, 'config.json'), '{"site":"old"}');
    writeFileSync(join(nestedDir, 'state.json'), '{"v":1}');

    const result: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_Result = Bootstrap.renameConfigSubdir('nova-test-app', 'old-site', 'new-site');
    const expectedNewDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_AtomicallyRenamesAnExistingSubdirectoryAndPreservesNestedContents_ExpectedNewDir = join(sandboxDir!, 'nova-test-app', 'new-site');

    strictEqual(result, expectedNewDir);
    strictEqual(existsSync(oldDir), false);
    strictEqual(readFileSync(join(result, 'config.json'), 'utf-8'), '{"site":"old"}');
    strictEqual(readFileSync(join(result, '.wrangler', 'state.json'), 'utf-8'), '{"v":1}');

    return;
  });

  it('throws on invalid old or new subdirectory names', () => {
    const invalidNames: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsOnInvalidOldOrNewSubdirectoryNames_InvalidNames = [
      '',
      '..',
      '../escape',
      'BadName',
      'a/b',
      'con',
      'lpt9',
    ];

    Bootstrap.getConfigSubdir('nova-test-app', 'valid');

    for (const invalidName of invalidNames) {
      throws(() => {
        Bootstrap.renameConfigSubdir('nova-test-app', invalidName, 'target');

        return;
      }, (error) => error instanceof Error && error.message.includes('Invalid configuration subdirectory name'));

      throws(() => {
        Bootstrap.renameConfigSubdir('nova-test-app', 'valid', invalidName);

        return;
      }, (error) => error instanceof Error && error.message.includes('Invalid configuration subdirectory name'));
    }

    return;
  });

  it('throws when source does not exist, is a symlink, or is a regular file', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenSourceDoesNotExistIsASymlinkOrIsARegularFile_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const outsideDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenSourceDoesNotExistIsASymlinkOrIsARegularFile_OutsideDir = join(sandboxDir!, 'outside');

    mkdirSync(outsideDir);
    symlinkSync(outsideDir, join(configDir, 'link-dir'));
    writeFileSync(join(configDir, 'plain-file'), 'data');

    throws(() => {
      Bootstrap.renameConfigSubdir('nova-test-app', 'missing', 'target');

      return;
    }, (error) => error instanceof Error && error.message.includes('does not exist'));

    throws(() => {
      Bootstrap.renameConfigSubdir('nova-test-app', 'link-dir', 'target');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    throws(() => {
      Bootstrap.renameConfigSubdir('nova-test-app', 'plain-file', 'target');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    return;
  });

  it('throws when destination already exists or matches oldName', () => {
    const configDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const sourceDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_SourceDir = Bootstrap.getConfigSubdir('nova-test-app', 'source');
    const existingDestDir: Tests_Toolkit_Bootstrap_BootstrapRenameConfigSubdir_ThrowsWhenDestinationAlreadyExistsOrMatchesOldName_ExistingDestDir = Bootstrap.getConfigSubdir('nova-test-app', 'existing');

    writeFileSync(join(sourceDir, 'marker.txt'), 'source');
    writeFileSync(join(existingDestDir, 'marker.txt'), 'existing');
    writeFileSync(join(configDir, 'file-dest'), 'file');

    throws(() => {
      Bootstrap.renameConfigSubdir('nova-test-app', 'source', 'source');

      return;
    }, (error) => error instanceof Error && error.message.includes('same name'));

    throws(() => {
      Bootstrap.renameConfigSubdir('nova-test-app', 'source', 'existing');

      return;
    }, (error) => error instanceof Error && error.message.includes('already exists'));

    throws(() => {
      Bootstrap.renameConfigSubdir('nova-test-app', 'source', 'file-dest');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    strictEqual(readFileSync(join(sourceDir, 'marker.txt'), 'utf-8'), 'source');
    strictEqual(readFileSync(join(existingDestDir, 'marker.txt'), 'utf-8'), 'existing');

    return;
  });

  return;
});

/**
 * Tests - Toolkit - Bootstrap - Bootstrap DeleteConfigSubdir.
 *
 * @since 0.64.0
 */
describe('Bootstrap deleteConfigSubdir', async () => {
  let sandboxDir: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_SandboxDir = undefined;
  let originalXdgConfigHome: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_OriginalXdgConfigHome = undefined;

  beforeEach(() => {
    const tempDirPath: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_TempDirPath = join(tmpdir(), 'nova-bootstrap-delete-');

    sandboxDir = mkdtempSync(tempDirPath);
    originalXdgConfigHome = process.env['XDG_CONFIG_HOME'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', sandboxDir);

    return;
  });

  afterEach(() => {
    if (originalXdgConfigHome !== undefined) {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', originalXdgConfigHome);
    } else {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    }

    rmSync(sandboxDir!, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('deletes an existing subdirectory and its nested contents cleanly', () => {
    const subdirPath: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_SubdirPath = Bootstrap.getConfigSubdir('nova-test-app', 'obsolete');
    const outsideFile: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_OutsideFile = join(sandboxDir!, 'outside-keep.txt');
    const nestedDir: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_DeletesAnExistingSubdirectoryAndItsNestedContentsCleanly_NestedDir = join(subdirPath, '.wrangler', 'state');

    writeFileSync(outsideFile, 'do-not-delete');
    mkdirSync(nestedDir, { recursive: true });
    writeFileSync(join(subdirPath, 'config.json'), '{}');
    writeFileSync(join(nestedDir, 'db.sqlite'), 'data');
    symlinkSync(outsideFile, join(subdirPath, 'inner-link'));

    Bootstrap.deleteConfigSubdir('nova-test-app', 'obsolete');

    strictEqual(existsSync(subdirPath), false);
    strictEqual(readFileSync(outsideFile, 'utf-8'), 'do-not-delete');

    return;
  });

  it('throws on invalid subdirectory names including traversal and Windows reserved names', () => {
    const invalidNames: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsOnInvalidSubdirectoryNamesIncludingTraversalAndWindowsReservedNames_InvalidNames = [
      '',
      '..',
      '../escape',
      'BadName',
      'a/b',
      'con',
      'lpt1',
    ];

    for (const invalidName of invalidNames) {
      throws(() => {
        Bootstrap.deleteConfigSubdir('nova-test-app', invalidName);

        return;
      }, (error) => error instanceof Error && error.message.includes('Invalid configuration subdirectory name'));
    }

    return;
  });

  it('throws when subdirectory does not exist, is a symlink, or is a regular file', () => {
    const appConfigDir: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_AppConfigDir = join(sandboxDir!, 'nova-test-app');

    throws(() => {
      Bootstrap.deleteConfigSubdir('nova-test-app', 'missing');

      return;
    }, (error) => error instanceof Error && error.message.includes('does not exist'));

    strictEqual(existsSync(appConfigDir), false);

    const configDir: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_ConfigDir = Bootstrap.getConfigDir('nova-test-app');
    const outsideDir: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_OutsideDir = join(sandboxDir!, 'outside');
    const outsideFile: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_OutsideFile = join(outsideDir, 'keep.txt');
    const plainFile: Tests_Toolkit_Bootstrap_BootstrapDeleteConfigSubdir_ThrowsWhenSubdirectoryDoesNotExistIsASymlinkOrIsARegularFile_PlainFile = join(configDir, 'plain-file');

    mkdirSync(outsideDir);
    writeFileSync(outsideFile, 'keep');
    symlinkSync(outsideDir, join(configDir, 'link-outside'));
    writeFileSync(plainFile, 'keep-file');

    throws(() => {
      Bootstrap.deleteConfigSubdir('nova-test-app', 'link-outside');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    throws(() => {
      Bootstrap.deleteConfigSubdir('nova-test-app', 'plain-file');

      return;
    }, (error) => error instanceof Error && error.message.includes('symlink or non-directory'));

    strictEqual(readFileSync(outsideFile, 'utf-8'), 'keep');
    strictEqual(readFileSync(plainFile, 'utf-8'), 'keep-file');

    return;
  });

  return;
});
