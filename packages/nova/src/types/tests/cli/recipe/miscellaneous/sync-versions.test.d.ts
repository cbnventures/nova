import type { vi } from 'vitest';

import type { Toolkit_Logger_Runner_Customize_Returns } from '../../../../toolkit/logger.d.ts';

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_OriginalCwd = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_TemporaryPrefix = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_SandboxRoot = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_GradleContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_XcodeGenContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_PbxprojContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_CargoManifest = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_CargoLock = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_WorkspaceDirectory = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_ProjectDirectory = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingGradleContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingXcodeGenContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_TestBuildGradleContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_TestBuildXcodeGenContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_BackupNames = string[];

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_MatchingPbxprojContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_MixedGradleContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_VariablePbxprojContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_PinnedCargoManifest = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_FlavoredGradleContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_InlineGradleContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_FlowMapXcodeGenContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_CommentedGradleContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_QuotedPbxprojContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_BlockScalarXcodeGenContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_ShellScriptPbxprojContent = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_ConditionalPbxprojContent = string;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Aligns Cargo Android And Xcode Gen Versions Without Touching Build Numbers.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_AlignsCargoAndroidAndXcodeGenVersionsWithoutTouchingBuildNumbers_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Aligns Every MARKETING VERSION In A Checked In Xcode Project.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_AlignsEveryMARKETINGVERSIONInACheckedInXcodeProject_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Ignores Setting Text Inside An Xcode Project String.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_IgnoresSettingTextInsideAnXcodeProjectString_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Ignores Setting Text Inside A Project Spec Block Scalar.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_IgnoresSettingTextInsideAProjectSpecBlockScalar_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Ignores Version Names Inside Block Comments.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_IgnoresVersionNamesInsideBlockComments_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Keeps A Backup Of Each Rewritten File Unless Replace File Is Set.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsABackupOfEachRewrittenFileUnlessReplaceFileIsSet_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Keeps A CalVer Test Build Version And Rewrites A CalVer Version From A Future Period.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CurrentDate = Date;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CalverYear = number;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_CalverMonth = number;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_PackageVersion = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_TestBuildVersion = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_FutureVersion = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsACalVerTestBuildVersionAndRewritesACalVerVersionFromAFuturePeriod_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Keeps Android And Xcode Gen Test Build Versions That Are Ahead Of Package Json.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Debug = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Dev = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Info = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Warn = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Error = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock = {
  debug: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Debug;
  dev: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Dev;
  info: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Info;
  warn: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Warn;
  error: Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_CustomizedLoggerMock_Error;
};

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_LoggerCustomizeReturn = Toolkit_Logger_Runner_Customize_Returns;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_InfoMessages = string[];

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsAndroidAndXcodeGenTestBuildVersionsThatAreAheadOfPackageJson_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Keeps The Quotes On A Quoted Xcode Project Version.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_KeepsTheQuotesOnAQuotedXcodeProjectVersion_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Leaves Android And Xcode Gen Versions That Already Match Package Json Unchanged.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_LeavesAndroidAndXcodeGenVersionsThatAlreadyMatchPackageJsonUnchanged_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Previews Changes In A Dry Run Without Writing.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_PreviewsChangesInADryRunWithoutWriting_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Refuses A Conditional Xcode Project Version Key.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_RefusesAConditionalXcodeProjectVersionKey_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Refuses A Flavor Version Name Set From An Expression.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_RefusesAFlavorVersionNameSetFromAnExpression_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Refuses A Flow Map Release Override In The Project Spec.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_RefusesAFlowMapReleaseOverrideInTheProjectSpec_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Refuses A One Line Version Name Override.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_RefusesAOneLineVersionNameOverride_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Refuses Versions It Cannot Align Safely And Leaves Those Files Unchanged.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_RefusesVersionsItCannotAlignSafelyAndLeavesThoseFilesUnchanged_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Rewrites Android And Xcode Gen Versions That Are Ahead Of Package Json But Are Not Test Build Versions.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_RewritesAndroidAndXcodeGenVersionsThatAreAheadOfPackageJsonButAreNotTestBuildVersions_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Rewrites Xcode Projects That Mix A Test Build Version With The Package Json Version.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_RewritesXcodeProjectsThatMixATestBuildVersionWithThePackageJsonVersion_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Skips Every File When The Recipe Is Disabled.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_SkipsEveryFileWhenTheRecipeIsDisabled_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Skips Freezable Workspaces.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_SkipsFreezableWorkspaces_Returns = void;

/**
 * Tests - CLI - Recipe - Miscellaneous - Sync Versions - Run - Write Project.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_ProjectDirectory = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Policy = 'trackable' | 'freezable';

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_IsEnabled = boolean;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_VersionStrategy = 'semver' | 'calver';

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_PackageVersion = string;

export type Tests_Cli_Recipe_Miscellaneous_SyncVersions_Run_WriteProject_Returns = Promise<string>;
