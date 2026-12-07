import type { ChildProcessByStdio } from 'node:child_process';
import type {
  Dirent,
  Stats,
} from 'node:fs';
import type { Readable } from 'node:stream';

import type {
  Shared_XcodeToolsArchiveOptions,
  Shared_XcodeToolsBundleVersions,
  Shared_XcodeToolsExportSettings,
  Shared_XcodeToolsRunOptions,
  Shared_XcodeToolsRunResult,
  Shared_XcodeToolsSigning,
  Shared_XcodeToolsUploadOptions,
} from '../shared.d.ts';

/**
 * Lib - Xcode Tools.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_OutputTailLineCount = number;

/**
 * Lib - Xcode Tools - Runner - Altool Environment.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_AltoolEnvironment_Signing = Shared_XcodeToolsSigning;

export type Lib_XcodeTools_Runner_AltoolEnvironment_Returns = Record<string, string>;

/**
 * Lib - Xcode Tools - Runner - Archive.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_Archive_Options = Shared_XcodeToolsArchiveOptions;

export type Lib_XcodeTools_Runner_Archive_Returns = Promise<void>;

/**
 * Lib - Xcode Tools - Runner - Attribute Value.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_AttributeValue_Tag = string;

export type Lib_XcodeTools_Runner_AttributeValue_Name = string;

export type Lib_XcodeTools_Runner_AttributeValue_Returns = string | undefined;

export type Lib_XcodeTools_Runner_AttributeValue_PaddedTag = string;

export type Lib_XcodeTools_Runner_AttributeValue_Marker = string;

export type Lib_XcodeTools_Runner_AttributeValue_Start = number;

export type Lib_XcodeTools_Runner_AttributeValue_ValueStart = number;

export type Lib_XcodeTools_Runner_AttributeValue_ValueEnd = number;

/**
 * Lib - Xcode Tools - Runner - Authentication Arguments.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_AuthenticationArguments_Signing = Shared_XcodeToolsSigning;

export type Lib_XcodeTools_Runner_AuthenticationArguments_Returns = string[];

/**
 * Lib - Xcode Tools - Runner - Bundle Versions.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_BundleVersions_Info = Record<string, unknown>;

export type Lib_XcodeTools_Runner_BundleVersions_BinaryPath = string;

export type Lib_XcodeTools_Runner_BundleVersions_Returns = Shared_XcodeToolsBundleVersions;

export type Lib_XcodeTools_Runner_BundleVersions_Version = unknown;

export type Lib_XcodeTools_Runner_BundleVersions_BuildNumber = unknown;

/**
 * Lib - Xcode Tools - Runner - Export Archive.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_ExportArchive_ArchivePath = string;

export type Lib_XcodeTools_Runner_ExportArchive_ExportPath = string;

export type Lib_XcodeTools_Runner_ExportArchive_Signing = Shared_XcodeToolsSigning;

export type Lib_XcodeTools_Runner_ExportArchive_ExportSettings = Shared_XcodeToolsExportSettings;

export type Lib_XcodeTools_Runner_ExportArchive_Returns = Promise<string>;

export type Lib_XcodeTools_Runner_ExportArchive_ExportOptionsPath = string;

export type Lib_XcodeTools_Runner_ExportArchive_SigningLines = string[];

export type Lib_XcodeTools_Runner_ExportArchive_ExportOptions = string;

export type Lib_XcodeTools_Runner_ExportArchive_ExportPathStats = Stats | undefined;

export type Lib_XcodeTools_Runner_ExportArchive_ExportOptionsStats = Stats | undefined;

/**
 * Lib - Xcode Tools - Runner - Find Exported Binary.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_FindExportedBinary_ExportPath = string;

export type Lib_XcodeTools_Runner_FindExportedBinary_Returns = Promise<string>;

export type Lib_XcodeTools_Runner_FindExportedBinary_Entries = Dirent[];

export type Lib_XcodeTools_Runner_FindExportedBinary_Binaries = string[];

export type Lib_XcodeTools_Runner_FindExportedBinary_Binary = string | undefined;

/**
 * Lib - Xcode Tools - Runner - Generate Project.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_GenerateProject_WorkspacePath = string;

export type Lib_XcodeTools_Runner_GenerateProject_Returns = Promise<void>;

/**
 * Lib - Xcode Tools - Runner - Package Info Versions.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_PackageInfoVersions_PackageInfo = string;

export type Lib_XcodeTools_Runner_PackageInfoVersions_Returns = Shared_XcodeToolsBundleVersions | undefined;

export type Lib_XcodeTools_Runner_PackageInfoVersions_BundleTags = string[];

export type Lib_XcodeTools_Runner_PackageInfoVersions_Version = string | undefined;

export type Lib_XcodeTools_Runner_PackageInfoVersions_BuildNumber = string | undefined;

/**
 * Lib - Xcode Tools - Runner - Read Bundle Versions.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_ReadBundleVersions_BinaryPath = string;

export type Lib_XcodeTools_Runner_ReadBundleVersions_Returns = Promise<Shared_XcodeToolsBundleVersions | undefined>;

export type Lib_XcodeTools_Runner_ReadBundleVersions_ArchiveInfo = Record<string, unknown>;

export type Lib_XcodeTools_Runner_ReadBundleVersions_WorkDirectory = string;

export type Lib_XcodeTools_Runner_ReadBundleVersions_Listing = Shared_XcodeToolsRunResult;

export type Lib_XcodeTools_Runner_ReadBundleVersions_InfoEntry = string | undefined;

export type Lib_XcodeTools_Runner_ReadBundleVersions_ExpandedPath = string;

export type Lib_XcodeTools_Runner_ReadBundleVersions_ExpandedEntries = Dirent[];

export type Lib_XcodeTools_Runner_ReadBundleVersions_PackageInfoPaths = string[];

export type Lib_XcodeTools_Runner_ReadBundleVersions_PackageInfo = string;

export type Lib_XcodeTools_Runner_ReadBundleVersions_PackageVersions = Shared_XcodeToolsBundleVersions | undefined;

/**
 * Lib - Xcode Tools - Runner - Read Plist.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_ReadPlist_PlistPath = string;

export type Lib_XcodeTools_Runner_ReadPlist_Returns = Promise<Record<string, unknown>>;

export type Lib_XcodeTools_Runner_ReadPlist_Result = Shared_XcodeToolsRunResult;

/**
 * Lib - Xcode Tools - Runner - Record Lines.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_RecordLines_Text = string;

export type Lib_XcodeTools_Runner_RecordLines_OutputTail = string[];

export type Lib_XcodeTools_Runner_RecordLines_Returns = string;

export type Lib_XcodeTools_Runner_RecordLines_Lines = string[];

export type Lib_XcodeTools_Runner_RecordLines_Remainder = string;

export type Lib_XcodeTools_Runner_RecordLines_TrimmedLine = string;

/**
 * Lib - Xcode Tools - Runner - Run.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_Run_Command = string;

export type Lib_XcodeTools_Runner_Run_CommandArguments = string[];

export type Lib_XcodeTools_Runner_Run_Options = Shared_XcodeToolsRunOptions;

export type Lib_XcodeTools_Runner_Run_Returns = Promise<Shared_XcodeToolsRunResult>;

export type Lib_XcodeTools_Runner_Run_OutputTail = string[];

export type Lib_XcodeTools_Runner_Run_StdoutChunks = string[];

export type Lib_XcodeTools_Runner_Run_StdoutPartial = string;

export type Lib_XcodeTools_Runner_Run_StderrPartial = string;

export type Lib_XcodeTools_Runner_Run_Child = ChildProcessByStdio<null, Readable, Readable>;

/**
 * Lib - Xcode Tools - Runner - Run - Close.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_Run_Close_ExitCode = number;

/**
 * Lib - Xcode Tools - Runner - Run - Data.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_Run_Data_Returns = void;

/**
 * Lib - Xcode Tools - Runner - Run - Error.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_Run_Error_Returns = void;

/**
 * Lib - Xcode Tools - Runner - Run Tool.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_RunTool_Command = string;

export type Lib_XcodeTools_Runner_RunTool_CommandArguments = string[];

export type Lib_XcodeTools_Runner_RunTool_Label = string;

export type Lib_XcodeTools_Runner_RunTool_Options = Shared_XcodeToolsRunOptions;

export type Lib_XcodeTools_Runner_RunTool_Returns = Promise<Shared_XcodeToolsRunResult>;

export type Lib_XcodeTools_Runner_RunTool_Result = Shared_XcodeToolsRunResult;

export type Lib_XcodeTools_Runner_RunTool_FailureLines = string[];

/**
 * Lib - Xcode Tools - Runner - Upload App.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_UploadApp_Options = Shared_XcodeToolsUploadOptions;

export type Lib_XcodeTools_Runner_UploadApp_Returns = Promise<void>;

/**
 * Lib - Xcode Tools - Runner - Validate App.
 *
 * @since 0.59.0
 */
export type Lib_XcodeTools_Runner_ValidateApp_BinaryPath = string;

export type Lib_XcodeTools_Runner_ValidateApp_Platform = string;

export type Lib_XcodeTools_Runner_ValidateApp_Signing = Shared_XcodeToolsSigning;

export type Lib_XcodeTools_Runner_ValidateApp_Returns = Promise<void>;
