import type { vi } from 'vitest';

import type { Runner as ApiAppStoreConnect } from '../../../../api/app-store-connect.js';
import type {
  Shared_AppStoreConnectIntegrationOptions,
  Shared_AppStoreConnectReleaseTestFakeOptions,
  Shared_AppStoreConnectReleaseTestFakeState,
  Shared_AppStoreConnectReleaseTestSandbox,
  Shared_AppStoreConnectReleaseTestSandboxOptions,
  Shared_AppStoreConnectReleaseTestWrite,
  Shared_AppStoreConnectResource,
  Shared_AppStoreConnectTestFakeState,
  Shared_XcodeToolsExportSettings,
  Shared_XcodeToolsSigning,
} from '../../../shared.d.ts';

/**
 * Tests - CLI - Integration - App Store Connect.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_ReleaseReadableFields = Map<string, string[]>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_Options = Shared_AppStoreConnectIntegrationOptions;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_IndividualOptions = Shared_AppStoreConnectIntegrationOptions;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Accepts A Symlinked Workspace Inside The Repository.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_AcceptsASymlinkedWorkspaceInsideTheRepository_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_AcceptsASymlinkedWorkspaceInsideTheRepository_StdoutChunks = string[];

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Archives Exports And Validates Every Platform Without Uploading.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_ExportArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_ValidateAppSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_UploadAppSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_ReleaseRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_Signing = Shared_XcodeToolsSigning;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_ArchivesExportsAndValidatesEveryPlatformWithoutUploading_ExportSettings = Shared_XcodeToolsExportSettings;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Dry Run Makes No Auth Http Or Subprocess Calls.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_DryRunMakesNoAuthHttpOrSubprocessCalls_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_DryRunMakesNoAuthHttpOrSubprocessCalls_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_DryRunMakesNoAuthHttpOrSubprocessCalls_RunSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_DryRunMakesNoAuthHttpOrSubprocessCalls_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_DryRunMakesNoAuthHttpOrSubprocessCalls_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_DryRunMakesNoAuthHttpOrSubprocessCalls_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Never Runs Xcodegen Without A Project Yml.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_NeverRunsXcodegenWithoutAProjectYml_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_NeverRunsXcodegenWithoutAProjectYml_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_NeverRunsXcodegenWithoutAProjectYml_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Plan Reports Build Number Checks Without Building.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_PlanReportsBuildNumberChecksWithoutBuilding_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_PlanReportsBuildNumberChecksWithoutBuilding_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_PlanReportsBuildNumberChecksWithoutBuilding_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_PlanReportsBuildNumberChecksWithoutBuilding_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_PlanReportsBuildNumberChecksWithoutBuilding_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_PlanReportsBuildNumberChecksWithoutBuilding_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Refuses A Build Number App Store Connect Already Received.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesABuildNumberAppStoreConnectAlreadyReceived_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesABuildNumberAppStoreConnectAlreadyReceived_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Refuses A Path Valued Project Name Before Any Tool.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAPathValuedProjectNameBeforeAnyTool_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAPathValuedProjectNameBeforeAnyTool_ProjectYml = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAPathValuedProjectNameBeforeAnyTool_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAPathValuedProjectNameBeforeAnyTool_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Refuses A Symlinked Build Folder Escaping The Workspace.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesASymlinkedBuildFolderEscapingTheWorkspace_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesASymlinkedBuildFolderEscapingTheWorkspace_BuildFolder = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesASymlinkedBuildFolderEscapingTheWorkspace_EscapeFolder = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesASymlinkedBuildFolderEscapingTheWorkspace_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesASymlinkedBuildFolderEscapingTheWorkspace_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Refuses A Symlinked Xcodeproj Escaping The Workspace.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesASymlinkedXcodeprojEscapingTheWorkspace_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesASymlinkedXcodeprojEscapingTheWorkspace_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Refuses A Version That Is Not Dotted Numbers Before Any Tool.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAVersionThatIsNotDottedNumbersBeforeAnyTool_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAVersionThatIsNotDottedNumbersBeforeAnyTool_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAVersionThatIsNotDottedNumbersBeforeAnyTool_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Refuses A Workspace Outside The Repository Before Any Tool.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAWorkspaceOutsideTheRepositoryBeforeAnyTool_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAWorkspaceOutsideTheRepositoryBeforeAnyTool_ProjectYml = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAWorkspaceOutsideTheRepositoryBeforeAnyTool_GenerateProjectSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAWorkspaceOutsideTheRepositoryBeforeAnyTool_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RefusesAWorkspaceOutsideTheRepositoryBeforeAnyTool_FetchSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Rejects An Individual Key Before Building Without Printing Key Contents.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RejectsAnIndividualKeyBeforeBuildingWithoutPrintingKeyContents_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RejectsAnIndividualKeyBeforeBuildingWithoutPrintingKeyContents_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RejectsAnIndividualKeyBeforeBuildingWithoutPrintingKeyContents_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RejectsAnIndividualKeyBeforeBuildingWithoutPrintingKeyContents_KeyBody = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Rejects A Team Key Without An Issuer Id Before Building.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RejectsATeamKeyWithoutAnIssuerIdBeforeBuilding_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RejectsATeamKeyWithoutAnIssuerIdBeforeBuilding_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Requires A Valid Build Number And A Supported Platform.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_RequiresAValidBuildNumberAndASupportedPlatform_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Signs With The Team Key Found Through Api Private Keys Dir First.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_SignsWithTheTeamKeyFoundThroughApiPrivateKeysDirFirst_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_SignsWithTheTeamKeyFoundThroughApiPrivateKeysDirFirst_KeysDirectory = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_SignsWithTheTeamKeyFoundThroughApiPrivateKeysDirFirst_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_SignsWithTheTeamKeyFoundThroughApiPrivateKeysDirFirst_ValidateAppSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Stops Before Archiving When Xcodegen Is Missing Or Fails.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_StopsBeforeArchivingWhenXcodegenIsMissingOrFails_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_StopsBeforeArchivingWhenXcodegenIsMissingOrFails_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_StopsBeforeArchivingWhenXcodegenIsMissingOrFails_RunSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Build - Stops When Xcodegen Does Not Produce The Project.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_StopsWhenXcodegenDoesNotProduceTheProject_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectBuild_StopsWhenXcodegenDoesNotProduceTheProject_ArchiveSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_OriginalCwd = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_TemporaryBase = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_SandboxRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ProjectRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ScreenshotsRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PrivateKey = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_Options = Shared_AppStoreConnectIntegrationOptions;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Accepts 416x496 For The Apple Watch Series 10 Target.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_Accepts416x496ForTheAppleWatchSeries10Target_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Accepts A Structurally Complete JPEG.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsAStructurallyCompleteJPEG_ValidJpeg = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsAStructurallyCompleteJPEG_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Accepts Only 416x496 For The Apple Watch Series 10 Target.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsOnly416x496ForTheAppleWatchSeries10Target_InvalidWatchImage = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsOnly416x496ForTheAppleWatchSeries10Target_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Accepts Skip Image Checks.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsSkipImageChecks_InvalidImage = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsSkipImageChecks_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Accepts The Documented Search Results Range For The Selected Creative Target.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsTheDocumentedSearchResultsRangeForTheSelectedCreativeTarget_CreativeRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AcceptsTheDocumentedSearchResultsRangeForTheSelectedCreativeTarget_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Ambiguous Create Does Not Duplicate A Reservation.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AmbiguousCreateDoesNotDuplicateAReservation_Image = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AmbiguousCreateDoesNotDuplicateAReservation_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_AmbiguousCreateDoesNotDuplicateAReservation_Screenshot = Shared_AppStoreConnectResource | undefined;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Builds Final Placement Ordering From A Fresh Filtered Listing.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_BuildsFinalPlacementOrderingFromAFreshFilteredListing_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_BuildsFinalPlacementOrderingFromAFreshFilteredListing_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Creative Assets Use One Placement Slot.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_CreativeAssetsUseOnePlacementSlot_Image = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_CreativeAssetsUseOnePlacementSlot_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_CreativeAssetsUseOnePlacementSlot_CreativeImage = Shared_AppStoreConnectResource | undefined;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Duo Never Exceeds Ten Placements.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_DuoNeverExceedsTenPlacements_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_DuoNeverExceedsTenPlacements_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Fits Four New Screenshots Beside Three Old Screenshots.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_FitsFourNewScreenshotsBesideThreeOldScreenshots_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_FitsFourNewScreenshotsBesideThreeOldScreenshots_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Full Set Failure Loses At Most One Old Screenshot.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_FullSetFailureLosesAtMostOneOldScreenshot_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_FullSetFailureLosesAtMostOneOldScreenshot_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_FullSetFailureLosesAtMostOneOldScreenshot_ValidateFailure = (error: unknown) => boolean;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_FullSetFailureLosesAtMostOneOldScreenshot_ValidateFailure_ReceivedError = unknown;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Honors Retry After And A Zero Remaining Budget Inside The Stateful Flow.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_HonorsRetryAfterAndAZeroRemainingBudgetInsideTheStatefulFlow_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Keeps Polling When An Upload Joins A Screenshot Set Late.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_KeepsPollingWhenAnUploadJoinsAScreenshotSetLate_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_KeepsPollingWhenAnUploadJoinsAScreenshotSetLate_Client = ApiAppStoreConnect;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_KeepsPollingWhenAnUploadJoinsAScreenshotSetLate_FirstUpload = Promise<Shared_AppStoreConnectResource>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_KeepsPollingWhenAnUploadJoinsAScreenshotSetLate_SecondUpload = Promise<Shared_AppStoreConnectResource>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_KeepsPollingWhenAnUploadJoinsAScreenshotSetLate_Results = Shared_AppStoreConnectResource[];

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Limits Screenshots To The Selected Targets.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_LimitsScreenshotsToTheSelectedTargets_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Models Failed Archived And Indefinitely Processing Asset Images.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ModelsFailedArchivedAndIndefinitelyProcessingAssetImages_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ModelsFailedArchivedAndIndefinitelyProcessingAssetImages_Client = ApiAppStoreConnect;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P1 Counts Only Completed Uploads From This Run Toward Old Screenshot Deletion.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P1CountsOnlyCompletedUploadsFromThisRunTowardOldScreenshotDeletion_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P1CountsOnlyCompletedUploadsFromThisRunTowardOldScreenshotDeletion_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P1CountsOnlyCompletedUploadsFromThisRunTowardOldScreenshotDeletion_RemainingOldCount = number;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P1CountsOnlyCompletedUploadsFromThisRunTowardOldScreenshotDeletion_CompletedUploadCount = number;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P2 Reconciles A Transport Reset After A Screenshot Reservation Is Created.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P2ReconcilesATransportResetAfterAScreenshotReservationIsCreated_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P2ReconcilesATransportResetAfterAScreenshotReservationIsCreated_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P2ReconcilesATransportResetAfterAScreenshotReservationIsCreated_RemainingStates = unknown[];

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P3 Reconciles A Transport Reset After A Duo Placement Is Created.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P3ReconcilesATransportResetAfterADuoPlacementIsCreated_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P3ReconcilesATransportResetAfterADuoPlacementIsCreated_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P4 Reconciles A Transport Reset After A Creative Placement Is Created.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P4ReconcilesATransportResetAfterACreativePlacementIsCreated_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P5 Treats A Placement With A Null Image Relationship As Old.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P5TreatsAPlacementWithANullImageRelationshipAsOld_Image = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P5TreatsAPlacementWithANullImageRelationshipAsOld_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P6 Rejects Every Shared Poll Waiter And Clears The Poll After Malformed Listing Data.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P6RejectsEverySharedPollWaiterAndClearsThePollAfterMalformedListingData_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P6RejectsEverySharedPollWaiterAndClearsThePollAfterMalformedListingData_Client = ApiAppStoreConnect;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P6RejectsEverySharedPollWaiterAndClearsThePollAfterMalformedListingData_FirstUpload = Promise<Shared_AppStoreConnectResource>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P6RejectsEverySharedPollWaiterAndClearsThePollAfterMalformedListingData_SecondUpload = Promise<Shared_AppStoreConnectResource>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P6RejectsEverySharedPollWaiterAndClearsThePollAfterMalformedListingData_ConcurrentResults = PromiseSettledResult<Shared_AppStoreConnectResource>[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P6RejectsEverySharedPollWaiterAndClearsThePollAfterMalformedListingData_LaterUpload = Promise<Shared_AppStoreConnectResource>;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P7 Preserves Exact Order When Local Screenshot Files Are Identical.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P7PreservesExactOrderWhenLocalScreenshotFilesAreIdentical_A = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P7PreservesExactOrderWhenLocalScreenshotFilesAreIdentical_B = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P7PreservesExactOrderWhenLocalScreenshotFilesAreIdentical_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P7PreservesExactOrderWhenLocalScreenshotFilesAreIdentical_ExpectedChecksums = string[];

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P8 Keeps A Second Duo Run Idempotent And Uses Eight Digit Checksum Names.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P8KeepsASecondDuoRunIdempotentAndUsesEightDigitChecksumNames_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P8KeepsASecondDuoRunIdempotentAndUsesEightDigitChecksumNames_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P8KeepsASecondDuoRunIdempotentAndUsesEightDigitChecksumNames_ImageCount = number;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P8KeepsASecondDuoRunIdempotentAndUsesEightDigitChecksumNames_PlacementCreateCount = number;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P8KeepsASecondDuoRunIdempotentAndUsesEightDigitChecksumNames_PlacementIds = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P8KeepsASecondDuoRunIdempotentAndUsesEightDigitChecksumNames_ReferenceName = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P8KeepsASecondDuoRunIdempotentAndUsesEightDigitChecksumNames_ChecksumMarkerIndex = number;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - P9 Deletes Only Exact Name Failed Assets During Asset Library Cleanup.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P9DeletesOnlyExactNameFailedAssetsDuringAssetLibraryCleanup_File = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P9DeletesOnlyExactNameFailedAssetsDuringAssetLibraryCleanup_Checksum = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P9DeletesOnlyExactNameFailedAssetsDuringAssetLibraryCleanup_ReferenceName = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P9DeletesOnlyExactNameFailedAssetsDuringAssetLibraryCleanup_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P9DeletesOnlyExactNameFailedAssetsDuringAssetLibraryCleanup_Client = ApiAppStoreConnect;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P9DeletesOnlyExactNameFailedAssetsDuringAssetLibraryCleanup_Result = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_P9DeletesOnlyExactNameFailedAssetsDuringAssetLibraryCleanup_ImageIds = unknown[];

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Placement Lists Require Include For Relationship Data.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_Client = ApiAppStoreConnect;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_WithoutInclude = Shared_AppStoreConnectResource | undefined;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_WithInclude = Shared_AppStoreConnectResource | undefined;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_WithoutIncludePlacement = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_WithoutIncludeRelationships = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_WithIncludePlacement = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_WithIncludeRelationships = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlacementListsRequireIncludeForRelationshipData_WithIncludeData = Record<string, unknown>;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Plan Mode Reports Creative Asset Replacements Without Write Requests.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsCreativeAssetReplacementsWithoutWriteRequests_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsCreativeAssetReplacementsWithoutWriteRequests_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsCreativeAssetReplacementsWithoutWriteRequests_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Plan Mode Reports Metadata Field Differences Without Write Requests.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsMetadataFieldDifferencesWithoutWriteRequests_MetadataDirectory = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsMetadataFieldDifferencesWithoutWriteRequests_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsMetadataFieldDifferencesWithoutWriteRequests_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsMetadataFieldDifferencesWithoutWriteRequests_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Plan Mode Reports Screenshot Deletes Uploads Keeps And Order Without Write Requests.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsScreenshotDeletesUploadsKeepsAndOrderWithoutWriteRequests_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsScreenshotDeletesUploadsKeepsAndOrderWithoutWriteRequests_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsScreenshotDeletesUploadsKeepsAndOrderWithoutWriteRequests_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PlanModeReportsScreenshotDeletesUploadsKeepsAndOrderWithoutWriteRequests_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Prefers App Version State Over The Deprecated App Store State.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PrefersAppVersionStateOverTheDeprecatedAppStoreState_MetadataDirectory = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_PrefersAppVersionStateOverTheDeprecatedAppStoreState_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Reconciles One 502 After Localization Screenshot Set And Asset Image Creates.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesOne502AfterLocalizationScreenshotSetAndAssetImageCreates_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesOne502AfterLocalizationScreenshotSetAndAssetImageCreates_Client = ApiAppStoreConnect;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesOne502AfterLocalizationScreenshotSetAndAssetImageCreates_Localization = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesOne502AfterLocalizationScreenshotSetAndAssetImageCreates_Set = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesOne502AfterLocalizationScreenshotSetAndAssetImageCreates_Image = Shared_AppStoreConnectResource;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Reconciles Transport Failures After Localization Screenshot Set And Asset Image Creates.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesTransportFailuresAfterLocalizationScreenshotSetAndAssetImageCreates_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesTransportFailuresAfterLocalizationScreenshotSetAndAssetImageCreates_Client = ApiAppStoreConnect;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesTransportFailuresAfterLocalizationScreenshotSetAndAssetImageCreates_Localization = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesTransportFailuresAfterLocalizationScreenshotSetAndAssetImageCreates_Set = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReconcilesTransportFailuresAfterLocalizationScreenshotSetAndAssetImageCreates_Image = Shared_AppStoreConnectResource;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Rejects Creative Assets Outside Apple Specifications Before Any Request.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsCreativeAssetsOutsideAppleSpecificationsBeforeAnyRequest_CreativeRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsCreativeAssetsOutsideAppleSpecificationsBeforeAnyRequest_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsCreativeAssetsOutsideAppleSpecificationsBeforeAnyRequest_ValidateFailure = (error: unknown) => boolean;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsCreativeAssetsOutsideAppleSpecificationsBeforeAnyRequest_ValidateFailure_ReceivedError = string;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Rejects Invalid Images Before Any Request.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsInvalidImagesBeforeAnyRequest_WrongSizeImage = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsInvalidImagesBeforeAnyRequest_AlphaImage = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsInvalidImagesBeforeAnyRequest_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsInvalidImagesBeforeAnyRequest_ValidateFailure = (error: unknown) => boolean;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsInvalidImagesBeforeAnyRequest_ValidateFailure_ReceivedError = unknown;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Rejects JPEG Data Without A Complete End Of Image Marker Before Any Request.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsJPEGDataWithoutACompleteEndOfImageMarkerBeforeAnyRequest_TruncatedJpeg = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsJPEGDataWithoutACompleteEndOfImageMarkerBeforeAnyRequest_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Rejects Metadata Outside Apple Field Limits Before Any Request.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsMetadataOutsideAppleFieldLimitsBeforeAnyRequest_MetadataDirectory = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsMetadataOutsideAppleFieldLimitsBeforeAnyRequest_Fake = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsMetadataOutsideAppleFieldLimitsBeforeAnyRequest_ValidateFailure = (error: unknown) => boolean;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsMetadataOutsideAppleFieldLimitsBeforeAnyRequest_ValidateFailure_ReceivedError = string;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Rejects Plan Mode Combined With Dry Run.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsPlanModeCombinedWithDryRun_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Rejects Truncated PNG Data Before Any Request.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsTruncatedPNGDataBeforeAnyRequest_TruncatedPngs = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RejectsTruncatedPNGDataBeforeAnyRequest_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Reports Fresh Placement Counts After An Ordering Failure.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReportsFreshPlacementCountsAfterAnOrderingFailure_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReportsFreshPlacementCountsAfterAnOrderingFailure_Validate = (error: unknown) => boolean;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReportsFreshPlacementCountsAfterAnOrderingFailure_Validate_ReceivedError = unknown;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Reports Metadata Values That App Store Connect Stored Differently.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReportsMetadataValuesThatAppStoreConnectStoredDifferently_MetadataDirectory = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ReportsMetadataValuesThatAppStoreConnectStoredDifferently_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Resumes By Checksum In Exact Order.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ResumesByChecksumInExactOrder_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_ResumesByChecksumInExactOrder_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Retries The Idempotent Placement Ordering Request After One 502.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RetriesTheIdempotentPlacementOrderingRequestAfterOne502_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RetriesTheIdempotentPlacementOrderingRequestAfterOne502_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Rolls Ten New Screenshots Through A Full Set.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RollsTenNewScreenshotsThroughAFullSet_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_RollsTenNewScreenshotsThroughAFullSet_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - CLI App Store Connect Screenshots - Updates Only Changed Metadata Fields And Verifies Stored Values.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_UpdatesOnlyChangedMetadataFieldsAndVerifiesStoredValues_MetadataDirectory = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectScreenshots_UpdatesOnlyChangedMetadataFieldsAndVerifiesStoredValues_Fake = Shared_AppStoreConnectTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_Options = Shared_AppStoreConnectIntegrationOptions;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_IndividualOptions = Shared_AppStoreConnectIntegrationOptions;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_InteractiveOptions = Shared_AppStoreConnectIntegrationOptions;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReleaseFiles = Record<string, string>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Asks Again When An Accepted Item Is Replaced At The Same Count.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksAgainWhenAnAcceptedItemIsReplacedAtTheSameCount_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksAgainWhenAnAcceptedItemIsReplacedAtTheSameCount_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksAgainWhenAnAcceptedItemIsReplacedAtTheSameCount_WarnSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksAgainWhenAnAcceptedItemIsReplacedAtTheSameCount_AddedItem = Shared_AppStoreConnectResource;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Asks Before Submitting A Draft That Holds Other Items.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksBeforeSubmittingADraftThatHoldsOtherItems_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksBeforeSubmittingADraftThatHoldsOtherItems_FakeOptions = Shared_AppStoreConnectReleaseTestFakeOptions;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksBeforeSubmittingADraftThatHoldsOtherItems_NonInteractiveFake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_AsksBeforeSubmittingADraftThatHoldsOtherItems_InteractiveFake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Catches A Change Made Right After The Final Confirmation.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CatchesAChangeMadeRightAfterTheFinalConfirmation_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CatchesAChangeMadeRightAfterTheFinalConfirmation_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CatchesAChangeMadeRightAfterTheFinalConfirmation_WarnSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CatchesAChangeMadeRightAfterTheFinalConfirmation_AddedItem = Shared_AppStoreConnectResource;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Catches An Item Added To The Submission Before The Final Submit.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CatchesAnItemAddedToTheSubmissionBeforeTheFinalSubmit_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CatchesAnItemAddedToTheSubmissionBeforeTheFinalSubmit_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CatchesAnItemAddedToTheSubmissionBeforeTheFinalSubmit_AddedItem = Shared_AppStoreConnectResource;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Creates The Version When No Editable Version Exists.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CreatesTheVersionWhenNoEditableVersionExists_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CreatesTheVersionWhenNoEditableVersionExists_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_CreatesTheVersionWhenNoEditableVersionExists_CreateWrite = Shared_AppStoreConnectReleaseTestWrite | undefined;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Dry Run Validates Locally Without Auth Or Http.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_DryRunValidatesLocallyWithoutAuthOrHttp_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_DryRunValidatesLocallyWithoutAuthOrHttp_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_DryRunValidatesLocallyWithoutAuthOrHttp_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_DryRunValidatesLocallyWithoutAuthOrHttp_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Initial Release Omits Whats New.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_InitialReleaseOmitsWhatsNew_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_InitialReleaseOmitsWhatsNew_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_InitialReleaseOmitsWhatsNew_Writes = string[];

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Keeps The Old Attachments When A New Attachment Upload Fails.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_KeepsTheOldAttachmentsWhenANewAttachmentUploadFails_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_KeepsTheOldAttachmentsWhenANewAttachmentUploadFails_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Names The Submitted And Failed Platforms When A Later Platform Fails.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_NamesTheSubmittedAndFailedPlatformsWhenALaterPlatformFails_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_NamesTheSubmittedAndFailedPlatformsWhenALaterPlatformFails_OriginalSubmitReviewSubmission = ApiAppStoreConnect['submitReviewSubmission'];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_NamesTheSubmittedAndFailedPlatformsWhenALaterPlatformFails_SubmitFailure = Error;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_NamesTheSubmittedAndFailedPlatformsWhenALaterPlatformFails_SubmitSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Never Prints Key Contents When App Store Connect Rejects The Key.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_NeverPrintsKeyContentsWhenAppStoreConnectRejectsTheKey_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_NeverPrintsKeyContentsWhenAppStoreConnectRejectsTheKey_KeyBody = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_NeverPrintsKeyContentsWhenAppStoreConnectRejectsTheKey_StdoutChunks = string[];

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Plan Lists Every Locked Platform.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanListsEveryLockedPlatform_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanListsEveryLockedPlatform_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanListsEveryLockedPlatform_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanListsEveryLockedPlatform_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Plan Reports Every Change Without Write Requests.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryChangeWithoutWriteRequests_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryChangeWithoutWriteRequests_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryChangeWithoutWriteRequests_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryChangeWithoutWriteRequests_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Plan Reports Every Platform Before Refusing A Locked Version.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryPlatformBeforeRefusingALockedVersion_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryPlatformBeforeRefusingALockedVersion_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryPlatformBeforeRefusingALockedVersion_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryPlatformBeforeRefusingALockedVersion_Errors = unknown[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryPlatformBeforeRefusingALockedVersion_StdoutText = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_PlanReportsEveryPlatformBeforeRefusingALockedVersion_Thrown = unknown;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Reads Only Readable Submission Fields And Filters Builds By Version.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReadsOnlyReadableSubmissionFieldsAndFiltersBuildsByVersion_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReadsOnlyReadableSubmissionFieldsAndFiltersBuildsByVersion_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReadsOnlyReadableSubmissionFieldsAndFiltersBuildsByVersion_SubmissionQuery = URLSearchParams;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReadsOnlyReadableSubmissionFieldsAndFiltersBuildsByVersion_BuildQuery = URLSearchParams;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReadsOnlyReadableSubmissionFieldsAndFiltersBuildsByVersion_RejectedResponse = Response;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Refuses A New Version Draft That Holds An In App Purchase Or Subscription Item.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesANewVersionDraftThatHoldsAnInAppPurchaseOrSubscriptionItem_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesANewVersionDraftThatHoldsAnInAppPurchaseOrSubscriptionItem_PurchaseFake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesANewVersionDraftThatHoldsAnInAppPurchaseOrSubscriptionItem_SubscriptionFake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Refuses Every Write When One Platform Is Locked.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesEveryWriteWhenOnePlatformIsLocked_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesEveryWriteWhenOnePlatformIsLocked_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesEveryWriteWhenOnePlatformIsLocked_StdoutChunks = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesEveryWriteWhenOnePlatformIsLocked_StdoutText = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Refuses To Resume Without The Valid Answered And Attached Build.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Cases_AttachedBuildId = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Cases_Builds = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Cases_Message = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Cases = {
  attachedBuildId: Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Cases_AttachedBuildId;
  builds?: Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Cases_Builds;
  message: Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Cases_Message;
}[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RefusesToResumeWithoutTheValidAnsweredAndAttachedBuild_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Rejects A Demo Account Password Without Echoing It.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_RejectsADemoAccountPasswordWithoutEchoingIt_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Resubmits An Unresolved Submission That Already Holds This Version.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ResubmitsAnUnresolvedSubmissionThatAlreadyHoldsThisVersion_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ResubmitsAnUnresolvedSubmissionThatAlreadyHoldsThisVersion_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ResubmitsAnUnresolvedSubmissionThatAlreadyHoldsThisVersion_Writes = string[];

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Resumes A Version Left Ready For Review Without Editing It.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ResumesAVersionLeftReadyForReviewWithoutEditingIt_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ResumesAVersionLeftReadyForReviewWithoutEditingIt_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Reuses A Draft Submission And Keeps Matching Attachments.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReusesADraftSubmissionAndKeepsMatchingAttachments_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReusesADraftSubmissionAndKeepsMatchingAttachments_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReusesADraftSubmissionAndKeepsMatchingAttachments_Writes = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_ReusesADraftSubmissionAndKeepsMatchingAttachments_ReviewWrite = Shared_AppStoreConnectReleaseTestWrite | undefined;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Signs Individual Keys Without An Issuer And Team Keys With One.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_SignsIndividualKeysWithoutAnIssuerAndTeamKeysWithOne_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_SignsIndividualKeysWithoutAnIssuerAndTeamKeysWithOne_IndividualFake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_SignsIndividualKeysWithoutAnIssuerAndTeamKeysWithOne_IndividualPayload = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_SignsIndividualKeysWithoutAnIssuerAndTeamKeysWithOne_TeamFake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_SignsIndividualKeysWithoutAnIssuerAndTeamKeysWithOne_TeamPayload = Record<string, unknown>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Stops Before Any Change When Export Compliance Is Unanswered.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsBeforeAnyChangeWhenExportComplianceIsUnanswered_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsBeforeAnyChangeWhenExportComplianceIsUnanswered_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Stops Before Creating A Version When A Copied Locale Has No Whats New.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsBeforeCreatingAVersionWhenACopiedLocaleHasNoWhatsNew_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsBeforeCreatingAVersionWhenACopiedLocaleHasNoWhatsNew_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Stops When An Active Locale Has No Whats New.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWhenAnActiveLocaleHasNoWhatsNew_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWhenAnActiveLocaleHasNoWhatsNew_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Stops When A Submission Is Already With App Review.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWhenASubmissionIsAlreadyWithAppReview_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWhenASubmissionIsAlreadyWithAppReview_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Stops When No Valid Build Exists.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWhenNoValidBuildExists_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWhenNoValidBuildExists_ProcessingFake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWhenNoValidBuildExists_MissingFake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Stops Without Submitting When The Version Item Is Missing At The End.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWithoutSubmittingWhenTheVersionItemIsMissingAtTheEnd_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_StopsWithoutSubmittingWhenTheVersionItemIsMissingAtTheEnd_Fake = Shared_AppStoreConnectReleaseTestFakeState;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Submit - Update Syncs Whats New For Every Active Locale And Submits.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_UpdateSyncsWhatsNewForEveryActiveLocaleAndSubmits_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_UpdateSyncsWhatsNewForEveryActiveLocaleAndSubmits_Fake = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_UpdateSyncsWhatsNewForEveryActiveLocaleAndSubmits_Writes = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectSubmit_UpdateSyncsWhatsNewForEveryActiveLocaleAndSubmits_ReviewDetail = Shared_AppStoreConnectResource | undefined;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_Options = Shared_AppStoreConnectIntegrationOptions;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Dry Run Makes No Auth Http Or Subprocess Calls.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_DryRunMakesNoAuthHttpOrSubprocessCalls_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_DryRunMakesNoAuthHttpOrSubprocessCalls_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_DryRunMakesNoAuthHttpOrSubprocessCalls_RunSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Exports An Archive Passed With Archive Before Validating.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ExportsAnArchivePassedWithArchiveBeforeValidating_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ExportsAnArchivePassedWithArchiveBeforeValidating_ExportPath = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ExportsAnArchivePassedWithArchiveBeforeValidating_ExportArchiveSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ExportsAnArchivePassedWithArchiveBeforeValidating_ValidateAppSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ExportsAnArchivePassedWithArchiveBeforeValidating_UploadAppSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ExportsAnArchivePassedWithArchiveBeforeValidating_ReadBundleVersionsSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Rejects Missing Binaries Ambiguous Archives And Individual Keys Before Uploading.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_RejectsMissingBinariesAmbiguousArchivesAndIndividualKeysBeforeUploading_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_RejectsMissingBinariesAmbiguousArchivesAndIndividualKeysBeforeUploading_UploadAppSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Stops Before Any Request When The Binary Versions Do Not Match.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_StopsBeforeAnyRequestWhenTheBinaryVersionsDoNotMatch_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_StopsBeforeAnyRequestWhenTheBinaryVersionsDoNotMatch_FetchSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_StopsBeforeAnyRequestWhenTheBinaryVersionsDoNotMatch_ValidateAppSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_StopsBeforeAnyRequestWhenTheBinaryVersionsDoNotMatch_UploadAppSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Validates And Then Uploads The Exported Binary.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidatesAndThenUploadsTheExportedBinary_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidatesAndThenUploadsTheExportedBinary_BinaryPath = string;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidatesAndThenUploadsTheExportedBinary_Events = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidatesAndThenUploadsTheExportedBinary_KeyPath = string;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Validates Every Binary Before The First Upload.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidatesEveryBinaryBeforeTheFirstUpload_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidatesEveryBinaryBeforeTheFirstUpload_Events = string[];

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidatesEveryBinaryBeforeTheFirstUpload_UploadAppSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Validation Failure Stops Before Upload.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidationFailureStopsBeforeUpload_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_ValidationFailureStopsBeforeUpload_UploadAppSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Cli App Store Connect Upload - Warns And Relies On Altool Validation When A Package Hides Its Versions.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_WarnsAndReliesOnAltoolValidationWhenAPackageHidesItsVersions_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_WarnsAndReliesOnAltoolValidationWhenAPackageHidesItsVersions_WarnSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_WarnsAndReliesOnAltoolValidationWhenAPackageHidesItsVersions_ValidateAppSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_AppStoreConnect_CliAppStoreConnectUpload_WarnsAndReliesOnAltoolValidationWhenAPackageHidesItsVersions_UploadAppSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - App Store Connect - Create JPEG.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CreateJpeg_Width = number;

export type Tests_Cli_Integration_AppStoreConnect_CreateJpeg_Height = number;

export type Tests_Cli_Integration_AppStoreConnect_CreateJpeg_Returns = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CreateJpeg_Frame = Buffer;

/**
 * Tests - CLI - Integration - App Store Connect - Create Placement Resource.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CreatePlacementResource_Id = string;

export type Tests_Cli_Integration_AppStoreConnect_CreatePlacementResource_ImageId = string;

export type Tests_Cli_Integration_AppStoreConnect_CreatePlacementResource_Returns = Shared_AppStoreConnectResource;

/**
 * Tests - CLI - Integration - App Store Connect - Create PNG.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CreatePng_Width = number;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_Height = number;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_Variant = number;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_ColorType = number;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_IncludeTransparency = boolean;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_Returns = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_Header = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_TransparencyChunk = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CreatePng_Trailer = Buffer;

/**
 * Tests - CLI - Integration - App Store Connect - Create Release Sandbox.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_Options = Shared_AppStoreConnectReleaseTestSandboxOptions;

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_Returns = Promise<Shared_AppStoreConnectReleaseTestSandbox>;

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_SandboxRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_ProjectRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_HomeRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_WorkspaceRoot = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_PrivateKey = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_ProjectLines = string[];

export type Tests_Cli_Integration_AppStoreConnect_CreateReleaseSandbox_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

/**
 * Tests - CLI - Integration - App Store Connect - Create Screenshot Resource.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_CreateScreenshotResource_Id = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateScreenshotResource_FileName = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateScreenshotResource_Contents = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_CreateScreenshotResource_State = string;

export type Tests_Cli_Integration_AppStoreConnect_CreateScreenshotResource_Returns = Shared_AppStoreConnectResource;

/**
 * Tests - CLI - Integration - App Store Connect - Dispose Release Sandbox.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_DisposeReleaseSandbox_Sandbox = Shared_AppStoreConnectReleaseTestSandbox;

export type Tests_Cli_Integration_AppStoreConnect_DisposeReleaseSandbox_Returns = Promise<void>;

/**
 * Tests - CLI - Integration - App Store Connect - Install App Store Connect Fake.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AmbiguousPlacementCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AmbiguousScreenshotCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AssetImageOutcomes = ('ARCHIVED' | 'FAILED' | 'PREPARE_FOR_SUBMISSION' | 'PROCESSING')[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AssetProcessingPolls = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialImages = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialLocalizations = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialScreenshotSets = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialScreenshots = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_MalformedScreenshotListing = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_OrderingFailureOnce = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_OrderingPermanentFailure = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_PlacementAppearsBeforeFinalListing = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_RateLimitOnce = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ScreenshotOutcomes = ('COMPLETE' | 'FAILED')[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ScreenshotProcessingPolls = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ServerFailureAfterAssetImageCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ServerFailureAfterLocalizationCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ServerFailureAfterScreenshotSetCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterAssetImageCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterLocalizationCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterPlacementCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterScreenshotCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterScreenshotSetCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TrimLocalizationValues = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_VersionAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options = {
  ambiguousPlacementCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AmbiguousPlacementCreate;
  ambiguousScreenshotCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AmbiguousScreenshotCreate;
  assetImageOutcomes?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AssetImageOutcomes;
  assetProcessingPolls?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_AssetProcessingPolls;
  initialImages?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialImages;
  initialLocalizations?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialLocalizations;
  initialPlacements?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialPlacements;
  initialScreenshotSets?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialScreenshotSets;
  initialScreenshots?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_InitialScreenshots;
  malformedScreenshotListing?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_MalformedScreenshotListing;
  orderingFailureOnce?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_OrderingFailureOnce;
  orderingPermanentFailure?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_OrderingPermanentFailure;
  placementAppearsBeforeFinalListing?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_PlacementAppearsBeforeFinalListing;
  rateLimitOnce?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_RateLimitOnce;
  screenshotOutcomes?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ScreenshotOutcomes;
  screenshotProcessingPolls?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ScreenshotProcessingPolls;
  serverFailureAfterAssetImageCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ServerFailureAfterAssetImageCreate;
  serverFailureAfterLocalizationCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ServerFailureAfterLocalizationCreate;
  serverFailureAfterScreenshotSetCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_ServerFailureAfterScreenshotSetCreate;
  transportFailureAfterAssetImageCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterAssetImageCreate;
  transportFailureAfterLocalizationCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterLocalizationCreate;
  transportFailureAfterPlacementCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterPlacementCreate;
  transportFailureAfterScreenshotCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterScreenshotCreate;
  transportFailureAfterScreenshotSetCreate?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TransportFailureAfterScreenshotSetCreate;
  trimLocalizationValues?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_TrimLocalizationValues;
  versionAttributes?: Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Options_VersionAttributes;
};

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Returns = Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_State;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_InitialImages = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_InitialLocalizations = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_InitialPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_InitialScreenshotSets = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_InitialScreenshots = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_State = Shared_AppStoreConnectTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotOutcomes = ('COMPLETE' | 'FAILED')[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetImageOutcomes = ('ARCHIVED' | 'FAILED' | 'PREPARE_FOR_SUBMISSION' | 'PROCESSING')[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ImageOutcomes = Map<string, 'COMPLETE' | 'FAILED'>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetOutcomes = Map<string, 'ARCHIVED' | 'FAILED' | 'PREPARE_FOR_SUBMISSION' | 'PROCESSING'>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetPollCounts = Map<string, number>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotPollCounts = Map<string, number>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetProcessingPolls = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotProcessingPolls = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_UploadedBytes = Map<string, Buffer>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ImageBytes = Map<string, Buffer>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotIndex = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetImageIndex = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_LocalizationIndex = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementIndex = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotSetIndex = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AmbiguousScreenshotCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AmbiguousPlacementCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_TransportFailureAfterAssetImageCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_TransportFailureAfterLocalizationCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_TransportFailureAfterPlacementCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_TransportFailureAfterScreenshotCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_TransportFailureAfterScreenshotSetCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_RateLimitOnce = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ServerFailureAfterAssetImageCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ServerFailureAfterLocalizationCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ServerFailureAfterScreenshotSetCreate = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_MalformedScreenshotListing = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderingFailureOnce = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderingPermanentFailure = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementAppearsBeforeFinalListing = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_TrimLocalizationValues = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_VersionAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Url = URL;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Method = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Path = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_UploadId = string | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_UploadBody = RequestInit['body'];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Bytes = Buffer;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_LocalizationCreateData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_LocalizationCreateAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_LocalizationLocale = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CreatedLocalization = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_UpdatedLocalizationId = string | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_UpdatedLocalization = Shared_AppStoreConnectResource | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_LocalizationUpdateData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_LocalizationUpdateAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_StoredAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_UpdatedValue = unknown;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_StoredValue = unknown;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotSetCreateData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotSetCreateAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotDisplayType = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CreatedScreenshotSet = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ListedScreenshotAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ListedDeliveryState = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ListedScreenshotId = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotOutcome = 'COMPLETE' | 'FAILED';

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotPollCount = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotReservationData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotReservationAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotFileName = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotFileSize = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ReservedScreenshotId = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ReservedScreenshot = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CommittedScreenshotId = string | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CommittedScreenshot = Record<string, unknown> | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotCommitData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotCommitAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotChecksum = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotBytes = Buffer | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CommittedScreenshotAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotReorderBody = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ScreenshotReorderData = Record<string, unknown>[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderedScreenshotIds = string[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ExistingScreenshotIds = string[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_FilteredReferenceName = string | null;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_FilteredImages = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetReservationData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetReservationAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetFileName = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetFileSize = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ReservedAssetId = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ReservedAsset = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CommittedAssetId = string | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CommittedAsset = Record<string, unknown> | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CommittedAssetAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PolledAssetId = string | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PolledAsset = Record<string, unknown> | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PolledAssetAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetPollCount = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_AssetOutcome = 'ARCHIVED' | 'FAILED' | 'PREPARE_FOR_SUBMISSION' | 'PROCESSING';

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_IncludedRelationships = string | null;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_IncludesImage = boolean;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_FilterPlacementGroup = string | null;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_FilterPlacementType = string | null;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_FilteredPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ListedPlacementAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_ListedPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_IncludedImageIds = string[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_IncludedPlacementRelationships = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_IncludedImageRelationship = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_IncludedImageData = unknown;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_IncludedImages = Shared_AppStoreConnectResource[] | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementCreateData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementCreateAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementCreateRelationships = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementImageRelationship = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementImageData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementImageId = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementType = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementGroup = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_MaximumPlacementCount = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_MatchingPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_StoredPlacementAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_CreatedPlacement = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementOrderingData = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderingPlacementAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderingPlacementGroup = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_PlacementOrderingRelationships = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderedPlacementRelationship = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderedPlacementData = Record<string, unknown>[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderedPlacementIds = string[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderingPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OtherPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_OrderedPlacements = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_Placement = Shared_AppStoreConnectResource | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_DeletedResourceId = string | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_DeletedCollection = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_InstallAppStoreConnectFake_DeletedResourceIndex = number;

/**
 * Tests - CLI - Integration - App Store Connect - Install Release Fake.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Options = Shared_AppStoreConnectReleaseTestFakeOptions;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Returns = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_State = Shared_AppStoreConnectReleaseTestFakeState;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedCount = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Url = URL;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Method = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Segments = string[];

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_ResourceId = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Route = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Authorization = string | null;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Body = RequestInit['body'];

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Data = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_Attributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_FieldType = string | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_AllowedFields = string[] | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedVersion = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_BuildAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_StateFilter = string[];

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_SubmissionAttributes = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedReviewDetail = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedAttachment = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedSubmissionCount = number;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedSubmissionId = string;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedSubmission = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_CreatedItem = Shared_AppStoreConnectResource;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_ExistingResource = Shared_AppStoreConnectResource | undefined;

export type Tests_Cli_Integration_AppStoreConnect_InstallReleaseFake_ExistingAttributes = Record<string, unknown>;

/**
 * Tests - CLI - Integration - App Store Connect - JSON Response.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_JsonResponse_Data = unknown;

export type Tests_Cli_Integration_AppStoreConnect_JsonResponse_Status = number;

export type Tests_Cli_Integration_AppStoreConnect_JsonResponse_Returns = Response;

/**
 * Tests - CLI - Integration - App Store Connect - Placement Image IDs.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_PlacementImageIds_Resources = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_PlacementImageIds_Returns = string[];

export type Tests_Cli_Integration_AppStoreConnect_PlacementImageIds_Relationships = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_PlacementImageIds_ImageRelationship = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_PlacementImageIds_Image = Record<string, unknown>;

/**
 * Tests - CLI - Integration - App Store Connect - Prepare Screenshot Files.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_PrepareScreenshotFiles_Directory = string;

export type Tests_Cli_Integration_AppStoreConnect_PrepareScreenshotFiles_Images = Buffer[];

export type Tests_Cli_Integration_AppStoreConnect_PrepareScreenshotFiles_Returns = Promise<void>;

export type Tests_Cli_Integration_AppStoreConnect_PrepareScreenshotFiles_FileName = string;

export type Tests_Cli_Integration_AppStoreConnect_PrepareScreenshotFiles_FilePath = string;

/**
 * Tests - CLI - Integration - App Store Connect - Request Data.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_RequestData_Options = RequestInit;

export type Tests_Cli_Integration_AppStoreConnect_RequestData_Returns = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_RequestData_Body = RequestInit['body'];

export type Tests_Cli_Integration_AppStoreConnect_RequestData_Parsed = Record<string, unknown>;

/**
 * Tests - CLI - Integration - App Store Connect - Run Pending Timers Until.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_RunPendingTimersUntil_Settled = () => boolean;

export type Tests_Cli_Integration_AppStoreConnect_RunPendingTimersUntil_Deadline = number;

export type Tests_Cli_Integration_AppStoreConnect_RunPendingTimersUntil_Returns = Promise<void>;

/**
 * Tests - CLI - Integration - App Store Connect - Run With Timers.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_RunWithTimers_Operation<Result> = Promise<Result>;

export type Tests_Cli_Integration_AppStoreConnect_RunWithTimers_Returns<Result> = Promise<Result>;

export type Tests_Cli_Integration_AppStoreConnect_RunWithTimers_Settled = boolean;

/**
 * Tests - CLI - Integration - App Store Connect - Screenshot Checksums.
 *
 * @since 0.39.0
 */
export type Tests_Cli_Integration_AppStoreConnect_ScreenshotChecksums_Resources = Shared_AppStoreConnectResource[];

export type Tests_Cli_Integration_AppStoreConnect_ScreenshotChecksums_Returns = string[];

export type Tests_Cli_Integration_AppStoreConnect_ScreenshotChecksums_Attributes = Record<string, unknown>;

/**
 * Tests - CLI - Integration - App Store Connect - Token Payload.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_TokenPayload_Authorization = string;

export type Tests_Cli_Integration_AppStoreConnect_TokenPayload_Returns = Record<string, unknown>;

export type Tests_Cli_Integration_AppStoreConnect_TokenPayload_PayloadSegment = string | undefined;

/**
 * Tests - CLI - Integration - App Store Connect - Write Release Files.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_AppStoreConnect_WriteReleaseFiles_Root = string;

export type Tests_Cli_Integration_AppStoreConnect_WriteReleaseFiles_Files = Record<string, string>;

export type Tests_Cli_Integration_AppStoreConnect_WriteReleaseFiles_Returns = Promise<void>;

export type Tests_Cli_Integration_AppStoreConnect_WriteReleaseFiles_FilePath = string;
