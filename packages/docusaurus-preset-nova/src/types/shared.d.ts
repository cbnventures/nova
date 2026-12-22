import type {
  TranslationFile,
  TranslationFileContent,
} from '@docusaurus/types';
import type { ComponentType } from 'react';

/**
 * Shared - Analytics Consent Tracker.
 *
 * @since 0.65.0
 */
export type Shared_AnalyticsConsentTracker_Kind = 'googleAnalytics' | 'metaPixel' | 'clarity';

export type Shared_AnalyticsConsentTracker_Id = string;

export type Shared_AnalyticsConsentTracker_Tag = string;

export type Shared_AnalyticsConsentTracker = {
  kind: Shared_AnalyticsConsentTracker_Kind;
  id: Shared_AnalyticsConsentTracker_Id;
  tag: Shared_AnalyticsConsentTracker_Tag;
};

/**
 * Shared - Analytics Consent Entry.
 *
 * @since 0.65.0
 */
export type Shared_AnalyticsConsentEntry_Tag = string;

export type Shared_AnalyticsConsentEntry_Tracker_Load = () => Promise<boolean>;

export type Shared_AnalyticsConsentEntry_Tracker_Start = () => undefined;

export type Shared_AnalyticsConsentEntry_Tracker_Stop = () => undefined;

export type Shared_AnalyticsConsentEntry_Tracker = {
  load: Shared_AnalyticsConsentEntry_Tracker_Load;
  start: Shared_AnalyticsConsentEntry_Tracker_Start;
  stop: Shared_AnalyticsConsentEntry_Tracker_Stop;
};

export type Shared_AnalyticsConsentEntry_Active = boolean;

export type Shared_AnalyticsConsentEntry_Generation = number;

export type Shared_AnalyticsConsentEntry = {
  tag: Shared_AnalyticsConsentEntry_Tag;
  tracker: Shared_AnalyticsConsentEntry_Tracker;
  active: Shared_AnalyticsConsentEntry_Active;
  generation: Shared_AnalyticsConsentEntry_Generation;
};

/**
 * Shared - Cookie Gate Api.
 *
 * The parts of `window.CookieGate` the preset uses. Every member is optional
 * because the banner script may be missing, older, or still loading.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateApi_Cleanup = () => void;

export type Shared_CookieGateApi_Start = () => Shared_CookieGateApi_Cleanup;

export type Shared_CookieGateApi_OnConsent = (tag: string, start: Shared_CookieGateApi_Start) => void;

export type Shared_CookieGateApi_HasConsent = (tag: string) => boolean;

export type Shared_CookieGateApi_State_Status = string;

export type Shared_CookieGateApi_State = {
  status: Shared_CookieGateApi_State_Status;
};

export type Shared_CookieGateApi_GetState = () => Shared_CookieGateApi_State;

export type Shared_CookieGateApi_OpenPreferences = () => void;

export type Shared_CookieGateApi = {
  onConsent?: Shared_CookieGateApi_OnConsent;
  hasConsent?: Shared_CookieGateApi_HasConsent;
  getState?: Shared_CookieGateApi_GetState;
  openPreferences?: Shared_CookieGateApi_OpenPreferences;
};

/**
 * Shared - Cookie Gate Privacy Policy.
 *
 * Embedded privacy policy payload and watched source file paths produced at
 * build time for CookieGate v2.0.0+ pass-through.
 *
 * @since 0.66.0
 */
export type Shared_CookieGatePrivacyPolicy_Title = string;

export type Shared_CookieGatePrivacyPolicy_Markdown = string;

export type Shared_CookieGatePrivacyPolicy_LastUpdated = string;

export type Shared_CookieGatePrivacyPolicy = {
  title?: Shared_CookieGatePrivacyPolicy_Title;
  markdown: Shared_CookieGatePrivacyPolicy_Markdown;
  lastUpdated?: Shared_CookieGatePrivacyPolicy_LastUpdated;
};

export type Shared_CookieGatePrivacyPolicyResult_Policy = Shared_CookieGatePrivacyPolicy;

export type Shared_CookieGatePrivacyPolicyResult_WatchedPath = string;

export type Shared_CookieGatePrivacyPolicyResult_WatchedPaths = Shared_CookieGatePrivacyPolicyResult_WatchedPath[];

export type Shared_CookieGatePrivacyPolicyResult = {
  policy: Shared_CookieGatePrivacyPolicyResult_Policy;
  watchedPaths: Shared_CookieGatePrivacyPolicyResult_WatchedPaths;
};

/**
 * Shared - Block Playground Entry.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundEntry_Id = number;

export type Shared_BlockPlaygroundEntry_Component = ComponentType;

export type Shared_BlockPlaygroundEntry = {
  id: Shared_BlockPlaygroundEntry_Id;
  component: Shared_BlockPlaygroundEntry_Component;
};

/**
 * Shared - Block Playground Paint Extents.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundPaintExtents_Top = number;

export type Shared_BlockPlaygroundPaintExtents_Bottom = number;

export type Shared_BlockPlaygroundPaintExtents = {
  top: Shared_BlockPlaygroundPaintExtents_Top;
  bottom: Shared_BlockPlaygroundPaintExtents_Bottom;
};

/**
 * Shared - Block Playground Paint Style.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundPaintStyle_BoxShadow = string;

export type Shared_BlockPlaygroundPaintStyle_OutlineStyle = string;

export type Shared_BlockPlaygroundPaintStyle_OutlineWidth = string;

export type Shared_BlockPlaygroundPaintStyle_OutlineOffset = string;

export type Shared_BlockPlaygroundPaintStyle = {
  boxShadow: Shared_BlockPlaygroundPaintStyle_BoxShadow;
  outlineStyle: Shared_BlockPlaygroundPaintStyle_OutlineStyle;
  outlineWidth: Shared_BlockPlaygroundPaintStyle_OutlineWidth;
  outlineOffset: Shared_BlockPlaygroundPaintStyle_OutlineOffset;
};

/**
 * Shared - Block Playground Preview Layout.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundPreviewLayout_Size = Shared_BlockPlaygroundPreviewSize;

export type Shared_BlockPlaygroundPreviewLayout_Crop = Shared_BlockPlaygroundVisibleCrop;

export type Shared_BlockPlaygroundPreviewLayout = {
  size: Shared_BlockPlaygroundPreviewLayout_Size;
  crop: Shared_BlockPlaygroundPreviewLayout_Crop;
};

/**
 * Shared - Block Playground Preview Size.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundPreviewSize_Scale = number;

export type Shared_BlockPlaygroundPreviewSize_Width = number;

export type Shared_BlockPlaygroundPreviewSize_Height = number;

export type Shared_BlockPlaygroundPreviewSize = {
  scale: Shared_BlockPlaygroundPreviewSize_Scale;
  width: Shared_BlockPlaygroundPreviewSize_Width;
  height: Shared_BlockPlaygroundPreviewSize_Height;
};

/**
 * Shared - Block Playground State.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundState_Candidate = Shared_BlockPlaygroundEntry | undefined;

export type Shared_BlockPlaygroundState_LastGood = Shared_BlockPlaygroundEntry | undefined;

export type Shared_BlockPlaygroundState_Error = string | undefined;

export type Shared_BlockPlaygroundState = {
  candidate: Shared_BlockPlaygroundState_Candidate;
  lastGood: Shared_BlockPlaygroundState_LastGood;
  error: Shared_BlockPlaygroundState_Error;
};

/**
 * Shared - Block Playground Update.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundUpdate_Compiled_Type = 'compiled';

export type Shared_BlockPlaygroundUpdate_Compiled_Entry = Shared_BlockPlaygroundEntry;

export type Shared_BlockPlaygroundUpdate_Compiled = {
  type: Shared_BlockPlaygroundUpdate_Compiled_Type;
  entry: Shared_BlockPlaygroundUpdate_Compiled_Entry;
};

export type Shared_BlockPlaygroundUpdate_CompileFailed_Type = 'compileFailed';

export type Shared_BlockPlaygroundUpdate_CompileFailed_Message = string;

export type Shared_BlockPlaygroundUpdate_CompileFailed = {
  type: Shared_BlockPlaygroundUpdate_CompileFailed_Type;
  message: Shared_BlockPlaygroundUpdate_CompileFailed_Message;
};

export type Shared_BlockPlaygroundUpdate_RenderFailed_Type = 'renderFailed';

export type Shared_BlockPlaygroundUpdate_RenderFailed_Id = number;

export type Shared_BlockPlaygroundUpdate_RenderFailed_Message = string;

export type Shared_BlockPlaygroundUpdate_RenderFailed = {
  type: Shared_BlockPlaygroundUpdate_RenderFailed_Type;
  id: Shared_BlockPlaygroundUpdate_RenderFailed_Id;
  message: Shared_BlockPlaygroundUpdate_RenderFailed_Message;
};

export type Shared_BlockPlaygroundUpdate = Shared_BlockPlaygroundUpdate_Compiled | Shared_BlockPlaygroundUpdate_CompileFailed | Shared_BlockPlaygroundUpdate_RenderFailed;

/**
 * Shared - Block Playground Visible Crop.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundVisibleCrop_Offset = number;

export type Shared_BlockPlaygroundVisibleCrop_Height = number;

export type Shared_BlockPlaygroundVisibleCrop = {
  offset: Shared_BlockPlaygroundVisibleCrop_Offset;
  height: Shared_BlockPlaygroundVisibleCrop_Height;
};

/**
 * Shared - Block Playground Visible Edge.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundVisibleEdge_Top = number;

export type Shared_BlockPlaygroundVisibleEdge_Bottom = number;

export type Shared_BlockPlaygroundVisibleEdge_Reach = number;

export type Shared_BlockPlaygroundVisibleEdge = {
  top: Shared_BlockPlaygroundVisibleEdge_Top;
  bottom: Shared_BlockPlaygroundVisibleEdge_Bottom;
  reach: Shared_BlockPlaygroundVisibleEdge_Reach;
};

/**
 * Shared - Block Playground Visible Style.
 *
 * @since 0.50.0
 */
export type Shared_BlockPlaygroundVisibleStyle_BackgroundColor = string;

export type Shared_BlockPlaygroundVisibleStyle_BackgroundImage = string;

export type Shared_BlockPlaygroundVisibleStyle_BoxShadow = string;

export type Shared_BlockPlaygroundVisibleStyle_BorderTopWidth = string;

export type Shared_BlockPlaygroundVisibleStyle_BorderRightWidth = string;

export type Shared_BlockPlaygroundVisibleStyle_BorderBottomWidth = string;

export type Shared_BlockPlaygroundVisibleStyle_BorderLeftWidth = string;

export type Shared_BlockPlaygroundVisibleStyle = {
  backgroundColor: Shared_BlockPlaygroundVisibleStyle_BackgroundColor;
  backgroundImage: Shared_BlockPlaygroundVisibleStyle_BackgroundImage;
  boxShadow: Shared_BlockPlaygroundVisibleStyle_BoxShadow;
  borderTopWidth: Shared_BlockPlaygroundVisibleStyle_BorderTopWidth;
  borderRightWidth: Shared_BlockPlaygroundVisibleStyle_BorderRightWidth;
  borderBottomWidth: Shared_BlockPlaygroundVisibleStyle_BorderBottomWidth;
  borderLeftWidth: Shared_BlockPlaygroundVisibleStyle_BorderLeftWidth;
};

/**
 * Shared - Color Scale.
 *
 * @since 0.15.0
 */
export type Shared_ColorScaleKey = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

export type Shared_ColorScaleValue = string;

export type Shared_ColorScale = Record<Shared_ColorScaleKey, Shared_ColorScaleValue>;

/**
 * Shared - Hast Node.
 *
 * @since 0.15.0
 */
export type Shared_HastNode_Type = string;

export type Shared_HastNode_TagName = string | undefined;

export type Shared_HastNode_Properties = Record<string, unknown>;

export type Shared_HastNode_Children = Shared_HastNode[];

export type Shared_HastNode_Value = string | undefined;

export type Shared_HastNode_Data = Record<string, unknown> | undefined;

export type Shared_HastNode = {
  type: Shared_HastNode_Type;
  tagName?: Shared_HastNode_TagName;
  properties?: Shared_HastNode_Properties;
  children?: Shared_HastNode_Children;
  value?: Shared_HastNode_Value;
  data?: Shared_HastNode_Data;
};

/**
 * Shared - Hast Node Result.
 *
 * @since 0.15.0
 */
export type Shared_HastNodeResult_Node = Shared_HastNode;

export type Shared_HastNodeResult_Index = number;

export type Shared_HastNodeResult_Parent = Shared_HastNode;

export type Shared_HastNodeResult = {
  node: Shared_HastNodeResult_Node;
  index: Shared_HastNodeResult_Index;
  parent: Shared_HastNodeResult_Parent;
};

/**
 * Shared - Hex Color.
 *
 * @since 0.15.0
 */
export type Shared_HexColor = string;

/**
 * Shared - Hsl Color.
 *
 * @since 0.15.0
 */
export type Shared_HslColor_Hue = number;

export type Shared_HslColor_Saturation = number;

export type Shared_HslColor_Lightness = number;

export type Shared_HslColor = {
  hue: Shared_HslColor_Hue;
  saturation: Shared_HslColor_Saturation;
  lightness: Shared_HslColor_Lightness;
};

/**
 * Shared - Mermaid.
 *
 * @since 0.15.0
 */
export type Shared_MermaidRenderOutput_Svg = string;

export type Shared_MermaidRenderOutput_BindFunctions = ((element: Element) => void) | undefined;

export type Shared_MermaidRenderOutput = {
  svg: Shared_MermaidRenderOutput_Svg;
  bindFunctions?: Shared_MermaidRenderOutput_BindFunctions;
};

export type Shared_MermaidConfig_StartOnLoad = boolean;

export type Shared_MermaidConfig_Theme = string;

export type Shared_MermaidConfig_ColorMode = string;

export type Shared_MermaidConfig = {
  startOnLoad: Shared_MermaidConfig_StartOnLoad;
  theme: Shared_MermaidConfig_Theme;
  colorMode: Shared_MermaidConfig_ColorMode;
  [key: string]: unknown;
};

/**
 * Shared - Mermaid Viewport Position.
 *
 * @since 0.30.0
 */
export type Shared_MermaidViewportPosition_X = number;

export type Shared_MermaidViewportPosition_Y = number;

export type Shared_MermaidViewportPosition = {
  x: Shared_MermaidViewportPosition_X;
  y: Shared_MermaidViewportPosition_Y;
};

/**
 * Shared - Post Css Node.
 *
 * @since 0.50.0
 */
export type Shared_PostCssNode_Type = string;

export type Shared_PostCssNode_Selector = string | undefined;

export type Shared_PostCssNode_Name = string | undefined;

export type Shared_PostCssNode_Parent = Shared_PostCssNode | undefined;

export type Shared_PostCssNode = {
  type: Shared_PostCssNode_Type;
  selector?: Shared_PostCssNode_Selector;
  name?: Shared_PostCssNode_Name;
  parent?: Shared_PostCssNode_Parent;
};

/**
 * Shared - Post Css Plugin.
 *
 * @since 0.50.0
 */
export type Shared_PostCssPlugin_PostcssPlugin = string;

export type Shared_PostCssPlugin_Once = (root: Shared_PostCssRoot) => void;

export type Shared_PostCssPlugin = {
  postcssPlugin: Shared_PostCssPlugin_PostcssPlugin;
  Once: Shared_PostCssPlugin_Once;
};

/**
 * Shared - Post Css Root.
 *
 * @since 0.50.0
 */
export type Shared_PostCssRoot_Source_Input_File = string | undefined;

export type Shared_PostCssRoot_Source_Input = {
  file?: Shared_PostCssRoot_Source_Input_File;
} | undefined;

export type Shared_PostCssRoot_Source = {
  input?: Shared_PostCssRoot_Source_Input;
} | undefined;

export type Shared_PostCssRoot_WalkRules = (callback: (rule: Shared_PostCssRule) => void) => void;

export type Shared_PostCssRoot = {
  source?: Shared_PostCssRoot_Source;
  walkRules: Shared_PostCssRoot_WalkRules;
};

/**
 * Shared - Post Css Rule.
 *
 * @since 0.50.0
 */
export type Shared_PostCssRule_Selectors = string[];

export type Shared_PostCssRule = Shared_PostCssNode & {
  selectors: Shared_PostCssRule_Selectors;
};

/**
 * Shared - Progress Bar Config.
 *
 * @since 0.26.0
 */
export type Shared_ProgressBarConfig_Minimum = number | undefined;

export type Shared_ProgressBarConfig_Easing = string | undefined;

export type Shared_ProgressBarConfig_PositionUsing = '' | 'translate3d' | 'translate' | 'margin' | undefined;

export type Shared_ProgressBarConfig_Speed = number | undefined;

export type Shared_ProgressBarConfig_Trickle = boolean | undefined;

export type Shared_ProgressBarConfig_TrickleRate = number | undefined;

export type Shared_ProgressBarConfig_TrickleSpeed = number | undefined;

export type Shared_ProgressBarConfig_ShowSpinner = boolean | undefined;

export type Shared_ProgressBarConfig_BarSelector = string | undefined;

export type Shared_ProgressBarConfig_SpinnerSelector = string | undefined;

export type Shared_ProgressBarConfig_Parent = string | undefined;

export type Shared_ProgressBarConfig_Template = string | undefined;

export type Shared_ProgressBarConfig = {
  minimum?: Shared_ProgressBarConfig_Minimum;
  easing?: Shared_ProgressBarConfig_Easing;
  positionUsing?: Shared_ProgressBarConfig_PositionUsing;
  speed?: Shared_ProgressBarConfig_Speed;
  trickle?: Shared_ProgressBarConfig_Trickle;
  trickleRate?: Shared_ProgressBarConfig_TrickleRate;
  trickleSpeed?: Shared_ProgressBarConfig_TrickleSpeed;
  showSpinner?: Shared_ProgressBarConfig_ShowSpinner;
  barSelector?: Shared_ProgressBarConfig_BarSelector;
  spinnerSelector?: Shared_ProgressBarConfig_SpinnerSelector;
  parent?: Shared_ProgressBarConfig_Parent;
  template?: Shared_ProgressBarConfig_Template;
  [key: string]: unknown;
};

/**
 * Shared - Progress Bar Defaults.
 *
 * @since 0.26.0
 */
export type Shared_ProgressBarDefaults_Minimum = number;

export type Shared_ProgressBarDefaults_Easing = string;

export type Shared_ProgressBarDefaults_PositionUsing = '' | 'translate3d' | 'translate' | 'margin';

export type Shared_ProgressBarDefaults_Speed = number;

export type Shared_ProgressBarDefaults_Trickle = boolean;

export type Shared_ProgressBarDefaults_TrickleRate = number;

export type Shared_ProgressBarDefaults_TrickleSpeed = number;

export type Shared_ProgressBarDefaults_ShowSpinner = boolean;

export type Shared_ProgressBarDefaults_BarSelector = string;

export type Shared_ProgressBarDefaults_SpinnerSelector = string;

export type Shared_ProgressBarDefaults_Parent = string;

export type Shared_ProgressBarDefaults_Template = string;

export type Shared_ProgressBarDefaults = {
  minimum: Shared_ProgressBarDefaults_Minimum;
  easing: Shared_ProgressBarDefaults_Easing;
  positionUsing: Shared_ProgressBarDefaults_PositionUsing;
  speed: Shared_ProgressBarDefaults_Speed;
  trickle: Shared_ProgressBarDefaults_Trickle;
  trickleRate: Shared_ProgressBarDefaults_TrickleRate;
  trickleSpeed: Shared_ProgressBarDefaults_TrickleSpeed;
  showSpinner: Shared_ProgressBarDefaults_ShowSpinner;
  barSelector: Shared_ProgressBarDefaults_BarSelector;
  spinnerSelector: Shared_ProgressBarDefaults_SpinnerSelector;
  parent: Shared_ProgressBarDefaults_Parent;
  template: Shared_ProgressBarDefaults_Template;
};

/**
 * Shared - Preset.
 *
 * @since 0.15.0
 */
export type Shared_PresetName = 'envoy' | 'foundry' | 'lantern' | 'marshal' | 'sentinel' | 'signal';

export type Shared_Preset_Logo_Alt = string;

export type Shared_Preset_Logo_Src = string;

export type Shared_Preset_Logo = {
  alt: Shared_Preset_Logo_Alt;
  src: Shared_Preset_Logo_Src;
};

export type Shared_Preset_Colors_Primary_Light = Shared_HexColor;

export type Shared_Preset_Colors_Primary_Dark = Shared_HexColor;

export type Shared_Preset_Colors_Primary = {
  light: Shared_Preset_Colors_Primary_Light;
  dark: Shared_Preset_Colors_Primary_Dark;
};

export type Shared_Preset_Colors_Accent_Light = Shared_HexColor;

export type Shared_Preset_Colors_Accent_Dark = Shared_HexColor;

export type Shared_Preset_Colors_Accent = {
  light: Shared_Preset_Colors_Accent_Light;
  dark: Shared_Preset_Colors_Accent_Dark;
};

export type Shared_Preset_Colors_Text_Light = Shared_HexColor;

export type Shared_Preset_Colors_Text_Dark = Shared_HexColor;

export type Shared_Preset_Colors_Text = {
  light: Shared_Preset_Colors_Text_Light;
  dark: Shared_Preset_Colors_Text_Dark;
};

export type Shared_Preset_Colors_Border_Light = Shared_HexColor;

export type Shared_Preset_Colors_Border_Dark = Shared_HexColor;

export type Shared_Preset_Colors_Border = {
  light: Shared_Preset_Colors_Border_Light;
  dark: Shared_Preset_Colors_Border_Dark;
};

export type Shared_Preset_Colors_Warning_Light = Shared_HexColor;

export type Shared_Preset_Colors_Warning_Dark = Shared_HexColor;

export type Shared_Preset_Colors_Warning = {
  light: Shared_Preset_Colors_Warning_Light;
  dark: Shared_Preset_Colors_Warning_Dark;
};

export type Shared_Preset_Colors_Danger_Light = Shared_HexColor;

export type Shared_Preset_Colors_Danger_Dark = Shared_HexColor;

export type Shared_Preset_Colors_Danger = {
  light: Shared_Preset_Colors_Danger_Light;
  dark: Shared_Preset_Colors_Danger_Dark;
};

export type Shared_Preset_Colors_Success_Light = Shared_HexColor;

export type Shared_Preset_Colors_Success_Dark = Shared_HexColor;

export type Shared_Preset_Colors_Success = {
  light: Shared_Preset_Colors_Success_Light;
  dark: Shared_Preset_Colors_Success_Dark;
};

export type Shared_Preset_Colors = {
  primary: Shared_Preset_Colors_Primary;
  accent: Shared_Preset_Colors_Accent;
  text: Shared_Preset_Colors_Text;
  border: Shared_Preset_Colors_Border;
  warning: Shared_Preset_Colors_Warning;
  danger: Shared_Preset_Colors_Danger;
  success: Shared_Preset_Colors_Success;
};

export type Shared_Preset_Fonts_Display = string;

export type Shared_Preset_Fonts_Body = string;

export type Shared_Preset_Fonts_Code = string;

export type Shared_Preset_Fonts = {
  display: Shared_Preset_Fonts_Display;
  body: Shared_Preset_Fonts_Body;
  code: Shared_Preset_Fonts_Code;
};

export type Shared_Preset_Shape_Radius = 'sharp' | 'rounded' | 'pill';

export type Shared_Preset_Shape_Density = 'compact' | 'comfortable' | 'spacious';

export type Shared_Preset_Shape = {
  radius: Shared_Preset_Shape_Radius;
  density: Shared_Preset_Shape_Density;
};

export type Shared_Preset_Depth_Cards = 'flat' | 'elevated' | 'glass';

export type Shared_Preset_Depth_CodeBlocks = 'flat' | 'bordered' | 'elevated';

export type Shared_Preset_Depth = {
  cards: Shared_Preset_Depth_Cards;
  codeBlocks: Shared_Preset_Depth_CodeBlocks;
};

export type Shared_Preset_Motion_Speed = 'none' | 'subtle' | 'normal' | 'expressive';

export type Shared_Preset_Motion_StaggeredReveals = boolean;

export type Shared_Preset_Motion_HoverEffects = boolean;

export type Shared_Preset_Motion = {
  speed: Shared_Preset_Motion_Speed;
  staggeredReveals: Shared_Preset_Motion_StaggeredReveals;
  hoverEffects: Shared_Preset_Motion_HoverEffects;
};

export type Shared_Preset_Navbar = 'bridge' | 'canopy' | 'monolith' | 'compass';

export type Shared_Preset_Footer = 'commons' | 'embassy' | 'ledger' | 'launchpad';

export type Shared_Preset_Cta_Contained = boolean;

export type Shared_Preset_Cta = {
  contained: Shared_Preset_Cta_Contained;
};

export type Shared_Preset = {
  logo: Shared_Preset_Logo;
  colors: Shared_Preset_Colors;
  fonts: Shared_Preset_Fonts;
  shape: Shared_Preset_Shape;
  depth: Shared_Preset_Depth;
  motion: Shared_Preset_Motion;
  navbar: Shared_Preset_Navbar;
  footer: Shared_Preset_Footer;
  cta: Shared_Preset_Cta;
};

/**
 * Shared - Search Worker Document.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerDocument_Path = string;

export type Shared_SearchWorkerDocument_Title = string;

export type Shared_SearchWorkerDocument_Snippet = string;

export type Shared_SearchWorkerDocument_Body = string;

export type Shared_SearchWorkerDocument = {
  path: Shared_SearchWorkerDocument_Path;
  title: Shared_SearchWorkerDocument_Title;
  snippet: Shared_SearchWorkerDocument_Snippet;
  body: Shared_SearchWorkerDocument_Body;
};

export type Shared_SearchWorkerDocuments = Shared_SearchWorkerDocument[];

/**
 * Shared - Search Worker Error Response.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerErrorResponse_Type = 'error';

export type Shared_SearchWorkerErrorResponse_Reason = string;

export type Shared_SearchWorkerErrorResponse = {
  type: Shared_SearchWorkerErrorResponse_Type;
  reason: Shared_SearchWorkerErrorResponse_Reason;
};

/**
 * Shared - Search Worker Init Message.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerInitMessage_Type = 'init';

export type Shared_SearchWorkerInitMessage_IndexUrl = string;

export type Shared_SearchWorkerInitMessage = {
  type: Shared_SearchWorkerInitMessage_Type;
  indexUrl: Shared_SearchWorkerInitMessage_IndexUrl;
};

/**
 * Shared - Search Worker Lunr Result.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerLunrResult_Ref = string;

export type Shared_SearchWorkerLunrResult_Score = number;

export type Shared_SearchWorkerLunrResult_MatchData_Metadata = Record<string, unknown>;

export type Shared_SearchWorkerLunrResult_MatchData = {
  metadata: Shared_SearchWorkerLunrResult_MatchData_Metadata;
};

export type Shared_SearchWorkerLunrResult = {
  ref: Shared_SearchWorkerLunrResult_Ref;
  score: Shared_SearchWorkerLunrResult_Score;
  matchData: Shared_SearchWorkerLunrResult_MatchData;
};

/**
 * Shared - Search Worker Message.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerMessage = Shared_SearchWorkerInitMessage | Shared_SearchWorkerSearchMessage;

/**
 * Shared - Search Worker Ready Response.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerReadyResponse_Type = 'ready';

export type Shared_SearchWorkerReadyResponse = {
  type: Shared_SearchWorkerReadyResponse_Type;
};

/**
 * Shared - Search Worker Response.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerResponse = Shared_SearchWorkerReadyResponse | Shared_SearchWorkerResultsResponse | Shared_SearchWorkerErrorResponse;

/**
 * Shared - Search Worker Search Hit.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerSearchHit_Path = string;

export type Shared_SearchWorkerSearchHit_Title = string;

export type Shared_SearchWorkerSearchHit_Snippet = string;

export type Shared_SearchWorkerSearchHitSnippetSegment_Text = string;

export type Shared_SearchWorkerSearchHitSnippetSegment_Highlight = boolean;

export type Shared_SearchWorkerSearchHitSnippetSegment = {
  text: Shared_SearchWorkerSearchHitSnippetSegment_Text;
  highlight: Shared_SearchWorkerSearchHitSnippetSegment_Highlight;
};

export type Shared_SearchWorkerSearchHit_SnippetSegments = Shared_SearchWorkerSearchHitSnippetSegment[];

export type Shared_SearchWorkerSearchHit_Score = number;

export type Shared_SearchWorkerSearchHit = {
  path: Shared_SearchWorkerSearchHit_Path;
  title: Shared_SearchWorkerSearchHit_Title;
  snippet: Shared_SearchWorkerSearchHit_Snippet;
  snippetSegments: Shared_SearchWorkerSearchHit_SnippetSegments;
  score: Shared_SearchWorkerSearchHit_Score;
};

/**
 * Shared - Search Worker Results Response.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerResultsResponse_Type = 'results';

export type Shared_SearchWorkerResultsResponse_Hits = Shared_SearchWorkerSearchHit[];

export type Shared_SearchWorkerResultsResponse = {
  type: Shared_SearchWorkerResultsResponse_Type;
  hits: Shared_SearchWorkerResultsResponse_Hits;
};

/**
 * Shared - Search Worker Search Message.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerSearchMessage_Type = 'search';

export type Shared_SearchWorkerSearchMessage_Query = string;

export type Shared_SearchWorkerSearchMessage_Limit = number;

export type Shared_SearchWorkerSearchMessage_FuzzyDistance = number;

export type Shared_SearchWorkerSearchMessage = {
  type: Shared_SearchWorkerSearchMessage_Type;
  query: Shared_SearchWorkerSearchMessage_Query;
  limit: Shared_SearchWorkerSearchMessage_Limit;
  fuzzyDistance: Shared_SearchWorkerSearchMessage_FuzzyDistance;
};

/**
 * Shared - Search Worker Test Document.
 *
 * @since 0.15.0
 */
export type Shared_SearchWorkerTestDocument_Path = string;

export type Shared_SearchWorkerTestDocument_Title = string;

export type Shared_SearchWorkerTestDocument_Snippet = string;

export type Shared_SearchWorkerTestDocument_Body = string;

export type Shared_SearchWorkerTestDocument = {
  path: Shared_SearchWorkerTestDocument_Path;
  title: Shared_SearchWorkerTestDocument_Title;
  snippet: Shared_SearchWorkerTestDocument_Snippet;
  body: Shared_SearchWorkerTestDocument_Body;
};

/**
 * Shared - Shade Level.
 *
 * @since 0.15.0
 */
export type Shared_ShadeLevel = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

/**
 * Shared - Surface.
 *
 * @since 0.15.0
 */
export type Shared_Surface = 'alt';

/**
 * Shared - Terminology Tooltip Position.
 *
 * @since 0.50.0
 */
export type Shared_TerminologyTooltipPosition_Top = number;

export type Shared_TerminologyTooltipPosition_Left = number;

export type Shared_TerminologyTooltipPosition_Placement = 'top' | 'bottom';

export type Shared_TerminologyTooltipPosition_ArrowLeft = number;

export type Shared_TerminologyTooltipPosition = {
  top: Shared_TerminologyTooltipPosition_Top;
  left: Shared_TerminologyTooltipPosition_Left;
  placement: Shared_TerminologyTooltipPosition_Placement;
  arrowLeft: Shared_TerminologyTooltipPosition_ArrowLeft;
};

/**
 * Shared - Toc Heading.
 *
 * @since 0.15.0
 */
export type Shared_TocHeading_Value = string;

export type Shared_TocHeading_Id = string;

export type Shared_TocHeading_Level = number;

export type Shared_TocHeading_Children = Array<Shared_TocHeading>;

export type Shared_TocHeading = {
  value: Shared_TocHeading_Value;
  id: Shared_TocHeading_Id;
  level: Shared_TocHeading_Level;
  children: Shared_TocHeading_Children;
};

/**
 * Shared - Toc Overlay Payload.
 *
 * @since 0.21.0
 */
export type Shared_TocOverlayPayload_TreeItems = Shared_TocHeading[];

export type Shared_TocOverlayPayload = {
  treeItems: Shared_TocOverlayPayload_TreeItems;
} | undefined;

/**
 * Shared - Iconify Icon Entry.
 *
 * @since 0.19.0
 */
export type Shared_IconifyIconEntry = Record<string, unknown>;

/**
 * Shared - Iconify Alias Entry.
 *
 * @since 0.19.0
 */
export type Shared_IconifyAliasEntry_Parent = string;

export type Shared_IconifyAliasEntry = {
  parent: Shared_IconifyAliasEntry_Parent;
  [key: string]: unknown;
};

/**
 * Shared - Iconify Collection.
 *
 * @since 0.19.0
 */
export type Shared_IconifyCollection_Prefix = string;

export type Shared_IconifyCollection_Icons = Record<string, Shared_IconifyIconEntry>;

export type Shared_IconifyCollection_Aliases = Record<string, Shared_IconifyAliasEntry>;

export type Shared_IconifyCollection_Width = number;

export type Shared_IconifyCollection_Height = number;

export type Shared_IconifyCollection = {
  prefix: Shared_IconifyCollection_Prefix;
  icons: Shared_IconifyCollection_Icons;
  aliases?: Shared_IconifyCollection_Aliases;
  width?: Shared_IconifyCollection_Width;
  height?: Shared_IconifyCollection_Height;
  [key: string]: unknown;
};

/**
 * Shared - Iconify Collections Index.
 *
 * @since 0.19.0
 */
export type Shared_IconifyCollectionsIndex = Record<string, unknown>;

/**
 * Shared - Icon Slice.
 *
 * @since 0.19.0
 */
export type Shared_IconSlice_Icons = Set<string>;

export type Shared_IconSlice_Aliases = Set<string>;

export type Shared_IconSlice = {
  icons: Shared_IconSlice_Icons;
  aliases: Shared_IconSlice_Aliases;
};

/**
 * Shared - Icon Slices.
 *
 * @since 0.19.0
 */
export type Shared_IconSlices = Map<string, Shared_IconSlice>;

/**
 * Shared - Icon Loaded Collections.
 *
 * @since 0.19.0
 */
export type Shared_IconLoadedCollections = Map<string, Shared_IconifyCollection | undefined>;

/**
 * Shared - Icon Sliced Collection.
 *
 * @since 0.19.0
 */
export type Shared_IconSlicedCollection = Record<string, unknown>;

/**
 * Shared - I18n Classification.
 *
 * @since 0.21.0
 */
export type Shared_I18nClassification = 'keep' | 'redundant-live' | 'redundant-stale' | 'orphan' | 'seed';

/**
 * Shared - I18n Action.
 *
 * @since 0.21.0
 */
export type Shared_I18nAction = 'keep' | 'drop' | 'seed' | 'gate';

/**
 * Shared - I18n Plan Entry.
 *
 * @since 0.21.0
 */
export type Shared_I18nPlanEntry_Key = string;

export type Shared_I18nPlanEntry_Classification = Shared_I18nClassification;

export type Shared_I18nPlanEntry_Action = Shared_I18nAction;

export type Shared_I18nPlanEntry_Message = string;

export type Shared_I18nPlanEntry_Description = string | undefined;

export type Shared_I18nPlanEntry = {
  key: Shared_I18nPlanEntry_Key;
  classification: Shared_I18nPlanEntry_Classification;
  action: Shared_I18nPlanEntry_Action;
  message: Shared_I18nPlanEntry_Message;
  description: Shared_I18nPlanEntry_Description;
};

/**
 * Shared - I18n File Plan.
 *
 * @since 0.21.0
 */
export type Shared_I18nFilePlan_Scope = string;

export type Shared_I18nFilePlan_Keep = Shared_I18nPlanEntry[];

export type Shared_I18nFilePlan_Add = Shared_I18nPlanEntry[];

export type Shared_I18nFilePlan_DropRedundant = Shared_I18nPlanEntry[];

export type Shared_I18nFilePlan_Orphan = Shared_I18nPlanEntry[];

export type Shared_I18nFilePlan_Content = TranslationFileContent;

export type Shared_I18nFilePlan = {
  scope: Shared_I18nFilePlan_Scope;
  keep: Shared_I18nFilePlan_Keep;
  add: Shared_I18nFilePlan_Add;
  dropRedundant: Shared_I18nFilePlan_DropRedundant;
  orphan: Shared_I18nFilePlan_Orphan;
  content: Shared_I18nFilePlan_Content;
};

/**
 * Shared - I18n Gather Locale.
 *
 * @since 0.21.0
 */
export type Shared_I18nGatherLocale_Locale = string;

export type Shared_I18nGatherLocale_LocalizationDir = string;

export type Shared_I18nGatherLocale_IsDefaultLocale = boolean;

export type Shared_I18nGatherLocale_Registry = Record<string, string>;

export type Shared_I18nGatherLocale_AreaFiles = TranslationFile[];

export type Shared_I18nGatherLocale_ExistingCode = TranslationFileContent;

export type Shared_I18nGatherLocale_ExistingArea = Map<string, TranslationFileContent>;

export type Shared_I18nGatherLocale = {
  locale: Shared_I18nGatherLocale_Locale;
  localizationDir: Shared_I18nGatherLocale_LocalizationDir;
  isDefaultLocale: Shared_I18nGatherLocale_IsDefaultLocale;
  registry: Shared_I18nGatherLocale_Registry;
  areaFiles: Shared_I18nGatherLocale_AreaFiles;
  existingCode: Shared_I18nGatherLocale_ExistingCode;
  existingArea: Shared_I18nGatherLocale_ExistingArea;
};

/**
 * Shared - I18n Gather Result.
 *
 * @since 0.21.0
 */
export type Shared_I18nGatherResult_SiteDir = string;

export type Shared_I18nGatherResult_DefaultLocale = string;

export type Shared_I18nGatherResult_Locales = string[];

export type Shared_I18nGatherResult_LiveSiteKeys = Set<string>;

export type Shared_I18nGatherResult_ThemeLiveKeys = Set<string>;

export type Shared_I18nGatherResult_SiteExtract = TranslationFileContent;

export type Shared_I18nGatherResult_ThemeDefaults = Record<string, string>;

export type Shared_I18nGatherResult_PerLocale = Shared_I18nGatherLocale[];

export type Shared_I18nGatherResult = {
  siteDir: Shared_I18nGatherResult_SiteDir;
  defaultLocale: Shared_I18nGatherResult_DefaultLocale;
  locales: Shared_I18nGatherResult_Locales;
  liveSiteKeys: Shared_I18nGatherResult_LiveSiteKeys;
  themeLiveKeys: Shared_I18nGatherResult_ThemeLiveKeys;
  siteExtract: Shared_I18nGatherResult_SiteExtract;
  themeDefaults: Shared_I18nGatherResult_ThemeDefaults;
  perLocale: Shared_I18nGatherResult_PerLocale;
};

/**
 * Shared - I18n Locale Plan.
 *
 * @since 0.21.0
 */
export type Shared_I18nLocalePlan_Locale = string;

export type Shared_I18nLocalePlan_LocalizationDir = string;

export type Shared_I18nLocalePlan_IsDefaultLocale = boolean;

export type Shared_I18nLocalePlan_Files = Shared_I18nFilePlan[];

export type Shared_I18nLocalePlan = {
  locale: Shared_I18nLocalePlan_Locale;
  localizationDir: Shared_I18nLocalePlan_LocalizationDir;
  isDefaultLocale: Shared_I18nLocalePlan_IsDefaultLocale;
  files: Shared_I18nLocalePlan_Files;
};

/**
 * Shared - I18n Plan.
 *
 * @since 0.21.0
 */
export type Shared_I18nPlan_SiteDir = string;

export type Shared_I18nPlan_Locales = Shared_I18nLocalePlan[];

export type Shared_I18nPlan = {
  siteDir: Shared_I18nPlan_SiteDir;
  locales: Shared_I18nPlan_Locales;
};

/**
 * Shared - I18n Decision.
 *
 * @since 0.21.0
 */
export type Shared_I18nDecision = 'confirm' | 'decline' | 'cancel';

/**
 * Shared - I18n Confirm.
 *
 * @since 0.21.0
 */
export type Shared_I18nConfirm_Locale = string;

export type Shared_I18nConfirm_Scope = string;

export type Shared_I18nConfirm_Entries = Shared_I18nPlanEntry[];

export type Shared_I18nConfirm = (locale: Shared_I18nConfirm_Locale, scope: Shared_I18nConfirm_Scope, entries: Shared_I18nConfirm_Entries) => Promise<Shared_I18nDecision>;

/**
 * Shared - I18n Apply Result.
 *
 * @since 0.21.0
 */
export type Shared_I18nApplyResult_Written = string[];

export type Shared_I18nApplyResult_Removed = string[];

export type Shared_I18nApplyResult_Blocked = boolean;

export type Shared_I18nApplyResult_Cancelled = boolean;

export type Shared_I18nApplyResult = {
  written: Shared_I18nApplyResult_Written;
  removed: Shared_I18nApplyResult_Removed;
  blocked: Shared_I18nApplyResult_Blocked;
  cancelled: Shared_I18nApplyResult_Cancelled;
};

/**
 * Shared - I18n Content Scan Descriptor.
 *
 * @since 0.21.0
 */
export type Shared_I18nContentScanDescriptor_PluginName = string;

export type Shared_I18nContentScanDescriptor_PluginId = string;

export type Shared_I18nContentScanDescriptor_Short = string;

export type Shared_I18nContentScanDescriptor_SourceDir = string;

export type Shared_I18nContentScanDescriptor_VersionSegment = string | null;

export type Shared_I18nContentScanDescriptor = {
  pluginName: Shared_I18nContentScanDescriptor_PluginName;
  pluginId: Shared_I18nContentScanDescriptor_PluginId;
  short: Shared_I18nContentScanDescriptor_Short;
  sourceDir: Shared_I18nContentScanDescriptor_SourceDir;
  versionSegment: Shared_I18nContentScanDescriptor_VersionSegment;
};

/**
 * Shared - I18n Content Scan Result Locale.
 *
 * @since 0.21.0
 */
export type Shared_I18nContentScanResultLocale_Locale = string;

export type Shared_I18nContentScanResultLocale_IsDefaultLocale = boolean;

export type Shared_I18nContentScanResultLocale_Present = Set<string>;

export type Shared_I18nContentScanResultLocale = {
  locale: Shared_I18nContentScanResultLocale_Locale;
  isDefaultLocale: Shared_I18nContentScanResultLocale_IsDefaultLocale;
  present: Shared_I18nContentScanResultLocale_Present;
};

/**
 * Shared - I18n Content Scan Result.
 *
 * @since 0.21.0
 */
export type Shared_I18nContentScanResult_Sources = string[];

export type Shared_I18nContentScanResult_PerLocale = Shared_I18nContentScanResultLocale[];

export type Shared_I18nContentScanResult = {
  sources: Shared_I18nContentScanResult_Sources;
  perLocale: Shared_I18nContentScanResult_PerLocale;
};

/**
 * Shared - I18n Coverage Content Locale.
 *
 * @since 0.21.0
 */
export type Shared_I18nCoverageContentLocale_Locale = string;

export type Shared_I18nCoverageContentLocale_IsDefaultLocale = boolean;

export type Shared_I18nCoverageContentLocale_Present = number;

export type Shared_I18nCoverageContentLocale_Missing = string[];

export type Shared_I18nCoverageContentLocale = {
  locale: Shared_I18nCoverageContentLocale_Locale;
  isDefaultLocale: Shared_I18nCoverageContentLocale_IsDefaultLocale;
  present: Shared_I18nCoverageContentLocale_Present;
  missing: Shared_I18nCoverageContentLocale_Missing;
};

/**
 * Shared - I18n Coverage Content Report.
 *
 * @since 0.21.0
 */
export type Shared_I18nCoverageContentReport_Total = number;

export type Shared_I18nCoverageContentReport_Locales = Shared_I18nCoverageContentLocale[];

export type Shared_I18nCoverageContentReport = {
  total: Shared_I18nCoverageContentReport_Total;
  locales: Shared_I18nCoverageContentReport_Locales;
};

/**
 * Shared - I18n Coverage Input Locale.
 *
 * @since 0.21.0
 */
export type Shared_I18nCoverageInputLocale_Locale = string;

export type Shared_I18nCoverageInputLocale_IsDefaultLocale = boolean;

export type Shared_I18nCoverageInputLocale_Translated = Set<string>;

export type Shared_I18nCoverageInputLocale = {
  locale: Shared_I18nCoverageInputLocale_Locale;
  isDefaultLocale: Shared_I18nCoverageInputLocale_IsDefaultLocale;
  translated: Shared_I18nCoverageInputLocale_Translated;
};

/**
 * Shared - I18n Coverage Json Locale.
 *
 * @since 0.21.0
 */
export type Shared_I18nCoverageJsonLocale_Locale = string;

export type Shared_I18nCoverageJsonLocale_IsDefaultLocale = boolean;

export type Shared_I18nCoverageJsonLocale_Translated = number;

export type Shared_I18nCoverageJsonLocale_DefiniteGaps = string[];

export type Shared_I18nCoverageJsonLocale_SoftGaps = string[];

export type Shared_I18nCoverageJsonLocale = {
  locale: Shared_I18nCoverageJsonLocale_Locale;
  isDefaultLocale: Shared_I18nCoverageJsonLocale_IsDefaultLocale;
  translated: Shared_I18nCoverageJsonLocale_Translated;
  definiteGaps: Shared_I18nCoverageJsonLocale_DefiniteGaps;
  softGaps: Shared_I18nCoverageJsonLocale_SoftGaps;
};

/**
 * Shared - I18n Coverage Json Report.
 *
 * @since 0.21.0
 */
export type Shared_I18nCoverageJsonReport_UniverseSize = number;

export type Shared_I18nCoverageJsonReport_UnionSize = number;

export type Shared_I18nCoverageJsonReport_Locales = Shared_I18nCoverageJsonLocale[];

export type Shared_I18nCoverageJsonReport = {
  universeSize: Shared_I18nCoverageJsonReport_UniverseSize;
  unionSize: Shared_I18nCoverageJsonReport_UnionSize;
  locales: Shared_I18nCoverageJsonReport_Locales;
};

/**
 * Shared - I18n Coverage Locale.
 *
 * @since 0.21.0
 */
export type Shared_I18nCoverageLocale_Locale = string;

export type Shared_I18nCoverageLocale_IsDefaultLocale = boolean;

export type Shared_I18nCoverageLocale_Percent = number;

export type Shared_I18nCoverageLocale_JsonTranslated = number;

export type Shared_I18nCoverageLocale_JsonTotal = number;

export type Shared_I18nCoverageLocale_ContentPresent = number;

export type Shared_I18nCoverageLocale_ContentTotal = number;

export type Shared_I18nCoverageLocale_DefiniteGaps = string[];

export type Shared_I18nCoverageLocale_SoftGaps = string[];

export type Shared_I18nCoverageLocale_MissingContent = string[];

export type Shared_I18nCoverageLocale = {
  locale: Shared_I18nCoverageLocale_Locale;
  isDefaultLocale: Shared_I18nCoverageLocale_IsDefaultLocale;
  percent: Shared_I18nCoverageLocale_Percent;
  jsonTranslated: Shared_I18nCoverageLocale_JsonTranslated;
  jsonTotal: Shared_I18nCoverageLocale_JsonTotal;
  contentPresent: Shared_I18nCoverageLocale_ContentPresent;
  contentTotal: Shared_I18nCoverageLocale_ContentTotal;
  definiteGaps: Shared_I18nCoverageLocale_DefiniteGaps;
  softGaps: Shared_I18nCoverageLocale_SoftGaps;
  missingContent: Shared_I18nCoverageLocale_MissingContent;
};

/**
 * Shared - I18n Coverage Report.
 *
 * @since 0.21.0
 */
export type Shared_I18nCoverageReport_Locales = Shared_I18nCoverageLocale[];

export type Shared_I18nCoverageReport = {
  locales: Shared_I18nCoverageReport_Locales;
};

/**
 * Shared - Cookie Gate Demo Fake Event.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateDemoFakeEvent_Target = Shared_CookieGateDemoFakeNode | undefined;

export type Shared_CookieGateDemoFakeEvent_PreventDefault = () => void;

export type Shared_CookieGateDemoFakeEvent = {
  target?: Shared_CookieGateDemoFakeEvent_Target;
  preventDefault?: Shared_CookieGateDemoFakeEvent_PreventDefault;
};

/**
 * Shared - Cookie Gate Demo Fake Listener.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateDemoFakeListener = (this: Shared_CookieGateDemoFakeNode, event?: Shared_CookieGateDemoFakeEvent) => void;

/**
 * Shared - Cookie Gate Demo Fake Node.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateDemoFakeNode_TagName = string;

export type Shared_CookieGateDemoFakeNode_Attributes = Record<string, string>;

export type Shared_CookieGateDemoFakeNode_Children = Shared_CookieGateDemoFakeNode[];

export type Shared_CookieGateDemoFakeNode_Listeners = Record<string, Shared_CookieGateDemoFakeListener[]>;

export type Shared_CookieGateDemoFakeNode_Text = string;

export type Shared_CookieGateDemoFakeNode_Checked = boolean;

export type Shared_CookieGateDemoFakeNode_Disabled = boolean;

export type Shared_CookieGateDemoFakeNode_Open = boolean;

export type Shared_CookieGateDemoFakeNode_Focused = boolean;

export type Shared_CookieGateDemoFakeNode_Shadow = Shared_CookieGateDemoFakeNode | undefined;

export type Shared_CookieGateDemoFakeNode_ParentNode = Shared_CookieGateDemoFakeNode | null;

export type Shared_CookieGateDemoFakeNode_FirstChild = Shared_CookieGateDemoFakeNode | null;

export type Shared_CookieGateDemoFakeNode_TextContent = string;

export type Shared_CookieGateDemoFakeNode_Name = string;

export type Shared_CookieGateDemoFakeNode_SetAttribute = (key: string, value: string) => void;

export type Shared_CookieGateDemoFakeNode_GetAttribute = (key: string) => string | null;

export type Shared_CookieGateDemoFakeNode_AppendChild = (child: Shared_CookieGateDemoFakeNode) => Shared_CookieGateDemoFakeNode;

export type Shared_CookieGateDemoFakeNode_RemoveChild = (child: Shared_CookieGateDemoFakeNode) => Shared_CookieGateDemoFakeNode;

export type Shared_CookieGateDemoFakeNode_AddEventListener = (type: string, listener: Shared_CookieGateDemoFakeListener) => void;

export type Shared_CookieGateDemoFakeNode_Dispatch = (type: string, event?: Shared_CookieGateDemoFakeEvent) => void;

export type Shared_CookieGateDemoFakeNode_Click = () => void;

export type Shared_CookieGateDemoFakeNode_Focus = () => void;

export type Shared_CookieGateDemoFakeNode_AttachShadow = () => Shared_CookieGateDemoFakeNode;

export type Shared_CookieGateDemoFakeNode_ShowModal = () => void;

export type Shared_CookieGateDemoFakeNode_Close = () => void;

export type Shared_CookieGateDemoFakeNode = {
  tagName: Shared_CookieGateDemoFakeNode_TagName;
  attributes: Shared_CookieGateDemoFakeNode_Attributes;
  children: Shared_CookieGateDemoFakeNode_Children;
  listeners: Shared_CookieGateDemoFakeNode_Listeners;
  text: Shared_CookieGateDemoFakeNode_Text;
  checked: Shared_CookieGateDemoFakeNode_Checked;
  disabled: Shared_CookieGateDemoFakeNode_Disabled;
  open: Shared_CookieGateDemoFakeNode_Open;
  focused: Shared_CookieGateDemoFakeNode_Focused;
  shadow: Shared_CookieGateDemoFakeNode_Shadow;
  parentNode: Shared_CookieGateDemoFakeNode_ParentNode;
  readonly firstChild: Shared_CookieGateDemoFakeNode_FirstChild;
  textContent: Shared_CookieGateDemoFakeNode_TextContent;
  name: Shared_CookieGateDemoFakeNode_Name;
  setAttribute: Shared_CookieGateDemoFakeNode_SetAttribute;
  getAttribute: Shared_CookieGateDemoFakeNode_GetAttribute;
  appendChild: Shared_CookieGateDemoFakeNode_AppendChild;
  removeChild: Shared_CookieGateDemoFakeNode_RemoveChild;
  addEventListener: Shared_CookieGateDemoFakeNode_AddEventListener;
  dispatch: Shared_CookieGateDemoFakeNode_Dispatch;
  click: Shared_CookieGateDemoFakeNode_Click;
  focus: Shared_CookieGateDemoFakeNode_Focus;
  attachShadow: Shared_CookieGateDemoFakeNode_AttachShadow;
  showModal: Shared_CookieGateDemoFakeNode_ShowModal;
  close: Shared_CookieGateDemoFakeNode_Close;
};

/**
 * Shared - Cookie Gate Demo Fake Api.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateDemoFakeApi_GetState = () => Record<string, unknown>;

export type Shared_CookieGateDemoFakeApi_OpenPreferences = () => void;

export type Shared_CookieGateDemoFakeApi = {
  getState: Shared_CookieGateDemoFakeApi_GetState;
  openPreferences: Shared_CookieGateDemoFakeApi_OpenPreferences;
};

/**
 * Shared - Cookie Gate Demo Fake Browser.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateDemoFakeBrowser_Observers = (() => void)[];

export type Shared_CookieGateDemoFakeBrowser_MediaListeners = (() => void)[];

export type Shared_CookieGateDemoFakeBrowser_DarkScheme = boolean;

export type Shared_CookieGateDemoFakeBrowser_Document_ReadyState = string;

export type Shared_CookieGateDemoFakeBrowser_Document_DocumentElement = Shared_CookieGateDemoFakeNode;

export type Shared_CookieGateDemoFakeBrowser_Document_Body = Shared_CookieGateDemoFakeNode;

export type Shared_CookieGateDemoFakeBrowser_Document_CreateElement = (tagName: string) => Shared_CookieGateDemoFakeNode;

export type Shared_CookieGateDemoFakeBrowser_Document_CreateTextNode = (text: string) => Shared_CookieGateDemoFakeNode;

export type Shared_CookieGateDemoFakeBrowser_Document_AddEventListener = Shared_CookieGateDemoFakeSpy;

export type Shared_CookieGateDemoFakeBrowser_Document_RemoveEventListener = Shared_CookieGateDemoFakeSpy;

export type Shared_CookieGateDemoFakeBrowser_Document = {
  readyState: Shared_CookieGateDemoFakeBrowser_Document_ReadyState;
  documentElement: Shared_CookieGateDemoFakeBrowser_Document_DocumentElement;
  body: Shared_CookieGateDemoFakeBrowser_Document_Body;
  createElement: Shared_CookieGateDemoFakeBrowser_Document_CreateElement;
  createTextNode: Shared_CookieGateDemoFakeBrowser_Document_CreateTextNode;
  addEventListener: Shared_CookieGateDemoFakeBrowser_Document_AddEventListener;
  removeEventListener: Shared_CookieGateDemoFakeBrowser_Document_RemoveEventListener;
};

export type Shared_CookieGateDemoFakeBrowser_Navigator_GlobalPrivacyControl = boolean;

export type Shared_CookieGateDemoFakeBrowser_Navigator = {
  globalPrivacyControl: Shared_CookieGateDemoFakeBrowser_Navigator_GlobalPrivacyControl;
};

export type Shared_CookieGateDemoFakeBrowser_Fetch = Shared_CookieGateDemoFakeSpy;

export type Shared_CookieGateDemoFakeBrowser_LocalStorage_GetItem = Shared_CookieGateDemoFakeSpy;

export type Shared_CookieGateDemoFakeBrowser_LocalStorage_SetItem = Shared_CookieGateDemoFakeSpy;

export type Shared_CookieGateDemoFakeBrowser_LocalStorage_RemoveItem = Shared_CookieGateDemoFakeSpy;

export type Shared_CookieGateDemoFakeBrowser_LocalStorage = {
  getItem: Shared_CookieGateDemoFakeBrowser_LocalStorage_GetItem;
  setItem: Shared_CookieGateDemoFakeBrowser_LocalStorage_SetItem;
  removeItem: Shared_CookieGateDemoFakeBrowser_LocalStorage_RemoveItem;
};

export type Shared_CookieGateDemoFakeBrowser_MatchMedia = () => Shared_CookieGateDemoFakeMediaQuery;

export type Shared_CookieGateDemoFakeBrowser_MutationObserver = Shared_CookieGateDemoFakeSpy;

export type Shared_CookieGateDemoFakeBrowser_CookieGate = Shared_CookieGateDemoFakeApi | undefined;

export type Shared_CookieGateDemoFakeBrowser = {
  observers: Shared_CookieGateDemoFakeBrowser_Observers;
  mediaListeners: Shared_CookieGateDemoFakeBrowser_MediaListeners;
  darkScheme: Shared_CookieGateDemoFakeBrowser_DarkScheme;
  document: Shared_CookieGateDemoFakeBrowser_Document;
  navigator: Shared_CookieGateDemoFakeBrowser_Navigator;
  fetch: Shared_CookieGateDemoFakeBrowser_Fetch;
  localStorage: Shared_CookieGateDemoFakeBrowser_LocalStorage;
  matchMedia: Shared_CookieGateDemoFakeBrowser_MatchMedia;
  MutationObserver: Shared_CookieGateDemoFakeBrowser_MutationObserver;
  CookieGate: Shared_CookieGateDemoFakeBrowser_CookieGate;
};

/**
 * Shared - Cookie Gate Demo Fake Media Query.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateDemoFakeMediaQuery_Matches = boolean;

export type Shared_CookieGateDemoFakeMediaQuery_AddEventListener = (type: string, listener: () => void) => void;

export type Shared_CookieGateDemoFakeMediaQuery = {
  matches: Shared_CookieGateDemoFakeMediaQuery_Matches;
  addEventListener: Shared_CookieGateDemoFakeMediaQuery_AddEventListener;
};

/**
 * Shared - Cookie Gate Demo Fake Spy.
 *
 * @since 0.65.0
 */
export type Shared_CookieGateDemoFakeSpy_Mock_Calls = unknown[][];

export type Shared_CookieGateDemoFakeSpy_Mock = {
  calls: Shared_CookieGateDemoFakeSpy_Mock_Calls;
};

export type Shared_CookieGateDemoFakeSpy = {
  mock: Shared_CookieGateDemoFakeSpy_Mock;
};

/**
 * Shared - Analytics Consent Fake Listener.
 *
 * @since 0.65.0
 */
export type Shared_AnalyticsConsentFakeListener_Type = string;

export type Shared_AnalyticsConsentFakeListener_Listener = () => void;

export type Shared_AnalyticsConsentFakeListener = {
  type: Shared_AnalyticsConsentFakeListener_Type;
  listener: Shared_AnalyticsConsentFakeListener_Listener;
};

/**
 * Shared - Analytics Consent Fake Script.
 *
 * @since 0.65.0
 */
export type Shared_AnalyticsConsentFakeScript_TagName = string;

export type Shared_AnalyticsConsentFakeScript_Src = string;

export type Shared_AnalyticsConsentFakeScript_Async = boolean;

export type Shared_AnalyticsConsentFakeScript_Text = string;

export type Shared_AnalyticsConsentFakeScript_Listeners = Shared_AnalyticsConsentFakeListener[];

export type Shared_AnalyticsConsentFakeScript_AddEventListener = (this: Shared_AnalyticsConsentFakeScript, type: string, listener: () => void) => void;

export type Shared_AnalyticsConsentFakeScript = {
  tagName: Shared_AnalyticsConsentFakeScript_TagName;
  src: Shared_AnalyticsConsentFakeScript_Src;
  async: Shared_AnalyticsConsentFakeScript_Async;
  text: Shared_AnalyticsConsentFakeScript_Text;
  listeners: Shared_AnalyticsConsentFakeScript_Listeners;
  addEventListener: Shared_AnalyticsConsentFakeScript_AddEventListener;
};

/**
 * Shared - Analytics Consent Fake Gate Listener.
 *
 * @since 0.65.0
 */
export type Shared_AnalyticsConsentFakeGateListener_Tag = string;

export type Shared_AnalyticsConsentFakeGateListener_Start = () => () => void;

export type Shared_AnalyticsConsentFakeGateListener_Active = boolean;

export type Shared_AnalyticsConsentFakeGateListener_Stop = (() => void) | undefined;

export type Shared_AnalyticsConsentFakeGateListener = {
  tag: Shared_AnalyticsConsentFakeGateListener_Tag;
  start: Shared_AnalyticsConsentFakeGateListener_Start;
  active: Shared_AnalyticsConsentFakeGateListener_Active;
  stop: Shared_AnalyticsConsentFakeGateListener_Stop;
};

/**
 * Shared - Analytics Consent Fake Gate.
 *
 * @since 0.65.0
 */
export type Shared_AnalyticsConsentFakeGate_Granted = Record<string, boolean>;

export type Shared_AnalyticsConsentFakeGate_Listeners = Shared_AnalyticsConsentFakeGateListener[];

export type Shared_AnalyticsConsentFakeGate_OnConsent = (this: Shared_AnalyticsConsentFakeGate, tag: string, start: Shared_AnalyticsConsentFakeGateListener_Start) => void;

export type Shared_AnalyticsConsentFakeGate_HasConsent = (this: Shared_AnalyticsConsentFakeGate, tag: string) => boolean;

export type Shared_AnalyticsConsentFakeGate_Notify = (this: Shared_AnalyticsConsentFakeGate) => void;

export type Shared_AnalyticsConsentFakeGate_Set = (this: Shared_AnalyticsConsentFakeGate, tag: string, value: boolean) => void;

export type Shared_AnalyticsConsentFakeGate = {
  granted: Shared_AnalyticsConsentFakeGate_Granted;
  listeners: Shared_AnalyticsConsentFakeGate_Listeners;
  onConsent: Shared_AnalyticsConsentFakeGate_OnConsent;
  hasConsent: Shared_AnalyticsConsentFakeGate_HasConsent;
  notify: Shared_AnalyticsConsentFakeGate_Notify;
  set: Shared_AnalyticsConsentFakeGate_Set;
};

/**
 * Shared - Analytics Consent Fake Browser.
 *
 * @since 0.65.0
 */
export type Shared_AnalyticsConsentFakeBrowser_CookieGate = Shared_AnalyticsConsentFakeGate;

export type Shared_AnalyticsConsentFakeBrowser_Calls = unknown[][];

export type Shared_AnalyticsConsentFakeBrowser_Scripts = Shared_AnalyticsConsentFakeScript[];

export type Shared_AnalyticsConsentFakeBrowser_Timers = (() => void)[];

export type Shared_AnalyticsConsentFakeBrowser_WindowListeners = Shared_AnalyticsConsentFakeListener[];

export type Shared_AnalyticsConsentFakeBrowser_DocumentListeners = Shared_AnalyticsConsentFakeListener[];

export type Shared_AnalyticsConsentFakeBrowser_Location_Hostname = string;

export type Shared_AnalyticsConsentFakeBrowser_Location_Href = string;

export type Shared_AnalyticsConsentFakeBrowser_Location = {
  hostname: Shared_AnalyticsConsentFakeBrowser_Location_Hostname;
  href: Shared_AnalyticsConsentFakeBrowser_Location_Href;
};

export type Shared_AnalyticsConsentFakeBrowser_Document_ReadyState = string;

export type Shared_AnalyticsConsentFakeBrowser_Document_Title = string;

export type Shared_AnalyticsConsentFakeBrowser_Document_CookieWrites = string[];

export type Shared_AnalyticsConsentFakeBrowser_Document_Cookie = string;

export type Shared_AnalyticsConsentFakeBrowser_Document_CreateElement = (tagName: string) => Shared_AnalyticsConsentFakeScript;

export type Shared_AnalyticsConsentFakeBrowser_Document_Head_AppendChild = (script: Shared_AnalyticsConsentFakeScript) => Shared_AnalyticsConsentFakeScript;

export type Shared_AnalyticsConsentFakeBrowser_Document_Head = {
  appendChild: Shared_AnalyticsConsentFakeBrowser_Document_Head_AppendChild;
};

export type Shared_AnalyticsConsentFakeBrowser_Document_AddEventListener = (type: string, listener: () => void) => void;

export type Shared_AnalyticsConsentFakeBrowser_Document = {
  readyState: Shared_AnalyticsConsentFakeBrowser_Document_ReadyState;
  title: Shared_AnalyticsConsentFakeBrowser_Document_Title;
  cookieWrites: Shared_AnalyticsConsentFakeBrowser_Document_CookieWrites;
  cookie: Shared_AnalyticsConsentFakeBrowser_Document_Cookie;
  createElement: Shared_AnalyticsConsentFakeBrowser_Document_CreateElement;
  head: Shared_AnalyticsConsentFakeBrowser_Document_Head;
  addEventListener: Shared_AnalyticsConsentFakeBrowser_Document_AddEventListener;
};

export type Shared_AnalyticsConsentFakeBrowser_AddEventListener = (type: string, listener: () => void) => void;

export type Shared_AnalyticsConsentFakeBrowser_SetTimeout = (callback: () => void) => number;

export type Shared_AnalyticsConsentFakeBrowser = {
  CookieGate: Shared_AnalyticsConsentFakeBrowser_CookieGate;
  calls: Shared_AnalyticsConsentFakeBrowser_Calls;
  scripts: Shared_AnalyticsConsentFakeBrowser_Scripts;
  timers: Shared_AnalyticsConsentFakeBrowser_Timers;
  windowListeners: Shared_AnalyticsConsentFakeBrowser_WindowListeners;
  documentListeners: Shared_AnalyticsConsentFakeBrowser_DocumentListeners;
  location: Shared_AnalyticsConsentFakeBrowser_Location;
  document: Shared_AnalyticsConsentFakeBrowser_Document;
  addEventListener: Shared_AnalyticsConsentFakeBrowser_AddEventListener;
  setTimeout: Shared_AnalyticsConsentFakeBrowser_SetTimeout;
};

/**
 * Shared - Font Weight.
 *
 * @since 0.70.0
 */
export type Shared_FontWeight = number;

/**
 * Shared - Font Weights.
 *
 * @since 0.70.0
 */
export type Shared_FontWeights = Shared_FontWeight[];

/**
 * Shared - Font Family Request.
 *
 * @since 0.70.0
 */
export type Shared_FontFamilyRequest_Name = string;

export type Shared_FontFamilyRequest_Weights = Shared_FontWeights;

export type Shared_FontFamilyRequest = {
  name: Shared_FontFamilyRequest_Name;
  weights: Shared_FontFamilyRequest_Weights;
};

/**
 * Shared - Google Font Face.
 *
 * @since 0.70.0
 */
export type Shared_GoogleFontFace_Family = string;

export type Shared_GoogleFontFace_Style = string;

export type Shared_GoogleFontFace_Weight = Shared_FontWeight;

export type Shared_GoogleFontFace_Display = string;

export type Shared_GoogleFontFace_Url = string;

export type Shared_GoogleFontFace_UnicodeRange = string;

export type Shared_GoogleFontFace = {
  family: Shared_GoogleFontFace_Family;
  style: Shared_GoogleFontFace_Style;
  weight: Shared_GoogleFontFace_Weight;
  display: Shared_GoogleFontFace_Display;
  url: Shared_GoogleFontFace_Url;
  unicodeRange: Shared_GoogleFontFace_UnicodeRange;
};

/**
 * Shared - Self Hosted Font Face.
 *
 * @since 0.70.0
 */
export type Shared_SelfHostedFontFace_Family = string;

export type Shared_SelfHostedFontFace_Style = string;

export type Shared_SelfHostedFontFace_Weight = Shared_FontWeight;

export type Shared_SelfHostedFontFace_Display = string;

export type Shared_SelfHostedFontFace_UnicodeRange = string;

export type Shared_SelfHostedFontFace_FileName = string;

export type Shared_SelfHostedFontFace = {
  family: Shared_SelfHostedFontFace_Family;
  style: Shared_SelfHostedFontFace_Style;
  weight: Shared_SelfHostedFontFace_Weight;
  display: Shared_SelfHostedFontFace_Display;
  unicodeRange: Shared_SelfHostedFontFace_UnicodeRange;
  fileName: Shared_SelfHostedFontFace_FileName;
};

/**
 * Shared - Self Hosted Font Faces.
 *
 * @since 0.70.0
 */
export type Shared_SelfHostedFontFaces = Shared_SelfHostedFontFace[];

/**
 * Shared - Self Hosted Font Rule.
 *
 * @since 0.70.0
 */
export type Shared_SelfHostedFontRule_Test = RegExp;

export type Shared_SelfHostedFontRule_Include = string[];

export type Shared_SelfHostedFontRule_Type = 'asset/resource';

export type Shared_SelfHostedFontRule_Generator_Filename = string;

export type Shared_SelfHostedFontRule_Generator_Emit = boolean;

export type Shared_SelfHostedFontRule_Generator = {
  filename: Shared_SelfHostedFontRule_Generator_Filename;
  emit: Shared_SelfHostedFontRule_Generator_Emit;
};

export type Shared_SelfHostedFontRule = {
  test: Shared_SelfHostedFontRule_Test;
  include: Shared_SelfHostedFontRule_Include;
  type: Shared_SelfHostedFontRule_Type;
  generator: Shared_SelfHostedFontRule_Generator;
};
