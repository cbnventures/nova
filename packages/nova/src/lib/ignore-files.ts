import { promises as fs } from 'node:fs';
import { basename, join } from 'node:path';

import { Logger } from '../toolkit/index.js';
import { resolveTemplatePath } from './utility.js';

import type {
  Lib_IgnoreFiles_GetIgnorePatternKey_End,
  Lib_IgnoreFiles_GetIgnorePatternKey_Key,
  Lib_IgnoreFiles_GetIgnorePatternKey_Line,
  Lib_IgnoreFiles_GetIgnorePatternKey_Returns,
  Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_BaseName,
  Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_FileBundles,
  Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_Returns,
  Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_TargetPath,
  Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_ConfigPath,
  Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_PathSegments,
  Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_PathWithoutPrefix,
  Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_Returns,
  Lib_IgnoreFiles_KeepIgnorePattern_Key,
  Lib_IgnoreFiles_KeepIgnorePattern_KindCounts,
  Lib_IgnoreFiles_KeepIgnorePattern_KindIndex,
  Lib_IgnoreFiles_KeepIgnorePattern_LastOppositeCounts,
  Lib_IgnoreFiles_KeepIgnorePattern_OppositeCount,
  Lib_IgnoreFiles_KeepIgnorePattern_Returns,
  Lib_IgnoreFiles_LibIgnoreFileBundleTemplates,
  Lib_IgnoreFiles_LibIgnoreFileProjectMarker,
  Lib_IgnoreFiles_RenderIgnoreFile_BaseName,
  Lib_IgnoreFiles_RenderIgnoreFile_BundleContent,
  Lib_IgnoreFiles_RenderIgnoreFile_BundleContents,
  Lib_IgnoreFiles_RenderIgnoreFile_Bundles,
  Lib_IgnoreFiles_RenderIgnoreFile_Content,
  Lib_IgnoreFiles_RenderIgnoreFile_ContentParts,
  Lib_IgnoreFiles_RenderIgnoreFile_DroppedPatterns,
  Lib_IgnoreFiles_RenderIgnoreFile_Entry,
  Lib_IgnoreFiles_RenderIgnoreFile_FileBundles,
  Lib_IgnoreFiles_RenderIgnoreFile_KeptLines,
  Lib_IgnoreFiles_RenderIgnoreFile_KeptPatterns,
  Lib_IgnoreFiles_RenderIgnoreFile_KindCounts,
  Lib_IgnoreFiles_RenderIgnoreFile_LastOppositeCounts,
  Lib_IgnoreFiles_RenderIgnoreFile_LineKey,
  Lib_IgnoreFiles_RenderIgnoreFile_PatternKey,
  Lib_IgnoreFiles_RenderIgnoreFile_Patterns,
  Lib_IgnoreFiles_RenderIgnoreFile_Returns,
  Lib_IgnoreFiles_RenderIgnoreFile_TargetPath,
  Lib_IgnoreFiles_RenderIgnoreFile_TemplateContent,
  Lib_IgnoreFiles_RenderIgnoreFile_TemplatePath,
  Lib_IgnoreFiles_RenderIgnoreFile_TemplateRelativePath,
  Lib_IgnoreFiles_RenderIgnoreFile_TemplateRoot,
} from '../types/lib/ignore-files.d.ts';

/**
 * Lib - Ignore Files - Lib Ignore File Bundle Templates.
 *
 * Maps each supported physical ignore file to Nova-owned content bundles. The
 * target basename provides context, so the same bundle name can remain concise.
 *
 * @since 0.32.0
 */
const libIgnoreFileBundleTemplates: Lib_IgnoreFiles_LibIgnoreFileBundleTemplates = {
  '.assetsignore': {
    'cloudflare-astro': 'generators/must-haves/ignore-files/cloudflare-astro.assetsignore',
  },
  '.dockerignore': {
    nova: 'scaffold-options/docker-image/common/dockerignore',
  },
  '.gitignore': {
    nova: 'generators/must-haves/ignore-files/gitignore',
  },
};

/**
 * Lib - Ignore Files - Lib Ignore File Project Marker.
 *
 * Separates Nova-owned bundle content from consumer patterns in every rendered
 * ignore file so configuration import and human review share one boundary.
 *
 * @since 0.32.0
 */
const libIgnoreFileProjectMarker: Lib_IgnoreFiles_LibIgnoreFileProjectMarker = [
  '##########################',
  '#### Project Excludes ####',
  '##########################',
].join('\n');

/**
 * Lib - Ignore Files - Get Ignore Pattern Key.
 *
 * Returns the line as git matches it, without unescaped trailing spaces, or
 * undefined for blank and comment lines, which are not patterns.
 *
 * @param {Lib_IgnoreFiles_GetIgnorePatternKey_Line} line - Line.
 *
 * @returns {Lib_IgnoreFiles_GetIgnorePatternKey_Returns}
 *
 * @since 0.59.0
 */
export function getIgnorePatternKey(line: Lib_IgnoreFiles_GetIgnorePatternKey_Line): Lib_IgnoreFiles_GetIgnorePatternKey_Returns {
  let end: Lib_IgnoreFiles_GetIgnorePatternKey_End = line.length;

  // Git ignores trailing spaces unless a backslash escapes them, and leading spaces always count.
  while (
    end > 0
    && line.charAt(end - 1) === ' '
    && line.charAt(end - 2) !== '\\'
  ) {
    end -= 1;
  }

  const key: Lib_IgnoreFiles_GetIgnorePatternKey_Key = line.slice(0, end);

  if (key === '' || key.startsWith('#') === true) {
    return undefined;
  }

  return key;
}

/**
 * Lib - Ignore Files - Get Supported Ignore File Bundles.
 *
 * Returns the bundle names accepted for the target ignore-file basename. Config
 * parsing consumes this list before any generator attempts filesystem writes.
 *
 * @param {Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_TargetPath} targetPath - Target path.
 *
 * @returns {Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_Returns}
 *
 * @since 0.32.0
 */
export function getSupportedIgnoreFileBundles(targetPath: Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_TargetPath): Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_Returns {
  const baseName: Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_BaseName = basename(targetPath);
  const fileBundles: Lib_IgnoreFiles_GetSupportedIgnoreFileBundles_FileBundles = libIgnoreFileBundleTemplates[baseName];

  return (fileBundles === undefined) ? [] : Object.keys(fileBundles);
}

/**
 * Lib - Ignore Files - Is Supported Ignore File Config Path.
 *
 * Accepts project-relative paths for supported physical ignore files while
 * rejecting traversal, Windows separators, and ambiguous empty components.
 *
 * @param {Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_ConfigPath} configPath - Config path.
 *
 * @returns {Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_Returns}
 *
 * @since 0.32.0
 */
export function isSupportedIgnoreFileConfigPath(configPath: Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_ConfigPath): Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_Returns {
  if (configPath.startsWith('./') === false || configPath.includes('\\') === true) {
    return false;
  }

  if (basename(configPath) === '.dockerignore' && configPath !== './.dockerignore') {
    return false;
  }

  const pathWithoutPrefix: Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_PathWithoutPrefix = configPath.slice(2);
  const pathSegments: Lib_IgnoreFiles_IsSupportedIgnoreFileConfigPath_PathSegments = pathWithoutPrefix.split('/');

  if (
    pathSegments.length === 0
    || pathSegments.some((pathSegment) => (
      pathSegment === ''
      || pathSegment === '.'
      || pathSegment === '..'
    )) === true
  ) {
    return false;
  }

  return getSupportedIgnoreFileBundles(configPath).length > 0;
}

/**
 * Lib - Ignore Files - Keep Ignore Pattern.
 *
 * Reports whether a pattern line must stay. A repeat is dropped only when no line of
 * the opposite kind ("!" or not) sits between it and the last kept copy.
 *
 * @param {Lib_IgnoreFiles_KeepIgnorePattern_Key}                key                - Key.
 * @param {Lib_IgnoreFiles_KeepIgnorePattern_LastOppositeCounts} lastOppositeCounts - Last opposite counts.
 * @param {Lib_IgnoreFiles_KeepIgnorePattern_KindCounts}         kindCounts         - Kind counts.
 *
 * @returns {Lib_IgnoreFiles_KeepIgnorePattern_Returns}
 *
 * @since 0.59.0
 */
export function keepIgnorePattern(key: Lib_IgnoreFiles_KeepIgnorePattern_Key, lastOppositeCounts: Lib_IgnoreFiles_KeepIgnorePattern_LastOppositeCounts, kindCounts: Lib_IgnoreFiles_KeepIgnorePattern_KindCounts): Lib_IgnoreFiles_KeepIgnorePattern_Returns {
  const kindIndex: Lib_IgnoreFiles_KeepIgnorePattern_KindIndex = (key.startsWith('!') === true) ? 1 : 0;
  const oppositeCount: Lib_IgnoreFiles_KeepIgnorePattern_OppositeCount = kindCounts[1 - kindIndex] ?? 0;

  // In gitignore the last matching line wins, so a repeat after an opposite line still changes the result.
  if (lastOppositeCounts.get(key) === oppositeCount) {
    return false;
  }

  lastOppositeCounts.set(key, oppositeCount);

  kindCounts.splice(kindIndex, 1, (kindCounts[kindIndex] ?? 0) + 1);

  return true;
}

/**
 * Lib - Ignore Files - Render Ignore File.
 *
 * Combines ordered Nova bundle templates with project-owned patterns. Existing
 * bundle markers remain compatible while other file types gain the same section.
 *
 * @param {Lib_IgnoreFiles_RenderIgnoreFile_TargetPath} targetPath - Target path.
 * @param {Lib_IgnoreFiles_RenderIgnoreFile_Entry}      entry      - Entry.
 *
 * @returns {Lib_IgnoreFiles_RenderIgnoreFile_Returns}
 *
 * @since 0.32.0
 */
export async function renderIgnoreFile(targetPath: Lib_IgnoreFiles_RenderIgnoreFile_TargetPath, entry: Lib_IgnoreFiles_RenderIgnoreFile_Entry): Lib_IgnoreFiles_RenderIgnoreFile_Returns {
  const baseName: Lib_IgnoreFiles_RenderIgnoreFile_BaseName = basename(targetPath);
  const fileBundles: Lib_IgnoreFiles_RenderIgnoreFile_FileBundles = libIgnoreFileBundleTemplates[baseName];

  if (fileBundles === undefined) {
    throw new Error(`Unsupported ignore file path "${targetPath}".`);
  }

  const templateRoot: Lib_IgnoreFiles_RenderIgnoreFile_TemplateRoot = resolveTemplatePath(import.meta.url, '');
  const bundleContents: Lib_IgnoreFiles_RenderIgnoreFile_BundleContents = [];
  const lastOppositeCounts: Lib_IgnoreFiles_RenderIgnoreFile_LastOppositeCounts = new Map();
  const kindCounts: Lib_IgnoreFiles_RenderIgnoreFile_KindCounts = [
    0,
    0,
  ];
  const bundles: Lib_IgnoreFiles_RenderIgnoreFile_Bundles = entry['bundles'];

  for (const bundle of bundles) {
    const templateRelativePath: Lib_IgnoreFiles_RenderIgnoreFile_TemplateRelativePath = fileBundles[bundle];

    if (templateRelativePath === undefined) {
      throw new Error(`Ignore bundle "${bundle}" is not supported for "${baseName}".`);
    }

    const templatePath: Lib_IgnoreFiles_RenderIgnoreFile_TemplatePath = join(templateRoot, templateRelativePath);
    const templateContent: Lib_IgnoreFiles_RenderIgnoreFile_TemplateContent = await fs.readFile(templatePath, 'utf-8');
    const keptLines: Lib_IgnoreFiles_RenderIgnoreFile_KeptLines = [];

    // Drop repeated pattern lines across the selected bundles; comments and blank lines are not patterns.
    for (const line of templateContent.trimEnd().split('\n')) {
      const lineKey: Lib_IgnoreFiles_RenderIgnoreFile_LineKey = getIgnorePatternKey(line);

      if (lineKey !== undefined && keepIgnorePattern(lineKey, lastOppositeCounts, kindCounts) === false) {
        continue;
      }

      keptLines.push(line);
    }

    bundleContents.push(keptLines.join('\n'));
  }

  const contentParts: Lib_IgnoreFiles_RenderIgnoreFile_ContentParts = bundleContents.filter((bundleContent) => bundleContent !== '');
  const bundleContent: Lib_IgnoreFiles_RenderIgnoreFile_BundleContent = contentParts.join('\n\n');
  const content: Lib_IgnoreFiles_RenderIgnoreFile_Content = (bundleContent.includes(libIgnoreFileProjectMarker) === true) ? bundleContent : [
    bundleContent,
    libIgnoreFileProjectMarker,
  ].filter((contentPart) => contentPart !== '').join('\n\n');
  const patterns: Lib_IgnoreFiles_RenderIgnoreFile_Patterns = entry['patterns'] ?? [];
  const keptPatterns: Lib_IgnoreFiles_RenderIgnoreFile_KeptPatterns = [];
  const droppedPatterns: Lib_IgnoreFiles_RenderIgnoreFile_DroppedPatterns = [];

  for (const pattern of patterns) {
    const patternKey: Lib_IgnoreFiles_RenderIgnoreFile_PatternKey = getIgnorePatternKey(pattern);

    if (patternKey !== undefined && keepIgnorePattern(patternKey, lastOppositeCounts, kindCounts) === false) {
      droppedPatterns.push(pattern);

      continue;
    }

    keptPatterns.push(pattern);
  }

  if (droppedPatterns.length > 0) {
    Logger.warn(`Removed duplicate ignore patterns from "${targetPath}": ${droppedPatterns.map((droppedPattern) => `"${droppedPattern}"`).join(', ')}. A selected bundle or an earlier project pattern already lists them; remove them from "ignoreFiles" in "nova.config.json".`);
  }

  if (keptPatterns.length > 0) {
    return [
      content,
      keptPatterns.join('\n'),
      '',
    ].join('\n');
  }

  return [
    content,
    '',
  ].join('\n');
}
