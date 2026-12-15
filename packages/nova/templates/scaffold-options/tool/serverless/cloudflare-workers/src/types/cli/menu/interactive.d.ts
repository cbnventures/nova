import type { PromptObject } from 'prompts';

/**
 * Interactive.
 *
 * @since 0.0.0
 */
export type Cli_Menu_Interactive_Boolean = boolean;

export type Cli_Menu_Interactive_String = string;

export type Cli_Menu_Interactive_OptionalString = string | undefined;

export type Cli_Menu_Interactive_OptionalStringPromise = Promise<string | undefined>;

export type Cli_Menu_Interactive_StringList = string[];

export type Cli_Menu_Interactive_VoidPromise = Promise<void>;

export type Cli_Menu_Interactive_CancelState = {
  cancelled: boolean;
};

export type Cli_Menu_Interactive_MigrateResult = {
  targetPath: string;
  moved: string[];
  skipped: string[];
  missing: string[];
  takenEntries: string[];
};

export type Cli_Menu_Interactive_PromptQuestions = PromptObject | PromptObject[];

export type Cli_Menu_Interactive_PromptResult = Record<string, unknown>;

export type Cli_Menu_Interactive_OptionalPromptResult = Record<string, unknown> | undefined;

export type Cli_Menu_Interactive_OptionalPromptResultPromise = Promise<Record<string, unknown> | undefined>;

export type Cli_Menu_Interactive_Options = {
  config?: string;
  configDirs?: string[];
};
