import type {
  Cli_Recipe_RegistryCategory,
  Cli_Recipe_RegistryEntry,
  Cli_Recipe_RegistryEntry_Name,
} from '../../cli/recipe/index.d.ts';
import type {
  Shared_NovaConfig_RecipeEntry,
  Shared_NovaConfig_Recipes,
  Shared_NovaConfig_Recipes_PackageJsonWorkspace,
  Shared_NovaConfigConfig,
  Shared_NovaConfigOperatingSystemFileRecipeEntry,
} from '../../shared.d.ts';

/**
 * CLI - Utility - Run Recipes - Is Recipe Enabled.
 *
 * @since 0.70.1
 */
export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Recipes = Shared_NovaConfig_Recipes | undefined;

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Category = Cli_Recipe_RegistryCategory;

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Name = Cli_Recipe_RegistryEntry_Name;

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Returns = boolean;

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_WorkspaceRecipes = Shared_NovaConfig_Recipes_PackageJsonWorkspace[];

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_WorkspaceEntries = [string, Shared_NovaConfig_RecipeEntry | undefined][];

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryRecipes = Exclude<Shared_NovaConfig_Recipes[Exclude<Cli_Recipe_RegistryCategory, 'package-json'>], undefined> | undefined;

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryEntries = [string, Shared_NovaConfig_RecipeEntry | Shared_NovaConfigOperatingSystemFileRecipeEntry | undefined][];

export type Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryEntry = [string, Shared_NovaConfig_RecipeEntry | Shared_NovaConfigOperatingSystemFileRecipeEntry | undefined] | undefined;

/**
 * CLI - Utility - Run Recipes - Run.
 *
 * @since 0.14.0
 */
export type Cli_Utility_RunRecipes_Runner_Run_Options_DryRun = true;

export type Cli_Utility_RunRecipes_Runner_Run_Options_ReplaceFile = true;

export type Cli_Utility_RunRecipes_Runner_Run_Options = {
  dryRun?: Cli_Utility_RunRecipes_Runner_Run_Options_DryRun;
  replaceFile?: Cli_Utility_RunRecipes_Runner_Run_Options_ReplaceFile;
};

export type Cli_Utility_RunRecipes_Runner_Run_Returns = Promise<void>;

export type Cli_Utility_RunRecipes_Runner_Run_CurrentDirectory = string;

export type Cli_Utility_RunRecipes_Runner_Run_IsAtProjectRoot = boolean;

export type Cli_Utility_RunRecipes_Runner_Run_IsDryRun = boolean;

export type Cli_Utility_RunRecipes_Runner_Run_IsReplaceFile = boolean;

export type Cli_Utility_RunRecipes_Runner_Run_ReplaceFileNotice = string;

export type Cli_Utility_RunRecipes_Runner_Run_WorkingFile = Shared_NovaConfigConfig;

export type Cli_Utility_RunRecipes_Runner_Run_Recipes = Shared_NovaConfig_Recipes | undefined;

export type Cli_Utility_RunRecipes_Runner_Run_Entries = ReadonlyArray<[Cli_Recipe_RegistryCategory, Cli_Recipe_RegistryEntry[]]>;

export type Cli_Utility_RunRecipes_Runner_Run_RegistryCategories = Cli_Recipe_RegistryCategory[];

export type Cli_Utility_RunRecipes_Runner_Run_TotalRecipes = number;

export type Cli_Utility_RunRecipes_Runner_Run_CategoryDescription = string;

export type Cli_Utility_RunRecipes_Runner_Run_EntryCategory = Cli_Recipe_RegistryCategory & string;

export type Cli_Utility_RunRecipes_Runner_Run_EntryRecipes = readonly Cli_Recipe_RegistryEntry[];
