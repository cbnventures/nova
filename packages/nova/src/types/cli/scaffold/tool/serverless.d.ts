import type {
  Shared_NovaConfig,
  Shared_NovaConfig_Urls,
  Shared_ScaffoldTemplateQuestions,
  Shared_ScaffoldTemplateResolution_Answers,
} from '../../../shared.d.ts';

/**
 * CLI - Scaffold - Tool - Serverless - Template Questions.
 *
 * @since 0.32.0
 */
export type Cli_Scaffold_Tool_Serverless_TemplateQuestions = Shared_ScaffoldTemplateQuestions;

/**
 * CLI - Scaffold - Tool - Serverless - Resolve Root Template Subpaths.
 *
 * @since 0.63.0
 */
export type Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Answers = Shared_ScaffoldTemplateResolution_Answers;

export type Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Returns = string[];

/**
 * CLI - Scaffold - Tool - Serverless - Resolve Workspace Template Subpaths.
 *
 * @since 0.32.0
 */
export type Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Answers = Shared_ScaffoldTemplateResolution_Answers;

export type Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Returns = string[];

/**
 * CLI - Scaffold - Tool - Serverless - Configure Cloudflare Gitignore.
 *
 * @since 0.63.0
 */
export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ConfigRoot = string;

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Returns = Promise<void>;

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ConfigFilePath = string;

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_RawConfig = string;

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ParsedConfig = Record<string, unknown>;

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_IgnoreFiles = Record<string, unknown>;

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_GitignoreEntry = Record<string, unknown>;

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Bundles = string[];

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Patterns = string[];

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_RequiredPatterns = string[];

export type Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Content = string;

/**
 * CLI - Scaffold - Tool - Serverless - Escape TypeScript Single Quoted.
 *
 * @since 0.39.0
 */
export type Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Value = string;

export type Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Returns = string;

/**
 * CLI - Scaffold - Tool - Serverless - Resolve Replacements.
 *
 * @since 0.39.0
 */
export type Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_WorkspaceName = string;

export type Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ConfigRoot = string;

export type Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Returns = Promise<Map<RegExp, string>>;

export type Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ConfigFilePath = string;

export type Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Config = Shared_NovaConfig;

export type Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Urls = Shared_NovaConfig_Urls;

export type Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ProjectRepository = string;

/**
 * CLI - Scaffold - Tool - Serverless - Run.
 *
 * @since 0.32.0
 */
export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options_DryRun = true;

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Install = boolean;

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Name = string;

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options_NonInteractive = true;

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Output = string;

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Target = string;

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options_WorkspaceName = string;

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Options = {
  dryRun?: Cli_Scaffold_Tool_Serverless_Runner_Run_Options_DryRun;
  install?: Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Install;
  name?: Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Name;
  nonInteractive?: Cli_Scaffold_Tool_Serverless_Runner_Run_Options_NonInteractive;
  output?: Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Output;
  target?: Cli_Scaffold_Tool_Serverless_Runner_Run_Options_Target;
  workspaceName?: Cli_Scaffold_Tool_Serverless_Runner_Run_Options_WorkspaceName;
};

export type Cli_Scaffold_Tool_Serverless_Runner_Run_Returns = Promise<void>;
