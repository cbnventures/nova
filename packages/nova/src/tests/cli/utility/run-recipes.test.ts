import { ok, strictEqual } from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  afterEach,
  beforeEach,
  describe,
  it,
  vi,
} from 'vitest';

import { registry } from '../../../cli/recipe/index.js';
import { Runner as CliUtilityRunRecipes } from '../../../cli/utility/run-recipes.js';
import { Logger } from '../../../toolkit/index.js';

import type {
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_OriginalCwd,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SandboxRoot,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SetsExitCodeWhenNotAtProjectRoot_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_NovaConfigContents,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_NovaConfigPath,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_PackageJsonContents,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_PackageJsonPath,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_TemporaryDirectory,
  Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_TemporaryPrefix,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_InfoSpy,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_OriginalCwd,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RecipeSpies,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsAPackageJsonRecipeEnabledInOneWorkspaceAndDisabledInAnother_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsEnabledRecipes_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_RecipeKeys,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_Recipes,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SandboxRoot,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsADisabledLocalRecipe_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsADisabledRemoteGithubRecipe_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsEveryRecipeWhenTheConfigHasNoRecipesBlock_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Key,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Returns,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Spy,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_TemporaryPrefix,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Message,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Returns,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_ProjectDirectory,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Recipes,
  Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Returns,
} from '../../../types/tests/cli/utility/run-recipes.test.d.ts';

/**
 * Tests - CLI - Utility - Run Recipes - Run.
 *
 * @since 0.14.0
 */
describe('CliUtilityRunRecipes.run', async () => {
  const originalCwd: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_OriginalCwd = process.cwd();
  const temporaryDirectory: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_TemporaryDirectory = tmpdir();
  const temporaryPrefix: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_TemporaryPrefix = join(temporaryDirectory, `nova-${'test'}-`);
  const sandboxRoot: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SandboxRoot = await mkdtemp(temporaryPrefix);

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('sets exit code when not at project root', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SetsExitCodeWhenNotAtProjectRoot_ProjectDirectory = join(sandboxRoot, 'not-project-root');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({});

    strictEqual(process.exitCode, 1);

    return;
  });

  it('skips when no workspaces are configured', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_ProjectDirectory = join(sandboxRoot, 'no-workspaces');

    await mkdir(projectDirectory, { recursive: true });

    const packageJsonPath: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_PackageJsonPath = join(projectDirectory, 'package.json');
    const packageJsonContents: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_PackageJsonContents = JSON.stringify({
      name: 'test-no-workspaces',
    }, null, 2);

    await writeFile(packageJsonPath, packageJsonContents, 'utf-8');

    const novaConfigPath: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_NovaConfigPath = join(projectDirectory, 'nova.config.json');
    const novaConfigContents: Tests_Cli_Utility_RunRecipes_CliUtilityRunRecipesRun_SkipsWhenNoWorkspacesAreConfigured_NovaConfigContents = JSON.stringify({}, null, 2);

    await writeFile(novaConfigPath, novaConfigContents, 'utf-8');

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({
      dryRun: true,
    });

    strictEqual(process.exitCode, undefined);

    return;
  });

  return;
});

/**
 * Tests - CLI - Utility - Run Recipes - Run Recipe Toggles.
 *
 * @since 0.70.1
 */
describe('run recipe toggles', async () => {
  const originalCwd: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_OriginalCwd = process.cwd();
  const temporaryPrefix: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_TemporaryPrefix = join(tmpdir(), 'nova-run-recipes-');
  const sandboxRoot: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SandboxRoot = await mkdtemp(temporaryPrefix);
  const recipeSpies: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RecipeSpies = new Map();
  let infoSpy: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_InfoSpy = undefined;

  /**
   * Tests - CLI - Utility - Run Recipes - Write Project.
   *
   * Writes a project root whose "nova.config.json" file holds the given recipe toggles,
   * or no recipes block when none are given.
   *
   * @param {Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_ProjectDirectory} projectDirectory - Project directory.
   * @param {Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Recipes}          recipes          - Recipes.
   *
   * @returns {Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Returns}
   *
   * @since 0.70.1
   */
  async function writeProject(projectDirectory: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_ProjectDirectory, recipes: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Recipes): Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WriteProject_Returns {
    await mkdir(projectDirectory, { recursive: true });

    await Promise.all([
      writeFile(join(projectDirectory, 'package.json'), `${JSON.stringify({ name: 'example' }, null, 2)}\n`, 'utf-8'),
      writeFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({ recipes }, null, 2)}\n`, 'utf-8'),
    ]);

    return;
  }

  /**
   * Tests - CLI - Utility - Run Recipes - Spy Call Count.
   *
   * Counts how many times run-recipes called the recipe under the given key.
   *
   * @param {Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Key} key - Key.
   *
   * @returns {Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Returns}
   *
   * @since 0.70.1
   */
  function spyCallCount(key: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Key): Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Returns {
    const spy: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SpyCallCount_Spy = recipeSpies.get(key);

    if (spy === undefined) {
      throw new Error(`No recipe is registered as "${key}".`);
    }

    return spy.mock.calls.length;
  }

  /**
   * Tests - CLI - Utility - Run Recipes - Was Info Logged.
   *
   * Tells whether run-recipes logged an info line with the given text.
   *
   * @param {Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Message} message - Message.
   *
   * @returns {Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Returns}
   *
   * @since 0.70.1
   */
  function wasInfoLogged(message: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Message): Tests_Cli_Utility_RunRecipes_RunRecipeToggles_WasInfoLogged_Returns {
    if (infoSpy === undefined) {
      return false;
    }

    return infoSpy.mock.calls.some((infoCall) => infoCall.some((infoArgument) => String(infoArgument) === message) === true);
  }

  beforeEach(() => {
    process.exitCode = undefined;

    for (const registryEntry of Object.entries(registry)) {
      for (const recipe of registryEntry[1]) {
        recipeSpies.set(`${registryEntry[0]}/${recipe['name']}`, vi.spyOn(recipe, 'run').mockResolvedValue(undefined));
      }
    }

    infoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    recipeSpies.clear();

    return;
  });

  afterAll(async () => {
    process.chdir(originalCwd);
    process.exitCode = undefined;

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('skips a disabled local recipe', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsADisabledLocalRecipe_ProjectDirectory = join(sandboxRoot, 'disabled-local');

    await writeProject(projectDirectory, {
      miscellaneous: {
        'fix-markdown-tables': {
          enabled: false,
        },
      },
    });

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({ dryRun: true });

    strictEqual(spyCallCount('miscellaneous/fix-markdown-tables'), 0);
    ok(wasInfoLogged('Skipping miscellaneous/fix-markdown-tables. The recipe is not enabled in the "nova.config.json" file.'));

    return;
  });

  it('skips a disabled remote github recipe', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsADisabledRemoteGithubRecipe_ProjectDirectory = join(sandboxRoot, 'disabled-remote');

    await writeProject(projectDirectory, {
      github: {
        'sync-labels': {
          enabled: false,
        },
      },
    });

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({ dryRun: true });

    strictEqual(spyCallCount('github/sync-labels'), 0);
    ok(wasInfoLogged('Skipping github/sync-labels. The recipe is not enabled in the "nova.config.json" file.'));

    return;
  });

  it('runs enabled recipes', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsEnabledRecipes_ProjectDirectory = join(sandboxRoot, 'enabled');

    await writeProject(projectDirectory, {
      'github': {
        'sync-labels': {
          enabled: true,
        },
      },
      'miscellaneous': {
        'fix-markdown-tables': {
          enabled: true,
        },
      },
      'package-json': {
        './': {
          cleanup: {
            enabled: true,
          },
        },
      },
    });

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({ dryRun: true });

    strictEqual(spyCallCount('github/sync-labels'), 1);
    strictEqual(spyCallCount('miscellaneous/fix-markdown-tables'), 1);
    strictEqual(spyCallCount('package-json/cleanup'), 1);
    strictEqual(spyCallCount('github/sync-rulesets'), 0);
    strictEqual(process.exitCode, undefined);

    return;
  });

  it('runs one enabled recipe from every registered category', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_ProjectDirectory = join(sandboxRoot, 'every-category');
    const recipes: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_Recipes = {
      'docker': {
        'sync-image': {
          enabled: true,
        },
      },
      'docker-hub': {
        'sync-identity': {
          enabled: true,
        },
      },
      'github': {
        'sync-labels': {
          enabled: true,
        },
      },
      'github-action': {
        'sync-identity': {
          enabled: true,
        },
      },
      'license': {
        'update-copyright': {
          enabled: true,
        },
      },
      'miscellaneous': {
        'fix-markdown-tables': {
          enabled: true,
        },
      },
      'nova-config': {
        'normalize-order': {
          enabled: true,
        },
      },
      'pfsense': {
        'sync-identity': {
          enabled: true,
        },
      },
      'read-me': {
        'update-badges': {
          enabled: true,
        },
      },
      'tsconfig': {
        'sync-references': {
          enabled: true,
        },
      },
      'xcodegen': {
        'exclude-agent-folders': {
          enabled: true,
        },
      },
      'package-json': {
        './': {
          cleanup: {
            enabled: true,
          },
        },
      },
    };
    const recipeKeys: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsOneEnabledRecipeFromEveryRegisteredCategory_RecipeKeys = [
      'docker/sync-image',
      'docker-hub/sync-identity',
      'github/sync-labels',
      'github-action/sync-identity',
      'license/update-copyright',
      'miscellaneous/fix-markdown-tables',
      'nova-config/normalize-order',
      'pfsense/sync-identity',
      'read-me/update-badges',
      'tsconfig/sync-references',
      'xcodegen/exclude-agent-folders',
      'package-json/cleanup',
    ];

    // A new registry category fails here until this test enables one of its recipes.
    strictEqual(Object.keys(recipes).sort().join(','), Object.keys(registry).sort().join(','));

    await writeProject(projectDirectory, recipes);

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({ dryRun: true });

    for (const recipeKey of recipeKeys) {
      strictEqual(spyCallCount(recipeKey), 1, `Expected "${recipeKey}" to run once`);
    }

    strictEqual(spyCallCount('github/sync-rulesets'), 0);
    strictEqual(process.exitCode, undefined);

    return;
  });

  it('skips every recipe when the config has no recipes block', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_SkipsEveryRecipeWhenTheConfigHasNoRecipesBlock_ProjectDirectory = join(sandboxRoot, 'no-recipes');

    await writeProject(projectDirectory, undefined);

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({ dryRun: true });

    for (const recipeSpy of recipeSpies.values()) {
      strictEqual(recipeSpy.mock.calls.length, 0);
    }

    ok(wasInfoLogged('Skipping github/sync-labels. The recipe is not enabled in the "nova.config.json" file.'));
    ok(wasInfoLogged('Skipping package-json/cleanup. The recipe is not enabled in the "nova.config.json" file.'));
    strictEqual(process.exitCode, undefined);

    return;
  });

  it('runs a package-json recipe enabled in one workspace and disabled in another', async () => {
    const projectDirectory: Tests_Cli_Utility_RunRecipes_RunRecipeToggles_RunsAPackageJsonRecipeEnabledInOneWorkspaceAndDisabledInAnother_ProjectDirectory = join(sandboxRoot, 'mixed-package-json');

    await writeProject(projectDirectory, {
      'package-json': {
        './': {
          'cleanup': {
            enabled: false,
          },
          'normalize-modules': {
            enabled: false,
          },
        },
        './apps/web': {
          'cleanup': {
            enabled: true,
          },
          'normalize-modules': {
            enabled: false,
          },
        },
      },
    });

    process.chdir(projectDirectory);

    await CliUtilityRunRecipes.run({ dryRun: true });

    strictEqual(spyCallCount('package-json/cleanup'), 1);
    strictEqual(spyCallCount('package-json/normalize-modules'), 0);
    ok(wasInfoLogged('Skipping package-json/normalize-modules. The recipe is not enabled in the "nova.config.json" file.'));

    return;
  });

  return;
});
