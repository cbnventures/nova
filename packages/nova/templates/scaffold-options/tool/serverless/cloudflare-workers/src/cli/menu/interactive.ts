import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import {
  Bootstrap,
  CLIHeader,
  Logger,
} from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';

import { APP_NAME, CONFIG_FILE_NAME } from '../../lib/item.js';
import { getPackageVersion } from '../../lib/package-runtime.js';
import {
  createWorkerFolder,
  discoverConfigDirs,
  loadEnvForConfig,
  resolveActiveConfigPath,
} from '../commands/config-io.js';
import { deploy } from '../commands/deploy.js';
import { generateWranglerToml, getWranglerTomlPath } from '../commands/generate.js';
import { validateConfig } from '../commands/validate.js';

import type {
  Cli_Menu_Interactive_Boolean,
  Cli_Menu_Interactive_CancelState,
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

      const candidateConfig: Cli_Menu_Interactive_String = join(Bootstrap.getConfigSubdir(APP_NAME, value.trim()), CONFIG_FILE_NAME);

      if (existsSync(candidateConfig) === true) {
        return `Worker folder "${value.trim()}" already exists.`;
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
    }
  }

  return;
}
