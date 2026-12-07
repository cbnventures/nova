import { rm } from 'node:fs/promises';
import { join } from 'node:path';

import prompts from 'prompts';

import { writeDotenvFiles } from '../../../lib/dotenv.js';
import { Runner as LibNovaConfig } from '../../../lib/nova-config.js';
import { isProjectRoot } from '../../../lib/utility.js';
import { Bootstrap, Logger } from '../../../toolkit/index.js';

import type {
  Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_DefunctFiles,
  Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_FileList,
  Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_IsDryRun,
  Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_ProfilesEnabled,
  Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Reason,
  Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Response,
  Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Returns,
  Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_FilePath,
  Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Keys,
  Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Response,
  Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Returns,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_CurrentDirectory,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_DefunctFiles,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_EnvConfig,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_Mismatches,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_ProfilesEnabled,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_Returns,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_SearchDirectories,
  Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_WorkspacePaths,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_CurrentDirectory,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_DefunctFiles,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_Environment,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_GeneratedCount,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_IsAtProjectRoot,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_IsCleared,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_IsDryRun,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_IsPrune,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_IsReplaceFile,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_Options,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_ProfilesEnabled,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_ReplaceFileNotice,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_Returns,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_Variables,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkingFile,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_Workspace,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkspacePath,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkspacePaths,
  Cli_Generate_MustHaves_Dotenv_Runner_Run_Workspaces,
} from '../../../types/cli/generate/must-haves/dotenv.d.ts';

/**
 * CLI - Generate - Must Haves - Dotenv.
 *
 * Generates ".env" and ".env.sample" for every declared workspace, appending
 * each workspace's configured variables from "environment.workspaces" in nova.config.json.
 * The ".env" preserves filled values; ".env.sample" keeps non-secret defaults.
 *
 * @since 0.15.0
 */
export class Runner {
  /**
   * CLI - Generate - Must Haves - Dotenv - Run.
   *
   * Loads nova.config.json and delegates each configured workspace to Nova's shared
   * dotenv writer so generators and scaffolds always produce the same files.
   *
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_Run_Options} options - Options.
   *
   * @returns {Cli_Generate_MustHaves_Dotenv_Runner_Run_Returns}
   *
   * @since 0.15.0
   */
  public static async run(options: Cli_Generate_MustHaves_Dotenv_Runner_Run_Options): Cli_Generate_MustHaves_Dotenv_Runner_Run_Returns {
    const currentDirectory: Cli_Generate_MustHaves_Dotenv_Runner_Run_CurrentDirectory = process.cwd();
    const isAtProjectRoot: Cli_Generate_MustHaves_Dotenv_Runner_Run_IsAtProjectRoot = await isProjectRoot(currentDirectory);

    if (isAtProjectRoot !== true) {
      process.exitCode = 1;

      return 'cancelled';
    }

    const isDryRun: Cli_Generate_MustHaves_Dotenv_Runner_Run_IsDryRun = options['dryRun'] === true;
    const isReplaceFile: Cli_Generate_MustHaves_Dotenv_Runner_Run_IsReplaceFile = options['replaceFile'] === true;
    const isPrune: Cli_Generate_MustHaves_Dotenv_Runner_Run_IsPrune = options['prune'] === true;

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn('Dry run enabled. File changes will not be made in this session.');
    }

    if (isReplaceFile === true) {
      const replaceFileNotice: Cli_Generate_MustHaves_Dotenv_Runner_Run_ReplaceFileNotice = (isDryRun === true) ? 'This option has no effect during a dry run session.' : 'Backup file will not be created.';

      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn(`Replace file enabled. ${replaceFileNotice}`);
    }

    const workingFile: Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkingFile = await new LibNovaConfig().load();
    const environment: Cli_Generate_MustHaves_Dotenv_Runner_Run_Environment = workingFile['environment'] ?? {};
    const workspaces: Cli_Generate_MustHaves_Dotenv_Runner_Run_Workspaces = environment['workspaces'] ?? {};
    const profilesEnabled: Cli_Generate_MustHaves_Dotenv_Runner_Run_ProfilesEnabled = environment['profiles'] !== undefined && environment['profiles']['enabled'] === true;
    const workspacePaths: Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkspacePaths = Object.keys(workspaces);
    const defunctFiles: Cli_Generate_MustHaves_Dotenv_Runner_Run_DefunctFiles = Runner.findDefunctFiles(currentDirectory, workspacePaths, profilesEnabled);

    if (defunctFiles.length > 0) {
      const isCleared: Cli_Generate_MustHaves_Dotenv_Runner_Run_IsCleared = await Runner.clearDefunctFiles(defunctFiles, profilesEnabled, isDryRun);

      if (isCleared === false) {
        process.exitCode = 1;

        return 'cancelled';
      }
    }

    let generatedCount: Cli_Generate_MustHaves_Dotenv_Runner_Run_GeneratedCount = 0;

    for (const workspaceEntry of Object.entries(workspaces)) {
      const workspacePath: Cli_Generate_MustHaves_Dotenv_Runner_Run_WorkspacePath = workspaceEntry[0];
      const workspace: Cli_Generate_MustHaves_Dotenv_Runner_Run_Workspace = workspaceEntry[1];
      const variables: Cli_Generate_MustHaves_Dotenv_Runner_Run_Variables = workspace['variables'] ?? [];

      generatedCount += 1;

      await writeDotenvFiles({
        confirmPrune: Runner['confirmPrune'],
        dryRun: isDryRun,
        prune: isPrune,
        profilesEnabled,
        replaceFile: isReplaceFile,
        targetDirectory: join(currentDirectory, workspacePath),
        variables,
      });
    }

    if (generatedCount === 0) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'environment',
      }).warn('No workspaces declare environment variables. Nothing to generate.');
    }

    return 'completed';
  }

  /**
   * CLI - Generate - Must Haves - Dotenv - Confirm Prune.
   *
   * Asks the operator to confirm dropping keys that are no longer declared from the local
   * ".env". Returns false on cancellation so a filled line is never stripped without a yes.
   *
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_FilePath} filePath - File path.
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Keys}     keys     - Keys.
   *
   * @private
   *
   * @returns {Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Returns}
   *
   * @since 0.21.0
   */
  private static async confirmPrune(filePath: Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_FilePath, keys: Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Keys): Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Returns {
    const response: Cli_Generate_MustHaves_Dotenv_Runner_ConfirmPrune_Response = await prompts({
      type: 'confirm',
      name: 'confirm',
      message: `Remove undeclared keys from "${filePath}"? ${keys.join(', ')}`,
      initial: false,
    }, {
      onCancel: () => false,
    });

    return response['confirm'] === true;
  }

  /**
   * CLI - Generate - Must Haves - Dotenv - Find Defunct Files.
   *
   * Lists dotenv files from the wrong group beside "nova.config.json" and in each
   * workspace: a plain ".env" while profiles are enabled, or ".env.<profile>" while they
   * are disabled. Only file names are checked; values are never read.
   *
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_CurrentDirectory} currentDirectory - Current directory.
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_WorkspacePaths}   workspacePaths   - Workspace paths.
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_ProfilesEnabled}  profilesEnabled  - Profiles enabled.
   *
   * @private
   *
   * @returns {Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_Returns}
   *
   * @since 0.59.0
   */
  private static findDefunctFiles(currentDirectory: Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_CurrentDirectory, workspacePaths: Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_WorkspacePaths, profilesEnabled: Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_ProfilesEnabled): Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_Returns {
    const envConfig: Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_EnvConfig = {
      configDirectory: currentDirectory,
      profilesEnabled,
    };
    const searchDirectories: Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_SearchDirectories = [
      currentDirectory,
      ...workspacePaths.map((workspacePath) => join(currentDirectory, workspacePath)),
    ];
    const defunctFiles: Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_DefunctFiles = new Set();

    for (const searchDirectory of searchDirectories) {
      const mismatches: Cli_Generate_MustHaves_Dotenv_Runner_FindDefunctFiles_Mismatches = Bootstrap.findEnvMismatches(searchDirectory, envConfig);

      for (const mismatch of mismatches) {
        defunctFiles.add(mismatch);
      }
    }

    return [...defunctFiles];
  }

  /**
   * CLI - Generate - Must Haves - Dotenv - Clear Defunct Files.
   *
   * Asks the operator to delete wrong-group dotenv files and deletes them on a yes. A
   * dry run only reports them, and a no or a cancel returns false so the command fails.
   *
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_DefunctFiles}    defunctFiles    - Defunct files.
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_ProfilesEnabled} profilesEnabled - Profiles enabled.
   * @param {Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_IsDryRun}        isDryRun        - Is dry run.
   *
   * @private
   *
   * @returns {Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Returns}
   *
   * @since 0.59.0
   */
  private static async clearDefunctFiles(defunctFiles: Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_DefunctFiles, profilesEnabled: Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_ProfilesEnabled, isDryRun: Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_IsDryRun): Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Returns {
    const fileList: Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_FileList = defunctFiles.map((defunctFile) => `"${defunctFile}"`).join(', ');
    const reason: Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Reason = (profilesEnabled === true) ? 'Environment profiles are enabled, so plain ".env" files are not used.' : 'Environment profiles are disabled, so ".env.<profile>" files are not used.';

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.clearDefunctFiles',
        purpose: 'dryRun',
      }).warn(`${reason} Would ask to delete: ${fileList}.`);

      return true;
    }

    const response: Cli_Generate_MustHaves_Dotenv_Runner_ClearDefunctFiles_Response = await prompts({
      type: 'confirm',
      name: 'confirm',
      message: `${reason} Delete ${fileList}? Move any values you still need first.`,
      initial: false,
    }, {
      onCancel: () => false,
    });

    if (response['confirm'] !== true) {
      Logger.customize({
        name: 'Runner.clearDefunctFiles',
        purpose: 'cancelled',
      }).error(`Defunct dotenv files were kept: ${fileList}. Nova refuses to run until they are deleted.`);

      return false;
    }

    for (const defunctFile of defunctFiles) {
      await rm(defunctFile, {
        force: true,
      });
    }

    Logger.customize({
      name: 'Runner.clearDefunctFiles',
      purpose: 'deleted',
    }).info(`Deleted defunct dotenv files: ${fileList}.`);

    return true;
  }
}
