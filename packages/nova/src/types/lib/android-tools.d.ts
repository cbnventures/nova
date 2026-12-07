import type { ChildProcess } from 'node:child_process';

import type {
  Shared_AndroidBundleInspection,
  Shared_AndroidToolsExecuteOptions,
  Shared_AndroidToolsExecution,
  Shared_AndroidUploadSigning,
  Shared_AndroidUploadSigningCandidate,
  Shared_AndroidUploadSigningEntry,
  Shared_AndroidUploadSigningField,
  Shared_AndroidUploadSigningSources,
} from '../shared.d.ts';

/**
 * Lib - Android Tools.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_UploadSigningFields = Shared_AndroidUploadSigningField[];

export type Lib_AndroidTools_Runner_AcceptedJarsignerExitCodes = number[];

export type Lib_AndroidTools_Runner_PropertyEscapes = Map<string, string>;

/**
 * Lib - Android Tools - Build Release Bundle.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_BuildReleaseBundle_WorkspaceDirectory = string;

export type Lib_AndroidTools_Runner_BuildReleaseBundle_Environment = Record<string, string>;

export type Lib_AndroidTools_Runner_BuildReleaseBundle_Returns = Promise<string>;

export type Lib_AndroidTools_Runner_BuildReleaseBundle_IsWindows = boolean;

export type Lib_AndroidTools_Runner_BuildReleaseBundle_Command = string;

export type Lib_AndroidTools_Runner_BuildReleaseBundle_WrapperArguments = string[];

export type Lib_AndroidTools_Runner_BuildReleaseBundle_Execution = Shared_AndroidToolsExecution;

/**
 * Lib - Android Tools - Dump Manifest Value.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_DumpManifestValue_BundlePath = string;

export type Lib_AndroidTools_Runner_DumpManifestValue_Xpath = string;

export type Lib_AndroidTools_Runner_DumpManifestValue_Returns = Promise<string>;

export type Lib_AndroidTools_Runner_DumpManifestValue_Execution = Shared_AndroidToolsExecution;

export type Lib_AndroidTools_Runner_DumpManifestValue_Value = string;

/**
 * Lib - Android Tools - Execute.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_Execute_Command = string;

export type Lib_AndroidTools_Runner_Execute_CommandArguments = string[];

export type Lib_AndroidTools_Runner_Execute_Options = Shared_AndroidToolsExecuteOptions;

export type Lib_AndroidTools_Runner_Execute_Returns = Promise<Shared_AndroidToolsExecution>;

export type Lib_AndroidTools_Runner_Execute_StdoutChunks = string[];

export type Lib_AndroidTools_Runner_Execute_StderrChunks = string[];

export type Lib_AndroidTools_Runner_Execute_Child = ChildProcess;

/**
 * Lib - Android Tools - Execute - Close.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_Execute_Close_ExitCode = number;

/**
 * Lib - Android Tools - Execute - Data.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_Execute_Data_Returns = void;

/**
 * Lib - Android Tools - Execute - Error.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_Execute_Error_Returns = void;

/**
 * Lib - Android Tools - Inspect Bundle.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_InspectBundle_BundlePath = string;

export type Lib_AndroidTools_Runner_InspectBundle_Returns = Promise<Shared_AndroidBundleInspection>;

export type Lib_AndroidTools_Runner_InspectBundle_ApplicationId = string;

export type Lib_AndroidTools_Runner_InspectBundle_VersionName = string;

export type Lib_AndroidTools_Runner_InspectBundle_VersionCodeText = string;

export type Lib_AndroidTools_Runner_InspectBundle_VersionCode = number;

export type Lib_AndroidTools_Runner_InspectBundle_Signed = boolean;

/**
 * Lib - Android Tools - Is Bundle Signed.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_IsBundleSigned_BundlePath = string;

export type Lib_AndroidTools_Runner_IsBundleSigned_Returns = Promise<boolean>;

export type Lib_AndroidTools_Runner_IsBundleSigned_Execution = Shared_AndroidToolsExecution;

export type Lib_AndroidTools_Runner_IsBundleSigned_Output = string;

export type Lib_AndroidTools_Runner_IsBundleSigned_Lines = string[];

export type Lib_AndroidTools_Runner_IsBundleSigned_WarningLines = string[];

export type Lib_AndroidTools_Runner_IsBundleSigned_HasUnsignedWarning = boolean;

export type Lib_AndroidTools_Runner_IsBundleSigned_UnsignedEntries = string[];

/**
 * Lib - Android Tools - Is Property Whitespace.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_IsPropertyWhitespace_Character = string;

export type Lib_AndroidTools_Runner_IsPropertyWhitespace_Returns = boolean;

/**
 * Lib - Android Tools - Is Unsigned Entry.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_IsUnsignedEntry_Line = string;

export type Lib_AndroidTools_Runner_IsUnsignedEntry_Returns = boolean;

export type Lib_AndroidTools_Runner_IsUnsignedEntry_Match = RegExpExecArray | null;

export type Lib_AndroidTools_Runner_IsUnsignedEntry_Markers = string;

export type Lib_AndroidTools_Runner_IsUnsignedEntry_Name = string;

/**
 * Lib - Android Tools - Parse Gradle Properties.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_ParseGradleProperties_Content = string;

export type Lib_AndroidTools_Runner_ParseGradleProperties_Returns = Map<string, string>;

export type Lib_AndroidTools_Runner_ParseGradleProperties_Properties = Map<string, string>;

export type Lib_AndroidTools_Runner_ParseGradleProperties_NaturalLines = string[];

export type Lib_AndroidTools_Runner_ParseGradleProperties_LogicalLine = string;

export type Lib_AndroidTools_Runner_ParseGradleProperties_IsContinuing = boolean;

export type Lib_AndroidTools_Runner_ParseGradleProperties_StrippedLine = string;

export type Lib_AndroidTools_Runner_ParseGradleProperties_TrailingBackslashes = number;

/**
 * Lib - Android Tools - Read Gradle Properties.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_ReadGradleProperties_FilePath = string;

export type Lib_AndroidTools_Runner_ReadGradleProperties_Returns = Promise<Map<string, string>>;

export type Lib_AndroidTools_Runner_ReadGradleProperties_Properties = Map<string, string>;

export type Lib_AndroidTools_Runner_ReadGradleProperties_Content = string;

/**
 * Lib - Android Tools - Resolve Upload Signing.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_ResolveUploadSigning_ApplicationId = string;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_Sources = Shared_AndroidUploadSigningSources;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_Returns = Promise<Shared_AndroidUploadSigning>;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_AppPrefix = string;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_UserHomeProperties = Map<string, string>;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_ProjectProperties = Map<string, string>;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_Entries = Shared_AndroidUploadSigningEntry[];

export type Lib_AndroidTools_Runner_ResolveUploadSigning_StoreFile = string | undefined;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_Keys = string[];

export type Lib_AndroidTools_Runner_ResolveUploadSigning_Entry = Shared_AndroidUploadSigningEntry;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_GradleCandidates = Shared_AndroidUploadSigningCandidate[];

export type Lib_AndroidTools_Runner_ResolveUploadSigning_GradleProperty = Shared_AndroidUploadSigningCandidate | undefined;

export type Lib_AndroidTools_Runner_ResolveUploadSigning_Candidates = Shared_AndroidUploadSigningCandidate[];

export type Lib_AndroidTools_Runner_ResolveUploadSigning_Match = Shared_AndroidUploadSigningCandidate | undefined;

/**
 * Lib - Android Tools - Set Property Line.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_SetPropertyLine_Properties = Map<string, string>;

export type Lib_AndroidTools_Runner_SetPropertyLine_Line = string;

export type Lib_AndroidTools_Runner_SetPropertyLine_Returns = void;

export type Lib_AndroidTools_Runner_SetPropertyLine_KeyEnd = number;

export type Lib_AndroidTools_Runner_SetPropertyLine_Character = string;

export type Lib_AndroidTools_Runner_SetPropertyLine_Remainder = string;

export type Lib_AndroidTools_Runner_SetPropertyLine_HasSeparator = boolean;

export type Lib_AndroidTools_Runner_SetPropertyLine_RawValue = string;

/**
 * Lib - Android Tools - Strip Leading Property Whitespace.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Text = string;

export type Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Returns = string;

export type Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Start = number;

/**
 * Lib - Android Tools - Unescape Property.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_UnescapeProperty_Text = string;

export type Lib_AndroidTools_Runner_UnescapeProperty_Returns = string;

export type Lib_AndroidTools_Runner_UnescapeProperty_Result = string;

export type Lib_AndroidTools_Runner_UnescapeProperty_Index = number;

export type Lib_AndroidTools_Runner_UnescapeProperty_Character = string;

export type Lib_AndroidTools_Runner_UnescapeProperty_Escaped = string;

export type Lib_AndroidTools_Runner_UnescapeProperty_Hex = string;

/**
 * Lib - Android Tools - Upload Signing Prefix.
 *
 * @since 0.59.0
 */
export type Lib_AndroidTools_Runner_UploadSigningPrefix_ApplicationId = string;

export type Lib_AndroidTools_Runner_UploadSigningPrefix_Returns = string;
