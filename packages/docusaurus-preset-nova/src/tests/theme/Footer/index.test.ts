import { strictEqual } from 'node:assert/strict';

import { useThemeConfig } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import { load } from 'cheerio';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, vi } from 'vitest';

import Footer from '../../../theme/Footer/index.js';

import type {
  Tests_Theme_Footer_Index_DocusaurusLink_Link,
  Tests_Theme_Footer_Index_DocusaurusThemeCommon_UseThemeConfig,
  Tests_Theme_Footer_Index_DocusaurusTranslate_Translate,
  Tests_Theme_Footer_Index_DocusaurusUseDocusaurusContext_UseDocusaurusContext,
  Tests_Theme_Footer_Index_DocusaurusUseGlobalData_UsePluginData,
  Tests_Theme_Footer_Index_Footer_RendersNothingWhenFooterConfigurationIsDisabledOrMissing_FooterMarkup,
  Tests_Theme_Footer_Index_Footer_RendersOneTranslatedPreferencesButtonInEachEnabledFooterEvenWithoutCredit_EnabledFooterMarkup,
  Tests_Theme_Footer_Index_Footer_RendersSectionsSocialLinksCTAVariantsAndCreditAcrossEveryFooterLayout_FooterMarkup,
  Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_ContextCast,
  Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_ContextValue,
  Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_FooterMarkup,
  Tests_Theme_Footer_Index_IconifyReactOffline_Icon,
  Tests_Theme_Footer_Index_ThemeIconExternalLink_IconExternalLink,
} from '../../../types/tests/theme/Footer/index.test.d.ts';

vi.mock('@docusaurus/Link', () => ({
  default: vi.fn<Tests_Theme_Footer_Index_DocusaurusLink_Link>((properties) => createElement('a', {
    'className': properties['className'],
    'href': properties['to'],
    'target': properties['target'],
    'data-auto-add-base-url': (properties['autoAddBaseUrl'] !== undefined) ? String(properties['autoAddBaseUrl']) : undefined,
  }, properties['children'])),
}));
vi.mock('@theme/IconExternalLink', () => ({ default: 'span' satisfies Tests_Theme_Footer_Index_ThemeIconExternalLink_IconExternalLink }));
vi.mock('@iconify/react/offline', () => ({ Icon: 'span' satisfies Tests_Theme_Footer_Index_IconifyReactOffline_Icon }));
vi.mock('@docusaurus/useDocusaurusContext', () => ({
  default: vi.fn<Tests_Theme_Footer_Index_DocusaurusUseDocusaurusContext_UseDocusaurusContext>(() => ({
    siteConfig: {
      url: 'https://docs.example.org',
    },
  })),
}));
vi.mock('@docusaurus/useGlobalData', () => ({ usePluginData: vi.fn<Tests_Theme_Footer_Index_DocusaurusUseGlobalData_UsePluginData>() }));
vi.mock('@docusaurus/Translate', () => ({
  translate: vi.fn<Tests_Theme_Footer_Index_DocusaurusTranslate_Translate>((descriptor) => descriptor['id']),
}));
vi.mock('@docusaurus/theme-common', () => ({
  useThemeConfig: vi.fn<Tests_Theme_Footer_Index_DocusaurusThemeCommon_UseThemeConfig>().mockReturnValue({}),
}));

/**
 * Tests - Theme - Footer - Footer.
 *
 * @since 0.63.0
 */
describe('Footer', () => {
  it('renders one translated preferences button in each enabled footer even without credit', () => {
    Reflect.set(useThemeConfig(), 'footer', {
      credit: false,
      copyright: 'Example',
      sections: {},
      layout: {},
      socialLinks: [],
    });

    for (const footerVariant of [
      'commons',
      'embassy',
      'launchpad',
      'ledger',
    ]) {
      vi.mocked(usePluginData).mockReturnValue({ footerVariant });

      strictEqual(renderToStaticMarkup(createElement(Footer, {})).includes('theme.footer.cookiePreferences'), false);

      vi.mocked(usePluginData).mockReturnValue({
        footerVariant,
        cookieGateEnabled: true,
      });

      const enabledFooterMarkup: Tests_Theme_Footer_Index_Footer_RendersOneTranslatedPreferencesButtonInEachEnabledFooterEvenWithoutCredit_EnabledFooterMarkup = renderToStaticMarkup(createElement(Footer, {}));

      strictEqual(enabledFooterMarkup.split('>theme.footer.cookiePreferences</button>').length, 2);
    }

    return;
  });

  it('renders nothing when footer configuration is disabled or missing', () => {
    vi.mocked(usePluginData).mockReturnValue({ footerVariant: 'commons' });

    for (const footerConfiguration of [
      false,
      undefined,
    ]) {
      Reflect.set(useThemeConfig(), 'footer', footerConfiguration);

      const footerMarkup: Tests_Theme_Footer_Index_Footer_RendersNothingWhenFooterConfigurationIsDisabledOrMissing_FooterMarkup = renderToStaticMarkup(createElement(Footer, {}));

      strictEqual(footerMarkup, '');
    }

    return;
  });

  it('renders sections, social links, CTA variants, and credit across every footer layout', () => {
    for (const expectation of [
      {
        variant: 'commons',
        layout: 'footer.nova-footer-commons .nova-footer-commons-sections',
        callToAction: 'nova-footer-commons-cta',
      },
      {
        variant: 'embassy',
        layout: 'footer.nova-footer-embassy .nova-footer-embassy-directory',
        callToAction: 'nova-footer-embassy-cta',
      },
      {
        variant: 'launchpad',
        layout: 'footer.nova-footer-launchpad .nova-footer-launchpad-columns',
        callToAction: 'nova-footer-launchpad-cta',
      },
      {
        variant: 'ledger',
        layout: 'footer.nova-footer-ledger .nova-footer-ledger-bar',
        callToAction: 'nova-footer-ledger-cta',
      },
      {
        variant: 'unknown',
        layout: 'footer.nova-footer-commons .nova-footer-commons-sections',
        callToAction: 'nova-footer-commons-cta',
      },
    ]) {
      Reflect.set(useThemeConfig(), 'footer', {
        copyright: 'Copyright 2026 Example',
        sections: {
          docs: [{
            label: 'Getting Started',
            href: '/docs/intro',
          }],
        },
        layout: {
          primary: {
            title: 'Documentation',
            section: 'docs',
          },
          orphan: {
            section: 'missing',
          },
        },
        socialLinks: [{
          label: 'GitHub',
          href: 'https://github.com/example',
          icon: 'mdi:github',
        }],
        cta: (expectation['variant'] === 'commons') ? 'Join the community' : {
          label: 'Get Started',
          href: '/docs/start',
        },
      });

      vi.mocked(usePluginData).mockReturnValue({
        footerVariant: expectation['variant'],
        presetCta: {
          contained: expectation['variant'] === 'commons',
        },
        creditPhraseIndex: (expectation['variant'] === 'commons') ? 2 : undefined,
      });

      const footerMarkup: Tests_Theme_Footer_Index_Footer_RendersSectionsSocialLinksCTAVariantsAndCreditAcrossEveryFooterLayout_FooterMarkup = load(renderToStaticMarkup(createElement(Footer, { className: 'custom-footer' })));

      strictEqual(footerMarkup(`${expectation['layout']} a[href="/docs/intro"]`).text(), 'Getting Started', expectation['variant']);
      strictEqual(
        footerMarkup(`${expectation['layout']} a[href="/docs/intro"]`)
          .closest('nav:not([role]), [role="navigation"]')
          .attr('aria-label'),
        (expectation['variant'] === 'ledger') ? 'theme.footer.footerLinksAriaLabel' : 'Documentation',
        `${expectation['variant']} footer link should be inside a named navigation landmark`,
      );
      strictEqual(footerMarkup('footer a[href="https://github.com/example"]').length, 1, expectation['variant']);
      strictEqual(
        footerMarkup('footer a[href="https://github.com/example"]').attr('aria-label'),
        'GitHub theme.IconExternalLink.ariaLabel',
        `${expectation['variant']} GitHub link accessible name`,
      );
      strictEqual(footerMarkup('footer a[href*="utm_source=docs.example.org"]').length > 0, true, expectation['variant']);
      strictEqual(footerMarkup('footer .custom-footer').length > 0, true, expectation['variant']);

      if (expectation['variant'] === 'commons') {
        strictEqual(footerMarkup('div.nova-footer-commons-cta-wrap.nova-container > aside.nova-footer-commons-cta').text(), 'Join the community', expectation['variant']);
        strictEqual(footerMarkup('.nova-footer-commons-cta-wrap a').length, 0, expectation['variant']);
      } else {
        strictEqual(footerMarkup(`a.${expectation['callToAction']}`).text(), 'Get Started', expectation['variant']);
        strictEqual(footerMarkup(`a.${expectation['callToAction']}`).attr('href'), '/docs/start', expectation['variant']);
      }
    }

    // Exercise undefined plugin data fallback and Ledger missing-section branch.
    Reflect.set(useThemeConfig(), 'footer', {
      credit: true,
      sections: {},
      layout: {
        primary: {
          section: 'missing',
        },
      },
      socialLinks: [],
    });

    vi.mocked(usePluginData).mockReturnValue(undefined);

    strictEqual(renderToStaticMarkup(createElement(Footer, {})).includes('nova-footer-commons'), true);

    vi.mocked(usePluginData).mockReturnValue({ footerVariant: 'ledger' });

    strictEqual(renderToStaticMarkup(createElement(Footer, {})).includes('nova-footer-ledger'), true);

    return;
  });

  it('rewrites matching default-locale-only links across all four footer variants on non-default locales', () => {
    const contextValue: Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_ContextValue = {
      siteConfig: {
        url: 'https://docs.example.org',
        baseUrl: '/docs-site/fr/',
        trailingSlash: true,
      },
      i18n: {
        currentLocale: 'fr',
        defaultLocale: 'en',
        localeConfigs: {
          en: {
            baseUrl: '/docs-site/',
          },
          fr: {
            baseUrl: '/docs-site/fr/',
          },
        },
      },
    } as Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_ContextCast as Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_ContextValue;

    vi.mocked(useDocusaurusContext).mockReturnValue(contextValue);

    Reflect.set(useThemeConfig(), 'footer', {
      credit: false,
      copyright: 'Copyright 2026 Example',
      sections: {
        legal: [
          {
            label: 'Privacy',
            href: '/privacy',
          },
          {
            label: 'Docs',
            href: '/docs/intro',
          },
        ],
      },
      layout: {
        primary: {
          title: 'Legal',
          section: 'legal',
        },
      },
      socialLinks: [],
    });

    for (const footerVariant of [
      'commons',
      'embassy',
      'launchpad',
      'ledger',
    ]) {
      vi.mocked(usePluginData).mockReturnValue({
        footerVariant,
        defaultLocaleOnlyPaths: ['/privacy'],
      });

      const footerMarkup: Tests_Theme_Footer_Index_Footer_RewritesMatchingDefaultLocaleOnlyLinksAcrossAllFourFooterVariantsOnNonDefaultLocales_FooterMarkup = load(renderToStaticMarkup(createElement(Footer, {})));

      strictEqual(footerMarkup('a:contains("Privacy")').attr('href'), 'pathname:///docs-site/privacy/', footerVariant);
      strictEqual(footerMarkup('a:contains("Privacy")').attr('target'), '_self', footerVariant);
      strictEqual(footerMarkup('a:contains("Privacy")').attr('data-auto-add-base-url'), 'false', footerVariant);
      strictEqual(footerMarkup('a:contains("Docs")').attr('href'), '/docs/intro', footerVariant);
      strictEqual(footerMarkup('a:contains("Docs")').attr('target'), undefined, footerVariant);
    }

    return;
  });

  return;
});
