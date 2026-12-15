import { randomBytes } from 'node:crypto';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import {
  basename,
  dirname,
  join,
  resolve,
} from 'node:path';

import { Bootstrap } from '@cbnventures/nova/toolkit';
import { ZodError } from 'zod';

import {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  legacyRootConfigEntries,
} from '../../lib/item.js';
import { getConfigSamplePath } from '../../lib/package-runtime.js';
import { parseConfig } from '../../lib/schema.js';

import type {
  Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath,
  Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir,
  Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName,
  Cli_Commands_ConfigIo_CreateWorkerFolder_Returns,
  Cli_Commands_ConfigIo_CreateWorkerFolder_SampleConfig,
  Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath,
  Cli_Commands_ConfigIo_CreateWorkerFolder_StarterConfig,
  Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName,
  Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns,
  Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns,
  Cli_Commands_ConfigIo_FormatZodError_ConfigPath,
  Cli_Commands_ConfigIo_FormatZodError_Error,
  Cli_Commands_ConfigIo_FormatZodError_Header,
  Cli_Commands_ConfigIo_FormatZodError_IssuePath,
  Cli_Commands_ConfigIo_FormatZodError_Lines,
  Cli_Commands_ConfigIo_FormatZodError_Returns,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns,
  Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir,
  Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_IsOwnTemporaryFileName_FileName,
  Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Returns,
  Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Stem,
  Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Suffix,
  Cli_Commands_ConfigIo_ListWorkerFolders_Returns,
  Cli_Commands_ConfigIo_LoadConfigSync_ConfigPath,
  Cli_Commands_ConfigIo_LoadConfigSync_Parsed,
  Cli_Commands_ConfigIo_LoadConfigSync_RawContent,
  Cli_Commands_ConfigIo_LoadConfigSync_ResolvedPath,
  Cli_Commands_ConfigIo_LoadConfigSync_Returns,
  Cli_Commands_ConfigIo_LoadedEnvEntries,
  Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv,
  Cli_Commands_ConfigIo_LoadEnvForConfig_BlockedKeys,
  Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue,
  Cli_Commands_ConfigIo_LoadEnvForConfig_Returns,
  Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_FolderDir,
  Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_Returns,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath,
  Cli_Commands_ConfigIo_PairedConfigEntries,
  Cli_Commands_ConfigIo_ParseConfigOrThrow_ConfigPath,
  Cli_Commands_ConfigIo_ParseConfigOrThrow_Input,
  Cli_Commands_ConfigIo_ParseConfigOrThrow_Returns,
  Cli_Commands_ConfigIo_PrivateFolderMode,
  Cli_Commands_ConfigIo_RenameWorkerFolder_NewName,
  Cli_Commands_ConfigIo_RenameWorkerFolder_OldName,
  Cli_Commands_ConfigIo_RenameWorkerFolder_Returns,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder,
  Cli_Commands_ConfigIo_RestoreLoadedEnv_Entry,
  Cli_Commands_ConfigIo_RestoreLoadedEnv_Key,
  Cli_Commands_ConfigIo_RestoreLoadedEnv_Returns,
  Cli_Commands_ConfigIo_SaveConfigSync_Config,
  Cli_Commands_ConfigIo_SaveConfigSync_ConfigPath,
  Cli_Commands_ConfigIo_SaveConfigSync_Normalized,
  Cli_Commands_ConfigIo_SaveConfigSync_Returns,
  Cli_Commands_ConfigIo_SaveConfigSync_Validated,
  Cli_Commands_ConfigIo_StaleTemporaryFileAge,
  Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_Cutoff,
  Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_EntryPath,
  Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_FolderDir,
  Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_Returns,
  Cli_Commands_ConfigIo_WriteSecretFileSync_Content,
  Cli_Commands_ConfigIo_WriteSecretFileSync_FileName,
  Cli_Commands_ConfigIo_WriteSecretFileSync_FolderDir,
  Cli_Commands_ConfigIo_WriteSecretFileSync_HiddenName,
  Cli_Commands_ConfigIo_WriteSecretFileSync_Returns,
  Cli_Commands_ConfigIo_WriteSecretFileSync_TargetPath,
  Cli_Commands_ConfigIo_WriteSecretFileSync_TemporaryPath,
} from '../../types/cli/commands/config-io.d.ts';

/**
 * Config IO - Loaded Env Entries.
 *
 * Keys the last .env load added or changed, with their previous values, so
 * switching worker folders never leaves the previous worker's secrets behind.
 *
 * @since 0.0.0
 */
const loadedEnvEntries: Cli_Commands_ConfigIo_LoadedEnvEntries = new Map();

/**
 * Config IO - Private Folder Mode.
 *
 * Owner-only mode for the config root and worker folders, which hold the
 * .env secrets for each Worker.
 *
 * @since 0.0.0
 */
const privateFolderMode: Cli_Commands_ConfigIo_PrivateFolderMode = Number.parseInt('700', 8);

/**
 * Config IO - Make Worker Folder Private.
 *
 * Limits a worker folder and the config root above it to the current user, so
 * folders created by an older release are tightened the next time they are used.
 *
 * @param {Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_FolderDir} folderDir - Folder dir.
 *
 * @returns {Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_Returns}
 *
 * @since 0.0.0
 */
function makeWorkerFolderPrivate(folderDir: Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_FolderDir): Cli_Commands_ConfigIo_MakeWorkerFolderPrivate_Returns {
  chmodSync(dirname(folderDir), privateFolderMode);
  chmodSync(folderDir, privateFolderMode);

  return;
}

/**
 * Config IO - Get Delete Worker Folder Prompt.
 *
 * Builds the delete confirmation, which says the folder's .env secrets go too
 * and that the deployed Worker stays.
 *
 * @param {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName} folderName - Folder name.
 * @param {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse}      inUse      - In use.
 *
 * @returns {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns}
 *
 * @since 0.0.0
 */
export function getDeleteWorkerFolderPrompt(
  folderName: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName,
  inUse: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse,
): Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns {
  const inUseNote: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote = (inUse === true) ? ' (currently in use)' : '';

  return [
    `Delete worker folder "${folderName}"${inUseNote}?`,
    'Its .env file goes too, with the Cloudflare API token and any other secrets in it.',
    'The deployed Worker stays on Cloudflare.',
  ].join(' ');
}

/**
 * Config IO - Format Zod Error.
 *
 * Turns Zod validation issues into readable path-and-message lines so CLI
 * commands print actionable diagnostics instead of raw JSON arrays.
 *
 * @param {Cli_Commands_ConfigIo_FormatZodError_Error}      error        - Error.
 * @param {Cli_Commands_ConfigIo_FormatZodError_ConfigPath} [configPath] - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_FormatZodError_Returns}
 *
 * @since 0.0.0
 */
function formatZodError(
  error: Cli_Commands_ConfigIo_FormatZodError_Error,
  configPath?: Cli_Commands_ConfigIo_FormatZodError_ConfigPath,
): Cli_Commands_ConfigIo_FormatZodError_Returns {
  const lines: Cli_Commands_ConfigIo_FormatZodError_Lines = error['issues'].map((issue) => {
    const issuePath: Cli_Commands_ConfigIo_FormatZodError_IssuePath = (issue['path'].length > 0) ? issue['path'].map((segment) => String(segment)).join('.') : '(root)';

    return `  - ${issuePath}: ${issue['message']}`;
  });
  const header: Cli_Commands_ConfigIo_FormatZodError_Header = (configPath !== undefined) ? `Invalid config at "${configPath}":` : 'Invalid config:';

  return [
    header,
    ...lines,
  ].join('\n');
}

/**
 * Config IO - Parse Config Or Throw.
 *
 * Validates raw config input through parseConfig and rethrows Zod validation
 * failures with formatted path-and-message lines.
 *
 * @param {Cli_Commands_ConfigIo_ParseConfigOrThrow_Input}      input        - Input.
 * @param {Cli_Commands_ConfigIo_ParseConfigOrThrow_ConfigPath} [configPath] - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_ParseConfigOrThrow_Returns}
 *
 * @since 0.0.0
 */
function parseConfigOrThrow(
  input: Cli_Commands_ConfigIo_ParseConfigOrThrow_Input,
  configPath?: Cli_Commands_ConfigIo_ParseConfigOrThrow_ConfigPath,
): Cli_Commands_ConfigIo_ParseConfigOrThrow_Returns {
  try {
    return parseConfig(input);
  } catch (error) {
    if (error instanceof ZodError) {
      throw new Error(formatZodError(error, configPath), { cause: error });
    }

    throw error;
  }
}

/**
 * Config IO - Discover Config Dirs.
 *
 * Searches the working directory, project root, XDG root config directory,
 * and named XDG worker subdirectories for existing config.json files.
 *
 * @returns {Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns}
 *
 * @since 0.0.0
 */
export function discoverConfigDirs(): Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns {
  return Bootstrap.resolveFileDirs(APP_NAME, CONFIG_FILE_NAME, [
    'cwd',
    'project-root',
    'config-dir',
    'config-subdirs',
  ]);
}

/**
 * Config IO - List Worker Folders.
 *
 * Returns sorted absolute paths to named worker folders under the user's XDG
 * config directory that contain a config.json file.
 *
 * @returns {Cli_Commands_ConfigIo_ListWorkerFolders_Returns}
 *
 * @since 0.0.0
 */
export function listWorkerFolders(): Cli_Commands_ConfigIo_ListWorkerFolders_Returns {
  return Bootstrap.listConfigSubdirs(APP_NAME, CONFIG_FILE_NAME);
}

/**
 * Config IO - Create Worker Folder.
 *
 * Validates a worker folder slug via Nova Bootstrap, creates the named XDG
 * subdirectory, and seeds config.json from config.sample.json.
 *
 * @param {Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_CreateWorkerFolder_Returns}
 *
 * @since 0.0.0
 */
export function createWorkerFolder(folderName: Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName): Cli_Commands_ConfigIo_CreateWorkerFolder_Returns {
  if (Bootstrap.isValidConfigSubdirName(folderName) === false) {
    throw new Error(`Invalid worker folder name "${folderName}". Use lowercase letters, digits, hyphens, or underscores starting with a letter or digit.`);
  }

  const folderDir: Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir = Bootstrap.getConfigSubdir(APP_NAME, folderName);
  const configPath: Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath = join(folderDir, CONFIG_FILE_NAME);

  if (existsSync(configPath) === true) {
    throw new Error(`Worker folder "${folderName}" already has a "config.json" at "${configPath}".`);
  }

  const samplePath: Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath = getConfigSamplePath();
  const sampleConfig: Cli_Commands_ConfigIo_CreateWorkerFolder_SampleConfig = loadConfigSync(samplePath);
  const starterConfig: Cli_Commands_ConfigIo_CreateWorkerFolder_StarterConfig = {
    settings: {
      ...sampleConfig['settings'],
      worker_name: folderName,
    },
  };

  saveConfigSync(configPath, starterConfig);

  makeWorkerFolderPrivate(folderDir);

  return configPath;
}

/**
 * Config IO - Has Legacy Root Config.
 *
 * Checks whether any legacy un-namespaced root configuration entry exists
 * directly inside the app's XDG config root without creating directories.
 *
 * @returns {Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns}
 *
 * @since 0.0.0
 */
export function hasLegacyRootConfig(): Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns {
  let configDir: Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir = '';

  try {
    configDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER));
  } catch {
    return false;
  }

  if (existsSync(configDir) === false) {
    return false;
  }

  return legacyRootConfigEntries.some((entry) => existsSync(join(configDir, entry)) === true);
}

/**
 * Config IO - Paired Config Entries.
 *
 * config.json and the .env holding its secrets, which always move together, so a
 * migration never leaves a config without its .env or the other way round.
 *
 * @since 0.0.0
 */
const pairedConfigEntries: Cli_Commands_ConfigIo_PairedConfigEntries = [
  CONFIG_FILE_NAME,
  '.env',
];

/**
 * Config IO - Migrate Legacy Root Config.
 *
 * Moves legacy root config files into a named worker folder. When the folder
 * already has a config.json or .env, every old file stays at the root, so a
 * config.json never ends up apart from its .env or the files built from it.
 *
 * @param {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder} [targetFolder] - Target folder.
 *
 * @returns {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns}
 *
 * @since 0.0.0
 */
export function migrateLegacyRootConfig(targetFolder: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder = DEFAULT_WORKER_FOLDER): Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns {
  const targetPath: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath = Bootstrap.getConfigSubdirPath(APP_NAME, targetFolder);
  const takenEntries: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries = pairedConfigEntries.filter((entry) => existsSync(join(targetPath, entry)) === true);

  if (takenEntries.length === 0) {
    return {
      ...Bootstrap.migrateRootConfigToSubdir(APP_NAME, targetFolder, [...legacyRootConfigEntries]),
      takenEntries,
    };
  }

  const rootDir: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir = dirname(targetPath);

  return {
    targetPath,
    moved: [],
    skipped: legacyRootConfigEntries.filter((entry) => existsSync(join(rootDir, entry)) === true),
    missing: legacyRootConfigEntries.filter((entry) => existsSync(join(rootDir, entry)) === false),
    takenEntries,
  };
}

/**
 * Config IO - Get Migrate Skipped Message.
 *
 * The warning after a migration that skipped files. When the target already had a
 * config.json or .env, it names the files left at the root and why.
 *
 * @param {Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result} result - Result.
 *
 * @returns {Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns}
 *
 * @since 0.0.0
 */
export function getMigrateSkippedMessage(result: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result): Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns {
  if (result['takenEntries'].length === 0) {
    return `Skipped existing entries in "${result['targetPath']}": ${result['skipped'].join(', ')}.`;
  }

  const lastSkipped: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames = result['skipped'][result['skipped'].length - 1] ?? '';
  const leftNames: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames = (result['skipped'].length > 1) ? `${result['skipped'].slice(0, -1).join(', ')} and ${lastSkipped}` : lastSkipped;

  return `Left ${leftNames} in "${dirname(result['targetPath'])}" because "${result['targetPath']}" already has a ${result['takenEntries'].join(' and a ')}.`;
}

/**
 * Config IO - Rename Worker Folder.
 *
 * Validates both slugs and atomically renames an existing named XDG worker
 * folder without overwriting existing destinations or following symlinks.
 *
 * @param {Cli_Commands_ConfigIo_RenameWorkerFolder_OldName} oldName - Old name.
 * @param {Cli_Commands_ConfigIo_RenameWorkerFolder_NewName} newName - New name.
 *
 * @returns {Cli_Commands_ConfigIo_RenameWorkerFolder_Returns}
 *
 * @since 0.0.0
 */
export function renameWorkerFolder(
  oldName: Cli_Commands_ConfigIo_RenameWorkerFolder_OldName,
  newName: Cli_Commands_ConfigIo_RenameWorkerFolder_NewName,
): Cli_Commands_ConfigIo_RenameWorkerFolder_Returns {
  return Bootstrap.renameConfigSubdir(APP_NAME, oldName, newName);
}

/**
 * Config IO - Delete Worker Folder.
 *
 * Validates the folder slug and deletes an existing named XDG worker folder
 * and its nested files cleanly without following external symlinks.
 *
 * @param {Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns}
 *
 * @since 0.0.0
 */
export function deleteWorkerFolder(folderName: Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName): Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns {
  Bootstrap.deleteConfigSubdir(APP_NAME, folderName);

  return;
}

/**
 * Config IO - Restore Loaded Env.
 *
 * Undoes the previous .env load: each key goes back to its earlier value, or
 * is removed when it had none. Keys changed since that load are left alone.
 *
 * @returns {Cli_Commands_ConfigIo_RestoreLoadedEnv_Returns}
 *
 * @since 0.0.0
 */
function restoreLoadedEnv(): Cli_Commands_ConfigIo_RestoreLoadedEnv_Returns {
  for (const loadedEnvPair of loadedEnvEntries) {
    const key: Cli_Commands_ConfigIo_RestoreLoadedEnv_Key = loadedEnvPair[0];
    const entry: Cli_Commands_ConfigIo_RestoreLoadedEnv_Entry = loadedEnvPair[1];

    if (process.env[key] !== entry['loadedValue']) {
      continue;
    }

    if (entry['originalValue'] === undefined) {
      Reflect.deleteProperty(process.env, key);
    } else {
      Reflect.set(process.env, key, entry['originalValue']);
    }
  }

  loadedEnvEntries.clear();

  return;
}

/**
 * Config IO - Load Env For Config.
 *
 * Releases the previous worker's .env keys, then loads only the .env beside the
 * active config.json, recording keys even when the load fails partway and
 * skipping NODE_* keys, which would change how Node.js and Wrangler run.
 *
 * @param {Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_LoadEnvForConfig_Returns}
 *
 * @since 0.0.0
 */
export function loadEnvForConfig(configDir: Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir): Cli_Commands_ConfigIo_LoadEnvForConfig_Returns {
  restoreLoadedEnv();

  const envFilePath: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath = join(resolve(configDir), '.env');
  const beforeEnv: Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv = { ...process.env };
  const blockedKeys: Cli_Commands_ConfigIo_LoadEnvForConfig_BlockedKeys = [];

  try {
    Bootstrap.loadEnv(configDir);
  } finally {
    for (const envPair of Object.entries(process.env)) {
      const key: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey = envPair[0];
      const value: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue = envPair[1];

      if (beforeEnv[key] === value) {
        continue;
      }

      // NODE_OPTIONS and other NODE_* keys change how Node.js runs, including the Wrangler child process.
      if (key.startsWith('NODE_') === true) {
        if (beforeEnv[key] === undefined) {
          Reflect.deleteProperty(process.env, key);
        } else {
          Reflect.set(process.env, key, beforeEnv[key]);
        }

        blockedKeys.push(key);

        continue;
      }

      loadedEnvEntries.set(key, {
        originalValue: beforeEnv[key],
        loadedValue: value,
      });
    }
  }

  for (const blockedKey of blockedKeys) {
    // Only the key and path are printed, never the value.
    process.stderr.write(`Skipped ${blockedKey} in "${envFilePath}". A worker .env can't set NODE_* keys, because they change how Node.js runs.\n`);
  }

  return;
}

/**
 * Config IO - Resolve Active Config Path.
 *
 * Resolves the active config.json path from an explicit path, a named XDG
 * worker folder, or Bootstrap discovery, seeding from config.sample.json on
 * first run when no config exists yet.
 *
 * @param {Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath} [explicitPath] - Explicit path.
 * @param {Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder} [workerFolder] - Worker folder.
 *
 * @returns {Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns}
 *
 * @since 0.0.0
 */
export function resolveActiveConfigPath(
  explicitPath?: Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath,
  workerFolder?: Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder,
): Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns {
  if (explicitPath !== undefined && explicitPath.trim() !== '') {
    return resolve(explicitPath);
  }

  if (workerFolder !== undefined && workerFolder.trim() !== '') {
    if (Bootstrap.isValidConfigSubdirName(workerFolder) === false) {
      throw new Error(`Invalid worker folder name "${workerFolder}". Use lowercase letters, digits, hyphens, or underscores starting with a letter or digit.`);
    }

    const folderDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir = Bootstrap.getConfigSubdirPath(APP_NAME, workerFolder);

    return join(folderDir, CONFIG_FILE_NAME);
  }

  const discoveredDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir = Bootstrap.resolveFileDir(APP_NAME, CONFIG_FILE_NAME, [
    'cwd',
    'project-root',
    'config-dir',
    'config-subdirs',
  ]);

  if (discoveredDir !== undefined) {
    return join(discoveredDir, CONFIG_FILE_NAME);
  }

  const defaultDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir = Bootstrap.getConfigSubdir(APP_NAME, DEFAULT_WORKER_FOLDER);
  const configPath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath = join(defaultDir, CONFIG_FILE_NAME);
  const samplePath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath = getConfigSamplePath();

  if (existsSync(configPath) === false) {
    saveConfigSync(configPath, loadConfigSync(samplePath));
  }

  makeWorkerFolderPrivate(defaultDir);

  return configPath;
}

/**
 * Config IO - Load Config Sync.
 *
 * Reads and strictly validates a config.json file synchronously.
 * Throws a formatted diagnostic error when the file is missing or invalid.
 *
 * @param {Cli_Commands_ConfigIo_LoadConfigSync_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_LoadConfigSync_Returns}
 *
 * @since 0.0.0
 */
export function loadConfigSync(configPath: Cli_Commands_ConfigIo_LoadConfigSync_ConfigPath): Cli_Commands_ConfigIo_LoadConfigSync_Returns {
  const resolvedPath: Cli_Commands_ConfigIo_LoadConfigSync_ResolvedPath = resolve(configPath);
  let rawContent: Cli_Commands_ConfigIo_LoadConfigSync_RawContent = '';

  try {
    rawContent = readFileSync(resolvedPath, 'utf-8');
  } catch (error) {
    if (
      error instanceof Error
      && 'code' in error
      && error['code'] === 'ENOENT'
    ) {
      throw new Error(`Config file not found at "${resolvedPath}". Create "${CONFIG_FILE_NAME}" or run "${APP_NAME} worker create <name>".`, { cause: error });
    }

    throw error;
  }

  const parsed: Cli_Commands_ConfigIo_LoadConfigSync_Parsed = JSON.parse(rawContent);

  return parseConfigOrThrow(parsed, resolvedPath);
}

/**
 * Config IO - Save Config Sync.
 *
 * Validates, normalizes key ordering, and writes a config.json file
 * synchronously so CLI commands and generation share one consistent layout.
 *
 * @param {Cli_Commands_ConfigIo_SaveConfigSync_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_ConfigIo_SaveConfigSync_Config}     config     - Config.
 *
 * @returns {Cli_Commands_ConfigIo_SaveConfigSync_Returns}
 *
 * @since 0.0.0
 */
export function saveConfigSync(
  configPath: Cli_Commands_ConfigIo_SaveConfigSync_ConfigPath,
  config: Cli_Commands_ConfigIo_SaveConfigSync_Config,
): Cli_Commands_ConfigIo_SaveConfigSync_Returns {
  const resolvedPath: Cli_Commands_ConfigIo_SaveConfigSync_ConfigPath = resolve(configPath);
  const validated: Cli_Commands_ConfigIo_SaveConfigSync_Validated = parseConfigOrThrow(config, resolvedPath);
  const normalized: Cli_Commands_ConfigIo_SaveConfigSync_Normalized = {
    settings: validated['settings'],
  };

  writeSecretFileSync(resolvedPath, `${JSON.stringify(normalized, null, 2)}\n`);

  return normalized;
}

/**
 * Config IO - Is Own Temporary File Name.
 *
 * Whether a file name has the shape writeSecretFileSync gives its temp files,
 * ".<name>.<12 lowercase hex>.tmp", so nothing else in the folder is ever swept.
 *
 * @param {Cli_Commands_ConfigIo_IsOwnTemporaryFileName_FileName} fileName - File name.
 *
 * @returns {Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Returns}
 *
 * @since 0.0.0
 */
function isOwnTemporaryFileName(fileName: Cli_Commands_ConfigIo_IsOwnTemporaryFileName_FileName): Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Returns {
  const stem: Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Stem = fileName.slice(0, -'.tmp'.length);
  const suffix: Cli_Commands_ConfigIo_IsOwnTemporaryFileName_Suffix = stem.slice(-12);

  return (
    fileName.startsWith('.') === true
    && fileName.endsWith('.tmp') === true
    && stem.length > 14
    && stem.charAt(stem.length - 13) === '.'
    && [...suffix].every((character) => '0123456789abcdef'.includes(character) === true)
  );
}

/**
 * Config IO - Stale Temporary File Age.
 *
 * How old, in milliseconds, a leftover temp file must be before it is swept, so a
 * write still in progress in another process is never removed.
 *
 * @since 0.0.0
 */
const staleTemporaryFileAge: Cli_Commands_ConfigIo_StaleTemporaryFileAge = 60 * 1000;

/**
 * Config IO - Sweep Stale Temporary Files.
 *
 * Removes temp files left in a folder by earlier interrupted secret writes. Only
 * names matching our own temp pattern and older than a minute are removed.
 *
 * @param {Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_FolderDir} folderDir - Folder dir.
 *
 * @returns {Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_Returns}
 *
 * @since 0.0.0
 */
function sweepStaleTemporaryFiles(folderDir: Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_FolderDir): Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_Returns {
  const cutoff: Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_Cutoff = Date.now() - staleTemporaryFileAge;

  for (const entry of readdirSync(folderDir, { withFileTypes: true })) {
    if (entry.isFile() === false || isOwnTemporaryFileName(entry.name) === false) {
      continue;
    }

    const entryPath: Cli_Commands_ConfigIo_SweepStaleTemporaryFiles_EntryPath = join(folderDir, entry.name);

    try {
      if (statSync(entryPath).mtimeMs < cutoff) {
        rmSync(entryPath, { force: true });
      }
    } catch {
      // Another process removed or renamed it first.
    }
  }

  return;
}

/**
 * Config IO - Write Secret File Sync.
 *
 * Writes content to a new 0600 temp file beside the target and renames it over
 * the target, so the file is never half written, readable by others, or written
 * through a symlink. Stale temp files from interrupted writes are swept first.
 *
 * @param {Cli_Commands_ConfigIo_WriteSecretFileSync_TargetPath} targetPath - Target path.
 * @param {Cli_Commands_ConfigIo_WriteSecretFileSync_Content}    content    - Content.
 *
 * @returns {Cli_Commands_ConfigIo_WriteSecretFileSync_Returns}
 *
 * @since 0.0.0
 */
export function writeSecretFileSync(
  targetPath: Cli_Commands_ConfigIo_WriteSecretFileSync_TargetPath,
  content: Cli_Commands_ConfigIo_WriteSecretFileSync_Content,
): Cli_Commands_ConfigIo_WriteSecretFileSync_Returns {
  const folderDir: Cli_Commands_ConfigIo_WriteSecretFileSync_FolderDir = dirname(targetPath);
  const fileName: Cli_Commands_ConfigIo_WriteSecretFileSync_FileName = basename(targetPath);

  mkdirSync(folderDir, {
    recursive: true,
    mode: privateFolderMode,
  });

  sweepStaleTemporaryFiles(folderDir);

  const hiddenName: Cli_Commands_ConfigIo_WriteSecretFileSync_HiddenName = (fileName.startsWith('.') === true) ? fileName : `.${fileName}`;
  const temporaryPath: Cli_Commands_ConfigIo_WriteSecretFileSync_TemporaryPath = join(folderDir, `${hiddenName}.${randomBytes(6).toString('hex')}.tmp`);

  try {
    writeFileSync(temporaryPath, content, {
      encoding: 'utf-8',
      flag: 'wx',
      mode: Number.parseInt('600', 8),
    });

    // Some filesystems and umasks ignore the create mode, so set 0600 explicitly before the rename.
    chmodSync(temporaryPath, Number.parseInt('600', 8));
    renameSync(temporaryPath, targetPath);
  } catch (error) {
    rmSync(temporaryPath, { force: true });

    throw error;
  }

  return;
}
