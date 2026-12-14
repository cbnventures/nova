import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';
import prompts from 'prompts';

import { Runner as CloudflareClient } from '../../lib/cloudflare.js';
import { APP_NAME } from '../../lib/item.js';
import { Runner as WranglerAdapter } from '../../lib/wrangler.js';
import {
  loadConfigSync,
  loadEnvForConfig,
  resolveEnvDirForConfig,
  resolveEnvDirsForConfig,
} from './config-io.js';
import { generateWranglerToml, getWranglerTomlPath } from './generate.js';

import type {
  Cli_Commands_Deploy_Deploy_AccountId,
  Cli_Commands_Deploy_Deploy_Config,
  Cli_Commands_Deploy_Deploy_ConfigDir,
  Cli_Commands_Deploy_Deploy_ConfigPath,
  Cli_Commands_Deploy_Deploy_Deployed,
  Cli_Commands_Deploy_Deploy_Interactive,
  Cli_Commands_Deploy_Deploy_Returns,
  Cli_Commands_Deploy_Deploy_Settings,
  Cli_Commands_Deploy_Deploy_Token,
  Cli_Commands_Deploy_Deploy_WranglerTomlPath,
  Cli_Commands_Deploy_Deploy_ZoneInfo,
  Cli_Commands_Deploy_EnvKey,
  Cli_Commands_Deploy_GetZoneInfo_BaseDomain,
  Cli_Commands_Deploy_GetZoneInfo_Candidates,
  Cli_Commands_Deploy_GetZoneInfo_Parts,
  Cli_Commands_Deploy_GetZoneInfo_Returns,
  Cli_Commands_Deploy_GetZoneInfo_Token,
  Cli_Commands_Deploy_GetZoneInfo_Zone,
  Cli_Commands_Deploy_ReadEnvValue_ConfigDir,
  Cli_Commands_Deploy_ReadEnvValue_Content,
  Cli_Commands_Deploy_ReadEnvValue_EnvDirs,
  Cli_Commands_Deploy_ReadEnvValue_EnvPath,
  Cli_Commands_Deploy_ReadEnvValue_Key,
  Cli_Commands_Deploy_ReadEnvValue_Lines,
  Cli_Commands_Deploy_ReadEnvValue_Prefix,
  Cli_Commands_Deploy_ReadEnvValue_ProcessValue,
  Cli_Commands_Deploy_ReadEnvValue_RawValue,
  Cli_Commands_Deploy_ReadEnvValue_Returns,
  Cli_Commands_Deploy_ReadEnvValue_Trimmed,
  Cli_Commands_Deploy_ResolveApiToken_CancelState,
  Cli_Commands_Deploy_ResolveApiToken_ConfigDir,
  Cli_Commands_Deploy_ResolveApiToken_EnvToken,
  Cli_Commands_Deploy_ResolveApiToken_Interactive,
  Cli_Commands_Deploy_ResolveApiToken_PromptResult,
  Cli_Commands_Deploy_ResolveApiToken_Returns,
  Cli_Commands_Deploy_ResolveApiToken_TargetDir,
  Cli_Commands_Deploy_ResolveApiToken_Token,
  Cli_Commands_Deploy_VerifyPermissions_BaseDomain,
  Cli_Commands_Deploy_VerifyPermissions_CancelState,
  Cli_Commands_Deploy_VerifyPermissions_Interactive,
  Cli_Commands_Deploy_VerifyPermissions_Missing,
  Cli_Commands_Deploy_VerifyPermissions_MissingMessage,
  Cli_Commands_Deploy_VerifyPermissions_PromptResult,
  Cli_Commands_Deploy_VerifyPermissions_Returns,
  Cli_Commands_Deploy_VerifyPermissions_Token,
  Cli_Commands_Deploy_VerifyPermissions_ZoneInfo,
  Cli_Commands_Deploy_WriteEnvValue_Content,
  Cli_Commands_Deploy_WriteEnvValue_EnvPath,
  Cli_Commands_Deploy_WriteEnvValue_Key,
  Cli_Commands_Deploy_WriteEnvValue_Lines,
  Cli_Commands_Deploy_WriteEnvValue_Prefix,
  Cli_Commands_Deploy_WriteEnvValue_Returns,
  Cli_Commands_Deploy_WriteEnvValue_TargetDir,
  Cli_Commands_Deploy_WriteEnvValue_Updated,
  Cli_Commands_Deploy_WriteEnvValue_Value,
} from '../../types/cli/commands/deploy.d.ts';

/**
 * Deploy - Env Cloudflare Token Key.
 *
 * Environment variable holding the Cloudflare API token used by both the
 * Cloudflare adapter and the packaged Wrangler deploy subprocess.
 *
 * @since 0.0.0
 */
const ENV_CLOUDFLARE_TOKEN_KEY: Cli_Commands_Deploy_EnvKey = 'CLOUDFLARE_API_TOKEN';

/**
 * Deploy - Strip Quotes.
 *
 * Removes matching single or double quotes wrapping an env file value so
 * tokens saved by hand or by tooling are parsed identically.
 *
 * @param {Cli_Commands_Deploy_ReadEnvValue_RawValue} rawValue - Raw value.
 *
 * @returns {Cli_Commands_Deploy_ReadEnvValue_Trimmed}
 *
 * @since 0.0.0
 */
function stripQuotes(rawValue: Cli_Commands_Deploy_ReadEnvValue_RawValue): Cli_Commands_Deploy_ReadEnvValue_Trimmed {
  const trimmed: Cli_Commands_Deploy_ReadEnvValue_Trimmed = rawValue.trim();

  if (
    (
      trimmed.startsWith('"') === true
      && trimmed.endsWith('"') === true
    )
    || (
      trimmed.startsWith('\'') === true
      && trimmed.endsWith('\'') === true
    )
  ) {
    return trimmed.slice(1, -1).trim();
  }

  return trimmed;
}

/**
 * Deploy - Read Env Value.
 *
 * Resolves a key from the active config folder's .env (with shared fallback
 * directories) first, then falls back to the current process environment.
 *
 * @param {Cli_Commands_Deploy_ReadEnvValue_Key}       key       - Key.
 * @param {Cli_Commands_Deploy_ReadEnvValue_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_Deploy_ReadEnvValue_Returns}
 *
 * @since 0.0.0
 */
export function readEnvValue(
  key: Cli_Commands_Deploy_ReadEnvValue_Key,
  configDir: Cli_Commands_Deploy_ReadEnvValue_ConfigDir,
): Cli_Commands_Deploy_ReadEnvValue_Returns {
  const envDirs: Cli_Commands_Deploy_ReadEnvValue_EnvDirs = resolveEnvDirsForConfig(configDir);

  for (const envDir of envDirs) {
    const envPath: Cli_Commands_Deploy_ReadEnvValue_EnvPath = join(envDir, '.env');

    if (existsSync(envPath) === false) {
      continue;
    }

    const content: Cli_Commands_Deploy_ReadEnvValue_Content = readFileSync(envPath, 'utf-8');
    const lines: Cli_Commands_Deploy_ReadEnvValue_Lines = content.split('\n');
    const prefix: Cli_Commands_Deploy_ReadEnvValue_Prefix = `${key}=`;

    for (const line of lines) {
      const trimmedLine: Cli_Commands_Deploy_ReadEnvValue_Trimmed = line.trim();

      if (trimmedLine.startsWith(prefix) === true) {
        const parsed: Cli_Commands_Deploy_ReadEnvValue_Trimmed = stripQuotes(trimmedLine.slice(prefix.length));

        if (parsed !== '') {
          return parsed;
        }
      }
    }
  }

  const processValue: Cli_Commands_Deploy_ReadEnvValue_ProcessValue = process.env[key];

  return (processValue !== undefined && processValue.trim() !== '') ? processValue.trim() : undefined;
}

/**
 * Deploy - Write Env Value.
 *
 * Saves or updates one secret key in the target .env file with 0600 file
 * permissions so tokens stay readable only by the current user.
 *
 * @param {Cli_Commands_Deploy_WriteEnvValue_Key}       key       - Key.
 * @param {Cli_Commands_Deploy_WriteEnvValue_Value}     value     - Value.
 * @param {Cli_Commands_Deploy_WriteEnvValue_TargetDir} targetDir - Target dir.
 *
 * @returns {Cli_Commands_Deploy_WriteEnvValue_Returns}
 *
 * @since 0.0.0
 */
function writeEnvValue(
  key: Cli_Commands_Deploy_WriteEnvValue_Key,
  value: Cli_Commands_Deploy_WriteEnvValue_Value,
  targetDir: Cli_Commands_Deploy_WriteEnvValue_TargetDir,
): Cli_Commands_Deploy_WriteEnvValue_Returns {
  mkdirSync(targetDir, { recursive: true });

  const envPath: Cli_Commands_Deploy_WriteEnvValue_EnvPath = resolve(targetDir, '.env');
  const prefix: Cli_Commands_Deploy_WriteEnvValue_Prefix = `${key}=`;

  if (existsSync(envPath) === true) {
    const content: Cli_Commands_Deploy_WriteEnvValue_Content = readFileSync(envPath, 'utf-8');
    const lines: Cli_Commands_Deploy_WriteEnvValue_Lines = content.split('\n');
    let updated: Cli_Commands_Deploy_WriteEnvValue_Updated = false;
    const nextLines: Cli_Commands_Deploy_WriteEnvValue_Lines = lines.map((line) => {
      if (line.trim().startsWith(prefix) === true) {
        updated = true;

        return `${key}=${value}`;
      }

      return line;
    });

    if (updated === false) {
      while (nextLines.length > 0 && nextLines[nextLines.length - 1] === '') {
        nextLines.pop();
      }

      nextLines.push(`${key}=${value}`);
    }

    writeFileSync(envPath, `${nextLines.join('\n').trimEnd()}\n`, { mode: Number.parseInt('600', 8) });
    chmodSync(envPath, Number.parseInt('600', 8));

    return;
  }

  writeFileSync(envPath, `${key}=${value}\n`, { mode: Number.parseInt('600', 8) });
  chmodSync(envPath, Number.parseInt('600', 8));

  return;
}

/**
 * Deploy - Resolve API Token.
 *
 * Reads CLOUDFLARE_API_TOKEN from the active config folder's .env (falling
 * back to shared locations) and prompts interactively when missing or expired.
 *
 * @param {Cli_Commands_Deploy_ResolveApiToken_ConfigDir}   configDir   - Config dir.
 * @param {Cli_Commands_Deploy_ResolveApiToken_Interactive} interactive - Interactive.
 *
 * @returns {Cli_Commands_Deploy_ResolveApiToken_Returns}
 *
 * @since 0.0.0
 */
async function resolveApiToken(
  configDir: Cli_Commands_Deploy_ResolveApiToken_ConfigDir,
  interactive: Cli_Commands_Deploy_ResolveApiToken_Interactive,
): Cli_Commands_Deploy_ResolveApiToken_Returns {
  const envToken: Cli_Commands_Deploy_ResolveApiToken_EnvToken = readEnvValue(ENV_CLOUDFLARE_TOKEN_KEY, configDir);

  if (envToken !== undefined) {
    if (await CloudflareClient.verifyToken(envToken) === true) {
      return envToken;
    }

    if (interactive === false) {
      throw new Error('API token in ".env" or the environment is invalid or expired. Update CLOUDFLARE_API_TOKEN and try again.');
    }

    Logger.warn('CLOUDFLARE_API_TOKEN in ".env" or the environment is invalid or expired.');
  } else {
    if (interactive === false) {
      throw new Error('No Cloudflare API token found. Set CLOUDFLARE_API_TOKEN in ".env" or the environment, or run interactive mode.');
    }

    Logger.warn('No Cloudflare API token found. Create a custom token at https://dash.cloudflare.com/profile/api-tokens.');
  }

  const cancelState: Cli_Commands_Deploy_ResolveApiToken_CancelState = { cancelled: false };
  const promptResult: Cli_Commands_Deploy_ResolveApiToken_PromptResult = await prompts({
    type: 'password',
    name: 'apiToken',
    message: 'Paste your Cloudflare API token:',
    validate: (value) => (
      typeof value === 'string'
      && value.trim().length > 0
    )
    || 'Token is required',
  }, {
    onCancel: () => {
      Reflect.set(cancelState, 'cancelled', true);

      return false;
    },
  });

  if (
    cancelState['cancelled'] === true
    || typeof promptResult['apiToken'] !== 'string'
    || promptResult['apiToken'].trim() === ''
  ) {
    return undefined;
  }

  const token: Cli_Commands_Deploy_ResolveApiToken_Token = promptResult['apiToken'].trim();

  if (await CloudflareClient.verifyToken(token) === false) {
    throw new Error('Cloudflare API token is invalid. Check the token and try again.');
  }

  const targetDir: Cli_Commands_Deploy_ResolveApiToken_TargetDir = resolveEnvDirForConfig(configDir) ?? Bootstrap.getConfigDir(APP_NAME);

  writeEnvValue(ENV_CLOUDFLARE_TOKEN_KEY, token, targetDir);

  Logger.info(`Saved CLOUDFLARE_API_TOKEN to "${join(targetDir, '.env')}".`);

  return token;
}

/**
 * Deploy - Get Zone Info.
 *
 * Walks progressively shorter domain suffixes to find the matching Cloudflare
 * zone for settings.base_domain and returns its zone and account identifiers.
 *
 * @param {Cli_Commands_Deploy_GetZoneInfo_Token}      token      - Token.
 * @param {Cli_Commands_Deploy_GetZoneInfo_BaseDomain} baseDomain - Base domain.
 *
 * @returns {Cli_Commands_Deploy_GetZoneInfo_Returns}
 *
 * @since 0.0.0
 */
async function getZoneInfo(
  token: Cli_Commands_Deploy_GetZoneInfo_Token,
  baseDomain: Cli_Commands_Deploy_GetZoneInfo_BaseDomain,
): Cli_Commands_Deploy_GetZoneInfo_Returns {
  const parts: Cli_Commands_Deploy_GetZoneInfo_Parts = baseDomain.split('.');
  const candidates: Cli_Commands_Deploy_GetZoneInfo_Candidates = parts
    .slice(0, parts.length - 1)
    .map((_unused, index) => parts.slice(index).join('.'));

  for (const candidate of candidates) {
    const zone: Cli_Commands_Deploy_GetZoneInfo_Zone = await CloudflareClient.findZone(token, candidate);

    if (zone !== undefined) {
      return zone;
    }
  }

  throw new Error(`Failed to find Cloudflare zone for "${baseDomain}". Add the domain to your Cloudflare account first.`);
}

/**
 * Deploy - Verify Permissions.
 *
 * Resolves the Cloudflare zone for base_domain and verifies that the token
 * has Workers Scripts and Workers Routes permissions.
 *
 * @param {Cli_Commands_Deploy_VerifyPermissions_Token}       token       - Token.
 * @param {Cli_Commands_Deploy_VerifyPermissions_BaseDomain}  baseDomain  - Base domain.
 * @param {Cli_Commands_Deploy_VerifyPermissions_Interactive} interactive - Interactive.
 *
 * @returns {Cli_Commands_Deploy_VerifyPermissions_Returns}
 *
 * @since 0.0.0
 */
async function verifyPermissions(
  token: Cli_Commands_Deploy_VerifyPermissions_Token,
  baseDomain: Cli_Commands_Deploy_VerifyPermissions_BaseDomain,
  interactive: Cli_Commands_Deploy_VerifyPermissions_Interactive,
): Cli_Commands_Deploy_VerifyPermissions_Returns {
  const zoneInfo: Cli_Commands_Deploy_VerifyPermissions_ZoneInfo = await getZoneInfo(token, baseDomain);
  const missing: Cli_Commands_Deploy_VerifyPermissions_Missing = await CloudflareClient.findMissingPermissions(token, zoneInfo['zoneId'], zoneInfo['accountId']);

  if (missing.length === 0) {
    return zoneInfo;
  }

  if (interactive === false) {
    const missingMessage: Cli_Commands_Deploy_VerifyPermissions_MissingMessage = [
      'Cloudflare API token is missing required permissions:',
      ...missing.map((permission) => `  - ${permission}`),
      '',
      'Update your token at https://dash.cloudflare.com/profile/api-tokens',
    ].join('\n');

    throw new Error(missingMessage);
  }

  Logger.warn('Cloudflare API token is missing the following permissions:');

  for (const permission of missing) {
    Logger.warn(`  - ${permission}`);
  }

  Logger.warn('Update your token at https://dash.cloudflare.com/profile/api-tokens');

  const cancelState: Cli_Commands_Deploy_VerifyPermissions_CancelState = { cancelled: false };
  const promptResult: Cli_Commands_Deploy_VerifyPermissions_PromptResult = await prompts({
    type: 'confirm',
    name: 'ready',
    message: 'Permissions updated? Press Enter to retry.',
    initial: true,
  }, {
    onCancel: () => {
      Reflect.set(cancelState, 'cancelled', true);

      return false;
    },
  });

  if (cancelState['cancelled'] === true || promptResult['ready'] !== true) {
    return undefined;
  }

  return verifyPermissions(token, baseDomain, interactive);
}

/**
 * Deploy - Deploy.
 *
 * Loads .env, validates config.json, verifies the Cloudflare API token and
 * optional custom-domain zone permissions, generates wrangler.toml, and runs
 * the packaged Wrangler deploy command.
 *
 * @param {Cli_Commands_Deploy_Deploy_ConfigPath}  configPath    - Config path.
 * @param {Cli_Commands_Deploy_Deploy_Interactive} [interactive] - Interactive.
 *
 * @returns {Cli_Commands_Deploy_Deploy_Returns}
 *
 * @since 0.0.0
 */
export async function deploy(
  configPath: Cli_Commands_Deploy_Deploy_ConfigPath,
  interactive: Cli_Commands_Deploy_Deploy_Interactive = false,
): Cli_Commands_Deploy_Deploy_Returns {
  const configDir: Cli_Commands_Deploy_Deploy_ConfigDir = dirname(resolve(configPath));

  loadEnvForConfig(configDir);

  Logger.info('Validating "config.json"...');

  const config: Cli_Commands_Deploy_Deploy_Config = loadConfigSync(configPath);
  const settings: Cli_Commands_Deploy_Deploy_Settings = config['settings'];

  Logger.info('Checking Cloudflare authentication...');

  const token: Cli_Commands_Deploy_Deploy_Token = await resolveApiToken(configDir, interactive);

  if (token === undefined) {
    Logger.warn('Deployment cancelled.');

    return;
  }

  Reflect.set(process.env, ENV_CLOUDFLARE_TOKEN_KEY, token);

  let accountId: Cli_Commands_Deploy_Deploy_AccountId = undefined;

  if (settings['base_domain'] !== '') {
    Logger.info('Verifying Cloudflare zone and API token permissions...');

    const zoneInfo: Cli_Commands_Deploy_Deploy_ZoneInfo = await verifyPermissions(token, settings['base_domain'], interactive);

    if (zoneInfo === undefined) {
      Logger.warn('Deployment cancelled.');

      return;
    }

    accountId = zoneInfo['accountId'];
  }

  Logger.info('Generating "wrangler.toml" and staged Worker bundle...');

  const wranglerTomlPath: Cli_Commands_Deploy_Deploy_WranglerTomlPath = getWranglerTomlPath(configPath);

  generateWranglerToml(configPath, wranglerTomlPath, accountId);

  Logger.info('Deploying Worker via Wrangler...');

  const deployed: Cli_Commands_Deploy_Deploy_Deployed = WranglerAdapter.deploy(wranglerTomlPath);

  if (deployed === false) {
    throw new Error('Wrangler deployment failed.');
  }

  Logger.info(`Deploy complete for "${settings['worker_name']}".`);

  return;
}
