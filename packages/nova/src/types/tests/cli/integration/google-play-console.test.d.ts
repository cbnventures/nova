import type {
  MockInstance,
  vi,
} from 'vitest';

import type {
  Shared_AndroidBundleInspection,
  Shared_GooglePlayConsoleBuildOptions,
  Shared_GooglePlayConsoleResource,
  Shared_GooglePlayConsoleTestFakeOptions,
  Shared_GooglePlayConsoleTestFakeState,
} from '../../../shared.d.ts';

/**
 * Tests - CLI - Integration - Google Play Console - Capture Output.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CaptureOutput_Returns = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CaptureOutput_Chunks = string[];

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_OriginalCwd = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_SandboxRoot = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_ProjectRoot = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_AndroidRoot = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_MetadataRoot = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_DefaultBundlePath = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_GradleUserHome = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_KeystorePath = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_SigningKeys = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_Options = Shared_GooglePlayConsoleBuildOptions;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Builds Through The Adapter And Verifies The Signed Bundle.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildBuildsThroughTheAdapterAndVerifiesTheSignedBundle_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Dry Run Makes No Subprocess Or Network Calls.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildDryRunMakesNoSubprocessOrNetworkCalls_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Fails Non Interactively Naming Only The Missing Keys.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildFailsNonInteractivelyNamingOnlyTheMissingKeys_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Asks Before Opening An Edit And Finishes Locally When Declined.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Text = string;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Prompt = string;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Compares The Version Code And Deletes Its Edit.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanComparesTheVersionCodeAndDeletesItsEdit_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanComparesTheVersionCodeAndDeletesItsEdit_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Deletes Its Edit When Listing Tracks Fails.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanDeletesItsEditWhenListingTracksFails_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Fails Before Any Build When The Version Code Is Too Low.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanFailsBeforeAnyBuildWhenTheVersionCodeIsTooLow_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Rejects A Version Code That Is Not Strictly Higher.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanRejectsAVersionCodeThatIsNotStrictlyHigher_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Reports A Failed Cleanup Without Claiming The Edit Was Deleted.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanReportsAFailedCleanupWithoutClaimingTheEditWasDeleted_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanReportsAFailedCleanupWithoutClaimingTheEditWasDeleted_Text = string;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Shows Signing Keys And Sources Without Values.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanShowsSigningKeysAndSourcesWithoutValues_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanShowsSigningKeysAndSourcesWithoutValues_Text = string;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Plan Skips The Google Play Check In Non Interactive Mode Without The Opt In Flag.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Output = string[];

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Prompts For Missing Passwords With Masked Input.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_PromptTypes = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_BuildEnvironment = (Record<string, string> | undefined)[];

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Rejects An Application Identifier Mismatch.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsAnApplicationIdentifierMismatch_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Rejects An Unsigned Bundle.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsAnUnsignedBundle_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Rejects The Opt In Flag Without Plan.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsTheOptInFlagWithoutPlan_TokenSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Uses The Build Number Flag In The Release Name.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesTheBuildNumberFlagInTheReleaseName_Output = string[];

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Uses The Per App Override Without Prompting.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesThePerAppOverrideWithoutPrompting_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesThePerAppOverrideWithoutPrompting_BuildEnvironment = (Record<string, string> | undefined)[];

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Build Verifies An Existing Bundle Without Building.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildVerifiesAnExistingBundleWithoutBuilding_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Deletes The Edit When Any Step After Creating It Fails.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenAnyStepAfterCreatingItFails_FailingSteps = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenAnyStepAfterCreatingItFails_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Deletes The Edit When Reading The Bundle Fails After The Edit Is Created.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenReadingTheBundleFailsAfterTheEditIsCreated_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Dry Run Makes No Authentication Network Or Subprocess Calls.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDryRunMakesNoAuthenticationNetworkOrSubprocessCalls_TokenSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Limits Release Notes To The Selected Locales.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadLimitsReleaseNotesToTheSelectedLocales_Fake = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadLimitsReleaseNotesToTheSelectedLocales_TrackBody = string;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Plan Compares With Google Play Without Committing.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Fake = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Text = string;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Plan Deletes Its Edit When The Version Code Is Not Higher.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanDeletesItsEditWhenTheVersionCodeIsNotHigher_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Plan Reports A Failed Cleanup Without A Success Line.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanReportsAFailedCleanupWithoutASuccessLine_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanReportsAFailedCleanupWithoutASuccessLine_Text = string;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Plan Skips The Google Play Check In Non Interactive Mode Without The Opt In Flag.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_TokenSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Text = string;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Refuses To Replace An Active Rollout In Non Interactive Mode.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRefusesToReplaceAnActiveRolloutInNonInteractiveMode_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Rejects An Application Identifier Mismatch Before Any Request.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnApplicationIdentifierMismatchBeforeAnyRequest_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Rejects An Invalid Track.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnInvalidTrack_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Rejects An Unsigned Bundle Before Any Request.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnUnsignedBundleBeforeAnyRequest_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Rejects A Version Code That Is Not Strictly Higher.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAVersionCodeThatIsNotStrictlyHigher_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Rejects A Version Name Mismatch Before Any Request.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAVersionNameMismatchBeforeAnyRequest_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Rejects Plan Combined With Dry Run.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsPlanCombinedWithDryRun_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Replaces A Halted Rollout Only After Interactive Confirmation.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_Tracks = Shared_GooglePlayConsoleResource[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_DeclinedFake = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_ConfirmedFake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Reports The Edit As Deleted Only After The Delete Succeeds.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_InfoSpy = MockInstance<(...message: unknown[]) => void>;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_Fake = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_DeleteIndex = number;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_SuccessIndex = number;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Requires Release Notes For Every Selected Locale.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRequiresReleaseNotesForEverySelectedLocale_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Requires Yes In Non Interactive Mode.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRequiresYesInNonInteractiveMode_Fake = Shared_GooglePlayConsoleTestFakeState;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Uploads The Bundle To The Selected Track And Commits The Edit.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadUploadsTheBundleToTheSelectedTrackAndCommitsTheEdit_Fake = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadUploadsTheBundleToTheSelectedTrackAndCommitsTheEdit_TrackBody = unknown;

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console - Upload Warns With The Edit Identifier When The Cleanup Delete Fails And Keeps The Original Error.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Output = string[];

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Fake = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Text = string;

/**
 * Tests - CLI - Integration - Google Play Console - Install Play Fake.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Options = Shared_GooglePlayConsoleTestFakeOptions;

export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Returns = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_State = Shared_GooglePlayConsoleTestFakeState;

export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Url = URL;

export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Init = RequestInit;

export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Path = string;

export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Event = string;

export type Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Body = unknown;

/**
 * Tests - CLI - Integration - Google Play Console - Production Tracks.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_VersionCode = number;

export type Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_Returns = Shared_GooglePlayConsoleResource[];

/**
 * Tests - CLI - Integration - Google Play Console - Prompts.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_Prompts_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Integration_GooglePlayConsole_Prompts_MockModule = Readonly<{
  default: Tests_Cli_Integration_GooglePlayConsole_Prompts_MockModule_Default;
}>;

/**
 * Tests - CLI - Integration - Google Play Console - Stub Android Tools.
 *
 * @since 0.59.0
 */
export type Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Inspection = Partial<Shared_AndroidBundleInspection>;

export type Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Returns = void;

export type Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_BundleDirectory = string;
