import type { Root } from 'postcss';

import type { NovaPresetCookieGate } from '../../../nova-config.d.ts';

/**
 * Tests - Cookie Gate - Blend.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_Blend_Top = number[];

export type Tests_CookieGate_Blend_Bottom = number[];

export type Tests_CookieGate_Blend_Returns = number[];

export type Tests_CookieGate_Blend_Alpha = number;

/**
 * Tests - Cookie Gate - Contrast.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_Contrast_First = number[];

export type Tests_CookieGate_Contrast_Second = number[];

export type Tests_CookieGate_Contrast_Returns = number;

export type Tests_CookieGate_Contrast_Luminances = number[];

/**
 * Tests - Cookie Gate - Cookie Gate - Accepts A Demo Banner As The Only Alternative To A Cookie Gate Server.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_AcceptsADemoBannerAsTheOnlyAlternativeToACookieGateServer_DemoCookieGateDemo = true;

export type Tests_CookieGate_CookieGate_AcceptsADemoBannerAsTheOnlyAlternativeToACookieGateServer_DemoCookieGate = {
  demo: Tests_CookieGate_CookieGate_AcceptsADemoBannerAsTheOnlyAlternativeToACookieGateServer_DemoCookieGateDemo;
} | Record<string, unknown> | undefined;

/**
 * Tests - Cookie Gate - Cookie Gate - Accepts Cookie Gate Tag Keys For The Preset Trackers.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_AcceptsCookieGateTagKeysForThePresetTrackers_TaggedCookieGate = Record<string, unknown> | undefined;

/**
 * Tests - Cookie Gate - Cookie Gate - Accepts Every Cookie Gate Design And Position On The Demo Banner And Rejects Anything Else.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_LayoutCookieGate = Record<string, unknown> | undefined;

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_DesignMessage = string;

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_PositionMessage = string;

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_InvalidCasesCookieGate = Record<string, unknown>;

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_InvalidCasesMessage = string;

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_InvalidCases = {
  cookieGate: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_InvalidCasesCookieGate;
  message: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_InvalidCasesMessage;
}[];

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_ServerCasesCookieGate = Record<string, unknown>;

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_ServerCasesMessage = string;

export type Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_ServerCases = {
  cookieGate: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_ServerCasesCookieGate;
  message: Tests_CookieGate_CookieGate_AcceptsEveryCookieGateDesignAndPositionOnTheDemoBannerAndRejectsAnythingElse_ServerCasesMessage;
}[];

/**
 * Tests - Cookie Gate - Cookie Gate - Forwards Opt In Settings To The Theme And Emits One Deferred Banner.
 *
 * @since 0.63.0
 */
export type Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_SiteDir = string;

export type Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGateEndpoint = string;

export type Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGateBannerId = string;

export type Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGate = {
  endpoint: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGateEndpoint;
  bannerId: Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_CookieGateBannerId;
};

export type Tests_CookieGate_CookieGate_ForwardsOptInSettingsToTheThemeAndEmitsOneDeferredBanner_NovaTheme = [string, Record<string, unknown>] | string | undefined;

/**
 * Tests - Cookie Gate - Cookie Gate - Gives Every Preset Its Own Look For Each Cookie Gate Design.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_StylesDirectory = string;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_HostRule = string;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_StylesSource = string;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Looks = Record<string, Record<string, string>>;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_DesignRule = string;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Look = Record<string, string>;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Start = number;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Block = string;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_Declaration = string | undefined;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_DocsNative = Record<string, string>;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_MinimalBar = Record<string, string>;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_FloatingCard = Record<string, string>;

export type Tests_CookieGate_CookieGate_GivesEveryPresetItsOwnLookForEachCookieGateDesign_FrostedGlass = Record<string, string>;

/**
 * Tests - Cookie Gate - Cookie Gate - Keeps All Frosted Glass Text Readable Over A Sharp Black Or White Page.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_StylesDirectory = string;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Failures = string[];

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_StylesSource = string;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Variables = Record<string, string>;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Glass = number[];

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonDeclaration = string | undefined;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Start = number;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Block = string;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonColor = string;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverDeclaration = string | undefined;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverStart = number;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverBlock = string;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverColor = string;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Surface = number[];

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_ButtonSurface = number[];

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_HoverSurface = number[];

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_BackdropName = string;

export type Tests_CookieGate_CookieGate_KeepsAllFrostedGlassTextReadableOverASharpBlackOrWhitePage_Ratio = number;

/**
 * Tests - Cookie Gate - Cookie Gate - Keeps Banner Styles On Real Tokens Real Parts And Readable States.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_StylesDirectory = string;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_RawColor = RegExp;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusRings = Record<string, [string, string, string, string]>;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightAccents = Record<string, string>;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_StylesSource = string;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_GeneratedSource = string;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_DefinedTokens = Set<string>;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_MutedMatch = RegExpMatchArray | null;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_ToggleMatch = RegExpMatchArray | null;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_DarkToggleMatch = RegExpMatchArray | null;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightBlockMatch = RegExpMatchArray | null;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LightAccent = string;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_Shades = Record<string, number | undefined>;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusRing = [string, string, string, string];

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_FocusSource = string;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_Mode = 'light' | 'dark';

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_State = 'rest' | 'hover';

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_LabelMatch = RegExpMatchArray | null;

export type Tests_CookieGate_CookieGate_KeepsBannerStylesOnRealTokensRealPartsAndReadableStates_ShadeMatch = RegExpMatchArray | null;

/**
 * Tests - Cookie Gate - Cookie Gate - Keeps Page Effects From Blocking The Frosted Glass Blur.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_StylesDirectory = string;

export type Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_BlendingPresets = string[];

export type Tests_CookieGate_CookieGate_KeepsPageEffectsFromBlockingTheFrostedGlassBlur_PresetSource = string;

/**
 * Tests - Cookie Gate - Cookie Gate - Loads The Preset Banner Styles Only When Cookie Gate Is On.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_SiteDir = string;

export type Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_BannerStylesPath = string;

export type Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_EnabledModules = string[];

export type Tests_CookieGate_CookieGate_LoadsThePresetBannerStylesOnlyWhenCookieGateIsOn_DisabledModules = string[];

/**
 * Tests - Cookie Gate - Cookie Gate - Maps Every Preset To The Full Banner Style Contract.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesDirectory = string;

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_PresetNames = string[];

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_ContractProperties = string[];

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesPath = string;

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_StylesSource = string;

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_LightMatch = RegExpMatchArray | null;

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_DarkMatch = RegExpMatchArray | null;

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_LightBlock = string;

export type Tests_CookieGate_CookieGate_MapsEveryPresetToTheFullBannerStyleContract_DarkBlock = string;

/**
 * Tests - Cookie Gate - Cookie Gate - Never Mixes A Length With A Unitless Zero Token In Calc.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_StylesDirectory = string;

export type Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_StylesSource = string;

export type Tests_CookieGate_CookieGate_NeverMixesALengthWithAUnitlessZeroTokenInCalc_Variables = Record<string, string>;

/**
 * Tests - Cookie Gate - Cookie Gate - Passes The Demo Design And Position To The Banner Runtime Only When Set.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_SiteDir = string;

export type Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_CasesCookieGate = NovaPresetCookieGate;

export type Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_CasesText = string;

export type Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Cases = {
  cookieGate: Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_CasesCookieGate;
  title: Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_CasesText;
  mount: Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_CasesText;
}[];

export type Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Modules = string[];

export type Tests_CookieGate_CookieGate_PassesTheDemoDesignAndPositionToTheBannerRuntimeOnlyWhenSet_Source = string;

/**
 * Tests - Cookie Gate - Cookie Gate - Renders The Demo Banner Locally With No Cookie Gate Script And No Analytics.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_SiteDir = string;

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPresetPlugins = unknown[];

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPreset = {
  plugins: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPresetPlugins;
};

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPluginGetClientModules = () => string[];

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPluginInjectHtmlTags = () => {
  headTags: {
    tagName: string;
  }[];
};

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPlugin = {
  getClientModules: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPluginGetClientModules;
  injectHtmlTags: Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoPluginInjectHtmlTags;
};

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoModules = string[];

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoModule = string;

export type Tests_CookieGate_CookieGate_RendersTheDemoBannerLocallyWithNoCookieGateScriptAndNoAnalytics_DemoSource = string;

/**
 * Tests - Cookie Gate - Cookie Gate - Styles The Centered Modal Position Across Every Preset Without Double Dimming.
 *
 * @since 0.69.0
 */
export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_StylesDirectory = string;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_HostRule = string;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_StylesSource = string;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_Root = Root;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_TopLevelRules = Map<string, Map<string, string>>;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MediaRules = Map<string, Map<string, string>>;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_Declarations = Map<string, string>;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MediaDeclarations = Map<string, string>;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_LightHostRule = Map<string, string> | undefined;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_DarkHostRule = Map<string, string> | undefined;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_RootRule = Map<string, string> | undefined;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MaskRule = Map<string, string> | undefined;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_CardRule = Map<string, string> | undefined;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MobileRootRule = Map<string, string> | undefined;

export type Tests_CookieGate_CookieGate_StylesTheCenteredModalPositionAcrossEveryPresetWithoutDoubleDimming_MobileCardRule = Map<string, string> | undefined;

/**
 * Tests - Cookie Gate - Cookie Gate - Styles The Demo Banner With The Same Preset Stylesheet As The Real Banner.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_SiteDir = string;

export type Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_RealModules = string[];

export type Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_DemoModules = string[];

export type Tests_CookieGate_CookieGate_StylesTheDemoBannerWithTheSamePresetStylesheetAsTheRealBanner_DemoSource = string;

/**
 * Tests - Cookie Gate - Cookie Gate - Validates The Origin And Cookie Gate Slug Without Enabling A Default.
 *
 * @since 0.63.0
 */
export type Tests_CookieGate_CookieGate_ValidatesTheOriginAndCookieGateSlugWithoutEnablingADefault_Endpoint = string;

/**
 * Tests - Cookie Gate - From Linear.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_FromLinear_Channel = number;

export type Tests_CookieGate_FromLinear_Returns = number;

export type Tests_CookieGate_FromLinear_Encoded = number;

/**
 * Tests - Cookie Gate - From Oklab.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_FromOklab_Lab = number[];

export type Tests_CookieGate_FromOklab_Returns = number[];

export type Tests_CookieGate_FromOklab_Lightness = number;

export type Tests_CookieGate_FromOklab_GreenRed = number;

export type Tests_CookieGate_FromOklab_BlueYellow = number;

export type Tests_CookieGate_FromOklab_Long = number;

export type Tests_CookieGate_FromOklab_Medium = number;

export type Tests_CookieGate_FromOklab_Short = number;

/**
 * Tests - Cookie Gate - Preset Variables.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_PresetVariables_PresetName = string;

export type Tests_CookieGate_PresetVariables_Mode = string;

export type Tests_CookieGate_PresetVariables_Design = string;

export type Tests_CookieGate_PresetVariables_Returns = Record<string, string>;

export type Tests_CookieGate_PresetVariables_StylesDirectory = string;

export type Tests_CookieGate_PresetVariables_PaletteName = string;

export type Tests_CookieGate_PresetVariables_Sources = string[];

export type Tests_CookieGate_PresetVariables_DarkMode = boolean;

export type Tests_CookieGate_PresetVariables_DesignRule = string;

export type Tests_CookieGate_PresetVariables_Selectors = string[];

export type Tests_CookieGate_PresetVariables_BlocksSelector = string;

export type Tests_CookieGate_PresetVariables_BlocksBody = string;

export type Tests_CookieGate_PresetVariables_Blocks = {
  selector: Tests_CookieGate_PresetVariables_BlocksSelector;
  body: Tests_CookieGate_PresetVariables_BlocksBody;
}[];

export type Tests_CookieGate_PresetVariables_Variables = Record<string, string>;

export type Tests_CookieGate_PresetVariables_Open = number;

export type Tests_CookieGate_PresetVariables_Before = string;

/**
 * Tests - Cookie Gate - Resolve Color.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_ResolveColor_Value = string;

export type Tests_CookieGate_ResolveColor_Variables = Record<string, string>;

export type Tests_CookieGate_ResolveColor_Returns = number[];

export type Tests_CookieGate_ResolveColor_Trimmed = string;

export type Tests_CookieGate_ResolveColor_Name = string;

export type Tests_CookieGate_ResolveColor_Definition = string | undefined;

export type Tests_CookieGate_ResolveColor_Hex = string;

export type Tests_CookieGate_ResolveColor_Channels = number[];

export type Tests_CookieGate_ResolveColor_MixArguments = string[];

export type Tests_CookieGate_ResolveColor_InOklab = boolean;

export type Tests_CookieGate_ResolveColor_StopColor = number[];

export type Tests_CookieGate_ResolveColor_StopWeight = number | undefined;

export type Tests_CookieGate_ResolveColor_Stop = {
  color: Tests_CookieGate_ResolveColor_StopColor;
  weight: Tests_CookieGate_ResolveColor_StopWeight;
};

export type Tests_CookieGate_ResolveColor_Stops = Tests_CookieGate_ResolveColor_Stop[];

export type Tests_CookieGate_ResolveColor_Gap = number;

export type Tests_CookieGate_ResolveColor_Weighted = boolean;

export type Tests_CookieGate_ResolveColor_FirstStop = Tests_CookieGate_ResolveColor_Stop;

export type Tests_CookieGate_ResolveColor_SecondStop = Tests_CookieGate_ResolveColor_Stop;

export type Tests_CookieGate_ResolveColor_FirstWeight = number;

export type Tests_CookieGate_ResolveColor_SecondWeight = number;

export type Tests_CookieGate_ResolveColor_FirstAlpha = number;

export type Tests_CookieGate_ResolveColor_SecondAlpha = number;

export type Tests_CookieGate_ResolveColor_Alpha = number;

export type Tests_CookieGate_ResolveColor_FirstChannels = number[];

export type Tests_CookieGate_ResolveColor_SecondChannels = number[];

export type Tests_CookieGate_ResolveColor_Mixed = number[];

/**
 * Tests - Cookie Gate - Split Arguments.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_SplitArguments_Text = string;

export type Tests_CookieGate_SplitArguments_Returns = string[];

export type Tests_CookieGate_SplitArguments_Parts = string[];

export type Tests_CookieGate_SplitArguments_Depth = number;

export type Tests_CookieGate_SplitArguments_Current = string;

/**
 * Tests - Cookie Gate - To Linear.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_ToLinear_Channel = number;

export type Tests_CookieGate_ToLinear_Returns = number;

/**
 * Tests - Cookie Gate - To Oklab.
 *
 * @since 0.65.0
 */
export type Tests_CookieGate_ToOklab_Rgb = number[];

export type Tests_CookieGate_ToOklab_Returns = number[];

export type Tests_CookieGate_ToOklab_Red = number;

export type Tests_CookieGate_ToOklab_Green = number;

export type Tests_CookieGate_ToOklab_Blue = number;

export type Tests_CookieGate_ToOklab_Long = number;

export type Tests_CookieGate_ToOklab_Medium = number;

export type Tests_CookieGate_ToOklab_Short = number;
