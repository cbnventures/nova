import {
  deepStrictEqual,
  match,
  strictEqual,
  throws,
} from 'node:assert/strict';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import {
  basename,
  dirname,
  join,
  resolve,
} from 'node:path';
import { fileURLToPath } from 'node:url';

import postcss from 'postcss';
import { describe, it, vi } from 'vitest';

import theme from '../index.js';
import {
  cookieGateDemoContractDesigns,
  cookieGateDemoContractHostAttributes,
  cookieGateDemoContractParts,
  cookieGateDemoContractPositions,
} from '../lib/cookie-gate-demo-contract.js';
import { Runner as LibCssGenerator } from '../lib/css-generator.js';
import {
  LIB_REGEX_COOKIE_GATE_STYLES_ACCENT_DECLARATION,
  LIB_REGEX_COOKIE_GATE_STYLES_BUTTON_RULE,
  LIB_REGEX_COOKIE_GATE_STYLES_BUTTON_STATE,
  LIB_REGEX_COOKIE_GATE_STYLES_CHOICE_PART,
  LIB_REGEX_COOKIE_GATE_STYLES_DARK_BLOCK,
  LIB_REGEX_COOKIE_GATE_STYLES_DARK_TOGGLE_RULE,
  LIB_REGEX_COOKIE_GATE_STYLES_HIDDEN_DECLARATION,
  LIB_REGEX_COOKIE_GATE_STYLES_LABEL_COLOR,
  LIB_REGEX_COOKIE_GATE_STYLES_LIGHT_BLOCK,
  LIB_REGEX_COOKIE_GATE_STYLES_MUTED_DECLARATION,
  LIB_REGEX_COOKIE_GATE_STYLES_NOVA_TOKEN,
  LIB_REGEX_COOKIE_GATE_STYLES_PART,
  LIB_REGEX_COOKIE_GATE_STYLES_PART_RULE,
  LIB_REGEX_COOKIE_GATE_STYLES_PRIMARY_SHADE,
  LIB_REGEX_COOKIE_GATE_STYLES_RAW_COLOR,
  LIB_REGEX_COOKIE_GATE_STYLES_TOGGLE_RULE,
  LIB_REGEX_COOKIE_GATE_STYLES_TOKEN_DEFINITION,
  LIB_REGEX_CSS_BLOCK_COMMENT,
} from '../lib/regex.js';
import { resolvePreset, validateOptions } from '../options.js';
import preset from '../preset.js';
import { presetsIndexNames } from '../presets/index.js';

import type { NovaPresetCookieGate } from '../../nova-config.d.ts';
import type {
  Tests_CookieGate_Blend_Alpha,
  Tests_CookieGate_Blend_Bottom,
  Tests_CookieGate_Blend_Returns,
  Tests_CookieGate_Blend_Top,
  Tests_CookieGate_Contrast_First,
  Tests_CookieGate_Contrast_Luminances,
  Tests_CookieGate_Contrast_Returns,
  Tests_CookieGate_Contrast_Second,
  Tests_CookieGate_CookieGate_AcceptsADemoBannerAsTheOnlyAlternativeToACookieGateServer_DemoCookieGate,
  Tests_CookieGate_CookieGate_AcceptsCookieGateTagKeysForThePresetTrackers_TaggedCookieGate,
  Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_DesignMessage,
  Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_InvalidCases,
  Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_LayoutCookieGate,
  Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_PositionMessage,
  Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_ServerCases,
  Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGate,
  Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_NovaTheme,
  Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_SiteDir,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Block,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Declaration,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_DesignRule,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_DocsNative,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_FloatingCard,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_FrostedGlass,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_HostRule,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Look,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Looks,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_MinimalBar,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Start,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_StylesDirectory,
  Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_StylesSource,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_BackdropName,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Block,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonColor,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonDeclaration,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonSurface,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Failures,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Glass,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverBlock,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverColor,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverDeclaration,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverStart,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverSurface,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Ratio,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Start,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_StylesDirectory,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_StylesSource,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Surface,
  Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Variables,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_DarkToggleMatch,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_DefinedTokens,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusRing,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusRings,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusSource,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_GeneratedSource,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LabelMatch,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightAccent,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightAccents,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightBlockMatch,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_Mode,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_MutedMatch,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_RawColor,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_ShadeMatch,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_Shades,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_State,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_StylesDirectory,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_StylesSource,
  Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_ToggleMatch,
  Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_BlendingPresets,
  Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_PresetSource,
  Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_StylesDirectory,
  Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_BannerStylesPath,
  Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_DisabledModules,
  Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_EnabledModules,
  Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_SiteDir,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_ContractProperties,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_DarkBlock,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_DarkMatch,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_LightBlock,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_LightMatch,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_PresetNames,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesDirectory,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesPath,
  Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesSource,
  Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_StylesDirectory,
  Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_StylesSource,
  Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_Variables,
  Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Cases,
  Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Modules,
  Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_SiteDir,
  Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Source,
  Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoModule,
  Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoModules,
  Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPlugin,
  Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPreset,
  Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoSource,
  Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_SiteDir,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_CardRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_DarkHostRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_Declarations,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_HostRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_LightHostRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MaskRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MediaDeclarations,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MediaRules,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MobileCardRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MobileRootRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_Root,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_RootRule,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_StylesDirectory,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_StylesSource,
  Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_TopLevelRules,
  Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_DemoModules,
  Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_DemoSource,
  Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_RealModules,
  Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_SiteDir,
  Tests_CookieGate_CookieGate_ValidatesTheOriginAndCookieGateSlugWithoutEnablingADefault_Endpoint,
  Tests_CookieGate_FromLinear_Channel,
  Tests_CookieGate_FromLinear_Encoded,
  Tests_CookieGate_FromLinear_Returns,
  Tests_CookieGate_FromOklab_BlueYellow,
  Tests_CookieGate_FromOklab_GreenRed,
  Tests_CookieGate_FromOklab_Lab,
  Tests_CookieGate_FromOklab_Lightness,
  Tests_CookieGate_FromOklab_Long,
  Tests_CookieGate_FromOklab_Medium,
  Tests_CookieGate_FromOklab_Returns,
  Tests_CookieGate_FromOklab_Short,
  Tests_CookieGate_PresetVariables_Before,
  Tests_CookieGate_PresetVariables_Blocks,
  Tests_CookieGate_PresetVariables_DarkMode,
  Tests_CookieGate_PresetVariables_Design,
  Tests_CookieGate_PresetVariables_DesignRule,
  Tests_CookieGate_PresetVariables_Mode,
  Tests_CookieGate_PresetVariables_Open,
  Tests_CookieGate_PresetVariables_PaletteName,
  Tests_CookieGate_PresetVariables_PresetName,
  Tests_CookieGate_PresetVariables_Returns,
  Tests_CookieGate_PresetVariables_Selectors,
  Tests_CookieGate_PresetVariables_Sources,
  Tests_CookieGate_PresetVariables_StylesDirectory,
  Tests_CookieGate_PresetVariables_Variables,
  Tests_CookieGate_ResolveColor_Alpha,
  Tests_CookieGate_ResolveColor_Channels,
  Tests_CookieGate_ResolveColor_Definition,
  Tests_CookieGate_ResolveColor_FirstAlpha,
  Tests_CookieGate_ResolveColor_FirstChannels,
  Tests_CookieGate_ResolveColor_FirstStop,
  Tests_CookieGate_ResolveColor_FirstWeight,
  Tests_CookieGate_ResolveColor_Gap,
  Tests_CookieGate_ResolveColor_Hex,
  Tests_CookieGate_ResolveColor_InOklab,
  Tests_CookieGate_ResolveColor_MixArguments,
  Tests_CookieGate_ResolveColor_Mixed,
  Tests_CookieGate_ResolveColor_Name,
  Tests_CookieGate_ResolveColor_Returns,
  Tests_CookieGate_ResolveColor_SecondAlpha,
  Tests_CookieGate_ResolveColor_SecondChannels,
  Tests_CookieGate_ResolveColor_SecondStop,
  Tests_CookieGate_ResolveColor_SecondWeight,
  Tests_CookieGate_ResolveColor_Stops,
  Tests_CookieGate_ResolveColor_Trimmed,
  Tests_CookieGate_ResolveColor_Value,
  Tests_CookieGate_ResolveColor_Variables,
  Tests_CookieGate_ResolveColor_Weighted,
  Tests_CookieGate_SplitArguments_Current,
  Tests_CookieGate_SplitArguments_Depth,
  Tests_CookieGate_SplitArguments_Parts,
  Tests_CookieGate_SplitArguments_Returns,
  Tests_CookieGate_SplitArguments_Text,
  Tests_CookieGate_ToLinear_Channel,
  Tests_CookieGate_ToLinear_Returns,
  Tests_CookieGate_ToOklab_Blue,
  Tests_CookieGate_ToOklab_Green,
  Tests_CookieGate_ToOklab_Long,
  Tests_CookieGate_ToOklab_Medium,
  Tests_CookieGate_ToOklab_Red,
  Tests_CookieGate_ToOklab_Returns,
  Tests_CookieGate_ToOklab_Rgb,
  Tests_CookieGate_ToOklab_Short,
} from '../types/tests/cookie-gate.test.d.ts';

/**
 * Tests - Cookie Gate - Split Arguments.
 *
 * Splits CSS function arguments on top-level commas, so nested functions stay whole.
 *
 * @param {Tests_CookieGate_SplitArguments_Text} text - Text.
 *
 * @returns {Tests_CookieGate_SplitArguments_Returns}
 *
 * @since 0.65.0
 */
function splitArguments(text: Tests_CookieGate_SplitArguments_Text): Tests_CookieGate_SplitArguments_Returns {
  const parts: Tests_CookieGate_SplitArguments_Parts = [];
  let depth: Tests_CookieGate_SplitArguments_Depth = 0;
  let current: Tests_CookieGate_SplitArguments_Current = '';

  for (const character of text) {
    if (character === '(') {
      depth += 1;
    }

    if (character === ')') {
      depth -= 1;
    }

    if (character === ',' && depth === 0) {
      parts.push(current.trim());

      current = '';

      continue;
    }

    current += character;
  }

  parts.push(current.trim());

  return parts;
}

/**
 * Tests - Cookie Gate - To Linear.
 *
 * Converts one sRGB channel (0 to 1) to linear light.
 *
 * @param {Tests_CookieGate_ToLinear_Channel} channel - Channel.
 *
 * @returns {Tests_CookieGate_ToLinear_Returns}
 *
 * @since 0.65.0
 */
function toLinear(channel: Tests_CookieGate_ToLinear_Channel): Tests_CookieGate_ToLinear_Returns {
  return (channel <= 0.04045) ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

/**
 * Tests - Cookie Gate - From Linear.
 *
 * Converts one linear-light channel back to sRGB, clamped to 0 to 1.
 *
 * @param {Tests_CookieGate_FromLinear_Channel} channel - Channel.
 *
 * @returns {Tests_CookieGate_FromLinear_Returns}
 *
 * @since 0.65.0
 */
function fromLinear(channel: Tests_CookieGate_FromLinear_Channel): Tests_CookieGate_FromLinear_Returns {
  const encoded: Tests_CookieGate_FromLinear_Encoded = (channel <= 0.0031308) ? 12.92 * channel : (1.055 * (channel ** (1 / 2.4))) - 0.055;

  return Math.min(1, Math.max(0, encoded));
}

/**
 * Tests - Cookie Gate - To Oklab.
 *
 * Converts an sRGB color to OKLab, the space `color-mix(in oklab, …)` mixes in.
 *
 * @param {Tests_CookieGate_ToOklab_Rgb} rgb - Rgb.
 *
 * @returns {Tests_CookieGate_ToOklab_Returns}
 *
 * @since 0.65.0
 */
function toOklab(rgb: Tests_CookieGate_ToOklab_Rgb): Tests_CookieGate_ToOklab_Returns {
  const red: Tests_CookieGate_ToOklab_Red = toLinear(rgb[0] ?? 0);
  const green: Tests_CookieGate_ToOklab_Green = toLinear(rgb[1] ?? 0);
  const blue: Tests_CookieGate_ToOklab_Blue = toLinear(rgb[2] ?? 0);
  const long: Tests_CookieGate_ToOklab_Long = Math.cbrt((0.4122214708 * red) + (0.5363325363 * green) + (0.0514459929 * blue));
  const medium: Tests_CookieGate_ToOklab_Medium = Math.cbrt((0.2119034982 * red) + (0.6806995451 * green) + (0.1073969566 * blue));
  const short: Tests_CookieGate_ToOklab_Short = Math.cbrt((0.0883024619 * red) + (0.2817188376 * green) + (0.6299787005 * blue));

  return [
    (0.2104542553 * long) + (0.7936177850 * medium) - (0.0040720468 * short),
    (1.9779984951 * long) - (2.4285922050 * medium) + (0.4505937099 * short),
    (0.0259040371 * long) + (0.7827717662 * medium) - (0.8086757660 * short),
  ];
}

/**
 * Tests - Cookie Gate - From Oklab.
 *
 * Converts an OKLab color back to sRGB.
 *
 * @param {Tests_CookieGate_FromOklab_Lab} lab - Lab.
 *
 * @returns {Tests_CookieGate_FromOklab_Returns}
 *
 * @since 0.65.0
 */
function fromOklab(lab: Tests_CookieGate_FromOklab_Lab): Tests_CookieGate_FromOklab_Returns {
  const lightness: Tests_CookieGate_FromOklab_Lightness = lab[0] ?? 0;
  const greenRed: Tests_CookieGate_FromOklab_GreenRed = lab[1] ?? 0;
  const blueYellow: Tests_CookieGate_FromOklab_BlueYellow = lab[2] ?? 0;
  const long: Tests_CookieGate_FromOklab_Long = (lightness + (0.3963377774 * greenRed) + (0.2158037573 * blueYellow)) ** 3;
  const medium: Tests_CookieGate_FromOklab_Medium = (lightness - (0.1055613458 * greenRed) - (0.0638541728 * blueYellow)) ** 3;
  const short: Tests_CookieGate_FromOklab_Short = (lightness - (0.0894841775 * greenRed) - (1.2914855480 * blueYellow)) ** 3;

  return [
    fromLinear((4.0767416621 * long) - (3.3077115913 * medium) + (0.2309699292 * short)),
    fromLinear((-1.2684380046 * long) + (2.6097574011 * medium) - (0.3413193965 * short)),
    fromLinear((-0.0041960863 * long) - (0.7034186147 * medium) + (1.7076147010 * short)),
  ];
}

/**
 * Tests - Cookie Gate - Resolve Color.
 *
 * Resolves a CSS color value to sRGB plus alpha (each 0 to 1), following `var()` tokens and
 * `color-mix()` in srgb or oklab the way the browser does for the preset stylesheets.
 *
 * @param {Tests_CookieGate_ResolveColor_Value}     value     - Value.
 * @param {Tests_CookieGate_ResolveColor_Variables} variables - Variables.
 *
 * @returns {Tests_CookieGate_ResolveColor_Returns}
 *
 * @since 0.65.0
 */
function resolveColor(value: Tests_CookieGate_ResolveColor_Value, variables: Tests_CookieGate_ResolveColor_Variables): Tests_CookieGate_ResolveColor_Returns {
  const trimmed: Tests_CookieGate_ResolveColor_Trimmed = value.trim();

  if (trimmed.startsWith('var(') === true) {
    const name: Tests_CookieGate_ResolveColor_Name = splitArguments(trimmed.slice(4, -1))[0] ?? '';
    const definition: Tests_CookieGate_ResolveColor_Definition = variables[name];

    if (definition === undefined) {
      throw new Error(`Undefined token ${name}`);
    }

    return resolveColor(definition, variables);
  }

  if (trimmed === 'transparent') {
    return [
      0,
      0,
      0,
      0,
    ];
  }

  if (trimmed.startsWith('#') === true) {
    const hex: Tests_CookieGate_ResolveColor_Hex = (trimmed.length === 4) ? [...trimmed.slice(1)].map((digit) => `${digit}${digit}`).join('') : trimmed.slice(1);

    return [
      0,
      2,
      4,
      6,
    ].map((offset) => ((hex.length > offset) ? parseInt(hex.slice(offset, offset + 2), 16) / 255 : 1));
  }

  if (trimmed.startsWith('rgb') === true) {
    const channels: Tests_CookieGate_ResolveColor_Channels = trimmed.slice(trimmed.indexOf('(') + 1, -1).replaceAll('/', ' ').replaceAll(',', ' ').split(' ').filter((entry) => entry !== '').map(Number);

    return [
      (channels[0] ?? 0) / 255,
      (channels[1] ?? 0) / 255,
      (channels[2] ?? 0) / 255,
      channels[3] ?? 1,
    ];
  }

  if (trimmed.startsWith('color-mix(') === true) {
    const mixArguments: Tests_CookieGate_ResolveColor_MixArguments = splitArguments(trimmed.slice('color-mix('.length, -1));
    const inOklab: Tests_CookieGate_ResolveColor_InOklab = (mixArguments[0] ?? '').includes('oklab');
    const stops: Tests_CookieGate_ResolveColor_Stops = [
      mixArguments[1] ?? '',
      mixArguments[2] ?? '',
    ].map((stop) => {
      const gap: Tests_CookieGate_ResolveColor_Gap = stop.lastIndexOf(' ');
      const weighted: Tests_CookieGate_ResolveColor_Weighted = stop.endsWith('%') === true && gap !== -1;

      return {
        color: resolveColor((weighted === true) ? stop.slice(0, gap) : stop, variables),
        weight: (weighted === true) ? Number(stop.slice(gap + 1, -1)) / 100 : undefined,
      };
    });
    const firstStop: Tests_CookieGate_ResolveColor_FirstStop = stops[0] ?? {
      color: [],
      weight: undefined,
    };
    const secondStop: Tests_CookieGate_ResolveColor_SecondStop = stops[1] ?? {
      color: [],
      weight: undefined,
    };
    const firstWeight: Tests_CookieGate_ResolveColor_FirstWeight = firstStop['weight'] ?? ((secondStop['weight'] !== undefined) ? 1 - secondStop['weight'] : 0.5);
    const secondWeight: Tests_CookieGate_ResolveColor_SecondWeight = secondStop['weight'] ?? 1 - firstWeight;
    const firstAlpha: Tests_CookieGate_ResolveColor_FirstAlpha = (firstStop['color'][3] ?? 1) * firstWeight;
    const secondAlpha: Tests_CookieGate_ResolveColor_SecondAlpha = (secondStop['color'][3] ?? 1) * secondWeight;
    const alpha: Tests_CookieGate_ResolveColor_Alpha = firstAlpha + secondAlpha;

    if (alpha === 0) {
      return [
        0,
        0,
        0,
        0,
      ];
    }

    const firstChannels: Tests_CookieGate_ResolveColor_FirstChannels = (inOklab === true) ? toOklab(firstStop['color']) : firstStop['color'].slice(0, 3);
    const secondChannels: Tests_CookieGate_ResolveColor_SecondChannels = (inOklab === true) ? toOklab(secondStop['color']) : secondStop['color'].slice(0, 3);

    // Premultiplied mixing, as CSS Color 5 defines it.
    const mixed: Tests_CookieGate_ResolveColor_Mixed = [
      0,
      1,
      2,
    ].map((index) => (((firstChannels[index] ?? 0) * firstAlpha) + ((secondChannels[index] ?? 0) * secondAlpha)) / alpha);

    return [
      ...((inOklab === true) ? fromOklab(mixed) : mixed),
      alpha,
    ];
  }

  throw new Error(`Unsupported color ${trimmed}`);
}

/**
 * Tests - Cookie Gate - Blend.
 *
 * Paints a color with alpha over an opaque color and returns the opaque result.
 *
 * @param {Tests_CookieGate_Blend_Top}    top    - Top.
 * @param {Tests_CookieGate_Blend_Bottom} bottom - Bottom.
 *
 * @returns {Tests_CookieGate_Blend_Returns}
 *
 * @since 0.65.0
 */
function blend(top: Tests_CookieGate_Blend_Top, bottom: Tests_CookieGate_Blend_Bottom): Tests_CookieGate_Blend_Returns {
  const alpha: Tests_CookieGate_Blend_Alpha = top[3] ?? 1;

  return [
    ...[
      0,
      1,
      2,
    ].map((index) => ((top[index] ?? 0) * alpha) + ((bottom[index] ?? 0) * (1 - alpha))),
    1,
  ];
}

/**
 * Tests - Cookie Gate - Contrast.
 *
 * WCAG contrast ratio between two opaque sRGB colors.
 *
 * @param {Tests_CookieGate_Contrast_First}  first  - First.
 * @param {Tests_CookieGate_Contrast_Second} second - Second.
 *
 * @returns {Tests_CookieGate_Contrast_Returns}
 *
 * @since 0.65.0
 */
function contrast(first: Tests_CookieGate_Contrast_First, second: Tests_CookieGate_Contrast_Second): Tests_CookieGate_Contrast_Returns {
  const luminances: Tests_CookieGate_Contrast_Luminances = [
    first,
    second,
  ].map((color) => (0.2126 * toLinear(color[0] ?? 0)) + (0.7152 * toLinear(color[1] ?? 0)) + (0.0722 * toLinear(color[2] ?? 0)));

  return (Math.max(...luminances) + 0.05) / (Math.min(...luminances) + 0.05);
}

/**
 * Tests - Cookie Gate - Preset Variables.
 *
 * Collects every custom property a preset's banner sees in light or dark mode, in cascade
 * order: generated tokens, preset stylesheet, banner host, then the design rule. Rules
 * inside at-rules (`@media`, `@supports`) are skipped.
 *
 * @param {Tests_CookieGate_PresetVariables_PresetName} presetName - Preset name.
 * @param {Tests_CookieGate_PresetVariables_Mode}       mode       - Mode.
 * @param {Tests_CookieGate_PresetVariables_Design}     design     - Design.
 *
 * @returns {Tests_CookieGate_PresetVariables_Returns}
 *
 * @since 0.65.0
 */
function presetVariables(presetName: Tests_CookieGate_PresetVariables_PresetName, mode: Tests_CookieGate_PresetVariables_Mode, design: Tests_CookieGate_PresetVariables_Design): Tests_CookieGate_PresetVariables_Returns {
  const stylesDirectory: Tests_CookieGate_PresetVariables_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');
  const paletteName: Tests_CookieGate_PresetVariables_PaletteName = (presetName === 'sample') ? 'foundry' : presetName;

  // The sample scaffold has no palette of its own, so it reads foundry's like the other checks.
  const sources: Tests_CookieGate_PresetVariables_Sources = [
    LibCssGenerator.generate({
      preset: resolvePreset(validateOptions({
        options: { preset: paletteName },
        validate: vi.fn(),
      })),
    }),
    ...(presetName === 'sample') ? [readFileSync(join(stylesDirectory, 'foundry', 'preset.css'), 'utf-8')] : [],
    readFileSync(join(stylesDirectory, presetName, 'preset.css'), 'utf-8'),
    readFileSync(join(stylesDirectory, presetName, 'cookie-gate.css'), 'utf-8'),
  ];
  const darkMode: Tests_CookieGate_PresetVariables_DarkMode = mode === 'dark';
  const designRule: Tests_CookieGate_PresetVariables_DesignRule = `[id="cookiegate-root"][${cookieGateDemoContractHostAttributes['design']}="${design}"]`;
  const selectors: Tests_CookieGate_PresetVariables_Selectors = [
    ':root',
    ...(darkMode === true) ? [
      ':root[data-theme="dark"]',
      '[data-theme="dark"]',
    ] : [],
    '[id="cookiegate-root"]',
    ...(darkMode === true) ? ['[data-theme="dark"] [id="cookiegate-root"]'] : [],
    designRule,
    ...(darkMode === true) ? [`[data-theme="dark"] ${designRule}`] : [],
  ];
  const blocks: Tests_CookieGate_PresetVariables_Blocks = [];
  const variables: Tests_CookieGate_PresetVariables_Variables = {};

  for (const source of sources) {
    for (const chunk of source.replace(new RegExp(LIB_REGEX_CSS_BLOCK_COMMENT.source, 'g'), '').split('}')) {
      const open: Tests_CookieGate_PresetVariables_Open = chunk.lastIndexOf('{');
      const before: Tests_CookieGate_PresetVariables_Before = (open === -1) ? '' : chunk.slice(0, open);

      if (open !== -1 && before.includes('@') === false) {
        blocks.push({
          selector: before.slice(Math.max(before.lastIndexOf('{'), before.lastIndexOf(';')) + 1).trim(),
          body: chunk.slice(open + 1),
        });
      }
    }
  }

  for (const selector of selectors) {
    for (const block of blocks.filter((entry) => entry['selector'] === selector)) {
      for (const declaration of block['body'].split(';').map((entry) => entry.trim()).filter((entry) => entry.startsWith('--') === true)) {
        Reflect.set(variables, declaration.slice(0, declaration.indexOf(':')).trim(), declaration.slice(declaration.indexOf(':') + 1).trim());
      }
    }
  }

  return variables;
}

/**
 * Tests - Cookie Gate - Cookie Gate.
 *
 * @since 0.63.0
 */
describe('CookieGate', () => {
  it('forwards opt-in settings to the theme and emits one deferred banner', () => {
    const siteDir: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cookie-gate-'));

    try {
      const cookieGate: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGate = {
        endpoint: 'https://consent.example.org/',
        bannerId: 'docs_2-a',
      } satisfies NovaPresetCookieGate;
      const novaTheme: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_NovaTheme = preset({ siteDir }, {
        preset: 'foundry',
        cookieGate,
      })['themes'][0];

      if (typeof novaTheme === 'string' || novaTheme === undefined) {
        throw new Error('Expected Nova theme options');
      }

      deepStrictEqual(novaTheme[1]['cookieGate'], cookieGate);
      deepStrictEqual(theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: { namespace: 'test' },
        siteConfig: { themeConfig: {} },
      }, validateOptions({
        options: novaTheme[1],
        validate: vi.fn(),
      })).injectHtmlTags()['headTags'].filter((tag) => tag['tagName'] === 'script'), [{
        tagName: 'script',
        attributes: {
          'src': 'https://consent.example.org/v1/banner.js',
          'data-banner-id': 'docs_2-a',
          'referrerpolicy': 'no-referrer',
          'defer': true,
        },
      }]);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('loads the preset banner styles only when CookieGate is on', () => {
    const siteDir: Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cookie-gate-styles-'));

    try {
      for (const presetName of presetsIndexNames) {
        const bannerStylesPath: Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_BannerStylesPath = `/styles/presets/${presetName}/cookie-gate.css`;
        const enabledModules: Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_EnabledModules = theme({
          siteDir,
          i18n: {
            currentLocale: 'en',
            localeConfigs: { en: { direction: 'ltr' } },
          },
          siteStorage: { namespace: 'test' },
          siteConfig: { themeConfig: {} },
        }, validateOptions({
          options: {
            preset: presetName,
            cookieGate: {
              endpoint: 'https://consent.example.org',
              bannerId: 'docs',
            },
          },
          validate: vi.fn(),
        })).getClientModules();
        const disabledModules: Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_DisabledModules = theme({
          siteDir,
          i18n: {
            currentLocale: 'en',
            localeConfigs: { en: { direction: 'ltr' } },
          },
          siteStorage: { namespace: 'test' },
          siteConfig: { themeConfig: {} },
        }, validateOptions({
          options: { preset: presetName },
          validate: vi.fn(),
        })).getClientModules();

        deepStrictEqual(enabledModules.filter((modulePath) => modulePath.endsWith('cookie-gate.css')).map((modulePath) => modulePath.replaceAll('\\', '/').endsWith(bannerStylesPath)), [true]);
        strictEqual(enabledModules.filter((modulePath) => modulePath.endsWith('cookie-gate.css')).every((modulePath) => existsSync(modulePath)), true);
        strictEqual(disabledModules.some((modulePath) => modulePath.endsWith('cookie-gate.css')), false);
        strictEqual([
          ...enabledModules,
          ...disabledModules,
        ].some((modulePath) => modulePath.endsWith('nova-cookie-gate-demo.js')), false);
      }
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('styles the demo banner with the same preset stylesheet as the real banner', () => {
    const siteDir: Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cookie-gate-demo-styles-'));

    try {
      for (const presetName of presetsIndexNames) {
        const realModules: Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_RealModules = theme({
          siteDir,
          i18n: {
            currentLocale: 'en',
            localeConfigs: { en: { direction: 'ltr' } },
          },
          siteStorage: { namespace: 'test' },
          siteConfig: { themeConfig: {} },
        }, validateOptions({
          options: {
            preset: presetName,
            cookieGate: {
              endpoint: 'https://consent.example.org',
              bannerId: 'docs',
            },
          },
          validate: vi.fn(),
        })).getClientModules();
        const demoModules: Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_DemoModules = theme({
          siteDir,
          i18n: {
            currentLocale: 'en',
            localeConfigs: { en: { direction: 'ltr' } },
          },
          siteStorage: { namespace: 'test' },
          siteConfig: {
            title: 'Example Docs',
            themeConfig: {},
          },
        }, validateOptions({
          options: {
            preset: presetName,
            cookieGate: { demo: true },
          },
          validate: vi.fn(),
        })).getClientModules();
        const demoSource: Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_DemoSource = readFileSync(String(demoModules.find((modulePath) => modulePath.endsWith('nova-cookie-gate-demo.js'))), 'utf-8');

        // Same preset stylesheet file, at the same place in the load order.
        deepStrictEqual(demoModules.filter((modulePath) => modulePath.endsWith('.css')), realModules.filter((modulePath) => modulePath.endsWith('.css')));
        strictEqual(demoModules.filter((modulePath) => modulePath.replaceAll('\\', '/').endsWith(`/styles/presets/${presetName}/cookie-gate.css`)).length, 1);

        // The only extra module is the demo runtime, and it brings no styles of its own.
        deepStrictEqual(demoModules.filter((modulePath) => realModules.includes(modulePath) === false).map((modulePath) => basename(modulePath)), ['nova-cookie-gate-demo.js']);
        strictEqual(demoSource.includes('.css'), false);
        strictEqual(demoSource.includes('cookie-gate-demo-contract'), false);
      }
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps banner styles on real tokens, real parts and readable states', () => {
    const stylesDirectory: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');
    const rawColor: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_RawColor = new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_RAW_COLOR.source, 'i');

    // The raw color check catches every color syntax, not only hex and rgb().
    for (const literal of [
      'oklch(70% 0.1 250)',
      'lab(50% 40 59)',
      'lch(50% 40 59)',
      'hwb(12 50% 0%)',
      'color(display-p3 1 0 0)',
      'border: 1px solid red;',
      'color: RebeccaPurple;',
      '#fff',
    ]) {
      strictEqual(rawColor.test(literal), true, literal);
    }

    for (const tokenValue of [
      'var(--nova-color-text)',
      'color-mix(in srgb, var(--nova-color-text) 80%, var(--nova-envoy-surface))',
      'transparent',
      'var(--nova-signal-radius-sharp)',
    ]) {
      strictEqual(rawColor.test(tokenValue), false, tokenValue);
    }

    // Each preset's :focus-visible ring (light, dark), then the banner's ring (light, dark). Envoy uses the shared
    // accessibility.css ring. Where the preset's light ring is under 3:1 on the banner, the banner takes the next darker shade.
    const focusRings: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusRings = {
      envoy: [
        'primary-500',
        'primary-500',
        'primary-500',
        'primary-500',
      ],
      foundry: [
        'primary-400',
        'primary-500',
        'primary-600',
        'primary-500',
      ],
      lantern: [
        'primary-600',
        'primary-400',
        'primary-700',
        'primary-400',
      ],
      marshal: [
        'accent-600',
        'accent-500',
        'accent-600',
        'accent-500',
      ],
      sentinel: [
        'primary-500',
        'primary-500',
        'primary-600',
        'primary-500',
      ],
      signal: [
        'primary-600',
        'primary-400',
        'primary-600',
        'primary-400',
      ],
      sample: [
        'primary-600',
        'primary-400',
        'primary-600',
        'primary-400',
      ],
    };

    // Each preset's light-mode `--cg-accent` shade. Links use it, so it must reach 4.5:1 on the banner; foundry, lantern,
    // sentinel, and the sample scaffold sit one shade darker than their link color for that reason.
    const lightAccents: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightAccents = {
      envoy: 'primary-600',
      foundry: 'primary-700',
      lantern: 'primary-800',
      marshal: 'primary-700',
      sentinel: 'primary-700',
      signal: 'primary-600',
      sample: 'primary-700',
    };

    for (const presetName of [
      ...presetsIndexNames,
      'sample',
    ]) {
      const stylesSource: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_StylesSource = readFileSync(join(stylesDirectory, presetName, 'cookie-gate.css'), 'utf-8').replace(new RegExp(LIB_REGEX_CSS_BLOCK_COMMENT.source, 'g'), '');
      const generatedSource: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_GeneratedSource = LibCssGenerator.generate({
        preset: resolvePreset(validateOptions({
          options: { preset: (presetName === 'sample') ? 'foundry' : presetName },
          validate: vi.fn(),
        })),
      });
      const definedTokens: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_DefinedTokens = new Set([
        ...generatedSource.matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_TOKEN_DEFINITION.source, 'g')),
        ...readFileSync(join(stylesDirectory, presetName, 'preset.css'), 'utf-8').matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_TOKEN_DEFINITION.source, 'g')),
      ].map((definition) => String(definition[1])));
      const mutedMatch: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_MutedMatch = stylesSource.match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_MUTED_DECLARATION.source, 'm'));
      const toggleMatch: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_ToggleMatch = stylesSource.match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_TOGGLE_RULE.source, 'm'));
      const darkToggleMatch: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_DarkToggleMatch = stylesSource.match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_DARK_TOGGLE_RULE.source, 'm'));
      const lightBlockMatch: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightBlockMatch = stylesSource.match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_LIGHT_BLOCK.source, 'm'));
      const lightAccent: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightAccent = lightAccents[presetName] ?? 'missing';
      const shades: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_Shades = {};
      const focusRing: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusRing = focusRings[presetName] ?? [
        'missing',
        'missing',
        'missing',
        'missing',
      ];
      const focusSource: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusSource = [
        readFileSync(join(stylesDirectory, presetName, 'preset.css'), 'utf-8'),
        readFileSync(join(stylesDirectory, '..', 'accessibility.css'), 'utf-8'),
      ].join('\n');

      // Every token the banner reads exists for this preset, so a typo cannot fall back silently.
      for (const reference of stylesSource.matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_NOVA_TOKEN.source, 'g'))) {
        strictEqual(definedTokens.has(String(reference[1])), true, `${presetName} reads undefined ${String(reference[1])}`);
      }

      // Every styled part is one the CookieGate banner renders.
      for (const partReference of stylesSource.matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_PART.source, 'g'))) {
        strictEqual(cookieGateDemoContractParts.includes(String(partReference[1])), true, `${presetName} styles unknown part ${String(partReference[1])}`);
      }

      // Hover and focus styles never reach the Accept button CookieGate disables under Global Privacy Control.
      for (const state of stylesSource.matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_BUTTON_STATE.source, 'g'))) {
        strictEqual(String(state[1]).includes(':enabled'), true, `${presetName} must scope ${state[0]} to :enabled`);
      }

      // Muted text and the off switch use text-strength tokens, not the faint muted or border tokens.
      strictEqual(mutedMatch !== null && String(mutedMatch[1]).includes('muted') === false, true, `${presetName} --cg-muted is too faint`);
      strictEqual(toggleMatch !== null && String(toggleMatch[1]).includes('var(--cg-border)') === false, true, `${presetName} off switch blends into its border`);

      // The off track is light so it never reads as on, and its edge uses muted text so it stays visible (3:1).
      strictEqual(toggleMatch !== null && String(toggleMatch[1]).includes('background: color-mix(in srgb, var(--cg-fg) 30%, var(--cg-bg));'), true, `${presetName} off track is not light`);
      strictEqual(toggleMatch !== null && String(toggleMatch[1]).includes('border-color: var(--cg-muted);'), true, `${presetName} off track has no visible edge`);

      // Dark mode lifts the off track to 45% so both the track against the card and the knob against the track stay readable (>= 3:1), and sits before :checked so on still wins.
      strictEqual(darkToggleMatch !== null && String(darkToggleMatch[1]).includes('background: color-mix(in srgb, var(--cg-fg) 45%, var(--cg-bg));'), true, `${presetName} dark off track is not 45%`);
      strictEqual(darkToggleMatch !== null && (darkToggleMatch['index'] ?? 0) < stylesSource.indexOf('[id="cookiegate-root"]::part(toggle):checked'), true, `${presetName} dark off track overrides :checked`);

      // The focus ring follows the preset's own :focus-visible ring in each mode, one shade darker only where needed for 3:1.
      strictEqual(focusSource.includes(`outline: 2px solid var(--nova-color-${focusRing[0]});`), true, `${presetName} has no ${focusRing[0]} focus ring`);
      strictEqual(focusRing[1] === focusRing[0] || focusSource.includes(`outline-color: var(--nova-color-${focusRing[1]});`), true, `${presetName} has no dark ${focusRing[1]} focus ring`);
      strictEqual(stylesSource.includes(`  --cg-focus: var(--nova-color-${focusRing[2]});`), true, `${presetName} light banner focus ring is not ${focusRing[2]}`);
      strictEqual(focusRing[3] === focusRing[2] || stylesSource.includes(`  --cg-focus: var(--nova-color-${focusRing[3]});`), true, `${presetName} dark banner focus ring is not ${focusRing[3]}`);

      // The light accent stays on its readable shade, so links keep 4.5:1.
      strictEqual(lightBlockMatch !== null && String(lightBlockMatch[1]).includes(`  --cg-accent: var(--nova-color-${lightAccent});`), true, `${presetName} light banner accent is not ${lightAccent}`);

      for (const rule of stylesSource.matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_BUTTON_RULE.source, 'gm'))) {
        const mode: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_Mode = (rule[1] === undefined) ? 'light' : 'dark';
        const state: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_State = (String(rule[2]) === '') ? 'rest' : 'hover';
        const labelMatch: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LabelMatch = String(rule[3]).match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_LABEL_COLOR.source, 'm'));
        const shadeMatch: Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_ShadeMatch = String(rule[3]).match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_PRIMARY_SHADE.source, 'm'));

        // Button labels at rest never use a muted token.
        if (state === 'rest' && labelMatch !== null) {
          strictEqual(String(labelMatch[1]).includes('muted'), false, `${presetName} ${mode} button label is too faint`);
        }

        if (shadeMatch !== null) {
          Reflect.set(shades, `${mode}-${state}`, Number(shadeMatch[1]));
        }
      }

      // Hover moves away from the background: darker in light mode, lighter in dark mode.
      if (shades['light-rest'] !== undefined && shades['light-hover'] !== undefined) {
        strictEqual(shades['light-hover'] > shades['light-rest'], true, `${presetName} light hover must be darker`);
      }

      if (shades['dark-rest'] !== undefined && shades['dark-hover'] !== undefined) {
        strictEqual(shades['dark-hover'] < shades['dark-rest'], true, `${presetName} dark hover must be lighter`);
      }

      strictEqual(rawColor.test(stylesSource), false, `${presetName} must not invent raw colors`);
    }

    return;
  });

  it('maps every preset to the full banner style contract', () => {
    const stylesDirectory: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');
    const presetNames: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_PresetNames = [
      ...presetsIndexNames,
      'sample',
    ];
    const contractProperties: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_ContractProperties = [
      '--cg-bg',
      '--cg-surface',
      '--cg-fg',
      '--cg-muted',
      '--cg-accent',
      '--cg-accent-fg',
      '--cg-border',
      '--cg-radius',
      '--cg-shadow',
      '--cg-font',
      '--cg-mask-bg',
      '--cg-glass-bg',
      '--cg-btn-bg',
      '--cg-btn-hover',
      '--cg-btn-border',
      '--cg-focus',
    ];

    for (const presetName of presetNames) {
      const stylesPath: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesPath = join(stylesDirectory, presetName, 'cookie-gate.css');
      const stylesSource: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesSource = readFileSync(stylesPath, 'utf-8');
      const lightMatch: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_LightMatch = stylesSource.match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_LIGHT_BLOCK.source, 'm'));
      const darkMatch: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_DarkMatch = stylesSource.match(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_DARK_BLOCK.source, 'm'));
      const lightBlock: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_LightBlock = (lightMatch !== null) ? (lightMatch[1] ?? '') : '';
      const darkBlock: Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_DarkBlock = (darkMatch !== null) ? (darkMatch[1] ?? '') : '';

      for (const contractProperty of contractProperties) {
        match(lightBlock, new RegExp(`^\\s*${contractProperty}: `, 'm'), `${presetName} must map ${contractProperty}`);
      }

      // Dark mode re-points the accent so links and toggles follow the preset's dark link color.
      match(darkBlock, new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_ACCENT_DECLARATION.source, 'm'), `${presetName} must set a dark --cg-accent`);

      // Colors come from preset tokens only, never new raw values.
      strictEqual(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_RAW_COLOR.source, 'i').test(stylesSource), false, `${presetName} must not invent raw colors`);

      // Accept and reject share one button style so neither choice is pushed harder than the other.
      strictEqual(LIB_REGEX_COOKIE_GATE_STYLES_CHOICE_PART.test(stylesSource), false, `${presetName} must style accept and reject equally`);

      // No banner part is ever hidden, so styling can't remove a choice or the notice.
      for (const partRule of stylesSource.matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_PART_RULE.source, 'g'))) {
        strictEqual(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_HIDDEN_DECLARATION.source, 'im').test(String(partRule[1])), false, `${presetName} hides a banner part: ${partRule[0]}`);
      }
    }

    // The hidden check catches every way to hide a part, and nothing visible.
    for (const declarations of [
      'display: none;',
      ' display:none',
      'visibility: hidden;',
      'opacity: 0;',
      'opacity:0 !important;',
      'opacity: 0.0',
    ]) {
      strictEqual(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_HIDDEN_DECLARATION.source, 'im').test(declarations), true, declarations);
    }

    for (const declarations of [
      'display: flex;',
      'opacity: 0.6;',
      'opacity: 1;',
      'visibility: visible;',
    ]) {
      strictEqual(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_HIDDEN_DECLARATION.source, 'im').test(declarations), false, declarations);
    }

    return;
  });

  it('gives every preset its own look for each CookieGate design', () => {
    const stylesDirectory: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');
    const hostRule: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_HostRule = '[id="cookiegate-root"]';

    for (const presetName of [
      ...presetsIndexNames,
      'sample',
    ]) {
      const stylesSource: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_StylesSource = readFileSync(join(stylesDirectory, presetName, 'cookie-gate.css'), 'utf-8').replace(new RegExp(LIB_REGEX_CSS_BLOCK_COMMENT.source, 'g'), '');
      const looks: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Looks = {};

      // General rules use the `[id="cookiegate-root"]` attribute selector, never `#cookiegate-root`: an id selector would
      // outrank `[id="cookiegate-root"][data-cg-design="…"]`, and the per-design rules would stop winning.
      strictEqual(stylesSource.includes('#cookiegate-root'), false, `${presetName} uses #cookiegate-root, which outranks the per-design rules`);

      // `docs-native` is the preset's baseline look, so it never gets a rule of its own.
      strictEqual(stylesSource.includes(`[${cookieGateDemoContractHostAttributes['design']}="docs-native"]`), false, `${presetName} restyles the docs-native baseline`);

      for (const design of cookieGateDemoContractDesigns) {
        const designRule: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_DesignRule = (design === 'docs-native') ? hostRule : `${hostRule}[${cookieGateDemoContractHostAttributes['design']}="${design}"]`;
        const look: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Look = {};

        strictEqual(stylesSource.includes(`\n${designRule} {`), true, `${presetName} has no ${design} rule`);

        // Each value comes from the design's own rule first, then from the preset baseline the design keeps.
        for (const lookup of [
          {
            key: 'radius',
            property: '--cg-radius',
            selectors: [
              `${designRule} {`,
              `${hostRule} {`,
            ],
          },
          {
            key: 'shadow',
            property: '--cg-shadow',
            selectors: [
              `${designRule} {`,
              `${hostRule} {`,
            ],
          },
          {
            key: 'darkShadow',
            property: '--cg-shadow',
            selectors: [
              `[data-theme="dark"] ${designRule} {`,
              `${designRule} {`,
              `[data-theme="dark"] ${hostRule} {`,
              `${hostRule} {`,
            ],
          },
          {
            key: 'glass',
            property: '--cg-glass-bg',
            selectors: [
              `${designRule} {`,
              `${hostRule} {`,
            ],
          },
          {
            key: 'buttonRadius',
            property: 'border-radius',
            selectors: [
              `${designRule}::part(button) {`,
              `${hostRule}::part(button) {`,
            ],
          },
        ]) {
          for (const selector of lookup['selectors']) {
            const start: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Start = stylesSource.indexOf(`\n${selector}`);
            const block: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Block = (start === -1) ? '' : stylesSource.slice(start + selector.length + 1, stylesSource.indexOf('}', start));
            const declaration: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Declaration = block.split(';').map((entry) => entry.trim()).find((entry) => entry.startsWith(`${lookup['property']}:`));

            if (look[lookup['key']] === undefined && declaration !== undefined) {
              Reflect.set(look, lookup['key'], declaration.slice(lookup['property'].length + 1).trim());
            }
          }
        }

        Reflect.set(looks, design, look);
      }

      const docsNative: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_DocsNative = looks['docs-native'] ?? {};
      const minimalBar: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_MinimalBar = looks['minimal-bar'] ?? {};
      const floatingCard: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_FloatingCard = looks['floating-card'] ?? {};
      const frostedGlass: Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_FrostedGlass = looks['frosted-glass'] ?? {};

      // No two designs share the same corners, shadow, and button shape, in light or dark mode.
      strictEqual(new Set(Object.values(looks).map((entry) => `${entry['radius']} | ${entry['shadow']} | ${entry['buttonRadius']}`)).size, 4, `${presetName} designs look alike in light mode`);
      strictEqual(new Set(Object.values(looks).map((entry) => `${entry['radius']} | ${entry['darkShadow']} | ${entry['buttonRadius']}`)).size, 4, `${presetName} designs look alike in dark mode`);

      // CookieGate's own `.cg-design-minimal-bar .cg-card` already makes the bar square and sets its shadow, so these
      // variables only flatten the preferences pop-up (the modal) to match.
      strictEqual(minimalBar['radius'], '0', `${presetName} minimal-bar keeps rounded corners on its preferences pop-up`);
      strictEqual(minimalBar['shadow'], 'none', `${presetName} minimal-bar keeps a shadow on its preferences pop-up`);

      // Floating card is rounder and lifted higher than the baseline.
      strictEqual(floatingCard['radius'] !== docsNative['radius'], true, `${presetName} floating-card keeps the baseline corners`);
      strictEqual(floatingCard['shadow'] !== docsNative['shadow'], true, `${presetName} floating-card keeps the baseline shadow`);
      strictEqual(floatingCard['darkShadow'] !== docsNative['darkShadow'], true, `${presetName} floating-card keeps the baseline dark shadow`);

      // A dark shadow disappears on a near-black page, so dark mode lifts the card with a light ring and glow instead.
      strictEqual((floatingCard['darkShadow'] ?? '').startsWith('0 0 0 1px color-mix(in srgb, var(--nova-color-primary-'), true, `${presetName} dark floating-card has no light ring`);
      strictEqual((floatingCard['darkShadow'] ?? '').includes('primary-950'), false, `${presetName} dark floating-card still uses an invisible dark shadow`);

      // Frosted glass lets the page show through its blur and uses pill buttons.
      strictEqual(frostedGlass['glass'] !== docsNative['glass'], true, `${presetName} frosted-glass keeps the baseline glass`);
      strictEqual(frostedGlass['buttonRadius'], '9999px', `${presetName} frosted-glass buttons are not pills`);

      // Without backdrop blur, see-through glass would put sharp page text behind the banner text, so it turns solid.
      strictEqual(stylesSource.includes([
        '@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {',
        `  ${hostRule}[${cookieGateDemoContractHostAttributes['design']}="frosted-glass"] {`,
        '    --cg-glass-bg: var(--cg-bg);',
      ].join('\n')), true, `${presetName} frosted-glass has no solid fallback without blur`);
    }

    return;
  });

  it('styles the centered modal position across every preset without double-dimming', () => {
    const stylesDirectory: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');
    const hostRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_HostRule = `[id="cookiegate-root"][${cookieGateDemoContractHostAttributes['position']}="center"]`;

    for (const presetName of [
      ...presetsIndexNames,
      'sample',
    ]) {
      const stylesSource: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_StylesSource = readFileSync(join(stylesDirectory, presetName, 'cookie-gate.css'), 'utf-8');
      const root: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_Root = postcss.parse(stylesSource);
      const topLevelRules: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_TopLevelRules = new Map();
      const mediaRules: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MediaRules = new Map();

      root.each((node) => {
        if (node['type'] === 'rule') {
          const declarations: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_Declarations = new Map();

          node.walkDecls((declaration) => {
            declarations.set(declaration['prop'], declaration['value']);

            return;
          });

          topLevelRules.set(node['selector'], declarations);
        }

        if (
          node['type'] === 'atrule'
          && node['name'] === 'media'
          && node['params'] === '(max-width: 640px)'
        ) {
          node.walkRules((rule) => {
            const mediaDeclarations: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MediaDeclarations = new Map();

            rule.walkDecls((declaration) => {
              mediaDeclarations.set(declaration['prop'], declaration['value']);

              return;
            });

            mediaRules.set(rule['selector'], mediaDeclarations);

            return;
          });
        }

        return;
      });

      const lightHostRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_LightHostRule = topLevelRules.get(hostRule);
      const darkHostRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_DarkHostRule = topLevelRules.get(`[data-theme="dark"] ${hostRule}`);
      const rootRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_RootRule = topLevelRules.get(`${hostRule}::part(root)`);
      const maskRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MaskRule = topLevelRules.get(`${hostRule}::part(mask)`);
      const cardRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_CardRule = topLevelRules.get(`${hostRule}::part(card)`);
      const mobileRootRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MobileRootRule = mediaRules.get(`${hostRule}::part(root)`);
      const mobileCardRule: Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MobileCardRule = mediaRules.get(`${hostRule}::part(card)`);

      if (lightHostRule === undefined) {
        throw new Error(`${presetName} has no centered host rule`);
      }

      strictEqual(lightHostRule.get('--cg-center-max-width'), '36rem', `${presetName} centered max-width is not 36rem`);
      strictEqual((lightHostRule.get('--cg-mask-bg') ?? '').startsWith('color-mix(in srgb,'), true, `${presetName} centered light mask-bg is missing`);
      strictEqual((lightHostRule.get('--cg-shadow') ?? '').length > 0, true, `${presetName} centered light shadow is missing`);

      if (darkHostRule === undefined) {
        throw new Error(`${presetName} has no dark centered host rule`);
      }

      strictEqual((darkHostRule.get('--cg-mask-bg') ?? '').startsWith('color-mix(in srgb,'), true, `${presetName} centered dark mask-bg is missing`);
      strictEqual((darkHostRule.get('--cg-shadow') ?? '').startsWith('0 0 0 1px color-mix(in srgb, var(--nova-color-primary-'), true, `${presetName} centered dark shadow has no light ring`);

      // Never set `background` on `::part(root)` so CookieGate's mandatory `<dialog>::backdrop` never double-dims.
      if (rootRule === undefined) {
        throw new Error(`${presetName} has no centered ::part(root) rule`);
      }

      strictEqual(rootRule.has('background'), false, `${presetName} centered ::part(root) sets background and causes double-dimming`);
      strictEqual(rootRule.has('background-color'), false, `${presetName} centered ::part(root) sets background-color and causes double-dimming`);
      strictEqual(rootRule.get('backdrop-filter'), 'blur(4px)', `${presetName} centered ::part(root) has no backdrop blur`);
      strictEqual(rootRule.get('padding'), '1.5rem', `${presetName} centered ::part(root) desktop padding is not 1.5rem`);

      if (maskRule === undefined) {
        throw new Error(`${presetName} has no centered ::part(mask) rule`);
      }

      strictEqual(maskRule.get('background'), 'transparent', `${presetName} centered ::part(mask) must stay transparent`);

      if (cardRule === undefined) {
        throw new Error(`${presetName} has no centered ::part(card) rule`);
      }

      strictEqual(cardRule.get('padding'), '1.5rem', `${presetName} centered ::part(card) desktop padding is not 1.5rem`);

      if (mobileRootRule === undefined || mobileCardRule === undefined) {
        throw new Error(`${presetName} has no mobile centered rules`);
      }

      strictEqual(mobileRootRule.get('padding'), '1rem', `${presetName} centered ::part(root) mobile padding is not 1rem`);
      strictEqual(mobileCardRule.get('padding'), '1.125rem', `${presetName} centered ::part(card) mobile padding is not 1.125rem`);
    }

    return;
  });

  it('keeps all frosted-glass text readable over a sharp black or white page', () => {
    const stylesDirectory: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');
    const failures: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Failures = [];

    for (const presetName of [
      ...presetsIndexNames,
      'sample',
    ]) {
      const stylesSource: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_StylesSource = readFileSync(join(stylesDirectory, presetName, 'cookie-gate.css'), 'utf-8').replace(new RegExp(LIB_REGEX_CSS_BLOCK_COMMENT.source, 'g'), '');

      for (const mode of [
        'light',
        'dark',
      ]) {
        const variables: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Variables = presetVariables(presetName, mode, 'frosted-glass');
        const glass: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Glass = resolveColor(variables['--cg-glass-bg'] ?? '', variables);

        // Button labels take the first `color` from the frosted rule, then the dark rule in dark mode, then the base rule.
        const buttonDeclaration: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonDeclaration = [
          `[id="cookiegate-root"][${cookieGateDemoContractHostAttributes['design']}="frosted-glass"]::part(button) {`,
          ...(mode === 'dark') ? ['[data-theme="dark"] [id="cookiegate-root"]::part(button) {'] : [],
          '[id="cookiegate-root"]::part(button) {',
        ].map((selector) => {
          const start: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Start = stylesSource.indexOf(`\n${selector}`);
          const block: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Block = (start === -1) ? '' : stylesSource.slice(start + selector.length + 1, stylesSource.indexOf('}', start));

          return block.split(';').map((entry) => entry.trim()).find((entry) => entry.startsWith('color:') === true);
        }).find((declaration) => declaration !== undefined);
        const buttonColor: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonColor = (buttonDeclaration === undefined) ? 'var(--cg-fg)' : buttonDeclaration.slice('color:'.length).trim();

        // Hover and focus labels take the first `color` from the frosted hover rule, then the dark hover rule in dark mode,
        // then the base hover rule, else the resting label color.
        const hoverDeclaration: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverDeclaration = [
          `[id="cookiegate-root"][${cookieGateDemoContractHostAttributes['design']}="frosted-glass"]::part(button):enabled:hover,`,
          ...(mode === 'dark') ? ['[data-theme="dark"] [id="cookiegate-root"]::part(button):enabled:hover,'] : [],
          '[id="cookiegate-root"]::part(button):enabled:hover,',
        ].map((selector) => {
          const hoverStart: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverStart = stylesSource.indexOf(`\n${selector}`);
          const hoverBlock: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverBlock = (hoverStart === -1) ? '' : stylesSource.slice(stylesSource.indexOf('{', hoverStart) + 1, stylesSource.indexOf('}', hoverStart));

          return hoverBlock.split(';').map((entry) => entry.trim()).find((entry) => entry.startsWith('color:') === true);
        }).find((declaration) => declaration !== undefined);
        const hoverColor: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverColor = (hoverDeclaration === undefined) ? buttonColor : hoverDeclaration.slice('color:'.length).trim();

        // Blur may not paint (an engine without it, or a headless capture), so the worst case is a sharp black or white page
        // straight behind the glass.
        for (const backdrop of [
          [
            0,
            0,
            0,
            1,
          ],
          [
            1,
            1,
            1,
            1,
          ],
        ]) {
          const surface: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Surface = blend(glass, backdrop);
          const buttonSurface: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonSurface = blend(resolveColor(variables['--cg-btn-bg'] ?? 'transparent', variables), surface);
          const hoverSurface: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverSurface = blend(resolveColor(variables['--cg-btn-hover'] ?? 'transparent', variables), surface);
          const backdropName: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_BackdropName = (backdrop[0] === 0) ? 'black' : 'white';

          for (const text of [
            {
              name: 'body text',
              color: variables['--cg-muted'] ?? '',
              background: surface,
            },
            {
              name: 'title',
              color: variables['--cg-fg'] ?? '',
              background: surface,
            },
            {
              name: 'links',
              color: variables['--cg-accent'] ?? '',
              background: surface,
            },
            {
              name: 'button labels',
              color: buttonColor,
              background: buttonSurface,
            },
            {
              name: 'hovered or focused button labels',
              color: hoverColor,
              background: hoverSurface,
            },
          ]) {
            const ratio: Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Ratio = contrast(blend(resolveColor(text['color'], variables), text['background']), text['background']);

            if (ratio < 4.5) {
              failures.push(`${presetName} ${mode} ${text['name']} ${ratio.toFixed(2)}:1 over ${backdropName}`);
            }
          }
        }
      }
    }

    deepStrictEqual(failures, []);

    return;
  });

  it('keeps page effects from blocking the frosted-glass blur', () => {
    const stylesDirectory: Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');
    const blendingPresets: Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_BlendingPresets = [];

    // A blend mode inside the page's stacking context stops Chrome from painting the banner's backdrop blur.
    for (const presetName of presetsIndexNames) {
      const presetSource: Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_PresetSource = readFileSync(join(stylesDirectory, presetName, 'preset.css'), 'utf-8').replace(new RegExp(LIB_REGEX_CSS_BLOCK_COMMENT.source, 'g'), '');

      if (presetSource.includes('mix-blend-mode') === true) {
        blendingPresets.push(presetName);
      }
    }

    deepStrictEqual(blendingPresets, []);

    return;
  });

  it('never mixes a length with a unitless zero token in calc()', () => {
    const stylesDirectory: Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_StylesDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'styles', 'presets');

    for (const presetName of [
      ...presetsIndexNames,
      'sample',
    ]) {
      const stylesSource: Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_StylesSource = readFileSync(join(stylesDirectory, presetName, 'cookie-gate.css'), 'utf-8').replace(new RegExp(LIB_REGEX_CSS_BLOCK_COMMENT.source, 'g'), '');

      for (const mode of [
        'light',
        'dark',
      ]) {
        const variables: Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_Variables = presetVariables(presetName, mode, 'docs-native');

        // A unitless `0` is a number, so `calc(0 + 6px)` or `calc(0 / 2)` is invalid and the browser drops the whole declaration.
        for (const expression of stylesSource.split('calc(').slice(1).map((segment) => segment.slice(0, segment.indexOf(';')))) {
          for (const token of expression.split('var(').slice(1).map((segment) => segment.slice(0, segment.indexOf(')')))) {
            strictEqual(variables[token] === '0', false, `${presetName} uses ${token}, a unitless 0 in ${mode} mode, inside calc(${expression}`);
          }
        }
      }
    }

    return;
  });

  it('accepts CookieGate tag keys for the preset trackers', () => {
    const taggedCookieGate: Tests_CookieGate_CookieGate_AcceptsCookieGateTagKeysForThePresetTrackers_TaggedCookieGate = validateOptions({
      options: {
        preset: 'foundry',
        cookieGate: {
          endpoint: 'https://consent.example.org',
          bannerId: 'docs',
          tags: {
            googleAnalytics: 'ga4',
            metaPixel: 'meta-ads_2',
            clarity: 'session_replay',
          },
        },
      },
      validate: vi.fn(),
    })['cookieGate'];

    deepStrictEqual(taggedCookieGate, {
      endpoint: 'https://consent.example.org',
      bannerId: 'docs',
      tags: {
        googleAnalytics: 'ga4',
        metaPixel: 'meta-ads_2',
        clarity: 'session_replay',
      },
    });

    for (const tags of [
      { googleAnalytics: 'Google Analytics' },
      { metaPixel: '1pixel' },
      { clarity: 'constructor' },
      { clarity: `a${'b'.repeat(64)}` },
      { hotjar: 'hotjar' },
    ]) {
      throws(() => validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: {
            endpoint: 'https://consent.example.org',
            bannerId: 'docs',
            tags,
          },
        },
        validate: vi.fn(),
      }), JSON.stringify(tags));
    }

    // Tag keys only apply to a real banner.
    throws(() => validateOptions({
      options: {
        preset: 'foundry',
        cookieGate: {
          demo: true,
          tags: { googleAnalytics: 'ga4' },
        },
      },
      validate: vi.fn(),
    }));

    return;
  });

  it('accepts a demo banner as the only alternative to a CookieGate server', () => {
    const demoCookieGate: Tests_CookieGate_CookieGate_AcceptsADemoBannerAsTheOnlyAlternativeToACookieGateServer_DemoCookieGate = validateOptions({
      options: {
        preset: 'foundry',
        cookieGate: { demo: true },
      },
      validate: vi.fn(),
    })['cookieGate'];

    deepStrictEqual(demoCookieGate, { demo: true });

    for (const cookieGate of [
      { demo: false },
      { demo: 'true' },
      {
        demo: true,
        bannerId: 'docs',
      },
      {
        demo: true,
        endpoint: 'https://consent.example.org',
        bannerId: 'docs',
      },
    ]) {
      throws(() => validateOptions({
        options: {
          preset: 'foundry',
          cookieGate,
        },
        validate: vi.fn(),
      }));
    }

    return;
  });

  it('accepts every CookieGate design and position on the demo banner and rejects anything else', () => {
    for (const design of cookieGateDemoContractDesigns) {
      for (const position of cookieGateDemoContractPositions) {
        const layoutCookieGate: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_LayoutCookieGate = validateOptions({
          options: {
            preset: 'foundry',
            cookieGate: {
              demo: true,
              design,
              position,
            },
          },
          validate: vi.fn(),
        })['cookieGate'];

        deepStrictEqual(layoutCookieGate, {
          demo: true,
          design,
          position,
        });
      }
    }

    const designMessage: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_DesignMessage = '"cookieGate.design" must be one of [minimal-bar, floating-card, frosted-glass, docs-native]';
    const positionMessage: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_PositionMessage = '"cookieGate.position" must be one of [bottom-bar, bottom-left, bottom-right, center]';
    const invalidCases: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_InvalidCases = [
      {
        cookieGate: {
          demo: true,
          design: 'sidebar',
        },
        message: designMessage,
      },
      {
        cookieGate: {
          demo: true,
          design: 'Docs-Native',
        },
        message: designMessage,
      },
      {
        cookieGate: {
          demo: true,
          position: 'top',
        },
        message: positionMessage,
      },
      {
        cookieGate: {
          demo: true,
          position: '',
        },
        message: positionMessage,
      },
      {
        cookieGate: {
          demo: true,
          design: 42,
        },
        message: designMessage,
      },
    ];

    // Unknown values fail with the allowed list in the message.
    for (const invalidCase of invalidCases) {
      throws(() => validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: invalidCase['cookieGate'],
        },
        validate: vi.fn(),
      }), (error) => error instanceof Error && error.message.includes(invalidCase['message']));
    }

    // The layout options only apply to the demo; a real banner takes them from CookieGate.
    const serverCases: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_ServerCases = [
      {
        cookieGate: {
          endpoint: 'https://consent.example.org',
          bannerId: 'docs',
          design: 'minimal-bar',
        },
        message: '"cookieGate.design" is not allowed',
      },
      {
        cookieGate: {
          endpoint: 'https://consent.example.org',
          bannerId: 'docs',
          position: 'bottom-left',
        },
        message: '"cookieGate.position" is not allowed',
      },
    ];

    for (const serverCase of serverCases) {
      throws(() => validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: serverCase['cookieGate'],
        },
        validate: vi.fn(),
      }), (error) => error instanceof Error && error.message.includes(serverCase['message']));
    }

    return;
  });

  it('passes the demo design and position to the banner runtime only when set', () => {
    const siteDir: Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cookie-gate-demo-layout-'));

    // The first case is plain `demo: true`, whose output stays as it was: only the site title is passed.
    const cases: Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Cases = [
      {
        cookieGate: { demo: true },
        title: 'Example Docs',
        mount: '(window, {"entityName":"Example Docs"}).mount();',
      },
      {
        cookieGate: {
          demo: true,
          design: 'frosted-glass',
          position: 'bottom-bar',
        },
        title: 'Example Docs',
        mount: '(window, {"entityName":"Example Docs","design":"frosted-glass","position":"bottom-bar"}).mount();',
      },
      {
        cookieGate: {
          demo: true,
          position: 'bottom-left',
        },
        title: '</script><b>',
        mount: '(window, {"entityName":"\\u003c/script>\\u003cb>","position":"bottom-left"}).mount();',
      },
      {
        cookieGate: {
          demo: true,
          position: 'center',
        },
        title: 'Example Docs',
        mount: '(window, {"entityName":"Example Docs","position":"center"}).mount();',
      },
    ];

    try {
      for (const entry of cases) {
        const modules: Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Modules = theme({
          siteDir,
          i18n: {
            currentLocale: 'en',
            localeConfigs: { en: { direction: 'ltr' } },
          },
          siteStorage: { namespace: 'test' },
          siteConfig: {
            title: entry['title'],
            themeConfig: {},
          },
        }, validateOptions({
          options: {
            preset: 'foundry',
            cookieGate: entry['cookieGate'],
          },
          validate: vi.fn(),
        })).getClientModules();
        const source: Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Source = readFileSync(String(modules.find((modulePath) => modulePath.endsWith('nova-cookie-gate-demo.js'))), 'utf-8');

        strictEqual(source.includes(entry['mount']), true, source);
        strictEqual(source.includes('"design"'), 'design' in entry['cookieGate']);
        strictEqual(source.includes('"position"'), 'position' in entry['cookieGate']);
      }
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('renders the demo banner locally with no CookieGate script and no analytics', () => {
    const siteDir: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_SiteDir = mkdtempSync(join(tmpdir(), 'nova-cookie-gate-demo-'));

    try {
      const demoPreset: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPreset = preset({ siteDir }, {
        preset: 'foundry',
        cookieGate: { demo: true },
        analytics: {
          googleAnalytics: { measurementId: 'G-XXXXXXXXXX' },
          clarity: { projectId: 'xxxxxxxxxx' },
        },
      });
      const demoPlugin: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPlugin = theme({
        siteDir,
        i18n: {
          currentLocale: 'en',
          localeConfigs: { en: { direction: 'ltr' } },
        },
        siteStorage: { namespace: 'test' },
        siteConfig: {
          title: 'Example Docs',
          themeConfig: {},
        },
      }, validateOptions({
        options: {
          preset: 'foundry',
          cookieGate: { demo: true },
        },
        validate: vi.fn(),
      }));
      const demoModules: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoModules = demoPlugin.getClientModules();
      const demoModule: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoModule = demoModules.find((modulePath) => modulePath.endsWith('nova-cookie-gate-demo.js')) ?? '';
      const demoSource: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoSource = readFileSync(demoModule, 'utf-8');

      strictEqual(demoPreset['plugins'].some((plugin) => JSON.stringify(plugin).includes('plugins/analytics')), false);
      deepStrictEqual(demoPlugin.injectHtmlTags()['headTags'].filter((tag) => tag['tagName'] === 'script'), []);
      strictEqual(demoModules.some((modulePath) => modulePath.replaceAll('\\', '/').endsWith('/styles/presets/foundry/cookie-gate.css')), true);
      strictEqual(demoSource.includes('/lib/cookie-gate-demo.js"'), true);
      strictEqual(demoSource.includes('{"entityName":"Example Docs"}'), true);
      strictEqual(demoSource.includes('typeof window !== \'undefined\''), true);
    } finally {
      rmSync(siteDir, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('validates the origin and CookieGate slug without enabling a default', () => {
    const endpoint: Tests_CookieGate_CookieGate_ValidatesTheOriginAndCookieGateSlugWithoutEnablingADefault_Endpoint = 'https://example.org';

    strictEqual(validateOptions({
      options: { preset: 'foundry' },
      validate: vi.fn(),
    })['cookieGate'], undefined);

    for (const cookieGate of [
      {},
      { endpoint },
      { bannerId: 'docs' },
      ...[
        'http://example.org',
        'https://example.org:99999',
        'https://%00',
        'https://user@example.org',
        'https://example.org/path',
        'https://example.org?x',
        'https://example.org#x',
      ].map((invalidOrigin) => ({
        endpoint: invalidOrigin,
        bannerId: 'docs',
      })),
      ...[
        '',
        '-docs',
        'Docs',
        'a/b',
        'a'.repeat(65),
      ].map((bannerId) => ({
        endpoint,
        bannerId,
      })),
    ]) {
      throws(() => validateOptions({
        options: {
          preset: 'foundry',
          cookieGate,
        },
        validate: vi.fn(),
      }));
    }

    return;
  });

  return;
});
