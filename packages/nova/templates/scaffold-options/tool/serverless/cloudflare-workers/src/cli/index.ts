#!/usr/bin/env node
import { existsSync, realpathSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';
import { Command } from 'commander';
import prompts from 'prompts';

import { APP_NAME, DEFAULT_WORKER_FOLDER } from '../lib/item.js';
import { getPackageVersion } from '../lib/package-runtime.js';
import {
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  getDeleteWorkerFolderPrompt,
  getMigrateSkippedMessage,
  listWorkerFolders,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
} from './commands/config-io.js';
import { deploy } from './commands/deploy.js';
import { generateWranglerToml, getWranglerTomlPath } from './commands/generate.js';
import { validateConfig } from './commands/validate.js';
import { interactiveMenu } from './menu/interactive.js';

import type {
  Cli_Index_Boolean,
  Cli_Index_CancelState,
  Cli_Index_Command,
  Cli_Index_MigrateResult,
  Cli_Index_OptionalString,
  Cli_Index_OptionsRecord,
  Cli_Index_Program,
  Cli_Index_PromptResult,
  Cli_Index_String,
  Cli_Index_StringList,
  Cli_Index_VoidPromise,
} from '../types/cli/index.d.ts';

/**
 * Index - Resolve Command Config.
 *
 * Resolves the active config.json path from --config, --worker, or Bootstrap
 * discovery and loads only the .env beside that config.json.
 *
 * @param {Cli_Index_OptionsRecord} options - Options.
 *
 * @returns {Cli_Index_String}
 *
 * @since 0.0.0
 */
function resolveCommandConfig(options: Cli_Index_OptionsRecord): Cli_Index_String {
  const explicitConfig: Cli_Index_OptionalString = (typeof options['config'] === 'string') ? options['config'] : undefined;
  const workerFolder: Cli_Index_OptionalString = (typeof options['worker'] === 'string') ? options['worker'] : undefined;
  const configPath: Cli_Index_String = resolveActiveConfigPath(explicitConfig, workerFolder);

  loadEnvForConfig(dirname(resolve(configPath)));

  return configPath;
}

/**
 * Index - Create Program.
 *
 * Builds the top-level Commander program with worker folder management,
 * validation, Wrangler generation, and Cloudflare Workers deployment.
 *
 * @returns {Cli_Index_Program}
 *
 * @since 0.0.0
 */
export function createProgram(): Cli_Index_Program {
  const program: Cli_Index_Program = new Command();

  program
    .name(APP_NAME)
    .description('[__WORKSPACE_TITLE__] serverless tool for Cloudflare Workers')
    .version(getPackageVersion());

  const workerCommand: Cli_Index_Command = program
    .command('worker')
    .description('Manage named XDG worker folders');

  workerCommand
    .command('list')
    .description('List named XDG worker folders containing config.json')
    .action(() => {
      const folders: Cli_Index_StringList = listWorkerFolders();

      if (folders.length === 0) {
        Logger.info(`No named worker folders found. Run "${APP_NAME} worker create <name>" to create one.`);

        return;
      }

      for (const folder of folders) {
        process.stdout.write(`${folder}\n`);
      }

      return;
    });

  workerCommand
    .command('create <name>')
    .description('Create a new named XDG worker folder with a starter config.json')
    .action((name: Cli_Index_String) => {
      try {
        const configPath: Cli_Index_String = createWorkerFolder(name);

        Logger.info(`Created worker folder "${name}" at "${configPath}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('migrate [target]')
    .description(`Migrate legacy root config files into a named XDG worker folder (default: "${DEFAULT_WORKER_FOLDER}")`)
    .action((target?: Cli_Index_OptionalString) => {
      try {
        const targetFolder: Cli_Index_String = (target !== undefined && target.trim() !== '') ? target.trim() : DEFAULT_WORKER_FOLDER;
        const result: Cli_Index_MigrateResult = migrateLegacyRootConfig(targetFolder);

        if (result['moved'].length > 0) {
          Logger.info(`Migrated ${result['moved'].join(', ')} into "${result['targetPath']}".`);
        }

        if (result['skipped'].length > 0) {
          Logger.warn(getMigrateSkippedMessage(result));
        }

        if (result['moved'].length === 0 && result['skipped'].length === 0) {
          Logger.info('No legacy root config files found to migrate.');
        }
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('rename <old> <new>')
    .description('Rename an existing named XDG worker folder')
    .action((oldName: Cli_Index_String, newName: Cli_Index_String) => {
      try {
        const newDir: Cli_Index_String = renameWorkerFolder(oldName, newName);

        Logger.info(`Renamed worker folder "${oldName}" to "${newName}" at "${newDir}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('delete <name>')
    .description('Delete an existing named XDG worker folder')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (name: Cli_Index_String, options: Cli_Index_OptionsRecord) => {
      try {
        const targetDir: Cli_Index_String = Bootstrap.getConfigSubdirPath(APP_NAME, name);

        if (existsSync(targetDir) === false) {
          throw new Error(`Configuration subdirectory "${name}" does not exist.`);
        }

        const confirmed: Cli_Index_Boolean = options['yes'] === true;

        if (confirmed === false) {
          if (process.stdin.isTTY !== true) {
            throw new Error(`Refusing to delete worker folder "${name}" without "--yes" in non-interactive mode.`);
          }

          const cancelState: Cli_Index_CancelState = { cancelled: false };
          const answer: Cli_Index_PromptResult = await prompts({
            type: 'confirm',
            name: 'confirmed',
            message: getDeleteWorkerFolderPrompt(name, discoverConfigDirs()[0] === resolve(targetDir)),
            initial: false,
          }, {
            onCancel: () => {
              Reflect.set(cancelState, 'cancelled', true);

              return false;
            },
          });

          if (cancelState['cancelled'] === true || answer['confirmed'] !== true) {
            Logger.warn('Deletion cancelled.');

            return;
          }
        }

        deleteWorkerFolder(name);

        Logger.info(`Deleted worker folder "${name}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  program
    .command('validate')
    .description('Validate config.json against the strict schema')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Named XDG worker folder')
    .action((options: Cli_Index_OptionsRecord) => {
      try {
        const configPath: Cli_Index_String = resolveCommandConfig(options);

        validateConfig(configPath);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  program
    .command('generate')
    .description('Generate wrangler.toml and staged Worker bundle beside config.json')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Named XDG worker folder')
    .action((options: Cli_Index_OptionsRecord) => {
      try {
        const configPath: Cli_Index_String = resolveCommandConfig(options);
        const tomlPath: Cli_Index_String = getWranglerTomlPath(configPath);

        generateWranglerToml(configPath, tomlPath);

        Logger.info(`Generated "wrangler.toml" at "${tomlPath}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  program
    .command('deploy')
    .description('Validate config, generate wrangler.toml, and deploy the Worker')
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Named XDG worker folder')
    .action(async (options: Cli_Index_OptionsRecord) => {
      try {
        const configPath: Cli_Index_String = resolveCommandConfig(options);

        await deploy(configPath, false);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  return program;
}

/**
 * Index - Main.
 *
 * Launches the interactive menu when invoked with no arguments, or dispatches
 * the requested CLI subcommand through Commander.
 *
 * @param {Cli_Index_StringList} [argv] - Argv.
 *
 * @returns {Cli_Index_VoidPromise}
 *
 * @since 0.0.0
 */
export async function main(argv: Cli_Index_StringList = process.argv): Cli_Index_VoidPromise {
  if (argv.length <= 2) {
    resolveActiveConfigPath();

    const configDirs: Cli_Index_StringList = discoverConfigDirs();

    await interactiveMenu({ configDirs });

    return;
  }

  const program: Cli_Index_Program = createProgram();

  await program.parseAsync(argv);

  return;
}

/**
 * Index - Is Direct Execution.
 *
 * Compares symlink-resolved real paths for import.meta.url and process.argv[1]
 * so main() runs reliably when invoked through npm bin symlinks.
 *
 * @returns {Cli_Index_Boolean}
 *
 * @since 0.0.0
 */
function isDirectExecution(): Cli_Index_Boolean {
  if (process.argv[1] === undefined) {
    return false;
  }

  try {
    const moduleRealPath: Cli_Index_String = realpathSync(fileURLToPath(import.meta.url));
    const entryRealPath: Cli_Index_String = realpathSync(resolve(process.argv[1]));

    return moduleRealPath === entryRealPath;
  } catch {
    return fileURLToPath(import.meta.url) === resolve(process.argv[1]);
  }
}

if (isDirectExecution() === true) {
  main().catch((error) => {
    Logger.error((error instanceof Error) ? error['message'] : String(error));
    process.exitCode = 1;

    return;
  });
}
