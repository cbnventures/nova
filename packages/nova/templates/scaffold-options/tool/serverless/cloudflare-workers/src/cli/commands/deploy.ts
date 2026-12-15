import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';
import prompts from 'prompts';

import { Runner as CloudflareClient } from '../../lib/cloudflare.js';
import { APP_NAME, DEFAULT_WORKER_FOLDER } from '../../lib/item.js';
import { cloudflareAccountIdPattern } from '../../lib/regex.js';
import { removeControlCharacters } from '../../lib/text.js';
import { Runner as WranglerAdapter } from '../../lib/wrangler.js';
import {
  loadConfigSync,
  loadEnvForConfig,
  writeSecretFileSync,
} from './config-io.js';
import { generateWranglerToml, getWranglerTomlPath } from './generate.js';

import type {
  Cli_Commands_Deploy_Deploy_AccountId,
  Cli_Commands_Deploy_Deploy_Config,
  Cli_Commands_Deploy_Deploy_ConfigDir,
  Cli_Commands_Deploy_Deploy_ConfigPath,
  Cli_Commands_Deploy_Deploy_Deployed,
  Cli_Commands_Deploy_Deploy_Granted,
  Cli_Commands_Deploy_Deploy_Interactive,
  Cli_Commands_Deploy_Deploy_Returns,
  Cli_Commands_Deploy_Deploy_Settings,
  Cli_Commands_Deploy_Deploy_Token,
  Cli_Commands_Deploy_Deploy_WorkersDev,
  Cli_Commands_Deploy_Deploy_WorkersDevUrl,
  Cli_Commands_Deploy_Deploy_WranglerTomlPath,
  Cli_Commands_Deploy_Deploy_ZoneInfo,
  Cli_Commands_Deploy_EnsurePermissions_AccountId,
  Cli_Commands_Deploy_EnsurePermissions_CancelState,
  Cli_Commands_Deploy_EnsurePermissions_Interactive,
  Cli_Commands_Deploy_EnsurePermissions_Missing,
  Cli_Commands_Deploy_EnsurePermissions_MissingMessage,
  Cli_Commands_Deploy_EnsurePermissions_PromptResult,
  Cli_Commands_Deploy_EnsurePermissions_Returns,
  Cli_Commands_Deploy_EnsurePermissions_Token,
  Cli_Commands_Deploy_EnsurePermissions_ZoneId,
  Cli_Commands_Deploy_EnvKey,
  Cli_Commands_Deploy_GetWorkersDevUrl_AccountId,
  Cli_Commands_Deploy_GetWorkersDevUrl_Returns,
  Cli_Commands_Deploy_GetWorkersDevUrl_Subdomain,
  Cli_Commands_Deploy_GetWorkersDevUrl_Token,
  Cli_Commands_Deploy_GetWorkersDevUrl_WorkerName,
  Cli_Commands_Deploy_GetZoneInfo_BaseDomain,
  Cli_Commands_Deploy_GetZoneInfo_Candidates,
  Cli_Commands_Deploy_GetZoneInfo_Parts,
  Cli_Commands_Deploy_GetZoneInfo_Returns,
  Cli_Commands_Deploy_GetZoneInfo_Token,
  Cli_Commands_Deploy_GetZoneInfo_Zone,
  Cli_Commands_Deploy_IsEnvValueTail_Returns,
  Cli_Commands_Deploy_IsEnvValueTail_Tail,
  Cli_Commands_Deploy_IsEnvValueTail_TrimmedTail,
  Cli_Commands_Deploy_ParseEnvValue_ClosingIndex,
  Cli_Commands_Deploy_ParseEnvValue_Escaped,
  Cli_Commands_Deploy_ParseEnvValue_Position,
  Cli_Commands_Deploy_ParseEnvValue_RawValue,
  Cli_Commands_Deploy_ParseEnvValue_Result,
  Cli_Commands_Deploy_ParseEnvValue_Returns,
  Cli_Commands_Deploy_ParseEnvValue_TrimmedValue,
  Cli_Commands_Deploy_PermissionsFailedHeading,
  Cli_Commands_Deploy_ReadEnvFileValue_Content,
  Cli_Commands_Deploy_ReadEnvFileValue_EnvPath,
  Cli_Commands_Deploy_ReadEnvFileValue_Key,
  Cli_Commands_Deploy_ReadEnvFileValue_Lines,
  Cli_Commands_Deploy_ReadEnvFileValue_Parsed,
  Cli_Commands_Deploy_ReadEnvFileValue_Prefix,
  Cli_Commands_Deploy_ReadEnvFileValue_Returns,
  Cli_Commands_Deploy_ReadEnvFileValue_Trimmed,
  Cli_Commands_Deploy_ReadEnvValue_ConfigDir,
  Cli_Commands_Deploy_ReadEnvValue_EnvPath,
  Cli_Commands_Deploy_ReadEnvValue_FileValue,
  Cli_Commands_Deploy_ReadEnvValue_Key,
  Cli_Commands_Deploy_ReadEnvValue_ProcessValue,
  Cli_Commands_Deploy_ReadEnvValue_Returns,
  Cli_Commands_Deploy_ResolveAccountId_Accounts,
  Cli_Commands_Deploy_ResolveAccountId_CancelState,
  Cli_Commands_Deploy_ResolveAccountId_ConfigDir,
  Cli_Commands_Deploy_ResolveAccountId_ConfiguredAccount,
  Cli_Commands_Deploy_ResolveAccountId_ConfiguredId,
  Cli_Commands_Deploy_ResolveAccountId_Interactive,
  Cli_Commands_Deploy_ResolveAccountId_OnlyAccount,
  Cli_Commands_Deploy_ResolveAccountId_PromptResult,
  Cli_Commands_Deploy_ResolveAccountId_Returns,
  Cli_Commands_Deploy_ResolveAccountId_Token,
  Cli_Commands_Deploy_ResolveApiToken_CancelState,
  Cli_Commands_Deploy_ResolveApiToken_ConfigDir,
  Cli_Commands_Deploy_ResolveApiToken_EnvToken,
  Cli_Commands_Deploy_ResolveApiToken_Interactive,
  Cli_Commands_Deploy_ResolveApiToken_PromptResult,
  Cli_Commands_Deploy_ResolveApiToken_Returns,
  Cli_Commands_Deploy_ResolveApiToken_Token,
  Cli_Commands_Deploy_VerifyPermissions_BaseDomain,
  Cli_Commands_Deploy_VerifyPermissions_Granted,
  Cli_Commands_Deploy_VerifyPermissions_Interactive,
  Cli_Commands_Deploy_VerifyPermissions_Returns,
  Cli_Commands_Deploy_VerifyPermissions_Token,
  Cli_Commands_Deploy_VerifyPermissions_ZoneInfo,
  Cli_Commands_Deploy_WarnAboutSharedRootKey_EnvFilePath,
  Cli_Commands_Deploy_WarnAboutSharedRootKey_Key,
  Cli_Commands_Deploy_WarnAboutSharedRootKey_Returns,
  Cli_Commands_Deploy_WarnAboutSharedRootKey_SharedEnvPath,
  Cli_Commands_Deploy_WarnAboutSharedRootKey_WarningKey,
  Cli_Commands_Deploy_WarnedSharedRootKeys,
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
 * Environment variable holding the Cloudflare API token that deploy reads
 * from .env or the shell and saves after an interactive prompt.
 *
 * @since 0.0.0
 */
const ENV_CLOUDFLARE_TOKEN_KEY: Cli_Commands_Deploy_EnvKey = 'CLOUDFLARE_API_TOKEN';

/**
 * Deploy - Env Cloudflare Account ID Key.
 *
 * Environment variable naming the Cloudflare account for a workers.dev deploy
 * when the API token can reach more than one account.
 *
 * @since 0.0.0
 */
const ENV_CLOUDFLARE_ACCOUNT_ID_KEY: Cli_Commands_Deploy_EnvKey = 'CLOUDFLARE_ACCOUNT_ID';

/**
 * Deploy - Permissions Failed Heading.
 *
 * First line shown above the failed permission labels, in both the
 * non-interactive error and the interactive warning.
 *
 * @since 0.0.0
 */
const PERMISSIONS_FAILED_HEADING: Cli_Commands_Deploy_PermissionsFailedHeading = 'Cloudflare API token needs these permissions:';

/**
 * Deploy - Is Env Value Tail.
 *
 * Whether the text after a closing quote is empty or a "#" comment, the only
 * tails Nova's Bootstrap.loadEnv accepts.
 *
 * @param {Cli_Commands_Deploy_IsEnvValueTail_Tail} tail - Tail.
 *
 * @returns {Cli_Commands_Deploy_IsEnvValueTail_Returns}
 *
 * @since 0.0.0
 */
function isEnvValueTail(tail: Cli_Commands_Deploy_IsEnvValueTail_Tail): Cli_Commands_Deploy_IsEnvValueTail_Returns {
  const trimmedTail: Cli_Commands_Deploy_IsEnvValueTail_TrimmedTail = tail.trim();

  return trimmedTail === '' || trimmedTail.startsWith('#') === true;
}

/**
 * Deploy - Parse Env Value.
 *
 * Parses a raw .env value exactly like Nova's Bootstrap.loadEnv: quoted values may hold "#"
 * and end in a "# comment", an unquoted value is kept as written, and a bad or unclosed
 * quote returns undefined, so the value read always equals the value loaded.
 *
 * @param {Cli_Commands_Deploy_ParseEnvValue_RawValue} rawValue - Raw value.
 *
 * @returns {Cli_Commands_Deploy_ParseEnvValue_Returns}
 *
 * @since 0.0.0
 */
function parseEnvValue(rawValue: Cli_Commands_Deploy_ParseEnvValue_RawValue): Cli_Commands_Deploy_ParseEnvValue_Returns {
  const trimmedValue: Cli_Commands_Deploy_ParseEnvValue_TrimmedValue = rawValue.trim();

  if (trimmedValue.startsWith('\'') === true) {
    const closingIndex: Cli_Commands_Deploy_ParseEnvValue_ClosingIndex = trimmedValue.indexOf('\'', 1);

    if (closingIndex < 0 || isEnvValueTail(trimmedValue.slice(closingIndex + 1)) === false) {
      return undefined;
    }

    return trimmedValue.slice(1, closingIndex);
  }

  if (trimmedValue.startsWith('"') === false) {
    return trimmedValue;
  }

  let result: Cli_Commands_Deploy_ParseEnvValue_Result = '';
  let escaped: Cli_Commands_Deploy_ParseEnvValue_Escaped = false;
  let position: Cli_Commands_Deploy_ParseEnvValue_Position = 1;

  for (const character of trimmedValue.slice(1)) {
    // Advance by UTF-16 code units so a surrogate pair keeps "slice" aligned.
    position += character.length;

    if (escaped === true) {
      // Only an escaped backslash or double quote is unescaped; any other pair stays literal.
      result += (character === '\\' || character === '"') ? character : `\\${character}`;
      escaped = false;

      continue;
    }

    if (character === '\\') {
      escaped = true;

      continue;
    }

    if (character === '"') {
      return (isEnvValueTail(trimmedValue.slice(position)) === true) ? result : undefined;
    }

    result += character;
  }

  return undefined;
}

/**
 * Deploy - Warned Shared Root Keys.
 *
 * Keys already reported by warnAboutSharedRootKey in this process, so a command
 * that reads the same key more than once warns about it only once.
 *
 * @since 0.0.0
 */
const warnedSharedRootKeys: Cli_Commands_Deploy_WarnedSharedRootKeys = new Set();

/**
 * Deploy - Read Env File Value.
 *
 * Reads a key from one .env file the way Nova's Bootstrap.loadEnv would: only a whole
 * "KEY=" line counts ("export KEY=" doesn't), the first accepted line wins, and an empty
 * value counts as unset. Lines are trimmed, so CRLF files read the same as LF.
 *
 * @param {Cli_Commands_Deploy_ReadEnvFileValue_EnvPath} envPath - Env path.
 * @param {Cli_Commands_Deploy_ReadEnvFileValue_Key}     key     - Key.
 *
 * @returns {Cli_Commands_Deploy_ReadEnvFileValue_Returns}
 *
 * @since 0.0.0
 */
function readEnvFileValue(
  envPath: Cli_Commands_Deploy_ReadEnvFileValue_EnvPath,
  key: Cli_Commands_Deploy_ReadEnvFileValue_Key,
): Cli_Commands_Deploy_ReadEnvFileValue_Returns {
  if (existsSync(envPath) === false) {
    return undefined;
  }

  const content: Cli_Commands_Deploy_ReadEnvFileValue_Content = readFileSync(envPath, 'utf-8');
  const lines: Cli_Commands_Deploy_ReadEnvFileValue_Lines = content.split('\n');
  const prefix: Cli_Commands_Deploy_ReadEnvFileValue_Prefix = `${key}=`;

  for (const line of lines) {
    const trimmedLine: Cli_Commands_Deploy_ReadEnvFileValue_Trimmed = line.trim();

    if (trimmedLine.startsWith(prefix) === false) {
      continue;
    }

    const parsed: Cli_Commands_Deploy_ReadEnvFileValue_Parsed = parseEnvValue(trimmedLine.slice(prefix.length));

    if (parsed !== undefined) {
      return (parsed !== '') ? parsed : undefined;
    }
  }

  return undefined;
}

/**
 * Deploy - Warn About Shared Root Key.
 *
 * Writes one line to stderr when a key missing from the active .env is still in the
 * shared root .env, which is no longer read for a worker, so the user can move it.
 *
 * @param {Cli_Commands_Deploy_WarnAboutSharedRootKey_EnvFilePath} envFilePath - Env file path.
 * @param {Cli_Commands_Deploy_WarnAboutSharedRootKey_Key}         key         - Key.
 *
 * @returns {Cli_Commands_Deploy_WarnAboutSharedRootKey_Returns}
 *
 * @since 0.0.0
 */
function warnAboutSharedRootKey(
  envFilePath: Cli_Commands_Deploy_WarnAboutSharedRootKey_EnvFilePath,
  key: Cli_Commands_Deploy_WarnAboutSharedRootKey_Key,
): Cli_Commands_Deploy_WarnAboutSharedRootKey_Returns {
  let sharedEnvPath: Cli_Commands_Deploy_WarnAboutSharedRootKey_SharedEnvPath = '';

  try {
    sharedEnvPath = join(dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER)), '.env');
  } catch {
    return;
  }

  const warningKey: Cli_Commands_Deploy_WarnAboutSharedRootKey_WarningKey = `${envFilePath}\0${key}`;

  if (
    resolve(sharedEnvPath) === resolve(envFilePath)
    || warnedSharedRootKeys.has(warningKey) === true
    || readEnvFileValue(sharedEnvPath, key) === undefined
  ) {
    return;
  }

  warnedSharedRootKeys.add(warningKey);

  // stderr keeps command output clean for scripts.
  process.stderr.write(`${key} is in "${sharedEnvPath}", which isn't read for this Worker anymore. Move it into "${envFilePath}".\n`);

  return;
}

/**
 * Deploy - Read Env Value.
 *
 * Reads a key from the .env beside the active config.json only, then falls
 * back to the shell environment. No other folder's .env is ever consulted.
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
  const envPath: Cli_Commands_Deploy_ReadEnvValue_EnvPath = join(configDir, '.env');
  const fileValue: Cli_Commands_Deploy_ReadEnvValue_FileValue = readEnvFileValue(envPath, key);

  if (fileValue !== undefined) {
    return fileValue;
  }

  warnAboutSharedRootKey(envPath, key);

  const processValue: Cli_Commands_Deploy_ReadEnvValue_ProcessValue = process.env[key];

  return (processValue !== undefined && processValue.trim() !== '') ? processValue.trim() : undefined;
}

/**
 * Deploy - Write Env Value.
 *
 * Saves or updates one secret key in the target .env file through the shared
 * atomic 0600 writer, which also sweeps stale temp files from that folder.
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
  const envPath: Cli_Commands_Deploy_WriteEnvValue_EnvPath = resolve(targetDir, '.env');
  const prefix: Cli_Commands_Deploy_WriteEnvValue_Prefix = `${key}=`;

  let nextContent: Cli_Commands_Deploy_WriteEnvValue_Content = `${key}=${value}\n`;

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

    nextContent = `${nextLines.join('\n').trimEnd()}\n`;
  }

  writeSecretFileSync(envPath, nextContent);

  return;
}

/**
 * Deploy - Resolve API Token.
 *
 * Reads CLOUDFLARE_API_TOKEN from the .env beside config.json (falling back
 * to the shell) and prompts interactively when missing or expired.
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

    Logger.warn('No Cloudflare API token found. Create a user API token at https://dash.cloudflare.com/profile/api-tokens, or an account API token under Manage account > Account API tokens.');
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

  writeEnvValue(ENV_CLOUDFLARE_TOKEN_KEY, token, configDir);

  Logger.info(`Saved CLOUDFLARE_API_TOKEN to "${join(configDir, '.env')}".`);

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
 * Deploy - Ensure Permissions.
 *
 * Verifies that the token has Workers Scripts permission on the account, plus
 * Workers Routes on the zone when a custom domain zone is given. Interactive
 * mode lets the user fix the token and retry; false means the user cancelled.
 *
 * @param {Cli_Commands_Deploy_EnsurePermissions_Token}       token       - Token.
 * @param {Cli_Commands_Deploy_EnsurePermissions_ZoneId}      zoneId      - Zone id.
 * @param {Cli_Commands_Deploy_EnsurePermissions_AccountId}   accountId   - Account id.
 * @param {Cli_Commands_Deploy_EnsurePermissions_Interactive} interactive - Interactive.
 *
 * @returns {Cli_Commands_Deploy_EnsurePermissions_Returns}
 *
 * @since 0.0.0
 */
async function ensurePermissions(
  token: Cli_Commands_Deploy_EnsurePermissions_Token,
  zoneId: Cli_Commands_Deploy_EnsurePermissions_ZoneId,
  accountId: Cli_Commands_Deploy_EnsurePermissions_AccountId,
  interactive: Cli_Commands_Deploy_EnsurePermissions_Interactive,
): Cli_Commands_Deploy_EnsurePermissions_Returns {
  const missing: Cli_Commands_Deploy_EnsurePermissions_Missing = await CloudflareClient.findMissingPermissions(token, zoneId, accountId);

  if (missing.length === 0) {
    return true;
  }

  if (interactive === false) {
    const missingMessage: Cli_Commands_Deploy_EnsurePermissions_MissingMessage = [
      PERMISSIONS_FAILED_HEADING,
      ...missing.map((permission) => `  - ${permission}`),
      '',
      'Update your user API token at https://dash.cloudflare.com/profile/api-tokens, or your account API token under Manage account > Account API tokens.',
    ].join('\n');

    throw new Error(missingMessage);
  }

  Logger.warn(PERMISSIONS_FAILED_HEADING);

  for (const permission of missing) {
    Logger.warn(`  - ${permission}`);
  }

  Logger.warn('Update your user API token at https://dash.cloudflare.com/profile/api-tokens, or your account API token under Manage account > Account API tokens.');

  const cancelState: Cli_Commands_Deploy_EnsurePermissions_CancelState = { cancelled: false };
  const promptResult: Cli_Commands_Deploy_EnsurePermissions_PromptResult = await prompts({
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
    return false;
  }

  return ensurePermissions(token, zoneId, accountId, interactive);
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
  const granted: Cli_Commands_Deploy_VerifyPermissions_Granted = await ensurePermissions(token, zoneInfo['zoneId'], zoneInfo['accountId'], interactive);

  return (granted === true) ? zoneInfo : undefined;
}

/**
 * Deploy - Resolve Account ID.
 *
 * Picks the workers.dev account: CLOUDFLARE_ACCOUNT_ID (from the .env beside
 * config.json, then the shell) when the token reaches it, else the only account,
 * else an interactive choice. Returns undefined when the user cancels the choice.
 *
 * @param {Cli_Commands_Deploy_ResolveAccountId_Token}       token       - Token.
 * @param {Cli_Commands_Deploy_ResolveAccountId_ConfigDir}   configDir   - Config dir.
 * @param {Cli_Commands_Deploy_ResolveAccountId_Interactive} interactive - Interactive.
 *
 * @returns {Cli_Commands_Deploy_ResolveAccountId_Returns}
 *
 * @since 0.0.0
 */
export async function resolveAccountId(
  token: Cli_Commands_Deploy_ResolveAccountId_Token,
  configDir: Cli_Commands_Deploy_ResolveAccountId_ConfigDir,
  interactive: Cli_Commands_Deploy_ResolveAccountId_Interactive,
): Cli_Commands_Deploy_ResolveAccountId_Returns {
  const accounts: Cli_Commands_Deploy_ResolveAccountId_Accounts = await CloudflareClient.listAccounts(token);

  if (accounts.length === 0) {
    throw new Error('This API token can\'t reach any Cloudflare account. Give it access to the account that should run the Worker at https://dash.cloudflare.com/profile/api-tokens.');
  }

  const configuredId: Cli_Commands_Deploy_ResolveAccountId_ConfiguredId = readEnvValue(ENV_CLOUDFLARE_ACCOUNT_ID_KEY, configDir);

  if (configuredId !== undefined) {
    if (cloudflareAccountIdPattern.test(configuredId) === false) {
      throw new Error('CLOUDFLARE_ACCOUNT_ID in ".env" or the environment is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');
    }

    const configuredAccount: Cli_Commands_Deploy_ResolveAccountId_ConfiguredAccount = accounts.find((account) => account['id'].toLowerCase() === configuredId.toLowerCase());

    if (configuredAccount === undefined) {
      throw new Error(`CLOUDFLARE_ACCOUNT_ID ending in "${configuredId.slice(-4)}" is not an account this API token can reach. Check the account ID in ".env" or the environment.`);
    }

    return configuredAccount['id'];
  }

  const onlyAccount: Cli_Commands_Deploy_ResolveAccountId_OnlyAccount = (accounts.length === 1) ? accounts[0] : undefined;

  if (onlyAccount !== undefined) {
    return onlyAccount['id'];
  }

  if (interactive === false) {
    throw new Error('This API token can reach more than one Cloudflare account. Set CLOUDFLARE_ACCOUNT_ID in ".env" or the environment, or run interactive mode.');
  }

  const cancelState: Cli_Commands_Deploy_ResolveAccountId_CancelState = { cancelled: false };
  const promptResult: Cli_Commands_Deploy_ResolveAccountId_PromptResult = await prompts({
    type: 'select',
    name: 'accountId',
    message: 'Which Cloudflare account should run this Worker?',
    choices: accounts.map((account) => ({
      title: `${removeControlCharacters(account['name'])} (${account['id']})`,
      value: account['id'],
    })),
  }, {
    onCancel: () => {
      Reflect.set(cancelState, 'cancelled', true);

      return false;
    },
  });

  if (cancelState['cancelled'] === true || typeof promptResult['accountId'] !== 'string') {
    return undefined;
  }

  Logger.info(`Set CLOUDFLARE_ACCOUNT_ID=${promptResult['accountId']} in "${join(configDir, '.env')}" to skip this question next time.`);

  return promptResult['accountId'];
}

/**
 * Deploy - Get Workers Dev URL.
 *
 * Builds the https://<worker_name>.<subdomain>.workers.dev address from the
 * account's workers.dev subdomain, or returns undefined when none is registered.
 *
 * @param {Cli_Commands_Deploy_GetWorkersDevUrl_Token}      token      - Token.
 * @param {Cli_Commands_Deploy_GetWorkersDevUrl_AccountId}  accountId  - Account id.
 * @param {Cli_Commands_Deploy_GetWorkersDevUrl_WorkerName} workerName - Worker name.
 *
 * @returns {Cli_Commands_Deploy_GetWorkersDevUrl_Returns}
 *
 * @since 0.0.0
 */
export async function getWorkersDevUrl(
  token: Cli_Commands_Deploy_GetWorkersDevUrl_Token,
  accountId: Cli_Commands_Deploy_GetWorkersDevUrl_AccountId,
  workerName: Cli_Commands_Deploy_GetWorkersDevUrl_WorkerName,
): Cli_Commands_Deploy_GetWorkersDevUrl_Returns {
  const subdomain: Cli_Commands_Deploy_GetWorkersDevUrl_Subdomain = await CloudflareClient.getWorkersSubdomain(token, accountId);

  return (subdomain !== undefined) ? `https://${workerName}.${subdomain}.workers.dev` : undefined;
}

/**
 * Deploy - Deploy.
 *
 * Validates config.json and the API token, finds the account (from the domain
 * zone, or for workers.dev with its subdomain), checks permissions, generates
 * wrangler.toml, runs Wrangler, and prints the workers.dev URL when there is one.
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

  const workersDev: Cli_Commands_Deploy_Deploy_WorkersDev = settings['base_domain'] === '';
  let accountId: Cli_Commands_Deploy_Deploy_AccountId = undefined;
  let workersDevUrl: Cli_Commands_Deploy_Deploy_WorkersDevUrl = undefined;

  if (workersDev === false) {
    Logger.info('Verifying Cloudflare zone and API token permissions...');

    const zoneInfo: Cli_Commands_Deploy_Deploy_ZoneInfo = await verifyPermissions(token, settings['base_domain'], interactive);

    if (zoneInfo === undefined) {
      Logger.warn('Deployment cancelled.');

      return;
    }

    accountId = zoneInfo['accountId'];
  } else {
    Logger.info('No custom domain set. Finding the Cloudflare account for workers.dev...');

    accountId = await resolveAccountId(token, configDir, interactive);

    if (accountId === undefined) {
      Logger.warn('Deployment cancelled.');

      return;
    }

    Logger.info('Verifying API token permissions...');

    const granted: Cli_Commands_Deploy_Deploy_Granted = await ensurePermissions(token, undefined, accountId, interactive);

    if (granted === false) {
      Logger.warn('Deployment cancelled.');

      return;
    }

    Logger.info('Looking up the workers.dev subdomain...');

    // Wrangler only checks the subdomain after uploading, so stop here first when there is none.
    workersDevUrl = await getWorkersDevUrl(token, accountId, settings['worker_name']);

    if (workersDevUrl === undefined) {
      throw new Error(`This Cloudflare account has no workers.dev subdomain yet, so the Worker would have no public address. Register one at https://dash.cloudflare.com/${encodeURIComponent(accountId)}/workers/onboarding, then run deploy again.`);
    }
  }

  Logger.info('Generating "wrangler.toml" and staged Worker bundle...');

  const wranglerTomlPath: Cli_Commands_Deploy_Deploy_WranglerTomlPath = getWranglerTomlPath(configPath);

  generateWranglerToml(configPath, wranglerTomlPath, accountId);

  Logger.info('Deploying Worker via Wrangler...');

  const deployed: Cli_Commands_Deploy_Deploy_Deployed = WranglerAdapter.deploy(wranglerTomlPath, token, accountId);

  if (deployed === false) {
    throw new Error('Wrangler deployment failed.');
  }

  Logger.info(`Deploy complete for "${settings['worker_name']}".`);

  if (workersDevUrl !== undefined) {
    Logger.info(`Worker URL: ${workersDevUrl}`);
  }

  return;
}
