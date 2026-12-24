import { promises as fs } from 'node:fs';
import { join, relative } from 'node:path';

import { Runner as LibCargoManifest } from '../../../lib/cargo-manifest.js';
import { Runner as LibNativeVersion } from '../../../lib/native-version.js';
import { Runner as LibNovaConfig } from '../../../lib/nova-config.js';
import { LIB_REGEX_NATIVE_PLAIN_VERSION } from '../../../lib/regex.js';
import {
  isProjectRoot,
  pathExists,
  renameFileWithDate,
} from '../../../lib/utility.js';
import { Runner as LibVersionContract } from '../../../lib/version-contract.js';
import { Logger } from '../../../toolkit/index.js';

import type {
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_DirectoryEntries,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_HasAndroid,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_HasApple,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_Platforms,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_Returns,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_WorkspaceDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_NativeVersion,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_PackageVersion,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Returns,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Source,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_VersionStrategy,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_PackageJson,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_Returns,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_WorkspaceDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Level,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Message,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Returns,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_CurrentDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsAtProjectRoot,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsDryRun,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsReplaceFile,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_MiscellaneousRecipes,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_PackageVersion,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Platforms,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_ReplaceFileNotice,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Result,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Returns,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_SkippedCount,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_SyncVersions,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_TargetCount,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_UpdatedCount,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_UpToDateCount,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_VersionStrategy,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkingFile,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkspaceConfig,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkspaceDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Workspaces,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_AppliedPath,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_CurrentDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_DisplayPath,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsDryRun,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsReplaceFile,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_PackageVersion,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Plan,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Reason,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Returns,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_WorkspaceDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_WritePath,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_CurrentDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_DisplayPath,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_DistinctVersions,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FieldLabel,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FileAssignments,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FromVersion,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsDryRun,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsReplaceFile,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeAssignments,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeVersion,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeVersions,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_PackageVersion,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Platform,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_ReadFiles,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Reason,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Returns,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_ScannedAssignments,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StaleAssignments,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StaleFiles,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StalePath,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StrictScan,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_UpdatedContent,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_VersionStrategy,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_WorkspaceDirectory,
  Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_WorkspacePath,
} from '../../../types/cli/recipe/miscellaneous/sync-versions.d.ts';

/**
 * CLI - Recipe - Miscellaneous - Sync Versions.
 *
 * Sets every version file beside a workspace "package.json" file to its version:
 * the Cargo manifest and lock, the Android versionName, and the Apple MARKETING_VERSION.
 * Build numbers stay with the release that advances them.
 *
 * @since 0.60.0
 */
export class Runner {
  /**
   * CLI - Recipe - Miscellaneous - Sync Versions - Run.
   *
   * Verifies the project root and the recipe toggle, then aligns the Cargo,
   * Android, and Apple version files of every configured workspace.
   *
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options} options - Options.
   *
   * @returns {Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Returns}
   *
   * @since 0.60.0
   */
  public static async run(options: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Options): Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Returns {
    const currentDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_CurrentDirectory = process.cwd();
    const isAtProjectRoot: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsAtProjectRoot = await isProjectRoot(currentDirectory);

    if (isAtProjectRoot !== true) {
      process.exitCode = 1;

      return;
    }

    const workingFile: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkingFile = await new LibNovaConfig().load();
    const miscellaneousRecipes: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_MiscellaneousRecipes = (workingFile['recipes'] !== undefined) ? workingFile['recipes']['miscellaneous'] : undefined;
    const syncVersions: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_SyncVersions = (miscellaneousRecipes !== undefined) ? miscellaneousRecipes['sync-versions'] : undefined;

    if (syncVersions === undefined || syncVersions['enabled'] !== true) {
      Logger.warn('Skipping sync-versions. The recipe is not enabled in the "nova.config.json" file.');

      return;
    }

    const isDryRun: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsDryRun = options['dryRun'] === true;
    const isReplaceFile: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_IsReplaceFile = options['replaceFile'] === true;

    if (isDryRun === true) {
      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn('Dry run enabled. File changes will not be made in this session.');
    }

    if (isReplaceFile === true) {
      const replaceFileNotice: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_ReplaceFileNotice = (isDryRun === true) ? 'This option has no effect during a dry run session.' : 'Backup file will not be created.';

      Logger.customize({
        name: 'Runner.run',
        purpose: 'options',
      }).warn(`Replace file enabled. ${replaceFileNotice}`);
    }

    const versionStrategy: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_VersionStrategy = (workingFile['settings'] !== undefined && workingFile['settings']['versionStrategy'] !== undefined) ? workingFile['settings']['versionStrategy'] : 'semver';
    const workspaces: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Workspaces = Object.entries(workingFile['workspaces'] ?? {});
    let targetCount: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_TargetCount = 0;
    let updatedCount: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_UpdatedCount = 0;
    let upToDateCount: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_UpToDateCount = 0;
    let skippedCount: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_SkippedCount = 0;

    // Each Cargo, Android, or Apple version file set beside a "package.json" file is one target.
    for (const workspace of workspaces) {
      const workspaceDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkspaceDirectory = join(currentDirectory, workspace[0]);
      const workspaceConfig: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_WorkspaceConfig = workspace[1];
      const platforms: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Platforms = await Runner.detectPlatforms(workspaceDirectory);

      if (platforms.length === 0) {
        continue;
      }

      if (workspaceConfig['policy'] === 'freezable') {
        Runner.report('info', `Skipping "${workspace[0]}". Freezable workspaces keep the "0.0.0" sentinel and are never versioned.`);

        targetCount += platforms.length;
        skippedCount += platforms.length;

        continue;
      }

      const packageVersion: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_PackageVersion = await Runner.readPackageVersion(workspaceDirectory);

      if (packageVersion === undefined) {
        Runner.report('warn', `Skipping "${workspace[0]}". The workspace "package.json" file has no "version" to follow.`);

        targetCount += platforms.length;
        skippedCount += platforms.length;

        continue;
      }

      for (const platform of platforms) {
        const result: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Run_Result = (platform === 'cargo') ? await Runner.syncCargo(currentDirectory, workspaceDirectory, packageVersion, isDryRun, isReplaceFile) : await Runner.syncNative(currentDirectory, workspaceDirectory, platform, packageVersion, versionStrategy, isDryRun, isReplaceFile);

        if (result === 'none') {
          continue;
        }

        targetCount += 1;

        if (result === 'updated') {
          updatedCount += 1;
        } else if (result === 'up-to-date') {
          upToDateCount += 1;
        } else {
          skippedCount += 1;
        }
      }
    }

    if (targetCount === 0) {
      Logger.warn('Skipping sync-versions. No workspace has a Cargo, Android, or Apple version file.');

      return;
    }

    Logger.customize({
      name: 'Runner.run',
      purpose: 'version',
    }).info(`sync-versions summary: ${updatedCount} updated, ${upToDateCount} already up to date, ${skippedCount} skipped.`);

    return;
  }

  /**
   * CLI - Recipe - Miscellaneous - Sync Versions - Detect Platforms.
   *
   * Lists which version file families sit beside the workspace "package.json"
   * file, without reading them, so freezable workspaces are never parsed.
   *
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   *
   * @private
   *
   * @returns {Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_Returns}
   *
   * @since 0.60.0
   */
  private static async detectPlatforms(workspaceDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_WorkspaceDirectory): Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_Returns {
    const platforms: Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_Platforms = [];

    if (await pathExists(workspaceDirectory) !== true) {
      return platforms;
    }

    if (await pathExists(join(workspaceDirectory, 'Cargo.toml')) === true) {
      platforms.push('cargo');
    }

    const hasAndroid: Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_HasAndroid = (
      await pathExists(join(workspaceDirectory, 'app', 'build.gradle.kts')) === true
      || await pathExists(join(workspaceDirectory, 'app', 'build.gradle')) === true
    );

    if (hasAndroid === true) {
      platforms.push('android');
    }

    const directoryEntries: Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_DirectoryEntries = await fs.readdir(workspaceDirectory, {
      withFileTypes: true,
    });
    const hasApple: Cli_Recipe_Miscellaneous_SyncVersions_Runner_DetectPlatforms_HasApple = (
      await pathExists(join(workspaceDirectory, 'project.yml')) === true
      || directoryEntries.some((directoryEntry) => directoryEntry.isDirectory() === true && directoryEntry.name.endsWith('.xcodeproj') === true)
    );

    if (hasApple === true) {
      platforms.push('apple');
    }

    return platforms;
  }

  /**
   * CLI - Recipe - Miscellaneous - Sync Versions - Read Package Version.
   *
   * Reads the version the workspace "package.json" file declares.
   * A missing file, invalid JSON, or a missing version returns nothing.
   *
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   *
   * @private
   *
   * @returns {Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_Returns}
   *
   * @since 0.60.0
   */
  private static async readPackageVersion(workspaceDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_WorkspaceDirectory): Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_Returns {
    try {
      const packageJson: Cli_Recipe_Miscellaneous_SyncVersions_Runner_ReadPackageVersion_PackageJson = JSON.parse(await fs.readFile(join(workspaceDirectory, 'package.json'), 'utf-8'));

      return (typeof packageJson['version'] === 'string') ? packageJson['version'] : undefined;
    } catch {
      return undefined;
    }
  }

  /**
   * CLI - Recipe - Miscellaneous - Sync Versions - Sync Cargo.
   *
   * Moves the Cargo manifest and its local lock entries to the package version.
   * Layouts the Cargo library refuses are reported and skipped without writing.
   *
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_CurrentDirectory}   currentDirectory   - Current directory.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_PackageVersion}     packageVersion     - Package version.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsDryRun}           isDryRun           - Is dry run.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsReplaceFile}      isReplaceFile      - Is replace file.
   *
   * @private
   *
   * @returns {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Returns}
   *
   * @since 0.60.0
   */
  private static async syncCargo(currentDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_CurrentDirectory, workspaceDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_WorkspaceDirectory, packageVersion: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_PackageVersion, isDryRun: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsDryRun, isReplaceFile: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_IsReplaceFile): Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Returns {
    const displayPath: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_DisplayPath = relative(currentDirectory, join(workspaceDirectory, 'Cargo.toml'));
    let plan: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Plan = undefined;

    try {
      plan = await LibCargoManifest.plan(workspaceDirectory, undefined, packageVersion);
    } catch (error) {
      const reason: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_Reason = (error instanceof Error) ? error.message : 'The Cargo layout could not be read.';

      Runner.report('warn', `Skipping "${displayPath}". ${reason}`);

      return 'skipped';
    }

    if (plan === undefined) {
      return 'none';
    }

    if (plan['writes'].length === 0) {
      Runner.report('info', `Skipping "${displayPath}". The Cargo version already matches "${packageVersion}".`);

      return 'up-to-date';
    }

    for (const staleLockEntry of plan['staleLockEntries']) {
      Runner.report('warn', `"${displayPath}" has a stale "Cargo.lock" entry "${staleLockEntry}". It moves to "${packageVersion}" with this sync.`);
    }

    if (isDryRun === true) {
      for (const write of plan['writes']) {
        const writePath: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_WritePath = relative(currentDirectory, write['path']);

        Runner.report('info', `Would update the Cargo version in "${writePath}" from "${plan['currentVersion']}" to "${packageVersion}".`);
      }

      return 'updated';
    }

    if (isReplaceFile === false) {
      for (const write of plan['writes']) {
        await renameFileWithDate(write['path']);
      }
    }

    await LibCargoManifest.apply(plan);

    for (const write of plan['writes']) {
      const appliedPath: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncCargo_AppliedPath = relative(currentDirectory, write['path']);

      Runner.report('info', `Updated the Cargo version in "${appliedPath}" from "${plan['currentVersion']}" to "${packageVersion}".`);
    }

    return 'updated';
  }

  /**
   * CLI - Recipe - Miscellaneous - Sync Versions - Sync Native.
   *
   * Sets the Android versionName or Apple MARKETING_VERSION value. A test build version
   * ahead of package.json is kept. Any setting Nova cannot rewrite safely, or more than
   * one value, refuses the platform before anything is written.
   *
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_CurrentDirectory}   currentDirectory   - Current directory.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Platform}           platform           - Platform.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_PackageVersion}     packageVersion     - Package version.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_VersionStrategy}    versionStrategy    - Version strategy.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsDryRun}           isDryRun           - Is dry run.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsReplaceFile}      isReplaceFile      - Is replace file.
   *
   * @private
   *
   * @returns {Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Returns}
   *
   * @since 0.60.0
   */
  private static async syncNative(currentDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_CurrentDirectory, workspaceDirectory: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_WorkspaceDirectory, platform: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Platform, packageVersion: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_PackageVersion, versionStrategy: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_VersionStrategy, isDryRun: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsDryRun, isReplaceFile: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_IsReplaceFile): Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Returns {
    const fieldLabel: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FieldLabel = (platform === 'android') ? 'Android versionName' : 'Apple MARKETING_VERSION';
    const workspacePath: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_WorkspacePath = relative(currentDirectory, workspaceDirectory);
    const scannedAssignments: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_ScannedAssignments = new Map();
    let readFiles: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_ReadFiles = [];

    try {
      readFiles = (platform === 'android') ? await LibNativeVersion.readAndroid(workspaceDirectory, 'migration') : await LibNativeVersion.readApple(workspaceDirectory, 'migration');
    } catch (error) {
      const reason: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_Reason = (error instanceof Error) ? error.message : 'The version files could not be read.';

      Runner.report('warn', `Skipping the ${fieldLabel} in "${workspacePath}". ${reason}`);

      return 'skipped';
    }

    // Every file is scanned before any write, so a refusal never leaves the platform half aligned.
    for (const readFile of readFiles) {
      const displayPath: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_DisplayPath = relative(currentDirectory, readFile['path']);
      const strictScan: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StrictScan = LibNativeVersion.scanStrict(readFile);

      if (strictScan['refusal'] !== undefined) {
        Runner.report('warn', `Skipping the ${fieldLabel} in "${workspacePath}". "${displayPath}" ${strictScan['refusal']}`);

        return 'skipped';
      }

      const distinctVersions: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_DistinctVersions = [...new Set(strictScan['assignments'].map((assignment) => assignment['value']))];

      if (distinctVersions.length > 1) {
        Runner.report('warn', `Skipping "${displayPath}". It sets the ${fieldLabel} to more than one value (${distinctVersions.map((distinctVersion) => `"${distinctVersion}"`).join(', ')}), so Nova cannot tell which one to align.`);

        return 'skipped';
      }

      if (strictScan['assignments'].length > 0) {
        scannedAssignments.set(readFile['path'], strictScan['assignments']);
      }
    }

    if (scannedAssignments.size === 0) {
      return 'none';
    }

    if (LIB_REGEX_NATIVE_PLAIN_VERSION.test(packageVersion) === false) {
      Runner.report('warn', `Skipping the ${fieldLabel} in "${workspacePath}". The package.json version "${packageVersion}" is not a plain version.`);

      return 'skipped';
    }

    const staleFiles: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StaleFiles = readFiles.filter((readFile) => {
      const fileAssignments: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FileAssignments = scannedAssignments.get(readFile['path']);

      return fileAssignments !== undefined && fileAssignments.some((fileAssignment) => fileAssignment['value'] !== packageVersion) === true;
    });

    if (staleFiles.length === 0) {
      Runner.report('info', `Skipping "${workspacePath}". The ${fieldLabel} already matches "${packageVersion}".`);

      return 'up-to-date';
    }

    const nativeAssignments: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeAssignments = [...scannedAssignments.values()].flat();
    const nativeVersions: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeVersions = [...new Set(nativeAssignments.map((nativeAssignment) => nativeAssignment['value']))];
    const nativeVersion: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_NativeVersion = nativeVersions[0];

    // A test build moves every version file to one version, so a mix of versions is not one.
    if (
      nativeVersions.length === 1
      && nativeVersion !== undefined
      && Runner.isTestBuildVersion(nativeVersion, packageVersion, versionStrategy, workspacePath) === true
    ) {
      Runner.report('info', `Skipping "${workspacePath}". The ${fieldLabel} keeps test build version "${nativeVersion}" ahead of package.json version "${packageVersion}".`);

      return 'skipped';
    }

    for (const staleFile of staleFiles) {
      const staleAssignments: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StaleAssignments = scannedAssignments.get(staleFile['path']) ?? [];
      const stalePath: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_StalePath = relative(currentDirectory, staleFile['path']);
      const fromVersion: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_FromVersion = (staleAssignments[0] !== undefined) ? staleAssignments[0]['value'] : '';

      if (isDryRun === true) {
        Runner.report('info', `Would update the ${fieldLabel} in "${stalePath}" from "${fromVersion}" to "${packageVersion}".`);

        continue;
      }

      if (isReplaceFile === false) {
        await renameFileWithDate(staleFile['path']);
      }

      const updatedContent: Cli_Recipe_Miscellaneous_SyncVersions_Runner_SyncNative_UpdatedContent = LibNativeVersion.applyStrict(staleFile, staleAssignments, packageVersion);

      await fs.writeFile(staleFile['path'], updatedContent, 'utf-8');

      Runner.report('info', `Updated the ${fieldLabel} in "${stalePath}" from "${fromVersion}" to "${packageVersion}".`);
    }

    return 'updated';
  }

  /**
   * CLI - Recipe - Miscellaneous - Sync Versions - Is Test Build Version.
   *
   * Tells whether a native version is a test build ahead of package.json, using the
   * same version rule as the changelog release check.
   *
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_NativeVersion}   nativeVersion   - Native version.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_PackageVersion}  packageVersion  - Package version.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_VersionStrategy} versionStrategy - Version strategy.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Source}          source          - Source.
   *
   * @private
   *
   * @returns {Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Returns}
   *
   * @since 0.70.1
   */
  private static isTestBuildVersion(nativeVersion: Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_NativeVersion, packageVersion: Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_PackageVersion, versionStrategy: Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_VersionStrategy, source: Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Source): Cli_Recipe_Miscellaneous_SyncVersions_Runner_IsTestBuildVersion_Returns {
    if (LibVersionContract.compareNativeVersion(nativeVersion, packageVersion, undefined) !== 'test-build') {
      return false;
    }

    try {
      LibVersionContract.validate(nativeVersion, 'trackable', versionStrategy, source);
    } catch {
      return false;
    }

    return true;
  }

  /**
   * CLI - Recipe - Miscellaneous - Sync Versions - Report.
   *
   * Logs one recipe message at the requested level
   * under the shared "version" purpose.
   *
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Level}   level   - Level.
   * @param {Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Message} message - Message.
   *
   * @private
   *
   * @returns {Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Returns}
   *
   * @since 0.60.0
   */
  private static report(level: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Level, message: Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Message): Cli_Recipe_Miscellaneous_SyncVersions_Runner_Report_Returns {
    if (level === 'warn') {
      Logger.customize({
        name: 'Runner.syncWorkspace',
        purpose: 'version',
      }).warn(message);

      return;
    }

    Logger.customize({
      name: 'Runner.syncWorkspace',
      purpose: 'version',
    }).info(message);

    return;
  }
}
