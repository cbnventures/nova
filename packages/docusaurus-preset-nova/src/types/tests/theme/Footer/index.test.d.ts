import type { DocusaurusContext } from '@docusaurus/types';
import type { CheerioAPI } from 'cheerio';
import type { ComponentProps, JSX } from 'react';

/**
 * Tests - Theme - Footer - Index - Docusaurus Link.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_DocusaurusLink_Link = (properties: ComponentProps<'a'> & {
  to?: string;
  autoAddBaseUrl?: boolean;
}) => JSX.Element;

/**
 * Tests - Theme - Footer - Index - Docusaurus Theme Common.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_DocusaurusThemeCommon_UseThemeConfig = () => Record<string, unknown>;

/**
 * Tests - Theme - Footer - Index - Docusaurus Translate.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_DocusaurusTranslate_Translate = (descriptor: {
  id: string;
}) => string;

/**
 * Tests - Theme - Footer - Index - Docusaurus Use Docusaurus Context.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_DocusaurusUseDocusaurusContext_UseDocusaurusContext = () => {
  siteConfig: {
    url: string;
  };
};

/**
 * Tests - Theme - Footer - Index - Docusaurus Use Global Data.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_DocusaurusUseGlobalData_UsePluginData = () => unknown;

/**
 * Tests - Theme - Footer - Index - Footer - Renders Nothing When Footer Configuration Is Disabled Or Missing.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_Footer_RendersNothingWhenFooterConfigurationIsDisabledOrMissing_FooterMarkup = string;

/**
 * Tests - Theme - Footer - Index - Footer - Renders One Translated Preferences Button In Each Enabled Footer Even Without Credit.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_Footer_RendersOneTranslatedPreferencesButtonInEachEnabledFooterEvenWithoutCredit_EnabledFooterMarkup = string;

/**
 * Tests - Theme - Footer - Index - Footer - Renders Sections Social Links CTA Variants And Credit Across Every Footer Layout.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_Footer_RendersSectionsSocialLinksCTAVariantsAndCreditAcrossEveryFooterLayout_FooterMarkup = CheerioAPI;

/**
 * Tests - Theme - Footer - Index - Footer - Rewrites Matching Default Locale Only Links Across All Four Footer Variants On Non Default Locales.
 *
 * @since 0.71.0
 */
export type Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_ContextValue = DocusaurusContext;

export type Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_ContextCast = unknown;

export type Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_FooterMarkup = CheerioAPI;

/**
 * Tests - Theme - Footer - Index - Iconify React Offline.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_IconifyReactOffline_Icon = keyof JSX.IntrinsicElements;

/**
 * Tests - Theme - Footer - Index - Theme Icon External Link.
 *
 * @since 0.63.0
 */
export type Tests_Theme_Footer_Index_ThemeIconExternalLink_IconExternalLink = keyof JSX.IntrinsicElements;
