import type {
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_DefaultLocaleOnlyPaths,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_EscapedWithoutSlash,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_EscapedWithSlash,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_LocaleBaseUrl,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_NormalizedBaseUrl,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_NormalizedPath,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Patterns,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Returns,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Seen,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_WithoutSlash,
  Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_WithSlash,
  Lib_DefaultLocaleOnly_EscapeGlobPattern_Escaped,
  Lib_DefaultLocaleOnly_EscapeGlobPattern_GlobMetacharacters,
  Lib_DefaultLocaleOnly_EscapeGlobPattern_Pattern,
  Lib_DefaultLocaleOnly_EscapeGlobPattern_Returns,
  Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_BaseUrl,
  Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_DefaultLocaleOnlyPaths,
  Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_NormalizedRoute,
  Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Pathname,
  Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Returns,
  Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_CharCode,
  Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_ForbiddenCharacters,
  Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_RawPath,
  Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Returns,
  Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Segments,
  Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Stripped,
  Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Trimmed,
  Lib_DefaultLocaleOnly_NormalizeBaseUrl_BaseUrl,
  Lib_DefaultLocaleOnly_NormalizeBaseUrl_Returns,
  Lib_DefaultLocaleOnly_NormalizeBaseUrl_Trimmed,
  Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_RawPath,
  Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_Returns,
  Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_Stripped,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Combined,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_CurrentLocale,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocale,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocaleBaseUrl,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocaleOnlyPaths,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_HashIndex,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Href,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_NormalizedBaseUrl,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_NormalizedPath,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_PathPart,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_QueryIndex,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_SplitIndex,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Suffix,
  Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_TrailingSlash,
  Lib_DefaultLocaleOnly_StripBaseUrl_BaseUrl,
  Lib_DefaultLocaleOnly_StripBaseUrl_BaseUrlWithoutTrailingSlash,
  Lib_DefaultLocaleOnly_StripBaseUrl_NormalizedBaseUrl,
  Lib_DefaultLocaleOnly_StripBaseUrl_NormalizedPathname,
  Lib_DefaultLocaleOnly_StripBaseUrl_Pathname,
  Lib_DefaultLocaleOnly_StripBaseUrl_Returns,
} from '../types/lib/default-locale-only.d.ts';

/**
 * Lib - Default Locale Only - Normalize Base URL.
 *
 * Ensures a Docusaurus baseUrl starts and ends with a single forward slash so
 * prefix stripping and path joining behave consistently across root and subpath
 * deployments.
 *
 * @param {Lib_DefaultLocaleOnly_NormalizeBaseUrl_BaseUrl} baseUrl - Base url.
 *
 * @returns {Lib_DefaultLocaleOnly_NormalizeBaseUrl_Returns}
 *
 * @since 0.71.0
 */
function normalizeBaseUrl(baseUrl: Lib_DefaultLocaleOnly_NormalizeBaseUrl_BaseUrl): Lib_DefaultLocaleOnly_NormalizeBaseUrl_Returns {
  let trimmed: Lib_DefaultLocaleOnly_NormalizeBaseUrl_Trimmed = baseUrl.trim();

  if (trimmed === '' || trimmed === '/') {
    return '/';
  }

  while (trimmed.startsWith('/') === true) {
    trimmed = trimmed.slice(1);
  }

  while (trimmed.endsWith('/') === true) {
    trimmed = trimmed.slice(0, -1);
  }

  return (trimmed === '') ? '/' : `/${trimmed}/`;
}

/**
 * Lib - Default Locale Only - Escape Glob Pattern.
 *
 * Escapes micromatch glob metacharacters so literal sitemap ignorePatterns
 * match only exact routes and cannot expand into unintended wildcard rules.
 *
 * @param {Lib_DefaultLocaleOnly_EscapeGlobPattern_Pattern} pattern - Pattern.
 *
 * @returns {Lib_DefaultLocaleOnly_EscapeGlobPattern_Returns}
 *
 * @since 0.71.0
 */
function escapeGlobPattern(pattern: Lib_DefaultLocaleOnly_EscapeGlobPattern_Pattern): Lib_DefaultLocaleOnly_EscapeGlobPattern_Returns {
  const globMetacharacters: Lib_DefaultLocaleOnly_EscapeGlobPattern_GlobMetacharacters = new Set([
    '\\',
    '*',
    '?',
    '[',
    ']',
    '{',
    '}',
    '!',
    '(',
    ')',
    '+',
    '@',
  ]);
  let escaped: Lib_DefaultLocaleOnly_EscapeGlobPattern_Escaped = '';

  for (const character of pattern) {
    if (globMetacharacters.has(character) === true) {
      escaped += `\\${character}`;
    } else {
      escaped += character;
    }
  }

  return escaped;
}

/**
 * Lib - Default Locale Only - Is Safe Default Locale Only Path.
 *
 * Validates that a configured defaultLocaleOnlyPaths entry is a non-root,
 * site-relative route path without control characters, whitespace, percent
 * encoding, glob metacharacters, protocols, traversal, queries, or fragments.
 *
 * @param {Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_RawPath} rawPath - Raw path.
 *
 * @returns {Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Returns}
 *
 * @since 0.71.0
 */
export function isSafeDefaultLocaleOnlyPath(rawPath: Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_RawPath): Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Returns {
  for (let i = 0; i < rawPath.length; i += 1) {
    const charCode: Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_CharCode = rawPath.charCodeAt(i);

    if (charCode <= 31 || charCode === 127) {
      return false;
    }
  }

  const trimmed: Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Trimmed = rawPath.trim();

  if (
    trimmed === ''
    || trimmed.includes('//') === true
  ) {
    return false;
  }

  const forbiddenCharacters: Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_ForbiddenCharacters = new Set([
    '\\',
    '?',
    '#',
    ':',
    '%',
    '*',
    '[',
    ']',
    '{',
    '}',
    '!',
    '(',
    ')',
    '+',
    '@',
  ]);

  for (const character of trimmed) {
    if (
      character.trim() === ''
      || forbiddenCharacters.has(character) === true
    ) {
      return false;
    }
  }

  let stripped: Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Stripped = trimmed;

  if (stripped.startsWith('/') === true) {
    stripped = stripped.slice(1);
  }

  if (stripped.endsWith('/') === true) {
    stripped = stripped.slice(0, -1);
  }

  if (stripped === '') {
    return false;
  }

  const segments: Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_Segments = stripped.split('/');

  return segments.every((segment) => (
    segment !== ''
    && segment !== '.'
    && segment !== '..'
  ));
}

/**
 * Lib - Default Locale Only - Normalize Default Locale Only Path.
 *
 * Normalizes a route path to a canonical leading-slash form without a trailing
 * slash (except for root "/"), ensuring consistent matching regardless of user
 * formatting.
 *
 * @param {Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_RawPath} rawPath - Raw path.
 *
 * @returns {Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_Returns}
 *
 * @since 0.71.0
 */
export function normalizeDefaultLocaleOnlyPath(rawPath: Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_RawPath): Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_Returns {
  let stripped: Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_Stripped = rawPath.trim();

  while (stripped.startsWith('/') === true) {
    stripped = stripped.slice(1);
  }

  while (stripped.endsWith('/') === true) {
    stripped = stripped.slice(0, -1);
  }

  return (stripped === '') ? '/' : `/${stripped}`;
}

/**
 * Lib - Default Locale Only - Strip Base URL.
 *
 * Removes the active locale or site baseUrl prefix from a runtime pathname and
 * normalizes the remaining route path for comparison against configured
 * defaultLocaleOnlyPaths entries.
 *
 * @param {Lib_DefaultLocaleOnly_StripBaseUrl_Pathname} pathname - Pathname.
 * @param {Lib_DefaultLocaleOnly_StripBaseUrl_BaseUrl}  baseUrl  - Base url.
 *
 * @returns {Lib_DefaultLocaleOnly_StripBaseUrl_Returns}
 *
 * @since 0.71.0
 */
export function stripBaseUrl(
  pathname: Lib_DefaultLocaleOnly_StripBaseUrl_Pathname,
  baseUrl: Lib_DefaultLocaleOnly_StripBaseUrl_BaseUrl,
): Lib_DefaultLocaleOnly_StripBaseUrl_Returns {
  const normalizedBaseUrl: Lib_DefaultLocaleOnly_StripBaseUrl_NormalizedBaseUrl = normalizeBaseUrl(baseUrl);
  let normalizedPathname: Lib_DefaultLocaleOnly_StripBaseUrl_NormalizedPathname = pathname.trim();

  if (normalizedPathname.startsWith('/') === false) {
    normalizedPathname = `/${normalizedPathname}`;
  }

  if (normalizedBaseUrl !== '/') {
    const baseUrlWithoutTrailingSlash: Lib_DefaultLocaleOnly_StripBaseUrl_BaseUrlWithoutTrailingSlash = normalizedBaseUrl.slice(0, -1);

    if (normalizedPathname === baseUrlWithoutTrailingSlash) {
      return '/';
    }

    if (normalizedPathname.startsWith(normalizedBaseUrl) === true) {
      normalizedPathname = `/${normalizedPathname.slice(normalizedBaseUrl.length)}`;
    }
  }

  return normalizeDefaultLocaleOnlyPath(normalizedPathname);
}

/**
 * Lib - Default Locale Only - Is Default Locale Only Path.
 *
 * Checks whether a runtime pathname (under the active baseUrl) matches any
 * configured entry in defaultLocaleOnlyPaths after slash and baseUrl
 * normalization.
 *
 * @param {Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Pathname}               pathname               - Pathname.
 * @param {Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_BaseUrl}                baseUrl                - Base url.
 * @param {Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_DefaultLocaleOnlyPaths} defaultLocaleOnlyPaths - Default locale only paths.
 *
 * @returns {Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Returns}
 *
 * @since 0.71.0
 */
export function isDefaultLocaleOnlyPath(
  pathname: Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Pathname,
  baseUrl: Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_BaseUrl,
  defaultLocaleOnlyPaths: Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_DefaultLocaleOnlyPaths,
): Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_Returns {
  if (defaultLocaleOnlyPaths.length === 0) {
    return false;
  }

  const normalizedRoute: Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_NormalizedRoute = stripBaseUrl(pathname, baseUrl);

  if (normalizedRoute === '/') {
    return false;
  }

  return defaultLocaleOnlyPaths.some((entry) => normalizeDefaultLocaleOnlyPath(entry) === normalizedRoute);
}

/**
 * Lib - Default Locale Only - Build Default Locale Only Sitemap Ignore Patterns.
 *
 * Builds deduplicated sitemap ignorePatterns covering both trailing-slash and
 * non-trailing-slash variants under the active non-default locale baseUrl.
 *
 * @param {Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_LocaleBaseUrl}          localeBaseUrl          - Locale base url.
 * @param {Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_DefaultLocaleOnlyPaths} defaultLocaleOnlyPaths - Default locale only paths.
 *
 * @returns {Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Returns}
 *
 * @since 0.71.0
 */
export function buildDefaultLocaleOnlySitemapIgnorePatterns(
  localeBaseUrl: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_LocaleBaseUrl,
  defaultLocaleOnlyPaths: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_DefaultLocaleOnlyPaths,
): Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Returns {
  const normalizedBaseUrl: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_NormalizedBaseUrl = normalizeBaseUrl(localeBaseUrl);
  const patterns: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Patterns = [];
  const seen: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_Seen = new Set();

  for (const entry of defaultLocaleOnlyPaths) {
    if (isSafeDefaultLocaleOnlyPath(entry) === false) {
      continue;
    }

    const normalizedPath: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_NormalizedPath = normalizeDefaultLocaleOnlyPath(entry);

    if (normalizedPath === '/') {
      continue;
    }

    const withoutSlash: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_WithoutSlash = `${normalizedBaseUrl}${normalizedPath.slice(1)}`;
    const withSlash: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_WithSlash = `${withoutSlash}/`;
    const escapedWithoutSlash: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_EscapedWithoutSlash = escapeGlobPattern(withoutSlash);
    const escapedWithSlash: Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_EscapedWithSlash = escapeGlobPattern(withSlash);

    if (seen.has(escapedWithoutSlash) === false) {
      seen.add(escapedWithoutSlash);

      patterns.push(escapedWithoutSlash);
    }

    if (seen.has(escapedWithSlash) === false) {
      seen.add(escapedWithSlash);

      patterns.push(escapedWithSlash);
    }
  }

  return patterns;
}

/**
 * Lib - Default Locale Only - Resolve Default Locale Href.
 *
 * Rewrites matching internal links on non-default locales to a pathname:// URL
 * pointing at the default-locale route with the site's baseUrl and
 * trailingSlash policy applied.
 *
 * @param {Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params} params - Params.
 *
 * @returns {Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns}
 *
 * @since 0.71.0
 */
export function resolveDefaultLocaleHref(params: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Params): Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Returns {
  const href: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Href = params['href'];
  const currentLocale: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_CurrentLocale = params['currentLocale'];
  const defaultLocale: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocale = params['defaultLocale'];
  const defaultLocaleBaseUrl: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocaleBaseUrl = params['defaultLocaleBaseUrl'];
  const trailingSlash: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_TrailingSlash = params['trailingSlash'];
  const defaultLocaleOnlyPaths: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_DefaultLocaleOnlyPaths = params['defaultLocaleOnlyPaths'];

  if (
    currentLocale === defaultLocale
    || defaultLocaleOnlyPaths.length === 0
    || href.startsWith('/') === false
    || href.startsWith('//') === true
  ) {
    return {
      to: href,
      isRewritten: false,
    };
  }

  const queryIndex: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_QueryIndex = href.indexOf('?');
  const hashIndex: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_HashIndex = href.indexOf('#');
  let splitIndex: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_SplitIndex = -1;

  if (queryIndex !== -1 && hashIndex !== -1) {
    splitIndex = Math.min(queryIndex, hashIndex);
  } else if (queryIndex !== -1) {
    splitIndex = queryIndex;
  } else if (hashIndex !== -1) {
    splitIndex = hashIndex;
  }

  const pathPart: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_PathPart = (splitIndex === -1) ? href : href.slice(0, splitIndex);
  const suffix: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Suffix = (splitIndex === -1) ? '' : href.slice(splitIndex);

  if (isDefaultLocaleOnlyPath(pathPart, '/', defaultLocaleOnlyPaths) === false) {
    return {
      to: href,
      isRewritten: false,
    };
  }

  const normalizedBaseUrl: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_NormalizedBaseUrl = normalizeBaseUrl(defaultLocaleBaseUrl);
  const normalizedPath: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_NormalizedPath = normalizeDefaultLocaleOnlyPath(pathPart);
  let combined: Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_Combined = (trailingSlash === undefined && pathPart.endsWith('/') === true) ? `${normalizedBaseUrl}${normalizedPath.slice(1)}/` : `${normalizedBaseUrl}${normalizedPath.slice(1)}`;

  if (trailingSlash === true && combined.endsWith('/') === false) {
    combined = `${combined}/`;
  } else if (
    trailingSlash === false
    && combined.endsWith('/') === true
    && combined !== '/'
    && combined !== normalizedBaseUrl
  ) {
    combined = combined.slice(0, -1);
  }

  return {
    to: `pathname://${combined}${suffix}`,
    isRewritten: true,
  };
}
