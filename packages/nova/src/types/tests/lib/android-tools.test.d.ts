import type { vi } from 'vitest';

import type {
  Shared_AndroidBundleInspection,
  Shared_AndroidToolsExecuteOptions,
  Shared_AndroidToolsExecution,
  Shared_AndroidToolsTestSandbox,
  Shared_AndroidUploadSigning,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Android Tools - Fake Execution.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_FakeExecution_Stdout = string;

export type Tests_Lib_AndroidTools_FakeExecution_Stderr = string;

export type Tests_Lib_AndroidTools_FakeExecution_ExitCode = number;

export type Tests_Lib_AndroidTools_FakeExecution_Returns = Promise<Shared_AndroidToolsExecution>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Build Release Bundle - Fails When Gradle Fails.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_FailsWhenGradleFails_WorkspaceDirectory = string;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Build Release Bundle - Runs The Release Bundle Task Through The Wrapper.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_ExecuteSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_BundlePath = string;

export type Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_ExecuteCall = [string, string[], Shared_AndroidToolsExecuteOptions] | undefined;

export type Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_CommandArguments = string[];

/**
 * Tests - Lib - Android Tools - Lib Android Tools Execute - Captures Output And Exit Code From A Child Process.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsExecute_CapturesOutputAndExitCodeFromAChildProcess_Execution = Shared_AndroidToolsExecution;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Execute - Passes Extra Environment Values To The Child.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsExecute_PassesExtraEnvironmentValuesToTheChild_Execution = Shared_AndroidToolsExecution;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Execute - Rejects When The Command Cannot Start.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsExecute_RejectsWhenTheCommandCannotStart_MissingCommand = string;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Inspect Bundle - Accepts A Fully Signed Bundle With A Self Signed Upload Key.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAFullySignedBundleWithASelfSignedUploadKey_JarsignerOutput = string;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAFullySignedBundleWithASelfSignedUploadKey_Result = Shared_AndroidBundleInspection;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_EntryNames = string[];

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_JarsignerOutput = string;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_Result = Shared_AndroidBundleInspection;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Inspect Bundle - Explains A Bundletool Failure.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ExplainsABundletoolFailure_ExecuteSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Inspect Bundle - Reads The Manifest Values And Signature Through The Adapter.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_Invocations = string[];

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_ExecuteSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_Result = Shared_AndroidBundleInspection;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Inspect Bundle - Rejects An Invalid Version Code.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAnInvalidVersionCode_ExecuteSpy = ReturnType<typeof vi['spyOn']>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Inspect Bundle - Rejects A Partially Unsigned Bundle.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_ListedOnly = string;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_WarnedOnly = string;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Outputs_ExitCode = number;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Outputs_Text = string;

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Outputs = {
  exitCode: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Outputs_ExitCode;
  text: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Outputs_Text;
}[];

export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Result = Shared_AndroidBundleInspection;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Inspect Bundle - Reports An Unsigned Bundle.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReportsAnUnsignedBundle_Result = Shared_AndroidBundleInspection;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Parse Gradle Properties - Accepts Equals Colon And Whitespace Separators.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_AcceptsEqualsColonAndWhitespaceSeparators_Properties = Map<string, string>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Parse Gradle Properties - Decodes Character Escapes In Keys And Values.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_DecodesCharacterEscapesInKeysAndValues_Properties = Map<string, string>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Parse Gradle Properties - Joins Continuation Lines And Keeps Escaped Trailing Backslashes.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_JoinsContinuationLinesAndKeepsEscapedTrailingBackslashes_Properties = Map<string, string>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Parse Gradle Properties - Rejects A Malformed Unicode Escape.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_RejectsAMalformedUnicodeEscape_Content = string;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Parse Gradle Properties - Skips Hash And Exclamation Comments.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_SkipsHashAndExclamationComments_Properties = Map<string, string>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Parse Gradle Properties - Unescapes A Windows Keystore Path.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_UnescapesAWindowsKeystorePath_Properties = Map<string, string>;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Resolve Upload Signing - Falls Back To The Account Level Keys.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_FallsBackToTheAccountLevelKeys_Sandbox = Shared_AndroidToolsTestSandbox;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_FallsBackToTheAccountLevelKeys_Result = Shared_AndroidUploadSigning;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Resolve Upload Signing - Lets A Blank Gradle Property Fall Back To The Plain Environment Variable.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_LetsABlankGradlePropertyFallBackToThePlainEnvironmentVariable_Sandbox = Shared_AndroidToolsTestSandbox;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_LetsABlankGradlePropertyFallBackToThePlainEnvironmentVariable_Result = Shared_AndroidUploadSigning;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Resolve Upload Signing - Never Returns Password Values.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Sandbox = Shared_AndroidToolsTestSandbox;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Result = Shared_AndroidUploadSigning;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Serialized = string;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Resolve Upload Signing - Prefers The Per App Override Over The Account Level Key.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_PrefersThePerAppOverrideOverTheAccountLevelKey_Sandbox = Shared_AndroidToolsTestSandbox;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_PrefersThePerAppOverrideOverTheAccountLevelKey_Result = Shared_AndroidUploadSigning;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Resolve Upload Signing - Reads Gradle Project Environment Variables Before Every Properties File.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleProjectEnvironmentVariablesBeforeEveryPropertiesFile_Sandbox = Shared_AndroidToolsTestSandbox;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleProjectEnvironmentVariablesBeforeEveryPropertiesFile_Result = Shared_AndroidUploadSigning;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Resolve Upload Signing - Reads Gradle User Home Before Project Properties And Environment.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleUserHomeBeforeProjectPropertiesAndEnvironment_Sandbox = Shared_AndroidToolsTestSandbox;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleUserHomeBeforeProjectPropertiesAndEnvironment_Result = Shared_AndroidUploadSigning;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Resolve Upload Signing - Reads Project Properties Before Environment Variables.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsProjectPropertiesBeforeEnvironmentVariables_Sandbox = Shared_AndroidToolsTestSandbox;

export type Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsProjectPropertiesBeforeEnvironmentVariables_Result = Shared_AndroidUploadSigning;

/**
 * Tests - Lib - Android Tools - Lib Android Tools Upload Signing Prefix - Upper Snake Cases The Application Identifier.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_LibAndroidToolsUploadSigningPrefix_UpperSnakeCasesTheApplicationIdentifier_Result = string;

/**
 * Tests - Lib - Android Tools - Prepare Sandbox.
 *
 * @since 0.59.0
 */
export type Tests_Lib_AndroidTools_PrepareSandbox_UserHomeProperties = string[];

export type Tests_Lib_AndroidTools_PrepareSandbox_ProjectProperties = string[];

export type Tests_Lib_AndroidTools_PrepareSandbox_Returns = Promise<Shared_AndroidToolsTestSandbox>;

export type Tests_Lib_AndroidTools_PrepareSandbox_Root = string;

export type Tests_Lib_AndroidTools_PrepareSandbox_GradleUserHome = string;

export type Tests_Lib_AndroidTools_PrepareSandbox_WorkspaceDirectory = string;
