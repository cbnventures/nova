import { existsSync } from 'node:fs';
import {
  basename,
  dirname,
  join,
  resolve,
} from 'node:path';

import {
  Bootstrap,
  CLIHeader,
  Logger,
} from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';

import {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
} from '../../lib/item.js';
import { getPackageVersion } from '../../lib/package-runtime.js';
import {
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  getDeleteWorkerFolderPrompt,
  getMigrateSkippedMessage,
  hasLegacyRootConfig,
  listWorkerFolders,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
} from '../commands/config-io.js';
import { deploy } from '../commands/deploy.js';
import { generateWranglerToml, getWranglerTomlPath } from '../commands/generate.js';
import { validateConfig } from '../commands/validate.js';

import type {
  Cli_Menu_Interactive_Boolean,
  Cli_Menu_Interactive_CancelState,
  Cli_Menu_Interactive_MigrateResult,
  Cli_Menu_Interactive_OptionalPromptResult,
  Cli_Menu_Interactive_OptionalPromptResultPromise,
  Cli_Menu_Interactive_OptionalString,
  Cli_Menu_Interactive_OptionalStringPromise,
  Cli_Menu_Interactive_Options,
  Cli_Menu_Interactive_PromptQuestions,
  Cli_Menu_Interactive_PromptResult,
  Cli_Menu_Interactive_String,
  Cli_Menu_Interactive_StringList,
  Cli_Menu_Interactive_VoidPromise,
} from '../../types/cli/menu/interactive.d.ts';

/**
 * Interactive - Ask Prompts.
 *
 * Wraps prompts() with an onCancel handler so Ctrl+C exits the current prompt
 * cleanly without mutating files.
 *
 * @param {Cli_Menu_Interactive_PromptQuestions} questions - Questions.
 *
 * @returns {Cli_Menu_Interactive_OptionalPromptResultPromise}
 *
 * @since 0.0.0
 */
async function askPrompts(questions: Cli_Menu_Interactive_PromptQuestions): Cli_Menu_Interactive_OptionalPromptResultPromise {
  const cancelState: Cli_Menu_Interactive_CancelState = { cancelled: false };
  const result: Cli_Menu_Interactive_PromptResult = await prompts(questions, {
    onCancel: () => {
      Reflect.set(cancelState, 'cancelled', true);

      return false;
    },
  });

  if (cancelState['cancelled'] === true) {
    return undefined;
  }

  return result;
}

/**
 * Interactive - Pick Or Create Worker Config.
 *
 * Lets the user select among discovered config.json folders or create a new
 * named XDG worker folder seeded from config.sample.json.
 *
 * @param {Cli_Menu_Interactive_StringList} configDirs - Config dirs.
 *
 * @returns {Cli_Menu_Interactive_OptionalStringPromise}
 *
 * @since 0.0.0
 */
async function pickOrCreateWorkerConfig(configDirs: Cli_Menu_Interactive_StringList): Cli_Menu_Interactive_OptionalStringPromise {
  const pick: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
    type: 'select',
    name: 'target',
    message: 'Select a Worker config',
    choices: [
      ...configDirs.map((configDir) => ({
        title: join(configDir, CONFIG_FILE_NAME),
        value: join(configDir, CONFIG_FILE_NAME),
      })),
      {
        title: '+ Create new worker folder',
        value: '__create__',
      },
    ],
  });

  if (pick === undefined || typeof pick['target'] !== 'string') {
    return undefined;
  }

  if (pick['target'] !== '__create__') {
    return pick['target'];
  }

  const folderAnswer: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
    type: 'text',
    name: 'folderName',
    message: 'New worker folder name (lowercase slug, e.g. client-a):',
    validate: (value) => {
      if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
        return 'Use lowercase letters, digits, hyphens, or underscores starting with a letter or digit.';
      }

      try {
        const candidateConfig: Cli_Menu_Interactive_String = join(Bootstrap.getConfigSubdirPath(APP_NAME, value.trim()), CONFIG_FILE_NAME);

        if (existsSync(candidateConfig) === true) {
          return `Worker folder "${value.trim()}" already exists.`;
        }
      } catch (error) {
        return (error instanceof Error) ? error['message'] : String(error);
      }

      return true;
    },
  });

  if (folderAnswer === undefined || typeof folderAnswer['folderName'] !== 'string') {
    return undefined;
  }

  try {
    const createdPath: Cli_Menu_Interactive_String = createWorkerFolder(folderAnswer['folderName'].trim());

    Logger.info(`Created worker folder config at "${createdPath}".`);

    return createdPath;
  } catch (error) {
    Logger.error((error instanceof Error) ? error['message'] : String(error));

    return undefined;
  }
}

/**
 * Interactive - Manage Worker Folders.
 *
 * Opens the worker folder management submenu for migrating legacy root config
 * files, renaming a worker folder, or deleting a folder with confirmation.
 *
 * @param {Cli_Menu_Interactive_String} activeConfigPath - Active config path.
 *
 * @returns {Cli_Menu_Interactive_OptionalStringPromise}
 *
 * @since 0.0.0
 */
async function manageWorkerFolders(activeConfigPath: Cli_Menu_Interactive_String): Cli_Menu_Interactive_OptionalStringPromise {
  const legacyPresent: Cli_Menu_Interactive_Boolean = hasLegacyRootConfig();
  const actionChoice: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
    type: 'select',
    name: 'action',
    message: 'Manage Worker Folders',
    choices: [
      {
        title: (legacyPresent === true) ? 'Migrate Legacy Root Config (legacy files detected)' : 'Migrate Legacy Root Config',
        value: 'migrate',
      },
      {
        title: 'Rename Worker Folder',
        value: 'rename',
      },
      {
        title: 'Delete Worker Folder',
        value: 'delete',
      },
      {
        title: 'Back',
        value: 'back',
      },
    ],
  });

  if (
    actionChoice === undefined
    || typeof actionChoice['action'] !== 'string'
    || actionChoice['action'] === 'back'
  ) {
    return undefined;
  }

  const action: Cli_Menu_Interactive_String = actionChoice['action'];

  if (action === 'migrate') {
    if (legacyPresent === false) {
      Logger.info('No legacy root config files found to migrate.');

      return undefined;
    }

    const targetAnswer: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
      type: 'text',
      name: 'targetFolder',
      message: 'Target worker folder name:',
      initial: DEFAULT_WORKER_FOLDER,
      validate: (value) => {
        if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
          return 'Use lowercase letters, digits, hyphens, or underscores starting with a letter or digit.';
        }

        try {
          Bootstrap.getConfigSubdirPath(APP_NAME, value.trim());
        } catch (error) {
          return (error instanceof Error) ? error['message'] : String(error);
        }

        return true;
      },
    });

    if (targetAnswer === undefined || typeof targetAnswer['targetFolder'] !== 'string') {
      return undefined;
    }

    try {
      const result: Cli_Menu_Interactive_MigrateResult = migrateLegacyRootConfig(targetAnswer['targetFolder'].trim());

      if (result['moved'].length > 0) {
        Logger.info(`Migrated ${result['moved'].join(', ')} into "${result['targetPath']}".`);
      }

      if (result['skipped'].length > 0) {
        Logger.warn(getMigrateSkippedMessage(result));
      }

      if (result['moved'].length === 0 && result['skipped'].length === 0) {
        Logger.info('No legacy root config files found to migrate.');

        return undefined;
      }

      const migratedConfig: Cli_Menu_Interactive_String = join(result['targetPath'], CONFIG_FILE_NAME);

      return (existsSync(migratedConfig) === true) ? migratedConfig : undefined;
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));

      return undefined;
    }
  }

  const folders: Cli_Menu_Interactive_StringList = listWorkerFolders();

  if (folders.length === 0) {
    Logger.info('No named worker folders found.');

    return undefined;
  }

  if (action === 'rename') {
    const pickFolder: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
      type: 'select',
      name: 'folderDir',
      message: 'Select a worker folder to rename',
      choices: folders.map((folderDir) => ({
        title: `${basename(folderDir)} (${folderDir})`,
        value: folderDir,
      })),
    });

    if (pickFolder === undefined || typeof pickFolder['folderDir'] !== 'string') {
      return undefined;
    }

    const oldFolderDir: Cli_Menu_Interactive_String = pickFolder['folderDir'];
    const oldName: Cli_Menu_Interactive_String = basename(oldFolderDir);
    const newNameAnswer: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
      type: 'text',
      name: 'newName',
      message: `New name for "${oldName}":`,
      validate: (value) => {
        if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
          return 'Use lowercase letters, digits, hyphens, or underscores starting with a letter or digit.';
        }

        if (value.trim() === oldName) {
          return `Folder is already named "${oldName}".`;
        }

        try {
          const candidateDir: Cli_Menu_Interactive_String = Bootstrap.getConfigSubdirPath(APP_NAME, value.trim());

          if (existsSync(candidateDir) === true) {
            return `Worker folder "${value.trim()}" already exists.`;
          }
        } catch (error) {
          return (error instanceof Error) ? error['message'] : String(error);
        }

        return true;
      },
    });

    if (newNameAnswer === undefined || typeof newNameAnswer['newName'] !== 'string') {
      return undefined;
    }

    const newName: Cli_Menu_Interactive_String = newNameAnswer['newName'].trim();

    try {
      const newDir: Cli_Menu_Interactive_String = renameWorkerFolder(oldName, newName);

      Logger.info(`Renamed worker folder "${oldName}" to "${newName}" at "${newDir}".`);

      if (dirname(resolve(activeConfigPath)) === resolve(oldFolderDir)) {
        return join(newDir, CONFIG_FILE_NAME);
      }

      return undefined;
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));

      return undefined;
    }
  }

  if (action === 'delete') {
    const pickFolder: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
      type: 'select',
      name: 'folderDir',
      message: 'Select a worker folder to delete',
      choices: folders.map((folderDir) => ({
        title: `${basename(folderDir)} (${folderDir})`,
        value: folderDir,
      })),
    });

    if (pickFolder === undefined || typeof pickFolder['folderDir'] !== 'string') {
      return undefined;
    }

    const targetFolderDir: Cli_Menu_Interactive_String = pickFolder['folderDir'];
    const targetName: Cli_Menu_Interactive_String = basename(targetFolderDir);
    const confirmAnswer: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
      type: 'confirm',
      name: 'confirmed',
      message: getDeleteWorkerFolderPrompt(targetName, dirname(resolve(activeConfigPath)) === resolve(targetFolderDir)),
      initial: false,
    });

    if (confirmAnswer === undefined || confirmAnswer['confirmed'] !== true) {
      Logger.warn('Deletion cancelled.');

      return undefined;
    }

    try {
      deleteWorkerFolder(targetName);

      Logger.info(`Deleted worker folder "${targetName}".`);

      if (dirname(resolve(activeConfigPath)) === resolve(targetFolderDir)) {
        const remainingConfigs: Cli_Menu_Interactive_StringList = discoverConfigDirs();
        const nextConfigPath: Cli_Menu_Interactive_String = resolveActiveConfigPath();

        if (remainingConfigs.length === 0) {
          Logger.info(`No configs remaining. Created a fresh "${DEFAULT_WORKER_FOLDER}" config at "${nextConfigPath}".`);
        } else {
          Logger.info(`Switched active worker config to "${nextConfigPath}".`);
        }

        return nextConfigPath;
      }

      return undefined;
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));

      return undefined;
    }
  }

  return undefined;
}

/**
 * Interactive - Menu.
 *
 * Renders the CLI header, selects or creates a config.json folder, and runs
 * the interactive menu loop for validate, generate, deploy, and folder switch.
 *
 * @param {Cli_Menu_Interactive_Options} [options] - Options.
 *
 * @returns {Cli_Menu_Interactive_VoidPromise}
 *
 * @since 0.0.0
 */
export async function interactiveMenu(options: Cli_Menu_Interactive_Options = {}): Cli_Menu_Interactive_VoidPromise {
  const version: Cli_Menu_Interactive_String = getPackageVersion();
  const header: Cli_Menu_Interactive_String = CLIHeader.render([
    chalk.yellowBright.bold(`[__WORKSPACE_TITLE__] v${version}`),
    chalk.dim('[__WORKSPACE_PACKAGE_NAME__]'),
  ], {
    align: 'center',
    marginBottom: 1,
    marginTop: 0,
    paddingX: 1,
    paddingY: 0,
    style: 'round',
    width: 50,
  });

  process.stdout.write(`${header}\n`);

  let configPath: Cli_Menu_Interactive_OptionalString = options['config'];

  if (configPath === undefined) {
    const discovered: Cli_Menu_Interactive_StringList = options['configDirs'] ?? discoverConfigDirs();

    if (discovered.length > 1) {
      configPath = await pickOrCreateWorkerConfig(discovered);
    } else if (discovered.length === 1 && discovered[0] !== undefined) {
      configPath = join(discovered[0], CONFIG_FILE_NAME);
    } else {
      configPath = resolveActiveConfigPath();
    }
  }

  if (configPath === undefined) {
    return;
  }

  loadEnvForConfig(dirname(resolve(configPath)));

  let running: Cli_Menu_Interactive_Boolean = true;

  while (running === true) {
    const choice: Cli_Menu_Interactive_OptionalPromptResult = await askPrompts({
      type: 'select',
      name: 'section',
      message: `[__WORKSPACE_TITLE__] (${configPath})`,
      choices: [
        {
          title: 'Validate Config',
          value: 'validate',
        },
        {
          title: 'Generate wrangler.toml',
          value: 'generate',
        },
        {
          title: 'Deploy to Cloudflare Workers',
          value: 'deploy',
        },
        {
          title: 'Switch Worker Folder',
          value: 'switch-worker',
        },
        {
          title: 'Manage Worker Folders',
          value: 'manage-workers',
        },
        {
          title: 'Exit',
          value: 'exit',
        },
      ],
    });

    if (choice === undefined) {
      running = false;
      continue;
    }

    const section: Cli_Menu_Interactive_OptionalString = (typeof choice['section'] === 'string') ? choice['section'] : undefined;

    if (section === undefined || section === 'exit') {
      running = false;
      continue;
    }

    if (section === 'validate') {
      try {
        validateConfig(configPath);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
      }
    } else if (section === 'generate') {
      try {
        const tomlPath: Cli_Menu_Interactive_String = getWranglerTomlPath(configPath);

        generateWranglerToml(configPath, tomlPath);

        Logger.info(`Generated "wrangler.toml" at "${tomlPath}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
      }
    } else if (section === 'deploy') {
      try {
        await deploy(configPath, true);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
      }
    } else if (section === 'switch-worker') {
      const nextPath: Cli_Menu_Interactive_OptionalString = await pickOrCreateWorkerConfig(discoverConfigDirs());

      if (nextPath !== undefined) {
        configPath = nextPath;
        loadEnvForConfig(dirname(resolve(configPath)));
      }
    } else if (section === 'manage-workers') {
      const nextPath: Cli_Menu_Interactive_OptionalString = await manageWorkerFolders(configPath);

      if (nextPath !== undefined) {
        configPath = nextPath;
        loadEnvForConfig(dirname(resolve(configPath)));
      }
    }
  }

  return;
}
