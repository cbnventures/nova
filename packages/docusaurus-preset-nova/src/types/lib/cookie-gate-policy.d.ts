import type { NovaPresetCookieGateServerPrivacyPolicy } from '../../../nova-config.d.ts';
import type {
  Shared_CookieGatePrivacyPolicy,
  Shared_CookieGatePrivacyPolicyResult,
} from '../shared.d.ts';

/**
 * Lib - Cookie Gate Policy - Auto Detect Candidates.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_AutoDetectCandidates = string[];

/**
 * Lib - Cookie Gate Policy - Month Map.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_MonthMap = Record<string, string>;

/**
 * Lib - Cookie Gate Policy - Count Delimiter Delta.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_CountDelimiterDelta_Line = string;

export type Lib_CookieGatePolicy_CountDelimiterDelta_Returns = number;

export type Lib_CookieGatePolicy_CountDelimiterDelta_Delta = number;

/**
 * Lib - Cookie Gate Policy - Extract Body Date.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_ExtractBodyDate_Markdown = string;

export type Lib_CookieGatePolicy_ExtractBodyDate_Returns = string | undefined;

export type Lib_CookieGatePolicy_ExtractBodyDate_LabelPattern = RegExp;

export type Lib_CookieGatePolicy_ExtractBodyDate_Lines = string[];

export type Lib_CookieGatePolicy_ExtractBodyDate_ActiveFenceChar = string | undefined;

export type Lib_CookieGatePolicy_ExtractBodyDate_ActiveFenceLength = number;

export type Lib_CookieGatePolicy_ExtractBodyDate_InspectedLines = number;

export type Lib_CookieGatePolicy_ExtractBodyDate_FenceMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ExtractBodyDate_FenceToken = string;

export type Lib_CookieGatePolicy_ExtractBodyDate_Trimmed = string;

export type Lib_CookieGatePolicy_ExtractBodyDate_LabelMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ExtractBodyDate_RawDateValue = string;

export type Lib_CookieGatePolicy_ExtractBodyDate_Parsed = string | undefined;

/**
 * Lib - Cookie Gate Policy - Is Safe Relative Policy Path.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_IsSafeRelativePolicyPath_PolicyPath = string;

export type Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Returns = boolean;

export type Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Trimmed = string;

export type Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Segments = string[];

/**
 * Lib - Cookie Gate Policy - Is Valid Iso Date.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_IsValidIsoDate_Value = string;

export type Lib_CookieGatePolicy_IsValidIsoDate_Returns = boolean;

export type Lib_CookieGatePolicy_IsValidIsoDate_Parsed = Date;

/**
 * Lib - Cookie Gate Policy - Localized Policy Relative Path.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_LocalizedPolicyRelativePath_RelativePath = string;

export type Lib_CookieGatePolicy_LocalizedPolicyRelativePath_CurrentLocale = string;

export type Lib_CookieGatePolicy_LocalizedPolicyRelativePath_DefaultLocale = string;

export type Lib_CookieGatePolicy_LocalizedPolicyRelativePath_Returns = string | undefined;

export type Lib_CookieGatePolicy_LocalizedPolicyRelativePath_Normalized = string;

/**
 * Lib - Cookie Gate Policy - Parse Flexible Date.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_ParseFlexibleDate_RawValue = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_Returns = string | undefined;

export type Lib_CookieGatePolicy_ParseFlexibleDate_Cleaned = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_IsoMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ParseFlexibleDate_IsoDate = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_MonthFirstPattern = RegExp;

export type Lib_CookieGatePolicy_ParseFlexibleDate_MonthFirstMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ParseFlexibleDate_MonthKey = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_MonthNumber = string | undefined;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayNumber = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_YearNumber = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_Candidate = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstPattern = RegExp;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstDayNumber = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMonthKey = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMonthNumber = string | undefined;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstYearNumber = string;

export type Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstCandidate = string;

/**
 * Lib - Cookie Gate Policy - Parse Policy Document.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_ParsePolicyDocument_RawContent = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_Returns_FrontmatterTitle = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_Returns_FrontmatterDate = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_Returns_BodyDate = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_Returns_BodyMarkdown = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_Returns = {
  frontmatterTitle: Lib_CookieGatePolicy_ParsePolicyDocument_Returns_FrontmatterTitle;
  frontmatterDate: Lib_CookieGatePolicy_ParsePolicyDocument_Returns_FrontmatterDate;
  bodyDate: Lib_CookieGatePolicy_ParsePolicyDocument_Returns_BodyDate;
  bodyMarkdown: Lib_CookieGatePolicy_ParsePolicyDocument_Returns_BodyMarkdown;
};

export type Lib_CookieGatePolicy_ParsePolicyDocument_Normalized = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterFields = Map<string, string>;

export type Lib_CookieGatePolicy_ParsePolicyDocument_BodyContent = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterBody = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_Lines = string[];

export type Lib_CookieGatePolicy_ParsePolicyDocument_CloseIndex = number;

export type Lib_CookieGatePolicy_ParsePolicyDocument_InLastUpdateBlock = boolean;

export type Lib_CookieGatePolicy_ParsePolicyDocument_NestedDateMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ParsePolicyDocument_KeyValueMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ParsePolicyDocument_FieldKey = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_FieldValue = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterTitleValue = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterTitle = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterDate = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_CandidateValue = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_ParsedDate = string | undefined;

export type Lib_CookieGatePolicy_ParsePolicyDocument_BodyMarkdown = string;

export type Lib_CookieGatePolicy_ParsePolicyDocument_BodyDate = string | undefined;

/**
 * Lib - Cookie Gate Policy - Read Git Last Commit Date.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_ReadGitLastCommitDate_SiteDir = string;

export type Lib_CookieGatePolicy_ReadGitLastCommitDate_FilePath = string;

export type Lib_CookieGatePolicy_ReadGitLastCommitDate_Returns = string | undefined;

export type Lib_CookieGatePolicy_ReadGitLastCommitDate_Output = string;

/**
 * Lib - Cookie Gate Policy - Resolve Contained Path.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_ResolveContainedPath_SiteDir = string;

export type Lib_CookieGatePolicy_ResolveContainedPath_RelativePath = string;

export type Lib_CookieGatePolicy_ResolveContainedPath_Returns = string;

export type Lib_CookieGatePolicy_ResolveContainedPath_RealSiteDir = string;

export type Lib_CookieGatePolicy_ResolveContainedPath_CandidatePath = string;

export type Lib_CookieGatePolicy_ResolveContainedPath_RelativeCandidate = string;

export type Lib_CookieGatePolicy_ResolveContainedPath_RealCandidatePath = string;

export type Lib_CookieGatePolicy_ResolveContainedPath_RelativeRealCandidate = string;

/**
 * Lib - Cookie Gate Policy - Resolve Cookie Gate Privacy Policy.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_SiteDir = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_CurrentLocale = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_DefaultLocale = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_PrivacyPolicy = NovaPresetCookieGateServerPrivacyPolicy | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params = {
  siteDir: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_SiteDir;
  currentLocale: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_CurrentLocale;
  defaultLocale: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_DefaultLocale;
  privacyPolicy?: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params_PrivacyPolicy;
};

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Returns = Shared_CookieGatePrivacyPolicyResult | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_SiteDir = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CurrentLocale = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_DefaultLocale = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrivacyPolicyOption = NovaPresetCookieGateServerPrivacyPolicy | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_IsExplicit = boolean;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_TargetRelativePath = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ExplicitTitle = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ExplicitLastUpdated = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateLocalizedRel = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateLocalizedPath = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateDefaultPath = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_DefaultPath = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_LocalizedRelativePath = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_LocalizedPath = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_UseLocalized = boolean;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryPath = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HasDefaultFallback = boolean;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryContent = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_FrontmatterTitle = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_FrontmatterDate = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_BodyDate = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_BodyMarkdown = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument = {
  frontmatterTitle: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_FrontmatterTitle;
  frontmatterDate: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_FrontmatterDate;
  bodyDate: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_BodyDate;
  bodyMarkdown: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument_BodyMarkdown;
};

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ResolvedTitle = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Markdown = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_BodyLines = string[];

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FirstContentIndex = number;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HeadingMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HeadingText = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ResolvedLastUpdated = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackContent = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_FrontmatterTitle = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_FrontmatterDate = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_BodyDate = string | undefined;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_BodyMarkdown = string;

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument = {
  frontmatterTitle: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_FrontmatterTitle;
  frontmatterDate: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_FrontmatterDate;
  bodyDate: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_BodyDate;
  bodyMarkdown: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument_BodyMarkdown;
};

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_WatchedPaths = string[];

export type Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Policy = Shared_CookieGatePrivacyPolicy;

/**
 * Lib - Cookie Gate Policy - Strip Mdx Statements.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_StripMdxStatements_Body = string;

export type Lib_CookieGatePolicy_StripMdxStatements_Returns = string;

export type Lib_CookieGatePolicy_StripMdxStatements_Lines = string[];

export type Lib_CookieGatePolicy_StripMdxStatements_KeptLines = string[];

export type Lib_CookieGatePolicy_StripMdxStatements_ActiveFenceChar = string | undefined;

export type Lib_CookieGatePolicy_StripMdxStatements_ActiveFenceLength = number;

export type Lib_CookieGatePolicy_StripMdxStatements_InMdxImport = boolean;

export type Lib_CookieGatePolicy_StripMdxStatements_ExportBraceDepth = number;

export type Lib_CookieGatePolicy_StripMdxStatements_FenceMatch = RegExpExecArray | null;

export type Lib_CookieGatePolicy_StripMdxStatements_FenceToken = string;

export type Lib_CookieGatePolicy_StripMdxStatements_Trimmed = string;

export type Lib_CookieGatePolicy_StripMdxStatements_Delta = number;

/**
 * Lib - Cookie Gate Policy - Unquote Scalar.
 *
 * @since 0.66.0
 */
export type Lib_CookieGatePolicy_UnquoteScalar_RawValue = string;

export type Lib_CookieGatePolicy_UnquoteScalar_Returns = string;

export type Lib_CookieGatePolicy_UnquoteScalar_Trimmed = string;
