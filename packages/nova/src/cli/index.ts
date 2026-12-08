#!/usr/bin/env node
import chalk from 'chalk';
import { Command } from 'commander';

import {
  LIB_CONSTANTS_RUN_WORKSPACES_DEFAULT_CONCURRENCY,
  libConstantsSecretOptionFlags,
} from '../lib/constants.js';
import { readPackageJsonFile } from '../lib/package-files.js';
import {
  LIB_REGEX_PATTERN_ANSI,
  LIB_REGEX_PATTERN_ERROR_PREFIX,
  LIB_REGEX_PATTERN_NOVA_PREFIX,
  LIB_REGEX_PATTERN_WHITESPACE,
} from '../lib/regex.js';
import { Bootstrap, CLIHeader, Logger } from '../toolkit/index.js';
import { Runner as CliGenerateGithubFunding } from './generate/github/funding.js';
import { Runner as CliGenerateGithubIssueTemplate } from './generate/github/issue-template.js';
import { Runner as CliGenerateGithubWorkflowsBlueprint } from './generate/github/workflows-blueprint.js';
import { Runner as CliGenerateMustHavesAgentConventions } from './generate/must-haves/agent-conventions.js';
import { Runner as CliGenerateMustHavesAttributeFiles } from './generate/must-haves/attribute-files.js';
import { Runner as CliGenerateMustHavesDotenv } from './generate/must-haves/dotenv.js';
import { Runner as CliGenerateMustHavesEditorconfig } from './generate/must-haves/editorconfig.js';
import { Runner as CliGenerateMustHavesIgnoreFiles } from './generate/must-haves/ignore-files.js';
import { Runner as CliGenerateMustHavesLicense } from './generate/must-haves/license.js';
import { Runner as CliGenerateMustHavesReadMe } from './generate/must-haves/read-me.js';
import { Runner as CliIntegrationAppStoreConnect } from './integration/app-store-connect.js';
import { Runner as CliIntegrationDiscordDeveloperPortal } from './integration/discord-developer-portal.js';
import { Runner as CliIntegrationGooglePlayConsole } from './integration/google-play-console.js';
import { Runner as CliIntegration } from './integration/index.js';
import { Runner as CliRecipeDockerHubSyncIdentity } from './recipe/docker-hub/sync-identity.js';
import { Runner as CliRecipeDockerHubSyncPolicies } from './recipe/docker-hub/sync-policies.js';
import { Runner as CliRecipeDockerSyncImage } from './recipe/docker/sync-image.js';
import { Runner as CliRecipeGithubActionSyncIdentity } from './recipe/github-action/sync-identity.js';
import { Runner as CliRecipeGithubSyncActions } from './recipe/github/sync-actions.js';
import { Runner as CliRecipeGithubSyncFeatures } from './recipe/github/sync-features.js';
import { Runner as CliRecipeGithubSyncIdentity } from './recipe/github/sync-identity.js';
import { Runner as CliRecipeGithubSyncLabels } from './recipe/github/sync-labels.js';
import { Runner as CliRecipeGithubSyncPolicies } from './recipe/github/sync-policies.js';
import { Runner as CliRecipeGithubSyncRulesets } from './recipe/github/sync-rulesets.js';
import { Runner as CliRecipeGithubSyncSecurity } from './recipe/github/sync-security.js';
import { Runner as CliRecipeLicenseUpdateCopyright } from './recipe/license/update-copyright.js';
import { Runner as CliRecipeMiscellaneousFixMarkdownTables } from './recipe/miscellaneous/fix-markdown-tables.js';
import { Runner as CliRecipeMiscellaneousRemoveOperatingSystemFiles } from './recipe/miscellaneous/remove-operating-system-files.js';
import { Runner as CliRecipeMiscellaneousSyncVersions } from './recipe/miscellaneous/sync-versions.js';
import { Runner as CliRecipeNovaConfigNormalizeOrder } from './recipe/nova-config/normalize-order.js';
import { Runner as CliRecipePackageJsonCleanup } from './recipe/package-json/cleanup.js';
import { Runner as CliRecipePackageJsonNormalizeArtifacts } from './recipe/package-json/normalize-artifacts.js';
import { Runner as CliRecipePackageJsonNormalizeBundler } from './recipe/package-json/normalize-bundler.js';
import { Runner as CliRecipePackageJsonNormalizeDependencies } from './recipe/package-json/normalize-dependencies.js';
import { Runner as CliRecipePackageJsonNormalizeModules } from './recipe/package-json/normalize-modules.js';
import { Runner as CliRecipePackageJsonNormalizeTooling } from './recipe/package-json/normalize-tooling.js';
import { Runner as CliRecipePackageJsonSyncEnvironment } from './recipe/package-json/sync-environment.js';
import { Runner as CliRecipePackageJsonSyncIdentity } from './recipe/package-json/sync-identity.js';
import { Runner as CliRecipePackageJsonSyncOwnership } from './recipe/package-json/sync-ownership.js';
import { Runner as CliRecipePfsenseSyncIdentity } from './recipe/pfsense/sync-identity.js';
import { Runner as CliRecipeReadMeUpdateBadges } from './recipe/read-me/update-badges.js';
import { Runner as CliRecipeReadMeUpdateCredits } from './recipe/read-me/update-credits.js';
import { Runner as CliRecipeReadMeUpdateDocumentation } from './recipe/read-me/update-documentation.js';
import { Runner as CliRecipeReadMeUpdateHeader } from './recipe/read-me/update-header.js';
import { Runner as CliRecipeReadMeUpdateIntroduction } from './recipe/read-me/update-introduction.js';
import { Runner as CliRecipeTsconfigSyncReferences } from './recipe/tsconfig/sync-references.js';
import { Runner as CliRecipeXcodegenExcludeAgentFolders } from './recipe/xcodegen/exclude-agent-folders.js';
import { Runner as CliScaffoldAppAndroid } from './scaffold/app/android.js';
import { Runner as CliScaffoldAppApple } from './scaffold/app/apple.js';
import { Runner as CliScaffoldAppAstro } from './scaffold/app/astro.js';
import { Runner as CliScaffoldAppDiscordBot } from './scaffold/app/discord-bot.js';
import { Runner as CliScaffoldAppExpressjs } from './scaffold/app/expressjs.js';
import { Runner as CliScaffoldAppNextjs } from './scaffold/app/nextjs.js';
import { Runner as CliScaffoldAppVite } from './scaffold/app/vite.js';
import { Runner as CliScaffoldDocsDocusaurus } from './scaffold/docs/docusaurus.js';
import { Runner as CliScaffoldPackageGithubAction } from './scaffold/package/github-action.js';
import { Runner as CliScaffoldPackageHomebridge } from './scaffold/package/homebridge.js';
import { Runner as CliScaffoldPackagePfSense } from './scaffold/package/pfsense.js';
import { Runner as CliScaffoldPackageRust } from './scaffold/package/rust.js';
import { Runner as CliScaffoldPackageSynology } from './scaffold/package/synology.js';
import { Runner as CliScaffoldStarterBase } from './scaffold/starter/base.js';
import { Runner as CliScaffoldToolServerless } from './scaffold/tool/serverless.js';
import { Runner as CliUtilityChangelog } from './utility/changelog.js';
import { Runner as CliUtilityConfigure } from './utility/configure.js';
import { Runner as CliUtilityCrossEnv } from './utility/cross-env.js';
import { Runner as CliUtilityRunRecipes } from './utility/run-recipes.js';
import { Runner as CliUtilityRunScripts } from './utility/run-scripts.js';
import { Runner as CliUtilityRunWorkspaces } from './utility/run-workspaces.js';
import { Runner as CliUtilityTranspile } from './utility/transpile.js';
import { Runner as CliUtilityTypeCheck } from './utility/type-check.js';
import { Runner as CliUtilityVersion } from './utility/version.js';

import type {
  Cli_Index_CLI_Constructor_HeaderText,
  Cli_Index_CLI_ExecuteCommand_Command,
  Cli_Index_CLI_ExecuteCommand_CommandArguments,
  Cli_Index_CLI_ExecuteCommand_CommandError,
  Cli_Index_CLI_ExecuteCommand_CommandLabel,
  Cli_Index_CLI_ExecuteCommand_ErrorMessage,
  Cli_Index_CLI_ExecuteCommand_MatchedInlineSecretOptionFlag,
  Cli_Index_CLI_ExecuteCommand_MatchedSecretOptionFlag,
  Cli_Index_CLI_ExecuteCommand_Options,
  Cli_Index_CLI_ExecuteCommand_RedactedCommandArguments,
  Cli_Index_CLI_ExecuteCommand_RedactNextArgument,
  Cli_Index_CLI_ExecuteCommand_Returns,
  Cli_Index_CLI_ExecuteCommand_Target,
  Cli_Index_CLI_GetCommandUsage_AliasCommand,
  Cli_Index_CLI_GetCommandUsage_AliasLine,
  Cli_Index_CLI_GetCommandUsage_AliasLineStripped,
  Cli_Index_CLI_GetCommandUsage_Command,
  Cli_Index_CLI_GetCommandUsage_CommandAliases,
  Cli_Index_CLI_GetCommandUsage_CommandName,
  Cli_Index_CLI_GetCommandUsage_CommandUsage,
  Cli_Index_CLI_GetCommandUsage_FullCommand,
  Cli_Index_CLI_GetCommandUsage_FullLine,
  Cli_Index_CLI_GetCommandUsage_FullLineStripped,
  Cli_Index_CLI_GetCommandUsage_ParentAliasSeparated,
  Cli_Index_CLI_GetCommandUsage_ParentCommand,
  Cli_Index_CLI_GetCommandUsage_ParentCommandAliases,
  Cli_Index_CLI_GetCommandUsage_ParentCommandName,
  Cli_Index_CLI_GetCommandUsage_Returns,
  Cli_Index_CLI_GetCommandUsage_UsagePipeSeparator,
  Cli_Index_CLI_GetHeader_Returns,
  Cli_Index_CLI_GetSubcommandTerm_Category,
  Cli_Index_CLI_GetSubcommandTerm_CategoryPipeSeparator,
  Cli_Index_CLI_GetSubcommandTerm_Command,
  Cli_Index_CLI_GetSubcommandTerm_Names,
  Cli_Index_CLI_GetSubcommandTerm_Returns,
  Cli_Index_CLI_GetSubcommandTerm_Usage,
  Cli_Index_CLI_HandleCliError_ProcessedText,
  Cli_Index_CLI_HandleCliError_Returns,
  Cli_Index_CLI_HandleCliError_Text,
  Cli_Index_CLI_Program,
  Cli_Index_CLI_RegisterCommands_CrossEnvOptions,
  Cli_Index_CLI_RegisterCommands_Generate,
  Cli_Index_CLI_RegisterCommands_GenerateGitHub,
  Cli_Index_CLI_RegisterCommands_GenerateMustHaves,
  Cli_Index_CLI_RegisterCommands_Integration,
  Cli_Index_CLI_RegisterCommands_IntegrationAppStoreConnect,
  Cli_Index_CLI_RegisterCommands_IntegrationDiscordDeveloperPortal,
  Cli_Index_CLI_RegisterCommands_IntegrationGooglePlayConsole,
  Cli_Index_CLI_RegisterCommands_Recipe,
  Cli_Index_CLI_RegisterCommands_RecipeDocker,
  Cli_Index_CLI_RegisterCommands_RecipeDockerHub,
  Cli_Index_CLI_RegisterCommands_RecipeGithub,
  Cli_Index_CLI_RegisterCommands_RecipeGithubAction,
  Cli_Index_CLI_RegisterCommands_RecipeLicense,
  Cli_Index_CLI_RegisterCommands_RecipeMiscellaneous,
  Cli_Index_CLI_RegisterCommands_RecipeNovaConfig,
  Cli_Index_CLI_RegisterCommands_RecipePackageJson,
  Cli_Index_CLI_RegisterCommands_RecipePfsense,
  Cli_Index_CLI_RegisterCommands_RecipeReadMe,
  Cli_Index_CLI_RegisterCommands_RecipeTsconfig,
  Cli_Index_CLI_RegisterCommands_RecipeXcodegen,
  Cli_Index_CLI_RegisterCommands_Returns,
  Cli_Index_CLI_RegisterCommands_RunScriptsOptions,
  Cli_Index_CLI_RegisterCommands_RunWorkspacesOptions,
  Cli_Index_CLI_RegisterCommands_Scaffold,
  Cli_Index_CLI_RegisterCommands_ScaffoldApp,
  Cli_Index_CLI_RegisterCommands_ScaffoldDocs,
  Cli_Index_CLI_RegisterCommands_ScaffoldPackage,
  Cli_Index_CLI_RegisterCommands_ScaffoldStarter,
  Cli_Index_CLI_RegisterCommands_ScaffoldTool,
  Cli_Index_CLI_RegisterCommands_Utility,
  Cli_Index_CLI_StyleText_CategoryFunctions,
  Cli_Index_CLI_StyleText_CategoryStyles,
  Cli_Index_CLI_StyleText_ColoredText,
  Cli_Index_CLI_StyleText_Returns,
  Cli_Index_CLI_StyleText_Text,
  Cli_Index_CLI_StyleText_TitleFunctions,
  Cli_Index_CLI_StyleText_TitleStyles,
  Cli_Index_CLI_StyleText_Type,
  Cli_Index_EnvConfig,
  Cli_Index_EnvConfigDirectory,
  Cli_Index_EnvDir,
  Cli_Index_EnvErrorMessage,
  Cli_Index_EnvFileName,
  Cli_Index_EnvLoadDir,
  Cli_Index_EnvLoadFailed,
  Cli_Index_EnvMismatches,
  Cli_Index_EnvProfilesEnabled,
  Cli_Index_EnvSearchOrder,
  Cli_Index_IsDotenvGenerator,
  Cli_Index_PackageJson,
  Cli_Index_StartupArguments,
} from '../types/cli/index.d.ts';

/**
 * CLI - Startup Arguments.
 *
 * Captures the requested command before dotenv loading so output routing can be
 * selected before bootstrap or shared command code emits a log line.
 *
 * @since 0.50.0
 */
const startupArguments: Cli_Index_StartupArguments = process.argv.slice(2);

if (
  (
    startupArguments[0] === 'utility'
    || startupArguments[0] === 'util'
  )
  && (
    startupArguments[1] === 'changelog'
    || startupArguments[1] === 'log'
  )
  && startupArguments.includes('--notes') === true
) {
  Logger.redirectStdoutToStderr();
}

/**
 * CLI - package.json.
 *
 * Reads Nova's own package.json at the package root so the CLI header shows the
 * installed version from the same file npm publishes.
 *
 * @since 0.49.0
 */
const packageJson: Cli_Index_PackageJson = readPackageJsonFile('package.json') as Cli_Index_PackageJson;

/**
 * CLI - Env Config.
 *
 * Resolves the nearest "nova.config.json" boundary and its profile mode once, so file
 * discovery, mismatch validation, and loading all read the same config.
 *
 * @since 0.59.0
 */
const envConfig: Cli_Index_EnvConfig = Bootstrap.resolveEnvConfig(process.cwd());

/**
 * CLI - Env Profiles Enabled.
 *
 * Reports whether the resolved config enables environment profiles, which decides
 * whether the CLI reads the selected profile file or the legacy ".env".
 *
 * @since 0.59.0
 */
const envProfilesEnabled: Cli_Index_EnvProfilesEnabled = envConfig['profilesEnabled'];

/**
 * CLI - Env Config Directory.
 *
 * Holds the directory of the resolved "nova.config.json", which bounds where project
 * dotenv files are searched so a parent repository's file never leaks in.
 *
 * @since 0.59.0
 */
const envConfigDirectory: Cli_Index_EnvConfigDirectory = envConfig['configDirectory'];

/**
 * CLI - Env Search Order.
 *
 * Lists the places searched for the Nova dotenv file, nearest first, so a project
 * file wins over the user's config directory. A profile file is only read from the project.
 *
 * @since 0.42.0
 */
let envSearchOrder: Cli_Index_EnvSearchOrder = [
  'cwd',
  'project-root',
  'config-dir',
];

if (envConfigDirectory !== undefined) {
  envSearchOrder = (envProfilesEnabled === true) ? [
    'cwd',
    envConfigDirectory,
  ] : [
    'cwd',
    envConfigDirectory,
    'config-dir',
  ];
}

/**
 * CLI - Env File Name.
 *
 * Names the dotenv file the CLI loads: the selected profile's file when profiles are
 * enabled, never a plain ".env" in its place, and ".env" for projects without profiles.
 *
 * @since 0.59.0
 */
const envFileName: Cli_Index_EnvFileName = (envProfilesEnabled === true) ? `.env.${Bootstrap.getEnvProfile()}` : '.env';

/**
 * CLI - Env Dir.
 *
 * Resolves the directory holding the Nova dotenv file by searching the cwd, project
 * root, and config directory so environment variables load before commands run.
 *
 * @since 0.21.0
 */
const envDir: Cli_Index_EnvDir = Bootstrap.resolveFileDir('nova', envFileName, envSearchOrder);

/**
 * CLI - Env Mismatches.
 *
 * Lists wrong-group dotenv files in the cwd and the config directory, such as a
 * plain ".env" while profiles are enabled, so the CLI refuses to start before any command
 * runs. Only file names are checked, never values.
 *
 * @since 0.59.0
 */
const envMismatches: Cli_Index_EnvMismatches = Bootstrap.findEnvMismatches(process.cwd(), envConfig);

/**
 * CLI - Is Dotenv Generator.
 *
 * Detects "nova generate must-haves dotenv" and its aliases, which must still run
 * when dotenv files mismatch because that generator is how they get cleaned up.
 *
 * @since 0.59.0
 */
const isDotenvGenerator: Cli_Index_IsDotenvGenerator = (
  (
    startupArguments[0] === 'generate'
    || startupArguments[0] === 'gen'
  )
  && (
    startupArguments[1] === 'must-haves'
    || startupArguments[1] === 'must'
  )
  && (
    startupArguments[2] === 'dotenv'
    || startupArguments[2] === 'env'
  )
);

/**
 * CLI - Env Load Dir.
 *
 * Picks the directory passed to the loader: the cwd when it holds mismatched files, so
 * the loader rejects them, otherwise the discovered dotenv directory.
 *
 * @since 0.59.0
 */
const envLoadDir: Cli_Index_EnvLoadDir = (envMismatches.length > 0) ? process.cwd() : envDir;

/**
 * CLI - Env Load Failed.
 *
 * Records a rejected dotenv setup so the CLI exits non-zero with only the error
 * message instead of a stack trace, and never runs the requested command.
 *
 * @since 0.59.0
 */
let envLoadFailed: Cli_Index_EnvLoadFailed = false;

if (envLoadDir !== undefined) {
  try {
    Bootstrap.loadEnv(envLoadDir, undefined, envConfig);
  } catch (error) {
    const envErrorMessage: Cli_Index_EnvErrorMessage = (error instanceof Error) ? error.message : String(error);

    if (isDotenvGenerator === true) {
      Logger.customize({
        name: 'cli',
        purpose: 'loadEnv',
      }).debug(`Skipped loading dotenv files so the dotenv generator can clean them up. ${envErrorMessage}`);
    } else {
      Logger.error(envErrorMessage);

      envLoadFailed = true;

      process.exitCode = 1;
    }
  }
}

/**
 * CLI.
 *
 * Entry point for the Nova command-line interface that
 * registers all commands and dispatches user input through
 * Commander to the appropriate handler.
 *
 * @since 0.11.0
 */
class CLI {
  /**
   * CLI - Program.
   *
   * Holds the Commander instance that owns all registered commands, options, and help output
   * configuration for the CLI session.
   *
   * @private
   *
   * @since 0.11.0
   */
  readonly #program: Cli_Index_CLI_Program = new Command() as Cli_Index_CLI_Program;

  /**
   * CLI - Constructor.
   *
   * Configures the Commander program with custom help formatting, registers every command
   * tree, then parses process.argv to dispatch handlers.
   *
   * @since 0.11.0
   */
  public constructor() {
    (async () => {
      const headerText: Cli_Index_CLI_Constructor_HeaderText = this.getHeader();

      this.#program
        .name('nova')
        .usage('<command> <subcommand> [options]')
        .description('CLI for the Common Developer')
        .commandsGroup('Commands:')
        .configureOutput({
          writeErr: (text) => process.stdout.write(text),
          outputError: (text) => this.handleCliError(text),
        })
        .configureHelp({
          commandDescription: () => '',
          commandUsage: (command) => this.getCommandUsage(command),
          sortSubcommands: true,
          styleDescriptionText: (text) => this.styleText('description', text),
          styleTitle: (text) => this.styleText('title', text),
          subcommandTerm: (command) => this.getSubcommandTerm(command),
        })
        .addHelpText('beforeAll', headerText)
        .helpCommand(false)
        .helpOption('-h, --help', 'Display the help menu')
        .allowExcessArguments(false)
        .enablePositionalOptions()
        .showHelpAfterError();

      // Register commands into Commander.
      this.registerCommands();

      // Parse command-line arguments and dispatch to handlers.
      await this.#program.parseAsync(process.argv);

      return;
    })();

    return;
  }

  /**
   * CLI - Register Commands.
   *
   * Builds the full command tree for generate, recipe, scaffold, and utility groups. Each leaf
   * command delegates via executeCommand.
   *
   * @private
   *
   * @returns {Cli_Index_CLI_RegisterCommands_Returns}
   *
   * @since 0.11.0
   */
  private registerCommands(): Cli_Index_CLI_RegisterCommands_Returns {
    /**
     * CLI - Register Commands - Generate.
     *
     * Parent command for GitHub config and must-have file generators. Aliased as "gen"
     * for brevity.
     *
     * @since 0.11.0
     */
    const generate: Cli_Index_CLI_RegisterCommands_Generate = this.#program
      .command('generate')
      .alias('gen')
      .usage('<subcommand> [options]')
      .description('Generate vendor or must-have files for projects')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    const generateGitHub: Cli_Index_CLI_RegisterCommands_GenerateGitHub = generate
      .command('github')
      .alias('gh')
      .usage('<subcommand> [options]')
      .description('Generate GitHub configuration files')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    generateGitHub
      .command('funding')
      .usage('[options]')
      .description('Create a .github/FUNDING.yml file for sponsor links')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateGithubFunding['run']);

        return;
      });

    generateGitHub
      .command('issue-template')
      .alias('issue')
      .usage('[options]')
      .description('Create .github/ISSUE_TEMPLATE files for issue forms')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateGithubIssueTemplate['run']);

        return;
      });

    generateGitHub
      .command('workflows')
      .usage('[options]')
      .description('Create .github/workflows files for CI/CD automation')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateGithubWorkflowsBlueprint['generate']);

        return;
      });

    const generateMustHaves: Cli_Index_CLI_RegisterCommands_GenerateMustHaves = generate
      .command('must-haves')
      .alias('must')
      .usage('<subcommand> [options]')
      .description('Generate essential project files')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    generateMustHaves
      .command('agent-conventions')
      .alias('agent')
      .usage('[options]')
      .description('Create agent convention files for coding assistants')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateMustHavesAgentConventions['run']);

        return;
      });

    generateMustHaves
      .command('attribute-files')
      .usage('[options]')
      .description('Create configured .gitattributes files from Nova bundles')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original files without creating backups')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateMustHavesAttributeFiles['run']);

        return;
      });

    generateMustHaves
      .command('dotenv')
      .alias('env')
      .usage('[options]')
      .description('Create a .env file for managing local environment secrets')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .option('--prune', 'Remove undeclared keys from the local .env (prompts before stripping)')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateMustHavesDotenv['run']);

        return;
      });

    generateMustHaves
      .command('editorconfig')
      .usage('[options]')
      .description('Create a .editorconfig file for consistent coding styles')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateMustHavesEditorconfig['run']);

        return;
      });

    generateMustHaves
      .command('ignore-files')
      .usage('[options]')
      .description('Create configured physical ignore files from Nova bundles')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original files without creating backups')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateMustHavesIgnoreFiles['run']);

        return;
      });

    generateMustHaves
      .command('license')
      .alias('lic')
      .usage('[options]')
      .description('Create a LICENSE file for project license agreements')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateMustHavesLicense['run']);

        return;
      });

    generateMustHaves
      .command('read-me')
      .alias('read')
      .usage('[options]')
      .description('Create a baseline README.md file for your project')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliGenerateMustHavesReadMe['run']);

        return;
      });

    /**
     * CLI - Register Commands - Integration.
     *
     * Parent command for developer-facing vendor services. Category invocations
     * open interactive menus while leaf commands remain automation friendly.
     *
     * @since 0.34.0
     */
    const integration: Cli_Index_CLI_RegisterCommands_Integration = this.#program
      .command('integration')
      .alias('int')
      .usage('[subcommand] [options]')
      .description('Apply local project assets through supported vendor services')
      .commandsGroup('Subcommands:')
      .helpCommand(false)
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegration['run']);

        return;
      });

    const integrationAppStoreConnect: Cli_Index_CLI_RegisterCommands_IntegrationAppStoreConnect = integration
      .command('app-store-connect')
      .alias('asc')
      .usage('[subcommand] [options]')
      .description('Build, upload, and submit apps, and publish metadata, screenshots, and creative assets with App Store Connect')
      .commandsGroup('Subcommands:')
      .helpCommand(false)
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegration['appStoreConnect']);

        return;
      });

    integrationAppStoreConnect
      .command('build')
      .usage('[options]')
      .description('Archive, export, and validate App Store binaries without uploading')
      .option('--build-number <number>', 'App Store build number (CFBundleVersion)')
      .option('--bundle-id <id>', 'App Store application bundle identifier')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--issuer-id <id>', 'App Store Connect API issuer ID (required: altool accepts only team keys)')
      .option('--key-id <id>', 'Select one discovered App Store Connect API key')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--plan', 'Sign in, check build numbers, and display the plan without building')
      .option('--platforms <platforms>', 'Comma-separated platform selection')
      .option('--version <version>', 'App Store marketing version')
      .option('--workspace <workspace>', 'Configured Apple workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationAppStoreConnect['build']);

        return;
      });

    integrationAppStoreConnect
      .command('creative-assets')
      .usage('[options]')
      .description('Replace selected App Store creative assets')
      .option('--bundle-id <id>', 'App Store application bundle identifier')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--issuer-id <id>', 'App Store Connect API issuer ID when required by the key')
      .option('--key-id <id>', 'Select one discovered App Store Connect API key')
      .option('--locales <locales>', 'Comma-separated locale selection')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--plan', 'Sign in, compare with App Store Connect, and display the changes without making them')
      .option('--platforms <platforms>', 'Comma-separated platform selection')
      .option('--skip-image-checks', 'Skip local creative asset format, transparency, and size checks')
      .option('--targets <targets>', 'Comma-separated creative asset target selection')
      .option('--version <version>', 'App Store marketing version')
      .option('--workspace <workspace>', 'Configured Apple workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationAppStoreConnect['creativeAssets']);

        return;
      });

    integrationAppStoreConnect
      .command('metadata')
      .usage('[options]')
      .description('Update selected App Store localized metadata')
      .option('--bundle-id <id>', 'App Store application bundle identifier')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--issuer-id <id>', 'App Store Connect API issuer ID when required by the key')
      .option('--key-id <id>', 'Select one discovered App Store Connect API key')
      .option('--locales <locales>', 'Comma-separated locale selection')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--plan', 'Sign in, compare with App Store Connect, and display the changes without making them')
      .option('--platforms <platforms>', 'Comma-separated platform selection')
      .option('--version <version>', 'App Store marketing version')
      .option('--workspace <workspace>', 'Configured Apple workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationAppStoreConnect['metadata']);

        return;
      });

    integrationAppStoreConnect
      .command('screenshots')
      .usage('[options]')
      .description('Replace selected App Store screenshot sets')
      .option('--bundle-id <id>', 'App Store application bundle identifier')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--issuer-id <id>', 'App Store Connect API issuer ID when required by the key')
      .option('--key-id <id>', 'Select one discovered App Store Connect API key')
      .option('--locales <locales>', 'Comma-separated locale selection')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--plan', 'Sign in, compare with App Store Connect, and display the changes without making them')
      .option('--platforms <platforms>', 'Comma-separated platform selection')
      .option('--skip-image-checks', 'Skip local screenshot format, transparency, and size checks')
      .option('--targets <targets>', 'Comma-separated screenshot target selection')
      .option('--version <version>', 'App Store marketing version')
      .option('--workspace <workspace>', 'Configured Apple workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationAppStoreConnect['screenshots']);

        return;
      });

    integrationAppStoreConnect
      .command('submit')
      .usage('[options]')
      .description('Attach the processed build, sync release notes and App Review details, and submit for review')
      .option('--build-number <number>', 'App Store build number (CFBundleVersion)')
      .option('--bundle-id <id>', 'App Store application bundle identifier')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--issuer-id <id>', 'App Store Connect API issuer ID when required by the key')
      .option('--key-id <id>', 'Select one discovered App Store Connect API key')
      .option('--locales <locales>', 'Comma-separated locale selection')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--plan', 'Sign in, compare with App Store Connect, and display the changes without making them')
      .option('--platforms <platforms>', 'Comma-separated platform selection')
      .option('--version <version>', 'App Store marketing version')
      .option('--workspace <workspace>', 'Configured Apple workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationAppStoreConnect['submit']);

        return;
      });

    integrationAppStoreConnect
      .command('upload')
      .usage('[options]')
      .description('Validate and upload App Store binaries')
      .option('--archive <path>', 'Upload this .xcarchive, .ipa, or .pkg instead of the build output (one platform)')
      .option('--build-number <number>', 'App Store build number (CFBundleVersion)')
      .option('--bundle-id <id>', 'App Store application bundle identifier')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--issuer-id <id>', 'App Store Connect API issuer ID (required: altool accepts only team keys)')
      .option('--key-id <id>', 'Select one discovered App Store Connect API key')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--plan', 'Sign in, check build numbers, and display the plan without uploading')
      .option('--platforms <platforms>', 'Comma-separated platform selection')
      .option('--version <version>', 'App Store marketing version')
      .option('--workspace <workspace>', 'Configured Apple workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationAppStoreConnect['upload']);

        return;
      });

    const integrationDiscordDeveloperPortal: Cli_Index_CLI_RegisterCommands_IntegrationDiscordDeveloperPortal = integration
      .command('discord-developer-portal')
      .alias('ddp')
      .usage('<subcommand> [options]')
      .description('Validate local Discord developer credentials')
      .commandsGroup('Subcommands:')
      .helpCommand(false)
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegration['discordDeveloperPortal']);

        return;
      });

    integrationDiscordDeveloperPortal
      .command('validate-token')
      .usage('[options]')
      .description('Validate a Discord bot token without storing it')
      .option('--token <token>', 'Discord bot token; otherwise read DISCORD_TOKEN from .env')
      .option('--workspace <workspace>', 'Configured Discord workspace name or path')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationDiscordDeveloperPortal['validateToken']);

        return;
      });

    const integrationGooglePlayConsole: Cli_Index_CLI_RegisterCommands_IntegrationGooglePlayConsole = integration
      .command('google-play-console')
      .alias('gpc')
      .usage('[subcommand] [options]')
      .description('Build, upload, and publish metadata, screenshots, and graphic assets to Google Play Console')
      .commandsGroup('Subcommands:')
      .helpCommand(false)
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegration['googlePlayConsole']);

        return;
      });

    integrationGooglePlayConsole
      .command('build')
      .usage('[options]')
      .description('Build or verify a signed Android App Bundle for Google Play')
      .option('--aab <path>', 'Verify this existing Android App Bundle instead of building one')
      .option('--build-number <number>', 'Expected versionCode; defaults to app/build.gradle.kts')
      .option('-d, --dry-run', 'Validate and display the plan without running tools, authentication, or changes')
      .option('-n, --non-interactive', 'Disable prompts and require explicit confirmation')
      .option('--package-name <name>', 'Google Play Android package name')
      .option('--plan', 'Sign in and require a versionCode higher than every Google Play track without committing a release')
      .option('--plan-check-play', 'With --plan, open a temporary Play edit to check versionCode and tracks without asking; cancels any open edit for the app')
      .option('--version <version>', 'Expected versionName; defaults to the workspace package.json version')
      .option('--workspace <workspace>', 'Configured Android workspace name or path')
      .option('-y, --yes', 'Confirm the Gradle build')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationGooglePlayConsole['build']);

        return;
      });

    integrationGooglePlayConsole
      .command('graphic-assets')
      .usage('[options]')
      .description('Replace selected Google Play graphic assets')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--locales <locales>', 'Comma-separated locale selection')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--package-name <name>', 'Google Play Android package name')
      .option('--workspace <workspace>', 'Configured Android workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationGooglePlayConsole['graphicAssets']);

        return;
      });

    integrationGooglePlayConsole
      .command('metadata')
      .usage('[options]')
      .description('Update selected Google Play localized metadata')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--locales <locales>', 'Comma-separated locale selection')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--package-name <name>', 'Google Play Android package name')
      .option('--workspace <workspace>', 'Configured Android workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationGooglePlayConsole['metadata']);

        return;
      });

    integrationGooglePlayConsole
      .command('screenshots')
      .usage('[options]')
      .description('Replace selected Google Play screenshot sets')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--locales <locales>', 'Comma-separated locale selection')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--package-name <name>', 'Google Play Android package name')
      .option('--workspace <workspace>', 'Configured Android workspace name or path')
      .option('-y, --yes', 'Confirm the complete mutation plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationGooglePlayConsole['screenshots']);

        return;
      });

    integrationGooglePlayConsole
      .command('upload')
      .usage('[options]')
      .description('Upload a verified Android App Bundle to a Google Play track')
      .option('--aab <path>', 'Android App Bundle to upload; defaults to app/build/outputs/bundle/release/app-release.aab')
      .option('--build-number <number>', 'Expected versionCode; defaults to app/build.gradle.kts')
      .option('-d, --dry-run', 'Validate and display the plan without authentication or changes')
      .option('--locales <locales>', 'Comma-separated locale selection for release notes')
      .option('-n, --non-interactive', 'Disable prompts and require explicit mutation confirmation')
      .option('--package-name <name>', 'Google Play Android package name')
      .option('--plan', 'Sign in, compare with Google Play tracks, and display the release without making it')
      .option('--plan-check-play', 'With --plan, open a temporary Play edit to compare tracks without asking; cancels any open edit for the app')
      .option('--track <track>', 'Release track: internal (default), alpha, beta, or production')
      .option('--version <version>', 'Expected versionName; defaults to the workspace package.json version')
      .option('--workspace <workspace>', 'Configured Android workspace name or path')
      .option('-y, --yes', 'Confirm the complete upload plan')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliIntegrationGooglePlayConsole['upload']);

        return;
      });

    /**
     * CLI - Register Commands - Recipe.
     *
     * Parent command for package.json maintenance recipes. Each subcommand syncs or normalizes
     * a specific set of fields using config.
     *
     * @since 0.11.0
     */
    const recipe: Cli_Index_CLI_RegisterCommands_Recipe = this.#program
      .command('recipe')
      .alias('rcp')
      .usage('<subcommand> [options]')
      .description('Automate routine project maintenance')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    const recipePackageJson: Cli_Index_CLI_RegisterCommands_RecipePackageJson = recipe
      .command('package-json')
      .alias('pkg')
      .usage('<subcommand> [options]')
      .description('Recipes for "package.json" file synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipePackageJson
      .command('cleanup')
      .alias('clean')
      .usage('[options]')
      .description('Remove unsupported keys and reorder remaining keys')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonCleanup['run']);

        return;
      });

    recipePackageJson
      .command('normalize-artifacts')
      .alias('norm-art')
      .usage('[options]')
      .description('Normalize files, bin, man, directories, private, and publishConfig fields')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonNormalizeArtifacts['run']);

        return;
      });

    recipePackageJson
      .command('normalize-bundler')
      .alias('norm-bun')
      .usage('[options]')
      .description('Normalize types, module, sideEffects, and esnext fields')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonNormalizeBundler['run']);

        return;
      });

    recipePackageJson
      .command('normalize-dependencies')
      .alias('norm-dep')
      .usage('[options]')
      .description('Normalize dependency fields with optional version pinning')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonNormalizeDependencies['run']);

        return;
      });

    recipePackageJson
      .command('normalize-modules')
      .alias('norm-mod')
      .usage('[options]')
      .description('Normalize exports, main, type, browser, and imports fields')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonNormalizeModules['run']);

        return;
      });

    recipePackageJson
      .command('normalize-tooling')
      .alias('norm-tool')
      .usage('[options]')
      .description('Normalize scripts, gypfile, config, and workspaces fields')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonNormalizeTooling['run']);

        return;
      });

    recipePackageJson
      .command('sync-environment')
      .alias('sync-env')
      .usage('[options]')
      .description('Sync engines, os, cpu, libc, devEngines, and packageManager fields')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonSyncEnvironment['run']);

        return;
      });

    recipePackageJson
      .command('sync-identity')
      .alias('sync-id')
      .usage('[options]')
      .description('Sync name, version, description, keywords, and license fields')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonSyncIdentity['run']);

        return;
      });

    recipePackageJson
      .command('sync-ownership')
      .alias('sync-own')
      .usage('[options]')
      .description('Sync homepage, bugs, author, contributors, funding, and repository fields')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliRecipePackageJsonSyncOwnership['run']);

        return;
      });

    const recipeNovaConfig: Cli_Index_CLI_RegisterCommands_RecipeNovaConfig = recipe
      .command('nova-config')
      .alias('config')
      .usage('<subcommand> [options]')
      .description('Recipes for "nova.config.json" file synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeNovaConfig
      .command('normalize-order')
      .alias('norm-order')
      .usage('[options]')
      .description('Normalize the top-level key order without changing configured values')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeNovaConfigNormalizeOrder['run']);

        return;
      });

    const recipePfsense: Cli_Index_CLI_RegisterCommands_RecipePfsense = recipe
      .command('pfsense')
      .alias('pfs')
      .usage('<subcommand> [options]')
      .description('Recipes for pfSense package port synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipePfsense
      .command('sync-identity')
      .alias('sync-id')
      .usage('[options]')
      .description('Sync the pfSense port descriptions, COMMENT, WWW, and MAINTAINER from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipePfsenseSyncIdentity['run']);

        return;
      });

    const recipeDocker: Cli_Index_CLI_RegisterCommands_RecipeDocker = recipe
      .command('docker')
      .alias('dk')
      .usage('<subcommand> [options]')
      .description('Recipes for Docker image file synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeDocker
      .command('sync-image')
      .alias('sync-img')
      .usage('[options]')
      .description('Re-render the Dockerfile, compose.yml, and packages/docker files from the image manifest')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeDockerSyncImage['run']);

        return;
      });

    const recipeDockerHub: Cli_Index_CLI_RegisterCommands_RecipeDockerHub = recipe
      .command('docker-hub')
      .alias('dh')
      .usage('<subcommand> [options]')
      .description('Recipes for Docker Hub repository synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeDockerHub
      .command('sync-identity')
      .alias('sync-id')
      .usage('[options]')
      .description('Sync repository description, README overview, and categories to Docker Hub')
      .option('-d, --dry-run', 'Run read-only checks without changing Docker Hub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeDockerHubSyncIdentity['run']);

        return;
      });

    recipeDockerHub
      .command('sync-policies')
      .alias('sync-pol')
      .usage('[options]')
      .description('Sync repository visibility and immutable-tag settings to Docker Hub')
      .option('-d, --dry-run', 'Run read-only checks without changing Docker Hub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeDockerHubSyncPolicies['run']);

        return;
      });

    const recipeGithub: Cli_Index_CLI_RegisterCommands_RecipeGithub = recipe
      .command('github')
      .alias('gh')
      .usage('<subcommand> [options]')
      .description('Recipes for GitHub repository synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeGithub
      .command('sync-actions')
      .alias('sync-act')
      .usage('[options]')
      .description('Sync GitHub Actions permissions, token defaults, and artifact retention')
      .option('-d, --dry-run', 'Run read-only checks without changing GitHub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubSyncActions['run']);

        return;
      });

    recipeGithub
      .command('sync-features')
      .alias('sync-feat')
      .usage('[options]')
      .description('Sync repository feature flags, including Sponsorships, to GitHub')
      .option('-d, --dry-run', 'Run read-only checks without changing GitHub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubSyncFeatures['run']);

        return;
      });

    recipeGithub
      .command('sync-identity')
      .alias('sync-id')
      .usage('[options]')
      .description('Sync repository identity (description, homepage URL, topics) to GitHub')
      .option('-d, --dry-run', 'Run read-only checks without changing GitHub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubSyncIdentity['run']);

        return;
      });

    recipeGithub
      .command('sync-labels')
      .alias('sync-lab')
      .usage('[options]')
      .description('Create or update configured GitHub repository labels')
      .option('-d, --dry-run', 'Run read-only checks without changing GitHub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubSyncLabels['run']);

        return;
      });

    recipeGithub
      .command('sync-policies')
      .alias('sync-pol')
      .usage('[options]')
      .description('Sync repository policies (visibility, merge methods, branch settings) to GitHub')
      .option('-d, --dry-run', 'Run read-only checks without changing GitHub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubSyncPolicies['run']);

        return;
      });

    recipeGithub
      .command('sync-rulesets')
      .alias('sync-rule')
      .usage('[options]')
      .description('Create or update Nova\'s managed default-branch ruleset')
      .option('-d, --dry-run', 'Run read-only checks without changing GitHub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubSyncRulesets['run']);

        return;
      });

    recipeGithub
      .command('sync-security')
      .alias('sync-sec')
      .usage('[options]')
      .description('Sync vulnerability, Dependabot, secret scanning, and push protection settings')
      .option('-d, --dry-run', 'Run read-only checks without changing GitHub settings')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubSyncSecurity['run']);

        return;
      });

    const recipeGithubAction: Cli_Index_CLI_RegisterCommands_RecipeGithubAction = recipe
      .command('github-action')
      .alias('gha')
      .usage('<subcommand> [options]')
      .description('Recipes for GitHub Action manifest synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeGithubAction
      .command('sync-identity')
      .alias('sync-id')
      .usage('[options]')
      .description('Sync the action.yml name, description, and author from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeGithubActionSyncIdentity['run']);

        return;
      });

    const recipeLicense: Cli_Index_CLI_RegisterCommands_RecipeLicense = recipe
      .command('license')
      .alias('lic')
      .usage('<subcommand> [options]')
      .description('Recipes for license file synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeLicense
      .command('update-copyright')
      .alias('update-copy')
      .usage('[options]')
      .description('Refresh the LICENSE copyright holder and year range from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeLicenseUpdateCopyright['run']);

        return;
      });

    const recipeMiscellaneous: Cli_Index_CLI_RegisterCommands_RecipeMiscellaneous = recipe
      .command('miscellaneous')
      .alias('misc')
      .usage('<subcommand> [options]')
      .description('Recipes for project-wide maintenance')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeMiscellaneous
      .command('fix-markdown-tables')
      .alias('fix-md-tables')
      .usage('[options]')
      .description('Format Markdown and MDX tables across the project')
      .option('-c, --check', 'Report formatting drift without writing files')
      .option('-d, --dry-run', 'Preview formatting changes without writing files')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeMiscellaneousFixMarkdownTables['run']);

        return;
      });

    recipeMiscellaneous
      .command('remove-operating-system-files')
      .alias('remove-os-files')
      .usage('[options]')
      .description('Remove enabled operating-system artifacts without touching tracked files')
      .option('-d, --dry-run', 'Preview matching files without removing them')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeMiscellaneousRemoveOperatingSystemFiles['run']);

        return;
      });

    recipeMiscellaneous
      .command('sync-versions')
      .alias('sync-ver')
      .usage('[options]')
      .description('Set each workspace Cargo, Android, and Apple version to the package.json version')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeMiscellaneousSyncVersions['run']);

        return;
      });

    /**
     * CLI - Register Commands - Recipe Read Me.
     *
     * Parent command for the README refresh recipes. Each subcommand splices one marked region
     * of the README.md in place.
     *
     * @since 0.21.0
     */
    const recipeReadMe: Cli_Index_CLI_RegisterCommands_RecipeReadMe = recipe
      .command('read-me')
      .alias('read')
      .usage('<subcommand> [options]')
      .description('Recipes for "README.md" file synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeReadMe
      .command('update-badges')
      .alias('update-badge')
      .usage('[options]')
      .description('Refresh the README.md badges region from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeReadMeUpdateBadges['run']);

        return;
      });

    recipeReadMe
      .command('update-credits')
      .alias('update-credit')
      .usage('[options]')
      .description('Refresh the README.md credits region from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeReadMeUpdateCredits['run']);

        return;
      });

    recipeReadMe
      .command('update-documentation')
      .alias('update-doc')
      .usage('[options]')
      .description('Refresh the README.md documentation region from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeReadMeUpdateDocumentation['run']);

        return;
      });

    recipeReadMe
      .command('update-header')
      .alias('update-head')
      .usage('[options]')
      .description('Refresh the README.md header region from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeReadMeUpdateHeader['run']);

        return;
      });

    recipeReadMe
      .command('update-introduction')
      .alias('update-intro')
      .usage('[options]')
      .description('Refresh the README.md introduction region from nova.config.json')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeReadMeUpdateIntroduction['run']);

        return;
      });

    /**
     * CLI - Register Commands - Recipe Tsconfig.
     *
     * Parent command for the TSConfig recipes. Each subcommand keeps one part of the
     * workspace TSConfig files in sync.
     *
     * @since 0.49.0
     */
    const recipeTsconfig: Cli_Index_CLI_RegisterCommands_RecipeTsconfig = recipe
      .command('tsconfig')
      .alias('tsc')
      .usage('<subcommand> [options]')
      .description('Recipes for TSConfig file synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeTsconfig
      .command('sync-references')
      .alias('sync-ref')
      .usage('[options]')
      .description('Point each reference-only tsconfig.json at its sibling tsconfig.*.json files')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeTsconfigSyncReferences['run']);

        return;
      });

    /**
     * CLI - Register Commands - Recipe Xcodegen.
     *
     * Parent command for the XcodeGen recipes. Each subcommand keeps one part of
     * every Apple workspace's "project.yml" file in step with Nova.
     *
     * @since 0.56.0
     */
    const recipeXcodegen: Cli_Index_CLI_RegisterCommands_RecipeXcodegen = recipe
      .command('xcodegen')
      .alias('xcg')
      .usage('<subcommand> [options]')
      .description('Recipes for XcodeGen project.yml synchronization')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    recipeXcodegen
      .command('exclude-agent-folders')
      .alias('excl-agent')
      .usage('[options]')
      .description('Exclude AI agent folders from every XcodeGen sources entry in Apple workspaces')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options, command) => {
        await this.executeCommand<typeof options>(command.optsWithGlobals(), CliRecipeXcodegenExcludeAgentFolders['run']);

        return;
      });

    /**
     * CLI - Register Commands - Scaffold.
     *
     * Parent command for bootstrapping monorepo-style projects. Groups app, docs, package,
     * starter, and tool templates under a single namespace.
     *
     * @since 0.11.0
     */
    const scaffold: Cli_Index_CLI_RegisterCommands_Scaffold = this.#program
      .command('scaffold')
      .alias('scaf')
      .usage('<subcommand> [options]')
      .description('Bootstrap templated monorepo-style projects')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    const scaffoldApp: Cli_Index_CLI_RegisterCommands_ScaffoldApp = scaffold
      .command('app')
      .usage('<subcommand> [options]')
      .description('Scaffold workspaces')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    scaffoldApp
      .command('android')
      .usage('[options]')
      .description('Scaffold a native Kotlin and Jetpack Compose Android application workspace')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--application-id <id>', 'Android application ID and namespace')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldAppAndroid['run']);

        return;
      });

    scaffoldApp
      .command('apple')
      .usage('[options]')
      .description('Scaffold a SwiftUI Apple application workspace')
      .option('--bundle-id <id>', 'Apple application bundle identifier')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldAppApple['run']);

        return;
      });

    scaffoldApp
      .command('astro')
      .usage('[options]')
      .description('Scaffold an Astro application workspace')
      .option('--adapter <adapter>', 'Server adapter: node or cloudflare')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--docker-image', 'Add Docker packaging for the selected rendering mode')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .option('--rendering <mode>', 'Rendering mode: static or server')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldAppAstro['run']);

        return;
      });

    scaffoldApp
      .command('discord-bot')
      .usage('[options]')
      .description('Scaffold a Discord bot application workspace')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--docker-image', 'Add background-service Docker packaging')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldAppDiscordBot['run']);

        return;
      });

    scaffoldApp
      .command('expressjs')
      .alias('express')
      .usage('[options]')
      .description('Scaffold an Express.js workspace')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--docker-image', 'Add HTTP-service Docker packaging')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldAppExpressjs['run']);

        return;
      });

    scaffoldApp
      .command('nextjs')
      .alias('next')
      .usage('[options]')
      .description('Scaffold a Next.js workspace')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--docker-image', 'Enable standalone output and add Docker packaging')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldAppNextjs['run']);

        return;
      });

    scaffoldApp
      .command('vite')
      .usage('[options]')
      .description('Scaffold a Vite workspace')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--docker-image', 'Add static-site Docker packaging')
      .option('--framework <framework>', 'Framework: vanilla, react, vue, or svelte')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .option('--pwa', 'Add progressive web app support')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldAppVite['run']);

        return;
      });

    const scaffoldDocs: Cli_Index_CLI_RegisterCommands_ScaffoldDocs = scaffold
      .command('docs')
      .usage('<subcommand> [options]')
      .description('Scaffold documentation workspaces')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    scaffoldDocs
      .command('docusaurus')
      .usage('[options]')
      .description('Scaffold a Docusaurus documentation workspace')
      .option('--content <content>', 'Content model: docs or docs-blog')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--docker-image', 'Add static-site Docker packaging')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name')
      .option('--output <dir>', 'Output directory')
      .option('--preset <name>', 'Nova visual preset')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldDocsDocusaurus['run']);

        return;
      });

    const scaffoldPackage: Cli_Index_CLI_RegisterCommands_ScaffoldPackage = scaffold
      .command('package')
      .alias('pkg')
      .usage('<subcommand> [options]')
      .description('Scaffold publishable package workspaces')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    scaffoldPackage
      .command('github-action')
      .alias('action')
      .usage('[options]')
      .description('Scaffold a bundled TypeScript GitHub Action package')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory and package name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldPackageGithubAction['run']);

        return;
      });

    scaffoldPackage
      .command('homebridge')
      .usage('[options]')
      .description('Scaffold a dynamic-platform Homebridge plugin package')
      .option('--custom-ui', 'Add a custom Homebridge Config UI X frontend and backend')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name; homebridge- is added to the package name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldPackageHomebridge['run']);

        return;
      });

    scaffoldPackage
      .command('pfsense')
      .usage('[options]')
      .description('Scaffold a pfSense package with WebGUI and scheduled task support')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name; pfsense-pkg- is added to the package name')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldPackagePfSense['run']);

        return;
      });

    scaffoldPackage
      .command('rust')
      .usage('[options]')
      .description('Scaffold a Cargo workspace package with optional UniFFI bindings')
      .option('--bindings', 'Add UniFFI crates and scripts for Swift, Kotlin, and Android bindings')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name; also prefixes the crate names')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldPackageRust['run']);

        return;
      });

    scaffoldPackage
      .command('synology')
      .usage('[options]')
      .description('Scaffold a noarch Synology DSM 7 package')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory name; synology-pkg- is added to the package name')
      .option('--output <dir>', 'Output directory')
      .option('--usr-local-link', 'Expose the example service through /usr/local/bin with conf/resource')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldPackageSynology['run']);

        return;
      });

    const scaffoldStarter: Cli_Index_CLI_RegisterCommands_ScaffoldStarter = scaffold
      .command('starter')
      .alias('start')
      .usage('<subcommand> [options]')
      .description('Scaffold starter monorepo projects')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    scaffoldStarter
      .command('base')
      .usage('[options]')
      .description('Scaffold a base monorepo project without a framework workspace')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project name')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--output <dir>', 'Output directory')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldStarterBase['run']);

        return;
      });

    const scaffoldTool: Cli_Index_CLI_RegisterCommands_ScaffoldTool = scaffold
      .command('tool')
      .usage('<subcommand> [options]')
      .description('Scaffold distributable tool workspaces')
      .commandsGroup('Subcommands:')
      .helpCommand(false);

    scaffoldTool
      .command('serverless')
      .usage('[options]')
      .description('Scaffold a distributable CLI with a serverless service')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('--install', 'Install dependencies after scaffolding')
      .option('--no-install', 'Skip dependency installation')
      .option('--name <name>', 'Project slug when creating a new monorepo')
      .option('--non-interactive', 'Require every answer as a flag and do not open prompts')
      .option('--workspace-name <name>', 'Workspace directory, npm package, and binary name')
      .option('--output <dir>', 'Output directory')
      .option('--target <target>', 'Deployment target: cloudflare-workers or vercel-functions')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliScaffoldToolServerless['run']);

        return;
      });

    /**
     * CLI - Register Commands - Utility.
     *
     * Parent command for developer helper tools like changelog, version, transpile, and
     * type-check. Aliased as "util" for brevity.
     *
     * @since 0.11.0
     */
    const utility: Cli_Index_CLI_RegisterCommands_Utility = this.#program
      .command('utility')
      .alias('util')
      .usage('<subcommand> [options]')
      .description('Tools for diagnostics, quick checks, and dev helpers')
      .commandsGroup('Subcommands:')
      .enablePositionalOptions()
      .helpCommand(false);

    utility
      .command('changelog')
      .alias('log')
      .usage('[options]')
      .description('Record, fold, release, and print versioned changelogs')
      .option('--record', 'Record a change')
      .option('--release', 'Release accumulated changes')
      .option('--fold', 'Fold changes into an existing version section')
      .option('--notes', 'Print a GitHub release body')
      .option('--test-build', 'Raise native builds to the upcoming version without releasing')
      .option('--add', 'Add an entry while folding')
      .option('--edit', 'Edit an entry while folding')
      .option('--remove', 'Remove an entry while folding')
      .option('-p, --package <name>', 'Package name')
      .option('-c, --category <category>', 'Category (updated, fixed, added, removed)')
      .option('-b, --bump <type>', 'Bump type (major, minor, patch)')
      .option('-m, --message <message>', 'Change description')
      .option('--version <version>', 'Changelog version; --notes accepts v and +build tag forms; --test-build uses it as the native version')
      .option('--entry <number>', 'One-based entry number within the category')
      .option('--match <text>', 'Exact entry text within the category')
      .option('--merge-from <versions>', 'Comma-separated versions to merge into the target')
      .option('--uncategorized-as <category>', 'Assign legacy bullets to a category while merging')
      .option('--no-build-bump', 'Keep the current native build number while folding')
      .option('-d, --dry-run', 'Run without writing any files')
      .action(async (options) => {
        if (options['notes'] === true) {
          await CliUtilityChangelog.run(options);

          return;
        }

        await this.executeCommand<typeof options>(options, CliUtilityChangelog['run']);

        return;
      });

    utility
      .command('configure')
      .alias('config')
      .usage('[options]')
      .description('Create or edit the Nova config for this project')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .option('-s, --status', 'Show the read-only GitHub environment status and exit')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliUtilityConfigure['run']);

        return;
      });

    utility
      .command('cross-env')
      .alias('xenv')
      .usage('<NAME=value...> <command> [arguments...]')
      .description('Set environment variables for one command on any platform')
      .argument('<commandArguments...>', 'Variables, command, and arguments passed to cross-env')
      .allowUnknownOption()
      .passThroughOptions()
      .action(async (commandArguments) => {
        await this.executeCommand<Cli_Index_CLI_RegisterCommands_CrossEnvOptions>({
          commandArguments,
        }, CliUtilityCrossEnv['run']);

        return;
      });

    utility
      .command('run-recipes')
      .alias('run-rcp')
      .usage('[options]')
      .description('Run all configured recipes')
      .option('-d, --dry-run', 'Run without writing any files')
      .option('-r, --replace-file', 'Replace the original file without creating a backup')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliUtilityRunRecipes['run']);

        return;
      });

    utility
      .command('run-scripts')
      .alias('run-scr')
      .usage('<pattern> [options]')
      .description('Run package.json scripts by pattern in sequential or parallel mode')
      .argument('<pattern>', 'Script name pattern (e.g., "build:*")')
      .option('-s, --sequential', 'Run matched scripts one at a time, stopping on failure')
      .option('-p, --parallel', 'Run matched scripts concurrently')
      .option('-b, --buffer <ms>', 'Flush interval in ms for parallel log grouping (default: 500)')
      .option('-n, --node-env <environment>', 'Set NODE_ENV for matched child scripts (development, production, or test)')
      .action(async (pattern, options) => {
        await this.executeCommand<Cli_Index_CLI_RegisterCommands_RunScriptsOptions>({
          ...options,
          pattern,
        }, CliUtilityRunScripts['run']);

        return;
      });

    utility
      .command('run-workspaces')
      .alias('run-ws')
      .usage('<script> [options] [-- <arguments...>]')
      .description('Run dependency-aware scripts across Nova workspaces')
      .argument('<script>', 'Workspace script name')
      .argument('[scriptArgs...]', 'Arguments forwarded to the requested workspace script')
      .option('-a, --artifact <name...>', 'Build the dependency closure and assemble only selected named artifacts')
      .option('-b, --buffer <ms>', 'Flush interval in ms for grouped workspace logs (default: 500)')
      .option('-c, --concurrency <count>', `Override the configured workspace concurrency (unconfigured default: ${LIB_CONSTANTS_RUN_WORKSPACES_DEFAULT_CONCURRENCY})`)
      .option('-k, --continue-on-error', 'Continue independent workspace tasks after a failure')
      .option('-d, --dry-run', 'Print the workspace task plan without running scripts')
      .option('-x, --exclude-workspace <name...>', 'Exclude workspace package names or Nova workspace paths')
      .option('-f, --force', 'Bypass verified cache hits and refresh successful task records')
      .option('-n, --node-env <environment>', 'Set NODE_ENV for workspace scripts (development, production, or test)')
      .option('-w, --workspace <name...>', 'Run only selected workspace package names or Nova workspace paths')
      .action(async (task, scriptArgs, options) => {
        await this.executeCommand<Cli_Index_CLI_RegisterCommands_RunWorkspacesOptions>({
          ...options,
          scriptArgs,
          task,
        }, CliUtilityRunWorkspaces['run']);

        return;
      });

    utility
      .command('transpile')
      .alias('xpile')
      .usage('[options]')
      .description('Transpile TypeScript with filtered diagnostics')
      .option('-p, --project <path>', 'Path to tsconfig.json')
      .option('-w, --watch', 'Watch project files and transpile when they change')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliUtilityTranspile['run']);

        return;
      });

    utility
      .command('type-check')
      .alias('type-chk')
      .usage('[options]')
      .description('Run type checks scoped to project-owned files')
      .option('-p, --project <path>', 'Path to tsconfig.json')
      .option('--pass-with-no-inputs', 'Pass when the project matches no input files')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliUtilityTypeCheck['run']);

        return;
      });

    utility
      .command('version')
      .alias('ver')
      .usage('[options]')
      .description('Snapshot of your development stack versions')
      .option('-a, --all', 'Show all available versions')
      .option('-b, --browser', 'Show web browser versions')
      .option('-e, --env', 'Show environment manager versions')
      .option('-i, --interpreter', 'Show interpreter / runtime versions')
      .option('-n, --node', 'Show Node.js and related package manager versions')
      .option('-o, --os', 'Show operating system details')
      .action(async (options) => {
        await this.executeCommand<typeof options>(options, CliUtilityVersion['run']);

        return;
      });

    return;
  }

  /**
   * CLI - Execute Command.
   *
   * Prints the CLI header and a command label with sensitive values redacted.
   * Every leaf command delegates through this boundary before its target runs.
   *
   * @param {Cli_Index_CLI_ExecuteCommand_Options<Options>} options - Options.
   * @param {Cli_Index_CLI_ExecuteCommand_Target<Options>}  target  - Target.
   *
   * @private
   *
   * @returns {Cli_Index_CLI_ExecuteCommand_Returns}
   *
   * @since 0.11.0
   */
  private async executeCommand<Options>(options: Cli_Index_CLI_ExecuteCommand_Options<Options>, target: Cli_Index_CLI_ExecuteCommand_Target<Options>): Cli_Index_CLI_ExecuteCommand_Returns {
    const commandArguments: Cli_Index_CLI_ExecuteCommand_CommandArguments = process.argv;
    let redactNextArgument: Cli_Index_CLI_ExecuteCommand_RedactNextArgument = false;
    const redactedCommandArguments: Cli_Index_CLI_ExecuteCommand_RedactedCommandArguments = [];

    for (const commandArgument of commandArguments) {
      if (redactNextArgument === true) {
        redactedCommandArguments.push('[REDACTED]');
        redactNextArgument = false;

        continue;
      }

      const matchedSecretOptionFlag: Cli_Index_CLI_ExecuteCommand_MatchedSecretOptionFlag = libConstantsSecretOptionFlags.find(
        (secretOptionFlag) => secretOptionFlag === commandArgument,
      );

      if (matchedSecretOptionFlag !== undefined) {
        redactedCommandArguments.push(matchedSecretOptionFlag);
        redactNextArgument = true;

        continue;
      }

      const matchedInlineSecretOptionFlag: Cli_Index_CLI_ExecuteCommand_MatchedInlineSecretOptionFlag = libConstantsSecretOptionFlags.find(
        (secretOptionFlag) => commandArgument.startsWith(`${secretOptionFlag}=`) === true,
      );

      if (matchedInlineSecretOptionFlag !== undefined) {
        redactedCommandArguments.push(`${matchedInlineSecretOptionFlag}=[REDACTED]`);

        continue;
      }

      redactedCommandArguments.push(commandArgument);
    }

    const command: Cli_Index_CLI_ExecuteCommand_Command = redactedCommandArguments.join(' ').match(LIB_REGEX_PATTERN_NOVA_PREFIX);

    // Write the header.
    process.stdout.write(`${this.getHeader()}\n`);

    // Write the running method.
    const commandLabel: Cli_Index_CLI_ExecuteCommand_CommandLabel = (command !== null) ? command[0] : 'N/A';

    process.stdout.write(`${chalk.bold.bgBlue('CURRENTLY RUNNING:')} ${commandLabel}\n\n`);

    // Attempts to run the passed in function or method; a thrown error becomes a clean message and a failing exit code.
    try {
      await target(options);
    } catch (error) {
      const commandError: Cli_Index_CLI_ExecuteCommand_CommandError = error;
      const errorMessage: Cli_Index_CLI_ExecuteCommand_ErrorMessage = (commandError instanceof Error) ? commandError.message : String(commandError);

      Logger.customize({
        name: 'CLI.executeCommand',
        purpose: 'command',
      }).error(errorMessage);

      if (commandError instanceof Error && commandError.stack !== undefined) {
        Logger.debug(commandError.stack);
      }

      process.exitCode = 1;
    }

    return;
  }

  /**
   * CLI - Get Header.
   *
   * Renders a boxed banner showing the Nova version and tagline via CLIHeader. Used both in
   * addHelpText and at the top of every executeCommand call.
   *
   * @private
   *
   * @returns {Cli_Index_CLI_GetHeader_Returns}
   *
   * @since 0.11.0
   */
  private getHeader(): Cli_Index_CLI_GetHeader_Returns {
    return CLIHeader.render(
      [
        chalk.yellowBright.bold(`Nova v${packageJson['version']}`),
        chalk.redBright.italic('CLI for the Common Developer'),
      ],
      {
        align: 'center',
        marginBottom: 1,
        marginTop: 0,
        paddingX: 1,
        paddingY: 0,
        style: 'round',
        width: 50,
      },
    );
  }

  /**
   * CLI - Get Command Usage.
   *
   * Builds the usage string shown in help output by walking the command ancestry. When aliases
   * differ from names, an alias-based line is appended.
   *
   * @param {Cli_Index_CLI_GetCommandUsage_Command} command - Command.
   *
   * @private
   *
   * @returns {Cli_Index_CLI_GetCommandUsage_Returns}
   *
   * @since 0.11.0
   */
  private getCommandUsage(command: Cli_Index_CLI_GetCommandUsage_Command): Cli_Index_CLI_GetCommandUsage_Returns {
    const commandName: Cli_Index_CLI_GetCommandUsage_CommandName = command.name();
    const commandAliases: Cli_Index_CLI_GetCommandUsage_CommandAliases = command.aliases();
    const commandUsage: Cli_Index_CLI_GetCommandUsage_CommandUsage = command.usage();

    // Store the command path here.
    const fullCommand: Cli_Index_CLI_GetCommandUsage_FullCommand = [
      this.styleText('usage', commandUsage),
      commandName,
    ];

    const usagePipeSeparator: Cli_Index_CLI_GetCommandUsage_UsagePipeSeparator = this.styleText('usage', '|');
    const aliasCommand: Cli_Index_CLI_GetCommandUsage_AliasCommand = [
      this.styleText('usage', commandUsage),
      ...(commandAliases.length > 0) ? [commandAliases.join(usagePipeSeparator)] : [commandName],
    ];

    let parentCommand: Cli_Index_CLI_GetCommandUsage_ParentCommand = command.parent;

    // Walk backwards.
    while (parentCommand !== null) {
      const parentCommandName: Cli_Index_CLI_GetCommandUsage_ParentCommandName = parentCommand.name();
      const parentCommandAliases: Cli_Index_CLI_GetCommandUsage_ParentCommandAliases = parentCommand.aliases();

      fullCommand.push(parentCommandName);

      if (parentCommandAliases.length > 0) {
        const parentAliasSeparated: Cli_Index_CLI_GetCommandUsage_ParentAliasSeparated = parentCommandAliases.join(usagePipeSeparator);

        aliasCommand.push(parentAliasSeparated);
      } else {
        aliasCommand.push(parentCommandName);
      }

      parentCommand = parentCommand.parent;
    }

    const fullLine: Cli_Index_CLI_GetCommandUsage_FullLine = fullCommand.reverse().join(' ');
    const aliasLine: Cli_Index_CLI_GetCommandUsage_AliasLine = aliasCommand.reverse().join(' ');

    // Strip ANSI codes before comparing to avoid false mismatches from styling.
    const fullLineStripped: Cli_Index_CLI_GetCommandUsage_FullLineStripped = fullLine.replace(new RegExp(LIB_REGEX_PATTERN_ANSI, 'g'), '');
    const aliasLineStripped: Cli_Index_CLI_GetCommandUsage_AliasLineStripped = aliasLine.replace(new RegExp(LIB_REGEX_PATTERN_ANSI, 'g'), '');

    if (fullLineStripped === aliasLineStripped) {
      return fullLine;
    }

    return [
      fullLine,
      aliasLine,
    ].join('\n       ');
  }

  /**
   * CLI - Get Subcommand Term.
   *
   * Formats the name and aliases of a subcommand for display in help listings. Applies color
   * based on whether the item is top-level or nested.
   *
   * @param {Cli_Index_CLI_GetSubcommandTerm_Command} command - Command.
   *
   * @private
   *
   * @returns {Cli_Index_CLI_GetSubcommandTerm_Returns}
   *
   * @since 0.11.0
   */
  private getSubcommandTerm(command: Cli_Index_CLI_GetSubcommandTerm_Command): Cli_Index_CLI_GetSubcommandTerm_Returns {
    const category: Cli_Index_CLI_GetSubcommandTerm_Category = (command.parent !== null && command.parent.parent === null) ? 'commands' : 'subcommands';
    const categoryPipeSeparator: Cli_Index_CLI_GetSubcommandTerm_CategoryPipeSeparator = this.styleText(category, '|');
    const names: Cli_Index_CLI_GetSubcommandTerm_Names = [
      command.name(),
      ...command.aliases(),
    ].join(categoryPipeSeparator);
    const usage: Cli_Index_CLI_GetSubcommandTerm_Usage = command.usage();

    return (usage !== '') ? `${names} ${this.styleText(category, usage)}` : names;
  }

  /**
   * CLI - Style Text.
   *
   * Applies chalk color to help output text based on category type and per-title overrides.
   * Called by configureHelp callbacks for consistent style.
   *
   * @param {Cli_Index_CLI_StyleText_Type} type - Type.
   * @param {Cli_Index_CLI_StyleText_Text} text - Text.
   *
   * @private
   *
   * @returns {Cli_Index_CLI_StyleText_Returns}
   *
   * @since 0.11.0
   */
  private styleText(type: Cli_Index_CLI_StyleText_Type, text: Cli_Index_CLI_StyleText_Text): Cli_Index_CLI_StyleText_Returns {
    const categoryStyles: Cli_Index_CLI_StyleText_CategoryStyles = {
      commands: [chalk.blue],
      description: [chalk.dim],
      subcommands: [chalk.magenta],
      title: [chalk.bold],
      usage: [chalk.green],
    };

    const titleStyles: Cli_Index_CLI_StyleText_TitleStyles = {
      'Commands:': [chalk.blue],
      'Options:': [chalk.cyan],
      'Subcommands:': [chalk.magenta],
      'Usage:': [chalk.green],
    };

    const categoryFunctions: Cli_Index_CLI_StyleText_CategoryFunctions = Reflect.get(categoryStyles, type) ?? [];
    const titleFunctions: Cli_Index_CLI_StyleText_TitleFunctions = Reflect.get(titleStyles, text) ?? [];

    let coloredText: Cli_Index_CLI_StyleText_ColoredText = text;

    // Apply category type coloring.
    for (const categoryFunction of categoryFunctions) {
      coloredText = categoryFunction(coloredText);
    }

    // Apply per-title overrides.
    if (type === 'title') {
      for (const titleFunction of titleFunctions) {
        coloredText = titleFunction(coloredText);
      }
    }

    return coloredText;
  }

  /**
   * CLI - Handle CLI Error.
   *
   * Strips ANSI codes and Commander's "error:" prefix from error messages, normalizes
   * whitespace, then routes cleaned text through Logger.error.
   *
   * @param {Cli_Index_CLI_HandleCliError_Text} text - Text.
   *
   * @private
   *
   * @returns {Cli_Index_CLI_HandleCliError_Returns}
   *
   * @since 0.11.0
   */
  private handleCliError(text: Cli_Index_CLI_HandleCliError_Text): Cli_Index_CLI_HandleCliError_Returns {
    let processedText: Cli_Index_CLI_HandleCliError_ProcessedText = text.replace(new RegExp(LIB_REGEX_PATTERN_ERROR_PREFIX.source, 'i'), '');

    // Strip ANSI coloring.
    processedText = processedText.replace(LIB_REGEX_PATTERN_ANSI, '');

    // Trim and normalize whitespace.
    processedText = processedText.replace(new RegExp(LIB_REGEX_PATTERN_WHITESPACE.source, 'g'), ' ').trim();

    // Capitalize first letter.
    processedText = `${processedText.charAt(0).toUpperCase()}${processedText.slice(1)}`;

    Logger.error(processedText);

    return;
  }
}

// Initiate script unless the dotenv setup was rejected.
if (envLoadFailed === false) {
  void new CLI();
}
