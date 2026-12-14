import type {
  Lib_Item_AppName,
  Lib_Item_ConfigFileName,
  Lib_Item_DefaultWorkerFolder,
  Lib_Item_LegacyRootConfigEntries,
} from '../types/lib/item.d.ts';

/**
 * Item - App Name.
 *
 * Canonical application slug used for XDG config directories, named worker
 * subdirectories, and staged Wrangler bundle folders.
 *
 * @since 0.0.0
 */
const APP_NAME: Lib_Item_AppName = '[__WORKSPACE_NAME__]';

/**
 * Item - Config File Name.
 *
 * Default configuration filename discovered by Nova Bootstrap across the
 * working directory, project root, and XDG directories.
 *
 * @since 0.0.0
 */
const CONFIG_FILE_NAME: Lib_Item_ConfigFileName = 'config.json';

/**
 * Item - Default Worker Folder.
 *
 * Default named XDG worker subdirectory used when seeding first-run configs
 * or migrating legacy un-namespaced root files.
 *
 * @since 0.0.0
 */
const DEFAULT_WORKER_FOLDER: Lib_Item_DefaultWorkerFolder = 'default';

/**
 * Item - Legacy Root Config Entries.
 *
 * Root-level files and directories moved into a named worker subdirectory
 * when migrating legacy un-namespaced XDG configurations.
 *
 * @since 0.0.0
 */
const legacyRootConfigEntries: Lib_Item_LegacyRootConfigEntries = [
  CONFIG_FILE_NAME,
  '.env',
  'wrangler.toml',
  '.wrangler',
];

export {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  legacyRootConfigEntries,
};
