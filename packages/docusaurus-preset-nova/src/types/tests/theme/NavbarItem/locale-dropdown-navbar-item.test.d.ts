import type { DocusaurusContext } from '@docusaurus/types';
import type { CheerioAPI } from 'cheerio';
import type { ComponentProps, JSX } from 'react';
import type { vi } from 'vitest';

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Docusaurus Link.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusLink_Link = (properties: ComponentProps<'a'> & {
  to?: string;
  autoAddBaseUrl?: boolean;
}) => JSX.Element;

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Docusaurus Router - Mock Module.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusRouter_MockModule_UseLocation = ReturnType<typeof vi['fn']>;

export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusRouter_MockModule = Readonly<{
  useLocation: Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusRouter_MockModule_UseLocation;
}>;

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Docusaurus Theme Common Internal - Mock Module.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusThemeCommonInternal_MockModule_UseAlternatePageUtils = ReturnType<typeof vi['fn']>;

export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusThemeCommonInternal_MockModule = Readonly<{
  useAlternatePageUtils: Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusThemeCommonInternal_MockModule_UseAlternatePageUtils;
}>;

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Docusaurus Use Docusaurus Context - Mock Module.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusUseDocusaurusContext_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusUseDocusaurusContext_MockModule = Readonly<{
  default: Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusUseDocusaurusContext_MockModule_Default;
}>;

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Docusaurus Use Global Data - Mock Module.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusUseGlobalData_MockModule_UsePluginData = ReturnType<typeof vi['fn']>;

export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusUseGlobalData_MockModule = Readonly<{
  usePluginData: Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusUseGlobalData_MockModule_UsePluginData;
}>;

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Iconify React Offline.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_IconifyReactOffline_Icon = keyof JSX.IntrinsicElements;

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Locale Dropdown Navbar Item - Links To Localized Route On Normal Pages.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToLocalizedRouteOnNormalPages_Markup = CheerioAPI;

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Locale Dropdown Navbar Item - Links To Target Locale Homepage When On A Default Locale Only Path.
 *
 * @since 0.71.0
 */
export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_ContextValue = DocusaurusContext;

export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_ContextCast = unknown;

export type Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_Markup = CheerioAPI;
