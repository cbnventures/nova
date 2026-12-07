import type { vi } from 'vitest';

import type {
  Shared_IntegrationAssetTarget,
  Shared_IntegrationMetadataTarget,
  Shared_IntegrationWorkspace,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Integration - Integration.
 *
 * @since 0.34.0
 */
export type Tests_Lib_Integration_Integration_TemporaryDirectory = string;

export type Tests_Lib_Integration_Integration_TemporaryBase = string;

export type Tests_Lib_Integration_Integration_SandboxRoot = string;

/**
 * Tests - Lib - Integration - Integration - Collects Only Explicit Metadata Fields.
 *
 * @since 0.34.0
 */
export type Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_MetadataDirectory = string;

export type Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_MetadataFile = string;

export type Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_Targets = Shared_IntegrationMetadataTarget[];

/**
 * Tests - Lib - Integration - Integration - Confirm Prompt Counts Only An Explicit Yes.
 *
 * @since 0.59.0
 */
export type Tests_Lib_Integration_Integration_ConfirmPromptCountsOnlyAnExplicitYes_Results = boolean[];

export type Tests_Lib_Integration_Integration_ConfirmPromptCountsOnlyAnExplicitYes_Prompt = string;

/**
 * Tests - Lib - Integration - Integration - Contains Workspaces Inside The Real Repository Root.
 *
 * @since 0.59.0
 */
export type Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_RepositoryRoot = string;

export type Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_InsideWorkspace = Shared_IntegrationWorkspace;

export type Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_RealWorkspace = string;

/**
 * Tests - Lib - Integration - Integration - Orders Positioned Assets By Filename Prefix.
 *
 * @since 0.34.0
 */
export type Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_AssetDirectory = string;

export type Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_TargetDirectory = string;

export type Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_Targets = Shared_IntegrationAssetTarget[];

/**
 * Tests - Lib - Integration - Integration - Prompt Secret Returns Undefined When Empty Or Cancelled.
 *
 * @since 0.59.0
 */
export type Tests_Lib_Integration_Integration_PromptSecretReturnsUndefinedWhenEmptyOrCancelled_Results = (string | undefined)[];

export type Tests_Lib_Integration_Integration_PromptSecretReturnsUndefinedWhenEmptyOrCancelled_Prompt = string;

/**
 * Tests - Lib - Integration - Integration - Reads One Exact Dotenv Value.
 *
 * @since 0.34.0
 */
export type Tests_Lib_Integration_Integration_ReadsOneExactDotenvValue_DotenvFile = string;

export type Tests_Lib_Integration_Integration_ReadsOneExactDotenvValue_Token = string | undefined;

/**
 * Tests - Lib - Integration - Integration - Refuses A Workspace That Is The Repository Root.
 *
 * @since 0.59.0
 */
export type Tests_Lib_Integration_Integration_RefusesAWorkspaceThatIsTheRepositoryRoot_RepositoryRoot = string;

/**
 * Tests - Lib - Integration - Integration - Rejects Non Interactive Mutation Without Confirmation.
 *
 * @since 0.34.0
 */
export type Tests_Lib_Integration_Integration_RejectsNonInteractiveMutationWithoutConfirmation_Confirmation = Promise<boolean>;

/**
 * Tests - Lib - Integration - Integration - Trims And Deduplicates Comma Separated Values.
 *
 * @since 0.34.0
 */
export type Tests_Lib_Integration_Integration_TrimsAndDeduplicatesCommaSeparatedValues_Result = string[] | undefined;

/**
 * Tests - Lib - Integration - Prompts.
 *
 * @since 0.59.0
 */
export type Tests_Lib_Integration_Prompts_MockModule_Default = ReturnType<typeof vi['fn']>;

export type Tests_Lib_Integration_Prompts_MockModule = Readonly<{
  default: Tests_Lib_Integration_Prompts_MockModule_Default;
}>;
