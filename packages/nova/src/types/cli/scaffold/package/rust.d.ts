import type {
  Shared_ScaffoldTemplateQuestions,
  Shared_ScaffoldTemplateResolution_Answers,
} from '../../../shared.d.ts';

/**
 * CLI - Scaffold - Package - Rust - Template Questions.
 *
 * @since 0.60.0
 */
export type Cli_Scaffold_Package_Rust_TemplateQuestions = Shared_ScaffoldTemplateQuestions;

/**
 * CLI - Scaffold - Package - Rust - Completion Notes.
 *
 * @since 0.60.0
 */
export type Cli_Scaffold_Package_Rust_CompletionNote = string;

export type Cli_Scaffold_Package_Rust_CompletionNotes = Cli_Scaffold_Package_Rust_CompletionNote[];

/**
 * CLI - Scaffold - Package - Rust - Resolve Bindings Scripts.
 *
 * @since 0.60.0
 */
export type Cli_Scaffold_Package_Rust_ResolveBindingsScripts_WorkspaceName = string;

export type Cli_Scaffold_Package_Rust_ResolveBindingsScripts_Returns = Record<string, string>;

/**
 * CLI - Scaffold - Package - Rust - Resolve Workspace Template Subpaths.
 *
 * @since 0.60.0
 */
export type Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Answers = Shared_ScaffoldTemplateResolution_Answers;

export type Cli_Scaffold_Package_Rust_ResolveWorkspaceTemplateSubpaths_Returns = string[];

/**
 * CLI - Scaffold - Package - Rust - Resolve Replacements.
 *
 * @since 0.60.0
 */
export type Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_WorkspaceName = string;

export type Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_ConfigRoot = string;

export type Cli_Scaffold_Package_Rust_Runner_ResolveReplacements_Returns = Promise<Map<RegExp, string> | undefined>;

/**
 * CLI - Scaffold - Package - Rust - Run.
 *
 * @since 0.60.0
 */
export type Cli_Scaffold_Package_Rust_Runner_Run_Options_Bindings = true;

export type Cli_Scaffold_Package_Rust_Runner_Run_Options_DryRun = true;

export type Cli_Scaffold_Package_Rust_Runner_Run_Options_Install = boolean;

export type Cli_Scaffold_Package_Rust_Runner_Run_Options_Name = string;

export type Cli_Scaffold_Package_Rust_Runner_Run_Options_NonInteractive = true;

export type Cli_Scaffold_Package_Rust_Runner_Run_Options_Output = string;

export type Cli_Scaffold_Package_Rust_Runner_Run_Options_WorkspaceName = string;

export type Cli_Scaffold_Package_Rust_Runner_Run_Options = {
  bindings?: Cli_Scaffold_Package_Rust_Runner_Run_Options_Bindings;
  dryRun?: Cli_Scaffold_Package_Rust_Runner_Run_Options_DryRun;
  install?: Cli_Scaffold_Package_Rust_Runner_Run_Options_Install;
  name?: Cli_Scaffold_Package_Rust_Runner_Run_Options_Name;
  nonInteractive?: Cli_Scaffold_Package_Rust_Runner_Run_Options_NonInteractive;
  output?: Cli_Scaffold_Package_Rust_Runner_Run_Options_Output;
  workspaceName?: Cli_Scaffold_Package_Rust_Runner_Run_Options_WorkspaceName;
};

export type Cli_Scaffold_Package_Rust_Runner_Run_Returns = Promise<void>;
