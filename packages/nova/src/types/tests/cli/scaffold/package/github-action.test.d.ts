/**
 * Tests - CLI - Scaffold - Package - GitHub Action - CLI Scaffold Package GitHub Action.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_OriginalCwd = string;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_SandboxRoot = string;

/**
 * Tests - CLI - Scaffold - Package - GitHub Action - CLI Scaffold Package GitHub Action - Finalize Writes The Same Values As The Sync Identity Recipe.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_FinalizeWritesTheSameValuesAsTheSyncIdentityRecipe_ProjectDirectory = string;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_FinalizeWritesTheSameValuesAsTheSyncIdentityRecipe_Manifest = string;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_FinalizeWritesTheSameValuesAsTheSyncIdentityRecipe_FinalizeWorkspace = (workspaceDirectory: string, configRoot: string) => Promise<void>;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_FinalizeWritesTheSameValuesAsTheSyncIdentityRecipe_Output = string;

/**
 * Tests - CLI - Scaffold - Package - GitHub Action - CLI Scaffold Package GitHub Action - Rejects A Description Over The Marketplace Limit.
 *
 * @since 0.49.0
 */
export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_RejectsADescriptionOverTheMarketplaceLimit_ProjectDirectory = string;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_RejectsADescriptionOverTheMarketplaceLimit_ResolveReplacements = (workspaceName: string, configRoot: string) => Promise<Map<RegExp, string> | undefined>;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_RejectsADescriptionOverTheMarketplaceLimit_Result = Map<RegExp, string> | undefined;

/**
 * Tests - CLI - Scaffold - Package - GitHub Action - CLI Scaffold Package GitHub Action - Scaffolds Generic Action Manifest And Scripts.
 *
 * @since 0.63.0
 */
export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_ScaffoldsGenericActionManifestAndScripts_OutputPath = string;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_ScaffoldsGenericActionManifestAndScripts_ActionManifest = string;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_ScaffoldsGenericActionManifestAndScripts_PackageJson_Scripts = Record<string, string | undefined>;

export type Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_ScaffoldsGenericActionManifestAndScripts_PackageJson = {
  scripts: Tests_Cli_Scaffold_Package_GithubAction_CliScaffoldPackageGithubAction_ScaffoldsGenericActionManifestAndScripts_PackageJson_Scripts;
};
