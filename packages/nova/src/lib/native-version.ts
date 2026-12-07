import { promises as fs } from 'node:fs';
import { basename, join } from 'node:path';

import {
  LIB_REGEX_ANDROID_GRADLE_VERSION_CODE,
  LIB_REGEX_ANDROID_GRADLE_VERSION_NAME,
  LIB_REGEX_APPLE_PBXPROJ_CURRENT_PROJECT_VERSION,
  LIB_REGEX_APPLE_PBXPROJ_MARKETING_VERSION,
  LIB_REGEX_APPLE_XCODEGEN_CURRENT_PROJECT_VERSION,
  LIB_REGEX_APPLE_XCODEGEN_MARKETING_VERSION,
  LIB_REGEX_NATIVE_GRADLE_VERSION_NAME_LINE,
  LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER,
  LIB_REGEX_NATIVE_PBXPROJ_BARE_VALUE,
  LIB_REGEX_NATIVE_PBXPROJ_MARKETING_VERSION_ASSIGNMENT,
  LIB_REGEX_NATIVE_PLAIN_VERSION,
  LIB_REGEX_NATIVE_XCODEGEN_MARKETING_VERSION_LINE,
  LIB_REGEX_NATIVE_YAML_BLOCK_SCALAR_HEADER,
  LIB_REGEX_NATIVE_YAML_NUMBER_LIKE,
  LIB_REGEX_NATIVE_YAML_SEQUENCE_PREFIX,
} from './regex.js';
import { pathExists } from './utility.js';

import type {
  Lib_NativeVersion_Runner_ApplyStrict_Assignments,
  Lib_NativeVersion_Runner_ApplyStrict_NewVersion,
  Lib_NativeVersion_Runner_ApplyStrict_Replacement,
  Lib_NativeVersion_Runner_ApplyStrict_Returns,
  Lib_NativeVersion_Runner_ApplyStrict_SortedAssignments,
  Lib_NativeVersion_Runner_ApplyStrict_UpdatedContent,
  Lib_NativeVersion_Runner_ApplyStrict_VersionFile,
  Lib_NativeVersion_Runner_BlankText_Returns,
  Lib_NativeVersion_Runner_BlankText_Text,
  Lib_NativeVersion_Runner_BlockName_BlockEnd,
  Lib_NativeVersion_Runner_BlockName_BraceIndex,
  Lib_NativeVersion_Runner_BlockName_Code,
  Lib_NativeVersion_Runner_BlockName_Cursor,
  Lib_NativeVersion_Runner_BlockName_Depth,
  Lib_NativeVersion_Runner_BlockName_Returns,
  Lib_NativeVersion_Runner_FindSettings_Content,
  Lib_NativeVersion_Runner_FindSettings_Index,
  Lib_NativeVersion_Runner_FindSettings_IsReference,
  Lib_NativeVersion_Runner_FindSettings_NextCharacter,
  Lib_NativeVersion_Runner_FindSettings_PreviousCharacter,
  Lib_NativeVersion_Runner_FindSettings_Returns,
  Lib_NativeVersion_Runner_FindSettings_Setting,
  Lib_NativeVersion_Runner_FindSettings_SettingIndexes,
  Lib_NativeVersion_Runner_IsQuotedKey_AfterIndex,
  Lib_NativeVersion_Runner_IsQuotedKey_CloseIndex,
  Lib_NativeVersion_Runner_IsQuotedKey_Index,
  Lib_NativeVersion_Runner_IsQuotedKey_Masked,
  Lib_NativeVersion_Runner_IsQuotedKey_Opening,
  Lib_NativeVersion_Runner_IsQuotedKey_Returns,
  Lib_NativeVersion_Runner_IsQuotedKey_Separator,
  Lib_NativeVersion_Runner_LineAt_Content,
  Lib_NativeVersion_Runner_LineAt_Index,
  Lib_NativeVersion_Runner_LineAt_LineEnd,
  Lib_NativeVersion_Runner_LineAt_LineStart,
  Lib_NativeVersion_Runner_LineAt_Returns,
  Lib_NativeVersion_Runner_MaskSource_Character,
  Lib_NativeVersion_Runner_MaskSource_Characters,
  Lib_NativeVersion_Runner_MaskSource_CodeCharacters,
  Lib_NativeVersion_Runner_MaskSource_CommentClose,
  Lib_NativeVersion_Runner_MaskSource_CommentEnd,
  Lib_NativeVersion_Runner_MaskSource_Content,
  Lib_NativeVersion_Runner_MaskSource_Cursor,
  Lib_NativeVersion_Runner_MaskSource_Index,
  Lib_NativeVersion_Runner_MaskSource_IsComplete,
  Lib_NativeVersion_Runner_MaskSource_IsGradle,
  Lib_NativeVersion_Runner_MaskSource_IsQuote,
  Lib_NativeVersion_Runner_MaskSource_LineEnd,
  Lib_NativeVersion_Runner_MaskSource_Pair,
  Lib_NativeVersion_Runner_MaskSource_Returns,
  Lib_NativeVersion_Runner_MaskSource_StringEnd,
  Lib_NativeVersion_Runner_MaskSource_Syntax,
  Lib_NativeVersion_Runner_MaskSource_Triple,
  Lib_NativeVersion_Runner_MaskSource_TripleClose,
  Lib_NativeVersion_Runner_MaskSource_TripleEnd,
  Lib_NativeVersion_Runner_MaskYaml_BlockThreshold,
  Lib_NativeVersion_Runner_MaskYaml_Character,
  Lib_NativeVersion_Runner_MaskYaml_Characters,
  Lib_NativeVersion_Runner_MaskYaml_CodeCharacters,
  Lib_NativeVersion_Runner_MaskYaml_CodeLine,
  Lib_NativeVersion_Runner_MaskYaml_Content,
  Lib_NativeVersion_Runner_MaskYaml_Indent,
  Lib_NativeVersion_Runner_MaskYaml_Index,
  Lib_NativeVersion_Runner_MaskYaml_IsEntryScalar,
  Lib_NativeVersion_Runner_MaskYaml_IsEscape,
  Lib_NativeVersion_Runner_MaskYaml_IsTokenStart,
  Lib_NativeVersion_Runner_MaskYaml_Line,
  Lib_NativeVersion_Runner_MaskYaml_LineEnd,
  Lib_NativeVersion_Runner_MaskYaml_LineStart,
  Lib_NativeVersion_Runner_MaskYaml_PrefixMatch,
  Lib_NativeVersion_Runner_MaskYaml_PreviousCharacter,
  Lib_NativeVersion_Runner_MaskYaml_Quote,
  Lib_NativeVersion_Runner_MaskYaml_Returns,
  Lib_NativeVersion_Runner_MaskYaml_SequencePrefix,
  Lib_NativeVersion_Runner_NextToken_Code,
  Lib_NativeVersion_Runner_NextToken_Cursor,
  Lib_NativeVersion_Runner_NextToken_From,
  Lib_NativeVersion_Runner_NextToken_Returns,
  Lib_NativeVersion_Runner_PreviousToken_Before,
  Lib_NativeVersion_Runner_PreviousToken_Code,
  Lib_NativeVersion_Runner_PreviousToken_Cursor,
  Lib_NativeVersion_Runner_PreviousToken_Returns,
  Lib_NativeVersion_Runner_ReadAndroid_Builds,
  Lib_NativeVersion_Runner_ReadAndroid_Content,
  Lib_NativeVersion_Runner_ReadAndroid_Directory,
  Lib_NativeVersion_Runner_ReadAndroid_Lookup,
  Lib_NativeVersion_Runner_ReadAndroid_Returns,
  Lib_NativeVersion_Runner_ReadAndroid_VersionFilePaths,
  Lib_NativeVersion_Runner_ReadAndroid_VersionFiles,
  Lib_NativeVersion_Runner_ReadAndroid_Versions,
  Lib_NativeVersion_Runner_ReadApple_BuildPattern,
  Lib_NativeVersion_Runner_ReadApple_Builds,
  Lib_NativeVersion_Runner_ReadApple_Content,
  Lib_NativeVersion_Runner_ReadApple_Directory,
  Lib_NativeVersion_Runner_ReadApple_DirectoryEntries,
  Lib_NativeVersion_Runner_ReadApple_HasXcodeGenProject,
  Lib_NativeVersion_Runner_ReadApple_IsXcodeGen,
  Lib_NativeVersion_Runner_ReadApple_Lookup,
  Lib_NativeVersion_Runner_ReadApple_MarketingPattern,
  Lib_NativeVersion_Runner_ReadApple_Returns,
  Lib_NativeVersion_Runner_ReadApple_ValueIndex,
  Lib_NativeVersion_Runner_ReadApple_VersionFilePaths,
  Lib_NativeVersion_Runner_ReadApple_VersionFiles,
  Lib_NativeVersion_Runner_ReadApple_Versions,
  Lib_NativeVersion_Runner_ReadApple_XcodeGenPath,
  Lib_NativeVersion_Runner_Rewrite_NewBuild,
  Lib_NativeVersion_Runner_Rewrite_NewVersion,
  Lib_NativeVersion_Runner_Rewrite_Returns,
  Lib_NativeVersion_Runner_Rewrite_UpdatedContent,
  Lib_NativeVersion_Runner_Rewrite_VersionFile,
  Lib_NativeVersion_Runner_ScanGradle_Assignments,
  Lib_NativeVersion_Runner_ScanGradle_BlockLabel,
  Lib_NativeVersion_Runner_ScanGradle_Character,
  Lib_NativeVersion_Runner_ScanGradle_Content,
  Lib_NativeVersion_Runner_ScanGradle_Identifier,
  Lib_NativeVersion_Runner_ScanGradle_IdentifierEnd,
  Lib_NativeVersion_Runner_ScanGradle_Index,
  Lib_NativeVersion_Runner_ScanGradle_Innermost,
  Lib_NativeVersion_Runner_ScanGradle_Line,
  Lib_NativeVersion_Runner_ScanGradle_LineMatch,
  Lib_NativeVersion_Runner_ScanGradle_Masked,
  Lib_NativeVersion_Runner_ScanGradle_Returns,
  Lib_NativeVersion_Runner_ScanGradle_Stack,
  Lib_NativeVersion_Runner_ScanGradle_Value,
  Lib_NativeVersion_Runner_ScanPbxproj_Assignments,
  Lib_NativeVersion_Runner_ScanPbxproj_Content,
  Lib_NativeVersion_Runner_ScanPbxproj_LineNumber,
  Lib_NativeVersion_Runner_ScanPbxproj_Masked,
  Lib_NativeVersion_Runner_ScanPbxproj_PreviousToken,
  Lib_NativeVersion_Runner_ScanPbxproj_Returns,
  Lib_NativeVersion_Runner_ScanPbxproj_SettingMatch,
  Lib_NativeVersion_Runner_ScanPbxproj_Value,
  Lib_NativeVersion_Runner_ScanStrict_Returns,
  Lib_NativeVersion_Runner_ScanStrict_VersionFile,
  Lib_NativeVersion_Runner_ScanXcodeGen_Assignments,
  Lib_NativeVersion_Runner_ScanXcodeGen_Content,
  Lib_NativeVersion_Runner_ScanXcodeGen_Line,
  Lib_NativeVersion_Runner_ScanXcodeGen_LineMatch,
  Lib_NativeVersion_Runner_ScanXcodeGen_Masked,
  Lib_NativeVersion_Runner_ScanXcodeGen_Returns,
  Lib_NativeVersion_Runner_ScanXcodeGen_Value,
} from '../types/lib/native-version.d.ts';

/**
 * Lib - Native Version.
 *
 * Finds and rewrites the Android versionName and versionCode and the Apple
 * MARKETING_VERSION and CURRENT_PROJECT_VERSION fields, so every command agrees.
 *
 * @since 0.60.0
 */
export class Runner {
  /**
   * Lib - Native Version - Read Android.
   *
   * Reads the root application module's Gradle file, in Kotlin or Groovy, and lists
   * every versionName and versionCode value it sets. Missing files are skipped.
   *
   * @param {Lib_NativeVersion_Runner_ReadAndroid_Directory} directory - Directory.
   * @param {Lib_NativeVersion_Runner_ReadAndroid_Lookup}    lookup    - Lookup.
   *
   * @returns {Lib_NativeVersion_Runner_ReadAndroid_Returns}
   *
   * @since 0.60.0
   */
  public static async readAndroid(directory: Lib_NativeVersion_Runner_ReadAndroid_Directory, lookup: Lib_NativeVersion_Runner_ReadAndroid_Lookup): Lib_NativeVersion_Runner_ReadAndroid_Returns {
    const versionFilePaths: Lib_NativeVersion_Runner_ReadAndroid_VersionFilePaths = [
      join(directory, 'app', 'build.gradle.kts'),
      join(directory, 'app', 'build.gradle'),
    ];
    const versionFiles: Lib_NativeVersion_Runner_ReadAndroid_VersionFiles = [];

    for (const versionFilePath of versionFilePaths) {
      let content: Lib_NativeVersion_Runner_ReadAndroid_Content = '';

      // A release skips only a missing file, while a migration skips any path it cannot access.
      if (lookup === 'migration') {
        if (await pathExists(versionFilePath) === false) {
          continue;
        }

        content = await fs.readFile(versionFilePath, 'utf-8');
      } else {
        try {
          content = await fs.readFile(versionFilePath, 'utf-8');
        } catch (error) {
          if (
            typeof error === 'object'
            && error !== null
            && 'code' in error
            && error.code === 'ENOENT'
          ) {
            continue;
          }

          throw new Error(`Unable to read Android version file "${versionFilePath}".`);
        }
      }

      const versions: Lib_NativeVersion_Runner_ReadAndroid_Versions = [...content.matchAll(new RegExp(LIB_REGEX_ANDROID_GRADLE_VERSION_NAME.source, 'gm'))]
        .map((match) => match[3])
        .filter((value) => value !== undefined);
      const builds: Lib_NativeVersion_Runner_ReadAndroid_Builds = [...content.matchAll(new RegExp(LIB_REGEX_ANDROID_GRADLE_VERSION_CODE.source, 'gm'))]
        .map((match) => match[2])
        .filter((value) => value !== undefined);

      versionFiles.push({
        path: versionFilePath,
        content,
        platform: 'android',
        isXcodeGen: false,
        versions,
        builds,
      });
    }

    return versionFiles;
  }

  /**
   * Lib - Native Version - Read Apple.
   *
   * Reads the XcodeGen "project.yml" file when one exists, otherwise each top-level Xcode
   * project, and lists every MARKETING_VERSION and CURRENT_PROJECT_VERSION value it sets.
   *
   * @param {Lib_NativeVersion_Runner_ReadApple_Directory} directory - Directory.
   * @param {Lib_NativeVersion_Runner_ReadApple_Lookup}    lookup    - Lookup.
   *
   * @returns {Lib_NativeVersion_Runner_ReadApple_Returns}
   *
   * @since 0.60.0
   */
  public static async readApple(directory: Lib_NativeVersion_Runner_ReadApple_Directory, lookup: Lib_NativeVersion_Runner_ReadApple_Lookup): Lib_NativeVersion_Runner_ReadApple_Returns {
    const directoryEntries: Lib_NativeVersion_Runner_ReadApple_DirectoryEntries = await fs.readdir(directory, {
      withFileTypes: true,
    });
    const xcodeGenPath: Lib_NativeVersion_Runner_ReadApple_XcodeGenPath = join(directory, 'project.yml');
    const versionFilePaths: Lib_NativeVersion_Runner_ReadApple_VersionFilePaths = [];
    const versionFiles: Lib_NativeVersion_Runner_ReadApple_VersionFiles = [];
    let hasXcodeGenProject: Lib_NativeVersion_Runner_ReadApple_HasXcodeGenProject = false;

    // A release trusts only a real "project.yml" file, while a migration accepts any path it can access, including a link.
    if (lookup === 'migration') {
      hasXcodeGenProject = await pathExists(xcodeGenPath);
    } else {
      hasXcodeGenProject = directoryEntries.some((directoryEntry) => directoryEntry.isFile() === true && directoryEntry.name === 'project.yml');
    }

    // An XcodeGen definition owns the generated project, so only one of the two is ever read.
    if (hasXcodeGenProject === true) {
      versionFilePaths.push(xcodeGenPath);
    } else {
      for (const directoryEntry of directoryEntries) {
        if (directoryEntry.isDirectory() === true && directoryEntry.name.endsWith('.xcodeproj') === true) {
          versionFilePaths.push(join(directory, directoryEntry.name, 'project.pbxproj'));
        }
      }
    }

    for (const versionFilePath of versionFilePaths) {
      const content: Lib_NativeVersion_Runner_ReadApple_Content = await fs.readFile(versionFilePath, 'utf-8');
      const isXcodeGen: Lib_NativeVersion_Runner_ReadApple_IsXcodeGen = basename(versionFilePath) === 'project.yml';
      const valueIndex: Lib_NativeVersion_Runner_ReadApple_ValueIndex = (isXcodeGen === true) ? 3 : 2;
      const marketingPattern: Lib_NativeVersion_Runner_ReadApple_MarketingPattern = new RegExp(
        (isXcodeGen === true) ? LIB_REGEX_APPLE_XCODEGEN_MARKETING_VERSION.source : LIB_REGEX_APPLE_PBXPROJ_MARKETING_VERSION.source,
        (isXcodeGen === true) ? 'gm' : 'g',
      );
      const buildPattern: Lib_NativeVersion_Runner_ReadApple_BuildPattern = new RegExp(
        (isXcodeGen === true) ? LIB_REGEX_APPLE_XCODEGEN_CURRENT_PROJECT_VERSION.source : LIB_REGEX_APPLE_PBXPROJ_CURRENT_PROJECT_VERSION.source,
        (isXcodeGen === true) ? 'gm' : 'g',
      );
      const versions: Lib_NativeVersion_Runner_ReadApple_Versions = [...content.matchAll(marketingPattern)]
        .map((match) => match[valueIndex])
        .filter((value) => value !== undefined)
        .map((value) => value.trim());
      const builds: Lib_NativeVersion_Runner_ReadApple_Builds = [...content.matchAll(buildPattern)]
        .map((match) => match[valueIndex])
        .filter((value) => value !== undefined);

      versionFiles.push({
        path: versionFilePath,
        content,
        platform: 'apple',
        isXcodeGen,
        versions,
        builds,
      });
    }

    return versionFiles;
  }

  /**
   * Lib - Native Version - Rewrite.
   *
   * Returns the file content with every version value set to the new version. The build
   * number changes only when a new build is given, so a version-only sync leaves it alone.
   *
   * @param {Lib_NativeVersion_Runner_Rewrite_VersionFile} versionFile - Version file.
   * @param {Lib_NativeVersion_Runner_Rewrite_NewVersion}  newVersion  - New version.
   * @param {Lib_NativeVersion_Runner_Rewrite_NewBuild}    newBuild    - New build.
   *
   * @returns {Lib_NativeVersion_Runner_Rewrite_Returns}
   *
   * @since 0.60.0
   */
  public static rewrite(versionFile: Lib_NativeVersion_Runner_Rewrite_VersionFile, newVersion: Lib_NativeVersion_Runner_Rewrite_NewVersion, newBuild: Lib_NativeVersion_Runner_Rewrite_NewBuild): Lib_NativeVersion_Runner_Rewrite_Returns {
    let updatedContent: Lib_NativeVersion_Runner_Rewrite_UpdatedContent = versionFile['content'];

    if (versionFile['platform'] === 'android') {
      updatedContent = updatedContent.replace(new RegExp(LIB_REGEX_ANDROID_GRADLE_VERSION_NAME.source, 'gm'), `$1$2${newVersion}$4$5`);

      if (newBuild !== undefined) {
        updatedContent = updatedContent.replace(new RegExp(LIB_REGEX_ANDROID_GRADLE_VERSION_CODE.source, 'gm'), `$1${newBuild}$3`);
      }

      return updatedContent;
    }

    if (versionFile['isXcodeGen'] === true) {
      updatedContent = updatedContent.replace(new RegExp(LIB_REGEX_APPLE_XCODEGEN_MARKETING_VERSION.source, 'gm'), `$1$2${newVersion}$4$5`);

      if (newBuild !== undefined) {
        updatedContent = updatedContent.replace(new RegExp(LIB_REGEX_APPLE_XCODEGEN_CURRENT_PROJECT_VERSION.source, 'gm'), `$1$2${newBuild}$4$5`);
      }

      return updatedContent;
    }

    updatedContent = updatedContent.replace(new RegExp(LIB_REGEX_APPLE_PBXPROJ_MARKETING_VERSION.source, 'g'), `$1${newVersion}$3`);

    if (newBuild !== undefined) {
      updatedContent = updatedContent.replace(new RegExp(LIB_REGEX_APPLE_PBXPROJ_CURRENT_PROJECT_VERSION.source, 'g'), `$1${newBuild}$3`);
    }

    return updatedContent;
  }

  /**
   * Lib - Native Version - Scan Strict.
   *
   * Finds every active versionName or MARKETING_VERSION setting, skipping comments.
   * Any setting Nova cannot rewrite safely returns a refusal instead of a partial list.
   *
   * @param {Lib_NativeVersion_Runner_ScanStrict_VersionFile} versionFile - Version file.
   *
   * @returns {Lib_NativeVersion_Runner_ScanStrict_Returns}
   *
   * @since 0.60.0
   */
  public static scanStrict(versionFile: Lib_NativeVersion_Runner_ScanStrict_VersionFile): Lib_NativeVersion_Runner_ScanStrict_Returns {
    if (versionFile['platform'] === 'android') {
      return Runner.scanGradle(versionFile['content']);
    }

    if (versionFile['isXcodeGen'] === true) {
      return Runner.scanXcodeGen(versionFile['content']);
    }

    return Runner.scanPbxproj(versionFile['content']);
  }

  /**
   * Lib - Native Version - Apply Strict.
   *
   * Replaces only the value of each setting found by the strict scan and keeps its quotes.
   * A bare value that the new version would break is written quoted instead.
   *
   * @param {Lib_NativeVersion_Runner_ApplyStrict_VersionFile} versionFile - Version file.
   * @param {Lib_NativeVersion_Runner_ApplyStrict_Assignments} assignments - Assignments.
   * @param {Lib_NativeVersion_Runner_ApplyStrict_NewVersion}  newVersion  - New version.
   *
   * @returns {Lib_NativeVersion_Runner_ApplyStrict_Returns}
   *
   * @since 0.60.0
   */
  public static applyStrict(versionFile: Lib_NativeVersion_Runner_ApplyStrict_VersionFile, assignments: Lib_NativeVersion_Runner_ApplyStrict_Assignments, newVersion: Lib_NativeVersion_Runner_ApplyStrict_NewVersion): Lib_NativeVersion_Runner_ApplyStrict_Returns {
    const sortedAssignments: Lib_NativeVersion_Runner_ApplyStrict_SortedAssignments = [...assignments].sort((left, right) => right['start'] - left['start']);
    let updatedContent: Lib_NativeVersion_Runner_ApplyStrict_UpdatedContent = versionFile['content'];

    for (const assignment of sortedAssignments) {
      let replacement: Lib_NativeVersion_Runner_ApplyStrict_Replacement = newVersion;

      if (
        assignment['quote'] === ''
        && (
          (
            versionFile['platform'] === 'apple'
            && versionFile['isXcodeGen'] === false
            && LIB_REGEX_NATIVE_PBXPROJ_BARE_VALUE.test(newVersion) === false
          )
          || (
            versionFile['isXcodeGen'] === true
            && LIB_REGEX_NATIVE_YAML_NUMBER_LIKE.test(newVersion) === true
          )
        )
      ) {
        replacement = `"${newVersion}"`;
      }

      updatedContent = `${updatedContent.slice(0, assignment['start'])}${replacement}${updatedContent.slice(assignment['end'])}`;
    }

    return updatedContent;
  }

  /**
   * Lib - Native Version - Scan Gradle.
   *
   * Accepts a versionName only as a whole-line literal directly inside "defaultConfig". Flavor
   * and build type overrides, expressions, templates, and one-line blocks are refused.
   *
   * @param {Lib_NativeVersion_Runner_ScanGradle_Content} content - Content.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_ScanGradle_Returns}
   *
   * @since 0.60.0
   */
  private static scanGradle(content: Lib_NativeVersion_Runner_ScanGradle_Content): Lib_NativeVersion_Runner_ScanGradle_Returns {
    const masked: Lib_NativeVersion_Runner_ScanGradle_Masked = Runner.maskSource(content, 'gradle');
    const assignments: Lib_NativeVersion_Runner_ScanGradle_Assignments = [];
    const stack: Lib_NativeVersion_Runner_ScanGradle_Stack = [];
    let index: Lib_NativeVersion_Runner_ScanGradle_Index = 0;

    while (index < masked['code'].length) {
      const character: Lib_NativeVersion_Runner_ScanGradle_Character = masked['code'][index] ?? '';

      if (character === '{') {
        stack.push(Runner.blockName(masked['code'], index));

        index += 1;

        continue;
      }

      if (character === '}') {
        stack.pop();

        index += 1;

        continue;
      }

      if (
        LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER.test(character) === false
        || LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER.test(masked['code'][index - 1] ?? '') === true
      ) {
        index += 1;

        continue;
      }

      let identifierEnd: Lib_NativeVersion_Runner_ScanGradle_IdentifierEnd = index;

      while (LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER.test(masked['code'][identifierEnd] ?? '') === true) {
        identifierEnd += 1;
      }

      const identifier: Lib_NativeVersion_Runner_ScanGradle_Identifier = masked['code'].slice(index, identifierEnd);

      // A suffix only decorates the defaultConfig version, so it is the one related name left alone.
      if (identifier.toLowerCase().includes('versionname') === false || identifier === 'versionNameSuffix') {
        index = identifierEnd;

        continue;
      }

      if (identifier !== 'versionName') {
        return {
          assignments: [],
          refusal: `uses "${identifier}", which Nova cannot rewrite safely.`,
        };
      }

      const innermost: Lib_NativeVersion_Runner_ScanGradle_Innermost = stack[stack.length - 1] ?? '';

      if (innermost !== 'defaultConfig') {
        const blockLabel: Lib_NativeVersion_Runner_ScanGradle_BlockLabel = (innermost !== '') ? `"${innermost}"` : 'the top level';

        return {
          assignments: [],
          refusal: `sets versionName inside ${blockLabel} instead of directly inside "defaultConfig", which would override the synced version.`,
        };
      }

      const line: Lib_NativeVersion_Runner_ScanGradle_Line = Runner.lineAt(masked['text'], index);
      const lineMatch: Lib_NativeVersion_Runner_ScanGradle_LineMatch = line['text'].match(LIB_REGEX_NATIVE_GRADLE_VERSION_NAME_LINE);

      if (lineMatch === null || lineMatch[2] !== lineMatch[4]) {
        return {
          assignments: [],
          refusal: `sets versionName on line ${line['number']} in a form Nova cannot rewrite safely. Use a quoted literal on its own line, such as versionName = "1.2.3".`,
        };
      }

      const value: Lib_NativeVersion_Runner_ScanGradle_Value = lineMatch[3] ?? '';

      if (LIB_REGEX_NATIVE_PLAIN_VERSION.test(value) === false) {
        return {
          assignments: [],
          refusal: `sets versionName on line ${line['number']} to "${value}", which is not a plain version.`,
        };
      }

      assignments.push({
        start: line['start'] + (lineMatch[1] ?? '').length + (lineMatch[2] ?? '').length,
        end: line['start'] + (lineMatch[1] ?? '').length + (lineMatch[2] ?? '').length + value.length,
        value,
        quote: lineMatch[2] ?? '',
      });

      index = identifierEnd;
    }

    return {
      assignments,
      refusal: undefined,
    };
  }

  /**
   * Lib - Native Version - Scan Xcode Gen.
   *
   * Accepts MARKETING_VERSION only as a block mapping on its own line with a plain value.
   * Flow mappings, multi-key lines, and variables are refused; references are skipped.
   *
   * @param {Lib_NativeVersion_Runner_ScanXcodeGen_Content} content - Content.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_ScanXcodeGen_Returns}
   *
   * @since 0.60.0
   */
  private static scanXcodeGen(content: Lib_NativeVersion_Runner_ScanXcodeGen_Content): Lib_NativeVersion_Runner_ScanXcodeGen_Returns {
    const masked: Lib_NativeVersion_Runner_ScanXcodeGen_Masked = Runner.maskYaml(content);
    const assignments: Lib_NativeVersion_Runner_ScanXcodeGen_Assignments = [];

    if (masked['isComplete'] === false) {
      return {
        assignments: [],
        refusal: 'has a quoted value that never closes, so Nova cannot tell settings from text.',
      };
    }

    for (const settingIndex of Runner.findSettings(masked['text'], 'MARKETING_VERSION')) {
      // A name inside a quoted scalar is text, unless the quoted string is itself the key.
      if (masked['code'][settingIndex] === ' ') {
        if (Runner.isQuotedKey(masked, settingIndex, ':') === true) {
          return {
            assignments: [],
            refusal: `sets MARKETING_VERSION through a quoted key on line ${Runner.lineAt(masked['text'], settingIndex)['number']}, which Nova cannot rewrite safely.`,
          };
        }

        continue;
      }

      const line: Lib_NativeVersion_Runner_ScanXcodeGen_Line = Runner.lineAt(masked['text'], settingIndex);
      const lineMatch: Lib_NativeVersion_Runner_ScanXcodeGen_LineMatch = line['text'].match(LIB_REGEX_NATIVE_XCODEGEN_MARKETING_VERSION_LINE);

      if (lineMatch === null || lineMatch[2] !== lineMatch[4]) {
        return {
          assignments: [],
          refusal: `sets MARKETING_VERSION on line ${line['number']} in a form Nova cannot rewrite safely. Use a block mapping on its own line, such as MARKETING_VERSION: "1.2.3".`,
        };
      }

      const value: Lib_NativeVersion_Runner_ScanXcodeGen_Value = lineMatch[3] ?? '';

      if (LIB_REGEX_NATIVE_PLAIN_VERSION.test(value) === false) {
        return {
          assignments: [],
          refusal: `sets MARKETING_VERSION on line ${line['number']} to "${value}", which is not a plain version.`,
        };
      }

      assignments.push({
        start: line['start'] + (lineMatch[1] ?? '').length + (lineMatch[2] ?? '').length,
        end: line['start'] + (lineMatch[1] ?? '').length + (lineMatch[2] ?? '').length + value.length,
        value,
        quote: lineMatch[2] ?? '',
      });
    }

    return {
      assignments,
      refusal: undefined,
    };
  }

  /**
   * Lib - Native Version - Scan Pbxproj.
   *
   * Accepts MARKETING_VERSION only as a bare or double-quoted plain version. Conditional
   * settings and variables such as $(APP_VERSION) are refused; references are skipped.
   *
   * @param {Lib_NativeVersion_Runner_ScanPbxproj_Content} content - Content.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_ScanPbxproj_Returns}
   *
   * @since 0.60.0
   */
  private static scanPbxproj(content: Lib_NativeVersion_Runner_ScanPbxproj_Content): Lib_NativeVersion_Runner_ScanPbxproj_Returns {
    const masked: Lib_NativeVersion_Runner_ScanPbxproj_Masked = Runner.maskSource(content, 'pbxproj');
    const assignments: Lib_NativeVersion_Runner_ScanPbxproj_Assignments = [];

    if (masked['isComplete'] === false) {
      return {
        assignments: [],
        refusal: 'has a string or comment that never closes, so Nova cannot tell settings from text.',
      };
    }

    for (const settingIndex of Runner.findSettings(masked['text'], 'MARKETING_VERSION')) {
      const lineNumber: Lib_NativeVersion_Runner_ScanPbxproj_LineNumber = Runner.lineAt(masked['text'], settingIndex)['number'];

      // A name inside a quoted string is text, unless the string is itself the key, such as a conditional setting.
      if (masked['code'][settingIndex] === ' ') {
        if (Runner.isQuotedKey(masked, settingIndex, '=') === true) {
          return {
            assignments: [],
            refusal: `sets MARKETING_VERSION through a quoted or conditional key on line ${lineNumber}, which Nova cannot rewrite safely.`,
          };
        }

        continue;
      }

      const previousToken: Lib_NativeVersion_Runner_ScanPbxproj_PreviousToken = Runner.previousToken(masked['code'], settingIndex);

      // A bare name after "=" is a value that reads the setting, not an assignment.
      if (previousToken === '=') {
        continue;
      }

      if (
        previousToken !== '{'
        && previousToken !== ';'
        && previousToken !== ''
      ) {
        return {
          assignments: [],
          refusal: `mentions MARKETING_VERSION on line ${lineNumber} in a place Nova cannot classify safely.`,
        };
      }

      const settingMatch: Lib_NativeVersion_Runner_ScanPbxproj_SettingMatch = masked['text'].slice(settingIndex).match(LIB_REGEX_NATIVE_PBXPROJ_MARKETING_VERSION_ASSIGNMENT);

      if (settingMatch === null || settingMatch[2] !== settingMatch[4]) {
        return {
          assignments: [],
          refusal: `sets MARKETING_VERSION on line ${lineNumber} in a form Nova cannot rewrite safely.`,
        };
      }

      const value: Lib_NativeVersion_Runner_ScanPbxproj_Value = settingMatch[3] ?? '';

      if (LIB_REGEX_NATIVE_PLAIN_VERSION.test(value) === false) {
        return {
          assignments: [],
          refusal: `sets MARKETING_VERSION on line ${lineNumber} to "${value}", which is not a plain version.`,
        };
      }

      assignments.push({
        start: settingIndex + (settingMatch[1] ?? '').length + (settingMatch[2] ?? '').length,
        end: settingIndex + (settingMatch[1] ?? '').length + (settingMatch[2] ?? '').length + value.length,
        value,
        quote: settingMatch[2] ?? '',
      });
    }

    return {
      assignments,
      refusal: undefined,
    };
  }

  /**
   * Lib - Native Version - Find Settings.
   *
   * Lists where a whole setting name appears, skipping "$(NAME)" and "${NAME}" references,
   * which read the setting instead of assigning it.
   *
   * @param {Lib_NativeVersion_Runner_FindSettings_Content} content - Content.
   * @param {Lib_NativeVersion_Runner_FindSettings_Setting} setting - Setting.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_FindSettings_Returns}
   *
   * @since 0.60.0
   */
  private static findSettings(content: Lib_NativeVersion_Runner_FindSettings_Content, setting: Lib_NativeVersion_Runner_FindSettings_Setting): Lib_NativeVersion_Runner_FindSettings_Returns {
    const settingIndexes: Lib_NativeVersion_Runner_FindSettings_SettingIndexes = [];
    let index: Lib_NativeVersion_Runner_FindSettings_Index = content.indexOf(setting);

    while (index !== -1) {
      const previousCharacter: Lib_NativeVersion_Runner_FindSettings_PreviousCharacter = content[index - 1] ?? '';
      const nextCharacter: Lib_NativeVersion_Runner_FindSettings_NextCharacter = content[index + setting.length] ?? '';
      const isReference: Lib_NativeVersion_Runner_FindSettings_IsReference = (
        content[index - 2] === '$'
        && (
          (
            previousCharacter === '('
            && nextCharacter === ')'
          )
          || (
            previousCharacter === '{'
            && nextCharacter === '}'
          )
        )
      );

      if (
        isReference === false
        && LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER.test(previousCharacter) === false
        && LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER.test(nextCharacter) === false
      ) {
        settingIndexes.push(index);
      }

      index = content.indexOf(setting, index + setting.length);
    }

    return settingIndexes;
  }

  /**
   * Lib - Native Version - Line At.
   *
   * Returns the line holding an index, with its start offset and 1-based number,
   * so scanners can match a whole line and point refusals at it.
   *
   * @param {Lib_NativeVersion_Runner_LineAt_Content} content - Content.
   * @param {Lib_NativeVersion_Runner_LineAt_Index}   index   - Index.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_LineAt_Returns}
   *
   * @since 0.60.0
   */
  private static lineAt(content: Lib_NativeVersion_Runner_LineAt_Content, index: Lib_NativeVersion_Runner_LineAt_Index): Lib_NativeVersion_Runner_LineAt_Returns {
    const lineStart: Lib_NativeVersion_Runner_LineAt_LineStart = content.lastIndexOf('\n', index - 1) + 1;
    const lineEnd: Lib_NativeVersion_Runner_LineAt_LineEnd = (content.indexOf('\n', index) === -1) ? content.length : content.indexOf('\n', index);

    return {
      text: content.slice(lineStart, lineEnd),
      start: lineStart,
      number: content.slice(0, lineStart).split('\n').length,
    };
  }

  /**
   * Lib - Native Version - Block Name.
   *
   * Names the block a brace opens, such as "defaultConfig" or "create" for create("free"),
   * by reading the identifier before it and skipping one argument list.
   *
   * @param {Lib_NativeVersion_Runner_BlockName_Code}       code       - Code.
   * @param {Lib_NativeVersion_Runner_BlockName_BraceIndex} braceIndex - Brace index.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_BlockName_Returns}
   *
   * @since 0.60.0
   */
  private static blockName(code: Lib_NativeVersion_Runner_BlockName_Code, braceIndex: Lib_NativeVersion_Runner_BlockName_BraceIndex): Lib_NativeVersion_Runner_BlockName_Returns {
    let cursor: Lib_NativeVersion_Runner_BlockName_Cursor = braceIndex - 1;

    while (cursor >= 0 && (code[cursor] ?? '').trim() === '') {
      cursor -= 1;
    }

    if (code[cursor] === ')') {
      let depth: Lib_NativeVersion_Runner_BlockName_Depth = 0;

      while (cursor >= 0) {
        if (code[cursor] === ')') {
          depth += 1;
        } else if (code[cursor] === '(') {
          depth -= 1;
        }

        if (depth === 0) {
          break;
        }

        cursor -= 1;
      }

      cursor -= 1;

      while (cursor >= 0 && (code[cursor] ?? '').trim() === '') {
        cursor -= 1;
      }
    }

    const blockEnd: Lib_NativeVersion_Runner_BlockName_BlockEnd = cursor + 1;

    while (cursor >= 0 && LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER.test(code[cursor] ?? '') === true) {
      cursor -= 1;
    }

    return code.slice(cursor + 1, blockEnd);
  }

  /**
   * Lib - Native Version - Mask Source.
   *
   * Blanks comments in a Gradle or Xcode project file without moving any offset. The code copy
   * also blanks string contents, so names inside strings are never read as settings.
   *
   * @param {Lib_NativeVersion_Runner_MaskSource_Content} content - Content.
   * @param {Lib_NativeVersion_Runner_MaskSource_Syntax}  syntax  - Syntax.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_MaskSource_Returns}
   *
   * @since 0.60.0
   */
  private static maskSource(content: Lib_NativeVersion_Runner_MaskSource_Content, syntax: Lib_NativeVersion_Runner_MaskSource_Syntax): Lib_NativeVersion_Runner_MaskSource_Returns {
    const characters: Lib_NativeVersion_Runner_MaskSource_Characters = content.split('');
    const codeCharacters: Lib_NativeVersion_Runner_MaskSource_CodeCharacters = content.split('');
    const isGradle: Lib_NativeVersion_Runner_MaskSource_IsGradle = syntax === 'gradle';
    let isComplete: Lib_NativeVersion_Runner_MaskSource_IsComplete = true;
    let index: Lib_NativeVersion_Runner_MaskSource_Index = 0;

    while (index < content.length) {
      const character: Lib_NativeVersion_Runner_MaskSource_Character = content[index] ?? '';
      const pair: Lib_NativeVersion_Runner_MaskSource_Pair = content.slice(index, index + 2);

      if (isGradle === true && pair === '//') {
        const lineEnd: Lib_NativeVersion_Runner_MaskSource_LineEnd = (content.indexOf('\n', index) === -1) ? content.length : content.indexOf('\n', index);

        characters.splice(index, lineEnd - index, ...Runner.blankText(content.slice(index, lineEnd)));

        codeCharacters.splice(index, lineEnd - index, ...Runner.blankText(content.slice(index, lineEnd)));

        index = lineEnd;

        continue;
      }

      if (pair === '/*') {
        const commentClose: Lib_NativeVersion_Runner_MaskSource_CommentClose = content.indexOf('*/', index + 2);
        const commentEnd: Lib_NativeVersion_Runner_MaskSource_CommentEnd = (commentClose === -1) ? content.length : commentClose + 2;

        if (commentClose === -1) {
          isComplete = false;
        }

        characters.splice(index, commentEnd - index, ...Runner.blankText(content.slice(index, commentEnd)));

        codeCharacters.splice(index, commentEnd - index, ...Runner.blankText(content.slice(index, commentEnd)));

        index = commentEnd;

        continue;
      }

      const isQuote: Lib_NativeVersion_Runner_MaskSource_IsQuote = (
        character === '"'
        || (
          isGradle === true
          && character === '\''
        )
      );

      if (isQuote === false) {
        index += 1;

        continue;
      }

      const triple: Lib_NativeVersion_Runner_MaskSource_Triple = character.repeat(3);

      if (isGradle === true && content.startsWith(triple, index) === true) {
        const tripleClose: Lib_NativeVersion_Runner_MaskSource_TripleClose = content.indexOf(triple, index + 3);
        const tripleEnd: Lib_NativeVersion_Runner_MaskSource_TripleEnd = (tripleClose === -1) ? content.length : tripleClose;

        if (tripleClose === -1) {
          isComplete = false;
        }

        codeCharacters.splice(index + 3, tripleEnd - index - 3, ...Runner.blankText(content.slice(index + 3, tripleEnd)));

        index = tripleEnd + 3;

        continue;
      }

      let cursor: Lib_NativeVersion_Runner_MaskSource_Cursor = index + 1;

      // Gradle strings end at the line, while Xcode project strings may span lines.
      while (
        cursor < content.length
        && content[cursor] !== character
        && (
          isGradle === false
          || content[cursor] !== '\n'
        )
      ) {
        cursor += (content[cursor] === '\\') ? 2 : 1;
      }

      const stringEnd: Lib_NativeVersion_Runner_MaskSource_StringEnd = Math.min(cursor, content.length);

      if (stringEnd === content.length) {
        isComplete = false;
      }

      codeCharacters.splice(index + 1, stringEnd - index - 1, ...Runner.blankText(content.slice(index + 1, stringEnd)));

      index = cursor + 1;
    }

    return {
      text: characters.join(''),
      code: codeCharacters.join(''),
      isComplete,
    };
  }

  /**
   * Lib - Native Version - Mask Yaml.
   *
   * Blanks YAML comments and block scalar bodies without moving any offset. The code copy also
   * blanks quoted scalars, even across lines, so text inside values is never read as a key.
   *
   * @param {Lib_NativeVersion_Runner_MaskYaml_Content} content - Content.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_MaskYaml_Returns}
   *
   * @since 0.60.0
   */
  private static maskYaml(content: Lib_NativeVersion_Runner_MaskYaml_Content): Lib_NativeVersion_Runner_MaskYaml_Returns {
    const characters: Lib_NativeVersion_Runner_MaskYaml_Characters = content.split('');
    const codeCharacters: Lib_NativeVersion_Runner_MaskYaml_CodeCharacters = content.split('');
    let quote: Lib_NativeVersion_Runner_MaskYaml_Quote = '';
    let blockThreshold: Lib_NativeVersion_Runner_MaskYaml_BlockThreshold = -1;
    let lineStart: Lib_NativeVersion_Runner_MaskYaml_LineStart = 0;

    while (lineStart < content.length) {
      const lineEnd: Lib_NativeVersion_Runner_MaskYaml_LineEnd = (content.indexOf('\n', lineStart) === -1) ? content.length : content.indexOf('\n', lineStart);
      const line: Lib_NativeVersion_Runner_MaskYaml_Line = content.slice(lineStart, lineEnd);
      const indent: Lib_NativeVersion_Runner_MaskYaml_Indent = line.length - line.trimStart().length;

      // A block scalar body runs while lines are blank or indented past its parent node.
      if (
        blockThreshold !== -1
        && (
          line.trim() === ''
          || indent > blockThreshold
        )
      ) {
        characters.splice(lineStart, lineEnd - lineStart, ...Runner.blankText(line));

        codeCharacters.splice(lineStart, lineEnd - lineStart, ...Runner.blankText(line));

        lineStart = lineEnd + 1;

        continue;
      }

      blockThreshold = -1;

      let index: Lib_NativeVersion_Runner_MaskYaml_Index = lineStart;

      while (index < lineEnd) {
        const character: Lib_NativeVersion_Runner_MaskYaml_Character = content[index] ?? '';
        const previousCharacter: Lib_NativeVersion_Runner_MaskYaml_PreviousCharacter = content[index - 1] ?? '\n';
        const isTokenStart: Lib_NativeVersion_Runner_MaskYaml_IsTokenStart = previousCharacter.trim() === '' || '[{,'.includes(previousCharacter) === true;

        if (quote !== '') {
          const isEscape: Lib_NativeVersion_Runner_MaskYaml_IsEscape = (
            (
              quote === '"'
              && character === '\\'
            )
            || (
              quote === '\''
              && character === '\''
              && content[index + 1] === '\''
            )
          );

          if (isEscape === true) {
            codeCharacters.splice(index, 2, ...Runner.blankText(content.slice(index, index + 2)));

            index += 2;

            continue;
          }

          if (character === quote) {
            quote = '';
          } else {
            codeCharacters.splice(index, 1, ' ');
          }

          index += 1;

          continue;
        }

        if (
          isTokenStart === true
          && (
            character === '"'
            || character === '\''
          )
        ) {
          quote = character;
        } else if (character === '#' && isTokenStart === true) {
          characters.splice(index, lineEnd - index, ...Runner.blankText(content.slice(index, lineEnd)));

          codeCharacters.splice(index, lineEnd - index, ...Runner.blankText(content.slice(index, lineEnd)));

          break;
        }

        index += 1;
      }

      const codeLine: Lib_NativeVersion_Runner_MaskYaml_CodeLine = codeCharacters.slice(lineStart, lineEnd).join('').trimEnd();

      if (quote === '' && LIB_REGEX_NATIVE_YAML_BLOCK_SCALAR_HEADER.test(codeLine) === true) {
        const prefixMatch: Lib_NativeVersion_Runner_MaskYaml_PrefixMatch = codeLine.match(LIB_REGEX_NATIVE_YAML_SEQUENCE_PREFIX);
        const sequencePrefix: Lib_NativeVersion_Runner_MaskYaml_SequencePrefix = (prefixMatch === null) ? '' : prefixMatch[0];
        const isEntryScalar: Lib_NativeVersion_Runner_MaskYaml_IsEntryScalar = sequencePrefix.includes('-') === true && codeLine.slice(sequencePrefix.length).includes(': ') === false;

        // A scalar that is itself a sequence entry belongs to its dash; otherwise it belongs to its key.
        blockThreshold = (isEntryScalar === true) ? sequencePrefix.lastIndexOf('-') : sequencePrefix.length;
      }

      lineStart = lineEnd + 1;
    }

    return {
      text: characters.join(''),
      code: codeCharacters.join(''),
      isComplete: quote === '',
    };
  }

  /**
   * Lib - Native Version - Is Quoted Key.
   *
   * Tells whether a setting name found inside a quoted string opens that string and the
   * string is followed by the key separator, which makes it a quoted or conditional key.
   *
   * @param {Lib_NativeVersion_Runner_IsQuotedKey_Masked}    masked    - Masked.
   * @param {Lib_NativeVersion_Runner_IsQuotedKey_Index}     index     - Index.
   * @param {Lib_NativeVersion_Runner_IsQuotedKey_Separator} separator - Separator.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_IsQuotedKey_Returns}
   *
   * @since 0.60.0
   */
  private static isQuotedKey(masked: Lib_NativeVersion_Runner_IsQuotedKey_Masked, index: Lib_NativeVersion_Runner_IsQuotedKey_Index, separator: Lib_NativeVersion_Runner_IsQuotedKey_Separator): Lib_NativeVersion_Runner_IsQuotedKey_Returns {
    const opening: Lib_NativeVersion_Runner_IsQuotedKey_Opening = masked['code'][index - 1] ?? '';

    if (opening !== '"' && opening !== '\'') {
      return false;
    }

    const closeIndex: Lib_NativeVersion_Runner_IsQuotedKey_CloseIndex = Runner.nextToken(masked['code'], index);
    const afterIndex: Lib_NativeVersion_Runner_IsQuotedKey_AfterIndex = Runner.nextToken(masked['code'], closeIndex + 1);

    return masked['code'][afterIndex] === separator;
  }

  /**
   * Lib - Native Version - Next Token.
   *
   * Returns the offset of the first character at or after an index
   * that is not whitespace, or the content length when none is left.
   *
   * @param {Lib_NativeVersion_Runner_NextToken_Code} code - Code.
   * @param {Lib_NativeVersion_Runner_NextToken_From} from - From.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_NextToken_Returns}
   *
   * @since 0.60.0
   */
  private static nextToken(code: Lib_NativeVersion_Runner_NextToken_Code, from: Lib_NativeVersion_Runner_NextToken_From): Lib_NativeVersion_Runner_NextToken_Returns {
    let cursor: Lib_NativeVersion_Runner_NextToken_Cursor = from;

    while (cursor < code.length && (code[cursor] ?? '').trim() === '') {
      cursor += 1;
    }

    return cursor;
  }

  /**
   * Lib - Native Version - Previous Token.
   *
   * Returns the last character before an index that is not
   * whitespace, or an empty string at the start of the content.
   *
   * @param {Lib_NativeVersion_Runner_PreviousToken_Code}   code   - Code.
   * @param {Lib_NativeVersion_Runner_PreviousToken_Before} before - Before.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_PreviousToken_Returns}
   *
   * @since 0.60.0
   */
  private static previousToken(code: Lib_NativeVersion_Runner_PreviousToken_Code, before: Lib_NativeVersion_Runner_PreviousToken_Before): Lib_NativeVersion_Runner_PreviousToken_Returns {
    let cursor: Lib_NativeVersion_Runner_PreviousToken_Cursor = before - 1;

    while (cursor >= 0 && (code[cursor] ?? '').trim() === '') {
      cursor -= 1;
    }

    return code[cursor] ?? '';
  }

  /**
   * Lib - Native Version - Blank Text.
   *
   * Returns the characters of the text as spaces while keeping
   * line breaks, so every offset and line number stays the same.
   *
   * @param {Lib_NativeVersion_Runner_BlankText_Text} text - Text.
   *
   * @private
   *
   * @returns {Lib_NativeVersion_Runner_BlankText_Returns}
   *
   * @since 0.60.0
   */
  private static blankText(text: Lib_NativeVersion_Runner_BlankText_Text): Lib_NativeVersion_Runner_BlankText_Returns {
    return text.split('').map((character) => ((character === '\n' || character === '\r') ? character : ' '));
  }
}
