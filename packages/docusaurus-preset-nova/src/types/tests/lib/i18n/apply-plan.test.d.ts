import type { TranslationFileContent } from '@docusaurus/types';

import type {
  Shared_I18nApplyResult,
  Shared_I18nConfirm,
  Shared_I18nPlan,
} from '../../../shared.d.ts';

/**
 * Tests - Lib - I18n - Apply Plan.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_TempDirs = string[];

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - BlocksANonInteractiveOrphanRunAndWritesNothing.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_BlocksANonInteractiveOrphanRunAndWritesNothing_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_BlocksANonInteractiveOrphanRunAndWritesNothing_CodePath = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_BlocksANonInteractiveOrphanRunAndWritesNothing_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_BlocksANonInteractiveOrphanRunAndWritesNothing_Result = Shared_I18nApplyResult;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_BlocksANonInteractiveOrphanRunAndWritesNothing_Raw = string;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - CancelsTheEntireRunWithoutWriting.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_CancelsTheEntireRunWithoutWriting_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_CancelsTheEntireRunWithoutWriting_CodePath = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_CancelsTheEntireRunWithoutWriting_Confirm = Shared_I18nConfirm;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_CancelsTheEntireRunWithoutWriting_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_CancelsTheEntireRunWithoutWriting_Result = Shared_I18nApplyResult;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_CancelsTheEntireRunWithoutWriting_Exists = boolean;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - DeletesOrphansOnAnInteractiveConfirm.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansOnAnInteractiveConfirm_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansOnAnInteractiveConfirm_CodePath = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansOnAnInteractiveConfirm_Confirm = Shared_I18nConfirm;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansOnAnInteractiveConfirm_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansOnAnInteractiveConfirm_Exists = boolean;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - DeletesOrphansWhenDeleteDefunctIsSet.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansWhenDeleteDefunctIsSet_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansWhenDeleteDefunctIsSet_CodePath = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansWhenDeleteDefunctIsSet_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_DeletesOrphansWhenDeleteDefunctIsSet_Result = Shared_I18nApplyResult;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - KeepsOrphansOnAnInteractiveDecline.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_KeepsOrphansOnAnInteractiveDecline_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_KeepsOrphansOnAnInteractiveDecline_CodePath = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_KeepsOrphansOnAnInteractiveDecline_Confirm = Shared_I18nConfirm;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_KeepsOrphansOnAnInteractiveDecline_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_KeepsOrphansOnAnInteractiveDecline_Raw = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_KeepsOrphansOnAnInteractiveDecline_Parsed = TranslationFileContent;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - RemovesAFileThatEmptiesOut.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_RemovesAFileThatEmptiesOut_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_RemovesAFileThatEmptiesOut_CodePath = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_RemovesAFileThatEmptiesOut_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_RemovesAFileThatEmptiesOut_Result = Shared_I18nApplyResult;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_RemovesAFileThatEmptiesOut_Exists = boolean;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - SkipsAllWritesOnADryRun.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_SkipsAllWritesOnADryRun_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_SkipsAllWritesOnADryRun_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_SkipsAllWritesOnADryRun_Raw = string;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanApply - WritesReconciledContentWithTwoSpaceIndentAndTrailingNewline.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_WritesReconciledContentWithTwoSpaceIndentAndTrailingNewline_Dir = string;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_WritesReconciledContentWithTwoSpaceIndentAndTrailingNewline_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_WritesReconciledContentWithTwoSpaceIndentAndTrailingNewline_Result = Shared_I18nApplyResult;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanApply_WritesReconciledContentWithTwoSpaceIndentAndTrailingNewline_Raw = string;

/**
 * Tests - Lib - I18n - Apply Plan - ApplyPlanBuild - ReconcilesCodeAndAreaFilesForALocale.
 *
 * @since 0.21.0
 */
export type Tests_Lib_I18n_ApplyPlan_ApplyPlanBuild_ReconcilesCodeAndAreaFilesForALocale_Plan = Shared_I18nPlan;

export type Tests_Lib_I18n_ApplyPlan_ApplyPlanBuild_ReconcilesCodeAndAreaFilesForALocale_Scopes = string[];
