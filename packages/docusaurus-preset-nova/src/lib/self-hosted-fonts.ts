import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { dirname, relative, resolve } from 'node:path';

import { Runner as GoogleFontsApi } from '../api/google-fonts.js';

import { buildGoogleFontsUrl } from './google-fonts-url.js';
import { toPosixPath } from './posix-path.js';
import {
  LIB_REGEX_GOOGLE_FONTS_FONT_DISPLAY,
  LIB_REGEX_GOOGLE_FONTS_FONT_FAMILY,
  LIB_REGEX_GOOGLE_FONTS_FONT_STYLE,
  LIB_REGEX_GOOGLE_FONTS_FONT_WEIGHT,
  LIB_REGEX_GOOGLE_FONTS_SLUG_EDGE,
  LIB_REGEX_GOOGLE_FONTS_SLUG_SEPARATOR,
  LIB_REGEX_GOOGLE_FONTS_SOURCE_URL,
  LIB_REGEX_GOOGLE_FONTS_SUBSET_FONT_FACE,
  LIB_REGEX_GOOGLE_FONTS_UNICODE_RANGE,
  LIB_REGEX_GOOGLE_FONTS_WOFF2_FILE,
} from './regex.js';
import { hasWoff2Signature } from './woff2.js';

import type {
  Lib_SelfHostedFonts_BuildDownloadError_Params,
  Lib_SelfHostedFonts_BuildDownloadError_Reason,
  Lib_SelfHostedFonts_BuildDownloadError_Returns,
  Lib_SelfHostedFonts_BuildDownloadError_Subject,
  Lib_SelfHostedFonts_BuildFontFaceStylesheet_FontsUrlPrefix,
  Lib_SelfHostedFonts_BuildFontFaceStylesheet_Lines,
  Lib_SelfHostedFonts_BuildFontFaceStylesheet_LocalFontFaces,
  Lib_SelfHostedFonts_BuildFontFaceStylesheet_Returns,
  Lib_SelfHostedFonts_BuildSelfHostedFontRule_FontsDirectory,
  Lib_SelfHostedFonts_BuildSelfHostedFontRule_IsServer,
  Lib_SelfHostedFonts_BuildSelfHostedFontRule_Returns,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Config,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Exclude,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Excludes,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_FontsDirectory,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_ModuleConfig,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Returns,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_RuleList,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Rules,
  Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Test,
  Lib_SelfHostedFonts_FontWeights,
  Lib_SelfHostedFonts_LoadFamily_CachedStylesheet,
  Lib_SelfHostedFonts_LoadFamily_Family,
  Lib_SelfHostedFonts_LoadFamily_FetchedStylesheet,
  Lib_SelfHostedFonts_LoadFamily_FileBytes,
  Lib_SelfHostedFonts_LoadFamily_FileName,
  Lib_SelfHostedFonts_LoadFamily_FileNames,
  Lib_SelfHostedFonts_LoadFamily_FilePath,
  Lib_SelfHostedFonts_LoadFamily_FileWeights,
  Lib_SelfHostedFonts_LoadFamily_FontFaces,
  Lib_SelfHostedFonts_LoadFamily_FontsDirectory,
  Lib_SelfHostedFonts_LoadFamily_HasRules,
  Lib_SelfHostedFonts_LoadFamily_Returns,
  Lib_SelfHostedFonts_LoadFamily_RulePattern,
  Lib_SelfHostedFonts_LoadFamily_Slug,
  Lib_SelfHostedFonts_LoadFamily_Stylesheet,
  Lib_SelfHostedFonts_LoadFamily_StylesheetCachePath,
  Lib_SelfHostedFonts_LoadFamily_StylesheetUrl,
  Lib_SelfHostedFonts_ParseFontFaces_BlockPattern,
  Lib_SelfHostedFonts_ParseFontFaces_Declarations,
  Lib_SelfHostedFonts_ParseFontFaces_DisplayMatch,
  Lib_SelfHostedFonts_ParseFontFaces_FamilyMatch,
  Lib_SelfHostedFonts_ParseFontFaces_FontFaces,
  Lib_SelfHostedFonts_ParseFontFaces_Returns,
  Lib_SelfHostedFonts_ParseFontFaces_StyleMatch,
  Lib_SelfHostedFonts_ParseFontFaces_Stylesheet,
  Lib_SelfHostedFonts_ParseFontFaces_UnicodeRangeMatch,
  Lib_SelfHostedFonts_ParseFontFaces_UrlMatch,
  Lib_SelfHostedFonts_ParseFontFaces_WeightMatch,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_Families,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_FontsDirectory,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_FontsUrlPrefix,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_LoadedFamilies,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_LocalFontFaces,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_RelativeFontsDirectory,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_Returns,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_Stylesheet,
  Lib_SelfHostedFonts_PrepareSelfHostedFonts_StylesheetPath,
  Lib_SelfHostedFonts_SelectFontFamilies_Existing,
  Lib_SelfHostedFonts_SelectFontFamilies_Families,
  Lib_SelfHostedFonts_SelectFontFamilies_Fonts,
  Lib_SelfHostedFonts_SelectFontFamilies_Name,
  Lib_SelfHostedFonts_SelectFontFamilies_Returns,
  Lib_SelfHostedFonts_SelectFontFamilies_Roles,
  Lib_SelfHostedFonts_SelectFontFamilies_Weights,
  Lib_SelfHostedFonts_SlugifyFamily_Name,
  Lib_SelfHostedFonts_SlugifyFamily_Returns,
  Lib_SelfHostedFonts_WriteFileAtomically_Contents,
  Lib_SelfHostedFonts_WriteFileAtomically_FilePath,
  Lib_SelfHostedFonts_WriteFileAtomically_Returns,
  Lib_SelfHostedFonts_WriteFileAtomically_TemporaryPath,
} from '../types/lib/self-hosted-fonts.d.ts';

/**
 * Lib - Self Hosted Fonts - Font Weights.
 *
 * Weights the preset styles use for each font role. Only these weights are
 * downloaded, so the build output carries no unused font files.
 *
 * @since 0.70.0
 */
const fontWeights: Lib_SelfHostedFonts_FontWeights = {
  display: [
    400,
    600,
    700,
  ],
  body: [
    400,
    500,
    700,
  ],
  code: [
    400,
    500,
  ],
};

/**
 * Lib - Self Hosted Fonts - Build Download Error.
 *
 * Builds the error that stops the build when a font cannot be downloaded,
 * naming the font, the reason, how to fix it, and where the cache lives.
 *
 * @param {Lib_SelfHostedFonts_BuildDownloadError_Params} params - Params.
 *
 * @private
 *
 * @returns {Lib_SelfHostedFonts_BuildDownloadError_Returns}
 *
 * @since 0.70.0
 */
function buildDownloadError(params: Lib_SelfHostedFonts_BuildDownloadError_Params): Lib_SelfHostedFonts_BuildDownloadError_Returns {
  const subject: Lib_SelfHostedFonts_BuildDownloadError_Subject = (params['file'] === true) ? `the font file for the "${params['family']}" font (weight ${params['weights'].join(', ')})` : `the "${params['family']}" font (weights ${params['weights'].join(', ')})`;
  const reason: Lib_SelfHostedFonts_BuildDownloadError_Reason = (params['cause'] instanceof Error) ? params['cause'].message : String(params['cause']);

  return new Error([
    `Could not download ${subject} from Google Fonts.`,
    `Reason: ${reason}`,
    'The preset serves fonts from your own site so visitors never connect to Google, and it never falls back to loading them from Google.',
    `To fix this, check your internet connection and that "${params['family']}" is spelled exactly as on fonts.google.com (see "overrides.fonts"), then run the command again.`,
    `After one successful download, fonts are cached in "${params['fontsDirectory']}" and later builds work offline.`,
  ].join('\n'), {
    cause: params['cause'],
  });
}

/**
 * Lib - Self Hosted Fonts - Build Font Face Stylesheet.
 *
 * Writes one `@font-face` rule per downloaded font file, pointing at the
 * local copy instead of Google's servers.
 *
 * @param {Lib_SelfHostedFonts_BuildFontFaceStylesheet_LocalFontFaces} localFontFaces - Local font faces.
 * @param {Lib_SelfHostedFonts_BuildFontFaceStylesheet_FontsUrlPrefix} fontsUrlPrefix - Fonts url prefix.
 *
 * @returns {Lib_SelfHostedFonts_BuildFontFaceStylesheet_Returns}
 *
 * @since 0.70.0
 */
export function buildFontFaceStylesheet(localFontFaces: Lib_SelfHostedFonts_BuildFontFaceStylesheet_LocalFontFaces, fontsUrlPrefix: Lib_SelfHostedFonts_BuildFontFaceStylesheet_FontsUrlPrefix): Lib_SelfHostedFonts_BuildFontFaceStylesheet_Returns {
  const lines: Lib_SelfHostedFonts_BuildFontFaceStylesheet_Lines = ['/* Fonts downloaded from Google Fonts at build time and served by this site. */'];

  for (const localFontFace of localFontFaces) {
    lines.push(
      '@font-face {',
      `  font-family: '${localFontFace['family']}';`,
      `  font-style: ${localFontFace['style']};`,
      `  font-weight: ${localFontFace['weight']};`,
      `  font-display: ${localFontFace['display']};`,
      `  src: url('${fontsUrlPrefix}/${localFontFace['fileName']}') format('woff2');`,
      `  unicode-range: ${localFontFace['unicodeRange']};`,
      '}',
    );
  }

  return `${lines.join('\n')}\n`;
}

/**
 * Lib - Self Hosted Fonts - Build Self Hosted Font Rule.
 *
 * Emits every cached font file as its own asset, so small subset files are
 * never inlined into the stylesheet and browsers fetch only what they need.
 *
 * @param {Lib_SelfHostedFonts_BuildSelfHostedFontRule_FontsDirectory} fontsDirectory - Fonts directory.
 * @param {Lib_SelfHostedFonts_BuildSelfHostedFontRule_IsServer}       isServer       - Is server.
 *
 * @returns {Lib_SelfHostedFonts_BuildSelfHostedFontRule_Returns}
 *
 * @since 0.70.0
 */
export function buildSelfHostedFontRule(fontsDirectory: Lib_SelfHostedFonts_BuildSelfHostedFontRule_FontsDirectory, isServer: Lib_SelfHostedFonts_BuildSelfHostedFontRule_IsServer): Lib_SelfHostedFonts_BuildSelfHostedFontRule_Returns {
  return {
    test: LIB_REGEX_GOOGLE_FONTS_WOFF2_FILE,
    include: [fontsDirectory],
    type: 'asset/resource',
    generator: {
      filename: 'assets/fonts/[name]-[contenthash][ext]',
      emit: isServer === false,
    },
  };
}

/**
 * Lib - Self Hosted Fonts - Exclude Self Hosted Fonts From Inlining.
 *
 * Adds the font cache to the "exclude" list of every webpack rule that
 * handles font files, so only the preset's own file rule picks them up.
 *
 * @param {Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Config}         config         - Config.
 * @param {Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_FontsDirectory} fontsDirectory - Fonts directory.
 *
 * @returns {Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Returns}
 *
 * @since 0.70.0
 */
export function excludeSelfHostedFontsFromInlining(config: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Config, fontsDirectory: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_FontsDirectory): Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Returns {
  const moduleConfig: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_ModuleConfig = config['module'];

  if (typeof moduleConfig !== 'object' || moduleConfig === null) {
    return;
  }

  const rules: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Rules = Reflect.get(moduleConfig, 'rules');

  if (Array.isArray(rules) === false) {
    return;
  }

  const ruleList: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_RuleList = rules;

  for (const rule of ruleList) {
    if (typeof rule !== 'object' || rule === null) {
      continue;
    }

    const test: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Test = Reflect.get(rule, 'test');

    if ((test instanceof RegExp) === false || test.test('font.woff2') === false) {
      continue;
    }

    const exclude: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Exclude = Reflect.get(rule, 'exclude');
    const excludes: Lib_SelfHostedFonts_ExcludeSelfHostedFontsFromInlining_Excludes = (exclude === undefined) ? [] : [exclude].flat();

    Reflect.set(rule, 'exclude', [
      ...excludes,
      fontsDirectory,
    ]);
  }

  return;
}

/**
 * Lib - Self Hosted Fonts - Load Family.
 *
 * Returns every font face of one family, across all subsets, with local
 * file names. Reads the stylesheet and font files from the cache when
 * present, and downloads only what is missing.
 *
 * @param {Lib_SelfHostedFonts_LoadFamily_Family}         family         - Family.
 * @param {Lib_SelfHostedFonts_LoadFamily_FontsDirectory} fontsDirectory - Fonts directory.
 *
 * @private
 *
 * @returns {Lib_SelfHostedFonts_LoadFamily_Returns}
 *
 * @since 0.70.0
 */
async function loadFamily(family: Lib_SelfHostedFonts_LoadFamily_Family, fontsDirectory: Lib_SelfHostedFonts_LoadFamily_FontsDirectory): Lib_SelfHostedFonts_LoadFamily_Returns {
  const slug: Lib_SelfHostedFonts_LoadFamily_Slug = slugifyFamily(family['name']);
  const stylesheetCachePath: Lib_SelfHostedFonts_LoadFamily_StylesheetCachePath = resolve(fontsDirectory, `${slug}-${family['weights'].join('-')}.css`);

  let stylesheet: Lib_SelfHostedFonts_LoadFamily_Stylesheet = undefined;
  let fetchedStylesheet: Lib_SelfHostedFonts_LoadFamily_FetchedStylesheet = false;

  // A cached stylesheet only counts when it still holds usable font faces.
  if (existsSync(stylesheetCachePath) === true) {
    const cachedStylesheet: Lib_SelfHostedFonts_LoadFamily_CachedStylesheet = readFileSync(stylesheetCachePath, 'utf-8');

    if (parseFontFaces(cachedStylesheet).length > 0) {
      stylesheet = cachedStylesheet;
    }
  }

  if (stylesheet === undefined) {
    const stylesheetUrl: Lib_SelfHostedFonts_LoadFamily_StylesheetUrl = buildGoogleFontsUrl([{
      name: family['name'],
      axis: `wght@${family['weights'].join(';')}`,
    }], 'block');

    try {
      stylesheet = await GoogleFontsApi.fetchStylesheet(stylesheetUrl);
    } catch (error) {
      throw buildDownloadError({
        family: family['name'],
        weights: family['weights'],
        file: false,
        cause: error,
        fontsDirectory,
      });
    }

    fetchedStylesheet = true;
  }

  const fontFaces: Lib_SelfHostedFonts_LoadFamily_FontFaces = parseFontFaces(stylesheet);

  if (fontFaces.length === 0) {
    const rulePattern: Lib_SelfHostedFonts_LoadFamily_RulePattern = new RegExp(LIB_REGEX_GOOGLE_FONTS_SUBSET_FONT_FACE.source, 'g');
    const hasRules: Lib_SelfHostedFonts_LoadFamily_HasRules = [...stylesheet.matchAll(rulePattern)].length > 0;

    // Rules without usable WOFF2 files point to a changed response format, not a missing family.
    throw buildDownloadError({
      family: family['name'],
      weights: family['weights'],
      file: false,
      cause: new Error((hasRules === true) ? 'Google Fonts returned font files, but none as WOFF2 on fonts.gstatic.com. The response format may have changed.' : 'Google Fonts returned no font files for this family.'),
      fontsDirectory,
    });
  }

  // Variable fonts share one file across weights, so each file downloads once.
  const fileNames: Lib_SelfHostedFonts_LoadFamily_FileNames = new Map();

  for (const fontFace of fontFaces) {
    const fileName: Lib_SelfHostedFonts_LoadFamily_FileName = `${slug}-${createHash('sha256').update(fontFace['url']).digest('hex').slice(0, 16)}.woff2`;

    fileNames.set(fontFace['url'], fileName);
  }

  await Promise.all([...fileNames.entries()].map(async (fileNameEntry) => {
    const filePath: Lib_SelfHostedFonts_LoadFamily_FilePath = resolve(fontsDirectory, fileNameEntry[1]);

    // A damaged cached file, such as a saved error page, is downloaded again.
    if (existsSync(filePath) === true && hasWoff2Signature(readFileSync(filePath)) === true) {
      return;
    }

    try {
      const fileBytes: Lib_SelfHostedFonts_LoadFamily_FileBytes = await GoogleFontsApi.fetchFontFile(fileNameEntry[0]);

      writeFileAtomically(filePath, fileBytes);
    } catch (error) {
      const fileWeights: Lib_SelfHostedFonts_LoadFamily_FileWeights = fontFaces.filter((fontFace) => fontFace['url'] === fileNameEntry[0]).map((fontFace) => fontFace['weight']);

      throw buildDownloadError({
        family: family['name'],
        weights: fileWeights,
        file: true,
        cause: error,
        fontsDirectory,
      });
    }

    return;
  }));

  // The stylesheet is cached last, after every file it points to is on disk.
  if (fetchedStylesheet === true) {
    writeFileAtomically(stylesheetCachePath, stylesheet);
  }

  return fontFaces.map((fontFace) => ({
    family: fontFace['family'],
    style: fontFace['style'],
    weight: fontFace['weight'],
    display: fontFace['display'],
    unicodeRange: fontFace['unicodeRange'],
    fileName: fileNames.get(fontFace['url']) ?? '',
  }));
}

/**
 * Lib - Self Hosted Fonts - Parse Font Faces.
 *
 * Reads every subset `@font-face` rule (such as `latin` or `cyrillic`) and
 * keeps WOFF2 files on fonts.gstatic.com. Each rule keeps its
 * `unicode-range`, so browsers download only the subsets a page needs.
 *
 * @param {Lib_SelfHostedFonts_ParseFontFaces_Stylesheet} stylesheet - Stylesheet.
 *
 * @returns {Lib_SelfHostedFonts_ParseFontFaces_Returns}
 *
 * @since 0.70.0
 */
export function parseFontFaces(stylesheet: Lib_SelfHostedFonts_ParseFontFaces_Stylesheet): Lib_SelfHostedFonts_ParseFontFaces_Returns {
  const fontFaces: Lib_SelfHostedFonts_ParseFontFaces_FontFaces = [];
  const blockPattern: Lib_SelfHostedFonts_ParseFontFaces_BlockPattern = new RegExp(LIB_REGEX_GOOGLE_FONTS_SUBSET_FONT_FACE.source, 'g');

  for (const blockMatch of stylesheet.matchAll(blockPattern)) {
    const declarations: Lib_SelfHostedFonts_ParseFontFaces_Declarations = blockMatch[2] ?? '';

    const familyMatch: Lib_SelfHostedFonts_ParseFontFaces_FamilyMatch = declarations.match(LIB_REGEX_GOOGLE_FONTS_FONT_FAMILY);
    const styleMatch: Lib_SelfHostedFonts_ParseFontFaces_StyleMatch = declarations.match(LIB_REGEX_GOOGLE_FONTS_FONT_STYLE);
    const weightMatch: Lib_SelfHostedFonts_ParseFontFaces_WeightMatch = declarations.match(LIB_REGEX_GOOGLE_FONTS_FONT_WEIGHT);
    const displayMatch: Lib_SelfHostedFonts_ParseFontFaces_DisplayMatch = declarations.match(LIB_REGEX_GOOGLE_FONTS_FONT_DISPLAY);
    const urlMatch: Lib_SelfHostedFonts_ParseFontFaces_UrlMatch = declarations.match(LIB_REGEX_GOOGLE_FONTS_SOURCE_URL);
    const unicodeRangeMatch: Lib_SelfHostedFonts_ParseFontFaces_UnicodeRangeMatch = declarations.match(LIB_REGEX_GOOGLE_FONTS_UNICODE_RANGE);

    if (
      familyMatch === null
      || styleMatch === null
      || weightMatch === null
      || urlMatch === null
      || unicodeRangeMatch === null
    ) {
      continue;
    }

    fontFaces.push({
      family: familyMatch[1] ?? '',
      style: styleMatch[1] ?? '',
      weight: Number(weightMatch[1]),
      display: (displayMatch !== null) ? (displayMatch[1] ?? 'block') : 'block',
      url: urlMatch[1] ?? '',
      unicodeRange: (unicodeRangeMatch[1] ?? '').trim(),
    });
  }

  return fontFaces;
}

/**
 * Lib - Self Hosted Fonts - Prepare Self Hosted Fonts.
 *
 * Downloads the configured display, body, and code fonts into the cache
 * directory and writes a stylesheet whose `@font-face` rules point at those
 * local files. Throws a clear error when a font cannot be downloaded.
 *
 * @param {Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params} params - Params.
 *
 * @returns {Lib_SelfHostedFonts_PrepareSelfHostedFonts_Returns}
 *
 * @since 0.70.0
 */
export async function prepareSelfHostedFonts(params: Lib_SelfHostedFonts_PrepareSelfHostedFonts_Params): Lib_SelfHostedFonts_PrepareSelfHostedFonts_Returns {
  const fontsDirectory: Lib_SelfHostedFonts_PrepareSelfHostedFonts_FontsDirectory = params['fontsDirectory'];
  const stylesheetPath: Lib_SelfHostedFonts_PrepareSelfHostedFonts_StylesheetPath = params['stylesheetPath'];
  const families: Lib_SelfHostedFonts_PrepareSelfHostedFonts_Families = selectFontFamilies(params['fonts']);

  mkdirSync(fontsDirectory, { recursive: true });

  const loadedFamilies: Lib_SelfHostedFonts_PrepareSelfHostedFonts_LoadedFamilies = await Promise.all(families.map((family) => loadFamily(family, fontsDirectory)));
  const localFontFaces: Lib_SelfHostedFonts_PrepareSelfHostedFonts_LocalFontFaces = loadedFamilies.flat();

  // Webpack resolves these relative URLs and copies the files into the build output.
  const relativeFontsDirectory: Lib_SelfHostedFonts_PrepareSelfHostedFonts_RelativeFontsDirectory = toPosixPath(relative(dirname(stylesheetPath), fontsDirectory));
  const fontsUrlPrefix: Lib_SelfHostedFonts_PrepareSelfHostedFonts_FontsUrlPrefix = (relativeFontsDirectory.startsWith('.') === true) ? relativeFontsDirectory : `./${relativeFontsDirectory}`;
  const stylesheet: Lib_SelfHostedFonts_PrepareSelfHostedFonts_Stylesheet = buildFontFaceStylesheet(localFontFaces, fontsUrlPrefix);

  // Dev servers call this on every reload, so an unchanged stylesheet is left alone to avoid a rebuild.
  if (existsSync(stylesheetPath) === true && readFileSync(stylesheetPath, 'utf-8') === stylesheet) {
    return;
  }

  writeFileAtomically(stylesheetPath, stylesheet);

  return;
}

/**
 * Lib - Self Hosted Fonts - Select Font Families.
 *
 * Lists each configured font family once with the weights the preset uses
 * for it. A family set for more than one role gets the combined weights.
 *
 * @param {Lib_SelfHostedFonts_SelectFontFamilies_Fonts} fonts - Fonts.
 *
 * @returns {Lib_SelfHostedFonts_SelectFontFamilies_Returns}
 *
 * @since 0.70.0
 */
export function selectFontFamilies(fonts: Lib_SelfHostedFonts_SelectFontFamilies_Fonts): Lib_SelfHostedFonts_SelectFontFamilies_Returns {
  const families: Lib_SelfHostedFonts_SelectFontFamilies_Families = [];
  const roles: Lib_SelfHostedFonts_SelectFontFamilies_Roles = [
    'display',
    'body',
    'code',
  ];

  for (const role of roles) {
    const name: Lib_SelfHostedFonts_SelectFontFamilies_Name = fonts[role].trim();
    const existing: Lib_SelfHostedFonts_SelectFontFamilies_Existing = families.find((family) => family['name'] === name);

    if (existing === undefined) {
      families.push({
        name,
        weights: [...fontWeights[role]],
      });

      continue;
    }

    const weights: Lib_SelfHostedFonts_SelectFontFamilies_Weights = new Set([
      ...existing['weights'],
      ...fontWeights[role],
    ]);

    Reflect.set(existing, 'weights', [...weights].sort((a, b) => a - b));
  }

  return families;
}

/**
 * Lib - Self Hosted Fonts - Slugify Family.
 *
 * Turns a family name into a lowercase, hyphenated prefix for cache file
 * names, such as `plus-jakarta-sans` for "Plus Jakarta Sans".
 *
 * @param {Lib_SelfHostedFonts_SlugifyFamily_Name} name - Name.
 *
 * @private
 *
 * @returns {Lib_SelfHostedFonts_SlugifyFamily_Returns}
 *
 * @since 0.70.0
 */
function slugifyFamily(name: Lib_SelfHostedFonts_SlugifyFamily_Name): Lib_SelfHostedFonts_SlugifyFamily_Returns {
  return name.toLowerCase().replace(new RegExp(LIB_REGEX_GOOGLE_FONTS_SLUG_SEPARATOR.source, 'g'), '-').replace(new RegExp(LIB_REGEX_GOOGLE_FONTS_SLUG_EDGE.source, 'g'), '');
}

/**
 * Lib - Self Hosted Fonts - Write File Atomically.
 *
 * Writes to a temporary file and renames it into place, so a build that
 * stops halfway never leaves a partial font or stylesheet in the cache.
 *
 * @param {Lib_SelfHostedFonts_WriteFileAtomically_FilePath} filePath - File path.
 * @param {Lib_SelfHostedFonts_WriteFileAtomically_Contents} contents - Contents.
 *
 * @private
 *
 * @returns {Lib_SelfHostedFonts_WriteFileAtomically_Returns}
 *
 * @since 0.70.0
 */
function writeFileAtomically(filePath: Lib_SelfHostedFonts_WriteFileAtomically_FilePath, contents: Lib_SelfHostedFonts_WriteFileAtomically_Contents): Lib_SelfHostedFonts_WriteFileAtomically_Returns {
  const temporaryPath: Lib_SelfHostedFonts_WriteFileAtomically_TemporaryPath = `${filePath}.${process.pid}.tmp`;

  writeFileSync(temporaryPath, contents);

  renameSync(temporaryPath, filePath);

  return;
}
