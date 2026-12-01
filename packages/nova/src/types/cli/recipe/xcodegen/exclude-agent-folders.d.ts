import type { Stats } from 'node:fs';

import type {
  Document,
  Pair,
  Scalar,
  YAMLMap,
  YAMLSeq,
} from 'yaml';

import type {
  Shared_NovaConfig,
  Shared_NovaConfig_RecipeEntry,
  Shared_NovaConfig_Recipes_Xcodegen,
  Shared_XcodegenExcludeEdit,
} from '../../../shared.d.ts';

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Collect Source Lists.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_DocumentContents = YAMLMap<unknown, unknown>;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Returns = YAMLSeq<unknown>[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_SourceLists = YAMLSeq<unknown>[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Targets = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Sources = unknown;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Format Pattern.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Pattern = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_QuoteType = Scalar.Type | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Returns = string;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Get Column.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Content = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Offset = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Returns = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_LineStart = number;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Get Line End.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Content = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Offset = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Returns = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_End = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_LineEnd = number;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Is Source Directory.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_WorkspaceDirectory = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_SourcePath = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_Returns = Promise<boolean>;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_SourceStats = Stats | undefined;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Plan Edit.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Content = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Entry = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Patterns = string[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Returns = Shared_XcodegenExcludeEdit | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ScalarIndent = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ScalarLineEnd = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstPair = Pair<unknown, unknown> | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstKey = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_KeyIndent = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Excludes = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastPair = Pair<unknown, unknown> | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastNode = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ExcludesInsertAt = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ExistingPatterns = unknown[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_MissingPatterns = string[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstItem = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastItem = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_QuoteType = Scalar.Type | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LineStart = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_DashPrefix = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_DashIndex = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ItemIndent = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ItemInsertAt = number;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Plan Edits.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Content = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_WorkspaceDirectory = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_DisplayPath = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Patterns = string[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Returns = Promise<Shared_XcodegenExcludeEdit[] | undefined>;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Document = Document.Parsed;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourceLists = YAMLSeq<unknown>[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates_Candidate_Entry = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates_Candidate_SourcePath = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates_Candidate = {
  entry: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates_Candidate_Entry;
  sourcePath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates_Candidate_SourcePath;
};

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates = Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates_Candidate[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourcePath = string | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourceType = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_EntryPath = unknown;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_IsDirectories = boolean[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Edits = Shared_XcodegenExcludeEdit[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Edit = Shared_XcodegenExcludeEdit | undefined;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Report.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Level = 'info' | 'warn';

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Message = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Returns = void;

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Run.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options_DryRun = true;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options_ReplaceFile = true;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options = {
  dryRun?: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options_DryRun;
  replaceFile?: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options_ReplaceFile;
};

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Returns = Promise<void>;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_CurrentDirectory = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsAtProjectRoot = boolean;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkingFile = Shared_NovaConfig;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_XcodegenRecipes = Shared_NovaConfig_Recipes_Xcodegen | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_ExcludeAgentFolders = Shared_NovaConfig_RecipeEntry | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsDryRun = boolean;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsReplaceFile = boolean;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_ReplaceFileNotice = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Patterns = string[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkspacePaths = string[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_TargetCount = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_UpdatedCount = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_UpToDateCount = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_SkippedCount = number;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkspaceDirectory = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Result = 'skipped' | 'updated' | 'up-to-date';

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders - Sync Workspace.
 *
 * @since 0.56.0
 */
export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspaceDirectory = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspacePath = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Patterns = string[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsDryRun = boolean;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsReplaceFile = boolean;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Returns = Promise<'skipped' | 'updated' | 'up-to-date'>;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_ProjectPath = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_DisplayPath = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Content = string;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Edits = Shared_XcodegenExcludeEdit[] | undefined;

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_SortedEdits = Shared_XcodegenExcludeEdit[];

export type Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_UpdatedContent = string;
