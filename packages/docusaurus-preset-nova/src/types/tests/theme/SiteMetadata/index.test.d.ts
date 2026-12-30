import type { ThemeConfig } from '@docusaurus/theme-common';
import type { DocusaurusContext } from '@docusaurus/types';
import type { vi } from 'vitest';

/**
 * Tests - Theme - Site Metadata - Docusaurus Head - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusHead_MockModule_Default = string;

export type Tests_Theme_SiteMetadata_Index_DocusaurusHead_MockModule = Readonly<{
  default: Tests_Theme_SiteMetadata_Index_DocusaurusHead_MockModule_Default;
}>;

/**
 * Tests - Theme - Site Metadata - Docusaurus Router - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusRouter_MockModule_UseLocation = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusRouter_MockModule = Readonly<{
  useLocation: Tests_Theme_SiteMetadata_Index_DocusaurusRouter_MockModule_UseLocation;
}>;

/**
 * Tests - Theme - Site Metadata - Docusaurus Theme Common - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommon_MockModule_PageMetadata = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommon_MockModule_UseThemeConfig = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommon_MockModule = Readonly<{
  PageMetadata: Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommon_MockModule_PageMetadata;
  useThemeConfig: Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommon_MockModule_UseThemeConfig;
}>;

/**
 * Tests - Theme - Site Metadata - Docusaurus Theme Common Internal - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommonInternal_MockModule_DefaultSearchTag = string;

export type Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommonInternal_MockModule_UseAlternatePageUtils = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommonInternal_MockModule = Readonly<{
  DEFAULT_SEARCH_TAG: Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommonInternal_MockModule_DefaultSearchTag;
  useAlternatePageUtils: Tests_Theme_SiteMetadata_Index_DocusaurusThemeCommonInternal_MockModule_UseAlternatePageUtils;
}>;

/**
 * Tests - Theme - Site Metadata - Docusaurus Use Base URL - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusUseBaseUrl_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusUseBaseUrl_MockModule = Readonly<{
  default: Tests_Theme_SiteMetadata_Index_DocusaurusUseBaseUrl_MockModule_Default;
}>;

/**
 * Tests - Theme - Site Metadata - Docusaurus Use Docusaurus Context - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusUseDocusaurusContext_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusUseDocusaurusContext_MockModule = Readonly<{
  default: Tests_Theme_SiteMetadata_Index_DocusaurusUseDocusaurusContext_MockModule_Default;
}>;

/**
 * Tests - Theme - Site Metadata - Docusaurus Use Global Data - Mock Module.
 *
 * @since 0.71.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusUseGlobalData_MockModule_UsePluginData = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusUseGlobalData_MockModule = Readonly<{
  usePluginData: Tests_Theme_SiteMetadata_Index_DocusaurusUseGlobalData_MockModule_UsePluginData;
}>;

/**
 * Tests - Theme - Site Metadata - Docusaurus Utils Common - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_DocusaurusUtilsCommon_MockModule_ApplyTrailingSlash = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_DocusaurusUtilsCommon_MockModule = Readonly<{
  applyTrailingSlash: Tests_Theme_SiteMetadata_Index_DocusaurusUtilsCommon_MockModule_ApplyTrailingSlash;
}>;

/**
 * Tests - Theme - Site Metadata - Site Metadata - Adds Site Description To Open Graph.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_Markup = string;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_DescriptionMarker = string;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_AddsSiteDescriptionToOpenGraph_DescriptionCount = number;

/**
 * Tests - Theme - Site Metadata - Site Metadata - Emits All Hreflang Links And No Noindex On Non Matching Routes.
 *
 * @since 0.71.0
 */
export type Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_ContextValue = DocusaurusContext;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_ContextCast = unknown;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsAllHreflangLinksAndNoNoindexOnNonMatchingRoutes_Markup = string;

/**
 * Tests - Theme - Site Metadata - Site Metadata - Emits Canonical Og Url And Noindex While Omits Non Default Hreflang On Non Default Locale.
 *
 * @since 0.71.0
 */
export type Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_ContextValue = DocusaurusContext;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_ContextCast = unknown;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_EmitsCanonicalOgUrlAndNoindexWhileOmittingNonDefaultHreflangOnNonDefaultLocale_Markup = string;

/**
 * Tests - Theme - Site Metadata - Site Metadata - Omits Non Default Hreflang Without Noindex On Default Locale Matching Route.
 *
 * @since 0.71.0
 */
export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_ContextValue = DocusaurusContext;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_ContextCast = unknown;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OmitsNonDefaultHreflangWithoutNoindexOnDefaultLocaleMatchingRoute_Markup = string;

/**
 * Tests - Theme - Site Metadata - Site Metadata - Overrides Configured Robots Metadata With Noindex On Non Default Locale.
 *
 * @since 0.71.0
 */
export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ThemeConfigValue = ThemeConfig;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ThemeConfigCast = unknown;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ContextValue = DocusaurusContext;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_ContextCast = unknown;

export type Tests_Theme_SiteMetadata_Index_SiteMetadata_OverridesConfiguredRobotsMetadataWithNoindexOnNonDefaultLocale_Markup = string;

/**
 * Tests - Theme - Site Metadata - Theme Search Metadata - Mock Module.
 *
 * @since 0.35.0
 */
export type Tests_Theme_SiteMetadata_Index_ThemeSearchMetadata_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Theme_SiteMetadata_Index_ThemeSearchMetadata_MockModule = Readonly<{
  default: Tests_Theme_SiteMetadata_Index_ThemeSearchMetadata_MockModule_Default;
}>;
