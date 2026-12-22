/**
 * Toolkit - Vitest Coverage - Find Config Path.
 *
 * @since 0.49.0
 */
export type Toolkit_VitestCoverage_Runner_FindConfigPath_StartDirectory = string;

export type Toolkit_VitestCoverage_Runner_FindConfigPath_Returns = string | undefined;

export type Toolkit_VitestCoverage_Runner_FindConfigPath_CurrentDirectory = string;

export type Toolkit_VitestCoverage_Runner_FindConfigPath_CandidatePath = string;

export type Toolkit_VitestCoverage_Runner_FindConfigPath_ParentDirectory = string;

/**
 * Toolkit - Vitest Coverage - Minimum.
 *
 * @since 0.49.0
 */
export type Toolkit_VitestCoverage_Runner_Minimum_StartDirectory = string;

export type Toolkit_VitestCoverage_Runner_Minimum_Returns = number | undefined;

/**
 * Toolkit - Vitest Coverage - Minimum From Config.
 *
 * @since 0.70.0
 */
export type Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config_ConfigPath = string;

export type Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config_Parsed = unknown;

export type Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config = {
  configPath: Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config_ConfigPath;
  parsed: Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config_Parsed;
} | undefined;

export type Toolkit_VitestCoverage_Runner_MinimumFromConfig_Returns = number | undefined;

export type Toolkit_VitestCoverage_Runner_MinimumFromConfig_Settings = unknown;

export type Toolkit_VitestCoverage_Runner_MinimumFromConfig_Coverage = unknown;

export type Toolkit_VitestCoverage_Runner_MinimumFromConfig_Value = unknown;

/**
 * Toolkit - Vitest Coverage - Nested Workspace Excludes.
 *
 * @since 0.70.0
 */
export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_StartDirectory = string;

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config_ConfigPath = string;

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config_Parsed = unknown;

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config = {
  configPath: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config_ConfigPath;
  parsed: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config_Parsed;
} | undefined;

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Returns = string[];

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Workspaces = unknown;

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_WorkspaceDirectory = string;

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Excludes = string[];

export type Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_NestedPath = string;

/**
 * Toolkit - Vitest Coverage - Options.
 *
 * @since 0.49.0
 */
export type Toolkit_VitestCoverage_Runner_Options_Options_StartDirectory = string;

export type Toolkit_VitestCoverage_Runner_Options_Options_Include = string[];

export type Toolkit_VitestCoverage_Runner_Options_Options_Exclude = string[];

export type Toolkit_VitestCoverage_Runner_Options_Options = {
  startDirectory?: Toolkit_VitestCoverage_Runner_Options_Options_StartDirectory;
  include?: Toolkit_VitestCoverage_Runner_Options_Options_Include;
  exclude?: Toolkit_VitestCoverage_Runner_Options_Options_Exclude;
};

export type Toolkit_VitestCoverage_Runner_Options_Returns_Provider = 'v8';

export type Toolkit_VitestCoverage_Runner_Options_Returns_Reporter = ('json-summary' | 'text-summary')[];

export type Toolkit_VitestCoverage_Runner_Options_Returns_ReportsDirectory = string;

export type Toolkit_VitestCoverage_Runner_Options_Returns_Include = string[];

export type Toolkit_VitestCoverage_Runner_Options_Returns_Exclude = string[];

export type Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Branches = number;

export type Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Functions = number;

export type Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Lines = number;

export type Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Statements = number;

export type Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds = {
  branches: Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Branches;
  functions: Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Functions;
  lines: Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Lines;
  statements: Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds_Statements;
};

export type Toolkit_VitestCoverage_Runner_Options_Returns = {
  provider: Toolkit_VitestCoverage_Runner_Options_Returns_Provider;
  reporter: Toolkit_VitestCoverage_Runner_Options_Returns_Reporter;
  reportsDirectory: Toolkit_VitestCoverage_Runner_Options_Returns_ReportsDirectory;
  include?: Toolkit_VitestCoverage_Runner_Options_Returns_Include;
  exclude?: Toolkit_VitestCoverage_Runner_Options_Returns_Exclude;
  thresholds?: Toolkit_VitestCoverage_Runner_Options_Returns_Thresholds;
};

export type Toolkit_VitestCoverage_Runner_Options_StartDirectory = string;

export type Toolkit_VitestCoverage_Runner_Options_Config_ConfigPath = string;

export type Toolkit_VitestCoverage_Runner_Options_Config_Parsed = unknown;

export type Toolkit_VitestCoverage_Runner_Options_Config = {
  configPath: Toolkit_VitestCoverage_Runner_Options_Config_ConfigPath;
  parsed: Toolkit_VitestCoverage_Runner_Options_Config_Parsed;
} | undefined;

export type Toolkit_VitestCoverage_Runner_Options_Minimum = number | undefined;

export type Toolkit_VitestCoverage_Runner_Options_Exclude = string[];

/**
 * Toolkit - Vitest Coverage - Read Config.
 *
 * @since 0.70.0
 */
export type Toolkit_VitestCoverage_Runner_ReadConfig_StartDirectory = string;

export type Toolkit_VitestCoverage_Runner_ReadConfig_Returns_ConfigPath = string;

export type Toolkit_VitestCoverage_Runner_ReadConfig_Returns_Parsed = unknown;

export type Toolkit_VitestCoverage_Runner_ReadConfig_Returns = {
  configPath: Toolkit_VitestCoverage_Runner_ReadConfig_Returns_ConfigPath;
  parsed: Toolkit_VitestCoverage_Runner_ReadConfig_Returns_Parsed;
} | undefined;

export type Toolkit_VitestCoverage_Runner_ReadConfig_ConfigPath = string | undefined;

export type Toolkit_VitestCoverage_Runner_ReadConfig_RawFile = string;

export type Toolkit_VitestCoverage_Runner_ReadConfig_Parsed = unknown;
