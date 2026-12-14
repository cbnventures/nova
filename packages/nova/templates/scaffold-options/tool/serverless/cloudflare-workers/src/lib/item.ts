import type {
  Lib_Item_AppName,
  Lib_Item_ConfigFileName,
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

export {
  APP_NAME,
  CONFIG_FILE_NAME,
};
