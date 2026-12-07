import type { Shared_CargoManifestPlan } from '../../../../shared.d.ts';

/**
 * Tests - CLI - Scaffold - Package - Rust - Run.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_OriginalCwd = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_SandboxRoot = string;

/**
 * Tests - CLI - Scaffold - Package - Rust - Run - Adds A Bindings Workspace.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_ProjectDirectory = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_WorkspaceDirectory = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson_Version = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson_Scripts = Record<string, string | undefined>;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson = {
  version: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson_Version;
  scripts: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_PackageJson_Scripts;
};

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_WorkspaceManifest = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_FfiManifest = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_FfiLibrary = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_UniffiConfig = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_Toolchain = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_CargoPlan = Shared_CargoManifestPlan | undefined;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsABindingsWorkspace_ScriptNames = string[];

/**
 * Tests - CLI - Scaffold - Package - Rust - Run - Adds A Plain Workspace.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_ProjectDirectory = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_WorkspaceDirectory = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfigPath = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson_Name = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson_Version = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson_Scripts = Record<string, string>;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson = {
  name: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson_Name;
  version: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson_Version;
  scripts: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_PackageJson_Scripts;
};

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_WorkspaceManifest = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_Toolchain = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_CargoPlan = Shared_CargoManifestPlan | undefined;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Project_Platform = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Project_Platforms = Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Project_Platform[];

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Project = {
  platforms: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Project_Platforms;
};

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace_Name = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace_Role = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace_Policy = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace = {
  name: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace_Name;
  role: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace_Role;
  policy: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace_Policy;
};

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspaces = Record<string, Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspace>;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig = {
  project: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Project;
  workspaces: Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_NovaConfig_Workspaces;
};

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_AddsAPlainWorkspace_ScriptNames = string[];

/**
 * Tests - CLI - Scaffold - Package - Rust - Run - Create Project.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_ProjectDirectory = string;

export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_CreateProject_Returns = Promise<void>;

/**
 * Tests - CLI - Scaffold - Package - Rust - Run - Refuses A Leading Digit.
 *
 * @since 0.60.0
 */
export type Tests_Cli_Scaffold_Package_Rust_CliScaffoldPackageRustRun_RefusesALeadingDigit_ProjectDirectory = string;
