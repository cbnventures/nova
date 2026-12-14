import { Logger } from '@cbnventures/nova/toolkit';

import { loadConfigSync } from './config-io.js';

import type {
  Cli_Commands_Validate_ValidateConfig_Config,
  Cli_Commands_Validate_ValidateConfig_ConfigPath,
  Cli_Commands_Validate_ValidateConfig_Returns,
  Cli_Commands_Validate_ValidateConfig_Settings,
} from '../../types/cli/commands/validate.d.ts';

/**
 * Validate - Config.
 *
 * Loads and validates config.json against the strict Zod schema and logs the
 * resolved Worker settings.
 *
 * @param {Cli_Commands_Validate_ValidateConfig_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_Validate_ValidateConfig_Returns}
 *
 * @since 0.0.0
 */
export function validateConfig(configPath: Cli_Commands_Validate_ValidateConfig_ConfigPath): Cli_Commands_Validate_ValidateConfig_Returns {
  const config: Cli_Commands_Validate_ValidateConfig_Config = loadConfigSync(configPath);
  const settings: Cli_Commands_Validate_ValidateConfig_Settings = config['settings'];

  Logger.info(`Valid config at "${configPath}" (worker: ${settings['worker_name']}).`);

  return config;
}
