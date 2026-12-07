import { promises as fs } from 'node:fs';
import { join, resolve } from 'node:path';

import { Runner as LibCargoManifest } from './cargo-manifest.js';
import { Runner as LibNativeVersion } from './native-version.js';
import { Runner as LibReleaseHistory } from './release-history.js';
import { isPlainObject } from './utility.js';
import { Runner as LibVersionContract } from './version-contract.js';

import type {
  Lib_VersionStrategyMigration_Runner_Apply_Plan,
  Lib_VersionStrategyMigration_Runner_Apply_Returns,
  Lib_VersionStrategyMigration_Runner_Apply_Write,
  Lib_VersionStrategyMigration_Runner_Prepare_AndroidFiles,
  Lib_VersionStrategyMigration_Runner_Prepare_AndroidUpdatedContent,
  Lib_VersionStrategyMigration_Runner_Prepare_AppleFiles,
  Lib_VersionStrategyMigration_Runner_Prepare_AppleHasBuild,
  Lib_VersionStrategyMigration_Runner_Prepare_AppleHasMarketing,
  Lib_VersionStrategyMigration_Runner_Prepare_AppleUpdatedContent,
  Lib_VersionStrategyMigration_Runner_Prepare_CargoPlan,
  Lib_VersionStrategyMigration_Runner_Prepare_Config,
  Lib_VersionStrategyMigration_Runner_Prepare_CurrentStrategy,
  Lib_VersionStrategyMigration_Runner_Prepare_CurrentVersion,
  Lib_VersionStrategyMigration_Runner_Prepare_Date,
  Lib_VersionStrategyMigration_Runner_Prepare_DependencyFields,
  Lib_VersionStrategyMigration_Runner_Prepare_DependencyName,
  Lib_VersionStrategyMigration_Runner_Prepare_DependencyValue,
  Lib_VersionStrategyMigration_Runner_Prepare_Manifest,
  Lib_VersionStrategyMigration_Runner_Prepare_ManifestContent,
  Lib_VersionStrategyMigration_Runner_Prepare_ManifestPath,
  Lib_VersionStrategyMigration_Runner_Prepare_Manifests,
  Lib_VersionStrategyMigration_Runner_Prepare_NewVersion,
  Lib_VersionStrategyMigration_Runner_Prepare_NextStrategy,
  Lib_VersionStrategyMigration_Runner_Prepare_ParsedManifest,
  Lib_VersionStrategyMigration_Runner_Prepare_PendingDirectory,
  Lib_VersionStrategyMigration_Runner_Prepare_PendingEntries,
  Lib_VersionStrategyMigration_Runner_Prepare_PendingFiles,
  Lib_VersionStrategyMigration_Runner_Prepare_ProjectRoot,
  Lib_VersionStrategyMigration_Runner_Prepare_ReleaseHistoryStrategy,
  Lib_VersionStrategyMigration_Runner_Prepare_Returns,
  Lib_VersionStrategyMigration_Runner_Prepare_TypedDependencyField,
  Lib_VersionStrategyMigration_Runner_Prepare_UpdatedContent,
  Lib_VersionStrategyMigration_Runner_Prepare_UpdatedDependencies,
  Lib_VersionStrategyMigration_Runner_Prepare_UpdatedManifest,
  Lib_VersionStrategyMigration_Runner_Prepare_VersionCodes,
  Lib_VersionStrategyMigration_Runner_Prepare_VersionNames,
  Lib_VersionStrategyMigration_Runner_Prepare_Workspace,
  Lib_VersionStrategyMigration_Runner_Prepare_WorkspaceDirectory,
  Lib_VersionStrategyMigration_Runner_Prepare_WorkspaceEntry,
  Lib_VersionStrategyMigration_Runner_Prepare_WorkspaceName,
  Lib_VersionStrategyMigration_Runner_Prepare_WorkspacePath,
  Lib_VersionStrategyMigration_Runner_Prepare_Workspaces,
  Lib_VersionStrategyMigration_Runner_Prepare_Writes,
} from '../types/lib/version-strategy-migration.d.ts';

/**
 * Lib - Version Strategy Migration.
 *
 * Plans and applies a pre-release SemVer or CalVer strategy switch without
 * leaving package manifests, exact internal pins, or native version mirrors
 * on the previous strategy.
 *
 * @since 0.34.0
 */
export class Runner {
  /**
   * Lib - Version Strategy Migration - Prepare.
   *
   * Validates that the project has no release history or pending changelog
   * entries, then prepares every required file update without writing it.
   *
   * @param {Lib_VersionStrategyMigration_Runner_Prepare_ProjectRoot}     projectRoot     - Project root.
   * @param {Lib_VersionStrategyMigration_Runner_Prepare_Config}          config          - Config.
   * @param {Lib_VersionStrategyMigration_Runner_Prepare_CurrentStrategy} currentStrategy - Current strategy.
   * @param {Lib_VersionStrategyMigration_Runner_Prepare_NextStrategy}    nextStrategy    - Next strategy.
   * @param {Lib_VersionStrategyMigration_Runner_Prepare_Date}            date            - Date.
   *
   * @returns {Lib_VersionStrategyMigration_Runner_Prepare_Returns}
   *
   * @since 0.34.0
   */
  public static async prepare(projectRoot: Lib_VersionStrategyMigration_Runner_Prepare_ProjectRoot, config: Lib_VersionStrategyMigration_Runner_Prepare_Config, currentStrategy: Lib_VersionStrategyMigration_Runner_Prepare_CurrentStrategy, nextStrategy: Lib_VersionStrategyMigration_Runner_Prepare_NextStrategy, date: Lib_VersionStrategyMigration_Runner_Prepare_Date = new Date()): Lib_VersionStrategyMigration_Runner_Prepare_Returns {
    if (currentStrategy === nextStrategy) {
      return {
        currentStrategy,
        nextStrategy,
        writes: [],
      };
    }

    const releaseHistoryStrategy: Lib_VersionStrategyMigration_Runner_Prepare_ReleaseHistoryStrategy = await LibReleaseHistory.validateStrategy({
      ...config,
      settings: {
        ...config['settings'],
        versionStrategy: currentStrategy,
      },
    }, projectRoot);

    if (releaseHistoryStrategy !== undefined) {
      throw new Error(`Version strategy cannot change from "${currentStrategy}" to "${nextStrategy}" after ${releaseHistoryStrategy} release history exists.`);
    }

    const pendingDirectory: Lib_VersionStrategyMigration_Runner_Prepare_PendingDirectory = join(projectRoot, '.changelog');
    let pendingFiles: Lib_VersionStrategyMigration_Runner_Prepare_PendingFiles = [];

    try {
      pendingFiles = await fs.readdir(pendingDirectory, {
        withFileTypes: true,
      });
    } catch (error) {
      if (
        typeof error !== 'object'
        || error === null
        || 'code' in error === false
        || error.code !== 'ENOENT'
      ) {
        throw new Error(`Unable to inspect pending changelog entries in "${pendingDirectory}".`);
      }
    }

    const pendingEntries: Lib_VersionStrategyMigration_Runner_Prepare_PendingEntries = pendingFiles
      .filter((entry) => (
        entry.isFile() === true
        && entry.name.endsWith('.md') === true
        && entry.name.toLowerCase() !== 'readme.md'
      ))
      .map((entry) => entry.name)
      .sort();

    if (pendingEntries.length > 0) {
      throw new Error(`Version strategy cannot change while pending changelog entries exist: ${pendingEntries.join(', ')}.`);
    }

    const workspaces: Lib_VersionStrategyMigration_Runner_Prepare_Workspaces = config['workspaces'] ?? {};
    const manifests: Lib_VersionStrategyMigration_Runner_Prepare_Manifests = [];

    for (const rawWorkspaceEntry of Object.entries(workspaces)) {
      const workspaceEntry: Lib_VersionStrategyMigration_Runner_Prepare_WorkspaceEntry = rawWorkspaceEntry;
      const workspacePath: Lib_VersionStrategyMigration_Runner_Prepare_WorkspacePath = workspaceEntry[0];
      const workspace: Lib_VersionStrategyMigration_Runner_Prepare_Workspace = workspaceEntry[1];
      const workspaceDirectory: Lib_VersionStrategyMigration_Runner_Prepare_WorkspaceDirectory = resolve(projectRoot, workspacePath);
      const manifestPath: Lib_VersionStrategyMigration_Runner_Prepare_ManifestPath = join(workspaceDirectory, 'package.json');
      let manifestContent: Lib_VersionStrategyMigration_Runner_Prepare_ManifestContent = undefined;

      try {
        manifestContent = await fs.readFile(manifestPath, 'utf-8');
      } catch {
        throw new Error(`Unable to read workspace manifest "${manifestPath}" before changing version strategy.`);
      }

      let manifest: Lib_VersionStrategyMigration_Runner_Prepare_Manifest = undefined;

      try {
        const parsedManifest: Lib_VersionStrategyMigration_Runner_Prepare_ParsedManifest = JSON.parse(manifestContent);

        if (isPlainObject(parsedManifest) === false) {
          throw new Error('Expected an object.');
        }

        manifest = parsedManifest;
      } catch {
        throw new Error(`Unable to parse workspace manifest "${manifestPath}" before changing version strategy.`);
      }

      const workspaceName: Lib_VersionStrategyMigration_Runner_Prepare_WorkspaceName = (typeof manifest['name'] === 'string') ? manifest['name'] : undefined;
      const currentVersion: Lib_VersionStrategyMigration_Runner_Prepare_CurrentVersion = (typeof manifest['version'] === 'string') ? manifest['version'] : undefined;

      if (workspaceName === undefined || currentVersion === undefined) {
        throw new Error(`Workspace manifest "${manifestPath}" must define string "name" and "version" fields before changing version strategy.`);
      }

      LibVersionContract.validate(currentVersion, workspace['policy'], currentStrategy, manifestPath, date);

      const newVersion: Lib_VersionStrategyMigration_Runner_Prepare_NewVersion = LibVersionContract.getInitialVersion(workspace['policy'], nextStrategy, date);

      manifests.push({
        workspaceDirectory,
        workspaceName,
        workspace,
        path: manifestPath,
        content: manifestContent,
        manifest,
        currentVersion,
        newVersion,
      });
    }

    const writes: Lib_VersionStrategyMigration_Runner_Prepare_Writes = [];
    const dependencyFields: Lib_VersionStrategyMigration_Runner_Prepare_DependencyFields = [
      'dependencies',
      'devDependencies',
      'optionalDependencies',
      'peerDependencies',
    ];

    for (const manifestEntry of manifests) {
      const updatedManifest: Lib_VersionStrategyMigration_Runner_Prepare_UpdatedManifest = structuredClone(manifestEntry['manifest']);

      Reflect.set(updatedManifest, 'version', manifestEntry['newVersion']);

      for (const dependencyField of dependencyFields) {
        const typedDependencyField: Lib_VersionStrategyMigration_Runner_Prepare_TypedDependencyField = dependencyField;
        const dependencyValue: Lib_VersionStrategyMigration_Runner_Prepare_DependencyValue = updatedManifest[typedDependencyField];

        if (isPlainObject(dependencyValue) === false) {
          continue;
        }

        const updatedDependencies: Lib_VersionStrategyMigration_Runner_Prepare_UpdatedDependencies = dependencyValue;

        for (const dependencyManifest of manifests) {
          const dependencyName: Lib_VersionStrategyMigration_Runner_Prepare_DependencyName = dependencyManifest['workspaceName'];

          if (updatedDependencies[dependencyName] === dependencyManifest['currentVersion']) {
            Reflect.set(updatedDependencies, dependencyName, dependencyManifest['newVersion']);
          }
        }
      }

      const updatedContent: Lib_VersionStrategyMigration_Runner_Prepare_UpdatedContent = `${JSON.stringify(updatedManifest, null, 2)}\n`;

      if (updatedContent !== manifestEntry['content']) {
        writes.push({
          path: manifestEntry['path'],
          content: updatedContent,
        });
      }

      if (manifestEntry['workspace']['policy'] === 'freezable') {
        continue;
      }

      const androidFiles: Lib_VersionStrategyMigration_Runner_Prepare_AndroidFiles = await LibNativeVersion.readAndroid(manifestEntry['workspaceDirectory'], 'migration');

      // Only the version moves here. Build numbers stay with the release that advances them.
      for (const androidFile of androidFiles) {
        const versionNames: Lib_VersionStrategyMigration_Runner_Prepare_VersionNames = androidFile['versions'];
        const versionCodes: Lib_VersionStrategyMigration_Runner_Prepare_VersionCodes = androidFile['builds'];

        if (versionNames.length === 0 && versionCodes.length === 0) {
          continue;
        }

        if (
          versionNames.length === 0
          || versionCodes.length === 0
          || versionNames.some((value) => value !== manifestEntry['currentVersion']) === true
        ) {
          throw new Error(`Android version fields in "${androidFile['path']}" must include versionName and versionCode, with versionName matching package.json version "${manifestEntry['currentVersion']}".`);
        }

        const androidUpdatedContent: Lib_VersionStrategyMigration_Runner_Prepare_AndroidUpdatedContent = LibNativeVersion.rewrite(androidFile, manifestEntry['newVersion'], undefined);

        writes.push({
          path: androidFile['path'],
          content: androidUpdatedContent,
        });
      }

      const appleFiles: Lib_VersionStrategyMigration_Runner_Prepare_AppleFiles = await LibNativeVersion.readApple(manifestEntry['workspaceDirectory'], 'migration');

      for (const appleFile of appleFiles) {
        const appleHasMarketing: Lib_VersionStrategyMigration_Runner_Prepare_AppleHasMarketing = appleFile['versions'].length > 0;
        const appleHasBuild: Lib_VersionStrategyMigration_Runner_Prepare_AppleHasBuild = appleFile['builds'].length > 0;

        if (appleHasMarketing === false && appleHasBuild === false) {
          continue;
        }

        if (appleHasMarketing !== appleHasBuild || appleFile['versions'].some((value) => value !== manifestEntry['currentVersion']) === true) {
          throw new Error(`Apple version fields in "${appleFile['path']}" must include MARKETING_VERSION and CURRENT_PROJECT_VERSION, with MARKETING_VERSION matching package.json version "${manifestEntry['currentVersion']}".`);
        }

        const appleUpdatedContent: Lib_VersionStrategyMigration_Runner_Prepare_AppleUpdatedContent = LibNativeVersion.rewrite(appleFile, manifestEntry['newVersion'], undefined);

        writes.push({
          path: appleFile['path'],
          content: appleUpdatedContent,
        });
      }

      // A "Cargo.toml" file beside "package.json" follows the migrated version, along with its local "Cargo.lock" entries.
      const cargoPlan: Lib_VersionStrategyMigration_Runner_Prepare_CargoPlan = await LibCargoManifest.plan(manifestEntry['workspaceDirectory'], manifestEntry['currentVersion'], manifestEntry['newVersion']);

      if (cargoPlan !== undefined) {
        writes.push(...cargoPlan['writes']);
      }
    }

    return {
      currentStrategy,
      nextStrategy,
      writes,
    };
  }

  /**
   * Lib - Version Strategy Migration - Apply.
   *
   * Writes every file in a fully validated migration plan.
   * Preparation guarantees the complete set is safe before this step begins.
   *
   * @param {Lib_VersionStrategyMigration_Runner_Apply_Plan} plan - Plan.
   *
   * @returns {Lib_VersionStrategyMigration_Runner_Apply_Returns}
   *
   * @since 0.34.0
   */
  public static async apply(plan: Lib_VersionStrategyMigration_Runner_Apply_Plan): Lib_VersionStrategyMigration_Runner_Apply_Returns {
    for (const rawWrite of plan['writes']) {
      const write: Lib_VersionStrategyMigration_Runner_Apply_Write = rawWrite;

      await fs.writeFile(write['path'], write['content'], 'utf-8');
    }

    return;
  }
}
