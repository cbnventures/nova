import { deepStrictEqual, rejects, strictEqual } from 'node:assert/strict';
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as GoogleFontsApi } from '../../api/google-fonts.js';
import { LIB_REGEX_CSS_BLOCK_COMMENT, LIB_REGEX_GOOGLE_FONTS_WOFF2_FILE } from '../../lib/regex.js';
import {
  buildFontFaceStylesheet,
  buildSelfHostedFontRule,
  excludeSelfHostedFontsFromInlining,
  parseFontFaces,
  prepareSelfHostedFonts,
  selectFontFamilies,
} from '../../lib/self-hosted-fonts.js';

import type {
  Tests_Lib_SelfHostedFonts_BuildFontFaceStylesheet_PointsEachRuleAtTheLocalFile_Result,
  Tests_Lib_SelfHostedFonts_BuildSelfHostedFontRule_EmitsEachCachedFontFileAsASeparateAsset_ClientRule,
  Tests_Lib_SelfHostedFonts_BuildSelfHostedFontRule_EmitsEachCachedFontFileAsASeparateAsset_ServerRule,
  Tests_Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_LeavesThePresetFontCacheOutOfEveryRuleThatInlinesFontFiles_Rules,
  Tests_Lib_SelfHostedFonts_FontFaceRule_Family,
  Tests_Lib_SelfHostedFonts_FontFaceRule_Format,
  Tests_Lib_SelfHostedFonts_FontFaceRule_Returns,
  Tests_Lib_SelfHostedFonts_FontFaceRule_Subset,
  Tests_Lib_SelfHostedFonts_FontFaceRule_UnicodeRanges,
  Tests_Lib_SelfHostedFonts_FontFaceRule_Url,
  Tests_Lib_SelfHostedFonts_FontFaceRule_Weight,
  Tests_Lib_SelfHostedFonts_Fonts,
  Tests_Lib_SelfHostedFonts_InterStylesheet,
  Tests_Lib_SelfHostedFonts_MakeSiteDir_Returns,
  Tests_Lib_SelfHostedFonts_ParseFontFaces_KeepsEverySubsetAndItsUnicodeRange_Result,
  Tests_Lib_SelfHostedFonts_ParseFontFaces_KeepsTheQueryStringOfAWoff2UrlWithoutAFileExtension_Result,
  Tests_Lib_SelfHostedFonts_ParseFontFaces_SkipsAFamilyNameWithCharactersNoGoogleFontUses_Result,
  Tests_Lib_SelfHostedFonts_ParseFontFaces_SkipsFilesThatAreNotWOFF2FilesOnFontsGstaticCom_Result,
  Tests_Lib_SelfHostedFonts_Paths_FontsDirectory,
  Tests_Lib_SelfHostedFonts_Paths_Returns,
  Tests_Lib_SelfHostedFonts_Paths_SiteDir,
  Tests_Lib_SelfHostedFonts_Paths_StylesheetPath,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_CorruptFile,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FetchFontFile,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontBytes,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontFiles,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontsDirectory,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_FetchStylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_FontsDirectory,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FetchFontFile,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FetchStylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FontFiles,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_Stylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_FetchFontFile,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_FontFiles,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_Stylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWhenGoogleReturnsNoFontFiles_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithAFormatHintWhenGoogleReturnsFontFilesInAnotherFormat_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyAndWeightWhenAFontFileCannotBeDownloaded_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyWeightsAndCacheFolderWhenOffline_FontsDirectory,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyWeightsAndCacheFolderWhenOffline_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_FetchStylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_FontFiles,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_Stylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_LeavesTheStylesheetUntouchedWhenItsContentHasNotChanged_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_LeavesTheStylesheetUntouchedWhenItsContentHasNotChanged_StylesheetPath,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FetchFontFile,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FetchStylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FirstStylesheet,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_SiteDir,
  Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_StylesheetPath,
  Tests_Lib_SelfHostedFonts_RemoveSiteDir_Returns,
  Tests_Lib_SelfHostedFonts_RemoveSiteDir_SiteDir,
  Tests_Lib_SelfHostedFonts_SelectFontFamilies_AcceptsAnyCustomFamilyNameAndMergesWeightsWhenAFamilyFillsTwoRoles_Result,
  Tests_Lib_SelfHostedFonts_SelectFontFamilies_ListsTheDisplayBodyAndCodeFontsWithTheWeightsThePresetUses_Result,
} from '../../types/tests/lib/self-hosted-fonts.test.d.ts';

/**
 * Tests - Lib - Self Hosted Fonts - Font Face Rule.
 *
 * Builds one `@font-face` rule the way the Google Fonts CSS API writes it,
 * with the subset comment above it and that subset's unicode range.
 *
 * @param {Tests_Lib_SelfHostedFonts_FontFaceRule_Subset} subset - Subset.
 * @param {Tests_Lib_SelfHostedFonts_FontFaceRule_Family} family - Family.
 * @param {Tests_Lib_SelfHostedFonts_FontFaceRule_Weight} weight - Weight.
 * @param {Tests_Lib_SelfHostedFonts_FontFaceRule_Url}    url    - Url.
 * @param {Tests_Lib_SelfHostedFonts_FontFaceRule_Format} format - Format.
 *
 * @returns {Tests_Lib_SelfHostedFonts_FontFaceRule_Returns}
 *
 * @since 0.70.0
 */
function fontFaceRule(subset: Tests_Lib_SelfHostedFonts_FontFaceRule_Subset, family: Tests_Lib_SelfHostedFonts_FontFaceRule_Family, weight: Tests_Lib_SelfHostedFonts_FontFaceRule_Weight, url: Tests_Lib_SelfHostedFonts_FontFaceRule_Url, format: Tests_Lib_SelfHostedFonts_FontFaceRule_Format = 'woff2'): Tests_Lib_SelfHostedFonts_FontFaceRule_Returns {
  const unicodeRanges: Tests_Lib_SelfHostedFonts_FontFaceRule_UnicodeRanges = {
    'cyrillic': 'U+0301, U+0400-045F, U+0490-0491',
    'latin-ext': 'U+0100-02BA, U+1E00-1E9F',
  };

  return [
    `/* ${subset} */`,
    '@font-face {',
    `  font-family: '${family}';`,
    '  font-style: normal;',
    `  font-weight: ${weight};`,
    '  font-display: block;',
    `  src: url(${url}) format('${format}');`,
    `  unicode-range: ${unicodeRanges[subset] ?? 'U+0000-00FF, U+0131, U+2000-206F'};`,
    '}',
  ].join('\n');
}

/**
 * Tests - Lib - Self Hosted Fonts - Make Site Dir.
 *
 * Creates an empty site folder under the system temp folder.
 *
 * @returns {Tests_Lib_SelfHostedFonts_MakeSiteDir_Returns}
 *
 * @since 0.70.0
 */
function makeSiteDir(): Tests_Lib_SelfHostedFonts_MakeSiteDir_Returns {
  return mkdtempSync(join(tmpdir(), 'nova-self-hosted-fonts-'));
}

/**
 * Tests - Lib - Self Hosted Fonts - Paths.
 *
 * Returns the fonts folder and stylesheet path the preset uses inside a site.
 *
 * @param {Tests_Lib_SelfHostedFonts_Paths_SiteDir} siteDir - Site dir.
 *
 * @returns {Tests_Lib_SelfHostedFonts_Paths_Returns}
 *
 * @since 0.70.0
 */
function paths(siteDir: Tests_Lib_SelfHostedFonts_Paths_SiteDir): Tests_Lib_SelfHostedFonts_Paths_Returns {
  const fontsDirectory: Tests_Lib_SelfHostedFonts_Paths_FontsDirectory = join(siteDir, '.docusaurus', 'docusaurus-theme-nova', 'fonts');
  const stylesheetPath: Tests_Lib_SelfHostedFonts_Paths_StylesheetPath = join(siteDir, '.docusaurus', 'docusaurus-theme-nova', 'nova-fonts.css');

  return {
    fontsDirectory,
    stylesheetPath,
  };
}

/**
 * Tests - Lib - Self Hosted Fonts - Remove Site Dir.
 *
 * Deletes a temporary site folder.
 *
 * @param {Tests_Lib_SelfHostedFonts_RemoveSiteDir_SiteDir} siteDir - Site dir.
 *
 * @returns {Tests_Lib_SelfHostedFonts_RemoveSiteDir_Returns}
 *
 * @since 0.70.0
 */
function removeSiteDir(siteDir: Tests_Lib_SelfHostedFonts_RemoveSiteDir_SiteDir): Tests_Lib_SelfHostedFonts_RemoveSiteDir_Returns {
  rmSync(siteDir, {
    recursive: true,
    force: true,
  });

  return;
}

const fonts: Tests_Lib_SelfHostedFonts_Fonts = {
  display: 'Inter',
  body: 'Inter',
  code: 'Fira Code',
};

const interStylesheet: Tests_Lib_SelfHostedFonts_InterStylesheet = [
  fontFaceRule('cyrillic', 'Inter', 400, 'https://fonts.gstatic.com/s/inter/v21/cyrillic.woff2'),
  fontFaceRule('latin-ext', 'Inter', 400, 'https://fonts.gstatic.com/s/inter/v21/latin-ext.woff2'),
  fontFaceRule('latin', 'Inter', 400, 'https://fonts.gstatic.com/s/inter/v21/latin.woff2'),
  fontFaceRule('latin', 'Inter', 500, 'https://fonts.gstatic.com/s/inter/v21/latin.woff2'),
  fontFaceRule('latin', 'Inter', 600, 'https://fonts.gstatic.com/s/inter/v21/latin.woff2'),
  fontFaceRule('latin', 'Inter', 700, 'https://fonts.gstatic.com/s/inter/v21/latin.woff2'),
].join('\n');

afterEach(() => {
  vi.restoreAllMocks();

  return;
});

/**
 * Tests - Lib - Self Hosted Fonts - Select Font Families.
 *
 * @since 0.70.0
 */
describe('selectFontFamilies', async () => {
  it('lists the display, body, and code fonts with the weights the preset uses', () => {
    const result: Tests_Lib_SelfHostedFonts_SelectFontFamilies_ListsTheDisplayBodyAndCodeFontsWithTheWeightsThePresetUses_Result = selectFontFamilies({
      display: 'Plus Jakarta Sans',
      body: 'Inter',
      code: 'Fira Code',
    });

    deepStrictEqual(result, [
      {
        name: 'Plus Jakarta Sans',
        weights: [
          400,
          600,
          700,
        ],
      },
      {
        name: 'Inter',
        weights: [
          400,
          500,
          700,
        ],
      },
      {
        name: 'Fira Code',
        weights: [
          400,
          500,
        ],
      },
    ]);

    return;
  });

  it('accepts any custom family name and merges weights when a family fills two roles', () => {
    const result: Tests_Lib_SelfHostedFonts_SelectFontFamilies_AcceptsAnyCustomFamilyNameAndMergesWeightsWhenAFamilyFillsTwoRoles_Result = selectFontFamilies({
      display: 'Space Grotesk',
      body: ' Space Grotesk ',
      code: 'JetBrains Mono',
    });

    deepStrictEqual(result, [
      {
        name: 'Space Grotesk',
        weights: [
          400,
          500,
          600,
          700,
        ],
      },
      {
        name: 'JetBrains Mono',
        weights: [
          400,
          500,
        ],
      },
    ]);

    return;
  });

  return;
});

/**
 * Tests - Lib - Self Hosted Fonts - Parse Font Faces.
 *
 * @since 0.70.0
 */
describe('parseFontFaces', async () => {
  it('keeps every subset and its unicode range', () => {
    const result: Tests_Lib_SelfHostedFonts_ParseFontFaces_KeepsEverySubsetAndItsUnicodeRange_Result = parseFontFaces(interStylesheet);

    deepStrictEqual(result.slice(0, 1), [{
      family: 'Inter',
      style: 'normal',
      weight: 400,
      display: 'block',
      url: 'https://fonts.gstatic.com/s/inter/v21/cyrillic.woff2',
      unicodeRange: 'U+0301, U+0400-045F, U+0490-0491',
    }]);
    deepStrictEqual(result.slice(1, 3).map((fontFace) => fontFace['unicodeRange']), [
      'U+0100-02BA, U+1E00-1E9F',
      'U+0000-00FF, U+0131, U+2000-206F',
    ]);

    strictEqual(result.length, 6);

    return;
  });

  it('keeps the query string of a woff2 url without a file extension', () => {
    const result: Tests_Lib_SelfHostedFonts_ParseFontFaces_KeepsTheQueryStringOfAWoff2UrlWithoutAFileExtension_Result = parseFontFaces(fontFaceRule('latin', 'Lexend', 400, 'https://fonts.gstatic.com/l/font?kit=wlpagwvFAVdoq2_F94zlCfv0bz1WCzsWnrtPi3oyu0w1g5yhOXq_NYKpq1HZ&skey=77476a9438b362c8&v=v26'));

    deepStrictEqual(result.map((fontFace) => fontFace['url']), ['https://fonts.gstatic.com/l/font?kit=wlpagwvFAVdoq2_F94zlCfv0bz1WCzsWnrtPi3oyu0w1g5yhOXq_NYKpq1HZ&skey=77476a9438b362c8&v=v26']);

    return;
  });

  it('skips a family name with characters no Google font uses', () => {
    const result: Tests_Lib_SelfHostedFonts_ParseFontFaces_SkipsAFamilyNameWithCharactersNoGoogleFontUses_Result = parseFontFaces([
      fontFaceRule('latin', 'Inter</style>', 400, 'https://fonts.gstatic.com/s/inter/v21/latin.woff2'),
      fontFaceRule('latin', 'Fira_Code-2', 400, 'https://fonts.gstatic.com/s/firacode/v27/latin.woff2'),
    ].join('\n'));

    deepStrictEqual(result.map((fontFace) => fontFace['family']), ['Fira_Code-2']);

    return;
  });

  it('skips files that are not WOFF2 files on fonts.gstatic.com', () => {
    const result: Tests_Lib_SelfHostedFonts_ParseFontFaces_SkipsFilesThatAreNotWOFF2FilesOnFontsGstaticCom_Result = parseFontFaces([
      fontFaceRule('latin', 'Inter', 400, 'https://example.com/inter.woff2'),
      fontFaceRule('latin', 'Inter', 500, 'https://fonts.gstatic.com/s/inter/v21/latin.ttf', 'truetype'),
    ].join('\n'));

    deepStrictEqual(result, []);

    return;
  });

  return;
});

/**
 * Tests - Lib - Self Hosted Fonts - Build Font Face Stylesheet.
 *
 * @since 0.70.0
 */
describe('buildFontFaceStylesheet', async () => {
  it('points each rule at the local file', () => {
    const result: Tests_Lib_SelfHostedFonts_BuildFontFaceStylesheet_PointsEachRuleAtTheLocalFile_Result = buildFontFaceStylesheet([{
      family: 'Fira Code',
      style: 'normal',
      weight: 500,
      display: 'block',
      unicodeRange: 'U+0000-00FF',
      fileName: 'fira-code-0123456789abcdef.woff2',
    }], './fonts');

    strictEqual(result, [
      '/* Fonts downloaded from Google Fonts at build time and served by this site. */',
      '@font-face {',
      '  font-family: \'Fira Code\';',
      '  font-style: normal;',
      '  font-weight: 500;',
      '  font-display: block;',
      '  src: url(\'./fonts/fira-code-0123456789abcdef.woff2\') format(\'woff2\');',
      '  unicode-range: U+0000-00FF;',
      '}',
      '',
    ].join('\n'));

    return;
  });

  return;
});

/**
 * Tests - Lib - Self Hosted Fonts - Build Self Hosted Font Rule.
 *
 * @since 0.70.0
 */
describe('buildSelfHostedFontRule', async () => {
  it('emits each cached font file as a separate asset', () => {
    const clientRule: Tests_Lib_SelfHostedFonts_BuildSelfHostedFontRule_EmitsEachCachedFontFileAsASeparateAsset_ClientRule = buildSelfHostedFontRule('/site/.docusaurus/fonts', false);
    const serverRule: Tests_Lib_SelfHostedFonts_BuildSelfHostedFontRule_EmitsEachCachedFontFileAsASeparateAsset_ServerRule = buildSelfHostedFontRule('/site/.docusaurus/fonts', true);

    deepStrictEqual(clientRule, {
      test: LIB_REGEX_GOOGLE_FONTS_WOFF2_FILE,
      include: ['/site/.docusaurus/fonts'],
      type: 'asset/resource',
      generator: {
        filename: 'assets/fonts/[name]-[contenthash][ext]',
        emit: true,
      },
    });
    strictEqual(serverRule['generator']['emit'], false);

    return;
  });

  return;
});

/**
 * Tests - Lib - Self Hosted Fonts - Exclude Self Hosted Fonts From Inlining.
 *
 * @since 0.70.0
 */
describe('excludeSelfHostedFontsFromInlining', async () => {
  it('leaves the preset font cache out of every rule that inlines font files', () => {
    const rules: Tests_Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_LeavesThePresetFontCacheOutOfEveryRuleThatInlinesFontFiles_Rules = [
      {
        test: LIB_REGEX_GOOGLE_FONTS_WOFF2_FILE,
        use: ['url-loader'],
      },
      {
        test: LIB_REGEX_CSS_BLOCK_COMMENT,
      },
      {
        test: LIB_REGEX_GOOGLE_FONTS_WOFF2_FILE,
        exclude: '/other',
      },
    ];

    excludeSelfHostedFontsFromInlining({
      module: {
        rules,
      },
    }, '/site/.docusaurus/fonts');

    deepStrictEqual((rules[0] ?? {})['exclude'], ['/site/.docusaurus/fonts']);
    strictEqual((rules[1] ?? {})['exclude'], undefined);
    deepStrictEqual((rules[2] ?? {})['exclude'], [
      '/other',
      '/site/.docusaurus/fonts',
    ]);

    return;
  });

  return;
});

/**
 * Tests - Lib - Self Hosted Fonts - Prepare Self Hosted Fonts.
 *
 * @since 0.70.0
 */
describe('prepareSelfHostedFonts', async () => {
  it('downloads every subset and points font face rules at them', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_SiteDir = makeSiteDir();

    try {
      const fetchStylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FetchStylesheet = vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockImplementation(async (url) => {
        if (url.includes('family=Inter:') === true) {
          return interStylesheet;
        }

        return [
          fontFaceRule('latin', 'Fira Code', 400, 'https://fonts.gstatic.com/s/firacode/v27/latin.woff2'),
          fontFaceRule('latin', 'Fira Code', 500, 'https://fonts.gstatic.com/s/firacode/v27/latin.woff2'),
        ].join('\n');
      });
      const fetchFontFile: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FetchFontFile = vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockImplementation(async (url) => new TextEncoder().encode(url));

      await prepareSelfHostedFonts({
        fonts,
        ...paths(siteDir),
      });

      deepStrictEqual(fetchStylesheet.mock.calls, [
        ['https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=block'],
        ['https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&display=block'],
      ]);
      deepStrictEqual(fetchFontFile.mock.calls.map((call) => call[0]).sort(), [
        'https://fonts.gstatic.com/s/firacode/v27/latin.woff2',
        'https://fonts.gstatic.com/s/inter/v21/cyrillic.woff2',
        'https://fonts.gstatic.com/s/inter/v21/latin-ext.woff2',
        'https://fonts.gstatic.com/s/inter/v21/latin.woff2',
      ]);

      const stylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_Stylesheet = readFileSync(paths(siteDir)['stylesheetPath'], 'utf-8');
      const fontFiles: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsEverySubsetAndPointsFontFaceRulesAtThem_FontFiles = readdirSync(paths(siteDir)['fontsDirectory']).filter((fileName) => fileName.endsWith('.woff2')).sort();

      strictEqual(stylesheet.includes('fonts.googleapis.com'), false);
      strictEqual(stylesheet.includes('fonts.gstatic.com'), false);
      strictEqual(stylesheet.split('@font-face').length - 1, 8);
      strictEqual(stylesheet.includes('unicode-range: U+0301, U+0400-045F, U+0490-0491;'), true);
      strictEqual(stylesheet.includes('unicode-range: U+0100-02BA, U+1E00-1E9F;'), true);
      strictEqual(fontFiles.length, 4);
      strictEqual(fontFiles.every((fileName) => stylesheet.includes(`url('./fonts/${fileName}')`)), true);
      strictEqual(fontFiles.some((fileName) => fileName.startsWith('fira-code-')), true);
      strictEqual(fontFiles.some((fileName) => fileName.startsWith('inter-')), true);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('handles a multi word family name', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_SiteDir = makeSiteDir();

    try {
      const fetchStylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_FetchStylesheet = vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue([
        fontFaceRule('latin', 'Plus Jakarta Sans', 400, 'https://fonts.gstatic.com/l/font?kit=pjs&skey=c3dd1b2d5c4ab08a&v=v12'),
        fontFaceRule('latin', 'Plus Jakarta Sans', 600, 'https://fonts.gstatic.com/l/font?kit=pjs&skey=c3dd1b2d5c4ab08a&v=v12'),
        fontFaceRule('latin', 'Plus Jakarta Sans', 700, 'https://fonts.gstatic.com/l/font?kit=pjs&skey=c3dd1b2d5c4ab08a&v=v12'),
      ].join('\n'));

      vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockResolvedValue(new Uint8Array([1]));

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Plus Jakarta Sans',
          body: 'Plus Jakarta Sans',
          code: 'Plus Jakarta Sans',
        },
        ...paths(siteDir),
      });

      const fontFiles: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_FontFiles = readdirSync(paths(siteDir)['fontsDirectory']).sort();
      const stylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_HandlesAMultiWordFamilyName_Stylesheet = readFileSync(paths(siteDir)['stylesheetPath'], 'utf-8');

      deepStrictEqual(fetchStylesheet.mock.calls, [['https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=block']]);
      strictEqual(fontFiles.includes('plus-jakarta-sans-400-500-600-700.css'), true);
      strictEqual(fontFiles.filter((fileName) => fileName.startsWith('plus-jakarta-sans-') && fileName.endsWith('.woff2')).length, 1);
      strictEqual(stylesheet.split('font-family: \'Plus Jakarta Sans\';').length - 1, 3);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('leaves the stylesheet untouched when its content has not changed', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_LeavesTheStylesheetUntouchedWhenItsContentHasNotChanged_SiteDir = makeSiteDir();
    const stylesheetPath: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_LeavesTheStylesheetUntouchedWhenItsContentHasNotChanged_StylesheetPath = paths(siteDir)['stylesheetPath'];

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue(interStylesheet);

      vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockResolvedValue(new Uint8Array([1]));

      await prepareSelfHostedFonts({
        fonts,
        ...paths(siteDir),
      });

      utimesSync(stylesheetPath, 1000, 1000);

      await prepareSelfHostedFonts({
        fonts,
        ...paths(siteDir),
      });

      strictEqual(statSync(stylesheetPath).mtimeMs, 1000000);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('reuses the cache so later builds work offline', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_SiteDir = makeSiteDir();
    const stylesheetPath: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_StylesheetPath = paths(siteDir)['stylesheetPath'];

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue(interStylesheet);

      vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockResolvedValue(new Uint8Array([
        119,
        79,
        70,
        50,
        1,
      ]));

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Inter',
          body: 'Inter',
          code: 'Inter',
        },
        ...paths(siteDir),
      });

      const firstStylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FirstStylesheet = readFileSync(stylesheetPath, 'utf-8');

      vi.restoreAllMocks();

      const fetchStylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FetchStylesheet = vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockRejectedValue(new Error('getaddrinfo ENOTFOUND fonts.googleapis.com'));
      const fetchFontFile: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_ReusesTheCacheSoLaterBuildsWorkOffline_FetchFontFile = vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockRejectedValue(new Error('getaddrinfo ENOTFOUND fonts.gstatic.com'));

      rmSync(stylesheetPath);

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Inter',
          body: 'Inter',
          code: 'Inter',
        },
        ...paths(siteDir),
      });

      strictEqual(fetchStylesheet.mock.calls.length, 0);
      strictEqual(fetchFontFile.mock.calls.length, 0);
      strictEqual(readFileSync(stylesheetPath, 'utf-8'), firstStylesheet);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('downloads again when a cached font file is not a woff2 file', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_SiteDir = makeSiteDir();
    const fontsDirectory: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontsDirectory = paths(siteDir)['fontsDirectory'];
    const fontBytes: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontBytes = new Uint8Array([
      119,
      79,
      70,
      50,
      1,
    ]);

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue(interStylesheet);

      const fetchFontFile: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FetchFontFile = vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockResolvedValue(fontBytes);

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Inter',
          body: 'Inter',
          code: 'Inter',
        },
        ...paths(siteDir),
      });

      const fontFiles: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_FontFiles = readdirSync(fontsDirectory).filter((fileName) => fileName.endsWith('.woff2')).sort();
      const corruptFile: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenACachedFontFileIsNotAWoff2File_CorruptFile = join(fontsDirectory, String(fontFiles[0]));

      writeFileSync(corruptFile, '<html>error</html>', 'utf-8');

      fetchFontFile.mockClear();

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Inter',
          body: 'Inter',
          code: 'Inter',
        },
        ...paths(siteDir),
      });

      strictEqual(fetchFontFile.mock.calls.length, 1);
      deepStrictEqual(new Uint8Array(readFileSync(corruptFile)), fontBytes);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('downloads again when the cached stylesheet is damaged', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_SiteDir = makeSiteDir();
    const fontsDirectory: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_FontsDirectory = paths(siteDir)['fontsDirectory'];

    try {
      vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockResolvedValue(new Uint8Array([1]));

      const fetchStylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsAgainWhenTheCachedStylesheetIsDamaged_FetchStylesheet = vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue(interStylesheet);

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Inter',
          body: 'Inter',
          code: 'Inter',
        },
        ...paths(siteDir),
      });

      writeFileSync(join(fontsDirectory, 'inter-400-500-600-700.css'), '<html>error</html>', 'utf-8');

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Inter',
          body: 'Inter',
          code: 'Inter',
        },
        ...paths(siteDir),
      });

      strictEqual(fetchStylesheet.mock.calls.length, 2);
      strictEqual(readFileSync(join(fontsDirectory, 'inter-400-500-600-700.css'), 'utf-8'), interStylesheet);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('fails with the family, weights, and cache folder when offline', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyWeightsAndCacheFolderWhenOffline_SiteDir = makeSiteDir();
    const fontsDirectory: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyWeightsAndCacheFolderWhenOffline_FontsDirectory = paths(siteDir)['fontsDirectory'];

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockRejectedValue(new Error('getaddrinfo ENOTFOUND fonts.googleapis.com'));

      vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockRejectedValue(new Error('unreachable'));

      await rejects(prepareSelfHostedFonts({
        fonts: {
          display: 'Space Grotesk',
          body: 'Space Grotesk',
          code: 'Space Grotesk',
        },
        ...paths(siteDir),
      }), {
        message: [
          'Could not download the "Space Grotesk" font (weights 400, 500, 600, 700) from Google Fonts.',
          'Reason: getaddrinfo ENOTFOUND fonts.googleapis.com',
          'The preset serves fonts from your own site so visitors never connect to Google, and it never falls back to loading them from Google.',
          'To fix this, check your internet connection and that "Space Grotesk" is spelled exactly as on fonts.google.com (see "overrides.fonts"), then run the command again.',
          `After one successful download, fonts are cached in "${fontsDirectory}" and later builds work offline.`,
        ].join('\n'),
      });

      strictEqual(existsSync(paths(siteDir)['stylesheetPath']), false);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('fails with the family and weight when a font file cannot be downloaded', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithTheFamilyAndWeightWhenAFontFileCannotBeDownloaded_SiteDir = makeSiteDir();

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue([
        fontFaceRule('latin', 'Fira Code', 400, 'https://fonts.gstatic.com/s/firacode/v27/regular.woff2'),
        fontFaceRule('latin', 'Fira Code', 500, 'https://fonts.gstatic.com/s/firacode/v27/medium.woff2'),
      ].join('\n'));

      vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockImplementation(async (url) => {
        if (url.endsWith('medium.woff2') === true) {
          throw new Error('HTTP 404 from "https://fonts.gstatic.com/s/firacode/v27/medium.woff2".');
        }

        return new Uint8Array([1]);
      });

      await rejects(prepareSelfHostedFonts({
        fonts: {
          display: 'Fira Code',
          body: 'Fira Code',
          code: 'Fira Code',
        },
        ...paths(siteDir),
      }), (error) => {
        strictEqual(error instanceof Error, true);
        strictEqual(String(error).includes('Could not download the font file for the "Fira Code" font (weight 500) from Google Fonts.'), true);
        strictEqual(String(error).includes('Reason: HTTP 404'), true);

        return true;
      });
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('downloads woff2 urls with a query string under a hashed file name', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_SiteDir = makeSiteDir();

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue([
        fontFaceRule('latin-ext', 'Lexend', 400, 'https://fonts.gstatic.com/l/font?kit=ext&skey=77476a9438b362c8&v=v26'),
        fontFaceRule('latin', 'Lexend', 400, 'https://fonts.gstatic.com/l/font?kit=wlpagwvFAVdoq2_F94zlCfv0bz1WCzsWnrtPi3oyu0w1g5yhOXq_NYKpq1HZ&skey=77476a9438b362c8&v=v26'),
        fontFaceRule('latin', 'Lexend', 600, 'https://fonts.gstatic.com/l/font?kit=wlpagwvFAVdoq2_F94zlCfv0bz1WCzsWnrtPi3oyu0w1g5yhOXq_NYKpq1HZ&skey=77476a9438b362c8&v=v26'),
      ].join('\n'));

      const fetchFontFile: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_FetchFontFile = vi.spyOn(GoogleFontsApi, 'fetchFontFile').mockResolvedValue(new Uint8Array([1]));

      await prepareSelfHostedFonts({
        fonts: {
          display: 'Lexend',
          body: 'Lexend',
          code: 'Lexend',
        },
        ...paths(siteDir),
      });

      const fontFiles: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_FontFiles = readdirSync(paths(siteDir)['fontsDirectory']).filter((fileName) => fileName.endsWith('.woff2'));
      const stylesheet: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_DownloadsWoff2UrlsWithAQueryStringUnderAHashedFileName_Stylesheet = readFileSync(paths(siteDir)['stylesheetPath'], 'utf-8');

      deepStrictEqual(fetchFontFile.mock.calls.map((call) => call[0]).sort(), [
        'https://fonts.gstatic.com/l/font?kit=ext&skey=77476a9438b362c8&v=v26',
        'https://fonts.gstatic.com/l/font?kit=wlpagwvFAVdoq2_F94zlCfv0bz1WCzsWnrtPi3oyu0w1g5yhOXq_NYKpq1HZ&skey=77476a9438b362c8&v=v26',
      ]);
      strictEqual(fontFiles.length, 2);
      strictEqual(fontFiles.every((fileName) => fileName.startsWith('lexend-')), true);
      strictEqual(stylesheet.includes('fonts.gstatic.com'), false);
      strictEqual(fontFiles.every((fileName) => stylesheet.includes(`url('./fonts/${fileName}')`)), true);
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('fails with a format hint when google returns font files in another format', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWithAFormatHintWhenGoogleReturnsFontFilesInAnotherFormat_SiteDir = makeSiteDir();

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue(fontFaceRule('latin', 'Inter', 400, 'https://fonts.gstatic.com/s/inter/v21/latin.ttf', 'truetype'));

      await rejects(prepareSelfHostedFonts({
        fonts,
        ...paths(siteDir),
      }), (error) => {
        strictEqual(String(error).includes('Reason: Google Fonts returned font files, but none as WOFF2 on fonts.gstatic.com. The response format may have changed.'), true);

        return true;
      });
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  it('fails when google returns no font files', async () => {
    const siteDir: Tests_Lib_SelfHostedFonts_PrepareSelfHostedFonts_FailsWhenGoogleReturnsNoFontFiles_SiteDir = makeSiteDir();

    try {
      vi.spyOn(GoogleFontsApi, 'fetchStylesheet').mockResolvedValue('/* No font faces in this response. */');

      await rejects(prepareSelfHostedFonts({
        fonts,
        ...paths(siteDir),
      }), (error) => {
        strictEqual(String(error).includes('Reason: Google Fonts returned no font files for this family.'), true);

        return true;
      });
    } finally {
      removeSiteDir(siteDir);
    }

    return;
  });

  return;
});
