import type { Lib_Cloudflare_Account, Lib_Cloudflare_ZoneInfo } from '../../lib/cloudflare.d.ts';
import type { Lib_Schema_Config, Lib_Schema_Settings } from '../../lib/schema.d.ts';

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_EnvKey = string;

export type Cli_Commands_Deploy_PermissionsFailedHeading = string;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_IsEnvValueTail_Tail = string;

export type Cli_Commands_Deploy_IsEnvValueTail_TrimmedTail = string;

export type Cli_Commands_Deploy_IsEnvValueTail_Returns = boolean;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_ParseEnvValue_RawValue = string;

export type Cli_Commands_Deploy_ParseEnvValue_TrimmedValue = string;

export type Cli_Commands_Deploy_ParseEnvValue_ClosingIndex = number;

export type Cli_Commands_Deploy_ParseEnvValue_Result = string;

export type Cli_Commands_Deploy_ParseEnvValue_Escaped = boolean;

export type Cli_Commands_Deploy_ParseEnvValue_Position = number;

export type Cli_Commands_Deploy_ParseEnvValue_Returns = string | undefined;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_ReadEnvFileValue_EnvPath = string;

export type Cli_Commands_Deploy_ReadEnvFileValue_Key = string;

export type Cli_Commands_Deploy_ReadEnvFileValue_Content = string;

export type Cli_Commands_Deploy_ReadEnvFileValue_Lines = string[];

export type Cli_Commands_Deploy_ReadEnvFileValue_Prefix = string;

export type Cli_Commands_Deploy_ReadEnvFileValue_Trimmed = string;

export type Cli_Commands_Deploy_ReadEnvFileValue_Parsed = string | undefined;

export type Cli_Commands_Deploy_ReadEnvFileValue_Returns = string | undefined;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_WarnedSharedRootKeys = Set<string>;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_WarnAboutSharedRootKey_EnvFilePath = string;

export type Cli_Commands_Deploy_WarnAboutSharedRootKey_Key = string;

export type Cli_Commands_Deploy_WarnAboutSharedRootKey_SharedEnvPath = string;

export type Cli_Commands_Deploy_WarnAboutSharedRootKey_WarningKey = string;

export type Cli_Commands_Deploy_WarnAboutSharedRootKey_Returns = void;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_ReadEnvValue_Key = string;

export type Cli_Commands_Deploy_ReadEnvValue_ConfigDir = string;

export type Cli_Commands_Deploy_ReadEnvValue_EnvPath = string;

export type Cli_Commands_Deploy_ReadEnvValue_FileValue = string | undefined;

export type Cli_Commands_Deploy_ReadEnvValue_ProcessValue = string | undefined;

export type Cli_Commands_Deploy_ReadEnvValue_Returns = string | undefined;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_WriteEnvValue_Key = string;

export type Cli_Commands_Deploy_WriteEnvValue_Value = string;

export type Cli_Commands_Deploy_WriteEnvValue_TargetDir = string;

export type Cli_Commands_Deploy_WriteEnvValue_EnvPath = string;

export type Cli_Commands_Deploy_WriteEnvValue_Prefix = string;

export type Cli_Commands_Deploy_WriteEnvValue_Content = string;

export type Cli_Commands_Deploy_WriteEnvValue_Lines = string[];

export type Cli_Commands_Deploy_WriteEnvValue_Updated = boolean;

export type Cli_Commands_Deploy_WriteEnvValue_Returns = void;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_ResolveApiToken_ConfigDir = string;

export type Cli_Commands_Deploy_ResolveApiToken_Interactive = boolean;

export type Cli_Commands_Deploy_ResolveApiToken_EnvToken = string | undefined;

export type Cli_Commands_Deploy_ResolveApiToken_CancelState = {
  cancelled: boolean;
};

export type Cli_Commands_Deploy_ResolveApiToken_PromptResult = Record<string, unknown>;

export type Cli_Commands_Deploy_ResolveApiToken_Token = string;

export type Cli_Commands_Deploy_ResolveApiToken_Returns = Promise<string | undefined>;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_GetZoneInfo_Token = string;

export type Cli_Commands_Deploy_GetZoneInfo_BaseDomain = string;

export type Cli_Commands_Deploy_GetZoneInfo_Parts = string[];

export type Cli_Commands_Deploy_GetZoneInfo_Candidates = string[];

export type Cli_Commands_Deploy_GetZoneInfo_Zone = Lib_Cloudflare_ZoneInfo | undefined;

export type Cli_Commands_Deploy_GetZoneInfo_Returns = Promise<Lib_Cloudflare_ZoneInfo>;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_EnsurePermissions_Token = string;

export type Cli_Commands_Deploy_EnsurePermissions_ZoneId = string | undefined;

export type Cli_Commands_Deploy_EnsurePermissions_AccountId = string;

export type Cli_Commands_Deploy_EnsurePermissions_Interactive = boolean;

export type Cli_Commands_Deploy_EnsurePermissions_Missing = string[];

export type Cli_Commands_Deploy_EnsurePermissions_MissingMessage = string;

export type Cli_Commands_Deploy_EnsurePermissions_CancelState = {
  cancelled: boolean;
};

export type Cli_Commands_Deploy_EnsurePermissions_PromptResult = Record<string, unknown>;

export type Cli_Commands_Deploy_EnsurePermissions_Returns = Promise<boolean>;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_VerifyPermissions_Token = string;

export type Cli_Commands_Deploy_VerifyPermissions_BaseDomain = string;

export type Cli_Commands_Deploy_VerifyPermissions_Interactive = boolean;

export type Cli_Commands_Deploy_VerifyPermissions_ZoneInfo = Lib_Cloudflare_ZoneInfo;

export type Cli_Commands_Deploy_VerifyPermissions_Granted = boolean;

export type Cli_Commands_Deploy_VerifyPermissions_Returns = Promise<Lib_Cloudflare_ZoneInfo | undefined>;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_ResolveAccountId_Token = string;

export type Cli_Commands_Deploy_ResolveAccountId_ConfigDir = string;

export type Cli_Commands_Deploy_ResolveAccountId_Interactive = boolean;

export type Cli_Commands_Deploy_ResolveAccountId_Accounts = Lib_Cloudflare_Account[];

export type Cli_Commands_Deploy_ResolveAccountId_ConfiguredId = string | undefined;

export type Cli_Commands_Deploy_ResolveAccountId_ConfiguredAccount = Lib_Cloudflare_Account | undefined;

export type Cli_Commands_Deploy_ResolveAccountId_OnlyAccount = Lib_Cloudflare_Account | undefined;

export type Cli_Commands_Deploy_ResolveAccountId_CancelState = {
  cancelled: boolean;
};

export type Cli_Commands_Deploy_ResolveAccountId_PromptResult = Record<string, unknown>;

export type Cli_Commands_Deploy_ResolveAccountId_Returns = Promise<string | undefined>;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_GetWorkersDevUrl_Token = string;

export type Cli_Commands_Deploy_GetWorkersDevUrl_AccountId = string;

export type Cli_Commands_Deploy_GetWorkersDevUrl_WorkerName = string;

export type Cli_Commands_Deploy_GetWorkersDevUrl_Subdomain = string | undefined;

export type Cli_Commands_Deploy_GetWorkersDevUrl_Returns = Promise<string | undefined>;

/**
 * Deploy.
 *
 * @since 0.0.0
 */
export type Cli_Commands_Deploy_Deploy_ConfigPath = string;

export type Cli_Commands_Deploy_Deploy_Interactive = boolean;

export type Cli_Commands_Deploy_Deploy_ConfigDir = string;

export type Cli_Commands_Deploy_Deploy_Config = Lib_Schema_Config;

export type Cli_Commands_Deploy_Deploy_Settings = Lib_Schema_Settings;

export type Cli_Commands_Deploy_Deploy_Token = string | undefined;

export type Cli_Commands_Deploy_Deploy_WorkersDev = boolean;

export type Cli_Commands_Deploy_Deploy_AccountId = string | undefined;

export type Cli_Commands_Deploy_Deploy_WorkersDevUrl = string | undefined;

export type Cli_Commands_Deploy_Deploy_ZoneInfo = Lib_Cloudflare_ZoneInfo | undefined;

export type Cli_Commands_Deploy_Deploy_Granted = boolean;

export type Cli_Commands_Deploy_Deploy_WranglerTomlPath = string;

export type Cli_Commands_Deploy_Deploy_Deployed = boolean;

export type Cli_Commands_Deploy_Deploy_Returns = Promise<void>;
