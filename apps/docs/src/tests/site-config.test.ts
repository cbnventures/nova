import { deepStrictEqual, ok, strictEqual } from 'node:assert/strict';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

import theme, { validateOptions } from '@cbnventures/docusaurus-preset-nova/theme';
import { describe, it, vi } from 'vitest';

import config from '@site/docusaurus.config.js';
import { PATTERN_ISO_DATE } from '@site/src/lib/regex.js';

import type {
  Tests_SiteConfig_SiteConfig_CookieGate_CookieGate,
  Tests_SiteConfig_SiteConfig_CookieGate_ExpectedEffectiveDate,
  Tests_SiteConfig_SiteConfig_CookieGate_HeadTags,
  Tests_SiteConfig_SiteConfig_CookieGate_LastUpdated,
  Tests_SiteConfig_SiteConfig_CookieGate_Markdown,
  Tests_SiteConfig_SiteConfig_CookieGate_ParsedLastUpdated,
  Tests_SiteConfig_SiteConfig_CookieGate_ParsedPayload,
  Tests_SiteConfig_SiteConfig_CookieGate_Plugin,
  Tests_SiteConfig_SiteConfig_CookieGate_PolicyTag,
  Tests_SiteConfig_SiteConfig_CookieGate_PresetEntry,
  Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions,
  Tests_SiteConfig_SiteConfig_CookieGate_Presets,
  Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicy,
  Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicyContent,
  Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicyPath,
  Tests_SiteConfig_SiteConfig_CookieGate_SiteDir,
  Tests_SiteConfig_SiteConfig_CookieGate_TempPolicyDir,
  Tests_SiteConfig_SiteConfig_CookieGate_TempPolicyPath,
  Tests_SiteConfig_SiteConfig_FooterLegalLinks_Footer,
  Tests_SiteConfig_SiteConfig_FooterLegalLinks_LegalLinks,
  Tests_SiteConfig_SiteConfig_FooterLegalLinks_Sections,
  Tests_SiteConfig_SiteConfig_FooterLegalLinks_ThemeConfig,
  Tests_SiteConfig_SiteConfig_LegacyRedirects_LegacyPrivacyPagePath,
  Tests_SiteConfig_SiteConfig_LegacyRedirects_PrivacyPagePath,
  Tests_SiteConfig_SiteConfig_LegacyRedirects_RedirectLines,
  Tests_SiteConfig_SiteConfig_LegacyRedirects_RedirectsContent,
  Tests_SiteConfig_SiteConfig_LegacyRedirects_RedirectsPath,
  Tests_SiteConfig_SiteConfig_LegacyRedirects_TermsPagePath,
} from '@site/src/types/tests/site-config.test.d.ts';

/**
 * Tests - Site Config - Site Config.
 *
 * @since 0.0.0
 */
describe('Site config', () => {
  it('cookieGate', () => {
    const presets: Tests_SiteConfig_SiteConfig_CookieGate_Presets = config['presets'] ?? [];
    const presetEntry: Tests_SiteConfig_SiteConfig_CookieGate_PresetEntry = presets.find((entry) => Array.isArray(entry) && entry[0] === '@cbnventures/docusaurus-preset-nova');

    ok(Array.isArray(presetEntry) === true, 'Nova Docusaurus preset entry was not found');

    const presetOptions: Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions = presetEntry[1] as Tests_SiteConfig_SiteConfig_CookieGate_PresetOptions;

    ok(presetOptions !== undefined, 'Nova Docusaurus preset options were not found');

    const cookieGate: Tests_SiteConfig_SiteConfig_CookieGate_CookieGate = presetOptions['cookieGate'];

    ok(cookieGate !== undefined, 'CookieGate options were not found');
    ok('privacyPolicy' in cookieGate, 'CookieGate privacy policy option was not found');

    const privacyPolicy: Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicy = cookieGate['privacyPolicy'];

    ok(typeof privacyPolicy === 'object', 'CookieGate privacy policy options were not found');

    // Omit title and lastUpdated in config so the preset extracts them from the privacy policy page.
    deepStrictEqual(cookieGate, {
      endpoint: 'https://crumbs.cbnventures.io',
      bannerId: 'nova',
      privacyPolicy: {
        path: 'src/pages/privacy.mdx',
      },
    });

    strictEqual('title' in privacyPolicy, false, 'CookieGate privacy policy title must be omitted so the preset extracts it automatically');
    strictEqual('lastUpdated' in privacyPolicy, false, 'CookieGate privacy policy lastUpdated must be omitted so the preset extracts it automatically');

    // Run the real preset against a temp copy outside git to verify page effective-date extraction.
    const privacyPolicyPath: Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicyPath = resolve(process.cwd(), privacyPolicy['path']);
    const privacyPolicyContent: Tests_SiteConfig_SiteConfig_CookieGate_PrivacyPolicyContent = readFileSync(privacyPolicyPath, 'utf-8');
    const siteDir: Tests_SiteConfig_SiteConfig_CookieGate_SiteDir = mkdtempSync(join(tmpdir(), 'nova-docs-site-config-'));

    try {
      const tempPolicyPath: Tests_SiteConfig_SiteConfig_CookieGate_TempPolicyPath = join(siteDir, privacyPolicy['path']);
      const tempPolicyDir: Tests_SiteConfig_SiteConfig_CookieGate_TempPolicyDir = dirname(tempPolicyPath);

      mkdirSync(tempPolicyDir, { recursive: true });
      writeFileSync(tempPolicyPath, privacyPolicyContent, 'utf-8');

      const plugin: Tests_SiteConfig_SiteConfig_CookieGate_Plugin = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          defaultLocale: 'en',
          localeConfigs: {
            en: {
              direction: 'ltr',
            },
          },
        },
        siteStorage: {
          namespace: 'nova-docs-test',
          type: 'localStorage',
        },
        siteConfig: {
          themeConfig: {},
        },
      }, validateOptions({
        options: presetOptions,
        validate: vi.fn(),
      }));
      const headTags: Tests_SiteConfig_SiteConfig_CookieGate_HeadTags = plugin.injectHtmlTags()['headTags'].filter((headTag) => headTag['tagName'] === 'script');
      const policyTag: Tests_SiteConfig_SiteConfig_CookieGate_PolicyTag = headTags.find((headTag) => headTag['attributes'] !== undefined && headTag['attributes']['id'] === 'cookiegate-policy');

      ok(
        policyTag !== undefined
        && policyTag['attributes'] !== undefined
        && policyTag['innerHTML'] !== undefined,
        'CookieGate privacy policy script tag was not injected',
      );

      strictEqual(policyTag['attributes']['type'], 'application/json');

      const parsedPayload: Tests_SiteConfig_SiteConfig_CookieGate_ParsedPayload = JSON.parse(policyTag['innerHTML']) as Tests_SiteConfig_SiteConfig_CookieGate_ParsedPayload;

      strictEqual(parsedPayload['title'], 'Privacy Policy');

      const lastUpdated: Tests_SiteConfig_SiteConfig_CookieGate_LastUpdated = parsedPayload['lastUpdated'];

      ok(typeof lastUpdated === 'string', 'CookieGate privacy policy lastUpdated was not extracted from the page');
      ok(PATTERN_ISO_DATE.test(lastUpdated) === true, `CookieGate privacy policy lastUpdated "${lastUpdated}" is not in YYYY-MM-DD format`);

      const parsedLastUpdated: Tests_SiteConfig_SiteConfig_CookieGate_ParsedLastUpdated = new Date(`${lastUpdated}T00:00:00.000Z`);

      ok(Number.isNaN(parsedLastUpdated.getTime()) === false && parsedLastUpdated.toISOString().slice(0, 10) === lastUpdated, `CookieGate privacy policy lastUpdated "${lastUpdated}" is not a real calendar date`);

      const expectedEffectiveDate: Tests_SiteConfig_SiteConfig_CookieGate_ExpectedEffectiveDate = new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(parsedLastUpdated);

      ok(privacyPolicyContent.includes(`**Effective Date:** ${expectedEffectiveDate}`) === true, `Extracted CookieGate privacy policy lastUpdated "${lastUpdated}" does not match the Effective Date in "${privacyPolicy['path']}"`);

      const markdown: Tests_SiteConfig_SiteConfig_CookieGate_Markdown = parsedPayload['markdown'];

      ok(typeof markdown === 'string' && markdown.includes(`**Effective Date:** ${expectedEffectiveDate}`) === true, 'Embedded CookieGate privacy policy markdown does not include the Effective Date');
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    deepStrictEqual(presetOptions['analytics'], {
      googleAnalytics: {
        measurementId: 'G-C45E9B7D4L',
      },
      metaPixel: {
        pixelId: '1133590612756559',
      },
      clarity: {
        projectId: 'zid1vtbaef',
      },
    });

    return;
  });

  it('footerLegalLinks', () => {
    const themeConfig: Tests_SiteConfig_SiteConfig_FooterLegalLinks_ThemeConfig = config['themeConfig'];

    ok(themeConfig !== undefined, 'Theme config was not found');

    const footer: Tests_SiteConfig_SiteConfig_FooterLegalLinks_Footer = themeConfig['footer'];

    ok(footer !== undefined && footer !== false, 'Footer config was not found');

    const sections: Tests_SiteConfig_SiteConfig_FooterLegalLinks_Sections = footer['sections'];

    ok(sections !== undefined, 'Footer sections were not found');

    const legalLinks: Tests_SiteConfig_SiteConfig_FooterLegalLinks_LegalLinks = sections['legal'];

    deepStrictEqual(legalLinks, [
      {
        label: 'Terms of Use',
        href: '/terms/',
      },
      {
        label: 'Privacy Policy',
        href: '/privacy/',
      },
    ]);

    return;
  });

  it('legacyRedirects', () => {
    const termsPagePath: Tests_SiteConfig_SiteConfig_LegacyRedirects_TermsPagePath = resolve(process.cwd(), 'src/pages/terms.mdx');
    const privacyPagePath: Tests_SiteConfig_SiteConfig_LegacyRedirects_PrivacyPagePath = resolve(process.cwd(), 'src/pages/privacy.mdx');
    const legacyPrivacyPagePath: Tests_SiteConfig_SiteConfig_LegacyRedirects_LegacyPrivacyPagePath = resolve(process.cwd(), 'src/pages/website-privacy.mdx');
    const redirectsPath: Tests_SiteConfig_SiteConfig_LegacyRedirects_RedirectsPath = resolve(process.cwd(), 'static/_redirects');

    strictEqual(existsSync(termsPagePath), true, 'Expected src/pages/terms.mdx to exist');
    strictEqual(existsSync(privacyPagePath), true, 'Expected src/pages/privacy.mdx to exist');
    strictEqual(existsSync(legacyPrivacyPagePath), false, 'Expected legacy src/pages/website-privacy.mdx to be removed');
    strictEqual(existsSync(redirectsPath), true, 'Expected static/_redirects to exist for legacy /website-privacy/ redirect');

    const redirectsContent: Tests_SiteConfig_SiteConfig_LegacyRedirects_RedirectsContent = readFileSync(redirectsPath, 'utf-8');
    const redirectLines: Tests_SiteConfig_SiteConfig_LegacyRedirects_RedirectLines = redirectsContent.split('\n').map((line) => line.trim());

    ok(redirectLines.includes('/website-privacy /privacy/ 301') === true, 'Expected /website-privacy -> /privacy/ 301 redirect in static/_redirects');
    ok(redirectLines.includes('/website-privacy/ /privacy/ 301') === true, 'Expected /website-privacy/ -> /privacy/ 301 redirect in static/_redirects');

    return;
  });

  return;
});
