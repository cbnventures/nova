import {
  existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync,
} from 'node:fs';
import { homedir, platform, tmpdir } from 'node:os';
import {
  basename, dirname, isAbsolute, join, relative, resolve,
} from 'node:path';

import { libItemEnvironmentControlKeys, libItemEnvironmentProfiles } from '../lib/item.js';
import {
  LIB_REGEX_LINEBREAK_CRLF_OR_LF, LIB_REGEX_PATTERN_CONFIG_SUBDIR_NAME, LIB_REGEX_PATTERN_ENV_LINE, LIB_REGEX_PATTERN_WINDOWS_RESERVED_NAME,
} from '../lib/regex.js';
import { Logger } from './index.js';

import type {
  Toolkit_Bootstrap_Runner_DeleteConfigSubdir_AppName,
  Toolkit_Bootstrap_Runner_DeleteConfigSubdir_ErrorCode,
  Toolkit_Bootstrap_Runner_DeleteConfigSubdir_Returns,
  Toolkit_Bootstrap_Runner_DeleteConfigSubdir_SubdirName,
  Toolkit_Bootstrap_Runner_DeleteConfigSubdir_SubdirPath,
  Toolkit_Bootstrap_Runner_DescribeEnvMismatches_ConfigPath,
  Toolkit_Bootstrap_Runner_DescribeEnvMismatches_EnvConfig,
  Toolkit_Bootstrap_Runner_DescribeEnvMismatches_FileList,
  Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Mismatches,
  Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Returns,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_ConfigDirectory,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_Directory,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_EnvConfig,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_Mismatches,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_ResolvedEnvConfig,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_Returns,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_SearchDirectories,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_WrongFileNames,
  Toolkit_Bootstrap_Runner_FindEnvMismatches_WrongFilePath,
  Toolkit_Bootstrap_Runner_GetCacheDir_AppName,
  Toolkit_Bootstrap_Runner_GetCacheDir_BasePath,
  Toolkit_Bootstrap_Runner_GetCacheDir_CachePath,
  Toolkit_Bootstrap_Runner_GetCacheDir_DarwinBasePath,
  Toolkit_Bootstrap_Runner_GetCacheDir_DarwinCachePath,
  Toolkit_Bootstrap_Runner_GetCacheDir_HomeDirPath,
  Toolkit_Bootstrap_Runner_GetCacheDir_Returns,
  Toolkit_Bootstrap_Runner_GetCacheDir_WindowsBasePath,
  Toolkit_Bootstrap_Runner_GetCacheDir_WindowsCachePath,
  Toolkit_Bootstrap_Runner_GetConfigDir_AppName,
  Toolkit_Bootstrap_Runner_GetConfigDir_BasePath,
  Toolkit_Bootstrap_Runner_GetConfigDir_Returns,
  Toolkit_Bootstrap_Runner_GetConfigDirPath_AppName,
  Toolkit_Bootstrap_Runner_GetConfigDirPath_DefaultPath,
  Toolkit_Bootstrap_Runner_GetConfigDirPath_HomeDirPath,
  Toolkit_Bootstrap_Runner_GetConfigDirPath_Returns,
  Toolkit_Bootstrap_Runner_GetConfigDirPath_WindowsDefaultPath,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_AppName,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_ConfigDir,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_ErrorCode,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_ExistingStats,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_RelativePath,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_ResolvedConfigDir,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_Returns,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_SubdirName,
  Toolkit_Bootstrap_Runner_GetConfigSubdir_SubdirPath,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_AppName,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ConfigDir,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ErrorCode,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ExistingStats,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_RelativePath,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ResolvedConfigDir,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_Returns,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_SubdirName,
  Toolkit_Bootstrap_Runner_GetConfigSubdirPath_SubdirPath,
  Toolkit_Bootstrap_Runner_GetDataDir_AppName,
  Toolkit_Bootstrap_Runner_GetDataDir_BasePath,
  Toolkit_Bootstrap_Runner_GetDataDir_DarwinBasePath,
  Toolkit_Bootstrap_Runner_GetDataDir_DarwinDataPath,
  Toolkit_Bootstrap_Runner_GetDataDir_DataPath,
  Toolkit_Bootstrap_Runner_GetDataDir_HomeDirPath,
  Toolkit_Bootstrap_Runner_GetDataDir_Returns,
  Toolkit_Bootstrap_Runner_GetDataDir_WindowsBasePath,
  Toolkit_Bootstrap_Runner_GetDataDir_WindowsDataPath,
  Toolkit_Bootstrap_Runner_GetEnvProfile_ExplicitProfile,
  Toolkit_Bootstrap_Runner_GetEnvProfile_NodeEnvProfile,
  Toolkit_Bootstrap_Runner_GetEnvProfile_NovaEnvProfile,
  Toolkit_Bootstrap_Runner_GetEnvProfile_NovaEnvProfileValue,
  Toolkit_Bootstrap_Runner_GetEnvProfile_Profile,
  Toolkit_Bootstrap_Runner_GetEnvProfile_Returns,
  Toolkit_Bootstrap_Runner_GetProjectRoot_Content,
  Toolkit_Bootstrap_Runner_GetProjectRoot_Dir,
  Toolkit_Bootstrap_Runner_GetProjectRoot_FilePath,
  Toolkit_Bootstrap_Runner_GetProjectRoot_FirstPackageDir,
  Toolkit_Bootstrap_Runner_GetProjectRoot_Parent,
  Toolkit_Bootstrap_Runner_GetProjectRoot_Parsed,
  Toolkit_Bootstrap_Runner_GetProjectRoot_Returns,
  Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Directory,
  Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_EnvConfig,
  Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Returns,
  Toolkit_Bootstrap_Runner_IsEnvValueTail_Returns,
  Toolkit_Bootstrap_Runner_IsEnvValueTail_Tail,
  Toolkit_Bootstrap_Runner_IsEnvValueTail_TrimmedTail,
  Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_Returns,
  Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_SubdirName,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_AppName,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_ConfigDir,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_Entries,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_Filename,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_MatchingEntries,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_Returns,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_SubdirPath,
  Toolkit_Bootstrap_Runner_ListConfigSubdirs_Subdirs,
  Toolkit_Bootstrap_Runner_LoadEnv_Content,
  Toolkit_Bootstrap_Runner_LoadEnv_ControlKeys,
  Toolkit_Bootstrap_Runner_LoadEnv_Directory,
  Toolkit_Bootstrap_Runner_LoadEnv_EnvConfig,
  Toolkit_Bootstrap_Runner_LoadEnv_EnvProfile,
  Toolkit_Bootstrap_Runner_LoadEnv_FileName,
  Toolkit_Bootstrap_Runner_LoadEnv_FilePath,
  Toolkit_Bootstrap_Runner_LoadEnv_InheritedValue,
  Toolkit_Bootstrap_Runner_LoadEnv_Key,
  Toolkit_Bootstrap_Runner_LoadEnv_Lines,
  Toolkit_Bootstrap_Runner_LoadEnv_Match,
  Toolkit_Bootstrap_Runner_LoadEnv_Mismatches,
  Toolkit_Bootstrap_Runner_LoadEnv_MismatchMessage,
  Toolkit_Bootstrap_Runner_LoadEnv_OverriddenKeys,
  Toolkit_Bootstrap_Runner_LoadEnv_Profile,
  Toolkit_Bootstrap_Runner_LoadEnv_ProfilesEnabled,
  Toolkit_Bootstrap_Runner_LoadEnv_ProtectedKeys,
  Toolkit_Bootstrap_Runner_LoadEnv_ResolvedEnvConfig,
  Toolkit_Bootstrap_Runner_LoadEnv_Returns,
  Toolkit_Bootstrap_Runner_LoadEnv_TrimmedLine,
  Toolkit_Bootstrap_Runner_LoadEnv_Value,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_AppName,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_CandidatePath,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_CandidateRelativePath,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_ConfigDir,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestErrorCode,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestExists,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestPath,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Entries,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_EntriesToMove,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Missing,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealConfigDir,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealRelativePath,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealSourcePath,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_ResolvedConfigDir,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Returns,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Skipped,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourceErrorCode,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourcePath,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourceStats,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_TargetPath,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_TargetSubdir,
  Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_UniqueEntries,
  Toolkit_Bootstrap_Runner_ParseEnvValue_ClosingIndex,
  Toolkit_Bootstrap_Runner_ParseEnvValue_Escaped,
  Toolkit_Bootstrap_Runner_ParseEnvValue_Position,
  Toolkit_Bootstrap_Runner_ParseEnvValue_RawValue,
  Toolkit_Bootstrap_Runner_ParseEnvValue_Result,
  Toolkit_Bootstrap_Runner_ParseEnvValue_Returns,
  Toolkit_Bootstrap_Runner_ParseEnvValue_TrimmedValue,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_AppName,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewErrorCode,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewExists,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewName,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewPath,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldErrorCode,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldName,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldPath,
  Toolkit_Bootstrap_Runner_RenameConfigSubdir_Returns,
  Toolkit_Bootstrap_Runner_ResolveDir_AppName,
  Toolkit_Bootstrap_Runner_ResolveDir_Keyword,
  Toolkit_Bootstrap_Runner_ResolveDir_Returns,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_ConfigPath,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_Dir,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_Directory,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_Parent,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawConfig,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawEnvironment,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawEnvironmentValue,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawProfiles,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawProfilesValue,
  Toolkit_Bootstrap_Runner_ResolveEnvConfig_Returns,
  Toolkit_Bootstrap_Runner_ResolveFileDir_AppName,
  Toolkit_Bootstrap_Runner_ResolveFileDir_ConfigSubdirs,
  Toolkit_Bootstrap_Runner_ResolveFileDir_Directory,
  Toolkit_Bootstrap_Runner_ResolveFileDir_Filename,
  Toolkit_Bootstrap_Runner_ResolveFileDir_FilePath,
  Toolkit_Bootstrap_Runner_ResolveFileDir_Returns,
  Toolkit_Bootstrap_Runner_ResolveFileDir_SearchOrder,
  Toolkit_Bootstrap_Runner_ResolveFileDir_TypedLocation,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_AppName,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_ConfigSubdirs,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_Directory,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_Filename,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_FilePath,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_Results,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_Returns,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_SearchOrder,
  Toolkit_Bootstrap_Runner_ResolveFileDirs_TypedLocation,
} from '../types/toolkit/bootstrap.d.ts';

/**
 * Toolkit - Bootstrap.
 *
 * Platform-aware utility for resolving application directories,
 * locating configuration files across a search path, and loading
 * environment variables from .env files.
 *
 * @since 0.14.0
 */
class Runner {
  /**
   * Toolkit - Bootstrap - Get Config Dir.
   *
   * Returns the platform-specific configuration directory for the
   * given application name, using XDG_CONFIG_HOME on macOS and Linux and
   * APPDATA on Windows. Creates the directory if it does not exist.
   *
   * @param {Toolkit_Bootstrap_Runner_GetConfigDir_AppName} appName - App name.
   *
   * @returns {Toolkit_Bootstrap_Runner_GetConfigDir_Returns}
   *
   * @since 0.14.0
   */
  public static getConfigDir(appName: Toolkit_Bootstrap_Runner_GetConfigDir_AppName): Toolkit_Bootstrap_Runner_GetConfigDir_Returns {
    const basePath: Toolkit_Bootstrap_Runner_GetConfigDir_BasePath = Runner.#getConfigDirPath(appName);

    if (existsSync(basePath) === false) {
      // Config folders can hold secrets such as .env files, so only the owner can read them.
      mkdirSync(basePath, {
        recursive: true,
        mode: Number.parseInt('700', 8),
      });
    }

    return basePath;
  }

  /**
   * Toolkit - Bootstrap - Is Valid Config Subdir Name.
   *
   * Validates that a configuration subdirectory name is a safe slug: 1 to 64
   * lowercase ASCII letters, digits, hyphens, or underscores starting with a
   * letter or digit, excluding Windows reserved device names.
   *
   * @param {Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_SubdirName} subdirName - Subdir name.
   *
   * @returns {Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_Returns}
   *
   * @since 0.63.0
   */
  public static isValidConfigSubdirName(subdirName: Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_SubdirName): Toolkit_Bootstrap_Runner_IsValidConfigSubdirName_Returns {
    if (LIB_REGEX_PATTERN_CONFIG_SUBDIR_NAME.test(subdirName) === false) {
      return false;
    }

    return LIB_REGEX_PATTERN_WINDOWS_RESERVED_NAME.test(subdirName) === false;
  }

  /**
   * Toolkit - Bootstrap - Get Config Subdir.
   *
   * Resolves and creates a named subdirectory inside the application's
   * configuration directory. Throws an error if the name is invalid, escapes
   * the config root, or already exists as a symlink or non-directory.
   *
   * @param {Toolkit_Bootstrap_Runner_GetConfigSubdir_AppName}    appName    - App name.
   * @param {Toolkit_Bootstrap_Runner_GetConfigSubdir_SubdirName} subdirName - Subdir name.
   *
   * @returns {Toolkit_Bootstrap_Runner_GetConfigSubdir_Returns}
   *
   * @since 0.63.0
   */
  public static getConfigSubdir(appName: Toolkit_Bootstrap_Runner_GetConfigSubdir_AppName, subdirName: Toolkit_Bootstrap_Runner_GetConfigSubdir_SubdirName): Toolkit_Bootstrap_Runner_GetConfigSubdir_Returns {
    if (Runner.isValidConfigSubdirName(subdirName) === false) {
      throw new Error(`Invalid configuration subdirectory name "${subdirName}". Expected 1-64 lowercase ASCII letters, digits, hyphens, or underscores starting with a letter or digit.`);
    }

    const configDir: Toolkit_Bootstrap_Runner_GetConfigSubdir_ConfigDir = Runner.getConfigDir(appName);
    const resolvedConfigDir: Toolkit_Bootstrap_Runner_GetConfigSubdir_ResolvedConfigDir = resolve(configDir);
    const subdirPath: Toolkit_Bootstrap_Runner_GetConfigSubdir_SubdirPath = resolve(resolvedConfigDir, subdirName);
    const relativePath: Toolkit_Bootstrap_Runner_GetConfigSubdir_RelativePath = relative(resolvedConfigDir, subdirPath);

    if (
      relativePath === ''
      || relativePath.startsWith('..') === true
      || isAbsolute(relativePath) === true
      || dirname(subdirPath) !== resolvedConfigDir
    ) {
      throw new Error(`Configuration subdirectory "${subdirName}" escapes "${resolvedConfigDir}".`);
    }

    let existingStats: Toolkit_Bootstrap_Runner_GetConfigSubdir_ExistingStats = undefined;

    try {
      existingStats = lstatSync(subdirPath);
    } catch (error) {
      const errorCode: Toolkit_Bootstrap_Runner_GetConfigSubdir_ErrorCode = (
        error instanceof Error
        && 'code' in error
        && typeof error.code === 'string'
      ) ? error.code : undefined;

      if (errorCode !== 'ENOENT') {
        throw error;
      }
    }

    if (existingStats === undefined) {
      mkdirSync(subdirPath, {
        recursive: true,
        mode: Number.parseInt('700', 8),
      });
    } else if (existingStats.isSymbolicLink() === true || existingStats.isDirectory() === false) {
      throw new Error(`Configuration subdirectory "${subdirName}" exists as a symlink or non-directory.`);
    }

    return subdirPath;
  }

  /**
   * Toolkit - Bootstrap - Get Config Subdir Path.
   *
   * Resolves a named subdirectory path inside the app's config directory.
   * Never creates directories on disk, and throws when the name is invalid,
   * escapes the config root, or exists as a symlink or non-directory.
   *
   * @param {Toolkit_Bootstrap_Runner_GetConfigSubdirPath_AppName}    appName    - App name.
   * @param {Toolkit_Bootstrap_Runner_GetConfigSubdirPath_SubdirName} subdirName - Subdir name.
   *
   * @returns {Toolkit_Bootstrap_Runner_GetConfigSubdirPath_Returns}
   *
   * @since 0.64.0
   */
  public static getConfigSubdirPath(appName: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_AppName, subdirName: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_SubdirName): Toolkit_Bootstrap_Runner_GetConfigSubdirPath_Returns {
    if (Runner.isValidConfigSubdirName(subdirName) === false) {
      throw new Error(`Invalid configuration subdirectory name "${subdirName}". Expected 1-64 lowercase ASCII letters, digits, hyphens, or underscores starting with a letter or digit.`);
    }

    const configDir: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ConfigDir = Runner.#getConfigDirPath(appName);
    const resolvedConfigDir: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ResolvedConfigDir = resolve(configDir);
    const subdirPath: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_SubdirPath = resolve(resolvedConfigDir, subdirName);
    const relativePath: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_RelativePath = relative(resolvedConfigDir, subdirPath);

    if (
      relativePath === ''
      || relativePath.startsWith('..') === true
      || isAbsolute(relativePath) === true
      || dirname(subdirPath) !== resolvedConfigDir
    ) {
      throw new Error(`Configuration subdirectory "${subdirName}" escapes "${resolvedConfigDir}".`);
    }

    let existingStats: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ExistingStats = undefined;

    try {
      existingStats = lstatSync(subdirPath);
    } catch (error) {
      const errorCode: Toolkit_Bootstrap_Runner_GetConfigSubdirPath_ErrorCode = (
        error instanceof Error
        && 'code' in error
        && typeof error.code === 'string'
      ) ? error.code : undefined;

      if (errorCode !== 'ENOENT') {
        throw error;
      }
    }

    if (
      existingStats !== undefined
      && (
        existingStats.isSymbolicLink() === true
        || existingStats.isDirectory() === false
      )
    ) {
      throw new Error(`Configuration subdirectory "${subdirName}" exists as a symlink or non-directory.`);
    }

    return subdirPath;
  }

  /**
   * Toolkit - Bootstrap - Migrate Root Config To Subdir.
   *
   * Moves legacy root-level configuration files into a named subdirectory.
   * Preserves existing destination entries without clobbering them, and avoids
   * creating an empty subdirectory when no legacy entries exist on disk.
   *
   * @param {Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_AppName}      appName      - App name.
   * @param {Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_TargetSubdir} targetSubdir - Target subdir.
   * @param {Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Entries}      entries      - Entries.
   *
   * @returns {Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Returns}
   *
   * @since 0.64.0
   */
  public static migrateRootConfigToSubdir(appName: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_AppName, targetSubdir: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_TargetSubdir, entries: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Entries): Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Returns {
    const targetPath: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_TargetPath = Runner.getConfigSubdirPath(appName, targetSubdir);
    const configDir: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_ConfigDir = Runner.#getConfigDirPath(appName);
    const resolvedConfigDir: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_ResolvedConfigDir = resolve(configDir);
    const uniqueEntries: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_UniqueEntries = [];

    for (const entry of entries) {
      if (uniqueEntries.includes(entry) === false) {
        uniqueEntries.push(entry);
      }
    }

    for (const entry of uniqueEntries) {
      if (
        entry === ''
        || entry === '.'
        || entry === '..'
        || entry.includes('/') === true
        || entry.includes('\\') === true
        || entry.includes('\0') === true
        || basename(entry) !== entry
      ) {
        throw new Error(`Invalid configuration entry name "${entry}". Expected a single basename without path separators.`);
      }

      if (entry.toLowerCase() === targetSubdir.toLowerCase()) {
        throw new Error(`Cannot migrate configuration entry "${entry}" into target subdirectory "${targetSubdir}".`);
      }

      const candidatePath: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_CandidatePath = resolve(resolvedConfigDir, entry);
      const candidateRelativePath: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_CandidateRelativePath = relative(resolvedConfigDir, candidatePath);

      if (
        candidateRelativePath === ''
        || candidateRelativePath.startsWith('..') === true
        || isAbsolute(candidateRelativePath) === true
        || dirname(candidatePath) !== resolvedConfigDir
      ) {
        throw new Error(`Configuration entry "${entry}" escapes "${resolvedConfigDir}".`);
      }
    }

    if (existsSync(resolvedConfigDir) === false) {
      return {
        targetPath,
        moved: [],
        skipped: [],
        missing: uniqueEntries,
      };
    }

    const realConfigDir: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealConfigDir = realpathSync(resolvedConfigDir);
    const entriesToMove: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_EntriesToMove = [];
    const skipped: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Skipped = [];
    const missing: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_Missing = [];

    for (const entry of uniqueEntries) {
      const sourcePath: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourcePath = resolve(resolvedConfigDir, entry);
      let sourceStats: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourceStats = undefined;

      try {
        sourceStats = lstatSync(sourcePath);
      } catch (error) {
        const sourceErrorCode: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_SourceErrorCode = (
          error instanceof Error
          && 'code' in error
          && typeof error.code === 'string'
        ) ? error.code : undefined;

        if (sourceErrorCode !== 'ENOENT') {
          throw error;
        }
      }

      if (sourceStats === undefined) {
        missing.push(entry);

        continue;
      }

      if (sourceStats.isSymbolicLink() === true) {
        let realSourcePath: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealSourcePath = '';

        try {
          realSourcePath = realpathSync(sourcePath);
        } catch {
          throw new Error(`Configuration entry "${entry}" is a broken or escaping symlink.`);
        }

        const realRelativePath: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_RealRelativePath = relative(realConfigDir, realSourcePath);

        if (
          realRelativePath === ''
          || realRelativePath.startsWith('..') === true
          || isAbsolute(realRelativePath) === true
        ) {
          throw new Error(`Configuration entry "${entry}" is a symlink that escapes "${resolvedConfigDir}".`);
        }
      }

      const destPath: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestPath = resolve(targetPath, entry);
      let destExists: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestExists = false;

      try {
        lstatSync(destPath);
        destExists = true;
      } catch (error) {
        const destErrorCode: Toolkit_Bootstrap_Runner_MigrateRootConfigToSubdir_DestErrorCode = (
          error instanceof Error
          && 'code' in error
          && typeof error.code === 'string'
        ) ? error.code : undefined;

        if (destErrorCode !== 'ENOENT') {
          throw error;
        }
      }

      if (destExists === true) {
        skipped.push(entry);
      } else {
        entriesToMove.push(entry);
      }
    }

    if (entriesToMove.length > 0) {
      if (existsSync(targetPath) === false) {
        mkdirSync(targetPath, {
          recursive: true,
          mode: Number.parseInt('700', 8),
        });
      }

      for (const entry of entriesToMove) {
        renameSync(resolve(resolvedConfigDir, entry), resolve(targetPath, entry));
      }
    }

    return {
      targetPath,
      moved: entriesToMove,
      skipped,
      missing,
    };
  }

  /**
   * Toolkit - Bootstrap - Rename Config Subdir.
   *
   * Validates both names and renames an existing configuration subdirectory.
   * Rejects missing sources, existing destinations, and symlinks so the rename
   * stays atomic inside the application's config root.
   *
   * @param {Toolkit_Bootstrap_Runner_RenameConfigSubdir_AppName} appName - App name.
   * @param {Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldName} oldName - Old name.
   * @param {Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewName} newName - New name.
   *
   * @returns {Toolkit_Bootstrap_Runner_RenameConfigSubdir_Returns}
   *
   * @since 0.64.0
   */
  public static renameConfigSubdir(appName: Toolkit_Bootstrap_Runner_RenameConfigSubdir_AppName, oldName: Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldName, newName: Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewName): Toolkit_Bootstrap_Runner_RenameConfigSubdir_Returns {
    const oldPath: Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldPath = Runner.getConfigSubdirPath(appName, oldName);
    const newPath: Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewPath = Runner.getConfigSubdirPath(appName, newName);

    try {
      lstatSync(oldPath);
    } catch (error) {
      const oldErrorCode: Toolkit_Bootstrap_Runner_RenameConfigSubdir_OldErrorCode = (
        error instanceof Error
        && 'code' in error
        && typeof error.code === 'string'
      ) ? error.code : undefined;

      if (oldErrorCode === 'ENOENT') {
        throw new Error(`Configuration subdirectory "${oldName}" does not exist.`);
      }

      throw error;
    }

    if (oldName === newName) {
      throw new Error(`Configuration subdirectory "${oldName}" cannot be renamed to the same name.`);
    }

    let newExists: Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewExists = false;

    try {
      lstatSync(newPath);
      newExists = true;
    } catch (error) {
      const newErrorCode: Toolkit_Bootstrap_Runner_RenameConfigSubdir_NewErrorCode = (
        error instanceof Error
        && 'code' in error
        && typeof error.code === 'string'
      ) ? error.code : undefined;

      if (newErrorCode !== 'ENOENT') {
        throw error;
      }
    }

    if (newExists === true) {
      throw new Error(`Configuration subdirectory "${newName}" already exists.`);
    }

    renameSync(oldPath, newPath);

    return newPath;
  }

  /**
   * Toolkit - Bootstrap - Delete Config Subdir.
   *
   * Validates the subdirectory name, confirms the target is an existing real
   * directory inside the application's config root, and removes it recursively
   * without following symlinks outside the config directory.
   *
   * @param {Toolkit_Bootstrap_Runner_DeleteConfigSubdir_AppName}    appName    - App name.
   * @param {Toolkit_Bootstrap_Runner_DeleteConfigSubdir_SubdirName} subdirName - Subdir name.
   *
   * @returns {Toolkit_Bootstrap_Runner_DeleteConfigSubdir_Returns}
   *
   * @since 0.64.0
   */
  public static deleteConfigSubdir(appName: Toolkit_Bootstrap_Runner_DeleteConfigSubdir_AppName, subdirName: Toolkit_Bootstrap_Runner_DeleteConfigSubdir_SubdirName): Toolkit_Bootstrap_Runner_DeleteConfigSubdir_Returns {
    const subdirPath: Toolkit_Bootstrap_Runner_DeleteConfigSubdir_SubdirPath = Runner.getConfigSubdirPath(appName, subdirName);

    try {
      lstatSync(subdirPath);
    } catch (error) {
      const errorCode: Toolkit_Bootstrap_Runner_DeleteConfigSubdir_ErrorCode = (
        error instanceof Error
        && 'code' in error
        && typeof error.code === 'string'
      ) ? error.code : undefined;

      if (errorCode === 'ENOENT') {
        throw new Error(`Configuration subdirectory "${subdirName}" does not exist.`);
      }

      throw error;
    }

    rmSync(subdirPath, {
      recursive: true,
      force: false,
    });

    return;
  }

  /**
   * Toolkit - Bootstrap - List Config Subdirs.
   *
   * Returns full absolute directory paths for valid direct subdirectories inside
   * the app's config directory in deterministic ASCII order without creating it.
   * Optionally filters to subdirectories that contain the given filename.
   *
   * @param {Toolkit_Bootstrap_Runner_ListConfigSubdirs_AppName}  appName    - App name.
   * @param {Toolkit_Bootstrap_Runner_ListConfigSubdirs_Filename} [filename] - Filename.
   *
   * @returns {Toolkit_Bootstrap_Runner_ListConfigSubdirs_Returns}
   *
   * @since 0.63.0
   */
  public static listConfigSubdirs(appName: Toolkit_Bootstrap_Runner_ListConfigSubdirs_AppName, filename?: Toolkit_Bootstrap_Runner_ListConfigSubdirs_Filename): Toolkit_Bootstrap_Runner_ListConfigSubdirs_Returns {
    const configDir: Toolkit_Bootstrap_Runner_ListConfigSubdirs_ConfigDir = Runner.#getConfigDirPath(appName);

    if (existsSync(configDir) === false) {
      return [];
    }

    let entries: Toolkit_Bootstrap_Runner_ListConfigSubdirs_Entries = [];

    try {
      entries = readdirSync(configDir, { withFileTypes: true });
    } catch {
      return [];
    }
    const matchingEntries: Toolkit_Bootstrap_Runner_ListConfigSubdirs_MatchingEntries = entries
      .filter((entry) => entry.isDirectory() === true && Runner.isValidConfigSubdirName(entry.name) === true)
      .sort((a, b) => {
        if (a.name < b.name) {
          return -1;
        }

        if (a.name > b.name) {
          return 1;
        }

        return 0;
      });
    const subdirs: Toolkit_Bootstrap_Runner_ListConfigSubdirs_Subdirs = [];

    for (const entry of matchingEntries) {
      const subdirPath: Toolkit_Bootstrap_Runner_ListConfigSubdirs_SubdirPath = resolve(configDir, entry.name);

      if (filename === undefined || existsSync(join(subdirPath, filename)) === true) {
        subdirs.push(subdirPath);
      }
    }

    return subdirs;
  }

  /**
   * Toolkit - Bootstrap - Get Data Dir.
   *
   * Returns the platform-specific data directory for the given
   * application name, using ~/Library/Application Support on macOS, XDG_DATA_HOME on
   * Linux, and APPDATA on Windows. Creates the directory if it does not exist.
   *
   * @param {Toolkit_Bootstrap_Runner_GetDataDir_AppName} appName - App name.
   *
   * @returns {Toolkit_Bootstrap_Runner_GetDataDir_Returns}
   *
   * @since 0.14.0
   */
  public static getDataDir(appName: Toolkit_Bootstrap_Runner_GetDataDir_AppName): Toolkit_Bootstrap_Runner_GetDataDir_Returns {
    const homeDirPath: Toolkit_Bootstrap_Runner_GetDataDir_HomeDirPath = homedir();

    if (platform() === 'win32') {
      const windowsDataPath: Toolkit_Bootstrap_Runner_GetDataDir_WindowsDataPath = process.env['APPDATA'] ?? join(homeDirPath, 'AppData', 'Roaming');
      const windowsBasePath: Toolkit_Bootstrap_Runner_GetDataDir_WindowsBasePath = join(windowsDataPath, appName);

      if (existsSync(windowsBasePath) === false) {
        mkdirSync(windowsBasePath, { recursive: true });
      }

      return windowsBasePath;
    }

    if (platform() === 'darwin') {
      const darwinDataPath: Toolkit_Bootstrap_Runner_GetDataDir_DarwinDataPath = join(homeDirPath, 'Library', 'Application Support');
      const darwinBasePath: Toolkit_Bootstrap_Runner_GetDataDir_DarwinBasePath = join(darwinDataPath, appName);

      if (existsSync(darwinBasePath) === false) {
        mkdirSync(darwinBasePath, { recursive: true });
      }

      return darwinBasePath;
    }

    const dataPath: Toolkit_Bootstrap_Runner_GetDataDir_DataPath = process.env['XDG_DATA_HOME'] ?? join(homeDirPath, '.local', 'share');
    const basePath: Toolkit_Bootstrap_Runner_GetDataDir_BasePath = join(dataPath, appName);

    if (existsSync(basePath) === false) {
      mkdirSync(basePath, { recursive: true });
    }

    return basePath;
  }

  /**
   * Toolkit - Bootstrap - Get Cache Dir.
   *
   * Returns the platform-specific cache directory for the given
   * application name, using ~/Library/Caches on macOS, XDG_CACHE_HOME on Linux, and
   * LOCALAPPDATA\Temp on Windows. Creates the directory if it does not exist.
   *
   * @param {Toolkit_Bootstrap_Runner_GetCacheDir_AppName} appName - App name.
   *
   * @returns {Toolkit_Bootstrap_Runner_GetCacheDir_Returns}
   *
   * @since 0.14.0
   */
  public static getCacheDir(appName: Toolkit_Bootstrap_Runner_GetCacheDir_AppName): Toolkit_Bootstrap_Runner_GetCacheDir_Returns {
    const homeDirPath: Toolkit_Bootstrap_Runner_GetCacheDir_HomeDirPath = homedir();

    if (platform() === 'win32') {
      const windowsCachePath: Toolkit_Bootstrap_Runner_GetCacheDir_WindowsCachePath = join(process.env['LOCALAPPDATA'] ?? join(homeDirPath, 'AppData', 'Local'), 'Temp');
      const windowsBasePath: Toolkit_Bootstrap_Runner_GetCacheDir_WindowsBasePath = join(windowsCachePath, appName);

      if (existsSync(windowsBasePath) === false) {
        mkdirSync(windowsBasePath, { recursive: true });
      }

      return windowsBasePath;
    }

    if (platform() === 'darwin') {
      const darwinCachePath: Toolkit_Bootstrap_Runner_GetCacheDir_DarwinCachePath = join(homeDirPath, 'Library', 'Caches');
      const darwinBasePath: Toolkit_Bootstrap_Runner_GetCacheDir_DarwinBasePath = join(darwinCachePath, appName);

      if (existsSync(darwinBasePath) === false) {
        mkdirSync(darwinBasePath, { recursive: true });
      }

      return darwinBasePath;
    }

    const cachePath: Toolkit_Bootstrap_Runner_GetCacheDir_CachePath = process.env['XDG_CACHE_HOME'] ?? join(homeDirPath, '.cache');
    const basePath: Toolkit_Bootstrap_Runner_GetCacheDir_BasePath = join(cachePath, appName);

    if (existsSync(basePath) === false) {
      mkdirSync(basePath, { recursive: true });
    }

    return basePath;
  }

  /**
   * Toolkit - Bootstrap - Get Project Root.
   *
   * Walks up from the current working directory looking for a
   * monorepo root (package.json with workspaces) or the nearest
   * package.json as a fallback.
   *
   * @returns {Toolkit_Bootstrap_Runner_GetProjectRoot_Returns}
   *
   * @since 0.14.0
   */
  public static getProjectRoot(): Toolkit_Bootstrap_Runner_GetProjectRoot_Returns {
    let dir: Toolkit_Bootstrap_Runner_GetProjectRoot_Dir = process.cwd();
    let firstPackageDir: Toolkit_Bootstrap_Runner_GetProjectRoot_FirstPackageDir = undefined;

    while (dir !== dirname(dir)) {
      const filePath: Toolkit_Bootstrap_Runner_GetProjectRoot_FilePath = join(dir, 'package.json');

      if (existsSync(filePath) === true) {
        if (firstPackageDir === undefined) {
          firstPackageDir = dir;
        }

        const content: Toolkit_Bootstrap_Runner_GetProjectRoot_Content = readFileSync(filePath, 'utf-8');
        const parsed: Toolkit_Bootstrap_Runner_GetProjectRoot_Parsed = JSON.parse(content) as Toolkit_Bootstrap_Runner_GetProjectRoot_Parsed;

        if (parsed['workspaces'] !== undefined) {
          return dir;
        }
      }

      const parent: Toolkit_Bootstrap_Runner_GetProjectRoot_Parent = dirname(dir);

      dir = parent;
    }

    return firstPackageDir;
  }

  /**
   * Toolkit - Bootstrap - Get Env Profile.
   *
   * Picks the environment profile whose dotenv file loads when profiles are enabled.
   * An explicit profile wins, then NOVA_ENV_PROFILE, then NODE_ENV when it names a profile,
   * then development, so local runs read ".env.development" unless told otherwise.
   *
   * @param {Toolkit_Bootstrap_Runner_GetEnvProfile_Profile} [profile] - Profile.
   *
   * @returns {Toolkit_Bootstrap_Runner_GetEnvProfile_Returns}
   *
   * @since 0.42.0
   */
  public static getEnvProfile(profile?: Toolkit_Bootstrap_Runner_GetEnvProfile_Profile): Toolkit_Bootstrap_Runner_GetEnvProfile_Returns {
    const explicitProfile: Toolkit_Bootstrap_Runner_GetEnvProfile_ExplicitProfile = libItemEnvironmentProfiles.find((environmentProfile) => environmentProfile === profile);

    if (explicitProfile !== undefined) {
      return explicitProfile;
    }

    if (profile !== undefined) {
      Logger.customize({
        name: 'bootstrap',
        purpose: 'getEnvProfile',
      }).warn(`Unknown environment profile "${profile}". Expected one of: ${libItemEnvironmentProfiles.join(', ')}.`);
    }

    // A workflow names its deployment profile here, since NODE_ENV stays "production" for staging builds.
    const novaEnvProfileValue: Toolkit_Bootstrap_Runner_GetEnvProfile_NovaEnvProfileValue = process.env['NOVA_ENV_PROFILE'];
    const novaEnvProfile: Toolkit_Bootstrap_Runner_GetEnvProfile_NovaEnvProfile = libItemEnvironmentProfiles.find((environmentProfile) => environmentProfile === novaEnvProfileValue);

    if (novaEnvProfile !== undefined) {
      return novaEnvProfile;
    }

    if (novaEnvProfileValue !== undefined && novaEnvProfileValue !== '') {
      Logger.customize({
        name: 'bootstrap',
        purpose: 'getEnvProfile',
      }).warn(`Unknown NOVA_ENV_PROFILE "${novaEnvProfileValue}". Expected one of: ${libItemEnvironmentProfiles.join(', ')}.`);
    }

    const nodeEnvProfile: Toolkit_Bootstrap_Runner_GetEnvProfile_NodeEnvProfile = libItemEnvironmentProfiles.find((environmentProfile) => environmentProfile === process.env['NODE_ENV']);

    return nodeEnvProfile ?? 'development';
  }

  /**
   * Toolkit - Bootstrap - Is Env Profiles Enabled.
   *
   * Walks up from the given directory to the nearest "nova.config.json"
   * and reports whether its environment profiles are enabled. A missing or unreadable
   * config counts as disabled, so plain ".env" files keep loading.
   *
   * @param {Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Directory} directory - Directory.
   *
   * @returns {Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Returns}
   *
   * @since 0.42.0
   */
  public static isEnvProfilesEnabled(directory: Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Directory): Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_Returns {
    const envConfig: Toolkit_Bootstrap_Runner_IsEnvProfilesEnabled_EnvConfig = Runner.resolveEnvConfig(directory);

    return envConfig['profilesEnabled'];
  }

  /**
   * Toolkit - Bootstrap - Resolve Env Config.
   *
   * Walks up from the given directory to the nearest "nova.config.json" and returns
   * its directory and whether its profiles are enabled, so discovery, validation, and loading
   * share one config boundary. A missing or unreadable config disables profiles.
   *
   * @param {Toolkit_Bootstrap_Runner_ResolveEnvConfig_Directory} directory - Directory.
   *
   * @returns {Toolkit_Bootstrap_Runner_ResolveEnvConfig_Returns}
   *
   * @since 0.59.0
   */
  public static resolveEnvConfig(directory: Toolkit_Bootstrap_Runner_ResolveEnvConfig_Directory): Toolkit_Bootstrap_Runner_ResolveEnvConfig_Returns {
    let dir: Toolkit_Bootstrap_Runner_ResolveEnvConfig_Dir = resolve(directory);

    while (dir !== dirname(dir)) {
      const configPath: Toolkit_Bootstrap_Runner_ResolveEnvConfig_ConfigPath = join(dir, 'nova.config.json');

      if (existsSync(configPath) === true) {
        try {
          const rawConfig: Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawConfig = JSON.parse(readFileSync(configPath, 'utf-8')) as Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawConfig;
          const rawEnvironmentValue: Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawEnvironmentValue = rawConfig['environment'];
          const rawEnvironment: Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawEnvironment = (typeof rawEnvironmentValue === 'object' && rawEnvironmentValue !== null) ? rawEnvironmentValue as Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawEnvironment : {};
          const rawProfilesValue: Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawProfilesValue = rawEnvironment['profiles'];
          const rawProfiles: Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawProfiles = (typeof rawProfilesValue === 'object' && rawProfilesValue !== null) ? rawProfilesValue as Toolkit_Bootstrap_Runner_ResolveEnvConfig_RawProfiles : {};

          return {
            configDirectory: dir,
            profilesEnabled: rawProfiles['enabled'] === true,
          };
        } catch {
          return {
            configDirectory: dir,
            profilesEnabled: false,
          };
        }
      }

      const parent: Toolkit_Bootstrap_Runner_ResolveEnvConfig_Parent = dirname(dir);

      dir = parent;
    }

    return {
      configDirectory: undefined,
      profilesEnabled: false,
    };
  }

  /**
   * Toolkit - Bootstrap - Find Env Mismatches.
   *
   * Lists dotenv files from the wrong group in the directory and config directory:
   * a plain ".env" while profiles are enabled, or ".env.<profile>" while they are disabled.
   * Without a "nova.config.json" nothing is a mismatch, so other projects keep files.
   *
   * @param {Toolkit_Bootstrap_Runner_FindEnvMismatches_Directory} directory   - Directory.
   * @param {Toolkit_Bootstrap_Runner_FindEnvMismatches_EnvConfig} [envConfig] - Env config.
   *
   * @returns {Toolkit_Bootstrap_Runner_FindEnvMismatches_Returns}
   *
   * @since 0.59.0
   */
  public static findEnvMismatches(directory: Toolkit_Bootstrap_Runner_FindEnvMismatches_Directory, envConfig?: Toolkit_Bootstrap_Runner_FindEnvMismatches_EnvConfig): Toolkit_Bootstrap_Runner_FindEnvMismatches_Returns {
    const resolvedEnvConfig: Toolkit_Bootstrap_Runner_FindEnvMismatches_ResolvedEnvConfig = envConfig ?? Runner.resolveEnvConfig(directory);
    const configDirectory: Toolkit_Bootstrap_Runner_FindEnvMismatches_ConfigDirectory = resolvedEnvConfig['configDirectory'];
    const mismatches: Toolkit_Bootstrap_Runner_FindEnvMismatches_Mismatches = [];

    if (configDirectory === undefined) {
      return mismatches;
    }

    const wrongFileNames: Toolkit_Bootstrap_Runner_FindEnvMismatches_WrongFileNames = (resolvedEnvConfig['profilesEnabled'] === true) ? ['.env'] : libItemEnvironmentProfiles.map((environmentProfile) => `.env.${environmentProfile}`);
    const searchDirectories: Toolkit_Bootstrap_Runner_FindEnvMismatches_SearchDirectories = [...new Set([
      resolve(directory),
      configDirectory,
    ])];

    for (const searchDirectory of searchDirectories) {
      for (const wrongFileName of wrongFileNames) {
        const wrongFilePath: Toolkit_Bootstrap_Runner_FindEnvMismatches_WrongFilePath = join(searchDirectory, wrongFileName);

        if (existsSync(wrongFilePath) === true) {
          mismatches.push(wrongFilePath);
        }
      }
    }

    return mismatches;
  }

  /**
   * Toolkit - Bootstrap - Load Env.
   *
   * Reads a .env file from the given directory and sets each KEY=value pair in process.env.
   * With profiles enabled it reads only ".env.<profile>" and replaces inherited values, except
   * inherited runner control keys. Wrong-group dotenv files beside "nova.config.json" throw.
   *
   * @param {Toolkit_Bootstrap_Runner_LoadEnv_Directory} directory   - Directory.
   * @param {Toolkit_Bootstrap_Runner_LoadEnv_Profile}   [profile]   - Profile.
   * @param {Toolkit_Bootstrap_Runner_LoadEnv_EnvConfig} [envConfig] - Env config.
   *
   * @returns {Toolkit_Bootstrap_Runner_LoadEnv_Returns}
   *
   * @since 0.14.0
   */
  public static loadEnv(directory: Toolkit_Bootstrap_Runner_LoadEnv_Directory, profile?: Toolkit_Bootstrap_Runner_LoadEnv_Profile, envConfig?: Toolkit_Bootstrap_Runner_LoadEnv_EnvConfig): Toolkit_Bootstrap_Runner_LoadEnv_Returns {
    const resolvedEnvConfig: Toolkit_Bootstrap_Runner_LoadEnv_ResolvedEnvConfig = envConfig ?? Runner.resolveEnvConfig(directory);
    const profilesEnabled: Toolkit_Bootstrap_Runner_LoadEnv_ProfilesEnabled = resolvedEnvConfig['profilesEnabled'];
    const mismatches: Toolkit_Bootstrap_Runner_LoadEnv_Mismatches = Runner.findEnvMismatches(directory, resolvedEnvConfig);

    if (mismatches.length > 0) {
      const mismatchMessage: Toolkit_Bootstrap_Runner_LoadEnv_MismatchMessage = Runner.#describeEnvMismatches(mismatches, resolvedEnvConfig);

      throw new Error(mismatchMessage);
    }

    let fileName: Toolkit_Bootstrap_Runner_LoadEnv_FileName = '.env';

    if (profilesEnabled === true) {
      const envProfile: Toolkit_Bootstrap_Runner_LoadEnv_EnvProfile = Runner.getEnvProfile(profile);

      fileName = `.env.${envProfile}`;
    }

    const filePath: Toolkit_Bootstrap_Runner_LoadEnv_FilePath = join(directory, fileName);

    // A selected profile never borrows another file's values, so a missing profile file loads nothing.
    if (existsSync(filePath) === false) {
      Logger.customize({
        name: 'bootstrap',
        purpose: 'loadEnv',
      }).debug(`"${fileName}" is missing in "${directory}". No dotenv file was loaded.`);

      return;
    }

    const content: Toolkit_Bootstrap_Runner_LoadEnv_Content = readFileSync(filePath, 'utf-8');
    const lines: Toolkit_Bootstrap_Runner_LoadEnv_Lines = content.split(LIB_REGEX_LINEBREAK_CRLF_OR_LF);
    const overriddenKeys: Toolkit_Bootstrap_Runner_LoadEnv_OverriddenKeys = [];
    const protectedKeys: Toolkit_Bootstrap_Runner_LoadEnv_ProtectedKeys = [];

    for (const line of lines) {
      const trimmedLine: Toolkit_Bootstrap_Runner_LoadEnv_TrimmedLine = line.trim();

      if (trimmedLine === '' || trimmedLine.startsWith('#') === true) {
        continue;
      }

      const match: Toolkit_Bootstrap_Runner_LoadEnv_Match = trimmedLine.match(LIB_REGEX_PATTERN_ENV_LINE);

      if (match === null) {
        continue;
      }

      const key: Toolkit_Bootstrap_Runner_LoadEnv_Key = match[1] ?? '';
      const value: Toolkit_Bootstrap_Runner_LoadEnv_Value = Runner.#parseEnvValue(match[2] ?? '');

      // A malformed value, such as an unterminated quote, is skipped rather than half-loaded.
      if (value === undefined) {
        continue;
      }
      const controlKeys: Toolkit_Bootstrap_Runner_LoadEnv_ControlKeys = libItemEnvironmentControlKeys;
      const inheritedValue: Toolkit_Bootstrap_Runner_LoadEnv_InheritedValue = process.env[key];

      // Runner control keys pick the profile and deploy target, so a dotenv file can never set or switch them.
      if (controlKeys.includes(key) === true) {
        if (inheritedValue !== value) {
          protectedKeys.push(key);
        }

        continue;
      }

      if (inheritedValue === undefined) {
        Reflect.set(process.env, key, value);

        continue;
      }

      // An inherited value (a shell export or an earlier load) must not outrank the selected profile.
      if (profilesEnabled === true && inheritedValue !== value) {
        Reflect.set(process.env, key, value);

        overriddenKeys.push(key);
      }
    }

    if (protectedKeys.length > 0) {
      Logger.customize({
        name: 'bootstrap',
        purpose: 'loadEnv',
      }).warn(`"${fileName}" cannot set or replace runner control values for: ${protectedKeys.join(', ')}.`);
    }

    if (overriddenKeys.length > 0) {
      Logger.customize({
        name: 'bootstrap',
        purpose: 'loadEnv',
      }).warn(`"${fileName}" replaced inherited environment values for: ${overriddenKeys.join(', ')}.`);
    }

    Logger.customize({
      name: 'bootstrap',
      purpose: 'loadEnv',
    }).debug(`Loaded "${fileName}" from "${filePath}".`);

    return;
  }

  /**
   * Toolkit - Bootstrap - Resolve File Dir.
   *
   * Searches through the given search order and returns the
   * first directory that contains the specified file. Returns undefined if the file
   * is not found in any of the directories.
   *
   * @param {Toolkit_Bootstrap_Runner_ResolveFileDir_AppName}     appName     - App name.
   * @param {Toolkit_Bootstrap_Runner_ResolveFileDir_Filename}    filename    - Filename.
   * @param {Toolkit_Bootstrap_Runner_ResolveFileDir_SearchOrder} searchOrder - Search order.
   *
   * @returns {Toolkit_Bootstrap_Runner_ResolveFileDir_Returns}
   *
   * @since 0.14.0
   */
  public static resolveFileDir(appName: Toolkit_Bootstrap_Runner_ResolveFileDir_AppName, filename: Toolkit_Bootstrap_Runner_ResolveFileDir_Filename, searchOrder: Toolkit_Bootstrap_Runner_ResolveFileDir_SearchOrder): Toolkit_Bootstrap_Runner_ResolveFileDir_Returns {
    for (const location of searchOrder) {
      const typedLocation: Toolkit_Bootstrap_Runner_ResolveFileDir_TypedLocation = location;

      if (typedLocation === 'config-subdirs') {
        const configSubdirs: Toolkit_Bootstrap_Runner_ResolveFileDir_ConfigSubdirs = Runner.listConfigSubdirs(appName, filename);

        if (configSubdirs.length > 0) {
          return configSubdirs[0];
        }

        continue;
      }

      const directory: Toolkit_Bootstrap_Runner_ResolveFileDir_Directory = Runner.#resolveDir(appName, typedLocation);
      const filePath: Toolkit_Bootstrap_Runner_ResolveFileDir_FilePath = join(directory, filename);

      if (existsSync(filePath) === true) {
        return directory;
      }
    }

    return undefined;
  }

  /**
   * Toolkit - Bootstrap - Resolve File Dirs.
   *
   * Searches through the given search order and returns all directories
   * that contain the specified file. Returns an empty array if the file
   * is not found in any directory.
   *
   * @param {Toolkit_Bootstrap_Runner_ResolveFileDirs_AppName}     appName     - App name.
   * @param {Toolkit_Bootstrap_Runner_ResolveFileDirs_Filename}    filename    - Filename.
   * @param {Toolkit_Bootstrap_Runner_ResolveFileDirs_SearchOrder} searchOrder - Search order.
   *
   * @returns {Toolkit_Bootstrap_Runner_ResolveFileDirs_Returns}
   *
   * @since 0.14.0
   */
  public static resolveFileDirs(appName: Toolkit_Bootstrap_Runner_ResolveFileDirs_AppName, filename: Toolkit_Bootstrap_Runner_ResolveFileDirs_Filename, searchOrder: Toolkit_Bootstrap_Runner_ResolveFileDirs_SearchOrder): Toolkit_Bootstrap_Runner_ResolveFileDirs_Returns {
    const results: Toolkit_Bootstrap_Runner_ResolveFileDirs_Results = [];

    for (const location of searchOrder) {
      const typedLocation: Toolkit_Bootstrap_Runner_ResolveFileDirs_TypedLocation = location;

      if (typedLocation === 'config-subdirs') {
        const configSubdirs: Toolkit_Bootstrap_Runner_ResolveFileDirs_ConfigSubdirs = Runner.listConfigSubdirs(appName, filename);

        for (const configSubdir of configSubdirs) {
          if (results.includes(configSubdir) === false) {
            results.push(configSubdir);
          }
        }

        continue;
      }

      const directory: Toolkit_Bootstrap_Runner_ResolveFileDirs_Directory = Runner.#resolveDir(appName, typedLocation);
      const filePath: Toolkit_Bootstrap_Runner_ResolveFileDirs_FilePath = join(directory, filename);

      if (existsSync(filePath) === true && results.includes(directory) === false) {
        results.push(directory);
      }
    }

    return results;
  }

  /**
   * Toolkit - Bootstrap - Get Config Dir Path.
   *
   * Resolves the platform-specific configuration directory path for the given
   * application name without creating it on disk. Shared by read-only discovery
   * and directory creation helpers.
   *
   * @param {Toolkit_Bootstrap_Runner_GetConfigDirPath_AppName} appName - App name.
   *
   * @private
   *
   * @returns {Toolkit_Bootstrap_Runner_GetConfigDirPath_Returns}
   *
   * @since 0.63.0
   */
  static #getConfigDirPath(appName: Toolkit_Bootstrap_Runner_GetConfigDirPath_AppName): Toolkit_Bootstrap_Runner_GetConfigDirPath_Returns {
    const homeDirPath: Toolkit_Bootstrap_Runner_GetConfigDirPath_HomeDirPath = homedir();

    if (platform() === 'win32') {
      const windowsDefaultPath: Toolkit_Bootstrap_Runner_GetConfigDirPath_WindowsDefaultPath = process.env['APPDATA'] ?? join(homeDirPath, 'AppData', 'Roaming');

      return join(windowsDefaultPath, appName);
    }

    const defaultPath: Toolkit_Bootstrap_Runner_GetConfigDirPath_DefaultPath = process.env['XDG_CONFIG_HOME'] ?? join(homeDirPath, '.config');

    return join(defaultPath, appName);
  }

  /**
   * Toolkit - Bootstrap - Describe Env Mismatches.
   *
   * Builds the error for wrong-group dotenv files, naming the files to delete and the
   * generator that removes them, without reading or printing any value.
   *
   * @param {Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Mismatches} mismatches - Mismatches.
   * @param {Toolkit_Bootstrap_Runner_DescribeEnvMismatches_EnvConfig}  envConfig  - Env config.
   *
   * @private
   *
   * @returns {Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Returns}
   *
   * @since 0.59.0
   */
  static #describeEnvMismatches(mismatches: Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Mismatches, envConfig: Toolkit_Bootstrap_Runner_DescribeEnvMismatches_EnvConfig): Toolkit_Bootstrap_Runner_DescribeEnvMismatches_Returns {
    const configPath: Toolkit_Bootstrap_Runner_DescribeEnvMismatches_ConfigPath = join(envConfig['configDirectory'] ?? '', 'nova.config.json');
    const fileList: Toolkit_Bootstrap_Runner_DescribeEnvMismatches_FileList = mismatches.map((mismatch) => `"${mismatch}"`).join(', ');

    if (envConfig['profilesEnabled'] === true) {
      return `Environment profiles are enabled in "${configPath}", so plain ".env" files are not allowed. Delete ${fileList} (move any values you still need into ".env.<profile>" first), or run "nova generate must-haves dotenv" to remove them.`;
    }

    return `Environment profiles are disabled in "${configPath}", so ".env.<profile>" files are not allowed. Delete ${fileList} (move any values you still need into ".env" first), or run "nova generate must-haves dotenv" to remove them.`;
  }

  /**
   * Toolkit - Bootstrap - Parse Env Value.
   *
   * Unquotes a raw dotenv value: a double-quoted value reverses backslash escaping of
   * backslashes and double quotes, a single-quoted value is literal, and an unquoted value is
   * kept as written. Returns undefined for an unterminated or trailing-text quoted value.
   *
   * @param {Toolkit_Bootstrap_Runner_ParseEnvValue_RawValue} rawValue - Raw value.
   *
   * @private
   *
   * @returns {Toolkit_Bootstrap_Runner_ParseEnvValue_Returns}
   *
   * @since 0.59.0
   */
  static #parseEnvValue(rawValue: Toolkit_Bootstrap_Runner_ParseEnvValue_RawValue): Toolkit_Bootstrap_Runner_ParseEnvValue_Returns {
    const trimmedValue: Toolkit_Bootstrap_Runner_ParseEnvValue_TrimmedValue = rawValue.trim();

    if (trimmedValue.startsWith('\'') === true) {
      const closingIndex: Toolkit_Bootstrap_Runner_ParseEnvValue_ClosingIndex = trimmedValue.indexOf('\'', 1);

      if (closingIndex < 0 || Runner.#isEnvValueTail(trimmedValue.slice(closingIndex + 1)) === false) {
        return undefined;
      }

      return trimmedValue.slice(1, closingIndex);
    }

    if (trimmedValue.startsWith('"') === false) {
      return trimmedValue;
    }

    let result: Toolkit_Bootstrap_Runner_ParseEnvValue_Result = '';
    let escaped: Toolkit_Bootstrap_Runner_ParseEnvValue_Escaped = false;
    let position: Toolkit_Bootstrap_Runner_ParseEnvValue_Position = 1;

    for (const character of trimmedValue.slice(1)) {
      // Advance by UTF-16 code units so a surrogate pair (such as an emoji) keeps "slice" aligned.
      position += character.length;

      if (escaped === true) {
        // Only an escaped backslash or double quote is unescaped; any other pair stays literal.
        result += (character === '\\' || character === '"') ? character : `\\${character}`;

        escaped = false;

        continue;
      }

      if (character === '\\') {
        escaped = true;

        continue;
      }

      if (character === '"') {
        return (Runner.#isEnvValueTail(trimmedValue.slice(position)) === true) ? result : undefined;
      }

      result += character;
    }

    return undefined;
  }

  /**
   * Toolkit - Bootstrap - Is Env Value Tail.
   *
   * Reports whether the text after a closing quote is empty or a comment, so a
   * quoted value followed by stray text is rejected instead of silently truncated.
   *
   * @param {Toolkit_Bootstrap_Runner_IsEnvValueTail_Tail} tail - Tail.
   *
   * @private
   *
   * @returns {Toolkit_Bootstrap_Runner_IsEnvValueTail_Returns}
   *
   * @since 0.59.0
   */
  static #isEnvValueTail(tail: Toolkit_Bootstrap_Runner_IsEnvValueTail_Tail): Toolkit_Bootstrap_Runner_IsEnvValueTail_Returns {
    const trimmedTail: Toolkit_Bootstrap_Runner_IsEnvValueTail_TrimmedTail = tail.trim();

    return trimmedTail === '' || trimmedTail.startsWith('#') === true;
  }

  /**
   * Toolkit - Bootstrap - Resolve Dir.
   *
   * Maps a keyword to a platform-specific directory path. Recognized
   * keywords are cwd, config-dir, data-dir, cache-dir, home, and temp.
   * Absolute paths are returned as-is.
   *
   * @param {Toolkit_Bootstrap_Runner_ResolveDir_AppName} appName - App name.
   * @param {Toolkit_Bootstrap_Runner_ResolveDir_Keyword} keyword - Keyword.
   *
   * @private
   *
   * @returns {Toolkit_Bootstrap_Runner_ResolveDir_Returns}
   *
   * @since 0.14.0
   */
  static #resolveDir(appName: Toolkit_Bootstrap_Runner_ResolveDir_AppName, keyword: Toolkit_Bootstrap_Runner_ResolveDir_Keyword): Toolkit_Bootstrap_Runner_ResolveDir_Returns {
    switch (keyword) {
      case 'cwd': {
        return process.cwd();
      }

      case 'config-dir': {
        return Runner.getConfigDir(appName);
      }

      case 'data-dir': {
        return Runner.getDataDir(appName);
      }

      case 'cache-dir': {
        return Runner.getCacheDir(appName);
      }

      case 'home': {
        return homedir();
      }

      case 'project-root': {
        return Runner.getProjectRoot() ?? process.cwd();
      }

      case 'temp': {
        return tmpdir();
      }

      default: {
        return keyword;
      }
    }
  }
}

export default Runner;
