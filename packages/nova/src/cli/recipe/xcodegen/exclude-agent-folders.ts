import { promises as fs } from 'node:fs';
import { extname, join } from 'node:path';

import {
  isMap,
  isNode,
  isScalar,
  isSeq,
  parseDocument,
} from 'yaml';

import { libItemAgentToolPaths } from '../../../lib/item.js';
import { Runner as LibNovaConfig } from '../../../lib/nova-config.js';
import {
  isProjectRoot,
  pathExists,
  renameFileWithDate,
} from '../../../lib/utility.js';
import { Logger } from '../../../toolkit/index.js';

import type {
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_DocumentContents,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_SourceLists,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Sources,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Targets,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Pattern,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_QuoteType,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Content,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_LineStart,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Offset,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Content,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_End,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_LineEnd,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Offset,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_SourcePath,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_SourceStats,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_WorkspaceDirectory,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Content,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_DashIndex,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_DashPrefix,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Entry,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Excludes,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ExcludesInsertAt,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ExistingPatterns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstItem,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstKey,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstPair,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ItemIndent,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ItemInsertAt,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_KeyIndent,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastItem,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastNode,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastPair,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LineStart,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_MissingPatterns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Patterns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_QuoteType,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ScalarIndent,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ScalarLineEnd,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Content,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_DisplayPath,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Document,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Edit,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Edits,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_EntryPath,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_IsDirectories,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Patterns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourceLists,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourcePath,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourceType,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_WorkspaceDirectory,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Level,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Message,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_CurrentDirectory,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_ExcludeAgentFolders,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsAtProjectRoot,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsDryRun,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsReplaceFile,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Patterns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_ReplaceFileNotice,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Result,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_SkippedCount,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_TargetCount,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_UpdatedCount,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_UpToDateCount,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkingFile,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkspaceDirectory,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkspacePaths,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_XcodegenRecipes,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Content,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_DisplayPath,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Edits,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsDryRun,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsReplaceFile,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Patterns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_ProjectPath,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Returns,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_SortedEdits,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_UpdatedContent,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspaceDirectory,
  Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspacePath,
} from '../../../types/cli/recipe/xcodegen/exclude-agent-folders.d.ts';

/**
 * CLI - Recipe - Xcodegen - Exclude Agent Folders.
 *
 * Adds the AI agent folders Nova ignores in Git to the "excludes" of every XcodeGen
 * source folder, so stray agent folders never become groups in the Xcode project.
 *
 * @since 0.56.0
 */
export class Runner {
  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Run.
   *
   * Verifies the project root and the recipe toggle, then updates the "project.yml"
   * file of every configured workspace that has one at its root.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options} options - Options.
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Returns}
   *
   * @since 0.56.0
   */
  public static async run(options: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Options): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Returns {
    const currentDirectory: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_CurrentDirectory = process.cwd();
    const isAtProjectRoot: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsAtProjectRoot = await isProjectRoot(currentDirectory);

    if (isAtProjectRoot !== true) {
      process.exitCode = 1;

      return;
    }

    const workingFile: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkingFile = await new LibNovaConfig().load();
    const xcodegenRecipes: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_XcodegenRecipes = (workingFile['recipes'] !== undefined) ? workingFile['recipes']['xcodegen'] : undefined;
    const excludeAgentFolders: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_ExcludeAgentFolders = (xcodegenRecipes !== undefined) ? xcodegenRecipes['exclude-agent-folders'] : undefined;

    if (excludeAgentFolders === undefined || excludeAgentFolders['enabled'] !== true) {
      Logger.warn('Skipping exclude-agent-folders. The recipe is not enabled in the "nova.config.json" file.');

      return;
    }

    const isDryRun: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsDryRun = options['dryRun'] === true;
    const isReplaceFile: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_IsReplaceFile = options['replaceFile'] === true;

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn('Dry run enabled. File changes will not be made in this session.');
    }

    if (isReplaceFile === true) {
      const replaceFileNotice: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_ReplaceFileNotice = (isDryRun === true) ? 'This option has no effect during a dry run session.' : 'Backup file will not be created.';

      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn(`Replace file enabled. ${replaceFileNotice}`);
    }

    // Each ignore entry becomes a "**/<name>" glob, which XcodeGen applies to a folder and everything in it.
    const patterns: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Patterns = libItemAgentToolPaths.map((agentToolPath) => ((agentToolPath.endsWith('/') === true) ? `**/${agentToolPath.slice(0, -1)}` : `**/${agentToolPath}`));
    const workspacePaths: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkspacePaths = Object.keys(workingFile['workspaces'] ?? {});
    let targetCount: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_TargetCount = 0;
    let updatedCount: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_UpdatedCount = 0;
    let upToDateCount: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_UpToDateCount = 0;
    let skippedCount: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_SkippedCount = 0;

    // An Apple workspace is one that owns an XcodeGen "project.yml" file at its root.
    for (const workspacePath of workspacePaths) {
      const workspaceDirectory: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_WorkspaceDirectory = join(currentDirectory, workspacePath);

      if (await pathExists(join(workspaceDirectory, 'project.yml')) !== true) {
        continue;
      }

      targetCount += 1;

      const result: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Run_Result = await Runner.syncWorkspace(workspaceDirectory, workspacePath, patterns, isDryRun, isReplaceFile);

      if (result === 'updated') {
        updatedCount += 1;
      } else if (result === 'up-to-date') {
        upToDateCount += 1;
      } else {
        skippedCount += 1;
      }
    }

    if (targetCount === 0) {
      Logger.warn('Skipping exclude-agent-folders. No workspace has a "project.yml" file.');

      return;
    }

    Logger.customize({
      name: 'Runner.run',
      purpose: 'xcodegen',
    }).info(`exclude-agent-folders summary: ${updatedCount} updated, ${upToDateCount} already up to date, ${skippedCount} skipped.`);

    return;
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Sync Workspace.
   *
   * Adds the missing agent patterns to one workspace's "project.yml" through small text
   * insertions, so existing excludes, comments, and formatting stay as written.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspacePath}      workspacePath      - Workspace path.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Patterns}           patterns           - Patterns.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsDryRun}           isDryRun           - Is dry run.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsReplaceFile}      isReplaceFile      - Is replace file.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Returns}
   *
   * @since 0.56.0
   */
  private static async syncWorkspace(workspaceDirectory: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspaceDirectory, workspacePath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_WorkspacePath, patterns: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Patterns, isDryRun: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsDryRun, isReplaceFile: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_IsReplaceFile): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Returns {
    const projectPath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_ProjectPath = join(workspaceDirectory, 'project.yml');
    const displayPath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_DisplayPath = (workspacePath.endsWith('/') === true) ? `${workspacePath}project.yml` : `${workspacePath}/project.yml`;
    const content: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Content = await fs.readFile(projectPath, 'utf-8');
    const edits: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_Edits = await Runner.planEdits(content, workspaceDirectory, displayPath, patterns);

    if (edits === undefined) {
      Runner.report('warn', `Skipping "${displayPath}". The file is not a valid XcodeGen YAML mapping.`);

      return 'skipped';
    }

    if (edits.length === 0) {
      Runner.report('info', `Skipping "${displayPath}". Every source folder already excludes the agent folders.`);

      return 'up-to-date';
    }

    // Apply insertions from the end of the file first so earlier offsets stay valid.
    const sortedEdits: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_SortedEdits = [...edits].sort((left, right) => right['start'] - left['start']);
    let updatedContent: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_SyncWorkspace_UpdatedContent = content;

    for (const sortedEdit of sortedEdits) {
      updatedContent = `${updatedContent.slice(0, sortedEdit['start'])}${sortedEdit['text']}${updatedContent.slice(sortedEdit['end'])}`;
    }

    if (isDryRun === true) {
      Runner.report('info', `Would update "${displayPath}".`);

      return 'updated';
    }

    if (isReplaceFile === false) {
      await renameFileWithDate(projectPath);
    }

    await fs.writeFile(projectPath, updatedContent, 'utf-8');

    Runner.report('info', `Updated the source excludes in "${displayPath}".`);

    return 'updated';
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Plan Edits.
   *
   * Finds every source entry that points at a folder and plans the text insertions that
   * add the missing patterns. Returns undefined when the file cannot be parsed safely.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Content}            content            - Content.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_DisplayPath}        displayPath        - Display path.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Patterns}           patterns           - Patterns.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Returns}
   *
   * @since 0.56.0
   */
  private static async planEdits(content: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Content, workspaceDirectory: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_WorkspaceDirectory, displayPath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_DisplayPath, patterns: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Patterns): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Returns {
    const document: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Document = parseDocument(content);

    if (document.errors.length > 0 || isMap(document.contents) === false) {
      return undefined;
    }

    const sourceLists: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourceLists = Runner.collectSourceLists(document.contents);
    const candidates: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Candidates = [];

    for (const sourceList of sourceLists) {
      // A flow list such as "[Sources, Tests]" has no room for a nested "excludes" block.
      if (sourceList.flow === true) {
        Runner.report('warn', `Skipping a "sources" list in "${displayPath}". Write it as a block list to add excludes.`);

        continue;
      }

      for (const entry of sourceList.items) {
        let sourcePath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourcePath = undefined;

        if (isScalar(entry) === true && typeof entry.value === 'string') {
          sourcePath = entry.value;
        } else if (isMap(entry) === true && entry.flow !== true) {
          const sourceType: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_SourceType = entry.get('type');
          const entryPath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_EntryPath = entry.get('path');

          // A folder reference is added as one item, so XcodeGen never reads its contents.
          if (sourceType !== 'folder' && typeof entryPath === 'string') {
            sourcePath = entryPath;
          }
        }

        if (sourcePath !== undefined) {
          candidates.push({
            entry,
            sourcePath,
          });
        }
      }
    }

    const isDirectories: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_IsDirectories = await Promise.all(candidates.map((candidate) => Runner.isSourceDirectory(workspaceDirectory, candidate['sourcePath'])));
    const edits: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Edits = [];

    candidates.forEach((candidate, candidateIndex) => {
      if (isDirectories[candidateIndex] !== true) {
        return;
      }

      const edit: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdits_Edit = Runner.planEdit(content, candidate['entry'], patterns);

      if (edit !== undefined) {
        edits.push(edit);
      }

      return;
    });

    return edits;
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Collect Source Lists.
   *
   * Gathers the "sources" lists of every target and target template. Other spec keys,
   * such as "fileGroups" and included files, are outside this recipe.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_DocumentContents} documentContents - Document contents.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Returns}
   *
   * @since 0.56.0
   */
  private static collectSourceLists(documentContents: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_DocumentContents): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Returns {
    const sourceLists: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_SourceLists = [];

    for (const targetsKey of [
      'targets',
      'targetTemplates',
    ]) {
      const targets: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Targets = documentContents.get(targetsKey, true);

      if (isMap(targets) === false) {
        continue;
      }

      for (const targetPair of targets.items) {
        if (isMap(targetPair.value) === false) {
          continue;
        }

        const sources: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_CollectSourceLists_Sources = targetPair.value.get('sources', true);

        if (isSeq(sources) === true) {
          sourceLists.push(sources);
        }
      }
    }

    return sourceLists;
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Is Source Directory.
   *
   * Checks that a source path is a plain folder. Folders with an extension, such as
   * "Settings.bundle" or "Assets.xcassets", are added whole and are left alone.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_SourcePath}         sourcePath         - Source path.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_Returns}
   *
   * @since 0.56.0
   */
  private static async isSourceDirectory(workspaceDirectory: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_WorkspaceDirectory, sourcePath: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_SourcePath): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_Returns {
    if (extname(sourcePath) !== '') {
      return false;
    }

    let sourceStats: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_IsSourceDirectory_SourceStats = undefined;

    try {
      sourceStats = await fs.stat(join(workspaceDirectory, sourcePath));
    } catch {
      return false;
    }

    return sourceStats.isDirectory();
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Plan Edit.
   *
   * Plans one insertion for a source entry. A bare path becomes a "path" mapping, a
   * mapping gains an "excludes" list, and an existing list gains only what it lacks.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Content}  content  - Content.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Entry}    entry    - Entry.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Patterns} patterns - Patterns.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Returns}
   *
   * @since 0.56.0
   */
  private static planEdit(content: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Content, entry: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Entry, patterns: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Patterns): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Returns {
    // A bare "- Sources" entry is rewritten as "- path: Sources" followed by its excludes.
    if (isScalar(entry) === true) {
      if (entry.range === undefined || entry.range === null) {
        return undefined;
      }

      const scalarIndent: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ScalarIndent = ' '.repeat(Runner.getColumn(content, entry.range[0]));
      const scalarLineEnd: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ScalarLineEnd = Runner.getLineEnd(content, entry.range[1]);

      // The rest of the line, including any trailing comment, stays on the "path" line.
      return {
        start: entry.range[0],
        end: scalarLineEnd,
        text: [
          `path: ${content.slice(entry.range[0], scalarLineEnd)}`,
          `${scalarIndent}excludes:`,
          ...patterns.map((pattern) => `${scalarIndent}  - ${Runner.formatPattern(pattern, 'QUOTE_DOUBLE')}`),
        ].join('\n'),
      };
    }

    if (isMap(entry) === false) {
      return undefined;
    }

    const firstPair: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstPair = entry.items[0];
    const firstKey: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstKey = (firstPair !== undefined) ? firstPair.key : undefined;
    const keyIndent: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_KeyIndent = (
      isScalar(firstKey) === true
      && firstKey.range !== undefined
      && firstKey.range !== null
    ) ? ' '.repeat(Runner.getColumn(content, firstKey.range[0])) : '';
    const excludes: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_Excludes = entry.get('excludes', true);

    // Without an "excludes" key, add the full list after the entry's last line.
    if (excludes === undefined) {
      const lastPair: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastPair = entry.items[entry.items.length - 1];
      const lastNode: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastNode = (lastPair !== undefined) ? (lastPair.value ?? lastPair.key) : undefined;

      if (
        keyIndent === ''
        || isNode(lastNode) === false
        || lastNode.range === undefined
        || lastNode.range === null
      ) {
        return undefined;
      }

      const excludesInsertAt: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ExcludesInsertAt = Runner.getLineEnd(content, lastNode.range[1]);

      return {
        start: excludesInsertAt,
        end: excludesInsertAt,
        text: [
          '',
          `${keyIndent}excludes:`,
          ...patterns.map((pattern) => `${keyIndent}  - ${Runner.formatPattern(pattern, 'QUOTE_DOUBLE')}`),
        ].join('\n'),
      };
    }

    if (
      isSeq(excludes) === false
      || excludes.range === undefined
      || excludes.range === null
    ) {
      return undefined;
    }

    const existingPatterns: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ExistingPatterns = excludes.items.map((item) => ((isScalar(item) === true) ? item.value : undefined));
    const missingPatterns: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_MissingPatterns = patterns.filter((pattern) => existingPatterns.includes(pattern) === false);

    if (missingPatterns.length === 0) {
      return undefined;
    }

    const firstItem: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_FirstItem = excludes.items[0];
    const lastItem: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LastItem = excludes.items[excludes.items.length - 1];
    const quoteType: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_QuoteType = (isScalar(firstItem) === true) ? firstItem.type : undefined;

    // A flow list such as '["Info.plist"]' gains its new patterns inside the brackets.
    if (excludes.flow === true) {
      if (
        isScalar(lastItem) === true
        && lastItem.range !== undefined
        && lastItem.range !== null
      ) {
        return {
          start: lastItem.range[1],
          end: lastItem.range[1],
          text: `, ${missingPatterns.map((missingPattern) => Runner.formatPattern(missingPattern, quoteType)).join(', ')}`,
        };
      }

      if (excludes.items.length === 0) {
        return {
          start: excludes.range[0] + 1,
          end: excludes.range[0] + 1,
          text: missingPatterns.map((missingPattern) => Runner.formatPattern(missingPattern, quoteType)).join(', '),
        };
      }

      return undefined;
    }

    if (
      isScalar(firstItem) === false
      || isScalar(lastItem) === false
      || firstItem.range === undefined
      || firstItem.range === null
      || lastItem.range === undefined
      || lastItem.range === null
    ) {
      return undefined;
    }

    // A block list gains new "- pattern" lines with the same indent as its first item.
    const lineStart: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_LineStart = content.lastIndexOf('\n', firstItem.range[0] - 1) + 1;
    const dashPrefix: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_DashPrefix = content.slice(lineStart, firstItem.range[0]);
    const dashIndex: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_DashIndex = dashPrefix.indexOf('-');

    if (dashIndex === -1 || dashPrefix.slice(0, dashIndex).trim() !== '') {
      return undefined;
    }

    const itemIndent: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ItemIndent = ' '.repeat(dashIndex);
    const itemInsertAt: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_PlanEdit_ItemInsertAt = Runner.getLineEnd(content, lastItem.range[1]);

    return {
      start: itemInsertAt,
      end: itemInsertAt,
      text: missingPatterns.map((missingPattern) => `\n${itemIndent}- ${Runner.formatPattern(missingPattern, quoteType)}`).join(''),
    };
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Format Pattern.
   *
   * Quotes one glob the way the surrounding list does. A plain style still gets double
   * quotes, because YAML reads an unquoted leading "*" as an alias.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Pattern}   pattern   - Pattern.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_QuoteType} quoteType - Quote type.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Returns}
   *
   * @since 0.56.0
   */
  private static formatPattern(pattern: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Pattern, quoteType: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_QuoteType): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_FormatPattern_Returns {
    return (quoteType === 'QUOTE_SINGLE') ? `'${pattern}'` : `"${pattern}"`;
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Get Column.
   *
   * Returns how far an offset sits from the start of its line. Inserted keys and list
   * items reuse that column so they line up with the entry around them.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Content} content - Content.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Offset}  offset  - Offset.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Returns}
   *
   * @since 0.56.0
   */
  private static getColumn(content: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Content, offset: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Offset): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_Returns {
    const lineStart: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetColumn_LineStart = content.lastIndexOf('\n', offset - 1) + 1;

    return offset - lineStart;
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Get Line End.
   *
   * Finds the end of the last non-blank line at or before an offset. Insertions land
   * there, after any trailing comment and before the next line break.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Content} content - Content.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Offset}  offset  - Offset.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Returns}
   *
   * @since 0.56.0
   */
  private static getLineEnd(content: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Content, offset: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Offset): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_Returns {
    let end: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_End = offset;

    // Block collections can end at the start of the next line, so step back over whitespace.
    while (end > 0 && ' \t\r\n'.includes(content.charAt(end - 1)) === true) {
      end -= 1;
    }

    const lineEnd: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_GetLineEnd_LineEnd = content.indexOf('\n', end);

    if (lineEnd === -1) {
      return content.length;
    }

    return (content.charAt(lineEnd - 1) === '\r') ? lineEnd - 1 : lineEnd;
  }

  /**
   * CLI - Recipe - Xcodegen - Exclude Agent Folders - Report.
   *
   * Prints one recipe message with the shared XcodeGen purpose label. Keeping the
   * label in one place makes every workspace message read the same way.
   *
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Level}   level   - Level.
   * @param {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Message} message - Message.
   *
   * @private
   *
   * @returns {Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Returns}
   *
   * @since 0.56.0
   */
  private static report(level: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Level, message: Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Message): Cli_Recipe_Xcodegen_ExcludeAgentFolders_Runner_Report_Returns {
    if (level === 'warn') {
      Logger.customize({
        name: 'Runner.syncWorkspace',
        purpose: 'xcodegen',
      }).warn(message);

      return;
    }

    Logger.customize({
      name: 'Runner.syncWorkspace',
      purpose: 'xcodegen',
    }).info(message);

    return;
  }
}
