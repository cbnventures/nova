import { strictEqual } from 'node:assert/strict';

import { useLocation } from '@docusaurus/router';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import { load } from 'cheerio';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, vi } from 'vitest';

import LocaleDropdownNavbarItem from '../../../theme/NavbarItem/locale-dropdown-navbar-item.js';

import type {
  Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusLink_Link,
  Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_IconifyReactOffline_Icon,
  Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToLocalizedRouteOnNormalPages_Markup,
  Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_ContextCast,
  Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_ContextValue,
  Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_Markup,
} from '../../../types/tests/theme/NavbarItem/locale-dropdown-navbar-item.test.d.ts';

vi.mock('@docusaurus/Link', () => ({
  default: vi.fn<Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_DocusaurusLink_Link>((properties) => createElement('a', {
    'className': properties['className'],
    'href': properties['to'],
    'target': properties['target'],
    'data-auto-add-base-url': String(properties['autoAddBaseUrl']),
  }, properties['children'])),
}));

vi.mock('@iconify/react/offline', () => ({
  Icon: 'span' satisfies Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_IconifyReactOffline_Icon,
}));

vi.mock('@docusaurus/router', () => ({
  useLocation: vi.fn(() => ({
    pathname: '/privacy/',
  })),
}));

vi.mock('@docusaurus/theme-common/internal', () => ({
  useAlternatePageUtils: vi.fn(() => ({
    createUrl: vi.fn((params) => ((params['locale'] === 'en') ? '/privacy/' : `/${params['locale']}/privacy/`)),
  })),
}));

vi.mock('@docusaurus/useDocusaurusContext', () => ({
  default: vi.fn(() => ({
    i18n: {
      currentLocale: 'en',
      defaultLocale: 'en',
      locales: [
        'en',
        'fr',
        'de',
      ],
      localeConfigs: {
        en: {
          label: 'English',
          baseUrl: '/',
        },
        fr: {
          label: 'Français',
          baseUrl: '/fr/',
        },
        de: {
          label: 'Deutsch',
          baseUrl: '/de/',
        },
      },
    },
    siteConfig: {
      baseUrl: '/',
    },
  })),
}));

vi.mock('@docusaurus/useGlobalData', () => ({
  usePluginData: vi.fn(() => ({
    defaultLocaleOnlyPaths: ['/privacy'],
  })),
}));

/**
 * Tests - Theme - Navbar Item - Locale Dropdown Navbar Item - Locale Dropdown Navbar Item.
 *
 * @since 0.71.0
 */
describe('LocaleDropdownNavbarItem', () => {
  it('links to target locale homepage when on a default-locale-only path', () => {
    vi.mocked(useLocation).mockReturnValue({
      pathname: '/privacy/',
      search: '',
      hash: '',
      state: undefined,
      key: 'default',
    });

    vi.mocked(usePluginData).mockReturnValue({
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    const contextValue: Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_ContextValue = {
      i18n: {
        currentLocale: 'en',
        defaultLocale: 'en',
        locales: [
          'en',
          'fr',
          'de',
        ],
        localeConfigs: {
          en: {
            label: 'English',
            baseUrl: '/',
          },
          fr: {
            label: 'Français',
            baseUrl: '/fr/',
          },
          de: {
            label: 'Deutsch',
            baseUrl: '/de/',
          },
        },
      },
      siteConfig: {
        baseUrl: '/',
      },
    } as Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_ContextCast as Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_ContextValue;

    vi.mocked(useDocusaurusContext).mockReturnValue(contextValue);

    vi.mocked(useAlternatePageUtils).mockReturnValue({
      createUrl: vi.fn((params) => ((params['locale'] === 'en') ? '/privacy/' : `/${params['locale']}/privacy/`)),
    });

    const markup: Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToTargetLocaleHomepageWhenOnADefaultLocaleOnlyPath_Markup = load(renderToStaticMarkup(createElement(LocaleDropdownNavbarItem, {})));

    strictEqual(markup('a:contains("English")').attr('href'), 'pathname:///privacy/');
    strictEqual(markup('a:contains("Français")').attr('href'), 'pathname:///fr/');
    strictEqual(markup('a:contains("Deutsch")').attr('href'), 'pathname:///de/');

    return;
  });

  it('links to localized route on normal pages', () => {
    vi.mocked(useLocation).mockReturnValue({
      pathname: '/docs/intro/',
      search: '',
      hash: '',
      state: undefined,
      key: 'default',
    });

    vi.mocked(usePluginData).mockReturnValue({
      defaultLocaleOnlyPaths: ['/privacy'],
    });

    vi.mocked(useAlternatePageUtils).mockReturnValue({
      createUrl: vi.fn((params) => ((params['locale'] === 'en') ? '/docs/intro/' : `/${params['locale']}/docs/intro/`)),
    });

    const markup: Tests_Theme_NavbarItem_LocaleDropdownNavbarItem_LocaleDropdownNavbarItem_LinksToLocalizedRouteOnNormalPages_Markup = load(renderToStaticMarkup(createElement(LocaleDropdownNavbarItem, {})));

    strictEqual(markup('a:contains("English")').attr('href'), 'pathname:///docs/intro/');
    strictEqual(markup('a:contains("Français")').attr('href'), 'pathname:///fr/docs/intro/');
    strictEqual(markup('a:contains("Deutsch")').attr('href'), 'pathname:///de/docs/intro/');

    return;
  });

  return;
});
