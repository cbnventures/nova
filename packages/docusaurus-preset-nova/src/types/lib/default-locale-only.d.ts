/**
 * Lib - Default Locale Only - Build Default Locale Only Sitemap Ignore Patterns.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_LocaleBaseUrl = string;

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_DefaultLocaleOnlyPaths = string[];

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Returns = string[];

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_NormalizedBaseUrl = string;

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Patterns = string[];

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Seen = Set<string>;

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_NormalizedPath = string;

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_WithoutSlash = string;

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_WithSlash = string;

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_EscapedWithoutSlash = string;

export type Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_EscapedWithSlash = string;

/**
 * Lib - Default Locale Only - Escape Glob Pattern.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_EscapeGlobPattern_Pattern = string;

export type Lib_DefaultLocaleOnly_EscapeGlobPattern_Returns = string;

export type Lib_DefaultLocaleOnly_EscapeGlobPattern_GlobMetacharacters = Set<string>;

export type Lib_DefaultLocaleOnly_EscapeGlobPattern_Escaped = string;

/**
 * Lib - Default Locale Only - Is Default Locale Only Path.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Pathname = string;

export type Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_BaseUrl = string;

export type Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_DefaultLocaleOnlyPaths = string[];

export type Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Returns = boolean;

export type Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_NormalizedRoute = string;

/**
 * Lib - Default Locale Only - Is Safe Default Locale Only Path.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_RawPath = string;

export type Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Returns = boolean;

export type Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_CharCode = number;

export type Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Trimmed = string;

export type Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_ForbiddenCharacters = Set<string>;

export type Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Stripped = string;

export type Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Segments = string[];

/**
 * Lib - Default Locale Only - Normalize Base URL.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_NormalizeBaseUrl_BaseUrl = string;

export type Lib_DefaultLocaleOnly_NormalizeBaseUrl_Returns = string;

export type Lib_DefaultLocaleOnly_NormalizeBaseUrl_Trimmed = string;

/**
 * Lib - Default Locale Only - Normalize Default Locale Only Path.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_RawPath = string;

export type Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_Returns = string;

export type Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_Stripped = string;

/**
 * Lib - Default Locale Only - Resolve Default Locale Href.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_Href = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_CurrentLocale = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_DefaultLocale = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_DefaultLocaleBaseUrl = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_TrailingSlash = boolean | undefined;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_DefaultLocaleOnlyPaths = string[];

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params = {
  href: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_Href;
  currentLocale: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_CurrentLocale;
  defaultLocale: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_DefaultLocale;
  defaultLocaleBaseUrl: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_DefaultLocaleBaseUrl;
  trailingSlash: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_TrailingSlash;
  defaultLocaleOnlyPaths: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params_DefaultLocaleOnlyPaths;
};

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns_To = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns_IsRewritten = boolean;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns = {
  to: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns_To;
  isRewritten: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns_IsRewritten;
};

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Href = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_CurrentLocale = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocale = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocaleBaseUrl = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_TrailingSlash = boolean | undefined;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocaleOnlyPaths = string[];

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_QueryIndex = number;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_HashIndex = number;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_SplitIndex = number;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_PathPart = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Suffix = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_NormalizedBaseUrl = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_NormalizedPath = string;

export type Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Combined = string;

/**
 * Lib - Default Locale Only - Strip Base URL.
 *
 * @since 0.71.0
 */
export type Lib_DefaultLocaleOnly_StripBaseUrl_Pathname = string;

export type Lib_DefaultLocaleOnly_StripBaseUrl_BaseUrl = string;

export type Lib_DefaultLocaleOnly_StripBaseUrl_Returns = string;

export type Lib_DefaultLocaleOnly_StripBaseUrl_NormalizedBaseUrl = string;

export type Lib_DefaultLocaleOnly_StripBaseUrl_NormalizedPathname = string;

export type Lib_DefaultLocaleOnly_StripBaseUrl_BaseUrlWithoutTrailingSlash = string;
