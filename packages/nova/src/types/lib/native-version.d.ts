import type { Dirent } from 'node:fs';

import type {
  Shared_NativeVersionAssignments,
  Shared_NativeVersionFile,
  Shared_NativeVersionFiles,
  Shared_NativeVersionLine,
  Shared_NativeVersionMask,
  Shared_NativeVersionStrictScan,
} from '../shared.d.ts';

/**
 * Lib - Native Version - Apply Strict.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_ApplyStrict_VersionFile = Shared_NativeVersionFile;

export type Lib_NativeVersion_Runner_ApplyStrict_Assignments = Shared_NativeVersionAssignments;

export type Lib_NativeVersion_Runner_ApplyStrict_NewVersion = string;

export type Lib_NativeVersion_Runner_ApplyStrict_Returns = string;

export type Lib_NativeVersion_Runner_ApplyStrict_SortedAssignments = Shared_NativeVersionAssignments;

export type Lib_NativeVersion_Runner_ApplyStrict_UpdatedContent = string;

export type Lib_NativeVersion_Runner_ApplyStrict_Replacement = string;

/**
 * Lib - Native Version - Blank Text.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_BlankText_Text = string;

export type Lib_NativeVersion_Runner_BlankText_Returns = string[];

/**
 * Lib - Native Version - Block Name.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_BlockName_Code = string;

export type Lib_NativeVersion_Runner_BlockName_BraceIndex = number;

export type Lib_NativeVersion_Runner_BlockName_Returns = string;

export type Lib_NativeVersion_Runner_BlockName_Cursor = number;

export type Lib_NativeVersion_Runner_BlockName_Depth = number;

export type Lib_NativeVersion_Runner_BlockName_BlockEnd = number;

/**
 * Lib - Native Version - Find Settings.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_FindSettings_Content = string;

export type Lib_NativeVersion_Runner_FindSettings_Setting = string;

export type Lib_NativeVersion_Runner_FindSettings_Returns = number[];

export type Lib_NativeVersion_Runner_FindSettings_SettingIndexes = number[];

export type Lib_NativeVersion_Runner_FindSettings_Index = number;

export type Lib_NativeVersion_Runner_FindSettings_PreviousCharacter = string;

export type Lib_NativeVersion_Runner_FindSettings_NextCharacter = string;

export type Lib_NativeVersion_Runner_FindSettings_IsReference = boolean;

/**
 * Lib - Native Version - Is Quoted Key.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_IsQuotedKey_Masked = Shared_NativeVersionMask;

export type Lib_NativeVersion_Runner_IsQuotedKey_Index = number;

export type Lib_NativeVersion_Runner_IsQuotedKey_Separator = string;

export type Lib_NativeVersion_Runner_IsQuotedKey_Returns = boolean;

export type Lib_NativeVersion_Runner_IsQuotedKey_Opening = string;

export type Lib_NativeVersion_Runner_IsQuotedKey_CloseIndex = number;

export type Lib_NativeVersion_Runner_IsQuotedKey_AfterIndex = number;

/**
 * Lib - Native Version - Line At.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_LineAt_Content = string;

export type Lib_NativeVersion_Runner_LineAt_Index = number;

export type Lib_NativeVersion_Runner_LineAt_Returns = Shared_NativeVersionLine;

export type Lib_NativeVersion_Runner_LineAt_LineStart = number;

export type Lib_NativeVersion_Runner_LineAt_LineEnd = number;

/**
 * Lib - Native Version - Mask Source.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_MaskSource_Content = string;

export type Lib_NativeVersion_Runner_MaskSource_Syntax = 'gradle' | 'pbxproj';

export type Lib_NativeVersion_Runner_MaskSource_Returns = Shared_NativeVersionMask;

export type Lib_NativeVersion_Runner_MaskSource_Characters = string[];

export type Lib_NativeVersion_Runner_MaskSource_CodeCharacters = string[];

export type Lib_NativeVersion_Runner_MaskSource_IsGradle = boolean;

export type Lib_NativeVersion_Runner_MaskSource_IsComplete = boolean;

export type Lib_NativeVersion_Runner_MaskSource_Index = number;

export type Lib_NativeVersion_Runner_MaskSource_Character = string;

export type Lib_NativeVersion_Runner_MaskSource_Pair = string;

export type Lib_NativeVersion_Runner_MaskSource_LineEnd = number;

export type Lib_NativeVersion_Runner_MaskSource_CommentClose = number;

export type Lib_NativeVersion_Runner_MaskSource_CommentEnd = number;

export type Lib_NativeVersion_Runner_MaskSource_IsQuote = boolean;

export type Lib_NativeVersion_Runner_MaskSource_Triple = string;

export type Lib_NativeVersion_Runner_MaskSource_TripleClose = number;

export type Lib_NativeVersion_Runner_MaskSource_TripleEnd = number;

export type Lib_NativeVersion_Runner_MaskSource_Cursor = number;

export type Lib_NativeVersion_Runner_MaskSource_StringEnd = number;

/**
 * Lib - Native Version - Mask YAML.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_MaskYaml_Content = string;

export type Lib_NativeVersion_Runner_MaskYaml_Returns = Shared_NativeVersionMask;

export type Lib_NativeVersion_Runner_MaskYaml_Characters = string[];

export type Lib_NativeVersion_Runner_MaskYaml_CodeCharacters = string[];

export type Lib_NativeVersion_Runner_MaskYaml_Quote = string;

export type Lib_NativeVersion_Runner_MaskYaml_BlockThreshold = number;

export type Lib_NativeVersion_Runner_MaskYaml_LineStart = number;

export type Lib_NativeVersion_Runner_MaskYaml_LineEnd = number;

export type Lib_NativeVersion_Runner_MaskYaml_Line = string;

export type Lib_NativeVersion_Runner_MaskYaml_Indent = number;

export type Lib_NativeVersion_Runner_MaskYaml_Index = number;

export type Lib_NativeVersion_Runner_MaskYaml_Character = string;

export type Lib_NativeVersion_Runner_MaskYaml_PreviousCharacter = string;

export type Lib_NativeVersion_Runner_MaskYaml_IsTokenStart = boolean;

export type Lib_NativeVersion_Runner_MaskYaml_IsEscape = boolean;

export type Lib_NativeVersion_Runner_MaskYaml_CodeLine = string;

export type Lib_NativeVersion_Runner_MaskYaml_PrefixMatch = RegExpMatchArray | null;

export type Lib_NativeVersion_Runner_MaskYaml_SequencePrefix = string;

export type Lib_NativeVersion_Runner_MaskYaml_IsEntryScalar = boolean;

/**
 * Lib - Native Version - Next Token.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_NextToken_Code = string;

export type Lib_NativeVersion_Runner_NextToken_From = number;

export type Lib_NativeVersion_Runner_NextToken_Returns = number;

export type Lib_NativeVersion_Runner_NextToken_Cursor = number;

/**
 * Lib - Native Version - Previous Token.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_PreviousToken_Code = string;

export type Lib_NativeVersion_Runner_PreviousToken_Before = number;

export type Lib_NativeVersion_Runner_PreviousToken_Returns = string;

export type Lib_NativeVersion_Runner_PreviousToken_Cursor = number;

/**
 * Lib - Native Version - Read Android.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_ReadAndroid_Directory = string;

export type Lib_NativeVersion_Runner_ReadAndroid_Lookup = 'release' | 'migration';

export type Lib_NativeVersion_Runner_ReadAndroid_Returns = Promise<Shared_NativeVersionFiles>;

export type Lib_NativeVersion_Runner_ReadAndroid_VersionFilePaths = string[];

export type Lib_NativeVersion_Runner_ReadAndroid_VersionFiles = Shared_NativeVersionFiles;

export type Lib_NativeVersion_Runner_ReadAndroid_Content = string;

export type Lib_NativeVersion_Runner_ReadAndroid_Versions = string[];

export type Lib_NativeVersion_Runner_ReadAndroid_Builds = string[];

/**
 * Lib - Native Version - Read Apple.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_ReadApple_Directory = string;

export type Lib_NativeVersion_Runner_ReadApple_Lookup = 'release' | 'migration';

export type Lib_NativeVersion_Runner_ReadApple_Returns = Promise<Shared_NativeVersionFiles>;

export type Lib_NativeVersion_Runner_ReadApple_DirectoryEntries = Dirent[];

export type Lib_NativeVersion_Runner_ReadApple_XcodeGenPath = string;

export type Lib_NativeVersion_Runner_ReadApple_VersionFilePaths = string[];

export type Lib_NativeVersion_Runner_ReadApple_VersionFiles = Shared_NativeVersionFiles;

export type Lib_NativeVersion_Runner_ReadApple_HasXcodeGenProject = boolean;

export type Lib_NativeVersion_Runner_ReadApple_Content = string;

export type Lib_NativeVersion_Runner_ReadApple_IsXcodeGen = boolean;

export type Lib_NativeVersion_Runner_ReadApple_ValueIndex = number;

export type Lib_NativeVersion_Runner_ReadApple_MarketingPattern = RegExp;

export type Lib_NativeVersion_Runner_ReadApple_BuildPattern = RegExp;

export type Lib_NativeVersion_Runner_ReadApple_Versions = string[];

export type Lib_NativeVersion_Runner_ReadApple_Builds = string[];

/**
 * Lib - Native Version - Rewrite.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_Rewrite_VersionFile = Shared_NativeVersionFile;

export type Lib_NativeVersion_Runner_Rewrite_NewVersion = string;

export type Lib_NativeVersion_Runner_Rewrite_NewBuild = number | undefined;

export type Lib_NativeVersion_Runner_Rewrite_Returns = string;

export type Lib_NativeVersion_Runner_Rewrite_UpdatedContent = string;

/**
 * Lib - Native Version - Scan Gradle.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_ScanGradle_Content = string;

export type Lib_NativeVersion_Runner_ScanGradle_Returns = Shared_NativeVersionStrictScan;

export type Lib_NativeVersion_Runner_ScanGradle_Masked = Shared_NativeVersionMask;

export type Lib_NativeVersion_Runner_ScanGradle_Assignments = Shared_NativeVersionAssignments;

export type Lib_NativeVersion_Runner_ScanGradle_Stack = string[];

export type Lib_NativeVersion_Runner_ScanGradle_Index = number;

export type Lib_NativeVersion_Runner_ScanGradle_Character = string;

export type Lib_NativeVersion_Runner_ScanGradle_IdentifierEnd = number;

export type Lib_NativeVersion_Runner_ScanGradle_Identifier = string;

export type Lib_NativeVersion_Runner_ScanGradle_Innermost = string;

export type Lib_NativeVersion_Runner_ScanGradle_BlockLabel = string;

export type Lib_NativeVersion_Runner_ScanGradle_Line = Shared_NativeVersionLine;

export type Lib_NativeVersion_Runner_ScanGradle_LineMatch = RegExpMatchArray | null;

export type Lib_NativeVersion_Runner_ScanGradle_Value = string;

/**
 * Lib - Native Version - Scan Pbxproj.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_ScanPbxproj_Content = string;

export type Lib_NativeVersion_Runner_ScanPbxproj_Returns = Shared_NativeVersionStrictScan;

export type Lib_NativeVersion_Runner_ScanPbxproj_Masked = Shared_NativeVersionMask;

export type Lib_NativeVersion_Runner_ScanPbxproj_Assignments = Shared_NativeVersionAssignments;

export type Lib_NativeVersion_Runner_ScanPbxproj_LineNumber = number;

export type Lib_NativeVersion_Runner_ScanPbxproj_PreviousToken = string;

export type Lib_NativeVersion_Runner_ScanPbxproj_SettingMatch = RegExpMatchArray | null;

export type Lib_NativeVersion_Runner_ScanPbxproj_Value = string;

/**
 * Lib - Native Version - Scan Strict.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_ScanStrict_VersionFile = Shared_NativeVersionFile;

export type Lib_NativeVersion_Runner_ScanStrict_Returns = Shared_NativeVersionStrictScan;

/**
 * Lib - Native Version - Scan XcodeGen.
 *
 * @since 0.60.0
 */
export type Lib_NativeVersion_Runner_ScanXcodeGen_Content = string;

export type Lib_NativeVersion_Runner_ScanXcodeGen_Returns = Shared_NativeVersionStrictScan;

export type Lib_NativeVersion_Runner_ScanXcodeGen_Masked = Shared_NativeVersionMask;

export type Lib_NativeVersion_Runner_ScanXcodeGen_Assignments = Shared_NativeVersionAssignments;

export type Lib_NativeVersion_Runner_ScanXcodeGen_Line = Shared_NativeVersionLine;

export type Lib_NativeVersion_Runner_ScanXcodeGen_LineMatch = RegExpMatchArray | null;

export type Lib_NativeVersion_Runner_ScanXcodeGen_Value = string;
