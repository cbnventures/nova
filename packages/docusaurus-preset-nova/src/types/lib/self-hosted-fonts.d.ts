import type {
  Shared_FontFamilyRequest,
  Shared_FontWeight,
  Shared_FontWeights,
  Shared_GoogleFontFace,
  Shared_Preset_Fonts,
  Shared_SelfHostedFontFace,
  Shared_SelfHostedFontFaces,
  Shared_SelfHostedFontRule,
} from '../shared.d.ts';

/**
 * Lib - Self Hosted Fonts - Font Weights.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_FontWeights_Display = Shared_FontWeights;

export type Lib_SelfHostedFonts_FontWeights_Body = Shared_FontWeights;

export type Lib_SelfHostedFonts_FontWeights_Code = Shared_FontWeights;

export type Lib_SelfHostedFonts_FontWeights = {
  display: Lib_SelfHostedFonts_FontWeights_Display;
  body: Lib_SelfHostedFonts_FontWeights_Body;
  code: Lib_SelfHostedFonts_FontWeights_Code;
};

/**
 * Lib - Self Hosted Fonts - Build Download Error.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_BuildDownloadError_Params_Family = string;

export type Lib_SelfHostedFonts_BuildDownloadError_Params_Weights = Shared_FontWeights;

export type Lib_SelfHostedFonts_BuildDownloadError_Params_File = boolean;

export type Lib_SelfHostedFonts_BuildDownloadError_Params_Cause = unknown;

export type Lib_SelfHostedFonts_BuildDownloadError_Params_FontsDirectory = string;

export type Lib_SelfHostedFonts_BuildDownloadError_Params = {
  family: Lib_SelfHostedFonts_BuildDownloadError_Params_Family;
  weights: Lib_SelfHostedFonts_BuildDownloadError_Params_Weights;
  file: Lib_SelfHostedFonts_BuildDownloadError_Params_File;
  cause: Lib_SelfHostedFonts_BuildDownloadError_Params_Cause;
  fontsDirectory: Lib_SelfHostedFonts_BuildDownloadError_Params_FontsDirectory;
};

export type Lib_SelfHostedFonts_BuildDownloadError_Returns = Error;

export type Lib_SelfHostedFonts_BuildDownloadError_Subject = string;

export type Lib_SelfHostedFonts_BuildDownloadError_Reason = string;

/**
 * Lib - Self Hosted Fonts - Build Font Face Stylesheet.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_BuildFontFaceStylesheet_LocalFontFaces = Shared_SelfHostedFontFaces;

export type Lib_SelfHostedFonts_BuildFontFaceStylesheet_FontsUrlPrefix = string;

export type Lib_SelfHostedFonts_BuildFontFaceStylesheet_Returns = string;

export type Lib_SelfHostedFonts_BuildFontFaceStylesheet_Lines = string[];

/**
 * Lib - Self Hosted Fonts - Build Self Hosted Font Rule.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_BuildSelfHostedFontRule_FontsDirectory = string;

export type Lib_SelfHostedFonts_BuildSelfHostedFontRule_IsServer = boolean;

export type Lib_SelfHostedFonts_BuildSelfHostedFontRule_Returns = Shared_SelfHostedFontRule;

/**
 * Lib - Self Hosted Fonts - Exclude Self Hosted Fonts From Inlining.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Config = Record<string, unknown>;

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_FontsDirectory = string;

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Returns = void;

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_ModuleConfig = unknown;

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Rules = unknown;

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_RuleList = unknown[];

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Test = unknown;

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Exclude = unknown;

export type Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Excludes = unknown[];

/**
 * Lib - Self Hosted Fonts - Load Family.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_LoadFamily_Family = Shared_FontFamilyRequest;

export type Lib_SelfHostedFonts_LoadFamily_FontsDirectory = string;

export type Lib_SelfHostedFonts_LoadFamily_Returns = Promise<Shared_SelfHostedFontFaces>;

export type Lib_SelfHostedFonts_LoadFamily_Slug = string;

export type Lib_SelfHostedFonts_LoadFamily_StylesheetCachePath = string;

export type Lib_SelfHostedFonts_LoadFamily_Stylesheet = string | undefined;

export type Lib_SelfHostedFonts_LoadFamily_FetchedStylesheet = boolean;

export type Lib_SelfHostedFonts_LoadFamily_CachedStylesheet = string;

export type Lib_SelfHostedFonts_LoadFamily_StylesheetUrl = string;

export type Lib_SelfHostedFonts_LoadFamily_FontFaces = Shared_GoogleFontFace[];

export type Lib_SelfHostedFonts_LoadFamily_RulePattern = RegExp;

export type Lib_SelfHostedFonts_LoadFamily_HasRules = boolean;

export type Lib_SelfHostedFonts_LoadFamily_FileNames = Map<string, string>;

export type Lib_SelfHostedFonts_LoadFamily_FileName = string;

export type Lib_SelfHostedFonts_LoadFamily_FilePath = string;

export type Lib_SelfHostedFonts_LoadFamily_FileBytes = Uint8Array;

export type Lib_SelfHostedFonts_LoadFamily_FileWeights = Shared_FontWeights;

/**
 * Lib - Self Hosted Fonts - Parse Font Faces.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_ParseFontFaces_Stylesheet = string;

export type Lib_SelfHostedFonts_ParseFontFaces_Returns = Shared_GoogleFontFace[];

export type Lib_SelfHostedFonts_ParseFontFaces_FontFaces = Shared_GoogleFontFace[];

export type Lib_SelfHostedFonts_ParseFontFaces_BlockPattern = RegExp;

export type Lib_SelfHostedFonts_ParseFontFaces_Declarations = string;

export type Lib_SelfHostedFonts_ParseFontFaces_FamilyMatch = RegExpMatchArray | null;

export type Lib_SelfHostedFonts_ParseFontFaces_StyleMatch = RegExpMatchArray | null;

export type Lib_SelfHostedFonts_ParseFontFaces_WeightMatch = RegExpMatchArray | null;

export type Lib_SelfHostedFonts_ParseFontFaces_DisplayMatch = RegExpMatchArray | null;

export type Lib_SelfHostedFonts_ParseFontFaces_UrlMatch = RegExpMatchArray | null;

export type Lib_SelfHostedFonts_ParseFontFaces_UnicodeRangeMatch = RegExpMatchArray | null;

/**
 * Lib - Self Hosted Fonts - Prepare Self Hosted Fonts.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params_Fonts = Shared_Preset_Fonts;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params_FontsDirectory = string;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params_StylesheetPath = string;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params = {
  fonts: Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params_Fonts;
  fontsDirectory: Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params_FontsDirectory;
  stylesheetPath: Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params_StylesheetPath;
};

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_Returns = Promise<void>;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_FontsDirectory = string;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_StylesheetPath = string;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_Families = Shared_FontFamilyRequest[];

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_LoadedFamilies = Shared_SelfHostedFontFaces[];

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_LocalFontFaces = Shared_SelfHostedFontFace[];

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_RelativeFontsDirectory = string;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_FontsUrlPrefix = string;

export type Lib_SelfHostedFonts_PrepareSelfHostedFonts_Stylesheet = string;

/**
 * Lib - Self Hosted Fonts - Select Font Families.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_SelectFontFamilies_Fonts = Shared_Preset_Fonts;

export type Lib_SelfHostedFonts_SelectFontFamilies_Returns = Shared_FontFamilyRequest[];

export type Lib_SelfHostedFonts_SelectFontFamilies_Families = Shared_FontFamilyRequest[];

export type Lib_SelfHostedFonts_SelectFontFamilies_Role = keyof Shared_Preset_Fonts;

export type Lib_SelfHostedFonts_SelectFontFamilies_Roles = Lib_SelfHostedFonts_SelectFontFamilies_Role[];

export type Lib_SelfHostedFonts_SelectFontFamilies_Name = string;

export type Lib_SelfHostedFonts_SelectFontFamilies_Existing = Shared_FontFamilyRequest | undefined;

export type Lib_SelfHostedFonts_SelectFontFamilies_Weights = Set<Shared_FontWeight>;

/**
 * Lib - Self Hosted Fonts - Slugify Family.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_SlugifyFamily_Name = string;

export type Lib_SelfHostedFonts_SlugifyFamily_Returns = string;

/**
 * Lib - Self Hosted Fonts - Write File Atomically.
 *
 * @since 0.70.0
 */
export type Lib_SelfHostedFonts_WriteFileAtomically_FilePath = string;

export type Lib_SelfHostedFonts_WriteFileAtomically_Contents = string | Uint8Array;

export type Lib_SelfHostedFonts_WriteFileAtomically_Returns = void;

export type Lib_SelfHostedFonts_WriteFileAtomically_TemporaryPath = string;
