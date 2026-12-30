import { strictEqual } from 'node:assert/strict';

import { useLocation } from '@docusaurus/router';
import { useThemeConfig } from '@docusaurus/theme-common';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import { applyTrailingSlash } from '@docusaurus/utils-common';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, vi } from 'vitest';

import SiteMetadata from '../../../theme/SiteMetadata/index.js';

import type {
  Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_DescriptionCount,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_DescriptionMarker,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_Markup,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_ContextCast,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_ContextValue,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_Markup,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_ContextCast,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_ContextValue,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_Markup,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_ContextCast,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_ContextValue,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_Markup,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ContextCast,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ContextValue,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_Markup,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ThemeConfigCast,
  Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ThemeConfigValue,
} from '../../../types/tests/theme/SiteMetadata/index.test.d.ts';

vi.mock('@docusaurus/Head', () => ({
  default: 'head',
}));

vi.mock('@docusaurus/router', () => ({
  useLocation: vi.fn(() => ({
    pathname: '/tags/sample/',
  })),
}));

vi.mock('@docusaurus/theme-common', () => ({
  PageMetadata: vi.fn(),
  useThemeConfig: vi.fn(() => ({
    site: {
      metadata: [{
        name: 'description',
        content: 'Site description.',
      }],
    },
  })),
}));

vi.mock('@docusaurus/theme-common/internal', () => ({
  DEFAULT_SEARCH_TAG: 'default',
  useAlternatePageUtils: vi.fn(() => ({
    createUrl: vi.fn(() => 'https://www.example.com/tags/sample/'),
  })),
}));

vi.mock('@docusaurus/useBaseUrl', () => ({
  default: vi.fn(() => '/tags/sample/'),
}));

vi.mock('@docusaurus/useDocusaurusContext', () => ({
  default: vi.fn(() => ({
    i18n: {
      currentLocale: 'en',
      defaultLocale: 'en',
      localeConfigs: {
        en: {
          htmlLang: 'en',
        },
      },
    },
    siteConfig: {
      baseUrl: '/',
      trailingSlash: true,
      url: 'https://www.example.com',
    },
  })),
}));

vi.mock('@docusaurus/useGlobalData', () => ({
  usePluginData: vi.fn(() => ({})),
}));

vi.mock('@docusaurus/utils-common', () => ({
  applyTrailingSlash: vi.fn(() => '/tags/sample/'),
}));

vi.mock('@theme/SearchMetadata', () => ({
  default: vi.fn(),
}));

/**
 * Tests - Theme - Site Metadata - Site Metadata.
 *
 * @since 0.35.0
 */
describe('SiteMetadata', async () => {
  it('adds site description to Open Graph', () => {
    const markup: Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_Markup = renderToStaticMarkup(SiteMetadata());
    const descriptionMarker: Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_DescriptionMarker = 'property="og:description"';
    const descriptionCount: Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_DescriptionCount = markup.split(descriptionMarker).length - 1;

    strictEqual(markup.includes('<meta property="og:description" content="Site description."/>'), true);
    strictEqual(descriptionCount, 1);

    return;
  });

  it('emits canonical, og:url, and noindex while omitting non-default hreflang on non-default locale', () => {
    vi.mocked(useLocation).mockReturnValue({
      pathname: '/fr/privacy/',
      search: '',
      hash: '',
      state: undefined,
      key: 'default',
    });

    vi.mocked(useBaseUrl).mockReturnValue('/fr/privacy/');

    vi.mocked(applyTrailingSlash).mockReturnValue('/fr/privacy/');

    vi.mocked(usePluginData).mockReturnValue({
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    const contextValue: Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_ContextValue = {
      i18n: {
        currentLocale: 'fr',
        defaultLocale: 'en',
        localeConfigs: {
          en: {
            htmlLang: 'en',
            baseUrl: '/',
            url: 'https://www.example.com',
          },
          fr: {
            htmlLang: 'fr',
            baseUrl: '/fr/',
            url: 'https://www.example.com',
          },
        },
      },
      siteConfig: {
        baseUrl: '/fr/',
        trailingSlash: true,
        url: 'https://www.example.com',
      },
    } as Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_ContextCast as Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_ContextValue;

    vi.mocked(useDocusaurusContext).mockReturnValue(contextValue);

    vi.mocked(useAlternatePageUtils).mockReturnValue({
      createUrl: vi.fn((params) => ((params['locale'] === 'en') ? 'https://www.example.com/privacy/' : `https://www.example.com/${params['locale']}/privacy/`)),
    });

    const markup: Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_Markup = renderToStaticMarkup(SiteMetadata());

    strictEqual(markup.includes('<link rel="canonical" href="https://www.example.com/privacy/"/>'), true);
    strictEqual(markup.includes('<meta property="og:url" content="https://www.example.com/privacy/"/>'), true);
    strictEqual(markup.includes('<meta name="robots" content="noindex"/>'), true);
    strictEqual(markup.includes('hrefLang="en"'), true);
    strictEqual(markup.includes('hrefLang="x-default"'), true);
    strictEqual(markup.includes('hrefLang="fr"'), false);

    return;
  });

  it('omits non-default hreflang without noindex on default locale matching route', () => {
    vi.mocked(useLocation).mockReturnValue({
      pathname: '/privacy/',
      search: '',
      hash: '',
      state: undefined,
      key: 'default',
    });

    vi.mocked(useBaseUrl).mockReturnValue('/privacy/');

    vi.mocked(applyTrailingSlash).mockReturnValue('/privacy/');

    vi.mocked(usePluginData).mockReturnValue({
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    const contextValue: Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_ContextValue = {
      i18n: {
        currentLocale: 'en',
        defaultLocale: 'en',
        localeConfigs: {
          en: {
            htmlLang: 'en',
            baseUrl: '/',
            url: 'https://www.example.com',
          },
          fr: {
            htmlLang: 'fr',
            baseUrl: '/fr/',
            url: 'https://www.example.com',
          },
        },
      },
      siteConfig: {
        baseUrl: '/',
        trailingSlash: true,
        url: 'https://www.example.com',
      },
    } as Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_ContextCast as Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_ContextValue;

    vi.mocked(useDocusaurusContext).mockReturnValue(contextValue);

    vi.mocked(useAlternatePageUtils).mockReturnValue({
      createUrl: vi.fn((params) => ((params['locale'] === 'en') ? 'https://www.example.com/privacy/' : `https://www.example.com/${params['locale']}/privacy/`)),
    });

    const markup: Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_Markup = renderToStaticMarkup(SiteMetadata());

    strictEqual(markup.includes('<link rel="canonical" href="https://www.example.com/privacy/"/>'), true);
    strictEqual(markup.includes('<meta property="og:url" content="https://www.example.com/privacy/"/>'), true);
    strictEqual(markup.includes('content="noindex"'), false);
    strictEqual(markup.includes('hrefLang="en"'), true);
    strictEqual(markup.includes('hrefLang="x-default"'), true);
    strictEqual(markup.includes('hrefLang="fr"'), false);

    return;
  });

  it('emits all hreflang links and no noindex on non-matching routes', () => {
    vi.mocked(useLocation).mockReturnValue({
      pathname: '/fr/docs/intro/',
      search: '',
      hash: '',
      state: undefined,
      key: 'default',
    });

    vi.mocked(useBaseUrl).mockReturnValue('/fr/docs/intro/');

    vi.mocked(applyTrailingSlash).mockReturnValue('/fr/docs/intro/');

    vi.mocked(usePluginData).mockReturnValue({
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    const contextValue: Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_ContextValue = {
      i18n: {
        currentLocale: 'fr',
        defaultLocale: 'en',
        localeConfigs: {
          en: {
            htmlLang: 'en',
            baseUrl: '/',
            url: 'https://www.example.com',
          },
          fr: {
            htmlLang: 'fr',
            baseUrl: '/fr/',
            url: 'https://www.example.com',
          },
        },
      },
      siteConfig: {
        baseUrl: '/fr/',
        trailingSlash: true,
        url: 'https://www.example.com',
      },
    } as Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_ContextCast as Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_ContextValue;

    vi.mocked(useDocusaurusContext).mockReturnValue(contextValue);

    vi.mocked(useAlternatePageUtils).mockReturnValue({
      createUrl: vi.fn((params) => ((params['locale'] === 'en') ? 'https://www.example.com/docs/intro/' : `https://www.example.com/${params['locale']}/docs/intro/`)),
    });

    const markup: Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_Markup = renderToStaticMarkup(SiteMetadata());

    strictEqual(markup.includes('<link rel="canonical" href="https://www.example.com/fr/docs/intro/"/>'), true);
    strictEqual(markup.includes('<meta property="og:url" content="https://www.example.com/fr/docs/intro/"/>'), true);
    strictEqual(markup.includes('content="noindex"'), false);
    strictEqual(markup.includes('hrefLang="en"'), true);
    strictEqual(markup.includes('hrefLang="fr"'), true);
    strictEqual(markup.includes('hrefLang="x-default"'), true);

    return;
  });

  it('overrides configured robots metadata with noindex on non-default locale', () => {
    const themeConfigValue: Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ThemeConfigValue = {
      site: {
        metadata: [
          {
            name: 'description',
            content: 'Site description.',
          },
          {
            name: 'robots',
            content: 'index,follow',
          },
          {
            name: 'Robots',
            content: 'index',
          },
          {
            name: ' robots ',
            content: 'all',
          },
          {
            property: 'og:type',
            content: 'website',
          },
        ],
      },
    } as Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ThemeConfigCast as Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ThemeConfigValue;

    vi.mocked(useThemeConfig).mockReturnValue(themeConfigValue);

    vi.mocked(useLocation).mockReturnValue({
      pathname: '/fr/privacy/',
      search: '',
      hash: '',
      state: undefined,
      key: 'default',
    });

    vi.mocked(useBaseUrl).mockReturnValue('/fr/privacy/');

    vi.mocked(applyTrailingSlash).mockReturnValue('/fr/privacy/');

    vi.mocked(usePluginData).mockReturnValue({
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    const contextValue: Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ContextValue = {
      i18n: {
        currentLocale: 'fr',
        defaultLocale: 'en',
        localeConfigs: {
          en: {
            htmlLang: 'en',
            baseUrl: '/',
            url: 'https://www.example.com',
          },
          fr: {
            htmlLang: 'fr',
            baseUrl: '/fr/',
            url: 'https://www.example.com',
          },
        },
      },
      siteConfig: {
        baseUrl: '/fr/',
        trailingSlash: true,
        url: 'https://www.example.com',
      },
    } as Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ContextCast as Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ContextValue;

    vi.mocked(useDocusaurusContext).mockReturnValue(contextValue);

    vi.mocked(useAlternatePageUtils).mockReturnValue({
      createUrl: vi.fn((params) => ((params['locale'] === 'en') ? 'https://www.example.com/privacy/' : `https://www.example.com/${params['locale']}/privacy/`)),
    });

    const markup: Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_Markup = renderToStaticMarkup(SiteMetadata());

    strictEqual(markup.includes('<meta name="robots" content="noindex"/>'), true);
    strictEqual(markup.includes('index,follow'), false);
    strictEqual(markup.includes('name="Robots"'), false);
    strictEqual(markup.includes('content="all"'), false);
    strictEqual(markup.indexOf('<meta name="description" content="Site description."/>') < markup.indexOf('<meta name="robots" content="noindex"/>'), true);

    return;
  });

  return;
});
