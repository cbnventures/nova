import chalk from 'chalk';

import { Runner as LibNovaConfig } from '../../lib/nova-config.js';
import { isProjectRoot } from '../../lib/utility.js';
import { Logger } from '../../toolkit/index.js';
import { registry } from '../recipe/index.js';

import type {
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Category,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryEntries,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryEntry,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryRecipes,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Name,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Recipes,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Returns,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_WorkspaceEntries,
  Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_WorkspaceRecipes,
  Cli_Utility_RunRecipes_Runner_Run_CategoryDescription,
  Cli_Utility_RunRecipes_Runner_Run_CurrentDirectory,
  Cli_Utility_RunRecipes_Runner_Run_Entries,
  Cli_Utility_RunRecipes_Runner_Run_EntryCategory,
  Cli_Utility_RunRecipes_Runner_Run_EntryRecipes,
  Cli_Utility_RunRecipes_Runner_Run_IsAtProjectRoot,
  Cli_Utility_RunRecipes_Runner_Run_IsDryRun,
  Cli_Utility_RunRecipes_Runner_Run_IsReplaceFile,
  Cli_Utility_RunRecipes_Runner_Run_Options,
  Cli_Utility_RunRecipes_Runner_Run_Recipes,
  Cli_Utility_RunRecipes_Runner_Run_RegistryCategories,
  Cli_Utility_RunRecipes_Runner_Run_ReplaceFileNotice,
  Cli_Utility_RunRecipes_Runner_Run_Returns,
  Cli_Utility_RunRecipes_Runner_Run_TotalRecipes,
  Cli_Utility_RunRecipes_Runner_Run_WorkingFile,
} from '../../types/cli/utility/run-recipes.d.ts';

/**
 * CLI - Utility - Run Recipes.
 *
 * Executes every enabled recipe in the registry sequentially.
 * Used as the batch runner for all configured project maintenance tasks.
 *
 * @since 0.14.0
 */
export class Runner {
  /**
   * CLI - Utility - Run Recipes - Run.
   *
   * Verifies the working directory is a project root, then iterates the complete recipe
   * registry and calls the run method of each recipe enabled in "nova.config.json".
   *
   * @param {Cli_Utility_RunRecipes_Runner_Run_Options} options - Options.
   *
   * @returns {Cli_Utility_RunRecipes_Runner_Run_Returns}
   *
   * @since 0.14.0
   */
  public static async run(options: Cli_Utility_RunRecipes_Runner_Run_Options): Cli_Utility_RunRecipes_Runner_Run_Returns {
    const currentDirectory: Cli_Utility_RunRecipes_Runner_Run_CurrentDirectory = process.cwd();
    const isAtProjectRoot: Cli_Utility_RunRecipes_Runner_Run_IsAtProjectRoot = await isProjectRoot(currentDirectory);

    if (isAtProjectRoot !== true) {
      process.exitCode = 1;

      return;
    }

    const isDryRun: Cli_Utility_RunRecipes_Runner_Run_IsDryRun = options['dryRun'] === true;
    const isReplaceFile: Cli_Utility_RunRecipes_Runner_Run_IsReplaceFile = options['replaceFile'] === true;

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn('Dry run enabled. File changes will not be made in this session.');
    }

    if (isReplaceFile === true) {
      const replaceFileNotice: Cli_Utility_RunRecipes_Runner_Run_ReplaceFileNotice = (isDryRun === true) ? 'This option has no effect during a dry run session.' : 'Backup file will not be created.';

      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn(`Replace file enabled. ${replaceFileNotice}`);
    }

    const workingFile: Cli_Utility_RunRecipes_Runner_Run_WorkingFile = await new LibNovaConfig().load();
    const recipes: Cli_Utility_RunRecipes_Runner_Run_Recipes = workingFile['recipes'];
    const entries: Cli_Utility_RunRecipes_Runner_Run_Entries = (Object.keys(registry) as Cli_Utility_RunRecipes_Runner_Run_RegistryCategories)
      .sort()
      .map((category) => [
        category,
        registry[category],
      ]);

    const totalRecipes: Cli_Utility_RunRecipes_Runner_Run_TotalRecipes = entries.reduce((sum, entry) => sum + entry[1].filter((recipe) => Runner.isRecipeEnabled(recipes, entry[0], recipe['name']) === true).length, 0);
    const categoryDescription: Cli_Utility_RunRecipes_Runner_Run_CategoryDescription = 'all category';

    Logger.customize({
      name: 'Runner.run',
      purpose: 'summary',
    }).info(`Running ${totalRecipes} ${categoryDescription} recipe(s) ...`);

    for (const entry of entries) {
      const entryCategory: Cli_Utility_RunRecipes_Runner_Run_EntryCategory = entry[0];
      const entryRecipes: Cli_Utility_RunRecipes_Runner_Run_EntryRecipes = entry[1];

      for (const recipe of entryRecipes) {
        if (Runner.isRecipeEnabled(recipes, entryCategory, recipe['name']) === false) {
          Logger.info(`Skipping ${entryCategory}/${recipe['name']}. The recipe is not enabled in the "nova.config.json" file.`);

          continue;
        }

        process.stdout.write(`\n┌─ ${chalk.cyan(`${entryCategory}/${recipe['name']}`)} ──\n`);

        await recipe.run({
          ...(options['dryRun'] === true) ? { dryRun: options['dryRun'] } : {},
          ...(options['replaceFile'] === true) ? { replaceFile: options['replaceFile'] } : {},
        });

        process.stdout.write(`└─ ${chalk.cyan(`${entryCategory}/${recipe['name']}`)} ──\n`);
      }
    }

    return;
  }

  /**
   * CLI - Utility - Run Recipes - Is Recipe Enabled.
   *
   * Reads the recipe toggle from "nova.config.json". A package-json recipe counts as
   * enabled when any workspace enables it; a missing toggle counts as disabled.
   *
   * @param {Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Recipes}  recipes  - Recipes.
   * @param {Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Category} category - Category.
   * @param {Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Name}     name     - Name.
   *
   * @private
   *
   * @returns {Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Returns}
   *
   * @since 0.70.1
   */
  private static isRecipeEnabled(recipes: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Recipes, category: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Category, name: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Name): Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_Returns {
    if (recipes === undefined) {
      return false;
    }

    if (category === 'package-json') {
      const workspaceRecipes: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_WorkspaceRecipes = Object.values(recipes['package-json'] ?? {});

      return workspaceRecipes.some((workspaceRecipe) => {
        const workspaceEntries: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_WorkspaceEntries = Object.entries(workspaceRecipe);

        return workspaceEntries.some((workspaceEntry) => (
          workspaceEntry[0] === name
          && workspaceEntry[1] !== undefined
          && workspaceEntry[1]['enabled'] === true
        )) === true;
      }) === true;
    }

    const categoryRecipes: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryRecipes = recipes[category];

    if (categoryRecipes === undefined) {
      return false;
    }

    const categoryEntries: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryEntries = Object.entries(categoryRecipes);
    const categoryEntry: Cli_Utility_RunRecipes_Runner_IsRecipeEnabled_CategoryEntry = categoryEntries.find((recipeEntry) => recipeEntry[0] === name);

    return (
      categoryEntry !== undefined
      && categoryEntry[1] !== undefined
      && categoryEntry[1]['enabled'] === true
    );
  }
}
