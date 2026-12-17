import { execFileSync } from 'node:child_process';
import {
  existsSync,
  readFileSync,
  realpathSync,
} from 'node:fs';
import {
  isAbsolute,
  relative,
  resolve,
} from 'node:path';

import {
  LIB_REGEX_ENGLISH_DAY_MONTH_YEAR,
  LIB_REGEX_ENGLISH_MONTH_DAY_YEAR,
  LIB_REGEX_FENCE_MARKER,
  LIB_REGEX_FRONTMATTER_CLOSE,
  LIB_REGEX_FRONTMATTER_KEY_VALUE,
  LIB_REGEX_FRONTMATTER_NESTED_DATE,
  LIB_REGEX_FRONTMATTER_OPEN,
  LIB_REGEX_ISO_DATE,
  LIB_REGEX_ISO_DATE_PREFIX,
  LIB_REGEX_LEADING_DOT_SLASH,
  LIB_REGEX_LEADING_H1,
  LIB_REGEX_MDX_EXPORT_START,
  LIB_REGEX_MDX_IMPORT_END,
  LIB_REGEX_MDX_IMPORT_START,
  LIB_REGEX_POLICY_BODY_DATE_LABEL,
  LIB_REGEX_UTF8_BOM,
  LIB_REGEX_WINDOWS_DRIVE_PREFIX,
} from './regex.js';

import type {
  Lib_CookieGatePolicy_AutoDetectCandidates,
  Lib_CookieGatePolicy_CountDelimiterDelta_Delta,
  Lib_CookieGatePolicy_CountDelimiterDelta_Line,
  Lib_CookieGatePolicy_CountDelimiterDelta_Returns,
  Lib_CookieGatePolicy_ExtractBodyDate_ActiveFenceChar,
  Lib_CookieGatePolicy_ExtractBodyDate_ActiveFenceLength,
  Lib_CookieGatePolicy_ExtractBodyDate_FenceMatch,
  Lib_CookieGatePolicy_ExtractBodyDate_FenceToken,
  Lib_CookieGatePolicy_ExtractBodyDate_InspectedLines,
  Lib_CookieGatePolicy_ExtractBodyDate_LabelMatch,
  Lib_CookieGatePolicy_ExtractBodyDate_LabelPattern,
  Lib_CookieGatePolicy_ExtractBodyDate_Lines,
  Lib_CookieGatePolicy_ExtractBodyDate_Markdown,
  Lib_CookieGatePolicy_ExtractBodyDate_Parsed,
  Lib_CookieGatePolicy_ExtractBodyDate_RawDateValue,
  Lib_CookieGatePolicy_ExtractBodyDate_Returns,
  Lib_CookieGatePolicy_ExtractBodyDate_Trimmed,
  Lib_CookieGatePolicy_IsSafeRelativePolicyPath_PolicyPath,
  Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Returns,
  Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Segments,
  Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Trimmed,
  Lib_CookieGatePolicy_IsValidIsoDate_Parsed,
  Lib_CookieGatePolicy_IsValidIsoDate_Returns,
  Lib_CookieGatePolicy_IsValidIsoDate_Value,
  Lib_CookieGatePolicy_LocalizedPolicyRelativePath_CurrentLocale,
  Lib_CookieGatePolicy_LocalizedPolicyRelativePath_DefaultLocale,
  Lib_CookieGatePolicy_LocalizedPolicyRelativePath_Normalized,
  Lib_CookieGatePolicy_LocalizedPolicyRelativePath_RelativePath,
  Lib_CookieGatePolicy_LocalizedPolicyRelativePath_Returns,
  Lib_CookieGatePolicy_MonthMap,
  Lib_CookieGatePolicy_ParseFlexibleDate_Candidate,
  Lib_CookieGatePolicy_ParseFlexibleDate_Cleaned,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstCandidate,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstDayNumber,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMatch,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMonthKey,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMonthNumber,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstPattern,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstYearNumber,
  Lib_CookieGatePolicy_ParseFlexibleDate_DayNumber,
  Lib_CookieGatePolicy_ParseFlexibleDate_IsoDate,
  Lib_CookieGatePolicy_ParseFlexibleDate_IsoMatch,
  Lib_CookieGatePolicy_ParseFlexibleDate_MonthFirstMatch,
  Lib_CookieGatePolicy_ParseFlexibleDate_MonthFirstPattern,
  Lib_CookieGatePolicy_ParseFlexibleDate_MonthKey,
  Lib_CookieGatePolicy_ParseFlexibleDate_MonthNumber,
  Lib_CookieGatePolicy_ParseFlexibleDate_RawValue,
  Lib_CookieGatePolicy_ParseFlexibleDate_Returns,
  Lib_CookieGatePolicy_ParseFlexibleDate_YearNumber,
  Lib_CookieGatePolicy_ParsePolicyDocument_BodyContent,
  Lib_CookieGatePolicy_ParsePolicyDocument_BodyDate,
  Lib_CookieGatePolicy_ParsePolicyDocument_BodyMarkdown,
  Lib_CookieGatePolicy_ParsePolicyDocument_CandidateValue,
  Lib_CookieGatePolicy_ParsePolicyDocument_CloseIndex,
  Lib_CookieGatePolicy_ParsePolicyDocument_FieldKey,
  Lib_CookieGatePolicy_ParsePolicyDocument_FieldValue,
  Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterBody,
  Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterDate,
  Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterFields,
  Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterTitle,
  Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterTitleValue,
  Lib_CookieGatePolicy_ParsePolicyDocument_InLastUpdateBlock,
  Lib_CookieGatePolicy_ParsePolicyDocument_KeyValueMatch,
  Lib_CookieGatePolicy_ParsePolicyDocument_Lines,
  Lib_CookieGatePolicy_ParsePolicyDocument_NestedDateMatch,
  Lib_CookieGatePolicy_ParsePolicyDocument_Normalized,
  Lib_CookieGatePolicy_ParsePolicyDocument_ParsedDate,
  Lib_CookieGatePolicy_ParsePolicyDocument_RawContent,
  Lib_CookieGatePolicy_ParsePolicyDocument_Returns,
  Lib_CookieGatePolicy_ReadGitLastCommitDate_FilePath,
  Lib_CookieGatePolicy_ReadGitLastCommitDate_Output,
  Lib_CookieGatePolicy_ReadGitLastCommitDate_Returns,
  Lib_CookieGatePolicy_ReadGitLastCommitDate_SiteDir,
  Lib_CookieGatePolicy_ResolveContainedPath_CandidatePath,
  Lib_CookieGatePolicy_ResolveContainedPath_RealCandidatePath,
  Lib_CookieGatePolicy_ResolveContainedPath_RealSiteDir,
  Lib_CookieGatePolicy_ResolveContainedPath_RelativeCandidate,
  Lib_CookieGatePolicy_ResolveContainedPath_RelativePath,
  Lib_CookieGatePolicy_ResolveContainedPath_RelativeRealCandidate,
  Lib_CookieGatePolicy_ResolveContainedPath_Returns,
  Lib_CookieGatePolicy_ResolveContainedPath_SiteDir,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_BodyLines,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateDefaultPath,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateLocalizedPath,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateLocalizedRel,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CurrentLocale,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_DefaultLocale,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_DefaultPath,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ExplicitLastUpdated,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ExplicitTitle,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackContent,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FirstContentIndex,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HasDefaultFallback,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HeadingMatch,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HeadingText,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_IsExplicit,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_LocalizedPath,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_LocalizedRelativePath,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Markdown,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Policy,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryContent,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryPath,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrivacyPolicyOption,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ResolvedLastUpdated,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ResolvedTitle,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Returns,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_SiteDir,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_TargetRelativePath,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_UseLocalized,
  Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_WatchedPaths,
  Lib_CookieGatePolicy_StripMdxStatements_ActiveFenceChar,
  Lib_CookieGatePolicy_StripMdxStatements_ActiveFenceLength,
  Lib_CookieGatePolicy_StripMdxStatements_Body,
  Lib_CookieGatePolicy_StripMdxStatements_Delta,
  Lib_CookieGatePolicy_StripMdxStatements_ExportBraceDepth,
  Lib_CookieGatePolicy_StripMdxStatements_FenceMatch,
  Lib_CookieGatePolicy_StripMdxStatements_FenceToken,
  Lib_CookieGatePolicy_StripMdxStatements_InMdxImport,
  Lib_CookieGatePolicy_StripMdxStatements_KeptLines,
  Lib_CookieGatePolicy_StripMdxStatements_Lines,
  Lib_CookieGatePolicy_StripMdxStatements_Returns,
  Lib_CookieGatePolicy_StripMdxStatements_Trimmed,
  Lib_CookieGatePolicy_UnquoteScalar_RawValue,
  Lib_CookieGatePolicy_UnquoteScalar_Returns,
  Lib_CookieGatePolicy_UnquoteScalar_Trimmed,
} from '../types/lib/cookie-gate-policy.d.ts';

/**
 * Lib - Cookie Gate Policy - Auto Detect Candidates.
 *
 * Ordered relative page paths inspected automatically when a CookieGate server
 * is configured without an explicit `privacyPolicy` option.
 *
 * @since 0.66.0
 */
const autoDetectCandidates: Lib_CookieGatePolicy_AutoDetectCandidates = [
  'src/pages/privacy-policy.mdx',
  'src/pages/privacy-policy.md',
  'src/pages/privacy.mdx',
  'src/pages/privacy.md',
];

/**
 * Lib - Cookie Gate Policy - Month Map.
 *
 * Maps three-letter lowercase English month abbreviations to two-digit ISO
 * month strings for parsing human-readable policy dates.
 *
 * @since 0.66.0
 */
const monthMap: Lib_CookieGatePolicy_MonthMap = {
  jan: '01',
  feb: '02',
  mar: '03',
  apr: '04',
  may: '05',
  jun: '06',
  jul: '07',
  aug: '08',
  sep: '09',
  oct: '10',
  nov: '11',
  dec: '12',
};

/**
 * Lib - Cookie Gate Policy - Unquote Scalar.
 *
 * Trims surrounding whitespace and strips matching single or double quotes
 * around a simple YAML scalar value.
 *
 * @param {Lib_CookieGatePolicy_UnquoteScalar_RawValue} rawValue - Raw value.
 *
 * @returns {Lib_CookieGatePolicy_UnquoteScalar_Returns}
 *
 * @since 0.66.0
 */
function unquoteScalar(rawValue: Lib_CookieGatePolicy_UnquoteScalar_RawValue): Lib_CookieGatePolicy_UnquoteScalar_Returns {
  const trimmed: Lib_CookieGatePolicy_UnquoteScalar_Trimmed = rawValue.trim();

  if (trimmed.length >= 2) {
    if (trimmed.startsWith('"') === true && trimmed.endsWith('"') === true) {
      return trimmed.slice(1, -1).trim();
    }

    if (trimmed.startsWith('\'') === true && trimmed.endsWith('\'') === true) {
      return trimmed.slice(1, -1).trim();
    }
  }

  return trimmed;
}

/**
 * Lib - Cookie Gate Policy - Is Safe Relative Policy Path.
 *
 * Checks that a configured privacy policy path is a non-empty relative path
 * without traversal segments, null bytes, or absolute prefixes.
 *
 * @param {Lib_CookieGatePolicy_IsSafeRelativePolicyPath_PolicyPath} policyPath - Policy path.
 *
 * @returns {Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Returns}
 *
 * @since 0.66.0
 */
export function isSafeRelativePolicyPath(policyPath: Lib_CookieGatePolicy_IsSafeRelativePolicyPath_PolicyPath): Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Returns {
  const trimmed: Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Trimmed = policyPath.trim();

  if (
    trimmed === ''
    || policyPath.includes('\0') === true
    || trimmed.startsWith('/') === true
    || trimmed.startsWith('\\') === true
    || LIB_REGEX_WINDOWS_DRIVE_PREFIX.test(trimmed) === true
  ) {
    return false;
  }

  const segments: Lib_CookieGatePolicy_IsSafeRelativePolicyPath_Segments = trimmed.replaceAll('\\', '/').split('/');

  return segments.every((segment) => segment !== '..');
}

/**
 * Lib - Cookie Gate Policy - Is Valid Iso Date.
 *
 * Checks that a date string matches YYYY-MM-DD and represents a real calendar
 * date rather than a rolled-over date such as 2026-02-30.
 *
 * @param {Lib_CookieGatePolicy_IsValidIsoDate_Value} value - Value.
 *
 * @returns {Lib_CookieGatePolicy_IsValidIsoDate_Returns}
 *
 * @since 0.66.0
 */
export function isValidIsoDate(value: Lib_CookieGatePolicy_IsValidIsoDate_Value): Lib_CookieGatePolicy_IsValidIsoDate_Returns {
  if (LIB_REGEX_ISO_DATE.test(value) === false) {
    return false;
  }

  const parsed: Lib_CookieGatePolicy_IsValidIsoDate_Parsed = new Date(`${value}T00:00:00.000Z`);

  return Number.isNaN(parsed.getTime()) === false && parsed.toISOString().slice(0, 10) === value;
}

/**
 * Lib - Cookie Gate Policy - Parse Flexible Date.
 *
 * Parses an ISO YYYY-MM-DD date or an English month-name date string into a
 * strict calendar-valid YYYY-MM-DD value.
 *
 * @param {Lib_CookieGatePolicy_ParseFlexibleDate_RawValue} rawValue - Raw value.
 *
 * @returns {Lib_CookieGatePolicy_ParseFlexibleDate_Returns}
 *
 * @since 0.66.0
 */
function parseFlexibleDate(rawValue: Lib_CookieGatePolicy_ParseFlexibleDate_RawValue): Lib_CookieGatePolicy_ParseFlexibleDate_Returns {
  const cleaned: Lib_CookieGatePolicy_ParseFlexibleDate_Cleaned = unquoteScalar(rawValue);
  const isoMatch: Lib_CookieGatePolicy_ParseFlexibleDate_IsoMatch = LIB_REGEX_ISO_DATE_PREFIX.exec(cleaned);

  if (isoMatch !== null && isoMatch[1] !== undefined) {
    const isoDate: Lib_CookieGatePolicy_ParseFlexibleDate_IsoDate = isoMatch[1];

    return (isValidIsoDate(isoDate) === true) ? isoDate : undefined;
  }

  const monthFirstPattern: Lib_CookieGatePolicy_ParseFlexibleDate_MonthFirstPattern = new RegExp(LIB_REGEX_ENGLISH_MONTH_DAY_YEAR.source, 'i');
  const monthFirstMatch: Lib_CookieGatePolicy_ParseFlexibleDate_MonthFirstMatch = monthFirstPattern.exec(cleaned);

  if (
    monthFirstMatch !== null
    && monthFirstMatch[1] !== undefined
    && monthFirstMatch[2] !== undefined
    && monthFirstMatch[3] !== undefined
  ) {
    const monthKey: Lib_CookieGatePolicy_ParseFlexibleDate_MonthKey = monthFirstMatch[1].slice(0, 3).toLowerCase();
    const monthNumber: Lib_CookieGatePolicy_ParseFlexibleDate_MonthNumber = monthMap[monthKey];
    const dayNumber: Lib_CookieGatePolicy_ParseFlexibleDate_DayNumber = monthFirstMatch[2].padStart(2, '0');
    const yearNumber: Lib_CookieGatePolicy_ParseFlexibleDate_YearNumber = monthFirstMatch[3];

    if (monthNumber !== undefined) {
      const candidate: Lib_CookieGatePolicy_ParseFlexibleDate_Candidate = `${yearNumber}-${monthNumber}-${dayNumber}`;

      return (isValidIsoDate(candidate) === true) ? candidate : undefined;
    }
  }

  const dayFirstPattern: Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstPattern = new RegExp(LIB_REGEX_ENGLISH_DAY_MONTH_YEAR.source, 'i');
  const dayFirstMatch: Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMatch = dayFirstPattern.exec(cleaned);

  if (
    dayFirstMatch !== null
    && dayFirstMatch[1] !== undefined
    && dayFirstMatch[2] !== undefined
    && dayFirstMatch[3] !== undefined
  ) {
    const dayFirstDayNumber: Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstDayNumber = dayFirstMatch[1].padStart(2, '0');
    const dayFirstMonthKey: Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMonthKey = dayFirstMatch[2].slice(0, 3).toLowerCase();
    const dayFirstMonthNumber: Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstMonthNumber = monthMap[dayFirstMonthKey];
    const dayFirstYearNumber: Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstYearNumber = dayFirstMatch[3];

    if (dayFirstMonthNumber !== undefined) {
      const dayFirstCandidate: Lib_CookieGatePolicy_ParseFlexibleDate_DayFirstCandidate = `${dayFirstYearNumber}-${dayFirstMonthNumber}-${dayFirstDayNumber}`;

      return (isValidIsoDate(dayFirstCandidate) === true) ? dayFirstCandidate : undefined;
    }
  }

  return undefined;
}

/**
 * Lib - Cookie Gate Policy - Count Delimiter Delta.
 *
 * Counts net nesting depth across braces, brackets, and parentheses on a
 * single line so multi-line MDX export declarations strip cleanly.
 *
 * @param {Lib_CookieGatePolicy_CountDelimiterDelta_Line} line - Line.
 *
 * @returns {Lib_CookieGatePolicy_CountDelimiterDelta_Returns}
 *
 * @since 0.66.0
 */
function countDelimiterDelta(line: Lib_CookieGatePolicy_CountDelimiterDelta_Line): Lib_CookieGatePolicy_CountDelimiterDelta_Returns {
  let delta: Lib_CookieGatePolicy_CountDelimiterDelta_Delta = 0;

  for (const character of line) {
    if (
      character === '{'
      || character === '('
      || character === '['
    ) {
      delta += 1;
    } else if (
      character === '}'
      || character === ')'
      || character === ']'
    ) {
      delta -= 1;
    }
  }

  return delta;
}

/**
 * Lib - Cookie Gate Policy - Strip MDX Statements.
 *
 * Removes top-level MDX import and export declarations outside fenced code
 * blocks while keeping prose and fenced code examples intact.
 *
 * @param {Lib_CookieGatePolicy_StripMdxStatements_Body} body - Body.
 *
 * @returns {Lib_CookieGatePolicy_StripMdxStatements_Returns}
 *
 * @since 0.66.0
 */
function stripMdxStatements(body: Lib_CookieGatePolicy_StripMdxStatements_Body): Lib_CookieGatePolicy_StripMdxStatements_Returns {
  const lines: Lib_CookieGatePolicy_StripMdxStatements_Lines = body.split('\n');
  const keptLines: Lib_CookieGatePolicy_StripMdxStatements_KeptLines = [];
  let activeFenceChar: Lib_CookieGatePolicy_StripMdxStatements_ActiveFenceChar = undefined;
  let activeFenceLength: Lib_CookieGatePolicy_StripMdxStatements_ActiveFenceLength = 0;
  let inMdxImport: Lib_CookieGatePolicy_StripMdxStatements_InMdxImport = false;
  let exportBraceDepth: Lib_CookieGatePolicy_StripMdxStatements_ExportBraceDepth = 0;

  for (const line of lines) {
    const fenceMatch: Lib_CookieGatePolicy_StripMdxStatements_FenceMatch = LIB_REGEX_FENCE_MARKER.exec(line);

    if (fenceMatch !== null && fenceMatch[1] !== undefined) {
      const fenceToken: Lib_CookieGatePolicy_StripMdxStatements_FenceToken = fenceMatch[1];

      if (activeFenceChar === undefined) {
        activeFenceChar = fenceToken[0];
        activeFenceLength = fenceToken.length;
      } else if (fenceToken[0] === activeFenceChar && fenceToken.length >= activeFenceLength) {
        activeFenceChar = undefined;
        activeFenceLength = 0;
      }

      keptLines.push(line);

      continue;
    }

    if (activeFenceChar !== undefined) {
      keptLines.push(line);

      continue;
    }

    const trimmed: Lib_CookieGatePolicy_StripMdxStatements_Trimmed = line.trim();

    if (inMdxImport === true) {
      if (LIB_REGEX_MDX_IMPORT_END.test(trimmed) === true) {
        inMdxImport = false;
      }

      continue;
    }

    if (exportBraceDepth > 0) {
      exportBraceDepth = Math.max(0, exportBraceDepth + countDelimiterDelta(line));

      continue;
    }

    if (LIB_REGEX_MDX_IMPORT_START.test(trimmed) === true) {
      if (LIB_REGEX_MDX_IMPORT_END.test(trimmed) === false) {
        inMdxImport = true;
      }

      continue;
    }

    if (LIB_REGEX_MDX_EXPORT_START.test(trimmed) === true) {
      const delta: Lib_CookieGatePolicy_StripMdxStatements_Delta = countDelimiterDelta(line);

      if (delta > 0) {
        exportBraceDepth = delta;
      }

      continue;
    }

    keptLines.push(line);
  }

  return keptLines.join('\n');
}

/**
 * Lib - Cookie Gate Policy - Extract Body Date.
 *
 * Scans the opening lines of a stripped Markdown body for a Last Updated or
 * Effective Date label outside fenced code blocks.
 *
 * @param {Lib_CookieGatePolicy_ExtractBodyDate_Markdown} markdown - Markdown.
 *
 * @returns {Lib_CookieGatePolicy_ExtractBodyDate_Returns}
 *
 * @since 0.66.0
 */
function extractBodyDate(markdown: Lib_CookieGatePolicy_ExtractBodyDate_Markdown): Lib_CookieGatePolicy_ExtractBodyDate_Returns {
  const labelPattern: Lib_CookieGatePolicy_ExtractBodyDate_LabelPattern = new RegExp(LIB_REGEX_POLICY_BODY_DATE_LABEL.source, 'i');
  const lines: Lib_CookieGatePolicy_ExtractBodyDate_Lines = markdown.split('\n');
  let activeFenceChar: Lib_CookieGatePolicy_ExtractBodyDate_ActiveFenceChar = undefined;
  let activeFenceLength: Lib_CookieGatePolicy_ExtractBodyDate_ActiveFenceLength = 0;
  let inspectedLines: Lib_CookieGatePolicy_ExtractBodyDate_InspectedLines = 0;

  for (const line of lines) {
    const fenceMatch: Lib_CookieGatePolicy_ExtractBodyDate_FenceMatch = LIB_REGEX_FENCE_MARKER.exec(line);

    if (fenceMatch !== null && fenceMatch[1] !== undefined) {
      const fenceToken: Lib_CookieGatePolicy_ExtractBodyDate_FenceToken = fenceMatch[1];

      if (activeFenceChar === undefined) {
        activeFenceChar = fenceToken[0];
        activeFenceLength = fenceToken.length;
      } else if (fenceToken[0] === activeFenceChar && fenceToken.length >= activeFenceLength) {
        activeFenceChar = undefined;
        activeFenceLength = 0;
      }

      continue;
    }

    if (activeFenceChar !== undefined) {
      continue;
    }

    const trimmed: Lib_CookieGatePolicy_ExtractBodyDate_Trimmed = line.trim();

    if (trimmed === '') {
      continue;
    }

    inspectedLines += 1;

    if (inspectedLines > 30) {
      break;
    }

    const labelMatch: Lib_CookieGatePolicy_ExtractBodyDate_LabelMatch = labelPattern.exec(trimmed);

    if (labelMatch !== null && labelMatch[1] !== undefined) {
      let rawDateValue: Lib_CookieGatePolicy_ExtractBodyDate_RawDateValue = labelMatch[1].trim();

      while (
        rawDateValue.endsWith('*') === true
        || rawDateValue.endsWith('_') === true
      ) {
        rawDateValue = rawDateValue.slice(0, -1).trimEnd();
      }

      const parsed: Lib_CookieGatePolicy_ExtractBodyDate_Parsed = parseFlexibleDate(rawDateValue);

      if (parsed !== undefined) {
        return parsed;
      }
    }
  }

  return undefined;
}

/**
 * Lib - Cookie Gate Policy - Parse Policy Document.
 *
 * Normalizes line endings, parses leading YAML frontmatter metadata, strips
 * MDX import/export declarations, and extracts any body date label.
 *
 * @param {Lib_CookieGatePolicy_ParsePolicyDocument_RawContent} rawContent - Raw content.
 *
 * @returns {Lib_CookieGatePolicy_ParsePolicyDocument_Returns}
 *
 * @since 0.66.0
 */
function parsePolicyDocument(rawContent: Lib_CookieGatePolicy_ParsePolicyDocument_RawContent): Lib_CookieGatePolicy_ParsePolicyDocument_Returns {
  const normalized: Lib_CookieGatePolicy_ParsePolicyDocument_Normalized = rawContent.replace(LIB_REGEX_UTF8_BOM, '').replaceAll('\r\n', '\n').replaceAll('\r', '\n');
  const frontmatterFields: Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterFields = new Map();
  let bodyContent: Lib_CookieGatePolicy_ParsePolicyDocument_BodyContent = normalized;

  if (LIB_REGEX_FRONTMATTER_OPEN.test(normalized) === true) {
    const frontmatterBody: Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterBody = normalized.replace(LIB_REGEX_FRONTMATTER_OPEN, '');
    const lines: Lib_CookieGatePolicy_ParsePolicyDocument_Lines = frontmatterBody.split('\n');
    const closeIndex: Lib_CookieGatePolicy_ParsePolicyDocument_CloseIndex = lines.findIndex((line) => LIB_REGEX_FRONTMATTER_CLOSE.test(line) === true);

    if (closeIndex !== -1) {
      let inLastUpdateBlock: Lib_CookieGatePolicy_ParsePolicyDocument_InLastUpdateBlock = false;

      for (const line of lines.slice(0, closeIndex)) {
        if (inLastUpdateBlock === true) {
          const nestedDateMatch: Lib_CookieGatePolicy_ParsePolicyDocument_NestedDateMatch = LIB_REGEX_FRONTMATTER_NESTED_DATE.exec(line);

          if (nestedDateMatch !== null && nestedDateMatch[1] !== undefined) {
            frontmatterFields.set('last_update.date', unquoteScalar(nestedDateMatch[1]));

            continue;
          }

          if (
            line.trim() !== ''
            && line.startsWith(' ') === false
            && line.startsWith('\t') === false
          ) {
            inLastUpdateBlock = false;
          } else {
            continue;
          }
        }

        const keyValueMatch: Lib_CookieGatePolicy_ParsePolicyDocument_KeyValueMatch = LIB_REGEX_FRONTMATTER_KEY_VALUE.exec(line);

        if (
          keyValueMatch !== null
          && keyValueMatch[1] !== undefined
          && keyValueMatch[2] !== undefined
        ) {
          const fieldKey: Lib_CookieGatePolicy_ParsePolicyDocument_FieldKey = keyValueMatch[1];
          const fieldValue: Lib_CookieGatePolicy_ParsePolicyDocument_FieldValue = unquoteScalar(keyValueMatch[2]);

          if (fieldKey === 'last_update' && fieldValue === '') {
            inLastUpdateBlock = true;
          } else if (fieldValue !== '') {
            frontmatterFields.set(fieldKey, fieldValue);
          }
        }
      }

      bodyContent = lines.slice(closeIndex + 1).join('\n');
    }
  }

  const frontmatterTitleValue: Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterTitleValue = frontmatterFields.get('title');
  const frontmatterTitle: Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterTitle = (
    frontmatterTitleValue !== undefined && frontmatterTitleValue !== ''
  ) ? frontmatterTitleValue : undefined;
  let frontmatterDate: Lib_CookieGatePolicy_ParsePolicyDocument_FrontmatterDate = undefined;

  for (const dateKey of [
    'lastUpdated',
    'last_updated',
    'last_update.date',
    'effectiveDate',
    'effective_date',
    'date',
  ]) {
    const candidateValue: Lib_CookieGatePolicy_ParsePolicyDocument_CandidateValue = frontmatterFields.get(dateKey);

    if (candidateValue !== undefined) {
      const parsedDate: Lib_CookieGatePolicy_ParsePolicyDocument_ParsedDate = parseFlexibleDate(candidateValue);

      if (parsedDate !== undefined) {
        frontmatterDate = parsedDate;

        break;
      }
    }
  }

  const bodyMarkdown: Lib_CookieGatePolicy_ParsePolicyDocument_BodyMarkdown = stripMdxStatements(bodyContent);
  const bodyDate: Lib_CookieGatePolicy_ParsePolicyDocument_BodyDate = extractBodyDate(bodyMarkdown);

  return {
    frontmatterTitle,
    frontmatterDate,
    bodyDate,
    bodyMarkdown,
  };
}

/**
 * Lib - Cookie Gate Policy - Resolve Contained Path.
 *
 * Resolves a relative policy path against the site directory and rejects any
 * traversal or symlink that resolves outside the site root.
 *
 * @param {Lib_CookieGatePolicy_ResolveContainedPath_SiteDir}      siteDir      - Site dir.
 * @param {Lib_CookieGatePolicy_ResolveContainedPath_RelativePath} relativePath - Relative path.
 *
 * @returns {Lib_CookieGatePolicy_ResolveContainedPath_Returns}
 *
 * @since 0.66.0
 */
function resolveContainedPath(siteDir: Lib_CookieGatePolicy_ResolveContainedPath_SiteDir, relativePath: Lib_CookieGatePolicy_ResolveContainedPath_RelativePath): Lib_CookieGatePolicy_ResolveContainedPath_Returns {
  if (isSafeRelativePolicyPath(relativePath) === false) {
    throw new Error(`Invalid CookieGate privacy policy path "${relativePath}": must be a relative path inside the site directory.`);
  }

  const realSiteDir: Lib_CookieGatePolicy_ResolveContainedPath_RealSiteDir = realpathSync(siteDir);
  const candidatePath: Lib_CookieGatePolicy_ResolveContainedPath_CandidatePath = resolve(realSiteDir, relativePath);
  const relativeCandidate: Lib_CookieGatePolicy_ResolveContainedPath_RelativeCandidate = relative(realSiteDir, candidatePath);

  if (
    relativeCandidate === '..'
    || relativeCandidate.startsWith('../') === true
    || relativeCandidate.startsWith('..\\') === true
    || isAbsolute(relativeCandidate) === true
  ) {
    throw new Error(`Invalid CookieGate privacy policy path "${relativePath}": resolved path escapes the site directory.`);
  }

  if (existsSync(candidatePath) === true) {
    const realCandidatePath: Lib_CookieGatePolicy_ResolveContainedPath_RealCandidatePath = realpathSync(candidatePath);
    const relativeRealCandidate: Lib_CookieGatePolicy_ResolveContainedPath_RelativeRealCandidate = relative(realSiteDir, realCandidatePath);

    if (
      relativeRealCandidate === '..'
      || relativeRealCandidate.startsWith('../') === true
      || relativeRealCandidate.startsWith('..\\') === true
      || isAbsolute(relativeRealCandidate) === true
    ) {
      throw new Error(`Invalid CookieGate privacy policy path "${relativePath}": symlink target escapes the site directory.`);
    }
  }

  return resolve(siteDir, relativePath);
}

/**
 * Lib - Cookie Gate Policy - Localized Policy Relative Path.
 *
 * Maps a default-locale pages or docs policy path to its Docusaurus i18n
 * localized counterpart when building a non-default locale.
 *
 * @param {Lib_CookieGatePolicy_LocalizedPolicyRelativePath_RelativePath}  relativePath  - Relative path.
 * @param {Lib_CookieGatePolicy_LocalizedPolicyRelativePath_CurrentLocale} currentLocale - Current locale.
 * @param {Lib_CookieGatePolicy_LocalizedPolicyRelativePath_DefaultLocale} defaultLocale - Default locale.
 *
 * @returns {Lib_CookieGatePolicy_LocalizedPolicyRelativePath_Returns}
 *
 * @since 0.66.0
 */
function localizedPolicyRelativePath(
  relativePath: Lib_CookieGatePolicy_LocalizedPolicyRelativePath_RelativePath,
  currentLocale: Lib_CookieGatePolicy_LocalizedPolicyRelativePath_CurrentLocale,
  defaultLocale: Lib_CookieGatePolicy_LocalizedPolicyRelativePath_DefaultLocale,
): Lib_CookieGatePolicy_LocalizedPolicyRelativePath_Returns {
  if (currentLocale === defaultLocale) {
    return undefined;
  }

  const normalized: Lib_CookieGatePolicy_LocalizedPolicyRelativePath_Normalized = relativePath.replaceAll('\\', '/').replace(LIB_REGEX_LEADING_DOT_SLASH, '');

  if (normalized.startsWith('src/pages/') === true) {
    return `i18n/${currentLocale}/docusaurus-plugin-content-pages/${normalized.slice('src/pages/'.length)}`;
  }

  if (normalized.startsWith('docs/') === true) {
    return `i18n/${currentLocale}/docusaurus-plugin-content-docs/current/${normalized.slice('docs/'.length)}`;
  }

  return undefined;
}

/**
 * Lib - Cookie Gate Policy - Read Git Last Commit Date.
 *
 * Queries the last commit date for a policy file in YYYY-MM-DD format via
 * `git log` without invoking a shell, returning undefined outside Git repos.
 *
 * @param {Lib_CookieGatePolicy_ReadGitLastCommitDate_SiteDir}  siteDir  - Site dir.
 * @param {Lib_CookieGatePolicy_ReadGitLastCommitDate_FilePath} filePath - File path.
 *
 * @returns {Lib_CookieGatePolicy_ReadGitLastCommitDate_Returns}
 *
 * @since 0.66.0
 */
function readGitLastCommitDate(siteDir: Lib_CookieGatePolicy_ReadGitLastCommitDate_SiteDir, filePath: Lib_CookieGatePolicy_ReadGitLastCommitDate_FilePath): Lib_CookieGatePolicy_ReadGitLastCommitDate_Returns {
  try {
    const output: Lib_CookieGatePolicy_ReadGitLastCommitDate_Output = execFileSync(
      'git',
      [
        'log',
        '-1',
        '--format=%cs',
        '--',
        filePath,
      ],
      {
        cwd: siteDir,
        encoding: 'utf8',
        stdio: [
          'ignore',
          'pipe',
          'ignore',
        ],
      },
    ).trim();

    return (isValidIsoDate(output) === true) ? output : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Lib - Cookie Gate Policy - Resolve Cookie Gate Privacy Policy.
 *
 * Loads and parses the site's privacy policy Markdown or MDX file at build
 * time for embedded pass-through to CookieGate v2.0.0+.
 *
 * @param {Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params} params - Params.
 *
 * @returns {Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Returns}
 *
 * @since 0.66.0
 */
export function resolveCookieGatePrivacyPolicy(params: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Params): Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Returns {
  const siteDir: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_SiteDir = params['siteDir'];
  const currentLocale: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CurrentLocale = params['currentLocale'];
  const defaultLocale: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_DefaultLocale = params['defaultLocale'];
  const privacyPolicyOption: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrivacyPolicyOption = params['privacyPolicy'];

  if (privacyPolicyOption === false) {
    return undefined;
  }

  const isExplicit: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_IsExplicit = privacyPolicyOption !== undefined;
  let targetRelativePath: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_TargetRelativePath = undefined;
  let explicitTitle: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ExplicitTitle = undefined;
  let explicitLastUpdated: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ExplicitLastUpdated = undefined;

  if (typeof privacyPolicyOption === 'string') {
    targetRelativePath = privacyPolicyOption;
  } else if (typeof privacyPolicyOption === 'object') {
    targetRelativePath = privacyPolicyOption['path'];
    explicitTitle = (privacyPolicyOption['title'] !== undefined && privacyPolicyOption['title'].trim() !== '') ? privacyPolicyOption['title'].trim() : undefined;
    explicitLastUpdated = privacyPolicyOption['lastUpdated'];

    if (explicitLastUpdated !== undefined && isValidIsoDate(explicitLastUpdated) === false) {
      throw new Error(`Invalid CookieGate privacyPolicy.lastUpdated "${explicitLastUpdated}": must be a valid calendar date in YYYY-MM-DD format.`);
    }
  } else {
    for (const candidate of autoDetectCandidates) {
      const candidateLocalizedRel: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateLocalizedRel = localizedPolicyRelativePath(candidate, currentLocale, defaultLocale);
      const candidateLocalizedPath: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateLocalizedPath = (candidateLocalizedRel !== undefined) ? resolveContainedPath(siteDir, candidateLocalizedRel) : undefined;
      const candidateDefaultPath: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_CandidateDefaultPath = resolveContainedPath(siteDir, candidate);

      if (candidateLocalizedPath !== undefined && existsSync(candidateLocalizedPath) === true) {
        targetRelativePath = candidate;

        break;
      }

      if (existsSync(candidateDefaultPath) === true) {
        targetRelativePath = candidate;

        break;
      }
    }

    if (targetRelativePath === undefined) {
      return undefined;
    }
  }

  const defaultPath: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_DefaultPath = resolveContainedPath(siteDir, targetRelativePath);
  const localizedRelativePath: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_LocalizedRelativePath = localizedPolicyRelativePath(targetRelativePath, currentLocale, defaultLocale);
  const localizedPath: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_LocalizedPath = (localizedRelativePath !== undefined) ? resolveContainedPath(siteDir, localizedRelativePath) : undefined;
  const useLocalized: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_UseLocalized = localizedPath !== undefined && existsSync(localizedPath) === true;
  const primaryPath: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryPath = (useLocalized === true && localizedPath !== undefined) ? localizedPath : defaultPath;

  if (existsSync(primaryPath) === false) {
    if (isExplicit === true) {
      throw new Error(`CookieGate privacy policy file not found: "${targetRelativePath}".`);
    }

    return undefined;
  }

  const hasDefaultFallback: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HasDefaultFallback = useLocalized === true && existsSync(defaultPath) === true;
  const primaryContent: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryContent = readFileSync(primaryPath, 'utf-8');
  const primaryDocument: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_PrimaryDocument = parsePolicyDocument(primaryContent);
  let resolvedTitle: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ResolvedTitle = explicitTitle ?? primaryDocument['frontmatterTitle'];
  let markdown: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Markdown = primaryDocument['bodyMarkdown'].trim();

  if (resolvedTitle === undefined) {
    const bodyLines: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_BodyLines = primaryDocument['bodyMarkdown'].split('\n');
    const firstContentIndex: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FirstContentIndex = bodyLines.findIndex((line) => line.trim() !== '');

    if (firstContentIndex !== -1) {
      const headingMatch: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HeadingMatch = LIB_REGEX_LEADING_H1.exec((bodyLines[firstContentIndex] ?? '').trim());

      if (headingMatch !== null && headingMatch[1] !== undefined) {
        let headingText: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_HeadingText = headingMatch[1].trim();

        while (headingText.endsWith('#') === true) {
          headingText = headingText.slice(0, -1).trimEnd();
        }

        if (headingText !== '') {
          resolvedTitle = headingText;
          markdown = bodyLines.slice(firstContentIndex + 1).join('\n').trim();
        }
      }
    }
  }

  if (markdown === '') {
    if (isExplicit === true) {
      throw new Error(`CookieGate privacy policy file "${targetRelativePath}" has no Markdown content after stripping frontmatter and MDX statements.`);
    }

    return undefined;
  }

  let resolvedLastUpdated: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_ResolvedLastUpdated = explicitLastUpdated
    ?? primaryDocument['frontmatterDate']
    ?? primaryDocument['bodyDate'];

  if (resolvedLastUpdated === undefined && hasDefaultFallback === true) {
    const fallbackContent: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackContent = readFileSync(defaultPath, 'utf-8');
    const fallbackDocument: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_FallbackDocument = parsePolicyDocument(fallbackContent);

    resolvedLastUpdated = fallbackDocument['frontmatterDate'] ?? fallbackDocument['bodyDate'];
  }

  if (resolvedLastUpdated === undefined) {
    resolvedLastUpdated = readGitLastCommitDate(siteDir, primaryPath);
  }

  if (resolvedLastUpdated === undefined && hasDefaultFallback === true) {
    resolvedLastUpdated = readGitLastCommitDate(siteDir, defaultPath);
  }

  const watchedPaths: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_WatchedPaths = [primaryPath];

  if (hasDefaultFallback === true && watchedPaths.includes(defaultPath) === false) {
    watchedPaths.push(defaultPath);
  }

  const policy: Lib_CookieGatePolicy_ResolveCookieGatePrivacyPolicy_Policy = {
    ...(resolvedTitle !== undefined) ? { title: resolvedTitle } : {},
    markdown,
    ...(resolvedLastUpdated !== undefined) ? { lastUpdated: resolvedLastUpdated } : {},
  };

  return {
    policy,
    watchedPaths,
  };
}
