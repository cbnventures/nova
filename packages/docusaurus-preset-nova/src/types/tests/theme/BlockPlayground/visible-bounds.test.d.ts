import type {
  Shared_BlockPlaygroundPaintExtents,
  Shared_BlockPlaygroundVisibleCrop,
} from '../../../shared.d.ts';

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Paint Extents - Counts The Outline And Its Offset.
 *
 * @since 0.50.0
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputePaintExtents_CountsTheOutlineAndItsOffset_Result = Shared_BlockPlaygroundPaintExtents;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Paint Extents - Grows By The Largest Outer Shadow And Skips Inset Shadows.
 *
 * @since 0.50.0
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputePaintExtents_GrowsByTheLargestOuterShadowAndSkipsInsetShadows_Result = Shared_BlockPlaygroundPaintExtents;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Paint Extents - Ignores Outline Sizes It Cannot Read.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputePaintExtents_IgnoresOutlineSizesItCannotRead_Result = Shared_BlockPlaygroundPaintExtents;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Paint Extents - Reads A Shadow With Only Offsets As Having No Blur Or Spread.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputePaintExtents_ReadsAShadowWithOnlyOffsetsAsHavingNoBlurOrSpread_Result = Shared_BlockPlaygroundPaintExtents;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Paint Extents - Treats Empty Shadow And Outline Values As No Extra Paint.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputePaintExtents_TreatsEmptyShadowAndOutlineValuesAsNoExtraPaint_Result = Shared_BlockPlaygroundPaintExtents;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Visible Crop - Crops To The Visible Content.
 *
 * @since 0.50.0
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputeVisibleCrop_CropsToTheVisibleContent_Result = Shared_BlockPlaygroundVisibleCrop;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Visible Crop - Grows Past The Allowance When A Shadow Reaches Above The Content.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputeVisibleCrop_GrowsPastTheAllowanceWhenAShadowReachesAboveTheContent_Result = Shared_BlockPlaygroundVisibleCrop;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Visible Crop - Keeps Shadows That Reach Past The Content.
 *
 * @since 0.50.0
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputeVisibleCrop_KeepsShadowsThatReachPastTheContent_Result = Shared_BlockPlaygroundVisibleCrop;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Visible Crop - Keeps The Full Height When Nothing Is Visible.
 *
 * @since 0.50.0
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputeVisibleCrop_KeepsTheFullHeightWhenNothingIsVisible_Result = Shared_BlockPlaygroundVisibleCrop;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Compute Visible Crop - Keeps The Full Height When The Visible Edges Have No Height.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_ComputeVisibleCrop_KeepsTheFullHeightWhenTheVisibleEdgesHaveNoHeight_Result = Shared_BlockPlaygroundVisibleCrop;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Has Visible Box - Counts A Background Color That Differs From The Canvas.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_HasVisibleBox_CountsABackgroundColorThatDiffersFromTheCanvas_Result = boolean;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Has Visible Box - Counts A Background Image.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_HasVisibleBox_CountsABackgroundImage_Result = boolean;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Has Visible Box - Counts A Box Shadow.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_HasVisibleBox_CountsABoxShadow_Result = boolean;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Has Visible Box - Counts Borders And Shadows.
 *
 * @since 0.50.0
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_HasVisibleBox_CountsBordersAndShadows_Result = boolean;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Has Visible Box - Ignores A Transparent Background And Unset Borders.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_HasVisibleBox_IgnoresATransparentBackgroundAndUnsetBorders_Result = boolean;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Has Visible Box - Ignores The Canvas Background.
 *
 * @since 0.50.0
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_HasVisibleBox_IgnoresTheCanvasBackground_Result = boolean;

/**
 * Tests - Theme - Block Playground - Visible Bounds - Split Top Level - Drops Empty Pieces And Trims The Rest.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_SplitTopLevel_DropsEmptyPiecesAndTrimsTheRest_Result = string[];

/**
 * Tests - Theme - Block Playground - Visible Bounds - Split Top Level - Keeps Separators Inside Parentheses Together.
 *
 * @since 0.56.1
 */
export type Tests_Theme_BlockPlayground_VisibleBounds_SplitTopLevel_KeepsSeparatorsInsideParenthesesTogether_Result = string[];
