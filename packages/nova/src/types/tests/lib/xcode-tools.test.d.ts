import type { vi } from 'vitest';

import type {
  Shared_XcodeToolsBundleVersions,
  Shared_XcodeToolsRunResult,
  Shared_XcodeToolsSigning,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Xcode Tools.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_FakeSigning = Shared_XcodeToolsSigning;

/**
 * Tests - Lib - Xcode Tools - Fake Run.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_FakeRun_Stdout = string;

export type Tests_Lib_XcodeTools_FakeRun_ExitCode = number;

export type Tests_Lib_XcodeTools_FakeRun_OutputTail = string[];

export type Tests_Lib_XcodeTools_FakeRun_Returns = Promise<Shared_XcodeToolsRunResult>;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Archive - Runs Xcodebuild Archive With The Release Settings And The Team Key Path.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsArchive_RunsXcodebuildArchiveWithTheReleaseSettingsAndTheTeamKeyPath_RunSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_XcodeTools_LibXcodeToolsArchive_RunsXcodebuildArchiveWithTheReleaseSettingsAndTheTeamKeyPath_RunCall = unknown[] | undefined;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Export Archive - Omits Signing Settings That The Project Does Not Declare.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_SandboxRoot = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_ExportPath = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_ExportOptions = string;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Export Archive - Refuses Symlinked Export Directory And Export Options Targets.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_SandboxRoot = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_OutsideRoot = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_SymlinkedExportPath = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_RealExportPath = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_OutsideFilePath = string;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Export Archive - Writes App Store Export Options With Signing Settings And Returns The Exported Binary.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_SandboxRoot = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ExportPath = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_RunSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_BinaryPath = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_RunCall = unknown[] | undefined;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ExportOptions = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_OptionLines = string[];

export type Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ManageIndex = number;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Find Exported Binary - Rejects An Export Folder Without Exactly One Binary.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsFindExportedBinary_RejectsAnExportFolderWithoutExactlyOneBinary_SandboxRoot = string;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Generate Project - Explains How To Install Xcodegen When It Is Not On Path.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_ExplainsHowToInstallXcodegenWhenItIsNotOnPath_MissingError = Error;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Generate Project - Quotes The Xcodegen Output Tail When It Fails.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_QuotesTheXcodegenOutputTailWhenItFails_ExpectedMessage = string;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Generate Project - Runs Xcodegen Generate Inside The Workspace.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_RunsXcodegenGenerateInsideTheWorkspace_RunSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Read Bundle Versions - Extracts Only The App Info Plist From An Ipa.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ExtractsOnlyTheAppInfoPlistFromAnIpa_Commands = string[];

export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ExtractsOnlyTheAppInfoPlistFromAnIpa_Versions = Shared_XcodeToolsBundleVersions | undefined;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Read Bundle Versions - Reads Package Info From An Expanded Pkg And Returns Undefined When It Has None.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_WritePackageInfo = boolean;

export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_ExpandedPath = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_Versions = Shared_XcodeToolsBundleVersions | undefined;

export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_MissingVersions = Shared_XcodeToolsBundleVersions | undefined;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Read Bundle Versions - Reads The Application Properties Of An Archive With Plutil.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsTheApplicationPropertiesOfAnArchiveWithPlutil_RunSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsTheApplicationPropertiesOfAnArchiveWithPlutil_Versions = Shared_XcodeToolsBundleVersions | undefined;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Run - Captures Stdout The Exit Code And The Extra Environment From AChild Process.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsRun_CapturesStdoutTheExitCodeAndTheExtraEnvironmentFromAChildProcess_Result = Shared_XcodeToolsRunResult;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Run - Keeps Only The Last Forty Lines And Streams Every Line To The Debug Log.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsRun_KeepsOnlyTheLastFortyLinesAndStreamsEveryLineToTheDebugLog_DebugSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_XcodeTools_LibXcodeToolsRun_KeepsOnlyTheLastFortyLinesAndStreamsEveryLineToTheDebugLog_Result = Shared_XcodeToolsRunResult;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Run - Runs The Child In The Requested Working Directory.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsRun_RunsTheChildInTheRequestedWorkingDirectory_WorkingDirectory = string;

export type Tests_Lib_XcodeTools_LibXcodeToolsRun_RunsTheChildInTheRequestedWorkingDirectory_Result = Shared_XcodeToolsRunResult;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Upload App - Uploads With Upload Package The App Record And Both Versions.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsUploadApp_UploadsWithUploadPackageTheAppRecordAndBothVersions_RunSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_XcodeTools_LibXcodeToolsUploadApp_UploadsWithUploadPackageTheAppRecordAndBothVersions_RunCall = unknown[] | undefined;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Validate App - Quotes The Output Tail And The Exit Code On Failure.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_QuotesTheOutputTailAndTheExitCodeOnFailure_ExpectedMessage = string;

/**
 * Tests - Lib - Xcode Tools - Lib Xcode Tools Validate App - Validates With The Team Key And Points Altool At Its Folder.
 *
 * @since 0.59.0
 */
export type Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_ValidatesWithTheTeamKeyAndPointsAltoolAtItsFolder_RunSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_ValidatesWithTheTeamKeyAndPointsAltoolAtItsFolder_RunCall = unknown[] | undefined;
