/**
 * Tests - CLI - Utility - Changelog Lock Step.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_OriginalCwd = string;

export type Tests_Cli_Utility_ChangelogLockStep_SandboxPrefix = string;

export type Tests_Cli_Utility_ChangelogLockStep_SandboxRoot = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_AndroidPackagePath = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_AndroidGradlePath = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_AndroidChangelogPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_ApplePackagePath = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_AppleProjectPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_AppleChangelogPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture_CoreChangelogPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_Fixture = {
  projectDirectory: Tests_Cli_Utility_ChangelogLockStep_Fixture_ProjectDirectory;
  changelogDirectory: Tests_Cli_Utility_ChangelogLockStep_Fixture_ChangelogDirectory;
  androidPackagePath: Tests_Cli_Utility_ChangelogLockStep_Fixture_AndroidPackagePath;
  androidGradlePath: Tests_Cli_Utility_ChangelogLockStep_Fixture_AndroidGradlePath;
  androidChangelogPath: Tests_Cli_Utility_ChangelogLockStep_Fixture_AndroidChangelogPath;
  applePackagePath: Tests_Cli_Utility_ChangelogLockStep_Fixture_ApplePackagePath;
  appleProjectPath: Tests_Cli_Utility_ChangelogLockStep_Fixture_AppleProjectPath;
  appleChangelogPath: Tests_Cli_Utility_ChangelogLockStep_Fixture_AppleChangelogPath;
  coreChangelogPath: Tests_Cli_Utility_ChangelogLockStep_Fixture_CoreChangelogPath;
};

export type Tests_Cli_Utility_ChangelogLockStep_AndroidPackage = Record<string, unknown>;

export type Tests_Cli_Utility_ChangelogLockStep_ApplePackage = Record<string, unknown>;

export type Tests_Cli_Utility_ChangelogLockStep_AndroidGradle = string;

export type Tests_Cli_Utility_ChangelogLockStep_AppleProject = string;

export type Tests_Cli_Utility_ChangelogLockStep_AndroidChangelog = string;

export type Tests_Cli_Utility_ChangelogLockStep_AppleChangelog = string;

export type Tests_Cli_Utility_ChangelogLockStep_CoreChangelog = string;

export type Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidGradle = string;

export type Tests_Cli_Utility_ChangelogLockStep_BeforeAppleProject = string;

export type Tests_Cli_Utility_ChangelogLockStep_OriginalStdoutWrite = typeof process.stdout.write;

export type Tests_Cli_Utility_ChangelogLockStep_CapturedOutput = string;

export type Tests_Cli_Utility_ChangelogLockStep_PlainOutput = string;

export type Tests_Cli_Utility_ChangelogLockStep_BeforeAppleChangelog = string;

export type Tests_Cli_Utility_ChangelogLockStep_AfterEntries = string[];

export type Tests_Cli_Utility_ChangelogLockStep_BeforeAndroidChangelog = string;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Advances Every Native App And Its Current Heading When Folding.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_AdvancesEveryNativeAppAndItsCurrentHeadingWhenFolding_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Keeps A Single Native App On Its Own Entry Count.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_KeepsASingleNativeAppOnItsOwnEntryCount_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Keeps Per Workspace Builds When Lock Step Versioning Is Off.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_KeepsPerWorkspaceBuildsWhenLockStepVersioningIsOff_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Leaves Every Native Build Alone When Folding With The Build Bump Disabled.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_LeavesEveryNativeBuildAloneWhenFoldingWithTheBuildBumpDisabled_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Moves A Native App With No Entries To The Shared Build.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_MovesANativeAppWithNoEntriesToTheSharedBuild_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Moves Every Native App By One When Only A Package Has Entries.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_MovesEveryNativeAppByOneWhenOnlyAPackageHasEntries_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Moves Every Native App To The Build Driven By The Largest Entry Count.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_MovesEveryNativeAppToTheBuildDrivenByTheLargestEntryCount_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Shows Each Native App's Own Build In The Summary When Lock-step Versioning Is Off.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_ShowsEachNativeAppSOwnBuildInTheSummaryWhenLockStepVersioningIsOff_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Shows The Resulting Builds In The Dry Run Summary Without Writing.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_ShowsTheResultingBuildsInTheDryRunSummaryWithoutWriting_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Stops A Fold Before Writing When Native Builds Differ.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_StopsAFoldBeforeWritingWhenNativeBuildsDiffer_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - CliUtilityChangelog.run Lock-step Native Builds - Stops Before Writing When Native Builds Differ.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CliUtilityChangelogRunLockStepNativeBuilds_StopsBeforeWritingWhenNativeBuildsDiffer_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Lock Step - Create Fixture.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_SandboxRoot = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_FixtureName = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_LockStepVersioning = boolean;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_IncludeAndroid = boolean;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AndroidBuild = number;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AppleBuild = number;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Returns = Promise<Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture>;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AndroidDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_AppleDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_CoreDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Workspaces = Record<string, Record<string, string>>;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AndroidPackagePath = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AndroidGradlePath = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AndroidChangelogPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_ApplePackagePath = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AppleProjectPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AppleChangelogPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_CoreChangelogPath = string;

export type Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture = {
  projectDirectory: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_ProjectDirectory;
  changelogDirectory: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_ChangelogDirectory;
  androidPackagePath: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AndroidPackagePath;
  androidGradlePath: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AndroidGradlePath;
  androidChangelogPath: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AndroidChangelogPath;
  applePackagePath: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_ApplePackagePath;
  appleProjectPath: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AppleProjectPath;
  appleChangelogPath: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_AppleChangelogPath;
  coreChangelogPath: Tests_Cli_Utility_ChangelogLockStep_CreateFixture_Fixture_CoreChangelogPath;
};

/**
 * Tests - CLI - Utility - Changelog Lock Step - Write Entries.
 *
 * @since 0.55.0
 */
export type Tests_Cli_Utility_ChangelogLockStep_WriteEntries_ChangelogDirectory = string;

export type Tests_Cli_Utility_ChangelogLockStep_WriteEntries_PackageName = string;

export type Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Bump = 'major' | 'minor' | 'patch';

export type Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Count = number;

export type Tests_Cli_Utility_ChangelogLockStep_WriteEntries_Returns = Promise<void>;

export type Tests_Cli_Utility_ChangelogLockStep_WriteEntries_EntryPaths = string[];
