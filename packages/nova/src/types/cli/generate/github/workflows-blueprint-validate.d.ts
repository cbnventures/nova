import type { Lib_WorkflowTemplates_Entry } from '../../../lib/workflow-templates.d.ts';
import type {
  Shared_BlueprintConfigWorkflow,
  Shared_GithubRunnerImage_Architecture,
  Shared_GithubRunnerImages,
  Shared_GithubRunnerLabelInfo,
  Shared_NovaConfig_Artifacts,
  Shared_NovaConfig_DockerHub,
  Shared_NovaConfig_Workspaces,
  Shared_NovaConfigEnvironment,
  Shared_NovaConfigEnvironment_Project,
  Shared_NovaConfigEnvironment_Workspaces,
  Shared_NovaConfigEnvironmentProject_Prefix,
  Shared_NovaConfigEnvironmentWorkspace,
  Shared_NovaConfigEnvironmentWorkspace_Prefix,
  Shared_NovaConfigSettings_VersionStrategy,
  Shared_NovaConfigWorkflow_ContainerPlatforms,
  Shared_NovaConfigWorkflow_Settings,
  Shared_NovaConfigWorkflowContainerPlatform,
  Shared_NovaConfigWorkflowEnvironmentSelection,
  Shared_NovaConfigWorkflowTriggerObject_Workflows,
  Shared_NovaConfigWorkspace,
  Shared_WorkflowTemplateTarget,
  Shared_WorkflowTemplateVariable,
  Shared_WorkflowTemplateVariableName,
  Shared_WorkflowTemplateVariables,
} from '../../../shared.d.ts';

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Template Name.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_TemplateName = 'check-sponsor-gated-issues' | 'lock-inactive-issues' | 'publish';

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Target Type.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_TargetType = 'npm' | 'github-action' | 'github-packages' | 'cloudflare-pages' | 'cloudflare-workers' | 'docker-hub' | 'ghcr' | 'github-pages' | 'pfsense' | 'synology' | 'vercel-nextjs';

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Trigger Name.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_TriggerName = 'issues' | 'issue-comment' | 'schedule-weekly' | 'schedule-daily' | 'schedule-monthly' | 'release' | 'tag-push' | 'push' | 'workflow-run-success' | 'workflow-run-any' | 'workflow-run-failure';

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Diagnostic Severity.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_DiagnosticSeverity = 'error' | 'warning';

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Diagnostic.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Diagnostic_Severity = Cli_Generate_Github_WorkflowsBlueprintValidate_DiagnosticSeverity;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Diagnostic_Message = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Diagnostic = {
  severity: Cli_Generate_Github_WorkflowsBlueprintValidate_Diagnostic_Severity;
  message: Cli_Generate_Github_WorkflowsBlueprintValidate_Diagnostic_Message;
};

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Result.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Result_Workflows = Shared_BlueprintConfigWorkflow[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Result_Diagnostics = Cli_Generate_Github_WorkflowsBlueprintValidate_Diagnostic[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Result = {
  workflows: Cli_Generate_Github_WorkflowsBlueprintValidate_Result_Workflows;
  diagnostics: Cli_Generate_Github_WorkflowsBlueprintValidate_Result_Diagnostics;
};

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Allowed Templates.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_AllowedTemplates = Cli_Generate_Github_WorkflowsBlueprintValidate_TemplateName[];

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Buildable Target Types.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_BuildableTargetTypes = Cli_Generate_Github_WorkflowsBlueprintValidate_TargetType[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_AllowedContainerPlatforms = Shared_NovaConfigWorkflow_ContainerPlatforms;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Valid Triggers By Template.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_ValidTriggersByTemplate = Record<Cli_Generate_Github_WorkflowsBlueprintValidate_TemplateName, Cli_Generate_Github_WorkflowsBlueprintValidate_TriggerName[]>;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Collect Workflow Run References.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_TriggerList = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Returns = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_References = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_Trigger = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_TriggerName = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_CollectWorkflowRunReferences_WorkflowReferences = string[];

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Deploy Migration Hint.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Deploy = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_Returns = string | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DeployMigrationHint_DeployEntry = Record<string, unknown>;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Detect Circular Depends On.
 *
 * @since 0.26.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_RawEntries = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Returns = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_DependsOnMap = Map<string, string[]>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapEntry = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapKey = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapTriggers = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_MapDependsOn = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_StartKey = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_StartDependsOn = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Visited = Set<string>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_Queue = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_CurrentId = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_DetectCircularDependsOn_CurrentDependsOn = string[];

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Env Migration Hint.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Workspaces = Shared_NovaConfig_Workspaces;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_Returns = string | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_WorkspaceList = Shared_NovaConfigWorkspace[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_EnvMigrationHint_WorkspaceEntry = Record<string, unknown>;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Find Missing Profile Prefixes.
 *
 * @since 0.59.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Targets = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Environment = Shared_NovaConfigEnvironment;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Returns = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Messages = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Project = Shared_NovaConfigEnvironment_Project | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_ProjectPrefix = Shared_NovaConfigEnvironmentProject_Prefix | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Workspaces = Shared_NovaConfigEnvironment_Workspaces | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Target = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_TargetType = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_TargetPath = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Metadata = Shared_WorkflowTemplateTarget | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Variables = Shared_WorkflowTemplateVariables;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_Workspace = Shared_NovaConfigEnvironmentWorkspace | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_WorkspacePrefix = Shared_NovaConfigEnvironmentWorkspace_Prefix | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_HasProjectPrefix = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_HasWorkspacePrefix = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_VariableName = Shared_WorkflowTemplateVariableName;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_FindMissingProfilePrefixes_VariableMeta = Shared_WorkflowTemplateVariable;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Is Container Coordinate.
 *
 * @since 0.26.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Value = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinate_Returns = boolean;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Is Container Coordinate Component.
 *
 * @since 0.26.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Value = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsContainerCoordinateComponent_Returns = boolean;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Is Non Empty String Array.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Value = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsNonEmptyStringArray_Returns = boolean;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Is Plain Object.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Value = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_IsPlainObject_Returns = boolean;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Validate.
 *
 * @since 0.26.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawWorkflows = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Workspaces = Shared_NovaConfig_Workspaces;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VersionStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Environment = Shared_NovaConfigEnvironment;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Artifacts = Shared_NovaConfig_Artifacts;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHub = Shared_NovaConfig_DockerHub | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunnerImages = Shared_GithubRunnerImages | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsWorkflows = Shared_BlueprintConfigWorkflow[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnosticSeverity = 'error' | 'warning';

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnosticMessage = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnostic = {
  severity: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnosticSeverity;
  message: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnosticMessage;
};

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnostics = Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnostic[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Returns = {
  workflows: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsWorkflows;
  diagnostics: Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnostics;
};

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Diagnostics = Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ReturnsDiagnostic[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Workflows = Shared_BlueprintConfigWorkflow[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SeenKeys = Set<string>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniquenessMap = Map<string, string>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerWorkflowKey = string | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawEntries = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvMigration = string | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EntryKeys = Set<string>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawKeyEntry = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Entry = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowMigration = string | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DeployMigration = string | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Template = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Suffix = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Triggers = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasError = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasWorkflowRunTrigger = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TemplateName = 'check-sponsor-gated-issues' | 'lock-inactive-issues' | 'publish';

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Metadata = Lib_WorkflowTemplates_Entry | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SuffixValue = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowKey = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunsOn = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TimeoutMinutes = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_BuildTimeoutMinutes = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutMinutes = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutMinutesEntry = Record<string, unknown> | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutKinds = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RawEnvironmentSelection = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatforms = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerName = 'issues' | 'issue-comment' | 'schedule-weekly' | 'schedule-daily' | 'schedule-monthly' | 'release' | 'tag-push' | 'push' | 'workflow-run-success' | 'workflow-run-any' | 'workflow-run-failure';

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ValidTriggers = Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerName[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelection = Shared_NovaConfigWorkflowEnvironmentSelection | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasEnvironmentSelection = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_RunnerInfo = Shared_GithubRunnerLabelInfo | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutKind = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsKnownStepTimeoutKind = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_StepTimeoutValue = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionEntry = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionKeys = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTags = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasExactEnvironmentSelectionKeys = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTagsEntry = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentSelectionVersionTagKeys = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasExactEnvironmentSelectionVersionTagKeys = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentProfiles = Shared_NovaConfigEnvironment['profiles'];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatformList = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_SeenContainerPlatforms = Set<Shared_NovaConfigWorkflowContainerPlatform>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatform = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerPlatformName = Shared_NovaConfigWorkflowContainerPlatform;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerList = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Trigger = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObject = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectName = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectNameValue = Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerName;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectBranches = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectPaths = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObjectTags = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasVersionTagTrigger = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_HasUnsupportedEnvironmentTrigger = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTrigger = Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Trigger;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerObject = Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerObject;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EnvironmentTriggerName = Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TriggerName;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DependsOnEntries = Shared_NovaConfigWorkflowTriggerObject_Workflows;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Reference = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkflowSettings = Shared_NovaConfigWorkflow_Settings | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Targets = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Scopes = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubTargetCount = number;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_GhcrTargetCount = number;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_NonCloudflareTargetCount = number;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Scope = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredScope = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Target = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetType = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetTypeName = 'npm' | 'github-action' | 'github-packages' | 'cloudflare-pages' | 'cloudflare-workers' | 'docker-hub' | 'ghcr' | 'github-pages' | 'pfsense' | 'synology' | 'vercel-nextjs';

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_WorkingDir = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetArtifact = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetTimeoutMinutes = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsContainerTarget = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerTargetSettings = Record<string, unknown> | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasLegacyImageNamespace = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasLegacyImageRepository = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasRemovedReadmePath = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DockerHubHasRemovedSyncDescription = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ImageNamespace = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ImageRepository = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerCoordinate = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredArtifact = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsRegisteredWorkingDir = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetMetadata = Shared_WorkflowTemplateTarget | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_TargetWorkspace = Shared_NovaConfigWorkspace | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_IsEligibleWorkspace = boolean;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_GhcrImageRepository = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MissingProfilePrefixes = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatformList = unknown[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatform = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveContainerPlatformName = Shared_NovaConfigWorkflowContainerPlatform;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerArchitecture = Shared_GithubRunnerImage_Architecture | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DerivedContainerLabel = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ContainerRunnerInfo = Shared_GithubRunnerLabelInfo | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MissingLiterals = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VariableName = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_VariableMeta = Shared_WorkflowTemplateVariable;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Resolved = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTarget = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetType = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetTypeName = 'npm' | 'github-action' | 'github-packages' | 'cloudflare-pages' | 'cloudflare-workers' | 'docker-hub' | 'ghcr' | 'github-pages' | 'pfsense' | 'synology' | 'vercel-nextjs';

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetSettings = Shared_NovaConfigWorkflow_Settings | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralTargetMetadata = Shared_WorkflowTemplateTarget | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralVariableName = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralVariableMeta = Shared_WorkflowTemplateVariable;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralResolved = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralRequiredName = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_LiteralRequiredResolved = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTarget = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetType = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetTypeName = 'npm' | 'github-action' | 'github-packages' | 'cloudflare-pages' | 'cloudflare-workers' | 'docker-hub' | 'ghcr' | 'github-pages' | 'pfsense' | 'synology' | 'vercel-nextjs';

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetSettings = Shared_NovaConfigWorkflow_Settings | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueTargetMetadata = Shared_WorkflowTemplateTarget | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniquenessKey = string[] | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ResolvedValues = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_DetailEntries = string[];

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableName = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableMeta = Shared_WorkflowTemplateVariable | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_UniqueVariableMetaResolved = Shared_WorkflowTemplateVariable;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ResolvedValue = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Composite = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_Existing = string | undefined;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_MinimumJobTimeoutMinutes = number;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveBuildTimeoutMinutes = number;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedTarget = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedTargetTimeoutMinutes = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_EffectiveTargetTimeoutMinutes = number;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedStepTimeoutKind = string;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ClampedStepTimeoutValue = unknown;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_Validate_ValidatedEntry = Shared_BlueprintConfigWorkflow;

/**
 * CLI - Generate - GitHub - Workflows Blueprint Validate - Runner - Workflow Migration Hint.
 *
 * @since 0.21.0
 */
export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Entry = Record<string, unknown>;

export type Cli_Generate_Github_WorkflowsBlueprintValidate_Runner_WorkflowMigrationHint_Returns = string | undefined;
