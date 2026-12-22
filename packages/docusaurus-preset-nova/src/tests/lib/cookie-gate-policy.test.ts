import {
  deepStrictEqual,
  strictEqual,
  throws,
} from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, it, vi } from 'vitest';

import theme from '../../index.js';
import {
  isSafeRelativePolicyPath,
  isValidIsoDate,
  resolveCookieGatePrivacyPolicy,
} from '../../lib/cookie-gate-policy.js';
import { validateOptions } from '../../options.js';

import type {
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DisablesPolicyWhenSetToFalse_Result,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DisablesPolicyWhenSetToFalse_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_DefaultLocaleResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTags,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_LocalizedResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_Plugin,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_WatchedPaths,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromBodyAndFallsBackToDefaultLocale_LocalizedResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromBodyAndFallsBackToDefaultLocale_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_DateResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_EffectiveResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_NestedResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_FallsBackToGitCommitDateWhenFileHasNoDate_Result,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_FallsBackToGitCommitDateWhenFileHasNoDate_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_BannerTag,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_DisabledTags,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTags,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_ParsedPayload,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_Plugin,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_PolicyTag,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_WatchedPaths,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_BannerTag,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_ExplicitResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTags,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_ParsedPayload,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_PolicyTag,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_UnsetResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_OutsideDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_OutsideFile,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_ExplicitTitleResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_FrontmatterTitleResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_HeadingTitleResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_DocsResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_PagesResult,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_StripsByteOrderMarkFrontmatterAndModuleStatementsOutsideFences_Result,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_StripsByteOrderMarkFrontmatterAndModuleStatementsOutsideFences_SiteDir,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_Endpoint,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidFalse,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidObject,
  Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidString,
} from '../../types/tests/lib/cookie-gate-policy.test.d.ts';

/**
 * Tests - Lib - Cookie Gate Policy - Cookie Gate Policy.
 *
 * @since 0.66.0
 */
describe('cookie-gate-policy', () => {
  it('validates privacy policy option variants', () => {
    const endpoint: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_Endpoint = 'https://consent.example.org';

    strictEqual(isValidIsoDate('2026-10-16'), true);
    strictEqual(isValidIsoDate('2024-02-29'), true);
    strictEqual(isValidIsoDate('2025-02-29'), false);
    strictEqual(isValidIsoDate('2026-02-30'), false);
    strictEqual(isValidIsoDate('2026-13-01'), false);
    strictEqual(isValidIsoDate('not-a-date'), false);

    strictEqual(isSafeRelativePolicyPath('src/pages/privacy-policy.mdx'), true);
    strictEqual(isSafeRelativePolicyPath('../secret.md'), false);
    strictEqual(isSafeRelativePolicyPath('src/../../secret.md'), false);
    strictEqual(isSafeRelativePolicyPath('/etc/passwd'), false);
    strictEqual(isSafeRelativePolicyPath('C:\\secret.md'), false);
    strictEqual(isSafeRelativePolicyPath(''), false);

    const validFalse: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidFalse = validateOptions({
      options: {
        preset: 'foundry',
        cookieGate: {
          endpoint,
          bannerId: 'docs',
          privacyPolicy: false,
        },
      },
      validate: vi.fn(),
    });
    const validString: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidString = validateOptions({
      options: {
        preset: 'foundry',
        cookieGate: {
          endpoint,
          bannerId: 'docs',
          privacyPolicy: 'docs/legal/privacy.md',
        },
      },
      validate: vi.fn(),
    });
    const validObject: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ValidatesPrivacyPolicyOptionVariants_ValidObject = validateOptions({
      options: {
        preset: 'foundry',
        cookieGate: {
          endpoint,
          bannerId: 'docs',
          privacyPolicy: {
            path: 'docs/legal/privacy.md',
            title: 'Legal Privacy Notice',
            lastUpdated: '2026-10-16',
          },
        },
      },
      validate: vi.fn(),
    });

    if (validFalse['cookieGate'] === undefined || ('privacyPolicy' in validFalse['cookieGate']) === false) {
      throw new Error('Expected privacyPolicy on validFalse');
    }

    if (validString['cookieGate'] === undefined || ('privacyPolicy' in validString['cookieGate']) === false) {
      throw new Error('Expected privacyPolicy on validString');
    }

    if (validObject['cookieGate'] === undefined || ('privacyPolicy' in validObject['cookieGate']) === false) {
      throw new Error('Expected privacyPolicy on validObject');
    }

    strictEqual(validFalse['cookieGate']['privacyPolicy'], false);
    strictEqual(validString['cookieGate']['privacyPolicy'], 'docs/legal/privacy.md');
    deepStrictEqual(validObject['cookieGate']['privacyPolicy'], {
      path: 'docs/legal/privacy.md',
      title: 'Legal Privacy Notice',
      lastUpdated: '2026-10-16',
    });

    for (const invalidPrivacyPolicy of [
      true,
      '',
      '   ',
      '../outside.md',
      'src/../../outside.md',
      '/etc/passwd',
      'C:\\outside.md',
      {},
      { path: '../outside.md' },
      {
        path: 'src/pages/privacy.md',
        lastUpdated: '2026-02-30',
      },
      {
        path: 'src/pages/privacy.md',
        lastUpdated: 'October 16, 2026',
      },
      {
        path: 'src/pages/privacy.md',
        extraField: 'not-allowed',
      },
    ]) {
      throws(() => validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: {
            endpoint,
            bannerId: 'docs',
            privacyPolicy: invalidPrivacyPolicy,
          },
        },
        validate: vi.fn(),
      }));
    }

    return;
  });

  it('does not embed a policy when privacyPolicy is unset', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-unset-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      mkdirSync(join(siteDir, 'i18n/fr/docusaurus-plugin-content-pages'), { recursive: true });

      for (const relativePath of [
        'src/pages/privacy-policy.mdx',
        'src/pages/privacy-policy.md',
        'src/pages/privacy.mdx',
        'src/pages/privacy.md',
        'i18n/fr/docusaurus-plugin-content-pages/privacy-policy.mdx',
      ]) {
        writeFileSync(
          join(siteDir, relativePath),
          [
            '---',
            'title: Privacy Policy',
            'lastUpdated: 2026-01-01',
            '---',
            '',
            'Privacy body.',
          ].join('\n'),
          'utf-8',
        );
      }

      const defaultLocaleResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_DefaultLocaleResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
      });
      const localizedResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_LocalizedResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'fr',
        defaultLocale: 'en',
      });

      strictEqual(defaultLocaleResult, undefined);
      strictEqual(localizedResult, undefined);

      const plugin: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_Plugin = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          defaultLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: 'test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: {
            endpoint: 'https://consent.example.org',
            bannerId: 'docs',
          },
        },
        validate: vi.fn(),
      }));
      const headTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_HeadTags = plugin.injectHtmlTags()['headTags'].filter((tag) => tag['tagName'] === 'script');
      const watchedPaths: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DoesNotEmbedAPolicyWhenPrivacyPolicyIsUnset_WatchedPaths = plugin.getPathsToWatch();

      strictEqual(headTags.length, 1);

      if (headTags[0] === undefined || headTags[0]['attributes'] === undefined) {
        throw new Error('Expected single CookieGate banner tag');
      }

      strictEqual(headTags[0]['attributes']['src'], 'https://consent.example.org/v1/banner.js');
      strictEqual('data-policy-element' in headTags[0]['attributes'], false);
      strictEqual(watchedPaths.some((watchedPath) => watchedPath.startsWith(siteDir)), false);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('disables policy when set to false', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DisablesPolicyWhenSetToFalse_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-false-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      writeFileSync(
        join(siteDir, 'src/pages/privacy-policy.mdx'),
        [
          '---',
          'lastUpdated: 2026-05-01',
          '---',
          '',
          '# Privacy',
          '',
          'Body.',
        ].join('\n'),
        'utf-8',
      );

      const result: Tests_Lib_CookieGatePolicy_CookieGatePolicy_DisablesPolicyWhenSetToFalse_Result = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: false,
      });

      strictEqual(result, undefined);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('rejects path traversal and symlink escape', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-site-'));
    const outsideDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_OutsideDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-outside-'));
    const outsideFile: Tests_Lib_CookieGatePolicy_CookieGatePolicy_RejectsPathTraversalAndSymlinkEscape_OutsideFile = join(outsideDir, 'secret.md');

    try {
      writeFileSync(
        outsideFile,
        [
          '---',
          'lastUpdated: 2026-05-01',
          '---',
          '',
          'Secret.',
        ].join('\n'),
        'utf-8',
      );
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      symlinkSync(outsideFile, join(siteDir, 'src/pages/escape.md'));

      for (const badPath of [
        '../outside.md',
        'src/../../outside.md',
        '/etc/passwd',
        'src/pages/escape.md',
      ]) {
        throws(() => resolveCookieGatePrivacyPolicy({
          siteDir,
          currentLocale: 'en',
          defaultLocale: 'en',
          privacyPolicy: badPath,
        }));
      }
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
      rmSync(outsideDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('strips byte order mark, frontmatter, and module statements outside fences', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_StripsByteOrderMarkFrontmatterAndModuleStatementsOutsideFences_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-mdx-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      writeFileSync(
        join(siteDir, 'src/pages/privacy-policy.mdx'),
        [
          '\uFEFF---',
          'title: "Privacy Notice"',
          'lastUpdated: 2026-06-15',
          '---',
          '',
          'import Layout from \'@theme/Layout\';',
          'import {',
          '  Banner,',
          '} from \'@site/src/components/Banner\';',
          'export const metadata = {',
          '  owner: "team",',
          '};',
          '',
          'Export your personal data at any time.',
          'Import settings are never stored.',
          '',
          '```ts',
          'import example from \'kept-inside-fence\';',
          'export const kept = true;',
          '```',
        ].join('\r\n'),
        'utf-8',
      );

      const result: Tests_Lib_CookieGatePolicy_CookieGatePolicy_StripsByteOrderMarkFrontmatterAndModuleStatementsOutsideFences_Result = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'src/pages/privacy-policy.mdx',
      });

      if (result === undefined) {
        throw new Error('Expected result');
      }

      strictEqual(result['policy']['title'], 'Privacy Notice');
      strictEqual(result['policy']['lastUpdated'], '2026-06-15');
      strictEqual(result['policy']['markdown'].includes('\r'), false);
      strictEqual(result['policy']['markdown'].includes('@theme/Layout'), false);
      strictEqual(result['policy']['markdown'].includes('export const metadata'), false);
      strictEqual(result['policy']['markdown'].includes('Export your personal data at any time.'), true);
      strictEqual(result['policy']['markdown'].includes('Import settings are never stored.'), true);
      strictEqual(result['policy']['markdown'].includes('import example from \'kept-inside-fence\';'), true);
      strictEqual(result['policy']['markdown'].includes('export const kept = true;'), true);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('resolves explicit object and title priority', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-title-'));

    try {
      mkdirSync(join(siteDir, 'docs/legal'), { recursive: true });
      writeFileSync(
        join(siteDir, 'docs/legal/h1.md'),
        [
          '---',
          '__proto__: polluted',
          'constructor: polluted',
          'lastUpdated: 2026-07-01',
          '---',
          '',
          '# Heading Title ###',
          '',
          'Body paragraph.',
        ].join('\n'),
        'utf-8',
      );
      writeFileSync(
        join(siteDir, 'docs/legal/fm.md'),
        [
          '---',
          'title: Frontmatter Title',
          'lastUpdated: 2026-07-02',
          '---',
          '',
          '# Frontmatter Title',
          '',
          'Body paragraph.',
        ].join('\n'),
        'utf-8',
      );

      const headingTitleResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_HeadingTitleResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'docs/legal/h1.md',
      });

      if (headingTitleResult === undefined) {
        throw new Error('Expected headingTitleResult');
      }

      strictEqual(headingTitleResult['policy']['title'], 'Heading Title');
      strictEqual(headingTitleResult['policy']['markdown'], 'Body paragraph.');
      strictEqual(Object.prototype.hasOwnProperty.call(Object.prototype, 'polluted'), false);

      const frontmatterTitleResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_FrontmatterTitleResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'docs/legal/fm.md',
      });

      if (frontmatterTitleResult === undefined) {
        throw new Error('Expected frontmatterTitleResult');
      }

      strictEqual(frontmatterTitleResult['policy']['title'], 'Frontmatter Title');
      strictEqual(frontmatterTitleResult['policy']['markdown'], 'Body paragraph.');

      const explicitTitleResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesExplicitObjectAndTitlePriority_ExplicitTitleResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: {
          path: 'docs/legal/fm.md',
          title: 'Explicit Override',
          lastUpdated: '2026-08-09',
        },
      });

      if (explicitTitleResult === undefined) {
        throw new Error('Expected explicitTitleResult');
      }

      strictEqual(explicitTitleResult['policy']['title'], 'Explicit Override');
      strictEqual(explicitTitleResult['policy']['markdown'], 'Body paragraph.');
      strictEqual(explicitTitleResult['policy']['lastUpdated'], '2026-08-09');
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('extracts date from frontmatter fields', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-fm-date-'));

    try {
      mkdirSync(join(siteDir, 'docs'), { recursive: true });
      writeFileSync(
        join(siteDir, 'docs/nested.md'),
        [
          '---',
          'last_update:',
          '  date: 2026-09-12',
          '---',
          '',
          'Body.',
        ].join('\n'),
        'utf-8',
      );
      writeFileSync(
        join(siteDir, 'docs/effective.md'),
        [
          '---',
          'effective_date: October 16, 2026',
          '---',
          '',
          'Body.',
        ].join('\n'),
        'utf-8',
      );
      writeFileSync(
        join(siteDir, 'docs/date.md'),
        [
          '---',
          'date: 16 Oct 2026',
          '---',
          '',
          'Body.',
        ].join('\n'),
        'utf-8',
      );

      const nestedResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_NestedResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'docs/nested.md',
      });
      const effectiveResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_EffectiveResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'docs/effective.md',
      });
      const dateResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromFrontmatterFields_DateResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'docs/date.md',
      });

      if (
        nestedResult === undefined
        || effectiveResult === undefined
        || dateResult === undefined
      ) {
        throw new Error('Expected frontmatter date results');
      }

      strictEqual(nestedResult['policy']['lastUpdated'], '2026-09-12');
      strictEqual(effectiveResult['policy']['lastUpdated'], '2026-10-16');
      strictEqual(dateResult['policy']['lastUpdated'], '2026-10-16');
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('extracts date from body and falls back to default locale', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromBodyAndFallsBackToDefaultLocale_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-body-date-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      mkdirSync(join(siteDir, 'i18n/es/docusaurus-plugin-content-pages'), { recursive: true });

      writeFileSync(
        join(siteDir, 'src/pages/privacy-policy.mdx'),
        [
          '# Privacy Policy',
          '',
          '**Last Updated: October 16, 2026**',
          '',
          'We respect your privacy.',
        ].join('\n'),
        'utf-8',
      );
      writeFileSync(
        join(siteDir, 'i18n/es/docusaurus-plugin-content-pages/privacy-policy.mdx'),
        [
          '# Política de privacidad',
          '',
          '**Fecha de vigencia:** 16 de octubre de 2026',
          '',
          'Respetamos su privacidad.',
        ].join('\n'),
        'utf-8',
      );

      const localizedResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ExtractsDateFromBodyAndFallsBackToDefaultLocale_LocalizedResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'es',
        defaultLocale: 'en',
        privacyPolicy: 'src/pages/privacy-policy.mdx',
      });

      if (localizedResult === undefined) {
        throw new Error('Expected localizedResult');
      }

      strictEqual(localizedResult['policy']['title'], 'Política de privacidad');
      strictEqual(localizedResult['policy']['lastUpdated'], '2026-10-16');
      strictEqual(localizedResult['policy']['markdown'].includes('Respetamos su privacidad.'), true);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('resolves localized docs and pages files', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-i18n-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      mkdirSync(join(siteDir, 'docs/legal'), { recursive: true });
      mkdirSync(join(siteDir, 'i18n/fr/docusaurus-plugin-content-pages'), { recursive: true });
      mkdirSync(join(siteDir, 'i18n/fr/docusaurus-plugin-content-docs/current/legal'), { recursive: true });

      writeFileSync(
        join(siteDir, 'src/pages/privacy.md'),
        [
          '---',
          'lastUpdated: 2026-04-01',
          '---',
          '',
          'English page.',
        ].join('\n'),
        'utf-8',
      );
      writeFileSync(
        join(siteDir, 'i18n/fr/docusaurus-plugin-content-pages/privacy.md'),
        [
          '---',
          'lastUpdated: 2026-04-02',
          '---',
          '',
          'Page française.',
        ].join('\n'),
        'utf-8',
      );
      writeFileSync(
        join(siteDir, 'docs/legal/privacy.md'),
        [
          '---',
          'lastUpdated: 2026-04-03',
          '---',
          '',
          'English doc.',
        ].join('\n'),
        'utf-8',
      );
      writeFileSync(
        join(siteDir, 'i18n/fr/docusaurus-plugin-content-docs/current/legal/privacy.md'),
        [
          '---',
          'lastUpdated: 2026-04-04',
          '---',
          '',
          'Doc français.',
        ].join('\n'),
        'utf-8',
      );

      const pagesResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_PagesResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'fr',
        defaultLocale: 'en',
        privacyPolicy: 'src/pages/privacy.md',
      });
      const docsResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_ResolvesLocalizedDocsAndPagesFiles_DocsResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'fr',
        defaultLocale: 'en',
        privacyPolicy: 'docs/legal/privacy.md',
      });

      if (pagesResult === undefined || docsResult === undefined) {
        throw new Error('Expected localized results');
      }

      strictEqual(pagesResult['policy']['markdown'], 'Page française.');
      strictEqual(pagesResult['policy']['lastUpdated'], '2026-04-02');
      strictEqual(docsResult['policy']['markdown'], 'Doc français.');
      strictEqual(docsResult['policy']['lastUpdated'], '2026-04-04');
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('falls back to git commit date when file has no date', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_FallsBackToGitCommitDateWhenFileHasNoDate_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-git-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      writeFileSync(
        join(siteDir, 'src/pages/privacy-policy.md'),
        [
          '# Privacy Policy',
          '',
          'Committed without frontmatter date.',
        ].join('\n'),
        'utf-8',
      );

      execFileSync('git', ['init'], {
        cwd: siteDir,
        stdio: 'ignore',
      });
      execFileSync('git', [
        'config',
        'user.name',
        'Test User',
      ], {
        cwd: siteDir,
        stdio: 'ignore',
      });
      execFileSync('git', [
        'config',
        'user.email',
        'test@example.org',
      ], {
        cwd: siteDir,
        stdio: 'ignore',
      });
      execFileSync('git', [
        'add',
        'src/pages/privacy-policy.md',
      ], {
        cwd: siteDir,
        stdio: 'ignore',
      });
      execFileSync('git', [
        'commit',
        '--no-gpg-sign',
        '-m',
        'Add privacy policy',
      ], {
        cwd: siteDir,
        env: {
          ...process.env,
          GIT_AUTHOR_DATE: '2026-11-20T12:00:00Z',
          GIT_COMMITTER_DATE: '2026-11-20T12:00:00Z',
        },
        stdio: 'ignore',
      });

      const result: Tests_Lib_CookieGatePolicy_CookieGatePolicy_FallsBackToGitCommitDateWhenFileHasNoDate_Result = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'src/pages/privacy-policy.md',
      });

      if (result === undefined) {
        throw new Error('Expected git fallback result');
      }

      strictEqual(result['policy']['lastUpdated'], '2026-11-20');
      strictEqual(result['policy']['title'], 'Privacy Policy');
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('omits lastUpdated when no date is found and injects policy', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-nodate-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      writeFileSync(join(siteDir, 'src/pages/privacy-policy.md'), 'No date anywhere here.', 'utf-8');
      writeFileSync(
        join(siteDir, 'src/pages/empty.md'),
        [
          '---',
          'lastUpdated: 2026-01-01',
          '---',
          '',
          '   ',
        ].join('\n'),
        'utf-8',
      );

      const unsetResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_UnsetResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
      });

      strictEqual(unsetResult, undefined);

      const explicitResult: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_ExplicitResult = resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'src/pages/privacy-policy.md',
      });

      if (explicitResult === undefined) {
        throw new Error('Expected explicit policy without date to resolve');
      }

      deepStrictEqual(explicitResult['policy'], {
        markdown: 'No date anywhere here.',
      });
      strictEqual('lastUpdated' in explicitResult['policy'], false);

      const headTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_HeadTags = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          defaultLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: 'test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: {
            endpoint: 'https://consent.example.org',
            bannerId: 'docs',
            privacyPolicy: 'src/pages/privacy-policy.md',
          },
        },
        validate: vi.fn(),
      })).injectHtmlTags()['headTags'].filter((tag) => tag['tagName'] === 'script');
      const policyTag: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_PolicyTag = headTags.find((tag) => tag['attributes'] !== undefined && tag['attributes']['id'] === 'cookiegate-policy');
      const bannerTag: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_BannerTag = headTags.find((tag) => tag['attributes'] !== undefined && tag['attributes']['src'] === 'https://consent.example.org/v1/banner.js');

      if (
        policyTag === undefined
        || policyTag['attributes'] === undefined
        || policyTag['innerHTML'] === undefined
      ) {
        throw new Error('Expected cookiegate-policy script tag without lastUpdated');
      }

      if (bannerTag === undefined || bannerTag['attributes'] === undefined) {
        throw new Error('Expected CookieGate banner script tag');
      }

      const parsedPayload: Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_ParsedPayload = JSON.parse(policyTag['innerHTML']) as Tests_Lib_CookieGatePolicy_CookieGatePolicy_OmitsLastUpdatedWhenNoDateIsFoundAndInjectsPolicy_ParsedPayload;

      deepStrictEqual(parsedPayload, {
        markdown: 'No date anywhere here.',
      });
      strictEqual('lastUpdated' in parsedPayload, false);
      strictEqual(bannerTag['attributes']['data-policy-element'], 'cookiegate-policy');

      throws(() => resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'src/pages/missing.md',
      }));
      throws(() => resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: 'src/pages/empty.md',
      }));
      throws(() => resolveCookieGatePrivacyPolicy({
        siteDir,
        currentLocale: 'en',
        defaultLocale: 'en',
        privacyPolicy: {
          path: 'src/pages/privacy-policy.md',
          lastUpdated: '2026-02-30',
        },
      }));
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('injects escaped policy script and watches resolved files', () => {
    const siteDir: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cg-policy-inject-'));

    try {
      mkdirSync(join(siteDir, 'src/pages'), { recursive: true });
      writeFileSync(
        join(siteDir, 'src/pages/privacy-policy.mdx'),
        [
          '---',
          'title: Privacy Policy',
          'lastUpdated: 2026-10-16',
          '---',
          '',
          'Contains </script><script>alert(1)</script> safely.',
        ].join('\n'),
        'utf-8',
      );

      const plugin: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_Plugin = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          defaultLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: 'test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: {
            endpoint: 'https://consent.example.org',
            bannerId: 'docs',
            privacyPolicy: 'src/pages/privacy-policy.mdx',
          },
        },
        validate: vi.fn(),
      }));
      const headTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_HeadTags = plugin.injectHtmlTags()['headTags'].filter((tag) => tag['tagName'] === 'script');
      const policyTag: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_PolicyTag = headTags.find((tag) => tag['attributes'] !== undefined && tag['attributes']['id'] === 'cookiegate-policy');
      const bannerTag: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_BannerTag = headTags.find((tag) => tag['attributes'] !== undefined && tag['attributes']['src'] === 'https://consent.example.org/v1/banner.js');
      const watchedPaths: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_WatchedPaths = plugin.getPathsToWatch();

      if (
        policyTag === undefined
        || policyTag['attributes'] === undefined
        || policyTag['innerHTML'] === undefined
      ) {
        throw new Error('Expected cookiegate-policy script tag');
      }

      if (bannerTag === undefined || bannerTag['attributes'] === undefined) {
        throw new Error('Expected CookieGate banner script tag');
      }

      strictEqual(policyTag['attributes']['type'], 'application/json');
      strictEqual(policyTag['innerHTML'].includes('</script>'), false);
      strictEqual(policyTag['innerHTML'].includes('\\u003c/script>'), true);

      const parsedPayload: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_ParsedPayload = JSON.parse(policyTag['innerHTML']) as Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_ParsedPayload;

      deepStrictEqual(parsedPayload, {
        title: 'Privacy Policy',
        markdown: 'Contains </script><script>alert(1)</script> safely.',
        lastUpdated: '2026-10-16',
      });

      strictEqual(bannerTag['attributes']['data-policy-element'], 'cookiegate-policy');
      strictEqual(watchedPaths.includes(join(siteDir, 'src/pages/privacy-policy.mdx')), true);

      const disabledTags: Tests_Lib_CookieGatePolicy_CookieGatePolicy_InjectsEscapedPolicyScriptAndWatchesResolvedFiles_DisabledTags = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          defaultLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: {
          namespace: 'test',
          type: 'localStorage',
        },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: {
            endpoint: 'https://consent.example.org',
            bannerId: 'docs',
            privacyPolicy: false,
          },
        },
        validate: vi.fn(),
      })).injectHtmlTags()['headTags'].filter((tag) => tag['tagName'] === 'script');

      strictEqual(disabledTags.length, 1);
      if (disabledTags[0] === undefined || disabledTags[0]['attributes'] === undefined) {
        throw new Error('Expected single disabled banner tag');
      }

      strictEqual(disabledTags[0]['attributes']['data-policy-element'], undefined);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});
