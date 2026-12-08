import type { Shared_ChangelogOptions } from '../../../shared.d.ts';

/**
 * Tests - CLI - Utility - Changelog Test Build.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_OriginalCwd = string;

export type Tests_Cli_Utility_ChangelogTestBuild_SandboxPrefix = string;

export type Tests_Cli_Utility_ChangelogTestBuild_SandboxRoot = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_AndroidPackagePath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_AndroidGradlePath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_AndroidChangelogPath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_ApplePackagePath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_AppleProjectPath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture_AppleChangelogPath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_Fixture = {
  projectDirectory: Tests_Cli_Utility_ChangelogTestBuild_Fixture_ProjectDirectory;
  changelogDirectory: Tests_Cli_Utility_ChangelogTestBuild_Fixture_ChangelogDirectory;
  androidPackagePath: Tests_Cli_Utility_ChangelogTestBuild_Fixture_AndroidPackagePath;
  androidGradlePath: Tests_Cli_Utility_ChangelogTestBuild_Fixture_AndroidGradlePath;
  androidChangelogPath: Tests_Cli_Utility_ChangelogTestBuild_Fixture_AndroidChangelogPath;
  applePackagePath: Tests_Cli_Utility_ChangelogTestBuild_Fixture_ApplePackagePath;
  appleProjectPath: Tests_Cli_Utility_ChangelogTestBuild_Fixture_AppleProjectPath;
  appleChangelogPath: Tests_Cli_Utility_ChangelogTestBuild_Fixture_AppleChangelogPath;
};

export type Tests_Cli_Utility_ChangelogTestBuild_EntryPath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_BeforeEntry = string;

export type Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidPackage = string;

export type Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidChangelog = string;

export type Tests_Cli_Utility_ChangelogTestBuild_BeforeApplePackage = string;

export type Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleChangelog = string;

export type Tests_Cli_Utility_ChangelogTestBuild_AndroidGradle = string;

export type Tests_Cli_Utility_ChangelogTestBuild_AppleProject = string;

export type Tests_Cli_Utility_ChangelogTestBuild_AfterEntries = string[];

export type Tests_Cli_Utility_ChangelogTestBuild_BeforeAppleProject = string;

export type Tests_Cli_Utility_ChangelogTestBuild_BeforeAndroidGradle = string;

export type Tests_Cli_Utility_ChangelogTestBuild_ErrorOutput = string;

export type Tests_Cli_Utility_ChangelogTestBuild_OriginalStdoutWrite = typeof process.stdout.write;

export type Tests_Cli_Utility_ChangelogTestBuild_CapturedOutput = string;

export type Tests_Cli_Utility_ChangelogTestBuild_PlainOutput = string;

export type Tests_Cli_Utility_ChangelogTestBuild_TestBuildFixture = Tests_Cli_Utility_ChangelogTestBuild_Fixture;

export type Tests_Cli_Utility_ChangelogTestBuild_TestBuildErrorOutput = string;

export type Tests_Cli_Utility_ChangelogTestBuild_AndroidPackage = Record<string, unknown>;

export type Tests_Cli_Utility_ChangelogTestBuild_ApplePackage = Record<string, unknown>;

export type Tests_Cli_Utility_ChangelogTestBuild_AndroidChangelog = string;

export type Tests_Cli_Utility_ChangelogTestBuild_AppleChangelog = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CalendarYear = number;

export type Tests_Cli_Utility_ChangelogTestBuild_CalendarMonth = number;

export type Tests_Cli_Utility_ChangelogTestBuild_CalendarVersion = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CalendarNextVersion = string;

export type Tests_Cli_Utility_ChangelogTestBuild_MalformedVersions = string[];

export type Tests_Cli_Utility_ChangelogTestBuild_ReleaseFixture = Tests_Cli_Utility_ChangelogTestBuild_Fixture;

export type Tests_Cli_Utility_ChangelogTestBuild_FoldFixture = Tests_Cli_Utility_ChangelogTestBuild_Fixture;

export type Tests_Cli_Utility_ChangelogTestBuild_ReleaseErrorOutput = string;

export type Tests_Cli_Utility_ChangelogTestBuild_FoldErrorOutput = string;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Moves Both Native Apps To The Upcoming Version And One Shared Build.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_MovesBothNativeAppsToTheUpcomingVersionAndOneSharedBuild_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Moves Mismatched Lock Step Builds To One Build Above The Highest.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_MovesMismatchedLockStepBuildsToOneBuildAboveTheHighest_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Raises Only Native Apps With Pending Entries When Lock Step Versioning Is Off.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_RaisesOnlyNativeAppsWithPendingEntriesWhenLockStepVersioningIsOff_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Raises Only The Android App When The Project Has No Apple Version File.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_RaisesOnlyTheAndroidAppWhenTheProjectHasNoAppleVersionFile_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Raises Only The Apple App When The Project Has No Android Version File.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_RaisesOnlyTheAppleAppWhenTheProjectHasNoAndroidVersionFile_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Raises The Build Again On A Repeat Test Build.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_RaisesTheBuildAgainOnARepeatTestBuild_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Releases After Two Test Builds With A Higher Build.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_ReleasesAfterTwoTestBuildsWithAHigherBuild_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Releases When The Native Version Sits Between Package.json And The Release Version.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_ReleasesWhenTheNativeVersionSitsBetweenPackageJsonAndTheReleaseVersion_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Runs A Calendar Version Test Build And Then A Release.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_RunsACalendarVersionTestBuildAndThenARelease_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Shows The Plan In A Dry Run Without Writing.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_ShowsThePlanInADryRunWithoutWriting_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops A Fold After A Test Build Unless The Build Bump Is Disabled.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsAFoldAfterATestBuildUnlessTheBuildBumpIsDisabled_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops A Release A Fold And A Test Build On Malformed Native Versions.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsAReleaseAFoldAndATestBuildOnMalformedNativeVersions_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops A Release When Native Versions Are Ahead Of The Release Version.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsAReleaseWhenNativeVersionsAreAheadOfTheReleaseVersion_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops A Release When Native Versions Are Below Package.json.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsAReleaseWhenNativeVersionsAreBelowPackageJson_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops When A Native Manifest Sets Only One Of The Version And Build Fields.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsWhenANativeManifestSetsOnlyOneOfTheVersionAndBuildFields_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops When A Native Version Is Ahead Of The Test Build Version.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsWhenANativeVersionIsAheadOfTheTestBuildVersion_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops When A Test Build Would Pass The Android Build Number Limit.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsWhenATestBuildWouldPassTheAndroidBuildNumberLimit_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops When Lock Step Versioning Is Off And No Native App Has Pending Entries.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsWhenLockStepVersioningIsOffAndNoNativeAppHasPendingEntries_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops When No Entries Are Pending And No Version Is Given.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsWhenNoEntriesArePendingAndNoVersionIsGiven_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops When No Native App Workspace Exists.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsWhenNoNativeAppWorkspaceExists_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Stops When The Version Is Not Above Package.json.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_StopsWhenTheVersionIsNotAbovePackageJson_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - CliUtilityChangelog.run Test Build - Uses Version When No Changelog Entries Are Pending.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CliUtilityChangelogRunTestBuild_UsesVersionWhenNoChangelogEntriesArePending_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Test Build - Create Fixture.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_SandboxRoot = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_FixtureName = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_LockStepVersioning = boolean;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_IncludeNative = boolean;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_VersionStrategy = 'semver' | 'calver';

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_PackageVersion = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_NativeVersion = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AndroidBuild = number;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AppleBuild = number;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Returns = Promise<Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture>;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AndroidDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_AppleDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_CoreDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Workspaces = Record<string, Record<string, string>>;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_HeadingDate = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AndroidPackagePath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AndroidGradlePath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AndroidChangelogPath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_ApplePackagePath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AppleProjectPath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AppleChangelogPath = string;

export type Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture = {
  projectDirectory: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_ProjectDirectory;
  changelogDirectory: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_ChangelogDirectory;
  androidPackagePath: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AndroidPackagePath;
  androidGradlePath: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AndroidGradlePath;
  androidChangelogPath: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AndroidChangelogPath;
  applePackagePath: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_ApplePackagePath;
  appleProjectPath: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AppleProjectPath;
  appleChangelogPath: Tests_Cli_Utility_ChangelogTestBuild_CreateFixture_Fixture_AppleChangelogPath;
};

/**
 * Tests - CLI - Utility - Changelog Test Build - Run And Capture Errors.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Options = Shared_ChangelogOptions;

export type Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_Returns = Promise<string>;

export type Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_OriginalStderrWrite = typeof process.stderr.write;

export type Tests_Cli_Utility_ChangelogTestBuild_RunAndCaptureErrors_CapturedErrors = string;

/**
 * Tests - CLI - Utility - Changelog Test Build - Write Entry.
 *
 * @since 0.61.0
 */
export type Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_PackageName = string;

export type Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Bump = 'major' | 'minor' | 'patch' | undefined;

export type Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_Returns = Promise<string>;

export type Tests_Cli_Utility_ChangelogTestBuild_WriteEntry_EntryPath = string;
