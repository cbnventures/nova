import type { MockInstance } from 'vitest';

import type {
  Shared_FontFamilyRequest,
  Shared_GoogleFontFace,
  Shared_Preset_Fonts,
  Shared_SelfHostedFontRule,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Self Hosted Fonts.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_Fonts = Shared_Preset_Fonts;

export type Tests_Lib_SelfHostedFonts_InterStylesheet = string;

/**
 * Tests - Lib - Self Hosted Fonts - Build Font Face Stylesheet - Points Each Rule At The Local File.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_BuildFontFaceStylesheet_PointsEachRuleAtTheLocalFile_Result = string;

/**
 * Tests - Lib - Self Hosted Fonts - Build Self Hosted Font Rule - Emits Each Cached Font File As A Separate Asset.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_BuildSelfHostedFontRule_EmitsEachCachedFontFileAsASeparateAsset_ClientRule = Shared_SelfHostedFontRule;

export type Tests_Lib_SelfHostedFonts_BuildSelfHostedFontRule_EmitsEachCachedFontFileAsASeparateAsset_ServerRule = Shared_SelfHostedFontRule;

/**
 * Tests - Lib - Self Hosted Fonts - Exclude Self Hosted Fonts From Inlining - Leaves The Preset Font Cache Out Of Every Rule That Inlines Font Files.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_LeavesThePresetFontCacheOutOfEveryRuleThatInlinesFontFiles_Rules = Record<string, unknown>[];

/**
 * Tests - Lib - Self Hosted Fonts - Font Face Rule.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_FontFaceRule_Subset = string;

export type Tests_Lib_SelfHostedFonts_FontFaceRule_Family = string;

export type Tests_Lib_SelfHostedFonts_FontFaceRule_Weight = number;

export type Tests_Lib_SelfHostedFonts_FontFaceRule_Url = string;

export type Tests_Lib_SelfHostedFonts_FontFaceRule_Format = string;

export type Tests_Lib_SelfHostedFonts_FontFaceRule_Returns = string;

export type Tests_Lib_SelfHostedFonts_FontFaceRule_UnicodeRanges = Record<string, string>;

/**
 * Tests - Lib - Self Hosted Fonts - Make Site Dir.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_MakeSiteDir_Returns = string;

/**
 * Tests - Lib - Self Hosted Fonts - Parse Font Faces - Keeps Every Subset And Its Unicode Range.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_ParseFontFaces_KeepsEverySubsetAndItsUnicodeRange_Result = Shared_GoogleFontFace[];

/**
 * Tests - Lib - Self Hosted Fonts - Parse Font Faces - Keeps The Query String Of A Woff2 Url Without A File Extension.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_ParseFontFaces_KeepsTheQueryStringOfAWoff2UrlWithoutAFileExtension_Result = Shared_GoogleFontFace[];

/**
 * Tests - Lib - Self Hosted Fonts - Parse Font Faces - Skips A Family Name With Characters No Google Font Uses.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_ParseFontFaces_SkipsAFamilyNameWithCharactersNoGoogleFontUses_Result = Shared_GoogleFontFace[];

/**
 * Tests - Lib - Self Hosted Fonts - Parse Font Faces - Skips Files That Are Not WOFF2 Files On Fonts Gstatic Com.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_ParseFontFaces_SkipsFilesThatAreNotWOFF2FilesOnFontsGstaticCom_Result = Shared_GoogleFontFace[];

/**
 * Tests - Lib - Self Hosted Fonts - Paths.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_Paths_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_Paths_Returns_FontsDirectory = string;

export type Tests_Lib_SelfHostedFonts_Paths_Returns_StylesheetPath = string;

export type Tests_Lib_SelfHostedFonts_Paths_Returns = {
  fontsDirectory: Tests_Lib_SelfHostedFonts_Paths_Returns_FontsDirectory;
  stylesheetPath: Tests_Lib_SelfHostedFonts_Paths_Returns_StylesheetPath;
};

export type Tests_Lib_SelfHostedFonts_Paths_FontsDirectory = string;

export type Tests_Lib_SelfHostedFonts_Paths_StylesheetPath = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Downloads Again When A Cached Font File Is Not A Woff2 File.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontsDirectory = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontBytes = Uint8Array;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FetchFontFile = MockInstance<(url: string) => Promise<Uint8Array>>;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontFiles = string[];

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_CorruptFile = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Downloads Again When The Cached Stylesheet Is Damaged.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_FontsDirectory = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_FetchStylesheet = MockInstance<(url: string) => Promise<string>>;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Downloads Every Subset And Points Font Face Rules At Them.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FetchStylesheet = MockInstance<(url: string) => Promise<string>>;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FetchFontFile = MockInstance<(url: string) => Promise<Uint8Array>>;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_Stylesheet = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FontFiles = string[];

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Downloads Woff2 Urls With A Query String Under A Hashed File Name.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_FetchFontFile = MockInstance<(url: string) => Promise<Uint8Array>>;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_FontFiles = string[];

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_Stylesheet = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Fails When Google Returns No Font Files.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWhenGoogleReturnsNoFontFiles_SiteDir = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Fails With A Format Hint When Google Returns Font Files In Another Format.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithAFormatHintWhenGoogleReturnsFontFilesInAnotherFormat_SiteDir = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Fails With The Family And Weight When A Font File Cannot Be Downloaded.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyAndWeightWhenAFontFileCannotBeDownloaded_SiteDir = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Fails With The Family Weights And Cache Folder When Offline.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyWeightsAndCacheFolderWhenOffline_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyWeightsAndCacheFolderWhenOffline_FontsDirectory = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Handles A Multi Word Family Name.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_FetchStylesheet = MockInstance<(url: string) => Promise<string>>;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_FontFiles = string[];

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_Stylesheet = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Leaves The Stylesheet Untouched When Its Content Has Not Changed.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_LeavesTheStylesheetUntouchedWhenItsContentHasNotChanged_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_LeavesTheStylesheetUntouchedWhenItsContentHasNotChanged_StylesheetPath = string;

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts - Reuses The Cache So Later Builds Work Offline.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_StylesheetPath = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FirstStylesheet = string;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FetchStylesheet = MockInstance<(url: string) => Promise<string>>;

export type Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FetchFontFile = MockInstance<(url: string) => Promise<Uint8Array>>;

/**
 * Tests - Lib - Self Hosted Fonts - Remove Site Dir.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_RemoveSiteDir_SiteDir = string;

export type Tests_Lib_SelfHostedFonts_RemoveSiteDir_Returns = void;

/**
 * Tests - Lib - Self Hosted Fonts - Select Font Families - Accepts Any Custom Family Name And Merges Weights When A Family Fills Two Roles.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_SelectFontFamilies_AcceptsAnyCustomFamilyNameAndMergesWeightsWhenAFamilyFillsTwoRoles_Result = Shared_FontFamilyRequest[];

/**
 * Tests - Lib - Self Hosted Fonts - Select Font Families - Lists The Display Body And Code Fonts With The Weights The Preset Uses.
 *
 * @since 0.70.0
 */
export type Tests_Lib_SelfHostedFonts_SelectFontFamilies_ListsTheDisplayBodyAndCodeFontsWithTheWeightsThePresetUses_Result = Shared_FontFamilyRequest[];
