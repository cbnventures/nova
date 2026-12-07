import { promises as fs } from 'node:fs';
import {
  join,
  relative,
  resolve,
  sep,
} from 'node:path';

import {
  LIB_REGEX_CARGO_BARE_KEY_CHARACTER,
  LIB_REGEX_CARGO_GLOB,
  LIB_REGEX_CARGO_LOCK_REFERENCE,
  LIB_REGEX_PATTERN_SEMVER_STRICT,
} from './regex.js';
import { pathExists } from './utility.js';

import type {
  Lib_CargoManifest_Runner_Apply_Plan,
  Lib_CargoManifest_Runner_Apply_Returns,
  Lib_CargoManifest_Runner_Apply_Write,
  Lib_CargoManifest_Runner_ApplyEdits_Content,
  Lib_CargoManifest_Runner_ApplyEdits_Edits,
  Lib_CargoManifest_Runner_ApplyEdits_Result,
  Lib_CargoManifest_Runner_ApplyEdits_Returns,
  Lib_CargoManifest_Runner_ApplyEdits_SortedEdits,
  Lib_CargoManifest_Runner_CheckDependencies_DisplayPath,
  Lib_CargoManifest_Runner_CheckDependencies_Manifest,
  Lib_CargoManifest_Runner_CheckDependencies_PathVersionKeys,
  Lib_CargoManifest_Runner_CheckDependencies_Returns,
  Lib_CargoManifest_Runner_ExpectLineEnd_Character,
  Lib_CargoManifest_Runner_ExpectLineEnd_Cursor,
  Lib_CargoManifest_Runner_ExpectLineEnd_IsLineEnd,
  Lib_CargoManifest_Runner_ExpectLineEnd_Returns,
  Lib_CargoManifest_Runner_IsExcluded_Candidate,
  Lib_CargoManifest_Runner_IsExcluded_ExcludedDirectories,
  Lib_CargoManifest_Runner_IsExcluded_IsExplicit,
  Lib_CargoManifest_Runner_IsExcluded_IsListed,
  Lib_CargoManifest_Runner_IsExcluded_LiteralMembers,
  Lib_CargoManifest_Runner_IsExcluded_Returns,
  Lib_CargoManifest_Runner_IsImplicitMember_Candidate,
  Lib_CargoManifest_Runner_IsImplicitMember_Directory,
  Lib_CargoManifest_Runner_IsImplicitMember_ExcludedDirectories,
  Lib_CargoManifest_Runner_IsImplicitMember_LiteralMembers,
  Lib_CargoManifest_Runner_IsImplicitMember_Returns,
  Lib_CargoManifest_Runner_IsPath_Expected,
  Lib_CargoManifest_Runner_IsPath_Path,
  Lib_CargoManifest_Runner_IsPath_Returns,
  Lib_CargoManifest_Runner_ParseError_Cursor,
  Lib_CargoManifest_Runner_ParseError_LineNumber,
  Lib_CargoManifest_Runner_ParseError_Reason,
  Lib_CargoManifest_Runner_ParseError_Returns,
  Lib_CargoManifest_Runner_ParseManifest_Content,
  Lib_CargoManifest_Runner_ParseManifest_Dependencies,
  Lib_CargoManifest_Runner_ParseManifest_Dependency,
  Lib_CargoManifest_Runner_ParseManifest_DependencyField,
  Lib_CargoManifest_Runner_ParseManifest_DependencyId,
  Lib_CargoManifest_Runner_ParseManifest_DependencyIndex,
  Lib_CargoManifest_Runner_ParseManifest_DependencyKey,
  Lib_CargoManifest_Runner_ParseManifest_DependencyTable,
  Lib_CargoManifest_Runner_ParseManifest_DisplayPath,
  Lib_CargoManifest_Runner_ParseManifest_Entries,
  Lib_CargoManifest_Runner_ParseManifest_EntryPath,
  Lib_CargoManifest_Runner_ParseManifest_FirstSegment,
  Lib_CargoManifest_Runner_ParseManifest_IsExcludes,
  Lib_CargoManifest_Runner_ParseManifest_IsMembers,
  Lib_CargoManifest_Runner_ParseManifest_IsPackageVersion,
  Lib_CargoManifest_Runner_ParseManifest_IsWorkspaceVersion,
  Lib_CargoManifest_Runner_ParseManifest_JoinedPath,
  Lib_CargoManifest_Runner_ParseManifest_ListKey,
  Lib_CargoManifest_Runner_ParseManifest_Manifest,
  Lib_CargoManifest_Runner_ParseManifest_Returns,
  Lib_CargoManifest_Runner_PathCandidates_Candidates,
  Lib_CargoManifest_Runner_PathCandidates_CrateDirectory,
  Lib_CargoManifest_Runner_PathCandidates_CrateManifest,
  Lib_CargoManifest_Runner_PathCandidates_Returns,
  Lib_CargoManifest_Runner_PathCandidates_WorkspacePath,
  Lib_CargoManifest_Runner_PathCandidates_WorkspacePaths,
  Lib_CargoManifest_Runner_Plan_CrateNames,
  Lib_CargoManifest_Runner_Plan_CurrentVersion,
  Lib_CargoManifest_Runner_Plan_Directory,
  Lib_CargoManifest_Runner_Plan_ExpectedVersion,
  Lib_CargoManifest_Runner_Plan_ExternalCrates,
  Lib_CargoManifest_Runner_Plan_ExternalDirectories,
  Lib_CargoManifest_Runner_Plan_LockContent,
  Lib_CargoManifest_Runner_Plan_LockPath,
  Lib_CargoManifest_Runner_Plan_LockRewrite,
  Lib_CargoManifest_Runner_Plan_ManagedDirectories,
  Lib_CargoManifest_Runner_Plan_Manifest,
  Lib_CargoManifest_Runner_Plan_ManifestContent,
  Lib_CargoManifest_Runner_Plan_ManifestPath,
  Lib_CargoManifest_Runner_Plan_ManifestUpdatedContent,
  Lib_CargoManifest_Runner_Plan_NewVersion,
  Lib_CargoManifest_Runner_Plan_Returns,
  Lib_CargoManifest_Runner_Plan_StaleLockEntries,
  Lib_CargoManifest_Runner_Plan_VersionEntry,
  Lib_CargoManifest_Runner_Plan_WorkspaceCrates,
  Lib_CargoManifest_Runner_Plan_Writes,
  Lib_CargoManifest_Runner_ReadExternalCrates_CrateContent,
  Lib_CargoManifest_Runner_ReadExternalCrates_CrateDirectory,
  Lib_CargoManifest_Runner_ReadExternalCrates_CrateManifest,
  Lib_CargoManifest_Runner_ReadExternalCrates_CrateManifestPath,
  Lib_CargoManifest_Runner_ReadExternalCrates_CrateVersion,
  Lib_CargoManifest_Runner_ReadExternalCrates_ExternalCrates,
  Lib_CargoManifest_Runner_ReadExternalCrates_KnownVersions,
  Lib_CargoManifest_Runner_ReadExternalCrates_ManagedDirectories,
  Lib_CargoManifest_Runner_ReadExternalCrates_Pending,
  Lib_CargoManifest_Runner_ReadExternalCrates_Returns,
  Lib_CargoManifest_Runner_ReadExternalCrates_StartDirectories,
  Lib_CargoManifest_Runner_ReadExternalCrates_Visited,
  Lib_CargoManifest_Runner_ResolveCrates_BaseDirectory,
  Lib_CargoManifest_Runner_ResolveCrates_CrateContent,
  Lib_CargoManifest_Runner_ResolveCrates_CrateDirectory,
  Lib_CargoManifest_Runner_ResolveCrates_CrateDisplayPath,
  Lib_CargoManifest_Runner_ResolveCrates_CrateManifest,
  Lib_CargoManifest_Runner_ResolveCrates_CrateManifestPath,
  Lib_CargoManifest_Runner_ResolveCrates_CrateNames,
  Lib_CargoManifest_Runner_ResolveCrates_Directory,
  Lib_CargoManifest_Runner_ResolveCrates_DirectoryEntries,
  Lib_CargoManifest_Runner_ResolveCrates_ExcludedDirectories,
  Lib_CargoManifest_Runner_ResolveCrates_ExternalDirectories,
  Lib_CargoManifest_Runner_ResolveCrates_LiteralMembers,
  Lib_CargoManifest_Runner_ResolveCrates_Manifest,
  Lib_CargoManifest_Runner_ResolveCrates_ManifestPath,
  Lib_CargoManifest_Runner_ResolveCrates_MemberDirectory,
  Lib_CargoManifest_Runner_ResolveCrates_Pending,
  Lib_CargoManifest_Runner_ResolveCrates_Returns,
  Lib_CargoManifest_Runner_ResolveCrates_Visited,
  Lib_CargoManifest_Runner_ResolveCrates_WorkspacePaths,
  Lib_CargoManifest_Runner_RewriteLock_AllPackages,
  Lib_CargoManifest_Runner_RewriteLock_Content,
  Lib_CargoManifest_Runner_RewriteLock_CrateNames,
  Lib_CargoManifest_Runner_RewriteLock_CurrentPackages,
  Lib_CargoManifest_Runner_RewriteLock_Edits,
  Lib_CargoManifest_Runner_RewriteLock_Entries,
  Lib_CargoManifest_Runner_RewriteLock_ExternalCrates,
  Lib_CargoManifest_Runner_RewriteLock_ExternalVersions,
  Lib_CargoManifest_Runner_RewriteLock_Field,
  Lib_CargoManifest_Runner_RewriteLock_FromVersion,
  Lib_CargoManifest_Runner_RewriteLock_LocalPackages,
  Lib_CargoManifest_Runner_RewriteLock_LockPackage,
  Lib_CargoManifest_Runner_RewriteLock_LockPath,
  Lib_CargoManifest_Runner_RewriteLock_MovedReferences,
  Lib_CargoManifest_Runner_RewriteLock_NewVersion,
  Lib_CargoManifest_Runner_RewriteLock_OldVersion,
  Lib_CargoManifest_Runner_RewriteLock_OtherPackages,
  Lib_CargoManifest_Runner_RewriteLock_Packages,
  Lib_CargoManifest_Runner_RewriteLock_ReferenceItems,
  Lib_CargoManifest_Runner_RewriteLock_ReferenceMatch,
  Lib_CargoManifest_Runner_RewriteLock_ReferenceName,
  Lib_CargoManifest_Runner_RewriteLock_Returns,
  Lib_CargoManifest_Runner_RewriteLock_StaleEntries,
  Lib_CargoManifest_Runner_RewriteLock_TargetPackage,
  Lib_CargoManifest_Runner_RewriteLock_TargetVersion,
  Lib_CargoManifest_Runner_ScanDocument_ClosingBrackets,
  Lib_CargoManifest_Runner_ScanDocument_Content,
  Lib_CargoManifest_Runner_ScanDocument_Cursor,
  Lib_CargoManifest_Runner_ScanDocument_DisplayPath,
  Lib_CargoManifest_Runner_ScanDocument_Entries,
  Lib_CargoManifest_Runner_ScanDocument_HeaderStart,
  Lib_CargoManifest_Runner_ScanDocument_IsArrayTable,
  Lib_CargoManifest_Runner_ScanDocument_Key,
  Lib_CargoManifest_Runner_ScanDocument_Returns,
  Lib_CargoManifest_Runner_ScanDocument_TableId,
  Lib_CargoManifest_Runner_ScanDocument_TablePath,
  Lib_CargoManifest_Runner_ScanKey_BareStart,
  Lib_CargoManifest_Runner_ScanKey_Character,
  Lib_CargoManifest_Runner_ScanKey_Cursor,
  Lib_CargoManifest_Runner_ScanKey_IsDotted,
  Lib_CargoManifest_Runner_ScanKey_Returns,
  Lib_CargoManifest_Runner_ScanKey_Segments,
  Lib_CargoManifest_Runner_ScanKey_Token,
  Lib_CargoManifest_Runner_ScanScalar_Cursor,
  Lib_CargoManifest_Runner_ScanScalar_Raw,
  Lib_CargoManifest_Runner_ScanScalar_Returns,
  Lib_CargoManifest_Runner_ScanScalar_Start,
  Lib_CargoManifest_Runner_ScanScalar_Terminators,
  Lib_CargoManifest_Runner_ScanString_Body,
  Lib_CargoManifest_Runner_ScanString_Character,
  Lib_CargoManifest_Runner_ScanString_Closed,
  Lib_CargoManifest_Runner_ScanString_Cursor,
  Lib_CargoManifest_Runner_ScanString_Delimiter,
  Lib_CargoManifest_Runner_ScanString_ExtraQuotes,
  Lib_CargoManifest_Runner_ScanString_HasEscape,
  Lib_CargoManifest_Runner_ScanString_Quote,
  Lib_CargoManifest_Runner_ScanString_Returns,
  Lib_CargoManifest_Runner_ScanString_Start,
  Lib_CargoManifest_Runner_ScanValue_Character,
  Lib_CargoManifest_Runner_ScanValue_Cursor,
  Lib_CargoManifest_Runner_ScanValue_Entries,
  Lib_CargoManifest_Runner_ScanValue_ItemCharacter,
  Lib_CargoManifest_Runner_ScanValue_Items,
  Lib_CargoManifest_Runner_ScanValue_ItemStart,
  Lib_CargoManifest_Runner_ScanValue_Key,
  Lib_CargoManifest_Runner_ScanValue_Path,
  Lib_CargoManifest_Runner_ScanValue_Returns,
  Lib_CargoManifest_Runner_ScanValue_ScalarToken,
  Lib_CargoManifest_Runner_ScanValue_Start,
  Lib_CargoManifest_Runner_ScanValue_StringToken,
  Lib_CargoManifest_Runner_ScanValue_TableId,
  Lib_CargoManifest_Runner_SkipTrivia_AllowNewlines,
  Lib_CargoManifest_Runner_SkipTrivia_Character,
  Lib_CargoManifest_Runner_SkipTrivia_Cursor,
  Lib_CargoManifest_Runner_SkipTrivia_IsNewline,
  Lib_CargoManifest_Runner_SkipTrivia_IsTrivia,
  Lib_CargoManifest_Runner_SkipTrivia_Returns,
} from '../types/lib/cargo-manifest.d.ts';

/**
 * Lib - Cargo Manifest.
 *
 * Keeps a Rust crate or Cargo workspace on its "package.json" version.
 * Only the managed version value and the local crate entries in "Cargo.lock" change,
 * so formatting, comments, line endings, and every other value stay as written.
 *
 * @since 0.60.0
 */
export class Runner {
  /**
   * Lib - Cargo Manifest - Plan.
   *
   * Reads the "Cargo.toml" file in a workspace directory and plans the version writes.
   * Returns undefined without a "Cargo.toml" file, and throws without writing anything
   * when the version or the layout is not safe to manage.
   *
   * @param {Lib_CargoManifest_Runner_Plan_Directory}       directory       - Directory.
   * @param {Lib_CargoManifest_Runner_Plan_ExpectedVersion} expectedVersion - Expected version.
   * @param {Lib_CargoManifest_Runner_Plan_NewVersion}      newVersion      - New version.
   *
   * @returns {Lib_CargoManifest_Runner_Plan_Returns}
   *
   * @since 0.60.0
   */
  public static async plan(directory: Lib_CargoManifest_Runner_Plan_Directory, expectedVersion: Lib_CargoManifest_Runner_Plan_ExpectedVersion, newVersion: Lib_CargoManifest_Runner_Plan_NewVersion): Lib_CargoManifest_Runner_Plan_Returns {
    const manifestPath: Lib_CargoManifest_Runner_Plan_ManifestPath = join(directory, 'Cargo.toml');

    if (await pathExists(manifestPath) !== true) {
      return undefined;
    }

    if (LIB_REGEX_PATTERN_SEMVER_STRICT.test(newVersion) !== true) {
      throw new Error(`Version "${newVersion}" is not a valid Cargo version for "${manifestPath}". Cargo needs a SemVer version such as "1.2.3" or "1.2.3-beta.1".`);
    }

    const manifestContent: Lib_CargoManifest_Runner_Plan_ManifestContent = await fs.readFile(manifestPath, 'utf-8');
    const manifest: Lib_CargoManifest_Runner_Plan_Manifest = Runner.parseManifest(manifestContent, manifestPath);
    const crateNames: Lib_CargoManifest_Runner_Plan_CrateNames = new Set();
    let versionEntry: Lib_CargoManifest_Runner_Plan_VersionEntry = undefined;

    Runner.checkDependencies(manifest, manifestPath);

    if (manifest['hasPackage'] === true && manifest['packageName'] === undefined) {
      throw new Error(`"${manifestPath}" has a "[package]" table without a "name".`);
    }

    if (manifest['packageName'] !== undefined) {
      crateNames.add(manifest['packageName']);
    }

    let managedDirectories: Lib_CargoManifest_Runner_Plan_ManagedDirectories = [directory];
    let externalDirectories: Lib_CargoManifest_Runner_Plan_ExternalDirectories = Runner.pathCandidates(directory, manifest, new Map());

    if (manifest['hasWorkspace'] === true) {
      if (manifest['workspacePackageVersion'] !== undefined) {
        versionEntry = manifest['workspacePackageVersion'];

        if (manifest['packageVersion'] !== undefined) {
          throw new Error(`The root package in "${manifestPath}" sets its own version. Use "version.workspace = true" so it follows "[workspace.package] version".`);
        }
      } else if (manifest['packageVersionInherited'] === true) {
        throw new Error(`The root package in "${manifestPath}" uses "version.workspace = true", but "[workspace.package]" has no version.`);
      } else if (manifest['packageVersion'] !== undefined) {
        versionEntry = manifest['packageVersion'];
      } else {
        throw new Error(`"${manifestPath}" has no "[workspace.package] version" for Nova to manage.`);
      }

      const workspaceCrates: Lib_CargoManifest_Runner_Plan_WorkspaceCrates = await Runner.resolveCrates(directory, manifest, manifestPath);

      for (const memberName of workspaceCrates['crateNames']) {
        crateNames.add(memberName);
      }

      managedDirectories = workspaceCrates['managedDirectories'];
      externalDirectories = workspaceCrates['externalDirectories'];
    } else if (manifest['packageVersionInherited'] === true) {
      throw new Error(`"${manifestPath}" uses "version.workspace = true" without a "[workspace.package] version".`);
    } else if (manifest['packageVersion'] !== undefined) {
      versionEntry = manifest['packageVersion'];
    } else {
      throw new Error(`"${manifestPath}" has no "[package] version" for Nova to manage.`);
    }

    const currentVersion: Lib_CargoManifest_Runner_Plan_CurrentVersion = versionEntry['value'] ?? '';

    if (expectedVersion !== undefined && currentVersion !== expectedVersion) {
      throw new Error(`Cargo version "${currentVersion}" in "${manifestPath}" must match package.json version "${expectedVersion}" before release.`);
    }

    const writes: Lib_CargoManifest_Runner_Plan_Writes = [];
    const manifestUpdatedContent: Lib_CargoManifest_Runner_Plan_ManifestUpdatedContent = Runner.applyEdits(manifestContent, [{
      start: versionEntry['start'] + 1,
      end: versionEntry['end'] - 1,
      text: newVersion,
    }]);

    if (manifestUpdatedContent !== manifestContent) {
      writes.push({
        path: manifestPath,
        content: manifestUpdatedContent,
      });
    }

    const lockPath: Lib_CargoManifest_Runner_Plan_LockPath = join(directory, 'Cargo.lock');
    const staleLockEntries: Lib_CargoManifest_Runner_Plan_StaleLockEntries = [];

    if (await pathExists(lockPath) === true) {
      const lockContent: Lib_CargoManifest_Runner_Plan_LockContent = await fs.readFile(lockPath, 'utf-8');
      const externalCrates: Lib_CargoManifest_Runner_Plan_ExternalCrates = await Runner.readExternalCrates(externalDirectories, managedDirectories);

      if (manifest['hasOverrides'] === true) {
        Reflect.set(externalCrates, 'isComplete', false);
      }

      const lockRewrite: Lib_CargoManifest_Runner_Plan_LockRewrite = Runner.rewriteLock(lockContent, crateNames, currentVersion, newVersion, lockPath, externalCrates);

      staleLockEntries.push(...lockRewrite['staleEntries']);

      if (lockRewrite['content'] !== lockContent) {
        writes.push({
          path: lockPath,
          content: lockRewrite['content'],
        });
      }
    }

    return {
      manifestPath,
      currentVersion,
      newVersion,
      crateNames: [...crateNames].sort(),
      staleLockEntries,
      writes,
    };
  }

  /**
   * Lib - Cargo Manifest - Apply.
   *
   * Writes every file in a plan returned by the plan step.
   * The plan step already refused unsafe layouts, so this step only writes.
   *
   * @param {Lib_CargoManifest_Runner_Apply_Plan} plan - Plan.
   *
   * @returns {Lib_CargoManifest_Runner_Apply_Returns}
   *
   * @since 0.60.0
   */
  public static async apply(plan: Lib_CargoManifest_Runner_Apply_Plan): Lib_CargoManifest_Runner_Apply_Returns {
    for (const rawWrite of plan['writes']) {
      const write: Lib_CargoManifest_Runner_Apply_Write = rawWrite;

      await fs.writeFile(write['path'], write['content'], 'utf-8');
    }

    return;
  }

  /**
   * Lib - Cargo Manifest - Parse Manifest.
   *
   * Reads the package and workspace versions, the member and exclude lists, and every
   * dependency from a "Cargo.toml" file, whether written as tables, dotted keys, or inline
   * tables. Version values must be plain quoted strings so Nova can rewrite them safely.
   *
   * @param {Lib_CargoManifest_Runner_ParseManifest_Content}     content     - Content.
   * @param {Lib_CargoManifest_Runner_ParseManifest_DisplayPath} displayPath - Display path.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ParseManifest_Returns}
   *
   * @since 0.60.0
   */
  private static parseManifest(content: Lib_CargoManifest_Runner_ParseManifest_Content, displayPath: Lib_CargoManifest_Runner_ParseManifest_DisplayPath): Lib_CargoManifest_Runner_ParseManifest_Returns {
    const entries: Lib_CargoManifest_Runner_ParseManifest_Entries = Runner.scanDocument(content, displayPath);
    const manifest: Lib_CargoManifest_Runner_ParseManifest_Manifest = {
      hasWorkspace: false,
      hasPackage: false,
      packageName: undefined,
      packageVersion: undefined,
      packageVersionInherited: false,
      workspacePackageVersion: undefined,
      members: [],
      excludes: [],
      dependencies: [],
      hasOverrides: false,
    };
    const dependencies: Lib_CargoManifest_Runner_ParseManifest_Dependencies = new Map();

    for (const entry of entries) {
      const entryPath: Lib_CargoManifest_Runner_ParseManifest_EntryPath = entry['path'];
      const firstSegment: Lib_CargoManifest_Runner_ParseManifest_FirstSegment = entryPath[0] ?? '';

      // Display only: semantic checks compare the exact key segments, so a quoted "package.version" key never matches.
      const joinedPath: Lib_CargoManifest_Runner_ParseManifest_JoinedPath = entryPath.join('.');
      const isPackageVersion: Lib_CargoManifest_Runner_ParseManifest_IsPackageVersion = Runner.isPath(entryPath, [
        'package',
        'version',
      ]);
      const isWorkspaceVersion: Lib_CargoManifest_Runner_ParseManifest_IsWorkspaceVersion = Runner.isPath(entryPath, [
        'workspace',
        'package',
        'version',
      ]);
      const isMembers: Lib_CargoManifest_Runner_ParseManifest_IsMembers = Runner.isPath(entryPath, [
        'workspace',
        'members',
      ]);
      const isExcludes: Lib_CargoManifest_Runner_ParseManifest_IsExcludes = Runner.isPath(entryPath, [
        'workspace',
        'exclude',
      ]);

      if (firstSegment === 'workspace') {
        Reflect.set(manifest, 'hasWorkspace', true);
      }

      if (firstSegment === 'package') {
        Reflect.set(manifest, 'hasPackage', true);
      }

      // Patched or replaced crates add local lock entries Nova does not track, so their presence is recorded.
      if (firstSegment === 'patch' || firstSegment === 'replace') {
        Reflect.set(manifest, 'hasOverrides', true);
      }

      if (
        (
          isPackageVersion === true
          || isWorkspaceVersion === true
        )
        && entry['kind'] !== 'table'
      ) {
        if (entry['kind'] !== 'string' || entry['value'] === undefined) {
          throw new Error(`"${displayPath}" sets "${joinedPath}" in a form Nova cannot rewrite safely. Write it as a plain quoted string such as version = "1.2.3".`);
        }

        Reflect.set(manifest, (isPackageVersion === true) ? 'packageVersion' : 'workspacePackageVersion', entry);
      } else if (Runner.isPath(entryPath, [
        'package',
        'version',
        'workspace',
      ]) === true) {
        if (entry['kind'] !== 'other' || entry['value'] !== 'true') {
          throw new Error(`"${displayPath}" sets "package.version.workspace" to something other than true.`);
        }

        Reflect.set(manifest, 'packageVersionInherited', true);
      } else if (Runner.isPath(entryPath, [
        'package',
        'name',
      ]) === true) {
        if (entry['kind'] !== 'string' || entry['value'] === undefined) {
          throw new Error(`"${displayPath}" sets "package.name" in a form Nova cannot read. Write it as a plain quoted string.`);
        }

        Reflect.set(manifest, 'packageName', entry['value']);
      } else if (isMembers === true || isExcludes === true) {
        const listKey: Lib_CargoManifest_Runner_ParseManifest_ListKey = (isMembers === true) ? 'members' : 'excludes';

        if (entry['kind'] !== 'array' || entry['items'].some((item) => item['value'] === undefined) === true) {
          throw new Error(`"${displayPath}" sets "${joinedPath}" in a form Nova cannot read. Use an array of plain quoted paths.`);
        }

        manifest[listKey].push(...entry['items'].map((item) => item['value'] ?? ''));
      }

      // Dependencies live under "[dependencies]", "[workspace.dependencies]", or "[target.<cfg>.dependencies]".
      let dependencyIndex: Lib_CargoManifest_Runner_ParseManifest_DependencyIndex = 0;

      if (firstSegment === 'workspace') {
        dependencyIndex = 1;
      } else if (firstSegment === 'target') {
        dependencyIndex = 2;
      }

      const dependencyTable: Lib_CargoManifest_Runner_ParseManifest_DependencyTable = entryPath[dependencyIndex] ?? '';

      if (
        [
          'dependencies',
          'dev-dependencies',
          'build-dependencies',
        ].includes(dependencyTable) === false
        || entryPath.length <= dependencyIndex + 1
      ) {
        continue;
      }

      const dependencyKey: Lib_CargoManifest_Runner_ParseManifest_DependencyKey = entryPath.slice(0, dependencyIndex + 2).join('.');
      const dependencyId: Lib_CargoManifest_Runner_ParseManifest_DependencyId = JSON.stringify(entryPath.slice(0, dependencyIndex + 2));
      const dependencyField: Lib_CargoManifest_Runner_ParseManifest_DependencyField = (entryPath.length === dependencyIndex + 3) ? entryPath[dependencyIndex + 2] : undefined;
      const dependency: Lib_CargoManifest_Runner_ParseManifest_Dependency = dependencies.get(dependencyId) ?? {
        key: dependencyKey,
        name: entryPath[dependencyIndex + 1] ?? '',
        path: undefined,
        hasVersion: false,
        inheritsWorkspace: false,
        isWorkspace: firstSegment === 'workspace',
      };

      if (entryPath.length === dependencyIndex + 2 && entry['kind'] === 'string') {
        Reflect.set(dependency, 'hasVersion', true);
      } else if (dependencyField === 'version') {
        Reflect.set(dependency, 'hasVersion', true);
      } else if (dependencyField === 'path') {
        if (entry['kind'] !== 'string' || entry['value'] === undefined) {
          throw new Error(`"${displayPath}" sets "${dependencyKey}.path" in a form Nova cannot read. Write it as a plain quoted string.`);
        }

        Reflect.set(dependency, 'path', entry['value']);
      } else if (dependencyField === 'workspace' && entry['value'] === 'true') {
        Reflect.set(dependency, 'inheritsWorkspace', true);
      }

      dependencies.set(dependencyId, dependency);
    }

    manifest['dependencies'].push(...dependencies.values());

    return manifest;
  }

  /**
   * Lib - Cargo Manifest - Check Dependencies.
   *
   * Refuses a manifest where a dependency sets both "path" and "version".
   * That version requirement on a local crate would fall out of step as soon as Nova
   * moved the version, so Nova stops instead of guessing.
   *
   * @param {Lib_CargoManifest_Runner_CheckDependencies_Manifest}    manifest    - Manifest.
   * @param {Lib_CargoManifest_Runner_CheckDependencies_DisplayPath} displayPath - Display path.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_CheckDependencies_Returns}
   *
   * @since 0.60.0
   */
  private static checkDependencies(manifest: Lib_CargoManifest_Runner_CheckDependencies_Manifest, displayPath: Lib_CargoManifest_Runner_CheckDependencies_DisplayPath): Lib_CargoManifest_Runner_CheckDependencies_Returns {
    const pathVersionKeys: Lib_CargoManifest_Runner_CheckDependencies_PathVersionKeys = manifest['dependencies']
      .filter((dependency) => dependency['path'] !== undefined && dependency['hasVersion'] === true)
      .map((dependency) => `"${dependency['key']}"`);

    if (pathVersionKeys.length > 0) {
      throw new Error(`"${displayPath}" sets both "path" and "version" on ${pathVersionKeys.join(', ')}. Remove the version requirement from local path dependencies so Nova can keep the crates in step.`);
    }

    return;
  }

  /**
   * Lib - Cargo Manifest - Resolve Crates.
   *
   * Finds every crate Cargo treats as a workspace member: the listed members, including a
   * trailing "/*" wildcard, plus each path dependency inside the workspace root that is not
   * excluded. Each one must inherit the workspace version, and its name is returned.
   *
   * @param {Lib_CargoManifest_Runner_ResolveCrates_Directory}    directory    - Directory.
   * @param {Lib_CargoManifest_Runner_ResolveCrates_Manifest}     manifest     - Manifest.
   * @param {Lib_CargoManifest_Runner_ResolveCrates_ManifestPath} manifestPath - Manifest path.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ResolveCrates_Returns}
   *
   * @since 0.60.0
   */
  private static async resolveCrates(directory: Lib_CargoManifest_Runner_ResolveCrates_Directory, manifest: Lib_CargoManifest_Runner_ResolveCrates_Manifest, manifestPath: Lib_CargoManifest_Runner_ResolveCrates_ManifestPath): Lib_CargoManifest_Runner_ResolveCrates_Returns {
    for (const exclude of manifest['excludes']) {
      if (LIB_REGEX_CARGO_GLOB.test(exclude) === true) {
        throw new Error(`Workspace exclude "${exclude}" in "${manifestPath}" is not supported. Cargo matches "exclude" entries as plain paths, so remove the glob characters.`);
      }
    }

    const excludedDirectories: Lib_CargoManifest_Runner_ResolveCrates_ExcludedDirectories = manifest['excludes'].map((exclude) => resolve(directory, exclude));
    const literalMembers: Lib_CargoManifest_Runner_ResolveCrates_LiteralMembers = manifest['members']
      .filter((member) => LIB_REGEX_CARGO_GLOB.test(member) === false)
      .map((member) => resolve(directory, member));
    const workspacePaths: Lib_CargoManifest_Runner_ResolveCrates_WorkspacePaths = new Map();
    const pending: Lib_CargoManifest_Runner_ResolveCrates_Pending = [];

    for (const dependency of manifest['dependencies']) {
      if (dependency['isWorkspace'] === true && dependency['path'] !== undefined) {
        workspacePaths.set(dependency['name'], resolve(directory, dependency['path']));
      }
    }

    for (const member of manifest['members']) {
      if (member.endsWith('/*') === true && LIB_REGEX_CARGO_GLOB.test(member.slice(0, -2)) === false) {
        const baseDirectory: Lib_CargoManifest_Runner_ResolveCrates_BaseDirectory = resolve(directory, member.slice(0, -2));
        const directoryEntries: Lib_CargoManifest_Runner_ResolveCrates_DirectoryEntries = (await pathExists(baseDirectory) === true) ? await fs.readdir(baseDirectory, { withFileTypes: true }) : [];

        for (const directoryEntry of directoryEntries) {
          const memberDirectory: Lib_CargoManifest_Runner_ResolveCrates_MemberDirectory = join(baseDirectory, directoryEntry.name);

          if (
            directoryEntry.isDirectory() === true
            && await pathExists(join(memberDirectory, 'Cargo.toml')) === true
            && Runner.isExcluded(memberDirectory, excludedDirectories, literalMembers) === false
          ) {
            pending.push(memberDirectory);
          }
        }

        continue;
      }

      if (LIB_REGEX_CARGO_GLOB.test(member) === true) {
        throw new Error(`Workspace member pattern "${member}" in "${manifestPath}" is not supported. Use a literal path or a trailing "/*".`);
      }

      pending.push(resolve(directory, member));
    }

    const externalDirectories: Lib_CargoManifest_Runner_ResolveCrates_ExternalDirectories = [];

    for (const candidate of Runner.pathCandidates(directory, manifest, workspacePaths)) {
      if (Runner.isImplicitMember(candidate, directory, excludedDirectories, literalMembers) === true) {
        pending.push(candidate);
      } else {
        externalDirectories.push(candidate);
      }
    }

    const visited: Lib_CargoManifest_Runner_ResolveCrates_Visited = new Set([directory]);
    const crateNames: Lib_CargoManifest_Runner_ResolveCrates_CrateNames = [];

    // Members can pull in more members through their own path dependencies, so the list grows while it is read.
    for (const pendingDirectory of pending) {
      const crateDirectory: Lib_CargoManifest_Runner_ResolveCrates_CrateDirectory = pendingDirectory;

      if (visited.has(crateDirectory) === true) {
        continue;
      }

      visited.add(crateDirectory);

      const crateManifestPath: Lib_CargoManifest_Runner_ResolveCrates_CrateManifestPath = join(crateDirectory, 'Cargo.toml');
      const crateDisplayPath: Lib_CargoManifest_Runner_ResolveCrates_CrateDisplayPath = relative(directory, crateManifestPath);

      if (await pathExists(crateManifestPath) !== true) {
        throw new Error(`Workspace member "${relative(directory, crateDirectory)}" in "${manifestPath}" has no "Cargo.toml" file.`);
      }

      const crateContent: Lib_CargoManifest_Runner_ResolveCrates_CrateContent = await fs.readFile(crateManifestPath, 'utf-8');
      const crateManifest: Lib_CargoManifest_Runner_ResolveCrates_CrateManifest = Runner.parseManifest(crateContent, crateManifestPath);

      Runner.checkDependencies(crateManifest, crateManifestPath);

      if (crateManifest['packageVersionInherited'] !== true) {
        throw new Error(`Workspace member "${crateDisplayPath}" must use "version.workspace = true" so it follows the workspace version.`);
      }

      if (crateManifest['packageName'] === undefined) {
        throw new Error(`Workspace member "${crateDisplayPath}" has no package name.`);
      }

      crateNames.push(crateManifest['packageName']);

      for (const candidate of Runner.pathCandidates(crateDirectory, crateManifest, workspacePaths)) {
        if (Runner.isImplicitMember(candidate, directory, excludedDirectories, literalMembers) === true) {
          pending.push(candidate);
        } else {
          externalDirectories.push(candidate);
        }
      }
    }

    return {
      crateNames,
      managedDirectories: [...visited],
      externalDirectories,
    };
  }

  /**
   * Lib - Cargo Manifest - Read External Crates.
   *
   * Follows path dependencies that sit outside the managed crates and records each local
   * crate's name and literal version, so a "Cargo.lock" entry that belongs to one of them is
   * never mistaken for a managed crate. Anything unreadable marks the list incomplete.
   *
   * @param {Lib_CargoManifest_Runner_ReadExternalCrates_StartDirectories}   startDirectories   - Start directories.
   * @param {Lib_CargoManifest_Runner_ReadExternalCrates_ManagedDirectories} managedDirectories - Managed directories.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ReadExternalCrates_Returns}
   *
   * @since 0.60.0
   */
  private static async readExternalCrates(startDirectories: Lib_CargoManifest_Runner_ReadExternalCrates_StartDirectories, managedDirectories: Lib_CargoManifest_Runner_ReadExternalCrates_ManagedDirectories): Lib_CargoManifest_Runner_ReadExternalCrates_Returns {
    const externalCrates: Lib_CargoManifest_Runner_ReadExternalCrates_ExternalCrates = {
      versions: new Map(),
      isComplete: true,
    };
    const visited: Lib_CargoManifest_Runner_ReadExternalCrates_Visited = new Set(managedDirectories);
    const pending: Lib_CargoManifest_Runner_ReadExternalCrates_Pending = [...startDirectories];

    // External crates can pull in more local crates through their own path dependencies, so the list grows while it is read.
    for (const pendingDirectory of pending) {
      const crateDirectory: Lib_CargoManifest_Runner_ReadExternalCrates_CrateDirectory = pendingDirectory;

      if (visited.has(crateDirectory) === true) {
        continue;
      }

      visited.add(crateDirectory);

      const crateManifestPath: Lib_CargoManifest_Runner_ReadExternalCrates_CrateManifestPath = join(crateDirectory, 'Cargo.toml');

      if (await pathExists(crateManifestPath) !== true) {
        Reflect.set(externalCrates, 'isComplete', false);

        continue;
      }

      const crateContent: Lib_CargoManifest_Runner_ReadExternalCrates_CrateContent = await fs.readFile(crateManifestPath, 'utf-8');
      const crateManifest: Lib_CargoManifest_Runner_ReadExternalCrates_CrateManifest = Runner.parseManifest(crateContent, crateManifestPath);
      const crateVersion: Lib_CargoManifest_Runner_ReadExternalCrates_CrateVersion = (crateManifest['packageVersion'] !== undefined) ? crateManifest['packageVersion']['value'] : undefined;

      if (crateManifest['packageName'] === undefined) {
        Reflect.set(externalCrates, 'isComplete', false);
      } else {
        const knownVersions: Lib_CargoManifest_Runner_ReadExternalCrates_KnownVersions = externalCrates['versions'].get(crateManifest['packageName']) ?? [];

        knownVersions.push(crateVersion);

        externalCrates['versions'].set(crateManifest['packageName'], knownVersions);
      }

      // A dependency inherited from another workspace may be a local path Nova cannot follow from here.
      if (crateManifest['dependencies'].some((dependency) => dependency['inheritsWorkspace'] === true && dependency['path'] === undefined) === true) {
        Reflect.set(externalCrates, 'isComplete', false);
      }

      pending.push(...Runner.pathCandidates(crateDirectory, crateManifest, new Map()));
    }

    return externalCrates;
  }

  /**
   * Lib - Cargo Manifest - Path Candidates.
   *
   * Lists the directory of every local path dependency a crate uses, including ones
   * inherited from "[workspace.dependencies]" through "workspace = true".
   *
   * @param {Lib_CargoManifest_Runner_PathCandidates_CrateDirectory} crateDirectory - Crate directory.
   * @param {Lib_CargoManifest_Runner_PathCandidates_CrateManifest}  crateManifest  - Crate manifest.
   * @param {Lib_CargoManifest_Runner_PathCandidates_WorkspacePaths} workspacePaths - Workspace paths.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_PathCandidates_Returns}
   *
   * @since 0.60.0
   */
  private static pathCandidates(crateDirectory: Lib_CargoManifest_Runner_PathCandidates_CrateDirectory, crateManifest: Lib_CargoManifest_Runner_PathCandidates_CrateManifest, workspacePaths: Lib_CargoManifest_Runner_PathCandidates_WorkspacePaths): Lib_CargoManifest_Runner_PathCandidates_Returns {
    const candidates: Lib_CargoManifest_Runner_PathCandidates_Candidates = [];

    for (const dependency of crateManifest['dependencies']) {
      if (dependency['isWorkspace'] === true) {
        continue;
      }

      const workspacePath: Lib_CargoManifest_Runner_PathCandidates_WorkspacePath = workspacePaths.get(dependency['name']);

      if (dependency['path'] !== undefined) {
        candidates.push(resolve(crateDirectory, dependency['path']));
      } else if (dependency['inheritsWorkspace'] === true && workspacePath !== undefined) {
        candidates.push(workspacePath);
      }
    }

    return candidates;
  }

  /**
   * Lib - Cargo Manifest - Is Implicit Member.
   *
   * Reports whether Cargo would add a path dependency to the workspace on its own,
   * which happens when it sits inside the workspace root and is not excluded.
   *
   * @param {Lib_CargoManifest_Runner_IsImplicitMember_Candidate}           candidate           - Candidate.
   * @param {Lib_CargoManifest_Runner_IsImplicitMember_Directory}           directory           - Directory.
   * @param {Lib_CargoManifest_Runner_IsImplicitMember_ExcludedDirectories} excludedDirectories - Excluded directories.
   * @param {Lib_CargoManifest_Runner_IsImplicitMember_LiteralMembers}      literalMembers      - Literal members.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_IsImplicitMember_Returns}
   *
   * @since 0.60.0
   */
  private static isImplicitMember(candidate: Lib_CargoManifest_Runner_IsImplicitMember_Candidate, directory: Lib_CargoManifest_Runner_IsImplicitMember_Directory, excludedDirectories: Lib_CargoManifest_Runner_IsImplicitMember_ExcludedDirectories, literalMembers: Lib_CargoManifest_Runner_IsImplicitMember_LiteralMembers): Lib_CargoManifest_Runner_IsImplicitMember_Returns {
    return (
      candidate !== directory
      && candidate.startsWith(`${directory}${sep}`) === true
      && Runner.isExcluded(candidate, excludedDirectories, literalMembers) === false
    );
  }

  /**
   * Lib - Cargo Manifest - Is Excluded.
   *
   * Matches Cargo's rule: a crate under an "exclude" path is left out
   * unless it also sits under a member listed by its literal path.
   *
   * @param {Lib_CargoManifest_Runner_IsExcluded_Candidate}           candidate           - Candidate.
   * @param {Lib_CargoManifest_Runner_IsExcluded_ExcludedDirectories} excludedDirectories - Excluded directories.
   * @param {Lib_CargoManifest_Runner_IsExcluded_LiteralMembers}      literalMembers      - Literal members.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_IsExcluded_Returns}
   *
   * @since 0.60.0
   */
  private static isExcluded(candidate: Lib_CargoManifest_Runner_IsExcluded_Candidate, excludedDirectories: Lib_CargoManifest_Runner_IsExcluded_ExcludedDirectories, literalMembers: Lib_CargoManifest_Runner_IsExcluded_LiteralMembers): Lib_CargoManifest_Runner_IsExcluded_Returns {
    const isListed: Lib_CargoManifest_Runner_IsExcluded_IsListed = excludedDirectories.some((excludedDirectory) => candidate === excludedDirectory || candidate.startsWith(`${excludedDirectory}${sep}`) === true);
    const isExplicit: Lib_CargoManifest_Runner_IsExcluded_IsExplicit = literalMembers.some((literalMember) => candidate === literalMember || candidate.startsWith(`${literalMember}${sep}`) === true);

    return isListed === true && isExplicit === false;
  }

  /**
   * Lib - Cargo Manifest - Rewrite Lock.
   *
   * Moves each managed crate's local "Cargo.lock" entry and its references.
   * A single stale local entry is repaired, and a move that would leave two entries sharing
   * one name and version is refused before any edit, since Cargo cannot tell them apart.
   *
   * @param {Lib_CargoManifest_Runner_RewriteLock_Content}        content        - Content.
   * @param {Lib_CargoManifest_Runner_RewriteLock_CrateNames}     crateNames     - Crate names.
   * @param {Lib_CargoManifest_Runner_RewriteLock_OldVersion}     oldVersion     - Old version.
   * @param {Lib_CargoManifest_Runner_RewriteLock_NewVersion}     newVersion     - New version.
   * @param {Lib_CargoManifest_Runner_RewriteLock_LockPath}       lockPath       - Lock path.
   * @param {Lib_CargoManifest_Runner_RewriteLock_ExternalCrates} externalCrates - External crates.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_RewriteLock_Returns}
   *
   * @since 0.60.0
   */
  private static rewriteLock(content: Lib_CargoManifest_Runner_RewriteLock_Content, crateNames: Lib_CargoManifest_Runner_RewriteLock_CrateNames, oldVersion: Lib_CargoManifest_Runner_RewriteLock_OldVersion, newVersion: Lib_CargoManifest_Runner_RewriteLock_NewVersion, lockPath: Lib_CargoManifest_Runner_RewriteLock_LockPath, externalCrates: Lib_CargoManifest_Runner_RewriteLock_ExternalCrates): Lib_CargoManifest_Runner_RewriteLock_Returns {
    const entries: Lib_CargoManifest_Runner_RewriteLock_Entries = Runner.scanDocument(content, lockPath);
    const packages: Lib_CargoManifest_Runner_RewriteLock_Packages = new Map();

    // Group the keys of each "[[package]]" entry by the table it was written in, comparing exact key segments.
    for (const entry of entries) {
      if (
        entry['path'].length !== 2
        || entry['path'][0] !== 'package'
        || entry['kind'] === 'table'
      ) {
        continue;
      }

      const field: Lib_CargoManifest_Runner_RewriteLock_Field = entry['path'][1] ?? '';
      const lockPackage: Lib_CargoManifest_Runner_RewriteLock_LockPackage = packages.get(entry['tableId']) ?? {
        name: undefined,
        version: undefined,
        hasSource: false,
        dependencies: undefined,
      };

      if (field === 'name' && entry['kind'] === 'string') {
        Reflect.set(lockPackage, 'name', entry['value']);
      } else if (field === 'version' && entry['kind'] === 'string') {
        Reflect.set(lockPackage, 'version', entry);
      } else if (field === 'source') {
        Reflect.set(lockPackage, 'hasSource', true);
      } else if (field === 'dependencies' && entry['kind'] === 'array') {
        Reflect.set(lockPackage, 'dependencies', entry);
      }

      packages.set(entry['tableId'], lockPackage);
    }

    const allPackages: Lib_CargoManifest_Runner_RewriteLock_AllPackages = [...packages.values()];
    const edits: Lib_CargoManifest_Runner_RewriteLock_Edits = [];
    const staleEntries: Lib_CargoManifest_Runner_RewriteLock_StaleEntries = [];
    const movedReferences: Lib_CargoManifest_Runner_RewriteLock_MovedReferences = new Map();

    // Decide every entry to move, and refuse any ambiguity, before a single edit is planned.
    for (const crateName of [...crateNames].sort()) {
      const externalVersions: Lib_CargoManifest_Runner_RewriteLock_ExternalVersions = externalCrates['versions'].get(crateName) ?? [];

      // Another local crate with this name must have a known version different from the managed one, or the entries cannot be told apart.
      if (externalVersions.some((externalVersion) => externalVersion === undefined || externalVersion === oldVersion) === true) {
        throw new Error(`Another local crate named "${crateName}" is used by this project, so Nova cannot prove which "${lockPath}" entry is the managed crate. Give the crates different names or versions, then run Nova again.`);
      }

      const localPackages: Lib_CargoManifest_Runner_RewriteLock_LocalPackages = allPackages.filter((lockPackage) => (
        lockPackage['name'] === crateName
        && lockPackage['hasSource'] === false
        && (
          lockPackage['version'] === undefined
          || externalVersions.includes(lockPackage['version']['value']) === false
        )
      ));
      const currentPackages: Lib_CargoManifest_Runner_RewriteLock_CurrentPackages = localPackages.filter((lockPackage) => lockPackage['version'] !== undefined && lockPackage['version']['value'] === oldVersion);
      let targetPackage: Lib_CargoManifest_Runner_RewriteLock_TargetPackage = undefined;

      if (localPackages.length === 0) {
        throw new Error(`"${lockPath}" has no entry Nova can prove belongs to the local crate "${crateName}". Refresh the lock with "cargo update --workspace", then run Nova again.`);
      }

      if (currentPackages.length > 1) {
        throw new Error(`"${lockPath}" lists the local crate "${crateName} ${oldVersion}" more than once, so Nova cannot tell which entry to move.`);
      }

      if (currentPackages.length === 1) {
        targetPackage = currentPackages[0];
      } else if (localPackages.length === 1) {
        // A lone entry at another version is only repaired when no other local crate could own it.
        if (externalCrates['isComplete'] === false || externalVersions.length > 0) {
          throw new Error(`"${lockPath}" has no "${crateName} ${oldVersion}" entry, and Nova cannot prove its other local "${crateName}" entry belongs to the managed crate. Refresh the lock with "cargo update --workspace", then run Nova again.`);
        }

        targetPackage = localPackages[0];
      } else {
        throw new Error(`"${lockPath}" lists ${localPackages.length} local "${crateName}" entries and none at version "${oldVersion}", so Nova cannot tell which one is out of date.`);
      }

      const targetVersion: Lib_CargoManifest_Runner_RewriteLock_TargetVersion = (targetPackage !== undefined) ? targetPackage['version'] : undefined;

      if (targetVersion === undefined || targetVersion['value'] === undefined) {
        throw new Error(`"${lockPath}" has a "${crateName}" entry without a plain quoted version.`);
      }

      const fromVersion: Lib_CargoManifest_Runner_RewriteLock_FromVersion = targetVersion['value'];

      if (fromVersion === newVersion) {
        continue;
      }

      const otherPackages: Lib_CargoManifest_Runner_RewriteLock_OtherPackages = allPackages.filter((lockPackage) => lockPackage !== targetPackage && lockPackage['name'] === crateName);

      if (otherPackages.some((lockPackage) => lockPackage['version'] !== undefined && lockPackage['version']['value'] === newVersion) === true) {
        throw new Error(`Moving "${crateName}" to "${newVersion}" in "${lockPath}" would give it the same name and version as another entry, which Cargo cannot tell apart.`);
      }

      if (otherPackages.some((lockPackage) => lockPackage['version'] !== undefined && lockPackage['version']['value'] === fromVersion) === true) {
        throw new Error(`"${lockPath}" has more than one "${crateName} ${fromVersion}" entry, so references to it are ambiguous.`);
      }

      if (fromVersion !== oldVersion) {
        staleEntries.push(`${crateName} ${fromVersion}`);
      }

      movedReferences.set(crateName, fromVersion);

      edits.push({
        start: targetVersion['start'] + 1,
        end: targetVersion['end'] - 1,
        text: newVersion,
      });
    }

    for (const lockPackage of allPackages) {
      const referenceItems: Lib_CargoManifest_Runner_RewriteLock_ReferenceItems = (lockPackage['dependencies'] !== undefined) ? lockPackage['dependencies']['items'] : [];

      for (const referenceItem of referenceItems) {
        const referenceMatch: Lib_CargoManifest_Runner_RewriteLock_ReferenceMatch = (referenceItem['value'] !== undefined) ? referenceItem['value'].match(LIB_REGEX_CARGO_LOCK_REFERENCE) : null;
        const referenceName: Lib_CargoManifest_Runner_RewriteLock_ReferenceName = (referenceMatch !== null) ? (referenceMatch[1] ?? '') : '';

        if (referenceMatch !== null && movedReferences.get(referenceName) === referenceMatch[2]) {
          edits.push({
            start: referenceItem['start'] + 1,
            end: referenceItem['end'] - 1,
            text: `${referenceName} ${newVersion}`,
          });
        }
      }
    }

    return {
      content: Runner.applyEdits(content, edits),
      staleEntries,
    };
  }

  /**
   * Lib - Cargo Manifest - Is Path.
   *
   * Compares a TOML key path segment by segment, so a quoted key such
   * as "package.version" never stands in for the nested key it spells.
   *
   * @param {Lib_CargoManifest_Runner_IsPath_Path}     path     - Path.
   * @param {Lib_CargoManifest_Runner_IsPath_Expected} expected - Expected.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_IsPath_Returns}
   *
   * @since 0.60.0
   */
  private static isPath(path: Lib_CargoManifest_Runner_IsPath_Path, expected: Lib_CargoManifest_Runner_IsPath_Expected): Lib_CargoManifest_Runner_IsPath_Returns {
    return path.length === expected.length && expected.every((segment, segmentIndex) => path[segmentIndex] === segment);
  }

  /**
   * Lib - Cargo Manifest - Apply Edits.
   *
   * Replaces each planned span of text, working from the end of the file
   * backwards so the earlier spans keep their original positions.
   *
   * @param {Lib_CargoManifest_Runner_ApplyEdits_Content} content - Content.
   * @param {Lib_CargoManifest_Runner_ApplyEdits_Edits}   edits   - Edits.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ApplyEdits_Returns}
   *
   * @since 0.60.0
   */
  private static applyEdits(content: Lib_CargoManifest_Runner_ApplyEdits_Content, edits: Lib_CargoManifest_Runner_ApplyEdits_Edits): Lib_CargoManifest_Runner_ApplyEdits_Returns {
    const sortedEdits: Lib_CargoManifest_Runner_ApplyEdits_SortedEdits = [...edits].sort((editA, editB) => editB['start'] - editA['start']);
    let result: Lib_CargoManifest_Runner_ApplyEdits_Result = content;

    for (const edit of sortedEdits) {
      result = `${result.slice(0, edit['start'])}${edit['text']}${result.slice(edit['end'])}`;
    }

    return result;
  }

  /**
   * Lib - Cargo Manifest - Scan Document.
   *
   * Reads a TOML document into a flat list of entries, each with its full key path and the
   * exact span of its value. Multi-line strings, comments, and quoted or dotted keys are read
   * the way TOML defines them; anything else Nova cannot prove is refused with an error.
   *
   * @param {Lib_CargoManifest_Runner_ScanDocument_Content}     content     - Content.
   * @param {Lib_CargoManifest_Runner_ScanDocument_DisplayPath} displayPath - Display path.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ScanDocument_Returns}
   *
   * @since 0.60.0
   */
  private static scanDocument(content: Lib_CargoManifest_Runner_ScanDocument_Content, displayPath: Lib_CargoManifest_Runner_ScanDocument_DisplayPath): Lib_CargoManifest_Runner_ScanDocument_Returns {
    const cursor: Lib_CargoManifest_Runner_ScanDocument_Cursor = {
      content,
      index: 0,
      displayPath,
    };
    const entries: Lib_CargoManifest_Runner_ScanDocument_Entries = [];
    let tablePath: Lib_CargoManifest_Runner_ScanDocument_TablePath = [];
    let tableId: Lib_CargoManifest_Runner_ScanDocument_TableId = 0;

    Runner.skipTrivia(cursor, true);

    while (cursor['index'] < content.length) {
      if (content[cursor['index']] === '[') {
        const headerStart: Lib_CargoManifest_Runner_ScanDocument_HeaderStart = cursor['index'];
        const isArrayTable: Lib_CargoManifest_Runner_ScanDocument_IsArrayTable = content[cursor['index'] + 1] === '[';
        const closingBrackets: Lib_CargoManifest_Runner_ScanDocument_ClosingBrackets = (isArrayTable === true) ? ']]' : ']';

        Reflect.set(cursor, 'index', cursor['index'] + closingBrackets.length);

        tablePath = Runner.scanKey(cursor);

        if (content.startsWith(closingBrackets, cursor['index']) !== true) {
          throw Runner.parseError(cursor, 'a table header is not closed');
        }

        Reflect.set(cursor, 'index', cursor['index'] + closingBrackets.length);

        tableId += 1;

        entries.push({
          kind: 'table',
          path: tablePath,
          tableId,
          value: undefined,
          start: headerStart,
          end: cursor['index'],
          items: [],
        });
      } else {
        const key: Lib_CargoManifest_Runner_ScanDocument_Key = Runner.scanKey(cursor);

        if (content[cursor['index']] !== '=') {
          throw Runner.parseError(cursor, 'a key has no "=" after it');
        }

        Reflect.set(cursor, 'index', cursor['index'] + 1);

        Runner.skipTrivia(cursor, false);

        Runner.scanValue(cursor, [
          ...tablePath,
          ...key,
        ], tableId, entries);
      }

      Runner.expectLineEnd(cursor);

      Runner.skipTrivia(cursor, true);
    }

    return entries;
  }

  /**
   * Lib - Cargo Manifest - Scan Key.
   *
   * Reads a bare, quoted, or dotted TOML key into its segments and leaves the cursor
   * on the first character after the key and any spaces that follow it.
   *
   * @param {Lib_CargoManifest_Runner_ScanKey_Cursor} cursor - Cursor.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ScanKey_Returns}
   *
   * @since 0.60.0
   */
  private static scanKey(cursor: Lib_CargoManifest_Runner_ScanKey_Cursor): Lib_CargoManifest_Runner_ScanKey_Returns {
    const segments: Lib_CargoManifest_Runner_ScanKey_Segments = [];
    let isDotted: Lib_CargoManifest_Runner_ScanKey_IsDotted = true;

    while (isDotted === true) {
      Runner.skipTrivia(cursor, false);

      const character: Lib_CargoManifest_Runner_ScanKey_Character = cursor['content'][cursor['index']] ?? '';

      if (character === '"' || character === '\'') {
        const token: Lib_CargoManifest_Runner_ScanKey_Token = Runner.scanString(cursor);

        if (token['value'] === undefined) {
          throw Runner.parseError(cursor, 'a quoted key uses escapes or spans lines');
        }

        segments.push(token['value']);
      } else {
        const bareStart: Lib_CargoManifest_Runner_ScanKey_BareStart = cursor['index'];

        while (LIB_REGEX_CARGO_BARE_KEY_CHARACTER.test(cursor['content'][cursor['index']] ?? '') === true) {
          Reflect.set(cursor, 'index', cursor['index'] + 1);
        }

        if (cursor['index'] === bareStart) {
          throw Runner.parseError(cursor, 'a key is missing');
        }

        segments.push(cursor['content'].slice(bareStart, cursor['index']));
      }

      Runner.skipTrivia(cursor, false);

      isDotted = cursor['content'][cursor['index']] === '.';

      if (isDotted === true) {
        Reflect.set(cursor, 'index', cursor['index'] + 1);
      }
    }

    return segments;
  }

  /**
   * Lib - Cargo Manifest - Scan Value.
   *
   * Reads one TOML value at the cursor and records it as an entry.
   * Arrays keep the span of each item, and inline tables record their keys by full path,
   * so nested dependency fields are found however they are written.
   *
   * @param {Lib_CargoManifest_Runner_ScanValue_Cursor}  cursor  - Cursor.
   * @param {Lib_CargoManifest_Runner_ScanValue_Path}    path    - Path.
   * @param {Lib_CargoManifest_Runner_ScanValue_TableId} tableId - Table id.
   * @param {Lib_CargoManifest_Runner_ScanValue_Entries} entries - Entries.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ScanValue_Returns}
   *
   * @since 0.60.0
   */
  private static scanValue(cursor: Lib_CargoManifest_Runner_ScanValue_Cursor, path: Lib_CargoManifest_Runner_ScanValue_Path, tableId: Lib_CargoManifest_Runner_ScanValue_TableId, entries: Lib_CargoManifest_Runner_ScanValue_Entries): Lib_CargoManifest_Runner_ScanValue_Returns {
    const character: Lib_CargoManifest_Runner_ScanValue_Character = cursor['content'][cursor['index']] ?? '';
    const start: Lib_CargoManifest_Runner_ScanValue_Start = cursor['index'];

    if (character === '"' || character === '\'') {
      const stringToken: Lib_CargoManifest_Runner_ScanValue_StringToken = Runner.scanString(cursor);

      entries.push({
        kind: 'string',
        path,
        tableId,
        value: stringToken['value'],
        start: stringToken['start'],
        end: stringToken['end'],
        items: [],
      });

      return;
    }

    if (character === '[') {
      const items: Lib_CargoManifest_Runner_ScanValue_Items = [];

      Reflect.set(cursor, 'index', cursor['index'] + 1);

      Runner.skipTrivia(cursor, true);

      while (cursor['content'][cursor['index']] !== ']') {
        const itemCharacter: Lib_CargoManifest_Runner_ScanValue_ItemCharacter = cursor['content'][cursor['index']] ?? '';
        const itemStart: Lib_CargoManifest_Runner_ScanValue_ItemStart = cursor['index'];

        if (itemCharacter === '') {
          throw Runner.parseError(cursor, 'an array is not closed');
        }

        if (itemCharacter === '"' || itemCharacter === '\'') {
          items.push(Runner.scanString(cursor));
        } else if (itemCharacter === '[' || itemCharacter === '{') {
          Runner.scanValue(cursor, [
            ...path,
            String(items.length),
          ], tableId, entries);

          items.push({
            value: undefined,
            start: itemStart,
            end: cursor['index'],
          });
        } else {
          items.push(Runner.scanScalar(cursor));
        }

        Runner.skipTrivia(cursor, true);

        if (cursor['content'][cursor['index']] === ',') {
          Reflect.set(cursor, 'index', cursor['index'] + 1);

          Runner.skipTrivia(cursor, true);
        } else if (cursor['content'][cursor['index']] !== ']') {
          throw Runner.parseError(cursor, 'array items must be separated by commas');
        }
      }

      Reflect.set(cursor, 'index', cursor['index'] + 1);

      entries.push({
        kind: 'array',
        path,
        tableId,
        value: undefined,
        start,
        end: cursor['index'],
        items,
      });

      return;
    }

    if (character === '{') {
      Reflect.set(cursor, 'index', cursor['index'] + 1);

      Runner.skipTrivia(cursor, false);

      while (cursor['content'][cursor['index']] !== '}') {
        if (cursor['index'] >= cursor['content'].length) {
          throw Runner.parseError(cursor, 'an inline table is not closed');
        }

        const key: Lib_CargoManifest_Runner_ScanValue_Key = Runner.scanKey(cursor);

        if (cursor['content'][cursor['index']] !== '=') {
          throw Runner.parseError(cursor, 'a key has no "=" after it');
        }

        Reflect.set(cursor, 'index', cursor['index'] + 1);

        Runner.skipTrivia(cursor, false);

        Runner.scanValue(cursor, [
          ...path,
          ...key,
        ], tableId, entries);

        Runner.skipTrivia(cursor, false);

        if (cursor['content'][cursor['index']] === ',') {
          Reflect.set(cursor, 'index', cursor['index'] + 1);

          Runner.skipTrivia(cursor, false);
        } else if (cursor['content'][cursor['index']] !== '}') {
          throw Runner.parseError(cursor, 'inline table entries must be separated by commas');
        }
      }

      Reflect.set(cursor, 'index', cursor['index'] + 1);

      return;
    }

    const scalarToken: Lib_CargoManifest_Runner_ScanValue_ScalarToken = Runner.scanScalar(cursor);

    entries.push({
      kind: 'other',
      path,
      tableId,
      value: scalarToken['value'],
      start: scalarToken['start'],
      end: scalarToken['end'],
      items: [],
    });

    return;
  }

  /**
   * Lib - Cargo Manifest - Scan String.
   *
   * Reads a basic, literal, or multi-line TOML string. Its value is only kept for a
   * single-line string without escapes, so every rewrite works on text Nova has verified.
   *
   * @param {Lib_CargoManifest_Runner_ScanString_Cursor} cursor - Cursor.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ScanString_Returns}
   *
   * @since 0.60.0
   */
  private static scanString(cursor: Lib_CargoManifest_Runner_ScanString_Cursor): Lib_CargoManifest_Runner_ScanString_Returns {
    const start: Lib_CargoManifest_Runner_ScanString_Start = cursor['index'];
    const quote: Lib_CargoManifest_Runner_ScanString_Quote = cursor['content'][start] ?? '"';
    const delimiter: Lib_CargoManifest_Runner_ScanString_Delimiter = quote.repeat(3);

    if (cursor['content'].startsWith(delimiter, start) === true) {
      let closed: Lib_CargoManifest_Runner_ScanString_Closed = false;

      Reflect.set(cursor, 'index', start + 3);

      while (closed === false) {
        if (cursor['index'] >= cursor['content'].length) {
          throw Runner.parseError(cursor, 'a multi-line string is not closed');
        }

        if (quote === '"' && cursor['content'][cursor['index']] === '\\') {
          Reflect.set(cursor, 'index', cursor['index'] + 2);

          continue;
        }

        if (cursor['content'].startsWith(delimiter, cursor['index']) === true) {
          let extraQuotes: Lib_CargoManifest_Runner_ScanString_ExtraQuotes = 0;

          Reflect.set(cursor, 'index', cursor['index'] + 3);

          // Up to two more quotes right before the closing delimiter still belong to the string.
          while (extraQuotes < 2 && cursor['content'][cursor['index']] === quote) {
            Reflect.set(cursor, 'index', cursor['index'] + 1);

            extraQuotes += 1;
          }

          closed = true;

          continue;
        }

        Reflect.set(cursor, 'index', cursor['index'] + 1);
      }

      return {
        value: undefined,
        start,
        end: cursor['index'],
      };
    }

    let hasEscape: Lib_CargoManifest_Runner_ScanString_HasEscape = false;

    Reflect.set(cursor, 'index', start + 1);

    while (cursor['content'][cursor['index']] !== quote) {
      const character: Lib_CargoManifest_Runner_ScanString_Character = cursor['content'][cursor['index']] ?? '';

      if (
        character === ''
        || character === '\n'
        || character === '\r'
      ) {
        throw Runner.parseError(cursor, 'a string is not closed on its line');
      }

      if (quote === '"' && character === '\\') {
        hasEscape = true;

        Reflect.set(cursor, 'index', cursor['index'] + 2);

        continue;
      }

      Reflect.set(cursor, 'index', cursor['index'] + 1);
    }

    Reflect.set(cursor, 'index', cursor['index'] + 1);

    const body: Lib_CargoManifest_Runner_ScanString_Body = cursor['content'].slice(start + 1, cursor['index'] - 1);

    return {
      value: (hasEscape === true) ? undefined : body,
      start,
      end: cursor['index'],
    };
  }

  /**
   * Lib - Cargo Manifest - Scan Scalar.
   *
   * Reads a number, boolean, or date up to the next comma, bracket,
   * comment, or line break, keeping its raw text as the value.
   *
   * @param {Lib_CargoManifest_Runner_ScanScalar_Cursor} cursor - Cursor.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ScanScalar_Returns}
   *
   * @since 0.60.0
   */
  private static scanScalar(cursor: Lib_CargoManifest_Runner_ScanScalar_Cursor): Lib_CargoManifest_Runner_ScanScalar_Returns {
    const start: Lib_CargoManifest_Runner_ScanScalar_Start = cursor['index'];
    const terminators: Lib_CargoManifest_Runner_ScanScalar_Terminators = [
      ',',
      ']',
      '}',
      '#',
      '\r',
      '\n',
    ];

    while (cursor['index'] < cursor['content'].length && terminators.includes(cursor['content'][cursor['index']] ?? '') === false) {
      Reflect.set(cursor, 'index', cursor['index'] + 1);
    }

    const raw: Lib_CargoManifest_Runner_ScanScalar_Raw = cursor['content'].slice(start, cursor['index']).trimEnd();

    if (raw === '') {
      throw Runner.parseError(cursor, 'a value is missing');
    }

    return {
      value: raw,
      start,
      end: start + raw.length,
    };
  }

  /**
   * Lib - Cargo Manifest - Skip Trivia.
   *
   * Moves the cursor past spaces, tabs, and comments,
   * and past line breaks too when they are allowed.
   *
   * @param {Lib_CargoManifest_Runner_SkipTrivia_Cursor}        cursor        - Cursor.
   * @param {Lib_CargoManifest_Runner_SkipTrivia_AllowNewlines} allowNewlines - Allow newlines.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_SkipTrivia_Returns}
   *
   * @since 0.60.0
   */
  private static skipTrivia(cursor: Lib_CargoManifest_Runner_SkipTrivia_Cursor, allowNewlines: Lib_CargoManifest_Runner_SkipTrivia_AllowNewlines): Lib_CargoManifest_Runner_SkipTrivia_Returns {
    let isTrivia: Lib_CargoManifest_Runner_SkipTrivia_IsTrivia = true;

    while (isTrivia === true && cursor['index'] < cursor['content'].length) {
      const character: Lib_CargoManifest_Runner_SkipTrivia_Character = cursor['content'][cursor['index']] ?? '';
      const isNewline: Lib_CargoManifest_Runner_SkipTrivia_IsNewline = (
        character === '\n'
        || (
          character === '\r'
          && cursor['content'][cursor['index'] + 1] === '\n'
        )
      );

      if (character === ' ' || character === '\t') {
        Reflect.set(cursor, 'index', cursor['index'] + 1);
      } else if (allowNewlines === true && isNewline === true) {
        Reflect.set(cursor, 'index', cursor['index'] + 1);
      } else if (character === '#') {
        while (
          cursor['index'] < cursor['content'].length
          && cursor['content'][cursor['index']] !== '\n'
          && cursor['content'][cursor['index']] !== '\r'
        ) {
          Reflect.set(cursor, 'index', cursor['index'] + 1);
        }
      } else {
        isTrivia = false;
      }
    }

    return;
  }

  /**
   * Lib - Cargo Manifest - Expect Line End.
   *
   * Confirms that only spaces and a comment follow a value before the
   * line ends, which is what TOML requires after every key and header.
   *
   * @param {Lib_CargoManifest_Runner_ExpectLineEnd_Cursor} cursor - Cursor.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ExpectLineEnd_Returns}
   *
   * @since 0.60.0
   */
  private static expectLineEnd(cursor: Lib_CargoManifest_Runner_ExpectLineEnd_Cursor): Lib_CargoManifest_Runner_ExpectLineEnd_Returns {
    Runner.skipTrivia(cursor, false);

    const character: Lib_CargoManifest_Runner_ExpectLineEnd_Character = cursor['content'][cursor['index']] ?? '';
    const isLineEnd: Lib_CargoManifest_Runner_ExpectLineEnd_IsLineEnd = (
      character === ''
      || character === '\n'
      || (
        character === '\r'
        && cursor['content'][cursor['index'] + 1] === '\n'
      )
    );

    if (isLineEnd !== true) {
      throw Runner.parseError(cursor, 'unexpected text follows a value on the same line');
    }

    return;
  }

  /**
   * Lib - Cargo Manifest - Parse Error.
   *
   * Builds the error Nova throws when a TOML file holds something it cannot
   * read safely, naming the file and the line so the cause is easy to find.
   *
   * @param {Lib_CargoManifest_Runner_ParseError_Cursor} cursor - Cursor.
   * @param {Lib_CargoManifest_Runner_ParseError_Reason} reason - Reason.
   *
   * @private
   *
   * @returns {Lib_CargoManifest_Runner_ParseError_Returns}
   *
   * @since 0.60.0
   */
  private static parseError(cursor: Lib_CargoManifest_Runner_ParseError_Cursor, reason: Lib_CargoManifest_Runner_ParseError_Reason): Lib_CargoManifest_Runner_ParseError_Returns {
    const lineNumber: Lib_CargoManifest_Runner_ParseError_LineNumber = cursor['content'].slice(0, cursor['index']).split('\n').length;

    return new Error(`Nova could not safely read "${cursor['displayPath']}" at line ${lineNumber}: ${reason}. Nothing was changed.`);
  }
}
