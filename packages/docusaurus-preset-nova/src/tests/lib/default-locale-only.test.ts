import { deepStrictEqual, strictEqual } from 'node:assert/strict';

import { describe, it } from 'vitest';

import {
  buildDefaultLocaleOnlySitemapIgnorePatterns,
  isDefaultLocaleOnlyPath,
  isSafeDefaultLocaleOnlyPath,
  normalizeDefaultLocaleOnlyPath,
  resolveDefaultLocaleHref,
  stripBaseUrl,
} from '../../lib/default-locale-only.js';

import type {
  Tests_Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_GeneratesTrailingAndNonTrailingPatternsWithBaseUrlAndDeduplicates_Patterns,
  Tests_Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_SkipsUnsafeEntriesAndEscapesGlobMetacharactersInBaseUrl_Patterns,
  Tests_Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_MatchesRoutesRegardlessOfSlashesAndBaseUrl_Paths,
  Tests_Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_AcceptsSafeRelativeRoutePaths_Candidates,
  Tests_Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_RejectsUnsafeOrRootRoutePaths_Candidates,
  Tests_Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_NormalizesSlashesConsistently_Normalized,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_LeavesExternalDefaultLocaleAndNonMatchingLinksUnchanged_DefaultLocaleResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_LeavesExternalDefaultLocaleAndNonMatchingLinksUnchanged_ExternalResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_LeavesExternalDefaultLocaleAndNonMatchingLinksUnchanged_NonMatchingResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_CustomBaseResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_NoSlashResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_UndefinedTrailingSlashNoSlashResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_UndefinedTrailingSlashWithSlashResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithHashResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithQueryAndHashResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithQueryResult,
  Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithSlashResult,
  Tests_Lib_DefaultLocaleOnly_StripBaseUrl_StripsRootAndLocalePrefixedBaseUrlsCleanly_Stripped,
} from '../../types/tests/lib/default-locale-only.test.d.ts';

/**
 * Tests - Lib - Default Locale Only - Is Safe Default Locale Only Path.
 *
 * @since 0.71.0
 */
describe('isSafeDefaultLocaleOnlyPath', () => {
  it('accepts safe relative route paths', () => {
    const candidates: Tests_Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_AcceptsSafeRelativeRoutePaths_Candidates = [
      '/privacy',
      '/privacy/',
      'privacy',
      '/legal/privacy-policy',
      'legal/terms/',
    ];

    for (const candidate of candidates) {
      strictEqual(isSafeDefaultLocaleOnlyPath(candidate), true, candidate);
    }

    return;
  });

  it('rejects unsafe or root route paths', () => {
    const candidates: Tests_Lib_DefaultLocaleOnly_IsSafeDefaultLocaleOnlyPath_RejectsUnsafeOrRootRoutePaths_Candidates = [
      '',
      '   ',
      '/',
      '//example.com/privacy',
      'https://example.com/privacy',
      'mailto:test@example.com',
      'pathname:///privacy',
      '../privacy',
      '/legal/../privacy',
      '/./privacy',
      '/privacy?tab=1',
      '/privacy#cookies',
      'legal\\privacy',
      '/privacy\0',
      '/privacy\n',
      '/privacy\r',
      '/privacy\x7f',
      '/privacy policy',
      '/legal/\tterms',
      '/%2e%2e/admin',
      '/a%2fb',
      '/a%00b',
      '/**',
      '/privacy*',
      '/legal/[a]',
      '/legal/{a,b}',
      '/!privacy',
      '/(privacy)',
      '/privacy+',
      '/@privacy',
    ];

    for (const candidate of candidates) {
      strictEqual(isSafeDefaultLocaleOnlyPath(candidate), false, candidate);
    }

    return;
  });

  return;
});

/**
 * Tests - Lib - Default Locale Only - Normalize Default Locale Only Path.
 *
 * @since 0.71.0
 */
describe('normalizeDefaultLocaleOnlyPath', () => {
  it('normalizes slashes consistently', () => {
    const normalized: Tests_Lib_DefaultLocaleOnly_NormalizeDefaultLocaleOnlyPath_NormalizesSlashesConsistently_Normalized = normalizeDefaultLocaleOnlyPath('/privacy/');

    strictEqual(normalized, '/privacy');
    strictEqual(normalizeDefaultLocaleOnlyPath('privacy'), '/privacy');
    strictEqual(normalizeDefaultLocaleOnlyPath(' /legal/terms/ '), '/legal/terms');
    strictEqual(normalizeDefaultLocaleOnlyPath('/'), '/');

    return;
  });

  return;
});

/**
 * Tests - Lib - Default Locale Only - Strip Base URL.
 *
 * @since 0.71.0
 */
describe('stripBaseUrl', () => {
  it('strips root and locale-prefixed baseUrls cleanly', () => {
    const stripped: Tests_Lib_DefaultLocaleOnly_StripBaseUrl_StripsRootAndLocalePrefixedBaseUrlsCleanly_Stripped = stripBaseUrl('/privacy/', '/');

    strictEqual(stripped, '/privacy');
    strictEqual(stripBaseUrl('/fr/privacy/', '/fr/'), '/privacy');
    strictEqual(stripBaseUrl('/docs-site/fr/legal/terms', '/docs-site/fr/'), '/legal/terms');
    strictEqual(stripBaseUrl('/fr', '/fr/'), '/');
    strictEqual(stripBaseUrl('/fr/', '/fr/'), '/');

    return;
  });

  return;
});

/**
 * Tests - Lib - Default Locale Only - Is Default Locale Only Path.
 *
 * @since 0.71.0
 */
describe('isDefaultLocaleOnlyPath', () => {
  it('matches routes regardless of slashes and baseUrl', () => {
    const paths: Tests_Lib_DefaultLocaleOnly_IsDefaultLocaleOnlyPath_MatchesRoutesRegardlessOfSlashesAndBaseUrl_Paths = ['/privacy'];

    strictEqual(isDefaultLocaleOnlyPath('/fr/privacy/', '/fr/', paths), true);
    strictEqual(isDefaultLocaleOnlyPath('/fr/privacy', '/fr/', ['privacy/']), true);
    strictEqual(isDefaultLocaleOnlyPath('/docs-site/zh-Hans/legal/terms/', '/docs-site/zh-Hans/', ['/legal/terms']), true);
    strictEqual(isDefaultLocaleOnlyPath('/fr/docs/intro/', '/fr/', paths), false);
    strictEqual(isDefaultLocaleOnlyPath('/fr/', '/fr/', paths), false);
    strictEqual(isDefaultLocaleOnlyPath('/fr/privacy/', '/fr/', []), false);

    return;
  });

  return;
});

/**
 * Tests - Lib - Default Locale Only - Build Default Locale Only Sitemap Ignore Patterns.
 *
 * @since 0.71.0
 */
describe('buildDefaultLocaleOnlySitemapIgnorePatterns', () => {
  it('generates trailing and non-trailing patterns with baseUrl and deduplicates', () => {
    const patterns: Tests_Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_GeneratesTrailingAndNonTrailingPatternsWithBaseUrlAndDeduplicates_Patterns = buildDefaultLocaleOnlySitemapIgnorePatterns(
      '/docs-site/fr/',
      [
        '/privacy',
        'privacy/',
        '/legal/terms/',
      ],
    );

    deepStrictEqual(patterns, [
      '/docs-site/fr/privacy',
      '/docs-site/fr/privacy/',
      '/docs-site/fr/legal/terms',
      '/docs-site/fr/legal/terms/',
    ]);

    return;
  });

  it('skips unsafe entries and escapes glob metacharacters in baseUrl', () => {
    const patterns: Tests_Lib_DefaultLocaleOnly_BuildDefaultLocaleOnlySitemapIgnorePatterns_SkipsUnsafeEntriesAndEscapesGlobMetacharactersInBaseUrl_Patterns = buildDefaultLocaleOnlySitemapIgnorePatterns(
      '/docs+(1)/fr/',
      [
        '/privacy',
        '/**',
        '../admin',
        '/%2e%2e/secret',
        '/',
      ],
    );

    deepStrictEqual(patterns, [
      '/docs\\+\\(1\\)/fr/privacy',
      '/docs\\+\\(1\\)/fr/privacy/',
    ]);

    return;
  });

  return;
});

/**
 * Tests - Lib - Default Locale Only - Resolve Default Locale Href.
 *
 * @since 0.71.0
 */
describe('resolveDefaultLocaleHref', () => {
  it('rewrites matching internal links on non-default locales with trailingSlash and baseUrl', () => {
    const withSlashResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithSlashResult = resolveDefaultLocaleHref({
      href: '/privacy',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const noSlashResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_NoSlashResult = resolveDefaultLocaleHref({
      href: '/privacy/',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: false,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const customBaseResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_CustomBaseResult = resolveDefaultLocaleHref({
      href: '/legal/terms',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/docs-site/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/legal/terms/'],
    });
    const withHashResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithHashResult = resolveDefaultLocaleHref({
      href: '/privacy#cookies',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const withQueryResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithQueryResult = resolveDefaultLocaleHref({
      href: '/privacy?lang=en',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const withQueryAndHashResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_WithQueryAndHashResult = resolveDefaultLocaleHref({
      href: '/privacy?lang=en#cookies',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const undefinedTrailingSlashNoSlashResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_UndefinedTrailingSlashNoSlashResult = resolveDefaultLocaleHref({
      href: '/privacy',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: undefined,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const undefinedTrailingSlashWithSlashResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_RewritesMatchingInternalLinksOnNonDefaultLocalesWithTrailingSlashAndBaseUrl_UndefinedTrailingSlashWithSlashResult = resolveDefaultLocaleHref({
      href: '/privacy/',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: undefined,
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    deepStrictEqual(withSlashResult, {
      to: 'pathname:///privacy/',
      isRewritten: true,
    });
    deepStrictEqual(noSlashResult, {
      to: 'pathname:///privacy',
      isRewritten: true,
    });
    deepStrictEqual(customBaseResult, {
      to: 'pathname:///docs-site/legal/terms/',
      isRewritten: true,
    });
    deepStrictEqual(withHashResult, {
      to: 'pathname:///privacy/#cookies',
      isRewritten: true,
    });
    deepStrictEqual(withQueryResult, {
      to: 'pathname:///privacy/?lang=en',
      isRewritten: true,
    });
    deepStrictEqual(withQueryAndHashResult, {
      to: 'pathname:///privacy/?lang=en#cookies',
      isRewritten: true,
    });
    deepStrictEqual(undefinedTrailingSlashNoSlashResult, {
      to: 'pathname:///privacy',
      isRewritten: true,
    });
    deepStrictEqual(undefinedTrailingSlashWithSlashResult, {
      to: 'pathname:///privacy/',
      isRewritten: true,
    });

    return;
  });

  it('leaves external, default-locale, and non-matching links unchanged', () => {
    const defaultLocaleResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_LeavesExternalDefaultLocaleAndNonMatchingLinksUnchanged_DefaultLocaleResult = resolveDefaultLocaleHref({
      href: '/privacy',
      currentLocale: 'en',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const nonMatchingResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_LeavesExternalDefaultLocaleAndNonMatchingLinksUnchanged_NonMatchingResult = resolveDefaultLocaleHref({
      href: '/docs/intro',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/privacy'],
    });
    const externalResult: Tests_Lib_DefaultLocaleOnly_ResolveDefaultLocaleHref_LeavesExternalDefaultLocaleAndNonMatchingLinksUnchanged_ExternalResult = resolveDefaultLocaleHref({
      href: 'https://example.com/privacy',
      currentLocale: 'fr',
      defaultLocale: 'en',
      defaultLocaleBaseUrl: '/',
      trailingSlash: true,
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    deepStrictEqual(defaultLocaleResult, {
      to: '/privacy',
      isRewritten: false,
    });
    deepStrictEqual(nonMatchingResult, {
      to: '/docs/intro',
      isRewritten: false,
    });
    deepStrictEqual(externalResult, {
      to: 'https://example.com/privacy',
      isRewritten: false,
    });

    return;
  });

  return;
});
