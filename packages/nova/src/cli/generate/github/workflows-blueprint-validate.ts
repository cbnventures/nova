import { Runner as GithubRunnerImages } from '../../../api/github-runner-images.js';
import {
  LIB_REGEX_PATTERN_DOCKER_IMAGE_COMPONENT,
  LIB_REGEX_PATTERN_GITHUB_RUNNER_LABEL,
} from '../../../lib/regex.js';
import {
  libWorkflowContainerPlatformArchitectures,
  libWorkflowStepKinds,
} from '../../../lib/workflow-templates.js';

import { Runner as Variables } from './workflows-blueprint-variables.js';

import type {
  Cli_Generate_Github_WorkflowsBlueprintValidate_AllowedContainerPlatforms,
  Cli_Generate_Github_WorkflowsBlueprintValidate_AllowedTemplates,
  Cli_Generate_Github_WorkflowsBlueprintValidate_BuildableTargetTypes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_References,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Trigger,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_TriggerList,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_TriggerName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_WorkflowReferences,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Deploy,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_DeployEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_CurrentDependsOn,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_CurrentId,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_DependsOnMap,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapDependsOn,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapKey,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapTriggers,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Queue,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_RawEntries,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_StartDependsOn,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_StartKey,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Visited,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_WorkspaceEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_WorkspaceList,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Workspaces,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Environment,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_HasProjectPrefix,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_HasWorkspacePrefix,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Messages,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Metadata,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Project,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_ProjectPrefix,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Target,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_TargetPath,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Targets,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_TargetType,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_VariableMeta,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_VariableName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Variables,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Workspace,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_WorkspacePrefix,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Workspaces,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Value,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Value,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Value,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Value,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Artifacts,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_BuildTimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedStepTimeoutKind,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedStepTimeoutValue,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedTarget,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedTargetTimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Composite,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerArchitecture,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerCoordinate,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatform,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatformList,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatformName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatforms,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerRunnerInfo,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerTargetSettings,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerWorkflowKey,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DependsOnEntries,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DeployMigration,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DerivedContainerLabel,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DetailEntries,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Diagnostics,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHub,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasLegacyImageNamespace,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasLegacyImageRepository,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasRemovedReadmePath,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasRemovedSyncDescription,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubTargetCount,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveBuildTimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatform,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatformList,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatformName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveTargetTimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Entry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EntryKeys,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Environment,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentProfiles,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelection,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionKeys,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTagKeys,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTags,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTagsEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTrigger,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerObject,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvMigration,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Existing,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_GhcrImageRepository,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_GhcrTargetCount,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasEnvironmentSelection,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasError,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasExactEnvironmentSelectionKeys,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasExactEnvironmentSelectionVersionTagKeys,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasUnsupportedEnvironmentTrigger,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasVersionTagTrigger,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasWorkflowRunTrigger,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ImageNamespace,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ImageRepository,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsContainerTarget,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsEligibleWorkspace,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsKnownStepTimeoutKind,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredArtifact,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredScope,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredWorkingDir,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralRequiredName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralRequiredResolved,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralResolved,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTarget,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetMetadata,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetSettings,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetType,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetTypeName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralVariableMeta,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralVariableName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Metadata,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MinimumJobTimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MissingLiterals,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MissingProfilePrefixes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_NonCloudflareTargetCount,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawEntries,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawEnvironmentSelection,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawKeyEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawWorkflows,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Reference,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Resolved,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ResolvedValue,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ResolvedValues,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunnerImages,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunnerInfo,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunsOn,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Scope,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Scopes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SeenContainerPlatforms,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SeenKeys,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutKind,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutKinds,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutMinutesEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutValue,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Suffix,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SuffixValue,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Target,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetArtifact,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetMetadata,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Targets,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetTimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetType,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetTypeName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetWorkspace,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Template,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TemplateName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TimeoutMinutes,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Trigger,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerList,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObject,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectBranches,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectNameValue,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectPaths,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectTags,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Triggers,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniquenessKey,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniquenessMap,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTarget,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetMetadata,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetSettings,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetType,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetTypeName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableMeta,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableMetaResolved,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ValidatedEntry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ValidTriggers,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VariableMeta,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VariableName,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VersionStrategy,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowKey,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowMigration,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Workflows,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowSettings,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkingDir,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Workspaces,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Entry,
  Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Returns,
  Cli_Generate_Github_WorkflowsBlueprintValidate_ValidTriggersByTemplate,
} from '../../../types/cli/generate/github/workflows-blueprint-validate.d.ts';

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Allowed Templates.
 *
 * The three template names the blueprint generator can build. Any workflow
 * whose template is outside this set is rejected with a diagnostic.
 *
 * @since 0.21.0
 */
const allowedTemplates: Cli_Generate_Github_WorkflowsBlueprintValidate_AllowedTemplates = [
  'check-sponsor-gated-issues',
  'lock-inactive-issues',
  'publish',
];

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Buildable Target Types.
 *
 * The publish target types with concrete deploy builders. Targets of any
 * other type are rejected because the generator has no job to emit for them.
 *
 * @since 0.21.0
 */
const buildableTargetTypes: Cli_Generate_Github_WorkflowsBlueprintValidate_BuildableTargetTypes = [
  'npm',
  'github-action',
  'github-packages',
  'cloudflare-pages',
  'cloudflare-workers',
  'docker-hub',
  'ghcr',
  'github-pages',
  'pfsense',
  'synology',
  'vercel-nextjs',
];

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Allowed Container Platforms.
 *
 * Mirrors the architectures supported by the generated s6-overlay Dockerfile.
 * Keeping this list explicit prevents unsupported manifests from being emitted.
 *
 * @since 0.34.0
 */
const allowedContainerPlatforms: Cli_Generate_Github_WorkflowsBlueprintValidate_AllowedContainerPlatforms = [
  'linux/amd64',
  'linux/arm64',
];

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Valid Triggers By Template.
 *
 * Maps each template name to the trigger names it accepts, so a trigger that
 * does not belong to the workflow's template surfaces an explicit diagnostic.
 *
 * @since 0.21.0
 */
const validTriggersByTemplate: Cli_Generate_Github_WorkflowsBlueprintValidate_ValidTriggersByTemplate = {
  'check-sponsor-gated-issues': [
    'issues',
    'issue-comment',
  ],
  'lock-inactive-issues': [
    'schedule-weekly',
    'schedule-daily',
    'schedule-monthly',
  ],
  'publish': [
    'release',
    'tag-push',
    'push',
    'workflow-run-success',
    'workflow-run-any',
    'workflow-run-failure',
  ],
};

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate.
 *
 * Parses the raw on-disk workflow entries into a typed, validated model,
 * emitting an actionable diagnostic and excluding any workflow that fails.
 *
 * @since 0.21.0
 */
export class Runner {
  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Validate.
   *
   * Runs every parse-and-validate check over the raw entries and the workspaces.
   * The surviving typed workflows and the diagnostics are returned; failures drop.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawWorkflows}    rawWorkflows    - Raw workflows.
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Workspaces}      workspaces      - Workspaces.
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VersionStrategy} versionStrategy - Version strategy.
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Environment}     environment     - Environment.
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Artifacts}       artifacts       - Artifacts.
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHub}       [dockerHub]     - Docker hub.
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunnerImages}    [runnerImages]  - Runner images.
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Returns}
   *
   * @since 0.39.0
   */
  public static validate(rawWorkflows: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawWorkflows, workspaces: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Workspaces, versionStrategy: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VersionStrategy = 'semver', environment: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Environment = {}, artifacts: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Artifacts = {}, dockerHub: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHub = undefined, runnerImages: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunnerImages = undefined): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Returns {
    const diagnostics: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Diagnostics = [];
    const workflows: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Workflows = [];
    const seenKeys: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SeenKeys = new Set();
    const uniquenessMap: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniquenessMap = new Map();
    let containerWorkflowKey: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerWorkflowKey = undefined;

    const rawEntries: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawEntries = (Array.isArray(rawWorkflows) === true) ? rawWorkflows : [];

    // Migration hint: the retired per-workspace "dotenv" model moved to the
    // top-level "environment" block, so a config still on it hard-errors and
    // aborts the run rather than silently ignoring its variables.
    const envMigration: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvMigration = Runner.envMigrationHint(workspaces);

    if (envMigration !== undefined) {
      diagnostics.push({
        severity: 'error',
        message: envMigration,
      });

      return {
        workflows,
        diagnostics,
      };
    }

    // Reject circular workflow-run references before validating individual
    // entries. A cycle aborts the entire run, so no workflow survives.
    if (Runner.detectCircularDependsOn(rawEntries) === true) {
      diagnostics.push({
        severity: 'error',
        message: 'Circular workflow-run references detected. Aborting.',
      });

      return {
        workflows,
        diagnostics,
      };
    }

    // Collect every workflow key so each workflow-run reference can be checked
    // against the sibling workflows declared in the same config.
    const entryKeys: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EntryKeys = new Set();

    for (const rawKeyEntryValue of rawEntries) {
      const rawKeyEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawKeyEntry = (typeof rawKeyEntryValue === 'object' && rawKeyEntryValue !== null) ? rawKeyEntryValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawKeyEntry : {};

      if (typeof rawKeyEntry['template'] !== 'string' || typeof rawKeyEntry['name'] !== 'string') {
        continue;
      }

      entryKeys.add(`${rawKeyEntry['template']}-${rawKeyEntry['name']}`);
    }

    for (const rawEntryValue of rawEntries) {
      const entry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Entry = (typeof rawEntryValue === 'object' && rawEntryValue !== null) ? rawEntryValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Entry : {};

      // Migration hints: an old-shape workflow field is a hard error naming the
      // rename, so a stale config surfaces the exact field to update.
      const workflowMigration: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowMigration = Runner.workflowMigrationHint(entry);

      if (workflowMigration !== undefined) {
        diagnostics.push({
          severity: 'error',
          message: workflowMigration,
        });

        continue;
      }

      // Migration hints for a renamed deploy field ride at the workflow level
      // too, so an entry with an old-shape deploy target is rejected wholesale.
      const deployMigration: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DeployMigration = Runner.deployMigrationHint(entry['deploy']);

      if (deployMigration !== undefined) {
        diagnostics.push({
          severity: 'error',
          message: deployMigration,
        });

        continue;
      }

      const template: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Template = entry['template'];
      const suffix: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Suffix = entry['name'];
      const triggers: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Triggers = entry['triggers'];

      let hasError: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasError = false;
      let hasWorkflowRunTrigger: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasWorkflowRunTrigger = false;

      // Check 3a: template present, a string, in the allowed set.
      const templateName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TemplateName = template as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TemplateName;

      if (typeof template !== 'string' || allowedTemplates.includes(templateName) === false) {
        diagnostics.push({
          severity: 'error',
          message: `Unknown template "${String(template)}". Allowed templates: ${allowedTemplates.join(', ')}. Skipping.`,
        });

        continue;
      }

      const metadata: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Metadata = Variables.getTemplateMetadata(templateName);

      if (metadata === undefined) {
        diagnostics.push({
          severity: 'error',
          message: `Unknown template "${templateName}". Allowed templates: ${allowedTemplates.join(', ')}. Skipping.`,
        });

        continue;
      }

      // Check 3b: name present and a non-empty string.
      if (typeof suffix !== 'string' || suffix.length === 0) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow using template "${templateName}" is missing a non-empty "name". Skipping.`,
        });

        continue;
      }

      const suffixValue: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SuffixValue = suffix;
      const workflowKey: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowKey = `${templateName}-${suffixValue}`;
      const runsOn: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunsOn = entry['runsOn'];
      const timeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TimeoutMinutes = entry['timeoutMinutes'];
      const buildTimeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_BuildTimeoutMinutes = entry['buildTimeoutMinutes'];
      const stepTimeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutMinutes = entry['stepTimeoutMinutes'];
      const stepTimeoutMinutesEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutMinutesEntry = (Runner.isPlainObject(stepTimeoutMinutes) === true) ? stepTimeoutMinutes as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutMinutesEntry : undefined;
      const stepTimeoutKinds: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutKinds = (stepTimeoutMinutesEntry === undefined) ? [] : Object.keys(stepTimeoutMinutesEntry);
      const rawEnvironmentSelection: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawEnvironmentSelection = entry['environmentSelection'];
      const containerPlatforms: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatforms = entry['containerPlatforms'];
      const validTriggers: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ValidTriggers = validTriggersByTemplate[templateName];
      let environmentSelection: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelection = undefined;
      let hasEnvironmentSelection: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasEnvironmentSelection = false;

      if (typeof runsOn !== 'string' || runsOn.trim().length === 0) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" is missing "runsOn". Run "nova utility configure" to choose a GitHub-hosted runner. Skipping.`,
        });

        hasError = true;
      } else if (GithubRunnerImages.isLatestLabel(runsOn) === true) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" uses "${runsOn}" for "runsOn". Pinned labels are required; labels containing "-latest" are not allowed. Skipping.`,
        });

        hasError = true;
      } else if (LIB_REGEX_PATTERN_GITHUB_RUNNER_LABEL.test(runsOn) === false) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" has invalid runner label "${runsOn}". Use lowercase letters, digits, dots, and dashes. Skipping.`,
        });

        hasError = true;
      } else if (runnerImages !== undefined) {
        const runnerInfo: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunnerInfo = GithubRunnerImages.findLabel(runnerImages, runsOn);

        if (runnerInfo === undefined) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" runner label "${runsOn}" is not on GitHub's runner-images list. Skipping.`,
          });

          hasError = true;
        } else if (runnerInfo['status'] === 'deprecated') {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" runner label "${runsOn}" is deprecated on GitHub's runner-images list. Skipping.`,
          });

          hasError = true;
        } else if (runnerInfo['status'] === 'preview') {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" runner label "${runsOn}" is a preview label on GitHub's runner-images list. Skipping.`,
          });

          hasError = true;
        }
      }

      if (
        timeoutMinutes !== undefined
        && (
          typeof timeoutMinutes !== 'number'
          || Number.isInteger(timeoutMinutes) === false
          || timeoutMinutes < 1
          || timeoutMinutes > 360
        )
      ) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" has an invalid "timeoutMinutes" value. Enter a whole number from 1 through 360. Skipping.`,
        });

        hasError = true;
      }

      if (
        buildTimeoutMinutes !== undefined
        && (
          typeof buildTimeoutMinutes !== 'number'
          || Number.isInteger(buildTimeoutMinutes) === false
          || buildTimeoutMinutes < 1
          || buildTimeoutMinutes > 360
        )
      ) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" has an invalid "buildTimeoutMinutes" value. Enter a whole number from 1 through 360. Skipping.`,
        });

        hasError = true;
      } else if (buildTimeoutMinutes !== undefined && templateName !== 'publish') {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" can only use "buildTimeoutMinutes" with the publish template. Skipping.`,
        });

        hasError = true;
      }

      if (stepTimeoutMinutes !== undefined && stepTimeoutMinutesEntry === undefined) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" has an invalid "stepTimeoutMinutes" value. Configure an object keyed by a supported step kind. Skipping.`,
        });

        hasError = true;
      }

      for (const stepTimeoutKindEntry of stepTimeoutKinds) {
        const stepTimeoutKind: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutKind = stepTimeoutKindEntry;
        const isKnownStepTimeoutKind: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsKnownStepTimeoutKind = libWorkflowStepKinds.some((allowedStepKind) => allowedStepKind === stepTimeoutKind);
        const stepTimeoutValue: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutValue = (stepTimeoutMinutesEntry === undefined) ? undefined : stepTimeoutMinutesEntry[stepTimeoutKind];

        if (isKnownStepTimeoutKind === false) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" has an unknown step timeout kind "${stepTimeoutKind}". Allowed kinds: ${libWorkflowStepKinds.join(', ')}. Skipping.`,
          });

          hasError = true;

          continue;
        }

        if (
          typeof stepTimeoutValue !== 'number'
          || Number.isInteger(stepTimeoutValue) === false
          || stepTimeoutValue < 1
          || stepTimeoutValue > 360
        ) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" has an invalid "stepTimeoutMinutes.${stepTimeoutKind}" value. Enter a whole number from 1 through 360. Skipping.`,
          });

          hasError = true;
        }
      }

      if (rawEnvironmentSelection !== undefined) {
        hasEnvironmentSelection = true;

        if (Runner.isPlainObject(rawEnvironmentSelection) === false) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" has an invalid "environmentSelection" value. Configure exact "versionTags" and "manual" fields. Skipping.`,
          });

          hasError = true;
        } else {
          const environmentSelectionEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionEntry = rawEnvironmentSelection as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionEntry;
          const environmentSelectionKeys: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionKeys = Object.keys(environmentSelectionEntry);
          const environmentSelectionVersionTags: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTags = environmentSelectionEntry['versionTags'];
          const hasExactEnvironmentSelectionKeys: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasExactEnvironmentSelectionKeys = environmentSelectionKeys.length === 2
            && environmentSelectionKeys.includes('versionTags') === true
            && environmentSelectionKeys.includes('manual') === true;

          if (
            hasExactEnvironmentSelectionKeys === false
            || Runner.isPlainObject(environmentSelectionVersionTags) === false
            || typeof environmentSelectionEntry['manual'] !== 'boolean'
          ) {
            diagnostics.push({
              severity: 'error',
              message: `Workflow "${workflowKey}" must configure environmentSelection as { "versionTags": { "prerelease": "staging", "stable": "production" }, "manual": <boolean> }. Skipping.`,
            });

            hasError = true;
          } else {
            const environmentSelectionVersionTagsEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTagsEntry = environmentSelectionVersionTags as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTagsEntry;
            const environmentSelectionVersionTagKeys: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTagKeys = Object.keys(environmentSelectionVersionTagsEntry);
            const hasExactEnvironmentSelectionVersionTagKeys: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasExactEnvironmentSelectionVersionTagKeys = environmentSelectionVersionTagKeys.length === 2
              && environmentSelectionVersionTagKeys.includes('prerelease') === true
              && environmentSelectionVersionTagKeys.includes('stable') === true;

            if (
              hasExactEnvironmentSelectionVersionTagKeys === false
              || environmentSelectionVersionTagsEntry['prerelease'] !== 'staging'
              || environmentSelectionVersionTagsEntry['stable'] !== 'production'
            ) {
              diagnostics.push({
                severity: 'error',
                message: `Workflow "${workflowKey}" must map prerelease tags to "staging" and stable tags to "production". Skipping.`,
              });

              hasError = true;
            } else {
              environmentSelection = rawEnvironmentSelection as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelection;
            }
          }
        }

        if (templateName !== 'publish') {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" declares "environmentSelection", but only publish workflows targeting Cloudflare Workers or Cloudflare Pages support deployment environments. Skipping.`,
          });

          hasError = true;
        }

        const environmentProfiles: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentProfiles = environment['profiles'];

        if (environmentProfiles === undefined || environmentProfiles['enabled'] !== true) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" declares "environmentSelection", but environment.profiles.enabled is not true. Enable profiles before selecting deployment environments. Skipping.`,
          });

          hasError = true;
        }
      }

      if (containerPlatforms !== undefined) {
        if (Array.isArray(containerPlatforms) === false || containerPlatforms.length === 0) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" has an invalid "containerPlatforms" value. Select one or more of: ${allowedContainerPlatforms.join(', ')}. Skipping.`,
          });

          hasError = true;
        } else {
          const containerPlatformList: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatformList = containerPlatforms;
          const seenContainerPlatforms: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SeenContainerPlatforms = new Set();

          for (const containerPlatformValue of containerPlatformList) {
            const containerPlatform: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatform = containerPlatformValue;
            const containerPlatformName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatformName = containerPlatform as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatformName;

            if (
              typeof containerPlatform !== 'string'
              || allowedContainerPlatforms.includes(containerPlatformName) === false
            ) {
              diagnostics.push({
                severity: 'error',
                message: `Workflow "${workflowKey}" has unsupported container platform "${String(containerPlatform)}". Allowed platforms: ${allowedContainerPlatforms.join(', ')}. Skipping.`,
              });

              hasError = true;

              continue;
            }

            if (seenContainerPlatforms.has(containerPlatformName) === true) {
              diagnostics.push({
                severity: 'error',
                message: `Workflow "${workflowKey}" repeats container platform "${containerPlatformName}". Select each platform once. Skipping.`,
              });

              hasError = true;

              continue;
            }

            seenContainerPlatforms.add(containerPlatformName);
          }
        }

        if (templateName !== 'publish') {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" declares "containerPlatforms", but only publish workflows with a container target can select container platforms. Skipping.`,
          });

          hasError = true;
        }
      }

      // Check 3c: triggers present, a non-empty array, each valid for the template.
      if (Array.isArray(triggers) === false || triggers.length === 0) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" is missing a non-empty "triggers" array. Skipping.`,
        });

        continue;
      }

      const triggerList: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerList = triggers;

      for (const triggerValue of triggerList) {
        const trigger: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Trigger = triggerValue;

        if (typeof trigger === 'string') {
          const triggerName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerName = trigger as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerName;

          if (validTriggers.includes(triggerName) === false) {
            diagnostics.push({
              severity: 'error',
              message: `Trigger "${trigger}" is not valid for template "${templateName}". Allowed triggers: ${validTriggers.join(', ')}. Skipping workflow "${workflowKey}".`,
            });

            hasError = true;

            continue;
          }

          if (
            triggerName === 'workflow-run-success'
            || triggerName === 'workflow-run-any'
            || triggerName === 'workflow-run-failure'
          ) {
            hasWorkflowRunTrigger = true;
          }

          // A bare-string "push" would fire on every branch, so the push
          // trigger must be declared in the object form with a branch filter.
          if (trigger === 'push') {
            diagnostics.push({
              severity: 'error',
              message: `Trigger "push" must use the object form with a non-empty "branches" array, for example { "name": "push", "branches": ["main"] }. Skipping workflow "${workflowKey}".`,
            });

            hasError = true;
          }

          continue;
        }

        if (Runner.isPlainObject(trigger) === false) {
          diagnostics.push({
            severity: 'error',
            message: `Trigger "${String(trigger)}" is not valid for template "${templateName}". Allowed triggers: ${validTriggers.join(', ')}. Skipping workflow "${workflowKey}".`,
          });

          hasError = true;

          continue;
        }

        const triggerObject: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObject = trigger as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObject;
        const triggerObjectName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectName = triggerObject['name'];
        const triggerObjectNameValue: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectNameValue = triggerObjectName as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectNameValue;

        if (typeof triggerObjectName !== 'string' || validTriggers.includes(triggerObjectNameValue) === false) {
          diagnostics.push({
            severity: 'error',
            message: `Trigger "${String(triggerObjectName)}" is not valid for template "${templateName}". Allowed triggers: ${validTriggers.join(', ')}. Skipping workflow "${workflowKey}".`,
          });

          hasError = true;

          continue;
        }

        if (
          triggerObjectNameValue === 'workflow-run-success'
          || triggerObjectNameValue === 'workflow-run-any'
          || triggerObjectNameValue === 'workflow-run-failure'
        ) {
          hasWorkflowRunTrigger = true;
        }

        // Each filter list declared on an object-form trigger must be a
        // non-empty string array so the on-block never emits a bad filter.
        const triggerObjectBranches: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectBranches = triggerObject['branches'];
        const triggerObjectPaths: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectPaths = triggerObject['paths'];
        const triggerObjectTags: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectTags = triggerObject['tags'];

        if (triggerObjectBranches !== undefined && Runner.isNonEmptyStringArray(triggerObjectBranches) === false) {
          diagnostics.push({
            severity: 'error',
            message: `Trigger "${triggerObjectNameValue}" in workflow "${workflowKey}" has an invalid "branches". It must be a non-empty array of strings.`,
          });

          hasError = true;
        }

        if (triggerObjectPaths !== undefined && Runner.isNonEmptyStringArray(triggerObjectPaths) === false) {
          diagnostics.push({
            severity: 'error',
            message: `Trigger "${triggerObjectNameValue}" in workflow "${workflowKey}" has an invalid "paths". It must be a non-empty array of strings.`,
          });

          hasError = true;
        }

        if (triggerObjectTags !== undefined && Runner.isNonEmptyStringArray(triggerObjectTags) === false) {
          diagnostics.push({
            severity: 'error',
            message: `Trigger "${triggerObjectNameValue}" in workflow "${workflowKey}" has an invalid "tags". It must be a non-empty array of strings.`,
          });

          hasError = true;
        }

        // The push trigger requires an explicit branch filter so a branch
        // CD workflow never fires on every push to every branch.
        if (triggerObjectNameValue === 'push' && triggerObjectBranches === undefined) {
          diagnostics.push({
            severity: 'error',
            message: `Trigger "push" in workflow "${workflowKey}" requires a non-empty "branches" array of strings. Skipping.`,
          });

          hasError = true;
        }
      }

      if (hasEnvironmentSelection === true && environmentSelection !== undefined) {
        let hasVersionTagTrigger: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasVersionTagTrigger = false;
        let hasUnsupportedEnvironmentTrigger: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasUnsupportedEnvironmentTrigger = false;

        for (const environmentTriggerValue of triggerList) {
          const environmentTrigger: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTrigger = environmentTriggerValue;
          const environmentTriggerObject: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerObject = (typeof environmentTrigger === 'string') ? {} : environmentTrigger as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerObject;
          const environmentTriggerName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerName = (typeof environmentTrigger === 'string') ? environmentTrigger as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerName : environmentTriggerObject['name'] as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerName;

          if (environmentTriggerName === 'release' || environmentTriggerName === 'tag-push') {
            hasVersionTagTrigger = true;
          } else {
            hasUnsupportedEnvironmentTrigger = true;
          }
        }

        if (hasVersionTagTrigger === false) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" selects deployment environments from version tags, but it has no "release" or "tag-push" trigger. Skipping.`,
          });

          hasError = true;
        }

        if (hasUnsupportedEnvironmentTrigger === true) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" declares "environmentSelection" with a branch or workflow-run trigger that cannot identify staging versus production. Use only release and tag-push triggers. Skipping.`,
          });

          hasError = true;
        }
      }

      if (hasError === true) {
        continue;
      }

      // Check 3h: a workflow-run trigger requires "workflows" references on the
      // trigger object that each resolve to a sibling workflow in the config.
      if (hasWorkflowRunTrigger === true) {
        const dependsOnEntries: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DependsOnEntries = Runner.collectWorkflowRunReferences(triggerList);

        if (dependsOnEntries.length === 0) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" uses a trigger that requires "workflows" references, but none are configured. Skipping.`,
          });

          continue;
        }

        for (const dependsOnReference of dependsOnEntries) {
          const reference: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Reference = dependsOnReference;

          if (entryKeys.has(reference) === false) {
            diagnostics.push({
              severity: 'error',
              message: `Workflow "${workflowKey}" depends on "${reference}" which does not exist. Skipping.`,
            });

            hasError = true;

            break;
          }
        }

        if (hasError === true) {
          continue;
        }
      }

      // Check 3d: duplicate workflow key.
      if (seenKeys.has(workflowKey) === true) {
        diagnostics.push({
          severity: 'error',
          message: `Duplicate workflow "${workflowKey}". Each template must have a unique suffix when used multiple times.`,
        });

        continue;
      }

      const workflowSettings: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowSettings = (typeof entry['with'] === 'object' && entry['with'] !== null) ? entry['with'] as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowSettings : undefined;
      const targets: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Targets = entry['deploy'];

      // Check 3e: publish build scopes, deploy paths, and deploy destinations.
      if (templateName === 'publish') {
        const scopes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Scopes = entry['build'];
        let dockerHubTargetCount: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubTargetCount = 0;
        let ghcrTargetCount: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_GhcrTargetCount = 0;
        let nonCloudflareTargetCount: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_NonCloudflareTargetCount = 0;

        if (Array.isArray(scopes) === true) {
          for (const scopeValue of scopes) {
            const scope: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Scope = scopeValue;

            if (scope === './') {
              diagnostics.push({
                severity: 'error',
                message: `Workflow "${workflowKey}" declares "./" in "build". The build list accepts non-root workspaces only; the root Dockerfile assembles container inputs itself. Skipping.`,
              });

              hasError = true;

              continue;
            }

            const isRegisteredScope: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredScope = typeof scope === 'string' && workspaces[scope] !== undefined;

            if (isRegisteredScope === false) {
              diagnostics.push({
                severity: 'error',
                message: `Scope "${String(scope)}" is not a registered workspace. Skipping.`,
              });

              hasError = true;

              continue;
            }
          }
        }

        if (Array.isArray(targets) === true) {
          for (const targetValue of targets) {
            const target: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Target = (typeof targetValue === 'object' && targetValue !== null) ? targetValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Target : {};
            const targetType: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetType = target['to'];
            const targetTypeName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetTypeName = targetType as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetTypeName;
            const workingDir: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkingDir = target['path'];
            const targetArtifact: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetArtifact = target['artifact'];
            const targetTimeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetTimeoutMinutes = target['timeoutMinutes'];
            const isContainerTarget: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsContainerTarget = targetTypeName === 'docker-hub' || targetTypeName === 'ghcr';
            const containerTargetSettings: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerTargetSettings = (Runner.isPlainObject(target['with']) === true) ? target['with'] as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerTargetSettings : undefined;

            if (targetTypeName === 'docker-hub') {
              dockerHubTargetCount += 1;

              const dockerHubHasLegacyImageNamespace: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasLegacyImageNamespace = containerTargetSettings !== undefined && Object.prototype.hasOwnProperty.call(containerTargetSettings, 'IMAGE_NAMESPACE') === true;
              const dockerHubHasLegacyImageRepository: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasLegacyImageRepository = containerTargetSettings !== undefined && Object.prototype.hasOwnProperty.call(containerTargetSettings, 'IMAGE_REPOSITORY') === true;

              if (dockerHubHasLegacyImageNamespace === true || dockerHubHasLegacyImageRepository === true) {
                diagnostics.push({
                  severity: 'error',
                  message: `Container target "docker-hub" in workflow "${workflowKey}" cannot set with.IMAGE_NAMESPACE or with.IMAGE_REPOSITORY. Move Docker Hub image coordinates into the "dockerHub" section of nova.config.json. Skipping.`,
                });

                hasError = true;
              }

              const dockerHubHasRemovedReadmePath: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasRemovedReadmePath = containerTargetSettings !== undefined && Object.prototype.hasOwnProperty.call(containerTargetSettings, 'README_PATH') === true;
              const dockerHubHasRemovedSyncDescription: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasRemovedSyncDescription = containerTargetSettings !== undefined && Object.prototype.hasOwnProperty.call(containerTargetSettings, 'SYNC_DESCRIPTION') === true;

              if (dockerHubHasRemovedReadmePath === true || dockerHubHasRemovedSyncDescription === true) {
                diagnostics.push({
                  severity: 'error',
                  message: `Container target "docker-hub" in workflow "${workflowKey}" cannot set with.README_PATH or with.SYNC_DESCRIPTION. Publish jobs no longer sync the Docker Hub overview; remove them and run "nova recipe docker-hub sync-identity", which sends README.md. Skipping.`,
                });

                hasError = true;
              }

              if (dockerHub === undefined) {
                diagnostics.push({
                  severity: 'error',
                  message: `Container target "docker-hub" in workflow "${workflowKey}" requires the "dockerHub" section in nova.config.json. Skipping.`,
                });

                hasError = true;
              } else {
                const imageNamespace: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ImageNamespace = dockerHub['namespace'];
                const imageRepository: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ImageRepository = dockerHub['repository'];

                if (Runner.isContainerCoordinateComponent(imageNamespace) === false) {
                  diagnostics.push({
                    severity: 'error',
                    message: `The dockerHub.namespace value "${String(imageNamespace)}" is invalid. Use one lowercase namespace component without a registry host, repository, tag, digest, or slash. Skipping workflow "${workflowKey}".`,
                  });

                  hasError = true;
                }

                if (Runner.isContainerCoordinateComponent(imageRepository) === false) {
                  diagnostics.push({
                    severity: 'error',
                    message: `The dockerHub.repository value "${String(imageRepository)}" is invalid. Use one lowercase repository component without a registry host, namespace, tag, digest, or slash. Skipping workflow "${workflowKey}".`,
                  });

                  hasError = true;
                }

                if (
                  Runner.isContainerCoordinateComponent(imageNamespace) === true
                  && Runner.isContainerCoordinateComponent(imageRepository) === true
                ) {
                  const containerCoordinate: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerCoordinate = `docker.io/${String(imageNamespace)}/${String(imageRepository)}`;

                  if (Runner.isContainerCoordinate(containerCoordinate) === false) {
                    diagnostics.push({
                      severity: 'error',
                      message: `The Docker Hub config resolves to invalid coordinate "${containerCoordinate}". Expected host/namespace/repository with no tag or digest. Skipping workflow "${workflowKey}".`,
                    });

                    hasError = true;
                  }
                }
              }
            }

            if (targetTypeName === 'ghcr') {
              ghcrTargetCount += 1;
            }

            if (targetTypeName !== 'cloudflare-workers' && targetTypeName !== 'cloudflare-pages') {
              nonCloudflareTargetCount += 1;
            }

            if (typeof targetType !== 'string' || buildableTargetTypes.includes(targetTypeName) === false) {
              diagnostics.push({
                severity: 'error',
                message: `Target type "${String(targetType)}" is not supported by template "${templateName}". Allowed target types: ${buildableTargetTypes.join(', ')}. Skipping.`,
              });

              hasError = true;
            }

            if (targetTypeName === 'github-action' && versionStrategy === 'calver') {
              diagnostics.push({
                severity: 'error',
                message: `Target type "github-action" in workflow "${workflowKey}" requires SemVer because its release branch publishes floating major aliases. CalVer projects must use another publish target or change settings.versionStrategy before release history exists.`,
              });

              hasError = true;
            }

            if (
              targetTimeoutMinutes !== undefined
              && (
                typeof targetTimeoutMinutes !== 'number'
                || Number.isInteger(targetTimeoutMinutes) === false
                || targetTimeoutMinutes < 1
                || targetTimeoutMinutes > 360
              )
            ) {
              diagnostics.push({
                severity: 'error',
                message: `Target "${String(targetType)}" in workflow "${workflowKey}" has an invalid "timeoutMinutes" value. Enter a whole number from 1 through 360. Skipping.`,
              });

              hasError = true;
            }

            if (isContainerTarget === true && workingDir !== './') {
              diagnostics.push({
                severity: 'error',
                message: `Container target "${String(targetType)}" in workflow "${workflowKey}" must use path "./" because Nova supports one root-context OCI image per repository. Multiple Docker images per repository are unsupported.`,
              });

              hasError = true;
            }

            const isRegisteredArtifact: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredArtifact = typeof targetArtifact === 'string' && artifacts[targetArtifact] !== undefined;

            if (targetArtifact !== undefined && isRegisteredArtifact === false) {
              diagnostics.push({
                severity: 'error',
                message: `Target artifact "${String(targetArtifact)}" in workflow "${workflowKey}" is not registered under the top-level "artifacts" config. Skipping.`,
              });

              hasError = true;
            }

            if (targetArtifact !== undefined && isContainerTarget === true) {
              diagnostics.push({
                severity: 'error',
                message: `Container target "${String(targetType)}" in workflow "${workflowKey}" cannot select a file artifact because container registries use Nova's OCI handoff. Skipping.`,
              });

              hasError = true;
            }

            if (
              isContainerTarget === true
              && Array.isArray(target['after']) === true
              && target['after'].length > 0
            ) {
              diagnostics.push({
                severity: 'error',
                message: `Container target "${String(targetType)}" in workflow "${workflowKey}" cannot declare "after". Registry jobs fan out independently from the same OCI artifact.`,
              });

              hasError = true;
            }

            const isRegisteredWorkingDir: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredWorkingDir = (isContainerTarget === true) ? workingDir === './' : typeof workingDir === 'string' && workspaces[workingDir] !== undefined;

            if (isRegisteredWorkingDir === false) {
              diagnostics.push({
                severity: 'error',
                message: `Target working directory "${String(workingDir)}" is not a registered workspace. Skipping.`,
              });

              hasError = true;
            }

            if (
              isRegisteredWorkingDir === true
              && isContainerTarget === false
              && typeof workingDir === 'string'
            ) {
              const targetMetadata: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetMetadata = Variables.getTargetMetadata(templateName, targetTypeName);
              const targetWorkspace: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetWorkspace = workspaces[workingDir];
              const isEligibleWorkspace: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsEligibleWorkspace = (
                targetMetadata !== undefined
                && targetWorkspace !== undefined
                && (
                  targetMetadata['workspaceRole'] === undefined
                  || targetWorkspace['role'] === targetMetadata['workspaceRole']
                )
                && (
                  targetMetadata['workspaceNamePrefix'] === undefined
                  || targetWorkspace['name'].startsWith(targetMetadata['workspaceNamePrefix']) === true
                )
              );

              if (
                targetMetadata !== undefined
                && (
                  targetMetadata['workspaceRole'] !== undefined
                  || targetMetadata['workspaceNamePrefix'] !== undefined
                )
                && isEligibleWorkspace === false
              ) {
                diagnostics.push({
                  severity: 'error',
                  message: `Target "${String(targetType)}" in workflow "${workflowKey}" must reference a workspace whose role is "${String(targetMetadata['workspaceRole'])}" and whose name starts with "${String(targetMetadata['workspaceNamePrefix'])}". Skipping.`,
                });

                hasError = true;
              }
            }

            if (targetTypeName === 'ghcr' && containerTargetSettings !== undefined) {
              const ghcrImageRepository: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_GhcrImageRepository = containerTargetSettings['IMAGE_REPOSITORY'];

              if (ghcrImageRepository !== undefined && Runner.isContainerCoordinateComponent(ghcrImageRepository) === false) {
                diagnostics.push({
                  severity: 'error',
                  message: `Container target "${String(targetType)}" in workflow "${workflowKey}" has invalid IMAGE_REPOSITORY "${String(ghcrImageRepository)}". Use one lowercase repository component without a registry host, namespace, tag, digest, or slash.`,
                });

                hasError = true;
              }
            }
          }
        }

        if (hasEnvironmentSelection === true) {
          if (Array.isArray(targets) === false || targets.length === 0) {
            diagnostics.push({
              severity: 'error',
              message: `Workflow "${workflowKey}" declares "environmentSelection" without a Cloudflare Workers or Cloudflare Pages deploy target. Skipping.`,
            });

            hasError = true;
          } else if (nonCloudflareTargetCount > 0) {
            diagnostics.push({
              severity: 'error',
              message: `Workflow "${workflowKey}" mixes Cloudflare environment selection with a deploy target other than Cloudflare Workers or Cloudflare Pages. Keep environment-aware Cloudflare targets in a dedicated publish workflow. Skipping.`,
            });

            hasError = true;
          } else {
            const missingProfilePrefixes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MissingProfilePrefixes = Runner.findMissingProfilePrefixes(targets, environment);

            for (const missingProfilePrefix of missingProfilePrefixes) {
              diagnostics.push({
                severity: 'error',
                message: `Workflow "${workflowKey}": ${missingProfilePrefix}`,
              });

              hasError = true;
            }
          }
        }

        if (dockerHubTargetCount > 1 || ghcrTargetCount > 1) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" declares multiple targets for the same container registry. Nova supports one OCI image per repository, optionally published once to Docker Hub and once to GHCR; multiple Docker images per repository are unsupported.`,
          });

          hasError = true;
        }

        if (containerPlatforms !== undefined && dockerHubTargetCount + ghcrTargetCount === 0) {
          diagnostics.push({
            severity: 'error',
            message: `Workflow "${workflowKey}" declares "containerPlatforms" without a Docker Hub or GHCR target. Container platforms belong to the repository image deliverable. Skipping.`,
          });

          hasError = true;
        }

        if (dockerHubTargetCount + ghcrTargetCount > 0) {
          if (
            runnerImages !== undefined
            && typeof runsOn === 'string'
            && (
              containerPlatforms === undefined
              || Array.isArray(containerPlatforms) === true
            )
          ) {
            const effectiveContainerPlatformList: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatformList = (containerPlatforms === undefined) ? allowedContainerPlatforms : containerPlatforms;

            for (const containerPlatformValue of effectiveContainerPlatformList) {
              const effectiveContainerPlatform: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatform = containerPlatformValue;
              const effectiveContainerPlatformName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatformName = effectiveContainerPlatform as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatformName;

              if (
                typeof effectiveContainerPlatform !== 'string'
                || allowedContainerPlatforms.includes(effectiveContainerPlatformName) === false
              ) {
                continue;
              }

              const containerArchitecture: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerArchitecture = libWorkflowContainerPlatformArchitectures[effectiveContainerPlatformName];

              if (containerArchitecture === undefined) {
                continue;
              }

              let derivedContainerLabel: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DerivedContainerLabel = runsOn;

              if (containerArchitecture === 'arm64' && runsOn.endsWith('-arm') === false) {
                derivedContainerLabel = `${runsOn}-arm`;
              } else if (containerArchitecture === 'x64' && runsOn.endsWith('-arm') === true) {
                derivedContainerLabel = runsOn.slice(0, -4);
              }

              const containerRunnerInfo: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerRunnerInfo = GithubRunnerImages.findLabel(runnerImages, derivedContainerLabel);

              if (
                containerRunnerInfo === undefined
                || containerRunnerInfo['status'] !== 'available'
                || containerRunnerInfo['image']['architecture'] !== containerArchitecture
              ) {
                diagnostics.push({
                  severity: 'error',
                  message: `Workflow "${workflowKey}" container platform "${effectiveContainerPlatformName}" requires runner label "${derivedContainerLabel}", but GitHub's runner-images list does not provide it as an available ${containerArchitecture} label. Skipping.`,
                });

                hasError = true;
              }
            }
          }

          if (containerWorkflowKey !== undefined && containerWorkflowKey !== workflowKey) {
            diagnostics.push({
              severity: 'error',
              message: `Container workflow collision: workflows "${containerWorkflowKey}" and "${workflowKey}" both declare container publishing. Nova supports exactly one OCI deliverable in one publish workflow per repository; multiple Docker images per repository are unsupported.`,
            });

            hasError = true;
          } else {
            containerWorkflowKey = workflowKey;
          }
        }
      }

      // Check 3f: literal-missing across template-level and target-level variables.
      const missingLiterals: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MissingLiterals = [];

      for (const variableEntry of Object.entries(metadata['variables'])) {
        const variableName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VariableName = variableEntry[0];
        const variableMeta: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VariableMeta = variableEntry[1];

        // ROOT_WORKING_DIR carries an implicit "./" default now, so an omitted
        // value resolves to the repository root instead of failing validation.
        if (
          variableMeta['format'] !== 'literal'
          || variableMeta['default'] !== undefined
          || variableName === 'ROOT_WORKING_DIR'
        ) {
          continue;
        }

        const resolved: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Resolved = Variables.resolve(variableName, undefined, workflowSettings, variableMeta);

        if (resolved === variableName) {
          missingLiterals.push(variableName);
        }
      }

      if (templateName === 'publish' && Array.isArray(targets) === true) {
        for (const literalTargetValue of targets) {
          const literalTarget: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTarget = (typeof literalTargetValue === 'object' && literalTargetValue !== null) ? literalTargetValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTarget : {};
          const literalTargetType: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetType = literalTarget['to'];
          const literalTargetTypeName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetTypeName = literalTargetType as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetTypeName;
          const literalTargetSettings: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetSettings = (typeof literalTarget['with'] === 'object' && literalTarget['with'] !== null) ? literalTarget['with'] as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetSettings : undefined;

          if (typeof literalTargetType !== 'string' || buildableTargetTypes.includes(literalTargetTypeName) === false) {
            continue;
          }

          const literalTargetMetadata: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetMetadata = Variables.getTargetMetadata(templateName, literalTargetTypeName);

          if (literalTargetMetadata === undefined) {
            continue;
          }

          for (const literalVariableEntry of Object.entries(literalTargetMetadata['variables'])) {
            const literalVariableName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralVariableName = literalVariableEntry[0];
            const literalVariableMeta: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralVariableMeta = literalVariableEntry[1];

            if (literalVariableMeta['format'] !== 'literal' || literalVariableMeta['default'] !== undefined) {
              continue;
            }

            const literalResolved: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralResolved = Variables.resolve(literalVariableName, literalTargetSettings, workflowSettings, literalVariableMeta);

            if (literalResolved === literalVariableName && missingLiterals.includes(literalVariableName) === false) {
              missingLiterals.push(literalVariableName);
            }
          }

          for (const literalRequiredNameValue of Object.keys(literalTargetMetadata['requiredLiterals'] ?? {})) {
            const literalRequiredName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralRequiredName = literalRequiredNameValue;
            let literalRequiredResolved: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralRequiredResolved = literalRequiredName;

            if (literalTargetSettings !== undefined) {
              literalRequiredResolved = literalTargetSettings[literalRequiredName] ?? literalRequiredName;
            }

            if (literalRequiredResolved === literalRequiredName && missingLiterals.includes(literalRequiredName) === false) {
              missingLiterals.push(literalRequiredName);
            }
          }
        }
      }

      if (missingLiterals.length > 0) {
        diagnostics.push({
          severity: 'error',
          message: `Workflow "${workflowKey}" is missing required literal settings: ${missingLiterals.join(', ')}. Skipping.`,
        });

        hasError = true;
      }

      if (hasError === true) {
        continue;
      }

      // Check 3g: cross-workflow and singleton destination uniqueness.
      if (templateName === 'publish' && Array.isArray(targets) === true) {
        for (const uniqueTargetValue of targets) {
          const uniqueTarget: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTarget = (typeof uniqueTargetValue === 'object' && uniqueTargetValue !== null) ? uniqueTargetValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTarget : {};
          const uniqueTargetType: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetType = uniqueTarget['to'];
          const uniqueTargetTypeName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetTypeName = uniqueTargetType as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetTypeName;
          const uniqueTargetSettings: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetSettings = (typeof uniqueTarget['with'] === 'object' && uniqueTarget['with'] !== null) ? uniqueTarget['with'] as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetSettings : undefined;

          if (typeof uniqueTargetType !== 'string' || buildableTargetTypes.includes(uniqueTargetTypeName) === false) {
            continue;
          }

          const uniqueTargetMetadata: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetMetadata = Variables.getTargetMetadata(templateName, uniqueTargetTypeName);

          if (uniqueTargetMetadata === undefined) {
            continue;
          }

          const uniquenessKey: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniquenessKey = uniqueTargetMetadata['uniquenessKey'];

          if (uniquenessKey === undefined) {
            continue;
          }

          const resolvedValues: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ResolvedValues = [];
          const detailEntries: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DetailEntries = [];

          for (const uniquenessVariableName of uniquenessKey) {
            const uniqueVariableName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableName = uniquenessVariableName;
            const uniqueVariableMeta: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableMeta = uniqueTargetMetadata['variables'][uniqueVariableName];
            const uniqueVariableMetaResolved: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableMetaResolved = uniqueVariableMeta ?? { format: 'literal' };
            let resolvedValue: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ResolvedValue = Variables.resolve(uniqueVariableName, uniqueTargetSettings, workflowSettings, uniqueVariableMetaResolved);

            if (
              uniqueTargetMetadata['requiredLiterals'] !== undefined
              && uniqueTargetMetadata['requiredLiterals'][uniqueVariableName] !== undefined
            ) {
              resolvedValue = uniqueVariableName;

              if (uniqueTargetSettings !== undefined) {
                resolvedValue = uniqueTargetSettings[uniqueVariableName] ?? uniqueVariableName;
              }
            }

            resolvedValues.push(resolvedValue);

            detailEntries.push(`${uniqueVariableName}=${resolvedValue}`);
          }

          const composite: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Composite = [
            uniqueTargetTypeName,
            ...resolvedValues,
          ].join('::');
          const existing: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Existing = uniquenessMap.get(composite);

          if (existing !== undefined) {
            if (detailEntries.length === 0) {
              if (existing === workflowKey) {
                diagnostics.push({
                  severity: 'error',
                  message: `Singleton target violation: workflow "${workflowKey}" declares multiple "${uniqueTargetTypeName}" targets, but only one is allowed.`,
                });
              } else {
                diagnostics.push({
                  severity: 'error',
                  message: `Singleton target collision: only one "${uniqueTargetTypeName}" target may be declared across all workflows. Found in workflow "${existing}" and again in workflow "${workflowKey}".`,
                });
              }
            } else if (existing === workflowKey) {
              diagnostics.push({
                severity: 'error',
                message: `Destination collision in workflow "${workflowKey}": multiple "${uniqueTargetTypeName}" targets declare the same destination (${detailEntries.join(', ')}). Each destination must be declared in only one target.`,
              });
            } else {
              diagnostics.push({
                severity: 'error',
                message: `Cross-workflow destination collision: target "${uniqueTargetTypeName}" with destination (${detailEntries.join(', ')}) is declared in workflow "${existing}" and again in workflow "${workflowKey}". Each destination must be declared in only one workflow.`,
              });
            }

            hasError = true;

            continue;
          }

          uniquenessMap.set(composite, workflowKey);
        }
      }

      if (hasError === false && stepTimeoutMinutesEntry !== undefined) {
        let minimumJobTimeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MinimumJobTimeoutMinutes = (templateName === 'publish') ? 15 : 5;

        if (typeof timeoutMinutes === 'number') {
          minimumJobTimeoutMinutes = timeoutMinutes;
        }

        if (templateName === 'publish') {
          const effectiveBuildTimeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveBuildTimeoutMinutes = (typeof buildTimeoutMinutes === 'number') ? buildTimeoutMinutes : minimumJobTimeoutMinutes;

          minimumJobTimeoutMinutes = Math.min(minimumJobTimeoutMinutes, effectiveBuildTimeoutMinutes);

          if (Array.isArray(targets) === true) {
            for (const clampTargetValue of targets) {
              const clampedTarget: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedTarget = (typeof clampTargetValue === 'object' && clampTargetValue !== null) ? clampTargetValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedTarget : {};
              const clampedTargetTimeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedTargetTimeoutMinutes = clampedTarget['timeoutMinutes'];
              let effectiveTargetTimeoutMinutes: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveTargetTimeoutMinutes = 15;

              if (typeof timeoutMinutes === 'number') {
                effectiveTargetTimeoutMinutes = timeoutMinutes;
              }

              if (typeof clampedTargetTimeoutMinutes === 'number') {
                effectiveTargetTimeoutMinutes = clampedTargetTimeoutMinutes;
              }

              minimumJobTimeoutMinutes = Math.min(minimumJobTimeoutMinutes, effectiveTargetTimeoutMinutes);
            }
          }
        }

        for (const clampStepTimeoutKindEntry of stepTimeoutKinds) {
          const clampedStepTimeoutKind: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedStepTimeoutKind = clampStepTimeoutKindEntry;
          const clampedStepTimeoutValue: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedStepTimeoutValue = stepTimeoutMinutesEntry[clampedStepTimeoutKind];

          if (typeof clampedStepTimeoutValue === 'number' && clampedStepTimeoutValue > minimumJobTimeoutMinutes) {
            diagnostics.push({
              severity: 'warning',
              message: `Workflow "${workflowKey}" sets "stepTimeoutMinutes.${clampedStepTimeoutKind}" to ${clampedStepTimeoutValue}, above its shortest job timeout of ${minimumJobTimeoutMinutes}. Generated steps are clamped to their containing job timeout.`,
            });
          }
        }
      }

      if (hasError === true) {
        continue;
      }

      seenKeys.add(workflowKey);

      const validatedEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ValidatedEntry = entry as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ValidatedEntry;

      workflows.push(validatedEntry);
    }

    return {
      workflows,
      diagnostics,
    };
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Detect Circular Depends On.
   *
   * Walks the workflow-run references for each raw workflow entry and returns
   * true when any circular reference is detected.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_RawEntries} rawEntries - Raw entries.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Returns}
   *
   * @since 0.26.0
   */
  private static detectCircularDependsOn(rawEntries: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_RawEntries): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Returns {
    // Index each entry's workflow-run references by its workflow key so the
    // walk below resolves references without rescanning the raw entries.
    const dependsOnMap: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_DependsOnMap = new Map();

    for (const rawEntryValue of rawEntries) {
      const mapEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapEntry = (typeof rawEntryValue === 'object' && rawEntryValue !== null) ? rawEntryValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapEntry : {};
      const mapKey: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapKey = (typeof mapEntry['name'] === 'string') ? `${String(mapEntry['template'])}-${mapEntry['name']}` : String(mapEntry['template']);
      const mapTriggers: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapTriggers = (Array.isArray(mapEntry['triggers']) === true) ? mapEntry['triggers'] as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapTriggers : [];
      const mapDependsOn: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapDependsOn = Runner.collectWorkflowRunReferences(mapTriggers);

      dependsOnMap.set(mapKey, mapDependsOn);
    }

    for (const dependsOnMapEntry of dependsOnMap.entries()) {
      const startKey: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_StartKey = dependsOnMapEntry[0];
      const startDependsOn: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_StartDependsOn = dependsOnMapEntry[1];

      if (startDependsOn.length === 0) {
        continue;
      }

      const visited: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Visited = new Set();
      const queue: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Queue = [...startDependsOn];

      while (queue.length > 0) {
        const currentId: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_CurrentId = queue.shift() as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_CurrentId;

        // Reaching the start key again closes a real cycle back onto this node.
        // A node merely re-seen along a second path (an acyclic fan-in or
        // diamond) is not a cycle, so it is skipped rather than flagged. The
        // visited set only prevents redundant re-expansion, not cycle signalling.
        if (currentId === startKey) {
          return true;
        }

        if (visited.has(currentId) === true) {
          continue;
        }

        visited.add(currentId);

        const currentDependsOn: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_CurrentDependsOn = dependsOnMap.get(currentId) ?? [];

        for (const dependency of currentDependsOn) {
          queue.push(dependency);
        }
      }
    }

    return false;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Is Non Empty String Array.
   *
   * Returns true when the value is an array with at least one entry whose
   * entries are all non-empty strings, used to range-check the object-form
   * trigger filter lists.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Value} value - Value.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Returns}
   *
   * @since 0.21.0
   */
  private static isNonEmptyStringArray(value: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Value): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Returns {
    return Array.isArray(value) === true
      && value.length > 0
      && value.every((entry) => typeof entry === 'string' && entry.length > 0) === true;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Is Container Coordinate Component.
   *
   * Accepts one lowercase registry coordinate component. Hosts, nested paths,
   * tags, and digests fail because their separators are outside this grammar.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Value} value - Value.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Returns}
   *
   * @since 0.26.0
   */
  private static isContainerCoordinateComponent(value: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Value): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Returns {
    return typeof value === 'string'
      && value.length <= 255
      && LIB_REGEX_PATTERN_DOCKER_IMAGE_COMPONENT.test(value) === true;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Is Container Coordinate.
   *
   * Validates Nova's host/namespace/repository identity shape before a target
   * may be emitted. Registry jobs repeat this check after dynamic resolution.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Value} value - Value.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Returns}
   *
   * @since 0.26.0
   */
  private static isContainerCoordinate(value: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Value): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Returns {
    return (
      value.length <= 255
      && value.split('/').length === 3
      && (
        value.startsWith('docker.io/') === true
        || value.startsWith('ghcr.io/') === true
      )
      && Runner.isContainerCoordinateComponent(value.split('/')[1])
      && Runner.isContainerCoordinateComponent(value.split('/')[2])
    );
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Is Plain Object.
   *
   * Returns true when the value is a non-null, non-array object, used to guard
   * the object-form trigger entries before their fields are inspected.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Value} value - Value.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Returns}
   *
   * @since 0.21.0
   */
  private static isPlainObject(value: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Value): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Returns {
    return typeof value === 'object'
      && value !== null
      && Array.isArray(value) === false;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Collect Workflow Run References.
   *
   * Gathers the sibling workflow keys referenced by every workflow-run trigger
   * object's "workflows" list.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_TriggerList} triggerList - Trigger list.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Returns}
   *
   * @since 0.21.0
   */
  private static collectWorkflowRunReferences(triggerList: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_TriggerList): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Returns {
    const references: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_References = [];

    for (const triggerValue of triggerList) {
      if (Runner.isPlainObject(triggerValue) === false) {
        continue;
      }

      const trigger: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Trigger = triggerValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Trigger;
      const triggerName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_TriggerName = trigger['name'];

      if (
        triggerName !== 'workflow-run-success'
        && triggerName !== 'workflow-run-any'
        && triggerName !== 'workflow-run-failure'
      ) {
        continue;
      }

      if (Runner.isNonEmptyStringArray(trigger['workflows']) === false) {
        continue;
      }

      const workflowReferences: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_WorkflowReferences = trigger['workflows'] as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_WorkflowReferences;

      for (const workflowReference of workflowReferences) {
        references.push(workflowReference);
      }
    }

    return references;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Workflow Migration Hint.
   *
   * Returns the rename diagnostic for the first old-shape workflow field the
   * entry still carries, or undefined when none of the renamed fields are set.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Entry} entry - Entry.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Returns}
   *
   * @since 0.21.0
   */
  private static workflowMigrationHint(entry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Entry): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Returns {
    if (entry['suffix'] !== undefined) {
      return 'Workflow field "suffix" was renamed to "name". Skipping.';
    }

    if (entry['scopes'] !== undefined) {
      return 'Workflow field "scopes" was renamed to "build". Skipping.';
    }

    if (entry['targets'] !== undefined) {
      return 'Workflow field "targets" was renamed to "deploy". Skipping.';
    }

    if (entry['settings'] !== undefined) {
      return 'Workflow field "settings" was renamed to "with". Skipping.';
    }

    if (entry['depends-on'] !== undefined) {
      return 'Workflow field "depends-on" moved onto the workflow-run trigger as "workflows". Skipping.';
    }

    return undefined;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Deploy Migration Hint.
   *
   * Returns the rename diagnostic for the first old-shape deploy field any
   * deploy target still carries, or undefined when the deploy list is clean.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Deploy} deploy - Deploy.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Returns}
   *
   * @since 0.21.0
   */
  private static deployMigrationHint(deploy: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Deploy): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Returns {
    if (Array.isArray(deploy) === false) {
      return undefined;
    }

    for (const deployValue of deploy) {
      if (Runner.isPlainObject(deployValue) === false) {
        continue;
      }

      const deployEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_DeployEntry = deployValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_DeployEntry;

      if (deployEntry['type'] !== undefined) {
        return 'Deploy field "type" was renamed to "to". Skipping.';
      }

      if (deployEntry['workingDir'] !== undefined) {
        return 'Deploy field "workingDir" was renamed to "path". Skipping.';
      }

      if (deployEntry['needs'] !== undefined) {
        return 'Deploy field "needs" was renamed to "after". Skipping.';
      }

      if (deployEntry['settings'] !== undefined) {
        return 'Deploy field "settings" was renamed to "with". Skipping.';
      }
    }

    return undefined;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Env Migration Hint.
   *
   * Returns the migration diagnostic when any workspace still carries the retired
   * "dotenv" block, or undefined when no workspace uses the old-shape env model.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Workspaces} workspaces - Workspaces.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Returns}
   *
   * @since 0.21.0
   */
  private static envMigrationHint(workspaces: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Workspaces): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Returns {
    const workspaceList: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_WorkspaceList = Object.values(workspaces);

    for (const workspace of workspaceList) {
      const workspaceEntry: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_WorkspaceEntry = workspace as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_WorkspaceEntry;

      if (workspaceEntry['dotenv'] !== undefined) {
        return 'Workspace field "dotenv" moved to the top-level "environment" block classified by "secret". Skipping.';
      }
    }

    return undefined;
  }

  /**
   * CLI - Generate - GitHub - Workflows Blueprint Validate - Find Missing Profile Prefixes.
   *
   * Lists each environment-selected target whose scoped deploy credential has no
   * prefix, since an unprefixed name would be read the same way for staging and production.
   *
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Targets}     targets     - Targets.
   * @param {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Environment} environment - Environment.
   *
   * @private
   *
   * @returns {Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Returns}
   *
   * @since 0.59.0
   */
  private static findMissingProfilePrefixes(targets: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Targets, environment: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Environment): Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Returns {
    const messages: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Messages = [];
    const project: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Project = environment['project'];
    const projectPrefix: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_ProjectPrefix = (project === undefined) ? undefined : project['prefix'];
    const workspaces: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Workspaces = environment['workspaces'];

    for (const targetValue of targets) {
      const target: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Target = (Runner.isPlainObject(targetValue) === true) ? targetValue as Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Target : {};
      const targetType: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_TargetType = target['to'];
      const targetPath: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_TargetPath = target['path'];

      if (typeof targetType !== 'string' || typeof targetPath !== 'string') {
        continue;
      }

      const metadata: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Metadata = Variables.getTargetMetadata('publish', targetType);
      const variables: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Variables = (metadata === undefined) ? {} : metadata['variables'];
      const workspace: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Workspace = (workspaces === undefined) ? undefined : workspaces[targetPath];
      const workspacePrefix: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_WorkspacePrefix = (workspace === undefined) ? undefined : workspace['prefix'];
      const hasProjectPrefix: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_HasProjectPrefix = projectPrefix !== undefined && projectPrefix !== '';
      const hasWorkspacePrefix: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_HasWorkspacePrefix = workspacePrefix !== undefined && workspacePrefix !== '';

      for (const variableEntry of Object.entries(variables)) {
        const variableName: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_VariableName = variableEntry[0];
        const variableMeta: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_VariableMeta = variableEntry[1];

        if (variableMeta['auto'] === true || variableMeta['format'] === 'literal') {
          continue;
        }

        if (variableMeta['scope'] === 'account' && hasProjectPrefix === false) {
          messages.push(`Target "${targetType}" at "${targetPath}" reads "${variableName}" per profile, but "environment.project.prefix" is not set. Set it so staging and production read isolated GitHub names. Skipping.`);
        }

        if (variableMeta['scope'] === 'app' && hasWorkspacePrefix === false) {
          messages.push(`Target "${targetType}" at "${targetPath}" reads "${variableName}" per profile, but "environment.workspaces[\"${targetPath}\"].prefix" is not set. Set it so staging and production read isolated GitHub names. Skipping.`);
        }
      }
    }

    return [...new Set(messages)];
  }
}
