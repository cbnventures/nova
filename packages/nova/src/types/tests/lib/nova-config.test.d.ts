import type { vi } from 'vitest';

import type { Runner as LibNovaConfig } from '../../../lib/nova-config.js';

import type {
  Shared_NovaConfig_Entities,
  Shared_NovaConfig_Github,
  Shared_NovaConfig_Github_Features,
  Shared_NovaConfig_Github_Policies,
  Shared_NovaConfig_Github_Policies_MergeMethods,
  Shared_NovaConfig_Github_Topics,
  Shared_NovaConfig_Project,
  Shared_NovaConfig_Project_Name,
  Shared_NovaConfig_Recipes,
  Shared_NovaConfig_Urls,
  Shared_NovaConfig_Workflows,
  Shared_NovaConfigConfig,
  Shared_NovaConfigEntity,
  Shared_NovaConfigWorkflow,
} from '../../shared.d.ts';

import type { Toolkit_Logger_Runner_Customize_Returns } from '../../toolkit/logger.d.ts';

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_OriginalCwd = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - DoesNotErrorForAConfigKeyWorkflowWithNoEnvironmentBlock.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_DoesNotErrorForAConfigKeyWorkflowWithNoEnvironmentBlock_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_DoesNotErrorForAConfigKeyWorkflowWithNoEnvironmentBlock_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_DoesNotErrorForAConfigKeyWorkflowWithNoEnvironmentBlock_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_DoesNotErrorForAConfigKeyWorkflowWithNoEnvironmentBlock_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenABuildAndRuntimeValueDeploysToNoServerBearingTarget.
 *
 * @since 0.41.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenABuildAndRuntimeValueDeploysToNoServerBearingTarget_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenABuildAndRuntimeValueDeploysToNoServerBearingTarget_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenABuildAndRuntimeValueDeploysToNoServerBearingTarget_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenABuildAndRuntimeValueDeploysToNoServerBearingTarget_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAConfigKeyWorkflowHasNoEnvironmentWorkflowsEntry.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAConfigKeyWorkflowHasNoEnvironmentWorkflowsEntry_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAConfigKeyWorkflowHasNoEnvironmentWorkflowsEntry_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAConfigKeyWorkflowHasNoEnvironmentWorkflowsEntry_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAConfigKeyWorkflowHasNoEnvironmentWorkflowsEntry_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenADeployTargetNeedsAnAccountCredentialWithoutAGlobalPrefix.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAccountCredentialWithoutAGlobalPrefix_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAccountCredentialWithoutAGlobalPrefix_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAccountCredentialWithoutAGlobalPrefix_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAccountCredentialWithoutAGlobalPrefix_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenADeployTargetNeedsAnAppCredentialWithoutAnAppPrefix.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAppCredentialWithoutAnAppPrefix_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAppCredentialWithoutAnAppPrefix_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAppCredentialWithoutAnAppPrefix_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenADeployTargetNeedsAnAppCredentialWithoutAnAppPrefix_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAKeyStartsWithItsOwnPrefix.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAKeyStartsWithItsOwnPrefix_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAKeyStartsWithItsOwnPrefix_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAKeyStartsWithItsOwnPrefix_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAKeyStartsWithItsOwnPrefix_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAnAllLocalWorkspaceGroupOmitsItsPrefix.
 *
 * @since 0.22.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAllLocalWorkspaceGroupOmitsItsPrefix_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAllLocalWorkspaceGroupOmitsItsPrefix_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAllLocalWorkspaceGroupOmitsItsPrefix_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAnAppDeclaresARuntimeValueButDeploysToNoServerBearingTarget.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppDeclaresARuntimeValueButDeploysToNoServerBearingTarget_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppDeclaresARuntimeValueButDeploysToNoServerBearingTarget_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppDeclaresARuntimeValueButDeploysToNoServerBearingTarget_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppDeclaresARuntimeValueButDeploysToNoServerBearingTarget_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAnAppGroupOmitsItsPrefix.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppGroupOmitsItsPrefix_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppGroupOmitsItsPrefix_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppGroupOmitsItsPrefix_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppGroupOmitsItsPrefix_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAnAppPathMatchesNoWorkspace.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppPathMatchesNoWorkspace_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppPathMatchesNoWorkspace_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppPathMatchesNoWorkspace_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppPathMatchesNoWorkspace_Loaded = Shared_NovaConfigConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppPathMatchesNoWorkspace_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAnAppValueOmitsTheSecretFlag.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppValueOmitsTheSecretFlag_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppValueOmitsTheSecretFlag_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppValueOmitsTheSecretFlag_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAnAppValueOmitsTheSecretFlag_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAPrefixUsesTheReservedGITHUBNamespace.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAPrefixUsesTheReservedGITHUBNamespace_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAPrefixUsesTheReservedGITHUBNamespace_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAPrefixUsesTheReservedGITHUBNamespace_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAPrefixUsesTheReservedGITHUBNamespace_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAReachListIsNotExactlyBuildAndRuntime.
 *
 * @since 0.41.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAReachListIsNotExactlyBuildAndRuntime_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAReachListIsNotExactlyBuildAndRuntime_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAReachListIsNotExactlyBuildAndRuntime_Serialized = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAReachListIsNotExactlyBuildAndRuntime_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAReachLocalValueDeclaresSecret.
 *
 * @since 0.22.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAReachLocalValueDeclaresSecret_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAReachLocalValueDeclaresSecret_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAReachLocalValueDeclaresSecret_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAResolvedNameBreaksGitHubNameFormat.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAResolvedNameBreaksGitHubNameFormat_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAResolvedNameBreaksGitHubNameFormat_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAResolvedNameBreaksGitHubNameFormat_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAResolvedNameBreaksGitHubNameFormat_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenASecretValueCarriesADefaultValue.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenASecretValueCarriesADefaultValue_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenASecretValueCarriesADefaultValue_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenASecretValueCarriesADefaultValue_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenASecretValueCarriesADefaultValue_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAValueOmitsReach.
 *
 * @since 0.22.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAValueOmitsReach_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAValueOmitsReach_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAValueOmitsReach_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAValueOmitsReach_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenAWorkflowNameMatchesNoConfiguredWorkflow.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAWorkflowNameMatchesNoConfiguredWorkflow_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAWorkflowNameMatchesNoConfiguredWorkflow_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAWorkflowNameMatchesNoConfiguredWorkflow_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenAWorkflowNameMatchesNoConfiguredWorkflow_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenPrefixesUseInvalidShapes.
 *
 * @since 0.39.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenPrefixesUseInvalidShapes_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenPrefixesUseInvalidShapes_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenPrefixesUseInvalidShapes_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenPrefixesUseInvalidShapes_Serialized = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenPrefixesUseInvalidShapes_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenSampleValuesUseAnInvalidShape.
 *
 * @since 0.53.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenSampleValuesUseAnInvalidShape_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenSampleValuesUseAnInvalidShape_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenSampleValuesUseAnInvalidShape_Serialized = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenSampleValuesUseAnInvalidShape_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenTwoFormatValidKeysInOneNamespaceCollideExactly.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoFormatValidKeysInOneNamespaceCollideExactly_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoFormatValidKeysInOneNamespaceCollideExactly_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoFormatValidKeysInOneNamespaceCollideExactly_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoFormatValidKeysInOneNamespaceCollideExactly_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenTwoKeysInOneNamespaceCollideCaseFolded.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoKeysInOneNamespaceCollideCaseFolded_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoKeysInOneNamespaceCollideCaseFolded_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoKeysInOneNamespaceCollideCaseFolded_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoKeysInOneNamespaceCollideCaseFolded_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenTwoPrefixesOverlap.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoPrefixesOverlap_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoPrefixesOverlap_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoPrefixesOverlap_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoPrefixesOverlap_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ErrorsWhenTwoWorkflowsShareTheReferencedName.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoWorkflowsShareTheReferencedName_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoWorkflowsShareTheReferencedName_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoWorkflowsShareTheReferencedName_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ErrorsWhenTwoWorkflowsShareTheReferencedName_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - IgnoresLegacyEnvironmentGlobalAndAppsKeys.
 *
 * @since 0.22.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_IgnoresLegacyEnvironmentGlobalAndAppsKeys_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_IgnoresLegacyEnvironmentGlobalAndAppsKeys_Serialized = string;

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ParsesABuildAndRuntimeReachListInEitherOrder.
 *
 * @since 0.41.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesABuildAndRuntimeReachListInEitherOrder_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesABuildAndRuntimeReachListInEitherOrder_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesABuildAndRuntimeReachListInEitherOrder_Serialized = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesABuildAndRuntimeReachListInEitherOrder_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ParsesAReachLocalValueWithNoSecret.
 *
 * @since 0.22.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesAReachLocalValueWithNoSecret_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesAReachLocalValueWithNoSecret_Serialized = string;

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ParsesARootWorkspaceDeclaredWithNoVariables.
 *
 * @since 0.22.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesARootWorkspaceDeclaredWithNoVariables_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesARootWorkspaceDeclaredWithNoVariables_Serialized = string;

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ParsesPerProfileSampleValuesOnWorkspaceValues.
 *
 * @since 0.53.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesPerProfileSampleValuesOnWorkspaceValues_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesPerProfileSampleValuesOnWorkspaceValues_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesPerProfileSampleValuesOnWorkspaceValues_Serialized = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesPerProfileSampleValuesOnWorkspaceValues_Messages = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - ParsesValidPrefixShapes.
 *
 * @since 0.39.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesValidPrefixShapes_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesValidPrefixShapes_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesValidPrefixShapes_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_ParsesValidPrefixShapes_Serialized = string;

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - WarnsWhenABrowserExposedKeyIsMarkedSecret.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenABrowserExposedKeyIsMarkedSecret_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenABrowserExposedKeyIsMarkedSecret_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenABrowserExposedKeyIsMarkedSecret_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenABrowserExposedKeyIsMarkedSecret_Warnings = string[];

/**
 * Tests - Lib - Nova Config - ParseEnvironmentViaLoad - WarnsWhenAManagedKeyUsesTheOldCloudflareDeployTokenName.
 *
 * @since 0.57.0
 */
export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenAManagedKeyUsesTheOldCloudflareDeployTokenName_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenAManagedKeyUsesTheOldCloudflareDeployTokenName_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenAManagedKeyUsesTheOldCloudflareDeployTokenName_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseEnvironmentViaLoad_WarnsWhenAManagedKeyUsesTheOldCloudflareDeployTokenName_Warnings = string[];

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_OriginalCwd = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - AcceptsValidOwnerAndRepoWithHyphensDotsAndUnderscores.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_AcceptsValidOwnerAndRepoWithHyphensDotsAndUnderscores_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_AcceptsValidOwnerAndRepoWithHyphensDotsAndUnderscores_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_AcceptsValidOwnerAndRepoWithHyphensDotsAndUnderscores_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_AcceptsValidOwnerAndRepoWithHyphensDotsAndUnderscores_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_AcceptsValidOwnerAndRepoWithHyphensDotsAndUnderscores_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_AcceptsValidOwnerAndRepoWithHyphensDotsAndUnderscores_LoadedGithub = Shared_NovaConfig_Github | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - DropsMalformedFieldValuesAndKeepsValidOnes.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_DropsMalformedFieldValuesAndKeepsValidOnes_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_DropsMalformedFieldValuesAndKeepsValidOnes_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_DropsMalformedFieldValuesAndKeepsValidOnes_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_DropsMalformedFieldValuesAndKeepsValidOnes_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_DropsMalformedFieldValuesAndKeepsValidOnes_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_DropsMalformedFieldValuesAndKeepsValidOnes_LoadedGithub = Shared_NovaConfig_Github | undefined;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_DropsMalformedFieldValuesAndKeepsValidOnes_LoadedFeatures = Shared_NovaConfig_Github_Features | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - IgnoresStaleUrlsGithubFieldSilently.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_IgnoresStaleUrlsGithubFieldSilently_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_IgnoresStaleUrlsGithubFieldSilently_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_IgnoresStaleUrlsGithubFieldSilently_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_IgnoresStaleUrlsGithubFieldSilently_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_IgnoresStaleUrlsGithubFieldSilently_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_IgnoresStaleUrlsGithubFieldSilently_LoadedUrls = Shared_NovaConfig_Github | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - ParsesFullGithubBlockWithAllFields.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_LoadedGithub = Shared_NovaConfig_Github | undefined;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_LoadedTopics = Shared_NovaConfig_Github_Topics | undefined;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_LoadedFeatures = Shared_NovaConfig_Github_Features | undefined;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_LoadedPolicies = Shared_NovaConfig_Github_Policies | undefined;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesFullGithubBlockWithAllFields_LoadedMergeMethods = Shared_NovaConfig_Github_Policies_MergeMethods | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - ParsesPartialGithubBlockWithMissingOwnerAndRepo.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesPartialGithubBlockWithMissingOwnerAndRepo_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesPartialGithubBlockWithMissingOwnerAndRepo_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesPartialGithubBlockWithMissingOwnerAndRepo_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesPartialGithubBlockWithMissingOwnerAndRepo_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesPartialGithubBlockWithMissingOwnerAndRepo_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesPartialGithubBlockWithMissingOwnerAndRepo_LoadedGithub = Shared_NovaConfig_Github | undefined;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ParsesPartialGithubBlockWithMissingOwnerAndRepo_LoadedTopics = Shared_NovaConfig_Github_Topics | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - Preserves Explicit Empty Required Status Checks.
 *
 * @since 0.33.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_PreservesExplicitEmptyRequiredStatusChecks_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_PreservesExplicitEmptyRequiredStatusChecks_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_PreservesExplicitEmptyRequiredStatusChecks_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_PreservesExplicitEmptyRequiredStatusChecks_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_PreservesExplicitEmptyRequiredStatusChecks_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_PreservesExplicitEmptyRequiredStatusChecks_LoadedGithub = Shared_NovaConfig_Github | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - RejectsMalformedOwnerWithShellMetacharacters.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedOwnerWithShellMetacharacters_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedOwnerWithShellMetacharacters_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedOwnerWithShellMetacharacters_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedOwnerWithShellMetacharacters_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedOwnerWithShellMetacharacters_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedOwnerWithShellMetacharacters_LoadedGithub = Shared_NovaConfig_Github | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - RejectsMalformedRepoWithPathTraversal.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedRepoWithPathTraversal_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedRepoWithPathTraversal_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedRepoWithPathTraversal_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedRepoWithPathTraversal_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedRepoWithPathTraversal_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_RejectsMalformedRepoWithPathTraversal_LoadedGithub = Shared_NovaConfig_Github | undefined;

/**
 * Tests - Lib - Nova Config - ParseGithubViaLoad - ReturnsUndefinedForMissingGithubBlock.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ReturnsUndefinedForMissingGithubBlock_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ReturnsUndefinedForMissingGithubBlock_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ReturnsUndefinedForMissingGithubBlock_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ReturnsUndefinedForMissingGithubBlock_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseGithubViaLoad_ReturnsUndefinedForMissingGithubBlock_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_OriginalCwd = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - DropsInvalidWorkflowEntriesSilently.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsInvalidWorkflowEntriesSilently_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsInvalidWorkflowEntriesSilently_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsInvalidWorkflowEntriesSilently_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsInvalidWorkflowEntriesSilently_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsInvalidWorkflowEntriesSilently_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsInvalidWorkflowEntriesSilently_LoadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsInvalidWorkflowEntriesSilently_FirstWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - DropsNonStringSettingsValues.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsNonStringSettingsValues_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsNonStringSettingsValues_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsNonStringSettingsValues_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsNonStringSettingsValues_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsNonStringSettingsValues_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsNonStringSettingsValues_LoadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_DropsNonStringSettingsValues_FirstWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - LoadAllowsEmptyTriggersArray.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadAllowsEmptyTriggersArray_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadAllowsEmptyTriggersArray_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadAllowsEmptyTriggersArray_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadAllowsEmptyTriggersArray_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadAllowsEmptyTriggersArray_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadAllowsEmptyTriggersArray_LoadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadAllowsEmptyTriggersArray_FirstWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - LoadOmitsRetiredTopLevelDependsOnField.
 *
 * @since 0.26.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadOmitsRetiredTopLevelDependsOnField_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadOmitsRetiredTopLevelDependsOnField_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadOmitsRetiredTopLevelDependsOnField_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadOmitsRetiredTopLevelDependsOnField_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadOmitsRetiredTopLevelDependsOnField_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadOmitsRetiredTopLevelDependsOnField_LoadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadOmitsRetiredTopLevelDependsOnField_SecondWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - LoadParsesStringAndObjectFormWorkflowTriggers.
 *
 * @since 0.26.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_LoadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_FirstWorkflow = Shared_NovaConfigWorkflow | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadParsesStringAndObjectFormWorkflowTriggers_SecondWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - LoadSkipsWorkflowEntryMissingTriggers.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryMissingTriggers_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryMissingTriggers_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryMissingTriggers_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryMissingTriggers_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryMissingTriggers_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryMissingTriggers_LoadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryMissingTriggers_FirstWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - LoadSkipsWorkflowEntryWithoutSuffix.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryWithoutSuffix_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryWithoutSuffix_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryWithoutSuffix_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryWithoutSuffix_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryWithoutSuffix_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryWithoutSuffix_LoadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_LoadSkipsWorkflowEntryWithoutSuffix_FirstWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - ReturnsUndefinedForNonArrayWorkflows.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_ReturnsUndefinedForNonArrayWorkflows_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_ReturnsUndefinedForNonArrayWorkflows_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_ReturnsUndefinedForNonArrayWorkflows_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_ReturnsUndefinedForNonArrayWorkflows_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_ReturnsUndefinedForNonArrayWorkflows_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

/**
 * Tests - Lib - Nova Config - ParseWorkflowsViaLoad - SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser.
 *
 * @since 0.22.0
 */
export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_ConfigPath = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_ConfigContents = string;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_Reloaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_ReloadedWorkflows = Shared_NovaConfig_Workflows | undefined;

export type Tests_Lib_NovaConfig_ParseWorkflowsViaLoad_SavePreservesWorkflowsWhenTheConfigRoundTripsThroughTheParser_ReloadedWorkflow = Shared_NovaConfigWorkflow | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigAgents.
 *
 * @since 0.20.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_OriginalCwd = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigAgents - ParsesAgentsAndDropsUnknownIds.
 *
 * @since 0.20.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_ParsesAgentsAndDropsUnknownIds_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_ParsesAgentsAndDropsUnknownIds_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_ParsesAgentsAndDropsUnknownIds_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_ParsesAgentsAndDropsUnknownIds_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigAgents_ParsesAgentsAndDropsUnknownIds_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows' | 'ignoreFiles' | 'agents'>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigGithubIssueTemplate.
 *
 * @since 0.20.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_OriginalCwd = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigGithubIssueTemplate - Rejects Invalid And Duplicate Bug Report Fields.
 *
 * @since 0.20.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_RejectsInvalidAndDuplicateBugReportFields_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_RejectsInvalidAndDuplicateBugReportFields_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_RejectsInvalidAndDuplicateBugReportFields_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_RejectsInvalidAndDuplicateBugReportFields_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_RejectsInvalidAndDuplicateBugReportFields_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_RejectsInvalidAndDuplicateBugReportFields_LoadedGithub = Shared_NovaConfig_Github | undefined;

export type Tests_Lib_NovaConfig_SharedNovaConfigGithubIssueTemplate_RejectsInvalidAndDuplicateBugReportFields_Messages = string[];

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_OriginalCwd = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsAllSupportedLicenses.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsAllSupportedLicenses_Licenses = readonly string[];

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsAllSupportedLicenses_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsAllSupportedLicenses_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsAllSupportedLicenses_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsAllSupportedLicenses_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsAllSupportedLicenses_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsAllSupportedLicenses_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsBusinessPronounsValue.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsBusinessPronounsValue_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsBusinessPronounsValue_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsBusinessPronounsValue_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsBusinessPronounsValue_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsBusinessPronounsValue_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsBusinessPronounsValue_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsGitProtocolForRepositoryField.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsGitProtocolForRepositoryField_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsGitProtocolForRepositoryField_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsGitProtocolForRepositoryField_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsGitProtocolForRepositoryField_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsGitProtocolForRepositoryField_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsGitProtocolForRepositoryField_LoadedUrls = Shared_NovaConfig_Urls | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsPrivacyPolicyUrl.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsPrivacyPolicyUrl_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsPrivacyPolicyUrl_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsPrivacyPolicyUrl_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsPrivacyPolicyUrl_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsPrivacyPolicyUrl_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsPrivacyPolicyUrl_LoadedUrls = Shared_NovaConfig_Urls | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsStartingYearAtMinimumBoundary.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsStartingYearAtMinimumBoundary_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsStartingYearAtMinimumBoundary_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsStartingYearAtMinimumBoundary_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsStartingYearAtMinimumBoundary_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsStartingYearAtMinimumBoundary_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsStartingYearAtMinimumBoundary_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsTermsOfUseUrl.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsTermsOfUseUrl_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsTermsOfUseUrl_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsTermsOfUseUrl_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsTermsOfUseUrl_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsTermsOfUseUrl_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsTermsOfUseUrl_LoadedUrls = Shared_NovaConfig_Urls | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsValidLegalNameValue.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLegalNameValue_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLegalNameValue_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLegalNameValue_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLegalNameValue_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLegalNameValue_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLegalNameValue_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsValidLicense.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLicense_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLicense_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLicense_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLicense_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLicense_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidLicense_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsValidPlatformsArray.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPlatformsArray_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPlatformsArray_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPlatformsArray_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPlatformsArray_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPlatformsArray_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPlatformsArray_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsValidPronounsValue.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPronounsValue_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPronounsValue_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPronounsValue_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPronounsValue_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPronounsValue_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidPronounsValue_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadAcceptsValidStartingYear.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidStartingYear_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidStartingYear_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidStartingYear_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidStartingYear_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidStartingYear_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadAcceptsValidStartingYear_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadDropsMalformedEntriesInTheUnifiedRecipesBlock.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadDropsMalformedEntriesInTheUnifiedRecipesBlock_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadDropsMalformedEntriesInTheUnifiedRecipesBlock_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadDropsMalformedEntriesInTheUnifiedRecipesBlock_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadDropsMalformedEntriesInTheUnifiedRecipesBlock_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadDropsMalformedEntriesInTheUnifiedRecipesBlock_Loaded = Pick<Shared_NovaConfigConfig, 'recipes'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadDropsMalformedEntriesInTheUnifiedRecipesBlock_Recipes = Shared_NovaConfig_Recipes | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadFiltersInvalidEmailFormat.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEmailFormat_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEmailFormat_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEmailFormat_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEmailFormat_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEmailFormat_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEmailFormat_LoadedEntities = Shared_NovaConfig_Entities | undefined;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEmailFormat_FirstEntity = Shared_NovaConfigEntity | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadFiltersInvalidEntityRoles.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEntityRoles_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEntityRoles_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEntityRoles_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEntityRoles_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEntityRoles_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEntityRoles_LoadedEntities = Shared_NovaConfig_Entities | undefined;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidEntityRoles_FirstEntity = Shared_NovaConfigEntity | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadFiltersInvalidPlatformEntries.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidPlatformEntries_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidPlatformEntries_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidPlatformEntries_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidPlatformEntries_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidPlatformEntries_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadFiltersInvalidPlatformEntries_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadHandlesNonObjectConfigGracefully.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadHandlesNonObjectConfigGracefully_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadHandlesNonObjectConfigGracefully_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadHandlesNonObjectConfigGracefully_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadHandlesNonObjectConfigGracefully_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadParsesTheUnifiedRecipesBlock.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadParsesTheUnifiedRecipesBlock_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadParsesTheUnifiedRecipesBlock_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadParsesTheUnifiedRecipesBlock_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadParsesTheUnifiedRecipesBlock_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadParsesTheUnifiedRecipesBlock_Loaded = Pick<Shared_NovaConfigConfig, 'recipes'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadParsesTheUnifiedRecipesBlock_Recipes = Shared_NovaConfig_Recipes | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadReadsConfigFromFilesystem.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_ConfigData = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'dockerHub' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_LoadedProject = Shared_NovaConfig_Project | undefined;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReadsConfigFromFilesystem_LoadedProjectName = Shared_NovaConfig_Project_Name | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadRejectsInvalidPrivacyPolicyUrlProtocol.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidPrivacyPolicyUrlProtocol_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidPrivacyPolicyUrlProtocol_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidPrivacyPolicyUrlProtocol_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidPrivacyPolicyUrlProtocol_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidPrivacyPolicyUrlProtocol_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadRejectsInvalidUrlProtocol.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidUrlProtocol_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidUrlProtocol_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidUrlProtocol_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidUrlProtocol_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsInvalidUrlProtocol_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadRejectsWorkspaceWithInvalidPolicyForRole.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidPolicyForRole_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidPolicyForRole_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidPolicyForRole_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidPolicyForRole_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidPolicyForRole_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadRejectsWorkspaceWithInvalidRole.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Debug = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Dev = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Info = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Warn = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Error = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock = {
  debug: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Debug;
  dev: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Dev;
  info: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Info;
  warn: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Warn;
  error: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedLoggerMock_Error;
};

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_LoggerCustomizeSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_LoggerCustomizeReturn = Toolkit_Logger_Runner_Customize_Returns;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_CustomizedWarnCalls = unknown[][];

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithInvalidRole_HasDroppedWorkspaceWarning = boolean;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadRejectsWorkspaceWithMissingPolicy.
 *
 * @since 0.20.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Debug = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Dev = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Info = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Warn = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Error = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock = {
  debug: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Debug;
  dev: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Dev;
  info: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Info;
  warn: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Warn;
  error: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedLoggerMock_Error;
};

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_LoggerCustomizeSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_LoggerCustomizeReturn = Toolkit_Logger_Runner_Customize_Returns;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_CustomizedWarnCalls = unknown[][];

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingPolicy_HasDroppedWorkspaceWarning = boolean;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadRejectsWorkspaceWithMissingRole.
 *
 * @since 0.20.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Debug = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Dev = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Info = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Warn = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Error = ReturnType<typeof vi['fn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock = {
  debug: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Debug;
  dev: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Dev;
  info: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Info;
  warn: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Warn;
  error: Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedLoggerMock_Error;
};

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_LoggerCustomizeSpy = ReturnType<typeof vi['spyOn']>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_LoggerCustomizeReturn = Toolkit_Logger_Runner_Customize_Returns;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_CustomizedWarnCalls = unknown[][];

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadRejectsWorkspaceWithMissingRole_HasDroppedWorkspaceWarning = boolean;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadReturnsEmptyObjectWhenConfigFileIsMissing.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReturnsEmptyObjectWhenConfigFileIsMissing_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReturnsEmptyObjectWhenConfigFileIsMissing_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadReturnsEmptyObjectWhenConfigFileIsMissing_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsEmptyLegalNameValue.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyLegalNameValue_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyLegalNameValue_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyLegalNameValue_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyLegalNameValue_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyLegalNameValue_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyLegalNameValue_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsEmptyStringsFromConfig.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyStringsFromConfig_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyStringsFromConfig_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyStringsFromConfig_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyStringsFromConfig_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyStringsFromConfig_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyStringsFromConfig_LoadedProject = Shared_NovaConfig_Project | undefined;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsEmptyStringsFromConfig_LoadedProjectName = Shared_NovaConfig_Project_Name | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsInvalidLicense.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidLicense_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidLicense_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidLicense_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidLicense_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidLicense_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidLicense_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsInvalidPronounsValue.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidPronounsValue_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidPronounsValue_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidPronounsValue_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidPronounsValue_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidPronounsValue_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsInvalidPronounsValue_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsNonIntegerStartingYear.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonIntegerStartingYear_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonIntegerStartingYear_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonIntegerStartingYear_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonIntegerStartingYear_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonIntegerStartingYear_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonIntegerStartingYear_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsNonNumberStartingYear.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonNumberStartingYear_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonNumberStartingYear_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonNumberStartingYear_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonNumberStartingYear_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonNumberStartingYear_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsNonNumberStartingYear_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsPlatformsWhenAllEntriesAreInvalid.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsPlatformsWhenAllEntriesAreInvalid_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsPlatformsWhenAllEntriesAreInvalid_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsPlatformsWhenAllEntriesAreInvalid_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsPlatformsWhenAllEntriesAreInvalid_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsPlatformsWhenAllEntriesAreInvalid_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsPlatformsWhenAllEntriesAreInvalid_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsStartingYearBelow1970.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsStartingYearBelow1970_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsStartingYearBelow1970_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsStartingYearBelow1970_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsStartingYearBelow1970_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsStartingYearBelow1970_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsStartingYearBelow1970_LoadedProject = Shared_NovaConfig_Project | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - LoadStripsUnknownFieldsFromConfigFile.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsUnknownFieldsFromConfigFile_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsUnknownFieldsFromConfigFile_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsUnknownFieldsFromConfigFile_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsUnknownFieldsFromConfigFile_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsUnknownFieldsFromConfigFile_Loaded = Pick<Shared_NovaConfigConfig, 'project' | 'workspaces' | 'entities' | 'urls' | 'github' | 'workflows'>;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsUnknownFieldsFromConfigFile_LoadedProject = Shared_NovaConfig_Project | undefined;

export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_LoadStripsUnknownFieldsFromConfigFile_LoadedProjectName = Shared_NovaConfig_Project_Name | undefined;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigLoad - RejectsAbsoluteAndParentTraversalWorkspacePathKeys.
 *
 * @since 0.62.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigLoad_RejectsAbsoluteAndParentTraversalWorkspacePathKeys_ProjectDirectory = string;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigReadme.
 *
 * @since 0.29.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_OriginalCwd = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigReadme - Normalizes Profile Content.
 *
 * @since 0.50.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_NormalizesProfileContent_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_NormalizesProfileContent_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_NormalizesProfileContent_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_NormalizesProfileContent_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_NormalizesProfileContent_Loaded = Shared_NovaConfigConfig;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigReadme - Preserves Exact Badge Order.
 *
 * @since 0.29.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_PreservesExactBadgeOrder_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_PreservesExactBadgeOrder_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_PreservesExactBadgeOrder_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_PreservesExactBadgeOrder_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_PreservesExactBadgeOrder_Loaded = Shared_NovaConfigConfig;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigReadme - Rejects Invalid Duplicate And Sourceless Badges.
 *
 * @since 0.29.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidDuplicateAndSourcelessBadges_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidDuplicateAndSourcelessBadges_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidDuplicateAndSourcelessBadges_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidDuplicateAndSourcelessBadges_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidDuplicateAndSourcelessBadges_Loaded = Shared_NovaConfigConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidDuplicateAndSourcelessBadges_Messages = string[];

/**
 * Tests - Lib - Nova Config - SharedNovaConfigReadme - Rejects Invalid Profile Content.
 *
 * @since 0.50.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileContent_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileContent_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileContent_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileContent_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileContent_Loaded = Shared_NovaConfigConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileContent_Messages = string[];

/**
 * Tests - Lib - Nova Config - SharedNovaConfigReadme - Rejects Invalid Profile Paragraphs And Support Values.
 *
 * @since 0.50.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_ConfigPath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_ConfigContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_Loaded = Shared_NovaConfigConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_Messages = string[];

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_EmptyDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_EmptyConfig = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_EmptyLoaded = Shared_NovaConfigConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigReadme_RejectsInvalidProfileParagraphsAndSupportValues_EmptyMessages = string[];

/**
 * Tests - Lib - Nova Config - SharedNovaConfigSetAndSave.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_OriginalCwd = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_TemporaryDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SandboxPrefix = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SandboxRoot = string;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigSetAndSave - SaveSkipsBackupWhenConfigFileIsMissing.
 *
 * @since 0.21.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SaveSkipsBackupWhenConfigFileIsMissing_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SaveSkipsBackupWhenConfigFileIsMissing_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SaveSkipsBackupWhenConfigFileIsMissing_FilePath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SaveSkipsBackupWhenConfigFileIsMissing_FileContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SaveSkipsBackupWhenConfigFileIsMissing_Parsed = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SaveSkipsBackupWhenConfigFileIsMissing_DirectoryEntries = string[];

/**
 * Tests - Lib - Nova Config - SharedNovaConfigSetAndSave - SetAcceptsValidConfigAndSaveWritesFile.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_FilePath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_FileContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_Parsed = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_ParsedProject = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_ParsedProjectName = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidConfigAndSaveWritesFile_ParsedProjectDescription = Record<string, unknown>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigSetAndSave - SetAcceptsValidEntitiesConfig.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidEntitiesConfig_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidEntitiesConfig_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidEntitiesConfig_FilePath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidEntitiesConfig_FileContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidEntitiesConfig_Parsed = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidEntitiesConfig_ParsedEntities = Record<string, unknown>[];

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidEntitiesConfig_ParsedFirstEntity = Record<string, unknown>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigSetAndSave - SetAcceptsValidUrlsConfig.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidUrlsConfig_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidUrlsConfig_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidUrlsConfig_FilePath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidUrlsConfig_FileContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidUrlsConfig_Parsed = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidUrlsConfig_ParsedUrls = Record<string, unknown>;

/**
 * Tests - Lib - Nova Config - SharedNovaConfigSetAndSave - SetAcceptsValidWorkspaceConfig.
 *
 * @since 0.13.0
 */
export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_ProjectDirectory = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_Config = LibNovaConfig;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_FilePath = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_FileContents = string;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_Parsed = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_ParsedWorkspaces = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_ParsedRootWorkspace = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_ParsedDocsWorkspace = Record<string, unknown>;

export type Tests_Lib_NovaConfig_SharedNovaConfigSetAndSave_SetAcceptsValidWorkspaceConfig_ParsedNovaWorkspace = Record<string, unknown>;
