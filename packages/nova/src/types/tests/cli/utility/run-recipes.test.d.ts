import type { MockInstance } from 'vitest';

import type { Cli_Recipe_RegistryEntry_Run } from '../../../cli/recipe/index.d.ts';
import type { Shared_NovaConfig_Recipes } from '../../../shared.d.ts';

/**
 * Tests - CLI - Utility - Run Recipes - Run.
 *
 * @since 0.14.0
 */
export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_OriginalCwd = string;

export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_TemporaryDirectory = string;

export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_TemporaryPrefix = string;

export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SandboxRoot = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run - Sets Exit Code When Not At Project Root.
 *
 * @since 0.14.0
 */
export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SetsExitCodeWhenNotAtProjectRoot_ProjectDirectory = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run - Skips When No Workspaces Are Configured.
 *
 * @since 0.14.0
 */
export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_ProjectDirectory = string;

export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_PackageJsonPath = string;

export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_PackageJsonContents = string;

export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_NovaConfigPath = string;

export type Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_NovaConfigContents = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_OriginalCwd = string;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_TemporaryPrefix = string;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SandboxRoot = string;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RecipeSpies = Map<string, MockInstance<Cli_Recipe_RegistryEntry_Run>>;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_InfoSpy = MockInstance<(...message: unknown[]) => void> | undefined;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Runs A Package Json Recipe Enabled In One Workspace And Disabled In Another.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsAPackageJsonRecipeEnabledInOneWorkspaceAndDisabledInAnother_ProjectDirectory = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Runs Enabled Recipes.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsEnabledRecipes_ProjectDirectory = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Runs One Enabled Recipe From Every Registered Category.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_ProjectDirectory = string;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_Recipes = Shared_NovaConfig_Recipes;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_RecipeKeys = string[];

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Skips A Disabled Local Recipe.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsADisabledLocalRecipe_ProjectDirectory = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Skips A Disabled Remote Github Recipe.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsADisabledRemoteGithubRecipe_ProjectDirectory = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Skips Every Recipe When The Config Has No Recipes Block.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsEveryRecipeWhenTheConfigHasNoRecipesBlock_ProjectDirectory = string;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Spy Call Count.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Key = string;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Returns = number;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Spy = MockInstance<Cli_Recipe_RegistryEntry_Run> | undefined;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Was Info Logged.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Message = string;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Returns = boolean;

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles - Write Project.
 *
 * @since 0.70.1
 */
export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_ProjectDirectory = string;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Recipes = Shared_NovaConfig_Recipes | undefined;

export type Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Returns = Promise<void>;
