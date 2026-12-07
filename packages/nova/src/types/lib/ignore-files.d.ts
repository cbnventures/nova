import type {
  Shared_NovaConfig_IgnoreFile,
  Shared_NovaConfig_IgnoreFile_Bundles,
  Shared_NovaConfig_IgnoreFile_Patterns,
} from '../shared.d.ts';

/**
 * Lib - Ignore Files - Lib Ignore File Bundle Templates.
 *
 * @since 0.32.0
 */
export type Lib_IgnoreFiles_LibIgnoreFileBundleTemplates_TemplatePath = string;

export type Lib_IgnoreFiles_LibIgnoreFileBundleTemplates_FileBundles = Record<string, Lib_IgnoreFiles_LibIgnoreFileBundleTemplates_TemplatePath>;

export type Lib_IgnoreFiles_LibIgnoreFileBundleTemplates = Record<string, Lib_IgnoreFiles_LibIgnoreFileBundleTemplates_FileBundles>;

/**
 * Lib - Ignore Files - Lib Ignore File Project Marker.
 *
 * @since 0.32.0
 */
export type Lib_IgnoreFiles_LibIgnoreFileProjectMarker = string;

/**
 * Lib - Ignore Files - Get Ignore Pattern Key.
 *
 * @since 0.59.0
 */
export type Lib_IgnoreFiles_GetIgnorePatternKey_Line = string;

export type Lib_IgnoreFiles_GetIgnorePatternKey_Returns = string | undefined;

export type Lib_IgnoreFiles_GetIgnorePatternKey_End = number;

export type Lib_IgnoreFiles_GetIgnorePatternKey_Key = string;

/**
 * Lib - Ignore Files - Get Supported Ignore File Bundles.
 *
 * @since 0.32.0
 */
export type Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_TargetPath = string;

export type Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_Returns = string[];

export type Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_BaseName = string;

export type Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_FileBundles = Record<string, string> | undefined;

/**
 * Lib - Ignore Files - Is Supported Ignore File Config Path.
 *
 * @since 0.32.0
 */
export type Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_ConfigPath = string;

export type Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_Returns = boolean;

export type Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_PathWithoutPrefix = string;

export type Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_PathSegments = string[];

/**
 * Lib - Ignore Files - Keep Ignore Pattern.
 *
 * @since 0.59.0
 */
export type Lib_IgnoreFiles_KeepIgnorePattern_Key = string;

export type Lib_IgnoreFiles_KeepIgnorePattern_LastOppositeCounts = Map<string, number>;

export type Lib_IgnoreFiles_KeepIgnorePattern_KindCounts = number[];

export type Lib_IgnoreFiles_KeepIgnorePattern_Returns = boolean;

export type Lib_IgnoreFiles_KeepIgnorePattern_KindIndex = number;

export type Lib_IgnoreFiles_KeepIgnorePattern_OppositeCount = number;

/**
 * Lib - Ignore Files - Render Ignore File.
 *
 * @since 0.32.0
 */
export type Lib_IgnoreFiles_RenderIgnoreFile_TargetPath = string;

export type Lib_IgnoreFiles_RenderIgnoreFile_Entry = Shared_NovaConfig_IgnoreFile;

export type Lib_IgnoreFiles_RenderIgnoreFile_Returns = Promise<string>;

export type Lib_IgnoreFiles_RenderIgnoreFile_BaseName = string;

export type Lib_IgnoreFiles_RenderIgnoreFile_FileBundles = Record<string, string> | undefined;

export type Lib_IgnoreFiles_RenderIgnoreFile_TemplateRoot = string;

export type Lib_IgnoreFiles_RenderIgnoreFile_BundleContents = string[];

export type Lib_IgnoreFiles_RenderIgnoreFile_LastOppositeCounts = Map<string, number>;

export type Lib_IgnoreFiles_RenderIgnoreFile_KindCounts = number[];

export type Lib_IgnoreFiles_RenderIgnoreFile_Bundles = Shared_NovaConfig_IgnoreFile_Bundles;

export type Lib_IgnoreFiles_RenderIgnoreFile_TemplateRelativePath = string | undefined;

export type Lib_IgnoreFiles_RenderIgnoreFile_TemplatePath = string;

export type Lib_IgnoreFiles_RenderIgnoreFile_TemplateContent = string;

export type Lib_IgnoreFiles_RenderIgnoreFile_KeptLines = string[];

export type Lib_IgnoreFiles_RenderIgnoreFile_LineKey = string | undefined;

export type Lib_IgnoreFiles_RenderIgnoreFile_ContentParts = string[];

export type Lib_IgnoreFiles_RenderIgnoreFile_BundleContent = string;

export type Lib_IgnoreFiles_RenderIgnoreFile_Content = string;

export type Lib_IgnoreFiles_RenderIgnoreFile_Patterns = Shared_NovaConfig_IgnoreFile_Patterns;

export type Lib_IgnoreFiles_RenderIgnoreFile_KeptPatterns = string[];

export type Lib_IgnoreFiles_RenderIgnoreFile_DroppedPatterns = string[];

export type Lib_IgnoreFiles_RenderIgnoreFile_PatternKey = string | undefined;
