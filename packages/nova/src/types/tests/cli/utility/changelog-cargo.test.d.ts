import type { vi } from 'vitest';

/**
 * Tests - CLI - Utility - Changelog Cargo.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Utility_ChangelogCargo_OriginalCwd = string;

export type Tests_Cli_Utility_ChangelogCargo_TemporaryPrefix = string;

export type Tests_Cli_Utility_ChangelogCargo_SandboxRoot = string;

export type Tests_Cli_Utility_ChangelogCargo_WorkspaceDirectory = string;

export type Tests_Cli_Utility_ChangelogCargo_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogCargo_CargoVersion = string;

export type Tests_Cli_Utility_ChangelogCargo_UpdatedPackage = Record<string, unknown>;

export type Tests_Cli_Utility_ChangelogCargo_UpdatedManifest = string;

export type Tests_Cli_Utility_ChangelogCargo_UpdatedLock = string;

export type Tests_Cli_Utility_ChangelogCargo_ManifestContent = string;

export type Tests_Cli_Utility_ChangelogCargo_LockContent = string;

export type Tests_Cli_Utility_ChangelogCargo_AppDirectory = string;

export type Tests_Cli_Utility_ChangelogCargo_UpdatedAppPackage = Record<string, unknown>;

/**
 * Tests - CLI - Utility - Changelog Cargo - Prompts.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Utility_ChangelogCargo_Prompts_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Cli_Utility_ChangelogCargo_Prompts_MockModule = Readonly<{
  default: Tests_Cli_Utility_ChangelogCargo_Prompts_MockModule_Default;
}>;

/**
 * Tests - CLI - Utility - Changelog Cargo - Run Cargo Releases.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Cargo - Run Cargo Releases - Moves Cargo Toml And The Local Cargo Lock Entry With The Release.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_MovesCargoTomlAndTheLocalCargoLockEntryWithTheRelease_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Cargo - Run Cargo Releases - Rechecks Cargo After Confirmation And Writes Nothing When It Changed Meanwhile.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_RechecksCargoAfterConfirmationAndWritesNothingWhenItChangedMeanwhile_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Cargo - Run Cargo Releases - Stops Before Writing Anything When Cargo Toml Has Drifted From Package Json.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_StopsBeforeWritingAnythingWhenCargoTomlHasDriftedFromPackageJson_Returns = void;

/**
 * Tests - CLI - Utility - Changelog Cargo - Run Cargo Releases - Write Project.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_ProjectDirectory = string;

export type Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_CargoVersion = string;

export type Tests_Cli_Utility_ChangelogCargo_RunCargoReleases_WriteProject_Returns = Promise<void>;
