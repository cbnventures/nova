import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';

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
  Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir,
  Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_ListWorkerFolders_Returns,
  Cli_Commands_ConfigIo_LoadConfigSync_ConfigPath,
  Cli_Commands_ConfigIo_LoadConfigSync_Parsed,
  Cli_Commands_ConfigIo_LoadConfigSync_RawContent,
  Cli_Commands_ConfigIo_LoadConfigSync_ResolvedPath,
  Cli_Commands_ConfigIo_LoadConfigSync_Returns,
  Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvDir,
  Cli_Commands_ConfigIo_LoadEnvForConfig_Returns,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder,
  Cli_Commands_ConfigIo_ParseConfigOrThrow_ConfigPath,
  Cli_Commands_ConfigIo_ParseConfigOrThrow_Input,
  Cli_Commands_ConfigIo_ParseConfigOrThrow_Returns,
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
  Cli_Commands_ConfigIo_ResolveEnvDirForConfig_ConfigDir,
  Cli_Commands_ConfigIo_ResolveEnvDirForConfig_Returns,
  Cli_Commands_ConfigIo_ResolveEnvDirsForConfig_ConfigDir,
  Cli_Commands_ConfigIo_ResolveEnvDirsForConfig_Returns,
  Cli_Commands_ConfigIo_SaveConfigSync_Config,
  Cli_Commands_ConfigIo_SaveConfigSync_ConfigPath,
  Cli_Commands_ConfigIo_SaveConfigSync_Normalized,
  Cli_Commands_ConfigIo_SaveConfigSync_Returns,
  Cli_Commands_ConfigIo_SaveConfigSync_Validated,
} from '../../types/cli/commands/config-io.d.ts';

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
 * Config IO - Migrate Legacy Root Config.
 *
 * Safely moves legacy un-namespaced root config files and directories into a
 * named XDG worker folder without clobbering existing destination entries.
 *
 * @param {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder} [targetFolder] - Target folder.
 *
 * @returns {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns}
 *
 * @since 0.0.0
 */
export function migrateLegacyRootConfig(targetFolder: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder = DEFAULT_WORKER_FOLDER): Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns {
  return Bootstrap.migrateRootConfigToSubdir(APP_NAME, targetFolder, [...legacyRootConfigEntries]);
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
 * Config IO - Resolve Env Dir For Config.
 *
 * Resolves the highest-priority .env directory for a selected config folder so
 * per-folder overrides take priority before falling back to shared locations.
 *
 * @param {Cli_Commands_ConfigIo_ResolveEnvDirForConfig_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_ResolveEnvDirForConfig_Returns}
 *
 * @since 0.0.0
 */
export function resolveEnvDirForConfig(configDir: Cli_Commands_ConfigIo_ResolveEnvDirForConfig_ConfigDir): Cli_Commands_ConfigIo_ResolveEnvDirForConfig_Returns {
  return Bootstrap.resolveFileDir(APP_NAME, '.env', [
    configDir,
    'cwd',
    'project-root',
    'config-dir',
  ]);
}

/**
 * Config IO - Resolve Env Dirs For Config.
 *
 * Resolves all .env directories in priority order so per-folder overrides take
 * precedence while shared root .env files continue supplying fallback keys.
 *
 * @param {Cli_Commands_ConfigIo_ResolveEnvDirsForConfig_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_ResolveEnvDirsForConfig_Returns}
 *
 * @since 0.0.0
 */
export function resolveEnvDirsForConfig(configDir: Cli_Commands_ConfigIo_ResolveEnvDirsForConfig_ConfigDir): Cli_Commands_ConfigIo_ResolveEnvDirsForConfig_Returns {
  return Bootstrap.resolveFileDirs(APP_NAME, '.env', [
    configDir,
    'cwd',
    'project-root',
    'config-dir',
  ]);
}

/**
 * Config IO - Load Env For Config.
 *
 * Finds the active .env directory for the selected config folder and loads it
 * through Nova Bootstrap.
 *
 * @param {Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_LoadEnvForConfig_Returns}
 *
 * @since 0.0.0
 */
export function loadEnvForConfig(configDir: Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir): Cli_Commands_ConfigIo_LoadEnvForConfig_Returns {
  const envDir: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvDir = resolveEnvDirForConfig(configDir);

  if (envDir !== undefined) {
    Bootstrap.loadEnv(envDir);
  }

  return envDir;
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
    mkdirSync(dirname(configPath), { recursive: true });
    copyFileSync(samplePath, configPath);
  }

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

  mkdirSync(dirname(resolvedPath), { recursive: true });
  writeFileSync(resolvedPath, `${JSON.stringify(normalized, null, 2)}\n`, 'utf-8');

  return normalized;
}
