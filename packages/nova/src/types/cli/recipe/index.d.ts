import type {
  Shared_NovaConfigDockerHubRecipeName,
  Shared_NovaConfigDockerRecipeName,
  Shared_NovaConfigGithubActionRecipeName,
  Shared_NovaConfigGithubRecipeName,
  Shared_NovaConfigLicenseRecipeName,
  Shared_NovaConfigMiscellaneousRecipeName,
  Shared_NovaConfigNovaConfigRecipeName,
  Shared_NovaConfigPfsenseRecipeName,
  Shared_NovaConfigReadMeRecipeName,
  Shared_NovaConfigTsconfigRecipeName,
  Shared_NovaConfigWorkspaceRecipeName,
  Shared_NovaConfigXcodegenRecipeName,
} from '../../shared.d.ts';

/**
 * CLI - Recipe - Registry.
 *
 * @since 0.14.0
 */
export type Cli_Recipe_Registry = {
  'docker': Cli_Recipe_RegistryEntry[];
  'docker-hub': Cli_Recipe_RegistryEntry[];
  'github': Cli_Recipe_RegistryEntry[];
  'github-action': Cli_Recipe_RegistryEntry[];
  'license': Cli_Recipe_RegistryEntry[];
  'miscellaneous': Cli_Recipe_RegistryEntry[];
  'nova-config': Cli_Recipe_RegistryEntry[];
  'pfsense': Cli_Recipe_RegistryEntry[];
  'read-me': Cli_Recipe_RegistryEntry[];
  'tsconfig': Cli_Recipe_RegistryEntry[];
  'xcodegen': Cli_Recipe_RegistryEntry[];
  'package-json': Cli_Recipe_RegistryEntry[];
};

export type Cli_Recipe_RegistryCategory = keyof Cli_Recipe_Registry;

/**
 * CLI - Recipe - Registry Entry.
 *
 * @since 0.14.0
 */
export type Cli_Recipe_RegistryEntry_Name = Shared_NovaConfigDockerHubRecipeName | Shared_NovaConfigDockerRecipeName | Shared_NovaConfigGithubActionRecipeName | Shared_NovaConfigGithubRecipeName | Shared_NovaConfigLicenseRecipeName | Shared_NovaConfigMiscellaneousRecipeName | Shared_NovaConfigNovaConfigRecipeName | Shared_NovaConfigPfsenseRecipeName | Shared_NovaConfigReadMeRecipeName | Shared_NovaConfigTsconfigRecipeName | Shared_NovaConfigWorkspaceRecipeName | Shared_NovaConfigXcodegenRecipeName;

export type Cli_Recipe_RegistryEntryRunOptions_DryRun = true;

export type Cli_Recipe_RegistryEntryRunOptions_ReplaceFile = true;

export type Cli_Recipe_RegistryEntryRunOptions = {
  dryRun?: Cli_Recipe_RegistryEntryRunOptions_DryRun;
  replaceFile?: Cli_Recipe_RegistryEntryRunOptions_ReplaceFile;
};

export type Cli_Recipe_RegistryEntryRunReturns = Promise<void>;

export type Cli_Recipe_RegistryEntry_Run = (options: Cli_Recipe_RegistryEntryRunOptions) => Cli_Recipe_RegistryEntryRunReturns;

export type Cli_Recipe_RegistryEntry = {
  name: Cli_Recipe_RegistryEntry_Name;
  run: Cli_Recipe_RegistryEntry_Run;
};
