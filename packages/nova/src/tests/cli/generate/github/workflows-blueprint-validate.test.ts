import { strictEqual } from 'node:assert/strict';

import { describe, it } from 'vitest';

import { Runner as Validator } from '../../../../cli/generate/github/workflows-blueprint-validate.js';

import type {
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_Environment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_Environment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcyclicDiamondDependsOnGraphPasses_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcyclicDiamondDependsOnGraphPasses_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcyclicDiamondDependsOnGraphPasses_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_BareStringPushTriggerIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_BareStringPushTriggerIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_BareStringPushTriggerIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CircularDependsOnReferencesAreFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CircularDependsOnReferencesAreFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CircularDependsOnReferencesAreFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CleanConfigProducesNoDiagnosticsAndKeepsAllWorkflows_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CleanConfigProducesNoDiagnosticsAndKeepsAllWorkflows_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CleanConfigProducesNoDiagnosticsAndKeepsAllWorkflows_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_BoundaryRawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_BoundaryResult,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerFileArtifactIsFlagged_Artifacts,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerFileArtifactIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerFileArtifactIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerIdentityMustBeTargetLocal_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerIdentityMustBeTargetLocal_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerPlatformsAreValidated_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerPlatformsAreValidated_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CrossWorkflowDestinationCollisionIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CrossWorkflowDestinationCollisionIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CrossWorkflowDestinationCollisionIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DependsOnReferenceThatDoesNotExistIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DependsOnReferenceThatDoesNotExistIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DependsOnReferenceThatDoesNotExistIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldNeedsMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldNeedsMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldSettingsMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldSettingsMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldTypeMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldTypeMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldWorkingDirMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldWorkingDirMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DestinationCollisionIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DestinationCollisionIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DestinationCollisionIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubConfigIsRequired_OverLimitResult,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubConfigIsRequired_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubConfigIsRequired_WithinLimitResult,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_CoordinateResult,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_CoordinateWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_DockerHub,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_OverviewResult,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_OverviewWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DuplicateWorkflowKeyIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DuplicateWorkflowKeyIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DuplicateWorkflowKeyIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsADeprecatedRunnerLabel_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsADeprecatedRunnerLabel_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsALatestRunnerLabel_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsALatestRunnerLabel_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAMissingRunsOnValue_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAMissingRunsOnValue_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAnUnknownRunnerLabel_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAnUnknownRunnerLabel_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAPreviewRunnerLabel_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAPreviewRunnerLabel_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_Environment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Environment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Messages,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_Environment,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionDestinationCollisionIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionDestinationCollisionIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionDestinationCollisionIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionMissingLiteralSettingsAreFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionMissingLiteralSettingsAreFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionMissingLiteralSettingsAreFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_InvalidExecutionSettingsAreFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_InvalidExecutionSettingsAreFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_InvalidExecutionSettingsAreFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingLiteralIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingLiteralIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingLiteralIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingSuffixIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingSuffixIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingSuffixIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingTriggersIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingTriggersIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingTriggersIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MultipleContainerDeliverablesAreFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MultipleContainerDeliverablesAreFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ObjectFormTriggersPass_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ObjectFormTriggersPass_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ObjectFormTriggersPass_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_ValidRawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_ValidResult,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_ValidWorkspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerObjectWithoutBranchesIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerObjectWithoutBranchesIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerObjectWithoutBranchesIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithAnEmptyBranchesArrayIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithAnEmptyBranchesArrayIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithAnEmptyBranchesArrayIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithInvalidPathsIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithInvalidPathsIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithInvalidPathsIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RequiresAnAvailableRunnerLabelForEachContainerPlatform_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RequiresAnAvailableRunnerLabelForEachContainerPlatform_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RootBuildScopeIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RootBuildScopeIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ScheduleDailyAndMonthlyTriggersPass_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ScheduleDailyAndMonthlyTriggersPass_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ScheduleDailyAndMonthlyTriggersPass_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetCollisionIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetCollisionIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetCollisionIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetViolationIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetViolationIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetViolationIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerOnAnIssueTemplateIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerOnAnIssueTemplateIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerOnAnIssueTemplateIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerWithInvalidTagsIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerWithInvalidTagsIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerWithInvalidTagsIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TargetTypeNotBuildableIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TargetTypeNotBuildableIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TargetTypeNotBuildableIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TriggerNotValidForTemplateIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TriggerNotValidForTemplateIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TriggerNotValidForTemplateIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownArtifactIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownArtifactIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownArtifactIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownTemplateIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownTemplateIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownTemplateIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredScopeIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredScopeIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredScopeIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredWorkingDirIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredWorkingDirIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredWorkingDirIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WarnsWhenStepTimeoutsAreClamped_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WarnsWhenStepTimeoutsAreClamped_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WarnsWhenStepTimeoutsAreClamped_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldDependsOnMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldDependsOnMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldScopesMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldScopesMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSettingsMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSettingsMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSuffixMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSuffixMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldTargetsMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldTargetsMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithAValidDependsOnPasses_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithAValidDependsOnPasses_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithAValidDependsOnPasses_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithoutDependsOnIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithoutDependsOnIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithoutDependsOnIsFlagged_Workspaces,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkspaceDotenvMigrationHintIsFlagged_RawWorkflows,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkspaceDotenvMigrationHintIsFlagged_Result,
  Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkspaceDotenvMigrationHintIsFlagged_Workspaces,
} from '../../../../types/tests/cli/generate/github/workflows-blueprint-validate.test.d.ts';

/**
 * Tests - CLI - Generate - GitHub - Workflows Blueprint Validate - Validate.
 *
 * @since 0.21.0
 */
describe('Validator.validate', () => {
  it('accepts deployment environment selection when profiles are enabled', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_Workspaces = {
      './apps/worker': {
        name: 'worker-app',
        role: 'app',
        policy: 'trackable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [
        'release',
        'tag-push',
      ],
      build: ['./apps/worker'],
      deploy: [{
        to: 'cloudflare-workers',
        path: './apps/worker',
      }],
      environmentSelection: {
        versionTags: {
          prerelease: 'staging',
          stable: 'production',
        },
        manual: true,
      },
    }];
    const environment: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_Environment = {
      profiles: {
        enabled: true,
      },
      project: {
        prefix: 'PROJECT_',
      },
    };
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWhenProfilesAreEnabled_Result = Validator.validate(rawWorkflows, workspaces, 'semver', environment);

    strictEqual(result['diagnostics'].length, 0);

    strictEqual(result['workflows'].length, 1);

    return;
  });

  it('accepts deployment environment selection with Cloudflare Pages beside Workers', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_Workspaces = {
      './apps/worker': {
        name: 'worker-app',
        role: 'app',
        policy: 'trackable',
      },
      './apps/website': {
        name: 'website-app',
        role: 'app',
        policy: 'trackable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [
        'release',
        'tag-push',
      ],
      build: [
        './apps/worker',
        './apps/website',
      ],
      deploy: [
        {
          to: 'cloudflare-workers',
          path: './apps/worker',
        },
        {
          to: 'cloudflare-pages',
          path: './apps/website',
        },
      ],
      environmentSelection: {
        versionTags: {
          prerelease: 'staging',
          stable: 'production',
        },
        manual: true,
      },
    }];
    const environment: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_Environment = {
      profiles: {
        enabled: true,
      },
      project: {
        prefix: 'PROJECT_',
      },
      workspaces: {
        './apps/website': {
          prefix: 'WEBSITE_',
        },
      },
    };
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcceptsDeploymentEnvironmentSelectionWithCloudflarePagesBesideWorkers_Result = Validator.validate(rawWorkflows, workspaces, 'semver', environment);

    strictEqual(result['diagnostics'].length, 0);

    strictEqual(result['workflows'].length, 1);

    return;
  });

  it('flags deployment environment selection beside a non-Cloudflare target', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_Workspaces = {
      './apps/website': {
        name: 'website-app',
        role: 'app',
        policy: 'trackable',
      },
      './packages/library': {
        name: 'library-package',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      build: [
        './apps/website',
        './packages/library',
      ],
      deploy: [
        {
          to: 'cloudflare-pages',
          path: './apps/website',
        },
        {
          to: 'npm',
          path: './packages/library',
        },
      ],
      environmentSelection: {
        versionTags: {
          prerelease: 'staging',
          stable: 'production',
        },
        manual: false,
      },
    }];
    const environment: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_Environment = {
      profiles: {
        enabled: true,
      },
    };
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionBesideANonCloudflareTarget_Result = Validator.validate(rawWorkflows, workspaces, 'semver', environment);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('other than Cloudflare Workers or Cloudflare Pages'), true);

    return;
  });

  it('flags deployment environment selection when a deploy credential has no prefix', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Workspaces = {
      './apps/website': {
        name: 'website-app',
        role: 'app',
        policy: 'trackable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      build: ['./apps/website'],
      deploy: [{
        to: 'cloudflare-pages',
        path: './apps/website',
      }],
      environmentSelection: {
        versionTags: {
          prerelease: 'staging',
          stable: 'production',
        },
        manual: false,
      },
    }];
    const environment: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Environment = {
      profiles: {
        enabled: true,
      },
    };
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Result = Validator.validate(rawWorkflows, workspaces, 'semver', environment);
    const messages: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWhenADeployCredentialHasNoPrefix_Messages = result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ');

    strictEqual(result['workflows'].length, 0);

    strictEqual(messages.includes('"CLOUDFLARE_DEPLOY_TOKEN" per profile, but "environment.project.prefix" is not set'), true, `the account credential needs the project prefix; got: ${messages}`);

    strictEqual(messages.includes('"CLOUDFLARE_PROJECT_NAME" per profile, but "environment.workspaces["./apps/website"].prefix" is not set'), true, `the app credential needs the workspace prefix; got: ${messages}`);

    return;
  });

  it('flags deployment environment selection without profiles', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_Workspaces = {
      './apps/worker': {
        name: 'worker-app',
        role: 'app',
        policy: 'trackable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      build: ['./apps/worker'],
      deploy: [{
        to: 'cloudflare-workers',
        path: './apps/worker',
      }],
      environmentSelection: {
        versionTags: {
          prerelease: 'staging',
          stable: 'production',
        },
        manual: false,
      },
    }];
    const environment: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_Environment = {};
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsDeploymentEnvironmentSelectionWithoutProfiles_Result = Validator.validate(rawWorkflows, workspaces, 'semver', environment);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('environment.profiles.enabled is not true'), true);

    return;
  });

  it('clean config produces no diagnostics and keeps all workflows', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CleanConfigProducesNoDiagnosticsAndKeepsAllWorkflows_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CleanConfigProducesNoDiagnosticsAndKeepsAllWorkflows_RawWorkflows = [
      {
        template: 'check-sponsor-gated-issues',
        runsOn: 'ubuntu-24.04',
        name: 'project',
        triggers: ['issues'],
        timeoutMinutes: 30,
      },
      {
        template: 'lock-inactive-issues',
        runsOn: 'ubuntu-24.04',
        name: 'project',
        triggers: ['schedule-weekly'],
      },
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'project',
        triggers: ['release'],
        build: ['./packages/pkg-a'],
        deploy: [{
          to: 'npm',
          path: './packages/pkg-a',
        }],
        with: {},
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CleanConfigProducesNoDiagnosticsAndKeepsAllWorkflows_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['diagnostics'].length, 0);

    strictEqual(result['workflows'].length, 3);

    return;
  });

  it('invalid execution settings are flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_InvalidExecutionSettingsAreFlagged_Workspaces = {
      './packages/pkg': {
        name: 'pkg-package',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_InvalidExecutionSettingsAreFlagged_RawWorkflows = [
      {
        template: 'lock-inactive-issues',
        runsOn: 'ubuntu-latest',
        name: 'runner',
        triggers: ['schedule-weekly'],
      },
      {
        template: 'lock-inactive-issues',
        runsOn: 'ubuntu-24.04',
        name: 'timeout',
        triggers: ['schedule-weekly'],
        timeoutMinutes: 361,
      },
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'step-timeouts',
        triggers: ['release'],
        buildTimeoutMinutes: 0,
        stepTimeoutMinutes: {
          install: 0,
          mystery: 5,
        },
        build: ['./packages/pkg'],
        deploy: [{
          to: 'npm',
          path: './packages/pkg',
          timeoutMinutes: 361,
        }],
      },
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'target-timeout',
        triggers: ['release'],
        build: ['./packages/pkg'],
        deploy: [{
          to: 'npm',
          path: './packages/pkg',
          timeoutMinutes: 361,
        }],
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_InvalidExecutionSettingsAreFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].length, 6);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('Pinned labels are required')), true);
    strictEqual(result['diagnostics'].filter((diagnostic) => diagnostic['message'].includes('whole number from 1 through 360')).length, 4);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('unknown step timeout kind "mystery"')), true);

    return;
  });

  it('flags a missing runsOn value', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAMissingRunsOnValue_RawWorkflows = [{
      template: 'lock-inactive-issues',
      name: 'project',
      triggers: ['schedule-weekly'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAMissingRunsOnValue_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].length, 1);
    strictEqual(result['diagnostics'][0]!['message'], 'Workflow "lock-inactive-issues-project" is missing "runsOn". Run "nova utility configure" to choose a GitHub-hosted runner. Skipping.');

    return;
  });

  it('flags a latest runner label', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsALatestRunnerLabel_RawWorkflows = [{
      template: 'lock-inactive-issues',
      runsOn: 'ubuntu-latest',
      name: 'project',
      triggers: ['schedule-weekly'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsALatestRunnerLabel_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('Pinned labels are required')), true);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('ubuntu-latest')), true);

    return;
  });

  it('flags an unknown runner label', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAnUnknownRunnerLabel_RawWorkflows = [{
      template: 'lock-inactive-issues',
      runsOn: 'ubuntu-99.99',
      name: 'project',
      triggers: ['schedule-weekly'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAnUnknownRunnerLabel_Result = Validator.validate(rawWorkflows, {}, 'semver', {}, {}, undefined, [{
      name: 'Ubuntu 24.04',
      architecture: 'x64',
      labels: ['ubuntu-24.04'],
      status: 'available',
    }]);

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('is not on GitHub\'s runner-images list')), true);

    return;
  });

  it('flags a deprecated runner label', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsADeprecatedRunnerLabel_RawWorkflows = [{
      template: 'lock-inactive-issues',
      runsOn: 'macos-14',
      name: 'project',
      triggers: ['schedule-weekly'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsADeprecatedRunnerLabel_Result = Validator.validate(rawWorkflows, {}, 'semver', {}, {}, undefined, [{
      name: 'macOS 14',
      architecture: 'x64',
      labels: ['macos-14'],
      status: 'deprecated',
    }]);

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('is deprecated')), true);

    return;
  });

  it('flags a preview runner label', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAPreviewRunnerLabel_RawWorkflows = [{
      template: 'lock-inactive-issues',
      runsOn: 'xcode-27',
      name: 'project',
      triggers: ['schedule-weekly'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_FlagsAPreviewRunnerLabel_Result = Validator.validate(rawWorkflows, {}, 'semver', {}, {}, undefined, [{
      name: 'Xcode 27',
      architecture: 'arm64',
      labels: ['xcode-27'],
      status: 'preview',
    }]);

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('is a preview label')), true);

    return;
  });

  it('warns when step timeouts are clamped', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WarnsWhenStepTimeoutsAreClamped_Workspaces = {
      './packages/pkg': {
        name: 'pkg-package',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WarnsWhenStepTimeoutsAreClamped_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      stepTimeoutMinutes: {
        deploy: 30,
      },
      build: ['./packages/pkg'],
      deploy: [{
        to: 'npm',
        path: './packages/pkg',
        timeoutMinutes: 7,
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WarnsWhenStepTimeoutsAreClamped_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 1);
    strictEqual(result['diagnostics'].length, 1);
    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['severity']).join(','), 'warning');
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('shortest job timeout of 7')), true);

    return;
  });

  it('unknown template is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownTemplateIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownTemplateIsFlagged_RawWorkflows = [{
      template: 'not-a-template',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['issues'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownTemplateIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Unknown template "not-a-template"'), true);

    return;
  });

  it('unknown artifact is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownArtifactIsFlagged_Workspaces = {
      './apps/site': {
        name: 'site-app',
        role: 'app',
        policy: 'trackable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownArtifactIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'site',
      triggers: ['release'],
      deploy: [{
        to: 'cloudflare-pages',
        path: './apps/site',
        artifact: 'missing-site',
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnknownArtifactIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('Target artifact "missing-site"')), true);

    return;
  });

  it('missing suffix is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingSuffixIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingSuffixIsFlagged_RawWorkflows = [{
      template: 'check-sponsor-gated-issues',
      runsOn: 'ubuntu-24.04',
      triggers: ['issues'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingSuffixIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('is missing a non-empty "name"'), true);

    return;
  });

  it('missing triggers is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingTriggersIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingTriggersIsFlagged_RawWorkflows = [{
      template: 'check-sponsor-gated-issues',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingTriggersIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('is missing a non-empty "triggers" array'), true);

    return;
  });

  it('trigger not valid for template is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TriggerNotValidForTemplateIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TriggerNotValidForTemplateIsFlagged_RawWorkflows = [{
      template: 'check-sponsor-gated-issues',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TriggerNotValidForTemplateIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('is not valid for template "check-sponsor-gated-issues"'), true);

    return;
  });

  it('bare string push trigger is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_BareStringPushTriggerIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_BareStringPushTriggerIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['push'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_BareStringPushTriggerIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Trigger "push" must use the object form with a non-empty "branches" array'), true);

    return;
  });

  it('push trigger object without branches is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerObjectWithoutBranchesIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerObjectWithoutBranchesIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [{ name: 'push' }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerObjectWithoutBranchesIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Trigger "push" in workflow "publish-project" requires a non-empty "branches" array of strings'), true);

    return;
  });

  it('push trigger with an empty branches array is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithAnEmptyBranchesArrayIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithAnEmptyBranchesArrayIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [{
        name: 'push',
        branches: [],
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithAnEmptyBranchesArrayIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('has an invalid "branches". It must be a non-empty array of strings.'), true);

    return;
  });

  it('push trigger with invalid paths is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithInvalidPathsIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithInvalidPathsIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [{
        name: 'push',
        branches: ['main'],
        paths: [],
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PushTriggerWithInvalidPathsIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('has an invalid "paths". It must be a non-empty array of strings.'), true);

    return;
  });

  it('tag-push trigger on an issue template is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerOnAnIssueTemplateIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerOnAnIssueTemplateIsFlagged_RawWorkflows = [{
      template: 'check-sponsor-gated-issues',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['tag-push'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerOnAnIssueTemplateIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Trigger "tag-push" is not valid for template "check-sponsor-gated-issues"'), true);

    return;
  });

  it('tag push trigger with invalid tags is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerWithInvalidTagsIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerWithInvalidTagsIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [{
        name: 'tag-push',
        tags: [],
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TagPushTriggerWithInvalidTagsIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('has an invalid "tags". It must be a non-empty array of strings.'), true);

    return;
  });

  it('object form triggers pass', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ObjectFormTriggersPass_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ObjectFormTriggersPass_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: [
        {
          name: 'tag-push',
          tags: ['v*'],
        },
        {
          name: 'push',
          branches: ['main'],
          paths: ['packages/**'],
        },
      ],
      build: ['./packages/pkg-a'],
      deploy: [{
        to: 'npm',
        path: './packages/pkg-a',
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ObjectFormTriggersPass_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['diagnostics'].length, 0);

    strictEqual(result['workflows'].length, 1);

    return;
  });

  it('duplicate workflow key is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DuplicateWorkflowKeyIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DuplicateWorkflowKeyIsFlagged_RawWorkflows = [
      {
        template: 'lock-inactive-issues',
        runsOn: 'ubuntu-24.04',
        name: 'project',
        triggers: ['schedule-weekly'],
      },
      {
        template: 'lock-inactive-issues',
        runsOn: 'ubuntu-24.04',
        name: 'project',
        triggers: ['schedule-weekly'],
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DuplicateWorkflowKeyIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 1);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Duplicate workflow "lock-inactive-issues-project"'), true);

    return;
  });

  it('unregistered scope is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredScopeIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredScopeIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      build: ['./packages/missing'],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredScopeIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Scope "./packages/missing" is not a registered workspace'), true);

    return;
  });

  it('root build scope is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RootBuildScopeIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      build: ['./'],
      deploy: [{
        to: 'ghcr',
        path: './',
        with: {
          IMAGE_REPOSITORY: 'nova',
        },
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RootBuildScopeIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('declares "./" in "build"')), true);

    return;
  });

  it('container identity must be target local', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerIdentityMustBeTargetLocal_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'docker-hub',
        path: './',
        with: {
          IMAGE_NAMESPACE: 'cbnventures',
          IMAGE_REPOSITORY: 'nova',
        },
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerIdentityMustBeTargetLocal_Result = Validator.validate(rawWorkflows, {}, 'semver', {}, {}, {
      namespace: 'cbnventures',
      repository: 'nova',
    });

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('Move Docker Hub image coordinates into the "dockerHub" section')), true);

    return;
  });

  it('container file artifact is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerFileArtifactIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'docker-hub',
        path: './',
        artifact: 'container-files',
      }],
    }];
    const artifacts: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerFileArtifactIsFlagged_Artifacts = {
      'container-files': {
        build: ['./apps/api'],
        sources: [{
          from: './apps/api/build',
          to: './',
        }],
      },
    };
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerFileArtifactIsFlagged_Result = Validator.validate(rawWorkflows, {}, 'semver', {}, artifacts, {
      namespace: 'cbnventures',
      repository: 'nova',
    });

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('cannot select a file artifact because container registries use Nova\'s OCI handoff')), true);

    return;
  });

  it('container coordinate components are validated', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'docker-hub',
        path: './',
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_Result = Validator.validate(rawWorkflows, {}, 'semver', {}, {}, {
      namespace: 'docker.io/cbnventures',
      repository: 'nova:latest',
    });

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('dockerHub.namespace value "docker.io/cbnventures" is invalid')), true);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('dockerHub.repository value "nova:latest" is invalid')), true);

    const boundaryRawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_BoundaryRawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'docker-hub',
        path: './',
      }],
    }];
    const boundaryResult: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerCoordinateComponentsAreValidated_BoundaryResult = Validator.validate(boundaryRawWorkflows, {}, 'semver', {}, {}, {
      namespace: '.cbnventures',
      repository: 'nova-',
    });

    strictEqual(boundaryResult['workflows'].length, 0);
    strictEqual(boundaryResult['diagnostics'].some((diagnostic) => diagnostic['message'].includes('dockerHub.namespace value ".cbnventures" is invalid')), true);
    strictEqual(boundaryResult['diagnostics'].some((diagnostic) => diagnostic['message'].includes('dockerHub.repository value "nova-" is invalid')), true);

    return;
  });

  it('container platforms are validated', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerPlatformsAreValidated_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      containerPlatforms: [
        'linux/s390x',
        'linux/amd64',
        'linux/amd64',
      ],
      deploy: [{
        to: 'ghcr',
        path: './',
        with: {
          IMAGE_REPOSITORY: 'nova',
        },
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ContainerPlatformsAreValidated_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('unsupported container platform "linux/s390x"')), true);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('repeats container platform "linux/amd64"')), true);

    return;
  });

  it('requires an available runner label for each container platform', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RequiresAnAvailableRunnerLabelForEachContainerPlatform_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      containerPlatforms: ['linux/arm64'],
      deploy: [{
        to: 'ghcr',
        path: './',
        with: {
          IMAGE_REPOSITORY: 'nova',
        },
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_RequiresAnAvailableRunnerLabelForEachContainerPlatform_Result = Validator.validate(rawWorkflows, {}, 'semver', {}, {}, undefined, [{
      name: 'Ubuntu 24.04',
      architecture: 'x64',
      labels: ['ubuntu-24.04'],
      status: 'available',
    }]);

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('container platform "linux/arm64" requires runner label "ubuntu-24.04-arm"')), true);

    return;
  });

  it('Docker Hub config is required', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubConfigIsRequired_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'docker-hub',
        path: './',
      }],
    }];
    const overLimitResult: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubConfigIsRequired_OverLimitResult = Validator.validate(rawWorkflows, {});
    const withinLimitResult: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubConfigIsRequired_WithinLimitResult = Validator.validate(rawWorkflows, {}, 'semver', {}, {}, {
      namespace: 'cbnventures',
      repository: 'nova',
    });

    strictEqual(overLimitResult['workflows'].length, 0);
    strictEqual(overLimitResult['diagnostics'].some((diagnostic) => diagnostic['message'].includes('requires the "dockerHub" section')), true);
    strictEqual(withinLimitResult['workflows'].length, 1);
    strictEqual(withinLimitResult['diagnostics'].length, 0);

    return;
  });

  it('Docker Hub rejects removed target settings', () => {
    const dockerHub: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_DockerHub = {
      namespace: 'cbnventures',
      repository: 'nova',
    };
    const coordinateWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_CoordinateWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'docker-hub',
        path: './',
        with: {
          IMAGE_NAMESPACE: 'cbnventures',
          IMAGE_REPOSITORY: 'nova',
        },
      }],
    }];
    const overviewWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_OverviewWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'containers',
      triggers: ['release'],
      deploy: [{
        to: 'docker-hub',
        path: './',
        with: {
          README_PATH: 'docs/container.md',
          SYNC_DESCRIPTION: true,
        },
      }],
    }];
    const coordinateResult: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_CoordinateResult = Validator.validate(coordinateWorkflows, {}, 'semver', {}, {}, dockerHub);
    const overviewResult: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DockerHubRejectsRemovedTargetSettings_OverviewResult = Validator.validate(overviewWorkflows, {}, 'semver', {}, {}, dockerHub);

    strictEqual(coordinateResult['workflows'].length, 0);
    strictEqual(coordinateResult['diagnostics'].some((diagnostic) => diagnostic['message'].includes('cannot set with.IMAGE_NAMESPACE or with.IMAGE_REPOSITORY')), true);
    strictEqual(overviewResult['workflows'].length, 0);
    strictEqual(overviewResult['diagnostics'].some((diagnostic) => diagnostic['message'].includes('cannot set with.README_PATH or with.SYNC_DESCRIPTION')), true);

    return;
  });

  it('multiple container deliverables are flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MultipleContainerDeliverablesAreFlagged_RawWorkflows = [
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'first',
        triggers: ['release'],
        deploy: [
          {
            to: 'docker-hub',
            path: './',
            with: {
              IMAGE_NAMESPACE: 'cbnventures',
              IMAGE_REPOSITORY: 'nova',
            },
          },
          {
            to: 'docker-hub',
            path: './',
            with: {
              IMAGE_NAMESPACE: 'cbnventures',
              IMAGE_REPOSITORY: 'nova-alt',
            },
          },
        ],
      },
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'second',
        triggers: ['release'],
        deploy: [{
          to: 'ghcr',
          path: './',
          with: {
            IMAGE_REPOSITORY: 'nova',
          },
        }],
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MultipleContainerDeliverablesAreFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('multiple targets for the same container registry')), true);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('Container workflow collision')), true);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('multiple Docker images per repository are unsupported')), true);

    return;
  });

  it('unregistered working dir is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredWorkingDirIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredWorkingDirIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'npm',
        path: './packages/missing',
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_UnregisteredWorkingDirIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Target working directory "./packages/missing" is not a registered workspace'), true);

    return;
  });

  it('pfSense target requires a pfSense package workspace', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_Workspaces = {
      './packages/ordinary': {
        name: 'ordinary-package',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'pfsense',
        path: './packages/ordinary',
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);
    strictEqual(result['diagnostics'].some((diagnostic) => diagnostic['message'].includes('whose name starts with "pfsense-pkg-"')), true);

    const validWorkspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_ValidWorkspaces = {
      './packages/firewall': {
        name: 'pfsense-pkg-firewall',
        role: 'package',
        policy: 'distributable',
      },
    };
    const validRawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_ValidRawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'pfsense',
        path: './packages/firewall',
      }],
    }];
    const validResult: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_PfSenseTargetRequiresAPfSensePackageWorkspace_ValidResult = Validator.validate(validRawWorkflows, validWorkspaces);

    strictEqual(validResult['diagnostics'].length, 0);
    strictEqual(validResult['workflows'].length, 1);

    return;
  });

  it('target type not buildable is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TargetTypeNotBuildableIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TargetTypeNotBuildableIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'some-unknown-target',
        path: './packages/pkg-a',
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_TargetTypeNotBuildableIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Target type "some-unknown-target" is not supported by template "publish"'), true);

    return;
  });

  it('missing literal is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingLiteralIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingLiteralIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'github-action',
        path: './packages/pkg-a',
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_MissingLiteralIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('is missing required literal settings: ACTION_ENTRY_POINT, ACTION_OUTPUT_PATH, ACTION_YML_PATH, RELEASE_BRANCH_NAME'), true);

    return;
  });

  it('cross-workflow destination collision is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CrossWorkflowDestinationCollisionIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
      './packages/pkg-b': {
        name: 'pkg-b',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CrossWorkflowDestinationCollisionIsFlagged_RawWorkflows = [
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'one',
        triggers: ['release'],
        deploy: [{
          to: 'cloudflare-pages',
          path: './packages/pkg-a',
        }],
        with: {},
      },
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'two',
        triggers: ['release'],
        deploy: [{
          to: 'cloudflare-pages',
          path: './packages/pkg-b',
        }],
        with: {},
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CrossWorkflowDestinationCollisionIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 1);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Cross-workflow destination collision'), true);

    return;
  });

  it('singleton target violation is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetViolationIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
      './packages/pkg-b': {
        name: 'pkg-b',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetViolationIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [
        {
          to: 'github-pages',
          path: './packages/pkg-a',
        },
        {
          to: 'github-pages',
          path: './packages/pkg-b',
        },
      ],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetViolationIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Singleton target violation: workflow "publish-project" declares multiple "github-pages" targets, but only one is allowed.'), true);

    return;
  });

  it('singleton target collision is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetCollisionIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
      './packages/pkg-b': {
        name: 'pkg-b',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetCollisionIsFlagged_RawWorkflows = [
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'one',
        triggers: ['release'],
        deploy: [{
          to: 'github-pages',
          path: './packages/pkg-a',
        }],
        with: {},
      },
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'two',
        triggers: ['release'],
        deploy: [{
          to: 'github-pages',
          path: './packages/pkg-b',
        }],
        with: {},
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_SingletonTargetCollisionIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 1);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Singleton target collision: only one "github-pages" target may be declared across all workflows. Found in workflow "publish-one" and again in workflow "publish-two".'), true);

    return;
  });

  it('destination collision is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DestinationCollisionIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
      './packages/pkg-b': {
        name: 'pkg-b',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DestinationCollisionIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [
        {
          to: 'cloudflare-pages',
          path: './packages/pkg-a',
        },
        {
          to: 'cloudflare-pages',
          path: './packages/pkg-b',
        },
      ],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DestinationCollisionIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Destination collision in workflow "publish-project": multiple "cloudflare-pages" targets declare the same destination'), true);

    return;
  });

  it('github-action missing literal settings are flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionMissingLiteralSettingsAreFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionMissingLiteralSettingsAreFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'github-action',
        path: './packages/pkg-a',
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionMissingLiteralSettingsAreFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow "publish-project" is missing required literal settings: ACTION_ENTRY_POINT, ACTION_OUTPUT_PATH, ACTION_YML_PATH, RELEASE_BRANCH_NAME. Skipping.'), true);

    return;
  });

  it('github-action destination collision is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionDestinationCollisionIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
      './packages/pkg-b': {
        name: 'pkg-b',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionDestinationCollisionIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [
        {
          to: 'github-action',
          path: './packages/pkg-a',
          with: {
            ACTION_ENTRY_POINT: 'index.js',
            ACTION_OUTPUT_PATH: './packages/pkg-a/build',
            ACTION_YML_PATH: './action.yml',
            RELEASE_BRANCH_NAME: 'releases',
          },
        },
        {
          to: 'github-action',
          path: './packages/pkg-b',
          with: {
            ACTION_ENTRY_POINT: 'index.js',
            ACTION_OUTPUT_PATH: './packages/pkg-b/build',
            ACTION_YML_PATH: './other-action.yml',
            RELEASE_BRANCH_NAME: 'releases',
          },
        },
      ],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_GithubActionDestinationCollisionIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Destination collision in workflow "publish-project": multiple "github-action" targets declare the same destination (RELEASE_BRANCH_NAME=releases)'), true);

    return;
  });

  it('schedule daily and monthly triggers pass', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ScheduleDailyAndMonthlyTriggersPass_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ScheduleDailyAndMonthlyTriggersPass_RawWorkflows = [
      {
        template: 'lock-inactive-issues',
        runsOn: 'ubuntu-24.04',
        name: 'daily',
        triggers: ['schedule-daily'],
      },
      {
        template: 'lock-inactive-issues',
        runsOn: 'ubuntu-24.04',
        name: 'monthly',
        triggers: ['schedule-monthly'],
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_ScheduleDailyAndMonthlyTriggersPass_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['diagnostics'].length, 0);

    strictEqual(result['workflows'].length, 2);

    return;
  });

  it('workflow-run trigger without depends-on is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithoutDependsOnIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithoutDependsOnIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'addon',
      triggers: ['workflow-run-success'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithoutDependsOnIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow "publish-addon" uses a trigger that requires "workflows" references, but none are configured. Skipping.'), true);

    return;
  });

  it('depends-on reference that does not exist is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DependsOnReferenceThatDoesNotExistIsFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DependsOnReferenceThatDoesNotExistIsFlagged_RawWorkflows = [{
      'template': 'publish',
      'runsOn': 'ubuntu-24.04',
      'name': 'addon',
      'triggers': [{
        name: 'workflow-run-success',
        workflows: ['publish-missing'],
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DependsOnReferenceThatDoesNotExistIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow "publish-addon" depends on "publish-missing" which does not exist. Skipping.'), true);

    return;
  });

  it('circular depends-on references are flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CircularDependsOnReferencesAreFlagged_Workspaces = {};
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CircularDependsOnReferencesAreFlagged_RawWorkflows = [
      {
        'template': 'publish',
        'runsOn': 'ubuntu-24.04',
        'name': 'first',
        'triggers': [{
          name: 'workflow-run-success',
          workflows: ['publish-second'],
        }],
      },
      {
        'template': 'publish',
        'runsOn': 'ubuntu-24.04',
        'name': 'second',
        'triggers': [{
          name: 'workflow-run-success',
          workflows: ['publish-first'],
        }],
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_CircularDependsOnReferencesAreFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].length, 1);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Circular workflow-run references detected. Aborting.'), true);

    return;
  });

  it('workflow-run trigger with a valid depends-on passes', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithAValidDependsOnPasses_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithAValidDependsOnPasses_RawWorkflows = [
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'core',
        triggers: ['release'],
        build: ['./packages/pkg-a'],
        deploy: [{
          to: 'npm',
          path: './packages/pkg-a',
        }],
        with: {},
      },
      {
        'template': 'publish',
        'runsOn': 'ubuntu-24.04',
        'name': 'addon',
        'triggers': [{
          name: 'workflow-run-success',
          workflows: ['publish-core'],
        }],
        'build': ['./packages/pkg-a'],
        'deploy': [{
          to: 'npm',
          path: './packages/pkg-a',
        }],
        'with': {},
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowRunTriggerWithAValidDependsOnPasses_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['diagnostics'].length, 0);

    strictEqual(result['workflows'].length, 2);

    return;
  });

  it('acyclic diamond depends-on graph passes', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcyclicDiamondDependsOnGraphPasses_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcyclicDiamondDependsOnGraphPasses_RawWorkflows = [
      {
        template: 'publish',
        runsOn: 'ubuntu-24.04',
        name: 'base',
        triggers: ['release'],
        build: ['./packages/pkg-a'],
        deploy: [{
          to: 'npm',
          path: './packages/pkg-a',
        }],
        with: {},
      },
      {
        'template': 'publish',
        'runsOn': 'ubuntu-24.04',
        'name': 'left',
        'triggers': [{
          name: 'workflow-run-success',
          workflows: ['publish-base'],
        }],
        'build': ['./packages/pkg-a'],
        'deploy': [{
          to: 'npm',
          path: './packages/pkg-a',
        }],
        'with': {},
      },
      {
        'template': 'publish',
        'runsOn': 'ubuntu-24.04',
        'name': 'right',
        'triggers': [{
          name: 'workflow-run-success',
          workflows: ['publish-base'],
        }],
        'build': ['./packages/pkg-a'],
        'deploy': [{
          to: 'npm',
          path: './packages/pkg-a',
        }],
        'with': {},
      },
      {
        'template': 'publish',
        'runsOn': 'ubuntu-24.04',
        'name': 'top',
        'triggers': [{
          name: 'workflow-run-success',
          workflows: [
            'publish-left',
            'publish-right',
          ],
        }],
        'build': ['./packages/pkg-a'],
        'deploy': [{
          to: 'npm',
          path: './packages/pkg-a',
        }],
        'with': {},
      },
    ];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_AcyclicDiamondDependsOnGraphPasses_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['diagnostics'].length, 0);

    strictEqual(result['workflows'].length, 4);

    return;
  });

  it('workflow field suffix migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSuffixMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      suffix: 'project',
      triggers: ['release'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSuffixMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow field "suffix" was renamed to "name". Skipping.'), true);

    return;
  });

  it('workflow field scopes migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldScopesMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      scopes: ['./packages/pkg-a'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldScopesMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow field "scopes" was renamed to "build". Skipping.'), true);

    return;
  });

  it('workflow field targets migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldTargetsMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      targets: [],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldTargetsMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow field "targets" was renamed to "deploy". Skipping.'), true);

    return;
  });

  it('workflow field settings migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSettingsMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      settings: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldSettingsMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow field "settings" was renamed to "with". Skipping.'), true);

    return;
  });

  it('workflow field depends-on migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldDependsOnMigrationHintIsFlagged_RawWorkflows = [{
      'template': 'publish',
      'runsOn': 'ubuntu-24.04',
      'name': 'addon',
      'triggers': ['release'],
      'depends-on': ['publish-core'],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkflowFieldDependsOnMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workflow field "depends-on" moved onto the workflow-run trigger as "workflows". Skipping.'), true);

    return;
  });

  it('deploy field type migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldTypeMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        type: 'npm',
        path: './packages/pkg-a',
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldTypeMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Deploy field "type" was renamed to "to". Skipping.'), true);

    return;
  });

  it('deploy field workingDir migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldWorkingDirMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'npm',
        workingDir: './packages/pkg-a',
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldWorkingDirMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Deploy field "workingDir" was renamed to "path". Skipping.'), true);

    return;
  });

  it('deploy field needs migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldNeedsMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'npm',
        path: './packages/pkg-a',
        needs: ['./packages/pkg-b'],
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldNeedsMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Deploy field "needs" was renamed to "after". Skipping.'), true);

    return;
  });

  it('deploy field settings migration hint is flagged', () => {
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldSettingsMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      deploy: [{
        to: 'npm',
        path: './packages/pkg-a',
        settings: {},
      }],
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_DeployFieldSettingsMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, {});

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Deploy field "settings" was renamed to "with". Skipping.'), true);

    return;
  });

  it('workspace dotenv migration hint is flagged', () => {
    const workspaces: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkspaceDotenvMigrationHintIsFlagged_Workspaces = {
      './packages/pkg-a': {
        name: 'pkg-a',
        role: 'package',
        policy: 'distributable',
        dotenv: {
          variables: [{
            key: 'PUBLIC_SITE_KEY',
            defaultValue: '',
          }],
        },
      },
    };
    const rawWorkflows: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkspaceDotenvMigrationHintIsFlagged_RawWorkflows = [{
      template: 'publish',
      runsOn: 'ubuntu-24.04',
      name: 'project',
      triggers: ['release'],
      build: ['./packages/pkg-a'],
      deploy: [{
        to: 'npm',
        path: './packages/pkg-a',
      }],
      with: {},
    }];
    const result: Tests_Cli_Generate_Github_WorkflowsBlueprintValidate_ValidatorValidate_WorkspaceDotenvMigrationHintIsFlagged_Result = Validator.validate(rawWorkflows, workspaces);

    strictEqual(result['workflows'].length, 0);

    strictEqual(result['diagnostics'].map((diagnostic) => diagnostic['message']).join(' ').includes('Workspace field "dotenv" moved to the top-level "environment" block'), true);

    return;
  });

  return;
});
