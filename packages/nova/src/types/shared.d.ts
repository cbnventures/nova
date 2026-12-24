import type {
  EmitAndSemanticDiagnosticsBuilderProgram,
  WatchOfConfigFile,
} from 'typescript';

/**
 * Shared - Active Vitest.
 *
 * @since 0.21.0
 */
export type Shared_ActiveVitest_Factory = () => void | Promise<void>;

export type Shared_ActiveVitest_Describe = (name: string, factory: Shared_ActiveVitest_Factory) => void;

export type Shared_ActiveVitest_It_Timeout = number;

export type Shared_ActiveVitest_It = (name: string, factory: Shared_ActiveVitest_Factory, timeout?: Shared_ActiveVitest_It_Timeout) => void;

export type Shared_ActiveVitest = {
  describe: Shared_ActiveVitest_Describe;
  it: Shared_ActiveVitest_It;
};

/**
 * Shared - Artifact Assembly Operation.
 *
 * @since 0.38.0
 */
export type Shared_ArtifactAssemblyOperation_Kind = 'directory' | 'file';

export type Shared_ArtifactAssemblyOperation_Source = string;

export type Shared_ArtifactAssemblyOperation_Destination = string;

export type Shared_ArtifactAssemblyOperation_Mode = number;

export type Shared_ArtifactAssemblyOperation = {
  kind: Shared_ArtifactAssemblyOperation_Kind;
  source: Shared_ArtifactAssemblyOperation_Source;
  destination: Shared_ArtifactAssemblyOperation_Destination;
  mode: Shared_ArtifactAssemblyOperation_Mode;
};

/**
 * Shared - Border Characters.
 *
 * @since 0.15.0
 */
export type Shared_BorderCharacters_TopLeft = string;

export type Shared_BorderCharacters_TopRight = string;

export type Shared_BorderCharacters_BottomLeft = string;

export type Shared_BorderCharacters_BottomRight = string;

export type Shared_BorderCharacters_Horizontal = string;

export type Shared_BorderCharacters_Vertical = string;

export type Shared_BorderCharacters = {
  topLeft: Shared_BorderCharacters_TopLeft;
  topRight: Shared_BorderCharacters_TopRight;
  bottomLeft: Shared_BorderCharacters_BottomLeft;
  bottomRight: Shared_BorderCharacters_BottomRight;
  horizontal: Shared_BorderCharacters_Horizontal;
  vertical: Shared_BorderCharacters_Vertical;
};

/**
 * Shared - Border Style.
 *
 * @since 0.11.0
 */
export type Shared_BorderStyle = 'box' | 'round' | 'thick';

/**
 * Shared - Changelog Entry.
 *
 * @since 0.13.0
 */
export type Shared_ChangelogEntry_Package = string;

export type Shared_ChangelogEntry_Category = 'updated' | 'fixed' | 'added' | 'removed';

export type Shared_ChangelogEntry_Bump = 'major' | 'minor' | 'patch';

export type Shared_ChangelogEntry_Message = string;

export type Shared_ChangelogEntry_FilePath = string;

export type Shared_ChangelogEntry = {
  package: Shared_ChangelogEntry_Package;
  category: Shared_ChangelogEntry_Category;
  bump?: Shared_ChangelogEntry_Bump;
  message: Shared_ChangelogEntry_Message;
  filePath: Shared_ChangelogEntry_FilePath;
};

/**
 * Shared - Changelog Fold Action.
 *
 * @since 0.39.0
 */
export type Shared_ChangelogFoldAction = 'add' | 'edit' | 'remove' | 'merge';

/**
 * Shared - Changelog Section.
 *
 * @since 0.39.0
 */
export type Shared_ChangelogSection_Header = string;

export type Shared_ChangelogSection_Version = string;

export type Shared_ChangelogSection_Build = number;

export type Shared_ChangelogSection_Categories = Map<Shared_ChangelogEntry_Category, Shared_ChangelogEntry_Message[]>;

export type Shared_ChangelogSection_Uncategorized = Shared_ChangelogEntry_Message[];

export type Shared_ChangelogSection = {
  header: Shared_ChangelogSection_Header;
  version: Shared_ChangelogSection_Version;
  build?: Shared_ChangelogSection_Build;
  categories: Shared_ChangelogSection_Categories;
  uncategorized: Shared_ChangelogSection_Uncategorized;
};

/**
 * Shared - Changelog Document.
 *
 * @since 0.39.0
 */
export type Shared_ChangelogDocument_PackageHeading = string;

export type Shared_ChangelogDocument_Sections = Shared_ChangelogSection[];

export type Shared_ChangelogDocument = {
  packageHeading: Shared_ChangelogDocument_PackageHeading;
  sections: Shared_ChangelogDocument_Sections;
};

/**
 * Shared - Changelog Lock Step Native Workspace.
 *
 * @since 0.55.0
 */
export type Shared_ChangelogLockStepNativeWorkspace_PackageName = Shared_ChangelogEntry_Package;

export type Shared_ChangelogLockStepNativeWorkspace_PackageDirectory = string;

export type Shared_ChangelogLockStepNativeWorkspace_CurrentVersion = string;

export type Shared_ChangelogLockStepNativeWorkspace_ChangelogPath = string;

export type Shared_ChangelogLockStepNativeWorkspace_Document = Shared_ChangelogDocument;

export type Shared_ChangelogLockStepNativeWorkspace_Section = Shared_ChangelogSection;

export type Shared_ChangelogLockStepNativeWorkspace_AndroidBuild = number | undefined;

export type Shared_ChangelogLockStepNativeWorkspace_AppleBuild = number | undefined;

export type Shared_ChangelogLockStepNativeWorkspace_NativeBuild = number;

export type Shared_ChangelogLockStepNativeWorkspace = {
  packageName: Shared_ChangelogLockStepNativeWorkspace_PackageName;
  packageDirectory: Shared_ChangelogLockStepNativeWorkspace_PackageDirectory;
  currentVersion: Shared_ChangelogLockStepNativeWorkspace_CurrentVersion;
  changelogPath: Shared_ChangelogLockStepNativeWorkspace_ChangelogPath;
  document: Shared_ChangelogLockStepNativeWorkspace_Document;
  section: Shared_ChangelogLockStepNativeWorkspace_Section;
  androidBuild: Shared_ChangelogLockStepNativeWorkspace_AndroidBuild;
  appleBuild: Shared_ChangelogLockStepNativeWorkspace_AppleBuild;
  nativeBuild: Shared_ChangelogLockStepNativeWorkspace_NativeBuild;
};

/**
 * Shared - Changelog Notes Workspace.
 *
 * @since 0.50.0
 */
export type Shared_ChangelogNotesWorkspace_Name = string;

export type Shared_ChangelogNotesWorkspace_Content = string;

export type Shared_ChangelogNotesWorkspace = {
  name: Shared_ChangelogNotesWorkspace_Name;
  content: Shared_ChangelogNotesWorkspace_Content;
};

/**
 * Shared - Changelog Options.
 *
 * @since 0.13.0
 */
export type Shared_ChangelogOptions_Record = true;

export type Shared_ChangelogOptions_Release = true;

export type Shared_ChangelogOptions_Fold = true;

export type Shared_ChangelogOptions_Notes = true;

export type Shared_ChangelogOptions_Add = true;

export type Shared_ChangelogOptions_Edit = true;

export type Shared_ChangelogOptions_Remove = true;

export type Shared_ChangelogOptions_Package = string;

export type Shared_ChangelogOptions_Category = string;

export type Shared_ChangelogOptions_Bump = string;

export type Shared_ChangelogOptions_Message = string;

export type Shared_ChangelogOptions_DryRun = true;

export type Shared_ChangelogOptions_Version = string;

export type Shared_ChangelogOptions_Entry = string;

export type Shared_ChangelogOptions_Match = string;

export type Shared_ChangelogOptions_MergeFrom = string;

export type Shared_ChangelogOptions_UncategorizedAs = string;

export type Shared_ChangelogOptions_BuildBump = boolean;

export type Shared_ChangelogOptions_TestBuild = true;

export type Shared_ChangelogOptions = {
  record?: Shared_ChangelogOptions_Record;
  release?: Shared_ChangelogOptions_Release;
  fold?: Shared_ChangelogOptions_Fold;
  notes?: Shared_ChangelogOptions_Notes;
  add?: Shared_ChangelogOptions_Add;
  edit?: Shared_ChangelogOptions_Edit;
  remove?: Shared_ChangelogOptions_Remove;
  package?: Shared_ChangelogOptions_Package;
  category?: Shared_ChangelogOptions_Category;
  bump?: Shared_ChangelogOptions_Bump;
  message?: Shared_ChangelogOptions_Message;
  dryRun?: Shared_ChangelogOptions_DryRun;
  version?: Shared_ChangelogOptions_Version;
  entry?: Shared_ChangelogOptions_Entry;
  match?: Shared_ChangelogOptions_Match;
  mergeFrom?: Shared_ChangelogOptions_MergeFrom;
  uncategorizedAs?: Shared_ChangelogOptions_UncategorizedAs;
  buildBump?: Shared_ChangelogOptions_BuildBump;
  testBuild?: Shared_ChangelogOptions_TestBuild;
};

/**
 * Shared - Command Arguments.
 *
 * @since 0.62.0
 */
export type Shared_CommandArgument = string;

export type Shared_CommandArguments = Shared_CommandArgument[];

/**
 * Shared - Corepack Package Manager.
 *
 * @since 0.26.0
 */
export type Shared_CorepackPackageManager = 'npm' | 'pnpm' | 'yarn';

export type Shared_CorepackPackageManagerDescriptor_Name = Shared_CorepackPackageManager;

export type Shared_CorepackPackageManagerDescriptor_Version = string;

export type Shared_CorepackPackageManagerDescriptor_Value = string;

export type Shared_CorepackPackageManagerDescriptor = {
  name: Shared_CorepackPackageManagerDescriptor_Name;
  version: Shared_CorepackPackageManagerDescriptor_Version;
  value: Shared_CorepackPackageManagerDescriptor_Value;
};

export type Shared_CorepackCommand = 'corepack' | 'npm';

export type Shared_CorepackSpawnInvocation_Command = string;

export type Shared_CorepackSpawnInvocation_CommandArguments = string[];

export type Shared_CorepackSpawnInvocation = {
  command: Shared_CorepackSpawnInvocation_Command;
  commandArguments: Shared_CorepackSpawnInvocation_CommandArguments;
};

/**
 * Shared - Coverage Badge.
 *
 * @since 0.49.0
 */
export type Shared_CoverageBadge_Minimum = number;

export type Shared_CoverageBadge_DocsPath = string;

export type Shared_CoverageBadge = {
  minimum: Shared_CoverageBadge_Minimum;
  docsPath?: Shared_CoverageBadge_DocsPath;
};

/**
 * Shared - Cross Env Result.
 *
 * @since 0.49.0
 */
export type Shared_CrossEnvResult_Code = number | null;

export type Shared_CrossEnvResult_Signal = NodeJS.Signals | null;

export type Shared_CrossEnvResult = {
  code: Shared_CrossEnvResult_Code;
  signal: Shared_CrossEnvResult_Signal;
};

/**
 * Shared - Description Destination.
 *
 * @since 0.49.0
 */
export type Shared_DescriptionDestination_Kind = 'docker-hub' | 'github-action' | 'pfsense';

export type Shared_DescriptionDestination_Label = string;

export type Shared_DescriptionDestination_Limit = number;

export type Shared_DescriptionDestination_OverrideField = string;

export type Shared_DescriptionDestination_Override = string | undefined;

export type Shared_DescriptionDestination = {
  kind: Shared_DescriptionDestination_Kind;
  label: Shared_DescriptionDestination_Label;
  limit: Shared_DescriptionDestination_Limit;
  overrideField: Shared_DescriptionDestination_OverrideField;
  override: Shared_DescriptionDestination_Override;
};

export type Shared_DescriptionDestinations = Shared_DescriptionDestination[];

/**
 * Shared - Keyword Destination.
 *
 * @since 0.49.0
 */
export type Shared_KeywordDestination_Kind = 'github-topics' | 'homebridge-plugin';

export type Shared_KeywordDestination_Label = string;

export type Shared_KeywordDestination_MaxCount = number | undefined;

export type Shared_KeywordDestination_MaxLength = number | undefined;

export type Shared_KeywordDestination_TopicFormat = boolean;

export type Shared_KeywordDestination_RequiredKeyword = string | undefined;

export type Shared_KeywordDestination_OverrideField = string | undefined;

export type Shared_KeywordDestination_OverrideKeyword = string;

export type Shared_KeywordDestination_Override = Shared_KeywordDestination_OverrideKeyword[] | undefined;

export type Shared_KeywordDestination = {
  kind: Shared_KeywordDestination_Kind;
  label: Shared_KeywordDestination_Label;
  maxCount: Shared_KeywordDestination_MaxCount;
  maxLength: Shared_KeywordDestination_MaxLength;
  topicFormat: Shared_KeywordDestination_TopicFormat;
  requiredKeyword: Shared_KeywordDestination_RequiredKeyword;
  overrideField: Shared_KeywordDestination_OverrideField;
  override: Shared_KeywordDestination_Override;
};

export type Shared_KeywordDestinations = Shared_KeywordDestination[];

/**
 * Shared - Dialog Action.
 *
 * @since 0.11.0
 */
export type Shared_DialogAction = 'save' | 'cancel' | 'back';

/**
 * Shared - Docker Image Profile.
 *
 * @since 0.29.0
 */
export type Shared_DockerImageProfile = 'astro-node' | 'background-service' | 'container-native' | 'http-service' | 'nextjs-standalone' | 'static-site';

/**
 * Shared - Docker Packaging.
 *
 * @since 0.34.0
 */
export type Shared_DockerPackagingStringMap = Record<string, string>;

export type Shared_DockerPackagingServiceKind = 'longrun' | 'oneshot';

export type Shared_DockerPackagingService_Command = string;

export type Shared_DockerPackagingService_Critical = boolean;

export type Shared_DockerPackagingService_Dependency = string;

export type Shared_DockerPackagingService_Dependencies = Shared_DockerPackagingService_Dependency[];

export type Shared_DockerPackagingService_Down = string;

export type Shared_DockerPackagingService_Environment = Shared_DockerPackagingStringMap;

export type Shared_DockerPackagingService_FinishCommand = string;

export type Shared_DockerPackagingService_HealthCommand = string;

export type Shared_DockerPackagingService_Kind = Shared_DockerPackagingServiceKind;

export type Shared_DockerPackagingService_Name = string;

export type Shared_DockerPackagingService_Port = number;

export type Shared_DockerPackagingService_Ports = Shared_DockerPackagingService_Port[];

export type Shared_DockerPackagingService_RequiredForHealth = boolean;

export type Shared_DockerPackagingService_RunAsRoot = boolean;

export type Shared_DockerPackagingService_Workspace = string;

export type Shared_DockerPackagingService_WritablePath = string;

export type Shared_DockerPackagingService_WritablePaths = Shared_DockerPackagingService_WritablePath[];

export type Shared_DockerPackagingService = {
  command: Shared_DockerPackagingService_Command;
  critical: Shared_DockerPackagingService_Critical;
  dependencies: Shared_DockerPackagingService_Dependencies;
  down?: Shared_DockerPackagingService_Down;
  environment: Shared_DockerPackagingService_Environment;
  finishCommand?: Shared_DockerPackagingService_FinishCommand;
  healthCommand?: Shared_DockerPackagingService_HealthCommand;
  kind: Shared_DockerPackagingService_Kind;
  name: Shared_DockerPackagingService_Name;
  port?: Shared_DockerPackagingService_Port;
  ports?: Shared_DockerPackagingService_Ports;
  requiredForHealth: Shared_DockerPackagingService_RequiredForHealth;
  runAsRoot: Shared_DockerPackagingService_RunAsRoot;
  workspace: Shared_DockerPackagingService_Workspace;
  writablePaths: Shared_DockerPackagingService_WritablePaths;
};

export type Shared_DockerPackagingServices = Shared_DockerPackagingService[];

export type Shared_DockerPackagingServicesByName = Map<string, Shared_DockerPackagingService>;

export type Shared_DockerPackagingServiceInput_Command = string;

export type Shared_DockerPackagingServiceInput_Critical = boolean;

export type Shared_DockerPackagingServiceInput_Dependency = string;

export type Shared_DockerPackagingServiceInput_Dependencies = Shared_DockerPackagingServiceInput_Dependency[];

export type Shared_DockerPackagingServiceInput_Environment = Shared_DockerPackagingStringMap;

export type Shared_DockerPackagingServiceInput_FinishCommand = string;

export type Shared_DockerPackagingServiceInput_HealthCommand = string;

export type Shared_DockerPackagingServiceInput_Kind = Shared_DockerPackagingServiceKind;

export type Shared_DockerPackagingServiceInput_Name = string;

export type Shared_DockerPackagingServiceInput_Port = number;

export type Shared_DockerPackagingServiceInput_RequiredForHealth = boolean;

export type Shared_DockerPackagingServiceInput_RunAsRoot = boolean;

export type Shared_DockerPackagingServiceInput_WritablePath = string;

export type Shared_DockerPackagingServiceInput_WritablePaths = Shared_DockerPackagingServiceInput_WritablePath[];

export type Shared_DockerPackagingServiceInput = {
  command?: Shared_DockerPackagingServiceInput_Command;
  critical?: Shared_DockerPackagingServiceInput_Critical;
  dependencies?: Shared_DockerPackagingServiceInput_Dependencies;
  environment?: Shared_DockerPackagingServiceInput_Environment;
  finishCommand?: Shared_DockerPackagingServiceInput_FinishCommand;
  healthCommand?: Shared_DockerPackagingServiceInput_HealthCommand;
  kind?: Shared_DockerPackagingServiceInput_Kind;
  name: Shared_DockerPackagingServiceInput_Name;
  port?: Shared_DockerPackagingServiceInput_Port;
  requiredForHealth?: Shared_DockerPackagingServiceInput_RequiredForHealth;
  runAsRoot?: Shared_DockerPackagingServiceInput_RunAsRoot;
  writablePaths?: Shared_DockerPackagingServiceInput_WritablePaths;
};

export type Shared_DockerPackagingServiceInputs = Shared_DockerPackagingServiceInput[];

export type Shared_DockerPackagingWorkspace_BuildNetwork = 'default' | 'none';

export type Shared_DockerPackagingWorkspace_BuildScript = string;

export type Shared_DockerPackagingWorkspace_PackageName = string;

export type Shared_DockerPackagingWorkspace_Path = string;

export type Shared_DockerPackagingWorkspace_Profile = Shared_DockerImageProfile;

export type Shared_DockerPackagingWorkspace_RuntimePath = string;

export type Shared_DockerPackagingWorkspace_RuntimePaths = Shared_DockerPackagingWorkspace_RuntimePath[];

export type Shared_DockerPackagingWorkspace_SourceFile = string;

export type Shared_DockerPackagingWorkspace_SourceGroup = Shared_DockerPackagingWorkspace_SourceFile[];

export type Shared_DockerPackagingWorkspace_Source = Shared_DockerPackagingWorkspace_SourceFile | Shared_DockerPackagingWorkspace_SourceGroup;

export type Shared_DockerPackagingWorkspace_Sources = Shared_DockerPackagingWorkspace_Source[];

export type Shared_DockerPackagingWorkspace = {
  buildNetwork?: Shared_DockerPackagingWorkspace_BuildNetwork;
  buildScript?: Shared_DockerPackagingWorkspace_BuildScript;
  packageName: Shared_DockerPackagingWorkspace_PackageName;
  path: Shared_DockerPackagingWorkspace_Path;
  profile: Shared_DockerPackagingWorkspace_Profile;
  runtimePaths: Shared_DockerPackagingWorkspace_RuntimePaths;
  sources?: Shared_DockerPackagingWorkspace_Sources;
};

export type Shared_DockerPackagingWorkspaces = Shared_DockerPackagingWorkspace[];

/**
 * Shared - Docker Packaging - Manifest Version 2.
 *
 * @since 0.49.0
 */
export type Shared_DockerPackagingArgument_Name = string;

export type Shared_DockerPackagingArgument_Quoted = boolean;

export type Shared_DockerPackagingArgument_Value = string;

export type Shared_DockerPackagingArgument = {
  name: Shared_DockerPackagingArgument_Name;
  quoted?: Shared_DockerPackagingArgument_Quoted;
  value?: Shared_DockerPackagingArgument_Value;
};

export type Shared_DockerPackagingArguments = Shared_DockerPackagingArgument[];

export type Shared_DockerPackagingComment = string[];

export type Shared_DockerPackagingComposeEnvironmentFile_Path = string;

export type Shared_DockerPackagingComposeEnvironmentFile_Required = boolean;

export type Shared_DockerPackagingComposeEnvironmentFile = {
  path: Shared_DockerPackagingComposeEnvironmentFile_Path;
  required?: Shared_DockerPackagingComposeEnvironmentFile_Required;
};

export type Shared_DockerPackagingComposeEnvironmentFileEntry = string | Shared_DockerPackagingComposeEnvironmentFile;

export type Shared_DockerPackagingComposeNetworkValue = boolean | number | string;

export type Shared_DockerPackagingComposeNetwork = Record<string, Shared_DockerPackagingComposeNetworkValue>;

export type Shared_DockerPackagingComposeVolume_Comment = Shared_DockerPackagingComment;

export type Shared_DockerPackagingComposeVolume_ReadOnly = boolean;

export type Shared_DockerPackagingComposeVolume_Source = string;

export type Shared_DockerPackagingComposeVolume_Target = string;

export type Shared_DockerPackagingComposeVolume = {
  comment?: Shared_DockerPackagingComposeVolume_Comment;
  readOnly?: Shared_DockerPackagingComposeVolume_ReadOnly;
  source: Shared_DockerPackagingComposeVolume_Source;
  target: Shared_DockerPackagingComposeVolume_Target;
};

export type Shared_DockerPackagingExecutable_Name = string;

export type Shared_DockerPackagingExecutable_Path = string;

export type Shared_DockerPackagingExecutable = {
  name?: Shared_DockerPackagingExecutable_Name;
  path: Shared_DockerPackagingExecutable_Path;
};

export type Shared_DockerPackagingImage_Reference = string;

export type Shared_DockerPackagingImage = {
  reference: Shared_DockerPackagingImage_Reference;
};

export type Shared_DockerPackagingImageAlias = 'debian' | 'node';

export type Shared_DockerPackagingRuntimeCopy_BeforeRootfs = boolean;

export type Shared_DockerPackagingRuntimeCopy_Chmod = string;

export type Shared_DockerPackagingRuntimeCopy_Chown = string;

export type Shared_DockerPackagingRuntimeCopy_Destination = string;

export type Shared_DockerPackagingRuntimeCopy_From = string;

export type Shared_DockerPackagingRuntimeCopy_Source = string;

export type Shared_DockerPackagingRuntimeCopy = {
  beforeRootfs?: Shared_DockerPackagingRuntimeCopy_BeforeRootfs;
  chmod?: Shared_DockerPackagingRuntimeCopy_Chmod;
  chown?: Shared_DockerPackagingRuntimeCopy_Chown;
  destination: Shared_DockerPackagingRuntimeCopy_Destination;
  from?: Shared_DockerPackagingRuntimeCopy_From;
  source: Shared_DockerPackagingRuntimeCopy_Source;
};

export type Shared_DockerPackagingRuntimePackage_Name = string;

export type Shared_DockerPackagingRuntimePackage_Version = string;

export type Shared_DockerPackagingRuntimePackage = {
  name: Shared_DockerPackagingRuntimePackage_Name;
  version?: Shared_DockerPackagingRuntimePackage_Version;
};

export type Shared_DockerPackagingRuntimePackageEntry = string | Shared_DockerPackagingRuntimePackage;

export type Shared_DockerPackagingStage_Before = 'build' | 'runtime' | 's6-overlay';

export type Shared_DockerPackagingStage_File = string;

export type Shared_DockerPackagingStage_Name = string;

export type Shared_DockerPackagingStage = {
  before?: Shared_DockerPackagingStage_Before;
  file: Shared_DockerPackagingStage_File;
  name: Shared_DockerPackagingStage_Name;
};

export type Shared_DockerPackagingStages = Shared_DockerPackagingStage[];

export type Shared_DockerPackagingManifest_Build_CopyNovaConfig = boolean;

export type Shared_DockerPackagingManifest_Build_Corepack = boolean;

export type Shared_DockerPackagingManifest_Build_Enabled = boolean;

export type Shared_DockerPackagingManifest_Build_SyntheticManifests = boolean;

export type Shared_DockerPackagingManifest_Build = {
  copyNovaConfig?: Shared_DockerPackagingManifest_Build_CopyNovaConfig;
  corepack?: Shared_DockerPackagingManifest_Build_Corepack;
  enabled?: Shared_DockerPackagingManifest_Build_Enabled;
  syntheticManifests?: Shared_DockerPackagingManifest_Build_SyntheticManifests;
};

export type Shared_DockerPackagingManifest_Compose_CapAdd = string[];

export type Shared_DockerPackagingManifest_Compose_Comment = Shared_DockerPackagingComment;

export type Shared_DockerPackagingManifest_Compose_Devices = string[];

export type Shared_DockerPackagingManifest_Compose_Environment = Shared_DockerPackagingStringMap;

export type Shared_DockerPackagingManifest_Compose_EnvironmentFiles = Shared_DockerPackagingComposeEnvironmentFileEntry[];

export type Shared_DockerPackagingManifest_Compose_Image = string;

export type Shared_DockerPackagingManifest_Compose_Name = string;

export type Shared_DockerPackagingManifest_Compose_Networks = Record<string, Shared_DockerPackagingComposeNetwork>;

export type Shared_DockerPackagingManifest_Compose_Ports = string[];

export type Shared_DockerPackagingManifest_Compose_Restart = 'always' | 'no' | 'on-failure' | 'unless-stopped';

export type Shared_DockerPackagingManifest_Compose_Service = string;

export type Shared_DockerPackagingManifest_Compose_User = string;

export type Shared_DockerPackagingManifest_Compose_Volumes = Shared_DockerPackagingComposeVolume[];

export type Shared_DockerPackagingManifest_Compose = {
  capAdd?: Shared_DockerPackagingManifest_Compose_CapAdd;
  comment?: Shared_DockerPackagingManifest_Compose_Comment;
  devices?: Shared_DockerPackagingManifest_Compose_Devices;
  environment?: Shared_DockerPackagingManifest_Compose_Environment;
  environmentFiles?: Shared_DockerPackagingManifest_Compose_EnvironmentFiles;
  image?: Shared_DockerPackagingManifest_Compose_Image;
  name?: Shared_DockerPackagingManifest_Compose_Name;
  networks?: Shared_DockerPackagingManifest_Compose_Networks;
  ports?: Shared_DockerPackagingManifest_Compose_Ports;
  restart?: Shared_DockerPackagingManifest_Compose_Restart;
  service?: Shared_DockerPackagingManifest_Compose_Service;
  user?: Shared_DockerPackagingManifest_Compose_User;
  volumes?: Shared_DockerPackagingManifest_Compose_Volumes;
};

export type Shared_DockerPackagingManifest_Dockerfile_Arguments = Shared_DockerPackagingArguments;

export type Shared_DockerPackagingManifest_Dockerfile_Layout = 'compact' | 'spaced';

export type Shared_DockerPackagingManifest_Dockerfile_Stages = Shared_DockerPackagingStages;

export type Shared_DockerPackagingManifest_Dockerfile = {
  arguments?: Shared_DockerPackagingManifest_Dockerfile_Arguments;
  layout?: Shared_DockerPackagingManifest_Dockerfile_Layout;
  stages?: Shared_DockerPackagingManifest_Dockerfile_Stages;
};

export type Shared_DockerPackagingManifest_HealthPath = string;

export type Shared_DockerPackagingManifest_HealthService = string;

export type Shared_DockerPackagingManifest_Images_Debian = Shared_DockerPackagingImage;

export type Shared_DockerPackagingManifest_Images_Node = Shared_DockerPackagingImage;

export type Shared_DockerPackagingManifest_Images = {
  debian?: Shared_DockerPackagingManifest_Images_Debian;
  node?: Shared_DockerPackagingManifest_Images_Node;
};

export type Shared_DockerPackagingManifest_LegacyStatePath = string;

export type Shared_DockerPackagingManifest_LegacyStatePaths = Shared_DockerPackagingManifest_LegacyStatePath[];

export type Shared_DockerPackagingManifest_NetworkMode = 'bridge' | 'host';

export type Shared_DockerPackagingManifest_Project_Executables = Shared_DockerPackagingExecutable[];

export type Shared_DockerPackagingManifest_Project = {
  executables?: Shared_DockerPackagingManifest_Project_Executables;
};

export type Shared_DockerPackagingManifest_Runtime_Arguments = Shared_DockerPackagingArguments;

export type Shared_DockerPackagingManifest_Runtime_Copies = Shared_DockerPackagingRuntimeCopy[];

export type Shared_DockerPackagingManifest_Runtime_Directories = string[];

export type Shared_DockerPackagingManifest_Runtime_Environment = Shared_DockerPackagingStringMap;

export type Shared_DockerPackagingManifest_Runtime_Expose = number[];

export type Shared_DockerPackagingManifest_Runtime_From = string;

export type Shared_DockerPackagingManifest_Runtime_Labels = Shared_DockerPackagingStringMap;

export type Shared_DockerPackagingManifest_Runtime_Layout = 'assembly' | 'outputs';

export type Shared_DockerPackagingManifest_Runtime_PackageCommands = string[];

export type Shared_DockerPackagingManifest_Runtime_Packages = Shared_DockerPackagingRuntimePackageEntry[];

export type Shared_DockerPackagingManifest_Runtime = {
  arguments?: Shared_DockerPackagingManifest_Runtime_Arguments;
  copies?: Shared_DockerPackagingManifest_Runtime_Copies;
  directories?: Shared_DockerPackagingManifest_Runtime_Directories;
  environment?: Shared_DockerPackagingManifest_Runtime_Environment;
  expose?: Shared_DockerPackagingManifest_Runtime_Expose;
  from?: Shared_DockerPackagingManifest_Runtime_From;
  labels?: Shared_DockerPackagingManifest_Runtime_Labels;
  layout?: Shared_DockerPackagingManifest_Runtime_Layout;
  packageCommands?: Shared_DockerPackagingManifest_Runtime_PackageCommands;
  packages?: Shared_DockerPackagingManifest_Runtime_Packages;
};

export type Shared_DockerPackagingManifest_S6Overlay_From = string;

export type Shared_DockerPackagingManifest_S6Overlay = {
  from?: Shared_DockerPackagingManifest_S6Overlay_From;
};

export type Shared_DockerPackagingManifest_SchemaVersion = number;

export type Shared_DockerPackagingManifest_Services = Shared_DockerPackagingServices;

export type Shared_DockerPackagingManifest_StateEnvironment = string;

export type Shared_DockerPackagingManifest_Workspaces = Shared_DockerPackagingWorkspaces;

export type Shared_DockerPackagingManifest = {
  build?: Shared_DockerPackagingManifest_Build;
  compose?: Shared_DockerPackagingManifest_Compose;
  dockerfile?: Shared_DockerPackagingManifest_Dockerfile;
  healthPath: Shared_DockerPackagingManifest_HealthPath;
  healthService?: Shared_DockerPackagingManifest_HealthService;
  images?: Shared_DockerPackagingManifest_Images;
  legacyStatePaths: Shared_DockerPackagingManifest_LegacyStatePaths;
  networkMode: Shared_DockerPackagingManifest_NetworkMode;
  project?: Shared_DockerPackagingManifest_Project;
  runtime?: Shared_DockerPackagingManifest_Runtime;
  s6Overlay?: Shared_DockerPackagingManifest_S6Overlay;
  schemaVersion: Shared_DockerPackagingManifest_SchemaVersion;
  services: Shared_DockerPackagingManifest_Services;
  stateEnvironment?: Shared_DockerPackagingManifest_StateEnvironment;
  workspaces: Shared_DockerPackagingManifest_Workspaces;
};

/**
 * Shared - Docker Packaging - Image Sync.
 *
 * @since 0.49.0
 */
export type Shared_DockerPackagingPlannedFile_Content = string;

export type Shared_DockerPackagingPlannedFile_Executable = boolean;

export type Shared_DockerPackagingPlannedFile_Report = boolean;

export type Shared_DockerPackagingPlannedFile = {
  content: Shared_DockerPackagingPlannedFile_Content;
  executable: Shared_DockerPackagingPlannedFile_Executable;
  report: Shared_DockerPackagingPlannedFile_Report;
};

export type Shared_DockerPackagingImagePlan = Map<string, Shared_DockerPackagingPlannedFile>;

export type Shared_DockerPackagingFileChange_Added = number;

export type Shared_DockerPackagingFileChange_Path = string;

export type Shared_DockerPackagingFileChange_Removed = number;

export type Shared_DockerPackagingFileChange_Status = 'create' | 'delete' | 'unchanged' | 'update';

export type Shared_DockerPackagingFileChange = {
  added: Shared_DockerPackagingFileChange_Added;
  path: Shared_DockerPackagingFileChange_Path;
  removed: Shared_DockerPackagingFileChange_Removed;
  status: Shared_DockerPackagingFileChange_Status;
};

export type Shared_DockerPackagingFileChanges = Shared_DockerPackagingFileChange[];

export type Shared_DockerPackagingSyncOptions_DryRun = boolean;

export type Shared_DockerPackagingSyncOptions_ProjectDirectory = string;

export type Shared_DockerPackagingSyncOptions_ReplaceFile = boolean;

export type Shared_DockerPackagingSyncOptions_ReportFiles = boolean;

export type Shared_DockerPackagingSyncOptions = {
  dryRun?: Shared_DockerPackagingSyncOptions_DryRun;
  projectDirectory: Shared_DockerPackagingSyncOptions_ProjectDirectory;
  replaceFile?: Shared_DockerPackagingSyncOptions_ReplaceFile;
  reportFiles?: Shared_DockerPackagingSyncOptions_ReportFiles;
};

export type Shared_DockerPackagingSyncResult_Changes = Shared_DockerPackagingFileChanges;

export type Shared_DockerPackagingSyncResult_MissingIgnoreFileEntry = boolean;

export type Shared_DockerPackagingSyncResult_MissingScripts = string[];

export type Shared_DockerPackagingSyncResult_UnownedFiles = string[];

export type Shared_DockerPackagingSyncResult = {
  changes: Shared_DockerPackagingSyncResult_Changes;
  missingIgnoreFileEntry: Shared_DockerPackagingSyncResult_MissingIgnoreFileEntry;
  missingScripts: Shared_DockerPackagingSyncResult_MissingScripts;
  unownedFiles: Shared_DockerPackagingSyncResult_UnownedFiles;
};

export type Shared_DockerPackagingGenerateOptions_DryRun = boolean;

export type Shared_DockerPackagingGenerateOptions_HealthPath = Shared_DockerPackagingManifest_HealthPath;

export type Shared_DockerPackagingGenerateOptions_IgnoreFileEntry = Shared_NovaConfig_IgnoreFile;

export type Shared_DockerPackagingGenerateOptions_LegacyStatePaths = Shared_DockerPackagingManifest_LegacyStatePaths;

export type Shared_DockerPackagingGenerateOptions_NetworkMode = Shared_DockerPackagingManifest_NetworkMode;

export type Shared_DockerPackagingGenerateOptions_Profile = Shared_DockerImageProfile;

export type Shared_DockerPackagingGenerateOptions_ProjectDirectory = string;

export type Shared_DockerPackagingGenerateOptions_ReportFiles = boolean;

export type Shared_DockerPackagingGenerateOptions_ReplaceFile = boolean;

export type Shared_DockerPackagingGenerateOptions_RuntimePath = string;

export type Shared_DockerPackagingGenerateOptions_RuntimePaths = Shared_DockerPackagingGenerateOptions_RuntimePath[];

export type Shared_DockerPackagingGenerateOptions_Services = Shared_DockerPackagingServiceInputs;

export type Shared_DockerPackagingGenerateOptions_StateEnvironment = Shared_DockerPackagingManifest_StateEnvironment;

export type Shared_DockerPackagingGenerateOptions_WorkspaceDirectory = string;

export type Shared_DockerPackagingGenerateOptions_WorkspaceName = string;

export type Shared_DockerPackagingGenerateOptions = {
  dryRun?: Shared_DockerPackagingGenerateOptions_DryRun;
  healthPath?: Shared_DockerPackagingGenerateOptions_HealthPath;
  ignoreFileEntry?: Shared_DockerPackagingGenerateOptions_IgnoreFileEntry;
  legacyStatePaths?: Shared_DockerPackagingGenerateOptions_LegacyStatePaths;
  networkMode?: Shared_DockerPackagingGenerateOptions_NetworkMode;
  profile: Shared_DockerPackagingGenerateOptions_Profile;
  projectDirectory: Shared_DockerPackagingGenerateOptions_ProjectDirectory;
  reportFiles?: Shared_DockerPackagingGenerateOptions_ReportFiles;
  replaceFile?: Shared_DockerPackagingGenerateOptions_ReplaceFile;
  runtimePaths?: Shared_DockerPackagingGenerateOptions_RuntimePaths;
  services?: Shared_DockerPackagingGenerateOptions_Services;
  stateEnvironment?: Shared_DockerPackagingGenerateOptions_StateEnvironment;
  workspaceDirectory: Shared_DockerPackagingGenerateOptions_WorkspaceDirectory;
  workspaceName?: Shared_DockerPackagingGenerateOptions_WorkspaceName;
};

export type Shared_DockerPackagingGenerateResult_AssemblyDirectory = string;

export type Shared_DockerPackagingGenerateResult_ComposePath = string;

export type Shared_DockerPackagingGenerateResult_DockerfilePath = string;

export type Shared_DockerPackagingGenerateResult_DockerignorePath = string;

export type Shared_DockerPackagingGenerateResult_ManifestPath = string;

export type Shared_DockerPackagingGenerateResult_ProjectDirectory = string;

export type Shared_DockerPackagingGenerateResult_ServiceName = string;

export type Shared_DockerPackagingGenerateResult_ServiceNames = Shared_DockerPackagingGenerateResult_ServiceName[];

export type Shared_DockerPackagingGenerateResult_WorkspacePath = string;

export type Shared_DockerPackagingGenerateResult = {
  assemblyDirectory: Shared_DockerPackagingGenerateResult_AssemblyDirectory;
  composePath: Shared_DockerPackagingGenerateResult_ComposePath;
  dockerfilePath: Shared_DockerPackagingGenerateResult_DockerfilePath;
  dockerignorePath: Shared_DockerPackagingGenerateResult_DockerignorePath;
  manifestPath: Shared_DockerPackagingGenerateResult_ManifestPath;
  projectDirectory: Shared_DockerPackagingGenerateResult_ProjectDirectory;
  serviceNames: Shared_DockerPackagingGenerateResult_ServiceNames;
  workspacePath: Shared_DockerPackagingGenerateResult_WorkspacePath;
};

export type Shared_DockerPackagingWorkspacePackage_PackageJson = Record<string, unknown>;

export type Shared_DockerPackagingWorkspacePackage_Path = string;

export type Shared_DockerPackagingWorkspacePackage = {
  packageJson: Shared_DockerPackagingWorkspacePackage_PackageJson;
  path: Shared_DockerPackagingWorkspacePackage_Path;
};

export type Shared_DockerPackagingWorkspacePackages = Map<string, Shared_DockerPackagingWorkspacePackage>;

/**
 * Shared - Docker Packaging - Image Render Input.
 *
 * @since 0.49.0
 */
export type Shared_DockerPackagingRenderInput_BuildOrder = Shared_DockerPackagingWorkspacePackages;

export type Shared_DockerPackagingRenderInput_Manifest = Shared_DockerPackagingManifest;

export type Shared_DockerPackagingRenderInput_NovaConfig = Record<string, unknown>;

export type Shared_DockerPackagingRenderInput_RootPackage = Record<string, unknown>;

export type Shared_DockerPackagingRenderInput_StageFragments = Map<string, string>;

export type Shared_DockerPackagingRenderInput = {
  buildOrder: Shared_DockerPackagingRenderInput_BuildOrder;
  manifest: Shared_DockerPackagingRenderInput_Manifest;
  novaConfig: Shared_DockerPackagingRenderInput_NovaConfig;
  rootPackage: Shared_DockerPackagingRenderInput_RootPackage;
  stageFragments: Shared_DockerPackagingRenderInput_StageFragments;
};

/**
 * Shared - Entity Menu Action.
 *
 * @since 0.11.0
 */
export type Shared_EntityMenuActionAdd_Kind = 'add';

export type Shared_EntityMenuActionAdd = {
  kind: Shared_EntityMenuActionAdd_Kind;
};

export type Shared_EntityMenuActionEdit_Kind = 'edit';

export type Shared_EntityMenuActionEdit_Index = number;

export type Shared_EntityMenuActionEdit = {
  kind: Shared_EntityMenuActionEdit_Kind;
  index: Shared_EntityMenuActionEdit_Index;
};

export type Shared_EntityMenuActionRemove_Kind = 'remove';

export type Shared_EntityMenuActionRemove_Index = number;

export type Shared_EntityMenuActionRemove = {
  kind: Shared_EntityMenuActionRemove_Kind;
  index: Shared_EntityMenuActionRemove_Index;
};

export type Shared_EntityMenuActionBack_Kind = 'back';

export type Shared_EntityMenuActionBack = {
  kind: Shared_EntityMenuActionBack_Kind;
};

export type Shared_EntityMenuAction =
  Shared_EntityMenuActionAdd
  | Shared_EntityMenuActionEdit
  | Shared_EntityMenuActionRemove
  | Shared_EntityMenuActionBack;

/**
 * Shared - Env Entry.
 *
 * @since 0.15.0
 */
export type Shared_EnvEntry_Key = string;

export type Shared_EnvEntry_Value = string;

export type Shared_EnvEntry = {
  key: Shared_EnvEntry_Key;
  value: Shared_EnvEntry_Value;
};

export type Shared_EnvEntries = Shared_EnvEntry[];

/**
 * Shared - Fund Platform.
 *
 * @since 0.15.0
 */
export type Shared_FundPlatform_Id =
  'github-sponsors'
  | 'paypal'
  | 'open-collective'
  | 'ko-fi'
  | 'buy-me-a-coffee'
  | 'patreon'
  | 'liberapay'
  | 'unknown';

export type Shared_FundPlatform_Url = string;

export type Shared_FundPlatform_Logo = string;

export type Shared_FundPlatform_Label = string;

export type Shared_FundPlatform_Alt = string;

export type Shared_FundPlatform_Color = string;

export type Shared_FundPlatform = {
  id: Shared_FundPlatform_Id;
  url: Shared_FundPlatform_Url;
  logo: Shared_FundPlatform_Logo;
  label: Shared_FundPlatform_Label;
  alt: Shared_FundPlatform_Alt;
  color: Shared_FundPlatform_Color;
};

/**
 * Shared - Generator Run Result.
 *
 * @since 0.15.0
 */
export type Shared_GeneratorRunResult = 'completed' | 'cancelled';

/**
 * Shared - Docker Hub.
 *
 * @since 0.40.0
 */
export type Shared_DockerHubCategory_Name = string;

export type Shared_DockerHubCategory_Slug = string;

export type Shared_DockerHubCategory = {
  name: Shared_DockerHubCategory_Name;
  slug: Shared_DockerHubCategory_Slug;
};

export type Shared_DockerHubCategories = Shared_DockerHubCategory[];

export type Shared_DockerHubCredentials_Username = string;

export type Shared_DockerHubCredentials_Secret = string;

export type Shared_DockerHubCredentials_Source = string;

export type Shared_DockerHubCredentials = {
  username: Shared_DockerHubCredentials_Username;
  secret: Shared_DockerHubCredentials_Secret;
  source: Shared_DockerHubCredentials_Source;
};

export type Shared_DockerHubImmutableTagsSettings_Enabled = boolean;

export type Shared_DockerHubImmutableTagsSettings_Rules = string[];

export type Shared_DockerHubImmutableTagsSettings = {
  enabled: Shared_DockerHubImmutableTagsSettings_Enabled;
  rules: Shared_DockerHubImmutableTagsSettings_Rules;
};

export type Shared_DockerHubRepository_Description = string;

export type Shared_DockerHubRepository_FullDescription = string;

export type Shared_DockerHubRepository_IsPrivate = boolean;

export type Shared_DockerHubRepository_Categories = Shared_DockerHubCategories;

export type Shared_DockerHubRepository_ImmutableTagsSettings = Shared_DockerHubImmutableTagsSettings;

export type Shared_DockerHubRepository_Permissions_Write = boolean;

export type Shared_DockerHubRepository_Permissions = {
  write: Shared_DockerHubRepository_Permissions_Write;
};

export type Shared_DockerHubRepository = {
  description: Shared_DockerHubRepository_Description;
  full_description: Shared_DockerHubRepository_FullDescription;
  is_private: Shared_DockerHubRepository_IsPrivate;
  categories: Shared_DockerHubRepository_Categories;
  immutable_tags_settings: Shared_DockerHubRepository_ImmutableTagsSettings;
  permissions: Shared_DockerHubRepository_Permissions;
};

export type Shared_DockerHubResponse_Ok = boolean;

export type Shared_DockerHubResponse_Status = number;

export type Shared_DockerHubResponse_Body<Body> = Body;

export type Shared_DockerHubResponse<Body = unknown> = {
  ok: Shared_DockerHubResponse_Ok;
  status: Shared_DockerHubResponse_Status;
  body: Shared_DockerHubResponse_Body<Body>;
};

/**
 * Shared - GitHub Runner Image.
 *
 * @since 0.39.0
 */
export type Shared_GithubRunnerImage_Name = string;

export type Shared_GithubRunnerImage_Architecture = 'x64' | 'arm64';

export type Shared_GithubRunnerImage_Label = string;

export type Shared_GithubRunnerImage_Labels = Shared_GithubRunnerImage_Label[];

export type Shared_GithubRunnerImage_Status = 'available' | 'deprecated' | 'preview';

export type Shared_GithubRunnerImage = {
  name: Shared_GithubRunnerImage_Name;
  architecture: Shared_GithubRunnerImage_Architecture;
  labels: Shared_GithubRunnerImage_Labels;
  status: Shared_GithubRunnerImage_Status;
};

export type Shared_GithubRunnerImages = Shared_GithubRunnerImage[];

export type Shared_GithubRunnerSelectableLabel_Label = Shared_GithubRunnerImage_Label;

export type Shared_GithubRunnerSelectableLabel_Architecture = Shared_GithubRunnerImage_Architecture;

export type Shared_GithubRunnerSelectableLabel_ImageName = Shared_GithubRunnerImage_Name;

export type Shared_GithubRunnerSelectableLabel_Paid = boolean;

export type Shared_GithubRunnerSelectableLabel = {
  label: Shared_GithubRunnerSelectableLabel_Label;
  architecture: Shared_GithubRunnerSelectableLabel_Architecture;
  imageName: Shared_GithubRunnerSelectableLabel_ImageName;
  paid: Shared_GithubRunnerSelectableLabel_Paid;
};

export type Shared_GithubRunnerSelectableLabels = Shared_GithubRunnerSelectableLabel[];

export type Shared_GithubRunnerLabelInfo_Image = Shared_GithubRunnerImage;

export type Shared_GithubRunnerLabelInfo_Status = Shared_GithubRunnerImage_Status;

export type Shared_GithubRunnerLabelInfo = {
  image: Shared_GithubRunnerLabelInfo_Image;
  status: Shared_GithubRunnerLabelInfo_Status;
};

/**
 * Shared - Blueprint Permission.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintPermission = 'read' | 'write';

/**
 * Shared - Blueprint Permissions.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintPermissionsScope = string;

export type Shared_BlueprintPermissions = {
  [scope: Shared_BlueprintPermissionsScope]: Shared_BlueprintPermission;
};

/**
 * Shared - Blueprint Concurrency.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintConcurrency_Group = string;

export type Shared_BlueprintConcurrency_CancelInProgress = boolean;

export type Shared_BlueprintConcurrency = {
  group: Shared_BlueprintConcurrency_Group;
  cancelInProgress: Shared_BlueprintConcurrency_CancelInProgress;
};

/**
 * Shared - Blueprint Env Map.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintEnvMapKey = string;

export type Shared_BlueprintEnvMapValue = string;

export type Shared_BlueprintEnvMapEntry_Key = Shared_BlueprintEnvMapKey;

export type Shared_BlueprintEnvMapEntry_Value = Shared_BlueprintEnvMapValue;

export type Shared_BlueprintEnvMapEntry = {
  key: Shared_BlueprintEnvMapEntry_Key;
  value: Shared_BlueprintEnvMapEntry_Value;
};

export type Shared_BlueprintEnvMap = Shared_BlueprintEnvMapEntry[];

/**
 * Shared - Blueprint With Map.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintWithMapKey = string;

export type Shared_BlueprintWithMapValue = string | number | boolean;

export type Shared_BlueprintWithMapBlock = boolean;

export type Shared_BlueprintWithMapEntry_Key = Shared_BlueprintWithMapKey;

export type Shared_BlueprintWithMapEntry_Value = Shared_BlueprintWithMapValue;

export type Shared_BlueprintWithMapEntry_Block = Shared_BlueprintWithMapBlock;

export type Shared_BlueprintWithMapEntry = {
  key: Shared_BlueprintWithMapEntry_Key;
  value: Shared_BlueprintWithMapEntry_Value;
  block?: Shared_BlueprintWithMapEntry_Block;
};

export type Shared_BlueprintWithMap = Shared_BlueprintWithMapEntry[];

/**
 * Shared - Blueprint Dispatch Input.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintDispatchInput_Name = string;

export type Shared_BlueprintDispatchInput_Description = string;

export type Shared_BlueprintDispatchInput_Required = boolean;

export type Shared_BlueprintDispatchInput_Type = string;

export type Shared_BlueprintDispatchInput_Default = boolean | string;

export type Shared_BlueprintDispatchInput_Options = string[];

export type Shared_BlueprintDispatchInput = {
  name: Shared_BlueprintDispatchInput_Name;
  description: Shared_BlueprintDispatchInput_Description;
  required: Shared_BlueprintDispatchInput_Required;
  type: Shared_BlueprintDispatchInput_Type;
  default: Shared_BlueprintDispatchInput_Default;
  options?: Shared_BlueprintDispatchInput_Options;
};

export type Shared_BlueprintDispatchInputs = Shared_BlueprintDispatchInput[];

/**
 * Shared - Blueprint Trigger.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintTriggerIssuesEvent = 'issues' | 'issue_comment';

export type Shared_BlueprintTriggerIssuesType = string;

export type Shared_BlueprintTriggerIssuesTypes = Shared_BlueprintTriggerIssuesType[];

export type Shared_BlueprintTriggerIssues_Event = Shared_BlueprintTriggerIssuesEvent;

export type Shared_BlueprintTriggerIssues_Types = Shared_BlueprintTriggerIssuesTypes;

export type Shared_BlueprintTriggerIssues = {
  event: Shared_BlueprintTriggerIssues_Event;
  types: Shared_BlueprintTriggerIssues_Types;
};

export type Shared_BlueprintTriggerScheduleEvent = 'schedule';

export type Shared_BlueprintTriggerScheduleCron = string;

export type Shared_BlueprintTriggerSchedule_Event = Shared_BlueprintTriggerScheduleEvent;

export type Shared_BlueprintTriggerSchedule_Cron = Shared_BlueprintTriggerScheduleCron;

export type Shared_BlueprintTriggerSchedule = {
  event: Shared_BlueprintTriggerSchedule_Event;
  cron: Shared_BlueprintTriggerSchedule_Cron;
};

export type Shared_BlueprintTriggerDispatchEvent = 'workflow_dispatch';

export type Shared_BlueprintTriggerDispatch_Event = Shared_BlueprintTriggerDispatchEvent;

export type Shared_BlueprintTriggerDispatch_Inputs = Shared_BlueprintDispatchInputs;

export type Shared_BlueprintTriggerDispatch = {
  event: Shared_BlueprintTriggerDispatch_Event;
  inputs: Shared_BlueprintTriggerDispatch_Inputs;
};

export type Shared_BlueprintTriggerReleaseEvent = 'release';

export type Shared_BlueprintTriggerReleaseType = string;

export type Shared_BlueprintTriggerReleaseTypes = Shared_BlueprintTriggerReleaseType[];

export type Shared_BlueprintTriggerRelease_Event = Shared_BlueprintTriggerReleaseEvent;

export type Shared_BlueprintTriggerRelease_Types = Shared_BlueprintTriggerReleaseTypes;

export type Shared_BlueprintTriggerRelease = {
  event: Shared_BlueprintTriggerRelease_Event;
  types: Shared_BlueprintTriggerRelease_Types;
};

export type Shared_BlueprintTriggerPushEvent = 'push';

export type Shared_BlueprintTriggerPushBranch = string;

export type Shared_BlueprintTriggerPushBranches = Shared_BlueprintTriggerPushBranch[];

export type Shared_BlueprintTriggerPushPath = string;

export type Shared_BlueprintTriggerPushPaths = Shared_BlueprintTriggerPushPath[];

export type Shared_BlueprintTriggerPushTag = string;

export type Shared_BlueprintTriggerPushTags = Shared_BlueprintTriggerPushTag[];

export type Shared_BlueprintTriggerPush_Event = Shared_BlueprintTriggerPushEvent;

export type Shared_BlueprintTriggerPush_Branches = Shared_BlueprintTriggerPushBranches;

export type Shared_BlueprintTriggerPush_Paths = Shared_BlueprintTriggerPushPaths;

export type Shared_BlueprintTriggerPush_Tags = Shared_BlueprintTriggerPushTags;

export type Shared_BlueprintTriggerPush = {
  event: Shared_BlueprintTriggerPush_Event;
  branches?: Shared_BlueprintTriggerPush_Branches;
  paths?: Shared_BlueprintTriggerPush_Paths;
  tags?: Shared_BlueprintTriggerPush_Tags;
};

export type Shared_BlueprintTriggerWorkflowRunEvent = 'workflow_run';

export type Shared_BlueprintTriggerWorkflowRunWorkflow = string;

export type Shared_BlueprintTriggerWorkflowRunWorkflows = Shared_BlueprintTriggerWorkflowRunWorkflow[];

export type Shared_BlueprintTriggerWorkflowRunType = string;

export type Shared_BlueprintTriggerWorkflowRunTypes = Shared_BlueprintTriggerWorkflowRunType[];

export type Shared_BlueprintTriggerWorkflowRun_Event = Shared_BlueprintTriggerWorkflowRunEvent;

export type Shared_BlueprintTriggerWorkflowRun_Workflows = Shared_BlueprintTriggerWorkflowRunWorkflows;

export type Shared_BlueprintTriggerWorkflowRun_Types = Shared_BlueprintTriggerWorkflowRunTypes;

export type Shared_BlueprintTriggerWorkflowRun = {
  event: Shared_BlueprintTriggerWorkflowRun_Event;
  workflows: Shared_BlueprintTriggerWorkflowRun_Workflows;
  types: Shared_BlueprintTriggerWorkflowRun_Types;
};

export type Shared_BlueprintTrigger = Shared_BlueprintTriggerIssues | Shared_BlueprintTriggerSchedule | Shared_BlueprintTriggerDispatch | Shared_BlueprintTriggerRelease | Shared_BlueprintTriggerPush | Shared_BlueprintTriggerWorkflowRun;

export type Shared_BlueprintTriggers = Shared_BlueprintTrigger[];

/**
 * Shared - Blueprint Step.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintStep_Name = string;

/**
 * Shared - Workflow Step Kind.
 *
 * @since 0.50.0
 */
export type Shared_WorkflowStepKind = 'checkout' | 'setup' | 'install' | 'build' | 'check' | 'artifact' | 'registry' | 'deploy' | 'attest' | 'summary';

export type Shared_BlueprintStep_Kind = Shared_WorkflowStepKind;

export type Shared_BlueprintStep_Id = string;

export type Shared_BlueprintStep_If = string;

export type Shared_BlueprintStep_Uses = string;

export type Shared_BlueprintStep_ContinueOnError = boolean;

export type Shared_BlueprintStep_Env = Shared_BlueprintEnvMap;

export type Shared_BlueprintStep_EnvAfterRun = boolean;

export type Shared_BlueprintStep_With = Shared_BlueprintWithMap;

export type Shared_BlueprintStep_Run = string;

export type Shared_BlueprintStep_RunBlock = boolean;

export type Shared_BlueprintStep_RunPlain = boolean;

export type Shared_BlueprintStep_WorkingDirectory = string;

export type Shared_BlueprintStep = {
  name: Shared_BlueprintStep_Name;
  kind: Shared_BlueprintStep_Kind;
  id?: Shared_BlueprintStep_Id;
  if?: Shared_BlueprintStep_If;
  uses?: Shared_BlueprintStep_Uses;
  continueOnError?: Shared_BlueprintStep_ContinueOnError;
  env?: Shared_BlueprintStep_Env;
  envAfterRun?: Shared_BlueprintStep_EnvAfterRun;
  with?: Shared_BlueprintStep_With;
  run?: Shared_BlueprintStep_Run;
  runBlock?: Shared_BlueprintStep_RunBlock;
  runPlain?: Shared_BlueprintStep_RunPlain;
  workingDirectory?: Shared_BlueprintStep_WorkingDirectory;
};

export type Shared_BlueprintSteps = Shared_BlueprintStep[];

/**
 * Shared - Blueprint Summary Row.
 *
 * @since 0.50.0
 */
export type Shared_BlueprintSummaryRow_Work = string;

export type Shared_BlueprintSummaryRow_Workspace = string;

export type Shared_BlueprintSummaryRow_Destination = string;

export type Shared_BlueprintSummaryRow_Detail = string;

export type Shared_BlueprintSummaryRow_Publish = boolean;

export type Shared_BlueprintSummaryRow_StepId = string;

export type Shared_BlueprintSummaryRow = {
  work: Shared_BlueprintSummaryRow_Work;
  workspace: Shared_BlueprintSummaryRow_Workspace;
  destination: Shared_BlueprintSummaryRow_Destination;
  detail: Shared_BlueprintSummaryRow_Detail;
  publish: Shared_BlueprintSummaryRow_Publish;
  stepId?: Shared_BlueprintSummaryRow_StepId;
};

export type Shared_BlueprintSummaryRows = Shared_BlueprintSummaryRow[];

/**
 * Shared - Blueprint Job Output.
 *
 * @since 0.50.0
 */
export type Shared_BlueprintJobOutput_Key = string;

export type Shared_BlueprintJobOutput_Value = string;

export type Shared_BlueprintJobOutput = {
  key: Shared_BlueprintJobOutput_Key;
  value: Shared_BlueprintJobOutput_Value;
};

export type Shared_BlueprintJobOutputs = Shared_BlueprintJobOutput[];

/**
 * Shared - Blueprint Job.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintJob_Id = string;

export type Shared_BlueprintJob_Name = string;

export type Shared_BlueprintJobNeedsEntry = string;

export type Shared_BlueprintJob_Needs = Shared_BlueprintJobNeedsEntry[];

export type Shared_BlueprintJob_RunsOn = string;

export type Shared_BlueprintJob_RunnerArchitecture = Shared_GithubRunnerImage_Architecture;

export type Shared_BlueprintJob_TimeoutMinutes = number;

export type Shared_BlueprintJob_Permissions = Shared_BlueprintPermissions;

export type Shared_BlueprintJob_If = string;

export type Shared_BlueprintJob_Outputs = Shared_BlueprintJobOutputs;

export type Shared_BlueprintJob_Steps = Shared_BlueprintSteps;

export type Shared_BlueprintJob_SummaryRows = Shared_BlueprintSummaryRows;

export type Shared_BlueprintJob = {
  id: Shared_BlueprintJob_Id;
  name?: Shared_BlueprintJob_Name;
  needs?: Shared_BlueprintJob_Needs;
  runsOn: Shared_BlueprintJob_RunsOn;
  runnerArchitecture?: Shared_BlueprintJob_RunnerArchitecture;
  timeoutMinutes: Shared_BlueprintJob_TimeoutMinutes;
  permissions?: Shared_BlueprintJob_Permissions;
  if?: Shared_BlueprintJob_If;
  outputs?: Shared_BlueprintJob_Outputs;
  steps: Shared_BlueprintJob_Steps;
  summaryRows?: Shared_BlueprintJob_SummaryRows;
};

export type Shared_BlueprintJobs = Shared_BlueprintJob[];

/**
 * Shared - Blueprint Workflow.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintWorkflow_Name = string;

export type Shared_BlueprintWorkflow_RunName = string;

export type Shared_BlueprintWorkflow_On = Shared_BlueprintTriggers;

export type Shared_BlueprintWorkflow_Permissions = Shared_BlueprintPermissions;

export type Shared_BlueprintWorkflow_Concurrency = Shared_BlueprintConcurrency;

export type Shared_BlueprintWorkflow_Env = Shared_BlueprintEnvMap;

export type Shared_BlueprintWorkflow_StepTimeoutMinutes = Shared_NovaConfigWorkflow_StepTimeoutMinutes;

export type Shared_BlueprintWorkflow_Jobs = Shared_BlueprintJobs;

export type Shared_BlueprintWorkflow = {
  name: Shared_BlueprintWorkflow_Name;
  runName: Shared_BlueprintWorkflow_RunName;
  on: Shared_BlueprintWorkflow_On;
  permissions: Shared_BlueprintWorkflow_Permissions;
  concurrency: Shared_BlueprintWorkflow_Concurrency;
  env: Shared_BlueprintWorkflow_Env;
  stepTimeoutMinutes?: Shared_BlueprintWorkflow_StepTimeoutMinutes;
  jobs: Shared_BlueprintWorkflow_Jobs;
};

/**
 * Shared - Item Pretty Names.
 *
 * @since 0.11.0
 */
export type Shared_ItemPrettyNames = Record<string, string>;

/**
 * Shared - JSDoc Hierarchy Create Options.
 *
 * @since 0.15.0
 */
export type Shared_JsdocHierarchyCreateOptions_AnchorDirectories = string[];

export type Shared_JsdocHierarchyCreateOptions_IgnoreFiles = string[];

export type Shared_JsdocHierarchyCreateOptions_KnownNames = Record<string, string>;

export type Shared_JsdocHierarchyCreateOptions_StripDirectories = string[];

export type Shared_JsdocHierarchyCreateOptions_WarnSkippedScripts = boolean;

export type Shared_JsdocHierarchyCreateOptions = Readonly<{
  anchorDirectories: Shared_JsdocHierarchyCreateOptions_AnchorDirectories;
  ignoreFiles: Shared_JsdocHierarchyCreateOptions_IgnoreFiles;
  knownNames: Shared_JsdocHierarchyCreateOptions_KnownNames;
  stripDirectories: Shared_JsdocHierarchyCreateOptions_StripDirectories;
  warnSkippedScripts: Shared_JsdocHierarchyCreateOptions_WarnSkippedScripts;
}>;

/**
 * Shared - JSDoc Hierarchy Find Summary Info Result.
 *
 * @since 0.15.0
 */
export type Shared_JsdocHierarchyFindSummaryInfoResult_Index = number;

export type Shared_JsdocHierarchyFindSummaryInfoResult_Text = string;

export type Shared_JsdocHierarchyFindSummaryInfoResult = {
  index: Shared_JsdocHierarchyFindSummaryInfoResult_Index;
  text: Shared_JsdocHierarchyFindSummaryInfoResult_Text;
};

/**
 * Shared - Logger Customize Returns.
 *
 * @since 0.15.0
 */
export type Shared_LoggerCustomizeReturnsMessage = unknown[];

export type Shared_LoggerCustomizeReturnsMethodReturns = void;

export type Shared_LoggerCustomizeReturns = {
  debug(...message: Shared_LoggerCustomizeReturnsMessage): Shared_LoggerCustomizeReturnsMethodReturns;
  dev(...message: Shared_LoggerCustomizeReturnsMessage): Shared_LoggerCustomizeReturnsMethodReturns;
  info(...message: Shared_LoggerCustomizeReturnsMessage): Shared_LoggerCustomizeReturnsMethodReturns;
  warn(...message: Shared_LoggerCustomizeReturnsMessage): Shared_LoggerCustomizeReturnsMethodReturns;
  error(...message: Shared_LoggerCustomizeReturnsMessage): Shared_LoggerCustomizeReturnsMethodReturns;
};

/**
 * Shared - Log Level.
 *
 * @since 0.11.0
 */
export type Shared_LogLevel =
  'debug'
  | 'dev'
  | 'info'
  | 'warn'
  | 'error';

/**
 * Shared - Log Options.
 *
 * @since 0.11.0
 */
export type Shared_LogOptions_Name = string;

export type Shared_LogOptions_Type = 'function' | 'method' | 'test';

export type Shared_LogOptions_Purpose = string;

export type Shared_LogOptions_PadTop = number;

export type Shared_LogOptions_PadBottom = number;

export type Shared_LogOptions = {
  name?: Shared_LogOptions_Name;
  type?: Shared_LogOptions_Type;
  purpose?: Shared_LogOptions_Purpose;
  padTop?: Shared_LogOptions_PadTop;
  padBottom?: Shared_LogOptions_PadBottom;
};

/**
 * Shared - Log Queue Entry.
 *
 * @since 0.15.0
 */
export type Shared_LogQueueEntry_Script = string;

export type Shared_LogQueueEntry_Stream = 'stdout' | 'stderr';

export type Shared_LogQueueEntry_Line = string;

export type Shared_LogQueueEntry = {
  script: Shared_LogQueueEntry_Script;
  stream: Shared_LogQueueEntry_Stream;
  line: Shared_LogQueueEntry_Line;
};

/**
 * Shared - Monorepo Context.
 *
 * @since 0.15.0
 */
export type Shared_MonorepoContextMonorepo_Context = 'monorepo';

export type Shared_MonorepoContextMonorepo = {
  context: Shared_MonorepoContextMonorepo_Context;
};

export type Shared_MonorepoContextWorkspace_Context = 'workspace';

export type Shared_MonorepoContextWorkspace_Root = string;

export type Shared_MonorepoContextWorkspace = {
  context: Shared_MonorepoContextWorkspace_Context;
  root: Shared_MonorepoContextWorkspace_Root;
};

export type Shared_MonorepoContextStandalone_Context = 'standalone';

export type Shared_MonorepoContextStandalone = {
  context: Shared_MonorepoContextStandalone_Context;
};

export type Shared_MonorepoContextNested_Context = 'nested';

export type Shared_MonorepoContextNested = {
  context: Shared_MonorepoContextNested_Context;
};

export type Shared_MonorepoContextInvalid_Context = 'invalid';

export type Shared_MonorepoContextInvalid_Reason = string;

export type Shared_MonorepoContextInvalid = {
  context: Shared_MonorepoContextInvalid_Context;
  reason: Shared_MonorepoContextInvalid_Reason;
};

export type Shared_MonorepoContext =
  Shared_MonorepoContextMonorepo
  | Shared_MonorepoContextWorkspace
  | Shared_MonorepoContextStandalone
  | Shared_MonorepoContextNested
  | Shared_MonorepoContextInvalid;

/**
 * Shared - Normalized Result.
 *
 * @since 0.13.0
 */
export type Shared_NormalizedResult_Result = true | string;

export type Shared_NormalizedResult_Sanitized<ReturnType> = ReturnType | undefined;

export type Shared_NormalizedResult<ReturnType> = {
  result: Shared_NormalizedResult_Result;
  sanitized: Shared_NormalizedResult_Sanitized<ReturnType>;
};

/**
 * Shared - Nova Config.
 *
 * @since 0.11.0
 */
export type Shared_NovaConfig_Project_Name_Slug = string;

export type Shared_NovaConfig_Project_Name_Title = string;

export type Shared_NovaConfig_Project_Name = {
  slug?: Shared_NovaConfig_Project_Name_Slug;
  title?: Shared_NovaConfig_Project_Name_Title;
};

export type Shared_NovaConfig_Project_Description_Short = string;

export type Shared_NovaConfig_Project_Description_Long = string;

export type Shared_NovaConfig_Project_Description = {
  short?: Shared_NovaConfig_Project_Description_Short;
  long?: Shared_NovaConfig_Project_Description_Long;
};

export type Shared_NovaConfigProjectKeyword = string;

export type Shared_NovaConfig_Project_Keywords = Shared_NovaConfigProjectKeyword[];

export type Shared_NovaConfig_Project_LegalName = string;

export type Shared_NovaConfig_Project_Pronouns = 'personal' | 'business';

export type Shared_NovaConfigProjectPlatform =
  'nodejs'
  | 'swift'
  | 'ios'
  | 'visionos'
  | 'android'
  | 'java'
  | 'kotlin'
  | 'csharp'
  | 'php'
  | 'python'
  | 'rust'
  | 'macos'
  | 'linux'
  | 'windows'
  | 'discord'
  | 'homebridge'
  | 'docker'
  | 'pfsense'
  | 'synology'
  | 'web';

export type Shared_NovaConfig_Project_Platforms = Shared_NovaConfigProjectPlatform[];

export type Shared_NovaConfig_Project_StartingYear = number;

export type Shared_NovaConfig_Project_License =
  'AGPL-3.0'
  | 'Apache-2.0'
  | 'BSD-2-Clause'
  | 'BSD-3-Clause'
  | 'BSL-1.0'
  | 'CC0-1.0'
  | 'EPL-2.0'
  | 'GPL-2.0'
  | 'GPL-3.0'
  | 'LGPL-2.1'
  | 'MIT'
  | 'MPL-2.0'
  | 'Proprietary'
  | 'Unlicense';

export type Shared_NovaConfig_Project = {
  name?: Shared_NovaConfig_Project_Name;
  description?: Shared_NovaConfig_Project_Description;
  keywords?: Shared_NovaConfig_Project_Keywords;
  legalName?: Shared_NovaConfig_Project_LegalName;
  pronouns?: Shared_NovaConfig_Project_Pronouns;
  platforms?: Shared_NovaConfig_Project_Platforms;
  startingYear?: Shared_NovaConfig_Project_StartingYear;
  license?: Shared_NovaConfig_Project_License;
};

export type Shared_NovaConfigEntity_Name = string;

export type Shared_NovaConfigEntity_Email = string;

export type Shared_NovaConfigEntity_Url = string;

export type Shared_NovaConfigEntityRole = 'author' | 'contributor' | 'supporter';

export type Shared_NovaConfigEntity_Roles = Shared_NovaConfigEntityRole[];

export type Shared_NovaConfigEntity = {
  name?: Shared_NovaConfigEntity_Name;
  email?: Shared_NovaConfigEntity_Email;
  url?: Shared_NovaConfigEntity_Url;
  roles?: Shared_NovaConfigEntity_Roles;
};

export type Shared_NovaConfig_Entities = Shared_NovaConfigEntity[];

export type Shared_NovaConfig_Emails_Bugs = string;

export type Shared_NovaConfig_Emails = {
  bugs?: Shared_NovaConfig_Emails_Bugs;
};

export type Shared_NovaConfig_Github_Owner = string;

export type Shared_NovaConfig_Github_Repo = string;

export type Shared_NovaConfigGithubRecipeName =
  'sync-actions'
  | 'sync-features'
  | 'sync-identity'
  | 'sync-labels'
  | 'sync-policies'
  | 'sync-rulesets'
  | 'sync-security';

export type Shared_NovaConfig_Github_Topics = string[];

export type Shared_NovaConfig_Github_Features_Issues = boolean;

export type Shared_NovaConfig_Github_Features_Wiki = boolean;

export type Shared_NovaConfig_Github_Features_Projects = boolean;

export type Shared_NovaConfig_Github_Features_Discussions = boolean;

export type Shared_NovaConfig_Github_Features_Sponsorships = boolean;

export type Shared_NovaConfig_Github_Features = {
  issues?: Shared_NovaConfig_Github_Features_Issues;
  wiki?: Shared_NovaConfig_Github_Features_Wiki;
  projects?: Shared_NovaConfig_Github_Features_Projects;
  discussions?: Shared_NovaConfig_Github_Features_Discussions;
  sponsorships?: Shared_NovaConfig_Github_Features_Sponsorships;
};

export type Shared_NovaConfigGithubActionsAllowedActions = 'all' | 'local-only' | 'selected';

export type Shared_NovaConfigGithubActionsDefaultWorkflowPermissions = 'read' | 'write';

export type Shared_NovaConfig_Github_Actions_SelectedActions_Pattern = string;

export type Shared_NovaConfig_Github_Actions_SelectedActions_GithubOwned = boolean;

export type Shared_NovaConfig_Github_Actions_SelectedActions_Verified = boolean;

export type Shared_NovaConfig_Github_Actions_SelectedActions_Patterns = Shared_NovaConfig_Github_Actions_SelectedActions_Pattern[];

export type Shared_NovaConfig_Github_Actions_Enabled = boolean;

export type Shared_NovaConfig_Github_Actions_AllowedActions = Shared_NovaConfigGithubActionsAllowedActions;

export type Shared_NovaConfig_Github_Actions_ShaPinningRequired = boolean;

export type Shared_NovaConfig_Github_Actions_SelectedActions = {
  githubOwned?: Shared_NovaConfig_Github_Actions_SelectedActions_GithubOwned;
  verified?: Shared_NovaConfig_Github_Actions_SelectedActions_Verified;
  patterns?: Shared_NovaConfig_Github_Actions_SelectedActions_Patterns;
};

export type Shared_NovaConfig_Github_Actions_DefaultWorkflowPermissions = Shared_NovaConfigGithubActionsDefaultWorkflowPermissions;

export type Shared_NovaConfig_Github_Actions_CanApprovePullRequestReviews = boolean;

export type Shared_NovaConfig_Github_Actions_ArtifactRetentionDays = number;

export type Shared_NovaConfig_Github_Label_Name = string;

export type Shared_NovaConfig_Github_Label_Color = string;

export type Shared_NovaConfig_Github_Label_Description = string;

export type Shared_NovaConfig_Github_Label = {
  name: Shared_NovaConfig_Github_Label_Name;
  color: Shared_NovaConfig_Github_Label_Color;
  description?: Shared_NovaConfig_Github_Label_Description;
};

export type Shared_NovaConfig_Github_Policies_MergeMethods_Merge = boolean;

export type Shared_NovaConfig_Github_Policies_MergeMethods_Squash = boolean;

export type Shared_NovaConfig_Github_Policies_MergeMethods_Rebase = boolean;

export type Shared_NovaConfig_Github_Policies_Visibility = 'public' | 'private' | 'internal';

export type Shared_NovaConfig_Github_Policies_DefaultBranch = string;

export type Shared_NovaConfig_Github_Policies_MergeMethods = {
  merge?: Shared_NovaConfig_Github_Policies_MergeMethods_Merge;
  squash?: Shared_NovaConfig_Github_Policies_MergeMethods_Squash;
  rebase?: Shared_NovaConfig_Github_Policies_MergeMethods_Rebase;
};

export type Shared_NovaConfigGithubPoliciesMergeCommitTitle = 'pull-request-title' | 'merge-message';

export type Shared_NovaConfigGithubPoliciesMergeCommitMessage = 'pull-request-body' | 'pull-request-title' | 'blank';

export type Shared_NovaConfig_Github_Policies_MergeCommit_Title = Shared_NovaConfigGithubPoliciesMergeCommitTitle;

export type Shared_NovaConfig_Github_Policies_MergeCommit_Message = Shared_NovaConfigGithubPoliciesMergeCommitMessage;

export type Shared_NovaConfig_Github_Policies_MergeCommit = {
  title?: Shared_NovaConfig_Github_Policies_MergeCommit_Title;
  message?: Shared_NovaConfig_Github_Policies_MergeCommit_Message;
};

export type Shared_NovaConfigGithubPoliciesSquashMergeTitle = 'pull-request-title' | 'commit-or-pull-request-title';

export type Shared_NovaConfigGithubPoliciesSquashMergeMessage = 'pull-request-body' | 'commit-messages' | 'blank';

export type Shared_NovaConfig_Github_Policies_SquashMerge_Title = Shared_NovaConfigGithubPoliciesSquashMergeTitle;

export type Shared_NovaConfig_Github_Policies_SquashMerge_Message = Shared_NovaConfigGithubPoliciesSquashMergeMessage;

export type Shared_NovaConfig_Github_Policies_SquashMerge = {
  title?: Shared_NovaConfig_Github_Policies_SquashMerge_Title;
  message?: Shared_NovaConfig_Github_Policies_SquashMerge_Message;
};

export type Shared_NovaConfig_Github_Policies_AutoDeleteHeadBranch = boolean;

export type Shared_NovaConfig_Github_Policies_AutoMerge = boolean;

export type Shared_NovaConfig_Github_Policies_AllowUpdateBranch = boolean;

export type Shared_NovaConfig_Github_Policies_WebCommitSignoffRequired = boolean;

export type Shared_NovaConfig_Github_Policies = {
  visibility?: Shared_NovaConfig_Github_Policies_Visibility;
  defaultBranch?: Shared_NovaConfig_Github_Policies_DefaultBranch;
  mergeMethods?: Shared_NovaConfig_Github_Policies_MergeMethods;
  mergeCommit?: Shared_NovaConfig_Github_Policies_MergeCommit;
  squashMerge?: Shared_NovaConfig_Github_Policies_SquashMerge;
  autoDeleteHeadBranch?: Shared_NovaConfig_Github_Policies_AutoDeleteHeadBranch;
  autoMerge?: Shared_NovaConfig_Github_Policies_AutoMerge;
  allowUpdateBranch?: Shared_NovaConfig_Github_Policies_AllowUpdateBranch;
  webCommitSignoffRequired?: Shared_NovaConfig_Github_Policies_WebCommitSignoffRequired;
};

export type Shared_NovaConfigGithubRulesetEnforcement = 'active' | 'disabled' | 'evaluate';

export type Shared_NovaConfigGithubRulesetAllowedMergeMethod = 'merge' | 'squash' | 'rebase';

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequiredStatusCheck = string;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_Enforcement = Shared_NovaConfigGithubRulesetEnforcement;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_BlockDeletions = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_BlockForcePushes = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireLinearHistory = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireSignedCommits = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequirePullRequest = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_AllowedMergeMethods = Shared_NovaConfigGithubRulesetAllowedMergeMethod[];

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_DismissStaleReviews = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireCodeOwnerReview = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireLastPushApproval = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequiredApprovals = number;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireConversationResolution = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequiredStatusChecks = Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequiredStatusCheck[];

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireBranchesToBeUpToDate = boolean;

export type Shared_NovaConfig_Github_Rulesets_DefaultBranch = {
  enforcement?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_Enforcement;
  blockDeletions?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_BlockDeletions;
  blockForcePushes?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_BlockForcePushes;
  requireLinearHistory?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireLinearHistory;
  requireSignedCommits?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireSignedCommits;
  requirePullRequest?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequirePullRequest;
  allowedMergeMethods?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_AllowedMergeMethods;
  dismissStaleReviews?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_DismissStaleReviews;
  requireCodeOwnerReview?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireCodeOwnerReview;
  requireLastPushApproval?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireLastPushApproval;
  requiredApprovals?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequiredApprovals;
  requireConversationResolution?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireConversationResolution;
  requiredStatusChecks?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequiredStatusChecks;
  requireBranchesToBeUpToDate?: Shared_NovaConfig_Github_Rulesets_DefaultBranch_RequireBranchesToBeUpToDate;
};

export type Shared_NovaConfig_Github_Security_VulnerabilityAlerts = boolean;

export type Shared_NovaConfig_Github_Security_DependabotSecurityUpdates = boolean;

export type Shared_NovaConfig_Github_Security_SecretScanning = boolean;

export type Shared_NovaConfig_Github_Security_PushProtection = boolean;

export type Shared_NovaConfig_Github_Security = {
  vulnerabilityAlerts?: Shared_NovaConfig_Github_Security_VulnerabilityAlerts;
  dependabotSecurityUpdates?: Shared_NovaConfig_Github_Security_DependabotSecurityUpdates;
  secretScanning?: Shared_NovaConfig_Github_Security_SecretScanning;
  pushProtection?: Shared_NovaConfig_Github_Security_PushProtection;
};

export type Shared_NovaConfig_Github_Rulesets = {
  defaultBranch?: Shared_NovaConfig_Github_Rulesets_DefaultBranch;
};

export type Shared_NovaConfig_Github_Actions = {
  enabled?: Shared_NovaConfig_Github_Actions_Enabled;
  allowedActions?: Shared_NovaConfig_Github_Actions_AllowedActions;
  shaPinningRequired?: Shared_NovaConfig_Github_Actions_ShaPinningRequired;
  selectedActions?: Shared_NovaConfig_Github_Actions_SelectedActions;
  defaultWorkflowPermissions?: Shared_NovaConfig_Github_Actions_DefaultWorkflowPermissions;
  canApprovePullRequestReviews?: Shared_NovaConfig_Github_Actions_CanApprovePullRequestReviews;
  artifactRetentionDays?: Shared_NovaConfig_Github_Actions_ArtifactRetentionDays;
};

export type Shared_NovaConfig_Github_Labels = Shared_NovaConfig_Github_Label[];

export type Shared_NovaConfig_Github_IssueTemplate_BugReportField =
  'nodejs'
  | 'apple'
  | 'android'
  | 'csharp'
  | 'php'
  | 'python'
  | 'homebridge'
  | 'pfsense'
  | 'synology'
  | 'docker'
  | 'web'
  | 'screenshots'
  | 'cloudflare-worker'
  | 'pfsense-package'
  | 'github-action'
  | 'native-app'
  | 'docs-site'
  | 'notifications';

export type Shared_NovaConfig_Github_IssueTemplate_BugReportFields = Shared_NovaConfig_Github_IssueTemplate_BugReportField[];

export type Shared_GithubIssueFormValidations_Required = boolean;

export type Shared_GithubIssueFormValidations = {
  required?: Shared_GithubIssueFormValidations_Required;
};

export type Shared_GithubIssueFormMarkdown_Type = 'markdown';

export type Shared_GithubIssueFormMarkdown_Attributes_Value = string;

export type Shared_GithubIssueFormMarkdown_Attributes = {
  value: Shared_GithubIssueFormMarkdown_Attributes_Value;
};

export type Shared_GithubIssueFormMarkdown = {
  type: Shared_GithubIssueFormMarkdown_Type;
  attributes: Shared_GithubIssueFormMarkdown_Attributes;
};

export type Shared_GithubIssueFormInput_Type = 'input';

export type Shared_GithubIssueFormInput_Id = string;

export type Shared_GithubIssueFormInput_Attributes_Label = string;

export type Shared_GithubIssueFormInput_Attributes_Description = string;

export type Shared_GithubIssueFormInput_Attributes_Placeholder = string;

export type Shared_GithubIssueFormInput_Attributes_Value = string;

export type Shared_GithubIssueFormInput_Attributes = {
  label: Shared_GithubIssueFormInput_Attributes_Label;
  description?: Shared_GithubIssueFormInput_Attributes_Description;
  placeholder?: Shared_GithubIssueFormInput_Attributes_Placeholder;
  value?: Shared_GithubIssueFormInput_Attributes_Value;
};

export type Shared_GithubIssueFormInput_Validations = Shared_GithubIssueFormValidations;

export type Shared_GithubIssueFormInput = {
  type: Shared_GithubIssueFormInput_Type;
  id: Shared_GithubIssueFormInput_Id;
  attributes: Shared_GithubIssueFormInput_Attributes;
  validations?: Shared_GithubIssueFormInput_Validations;
};

export type Shared_GithubIssueFormTextarea_Type = 'textarea';

export type Shared_GithubIssueFormTextarea_Id = string;

export type Shared_GithubIssueFormTextarea_Attributes_Label = string;

export type Shared_GithubIssueFormTextarea_Attributes_Description = string;

export type Shared_GithubIssueFormTextarea_Attributes_Placeholder = string;

export type Shared_GithubIssueFormTextarea_Attributes_Value = string;

export type Shared_GithubIssueFormTextarea_Attributes_Render = string;

export type Shared_GithubIssueFormTextarea_Attributes = {
  label: Shared_GithubIssueFormTextarea_Attributes_Label;
  description?: Shared_GithubIssueFormTextarea_Attributes_Description;
  placeholder?: Shared_GithubIssueFormTextarea_Attributes_Placeholder;
  value?: Shared_GithubIssueFormTextarea_Attributes_Value;
  render?: Shared_GithubIssueFormTextarea_Attributes_Render;
};

export type Shared_GithubIssueFormTextarea_Validations = Shared_GithubIssueFormValidations;

export type Shared_GithubIssueFormTextarea = {
  type: Shared_GithubIssueFormTextarea_Type;
  id: Shared_GithubIssueFormTextarea_Id;
  attributes: Shared_GithubIssueFormTextarea_Attributes;
  validations?: Shared_GithubIssueFormTextarea_Validations;
};

export type Shared_GithubIssueFormDropdown_Type = 'dropdown';

export type Shared_GithubIssueFormDropdown_Id = string;

export type Shared_GithubIssueFormDropdown_Attributes_Label = string;

export type Shared_GithubIssueFormDropdown_Attributes_Description = string;

export type Shared_GithubIssueFormDropdown_Attributes_Multiple = boolean;

export type Shared_GithubIssueFormDropdown_Attributes_Option = string;

export type Shared_GithubIssueFormDropdown_Attributes_Options = Shared_GithubIssueFormDropdown_Attributes_Option[];

export type Shared_GithubIssueFormDropdown_Attributes_Default = number;

export type Shared_GithubIssueFormDropdown_Attributes = {
  label: Shared_GithubIssueFormDropdown_Attributes_Label;
  description?: Shared_GithubIssueFormDropdown_Attributes_Description;
  multiple?: Shared_GithubIssueFormDropdown_Attributes_Multiple;
  options: Shared_GithubIssueFormDropdown_Attributes_Options;
  default?: Shared_GithubIssueFormDropdown_Attributes_Default;
};

export type Shared_GithubIssueFormDropdown_Validations = Shared_GithubIssueFormValidations;

export type Shared_GithubIssueFormDropdown = {
  type: Shared_GithubIssueFormDropdown_Type;
  id: Shared_GithubIssueFormDropdown_Id;
  attributes: Shared_GithubIssueFormDropdown_Attributes;
  validations?: Shared_GithubIssueFormDropdown_Validations;
};

export type Shared_GithubIssueFormCheckboxes_Type = 'checkboxes';

export type Shared_GithubIssueFormCheckboxes_Id = string;

export type Shared_GithubIssueFormCheckboxes_Attributes_Label = string;

export type Shared_GithubIssueFormCheckboxes_Attributes_Description = string;

export type Shared_GithubIssueFormCheckboxes_Attributes_Option_Label = string;

export type Shared_GithubIssueFormCheckboxes_Attributes_Option_Required = boolean;

export type Shared_GithubIssueFormCheckboxes_Attributes_Option = {
  label: Shared_GithubIssueFormCheckboxes_Attributes_Option_Label;
  required?: Shared_GithubIssueFormCheckboxes_Attributes_Option_Required;
};

export type Shared_GithubIssueFormCheckboxes_Attributes_Options = Shared_GithubIssueFormCheckboxes_Attributes_Option[];

export type Shared_GithubIssueFormCheckboxes_Attributes = {
  label: Shared_GithubIssueFormCheckboxes_Attributes_Label;
  description?: Shared_GithubIssueFormCheckboxes_Attributes_Description;
  options: Shared_GithubIssueFormCheckboxes_Attributes_Options;
};

export type Shared_GithubIssueFormCheckboxes = {
  type: Shared_GithubIssueFormCheckboxes_Type;
  id: Shared_GithubIssueFormCheckboxes_Id;
  attributes: Shared_GithubIssueFormCheckboxes_Attributes;
};

export type Shared_GithubIssueFormQuestion = Shared_GithubIssueFormMarkdown | Shared_GithubIssueFormInput | Shared_GithubIssueFormTextarea | Shared_GithubIssueFormDropdown | Shared_GithubIssueFormCheckboxes;

export type Shared_GithubIssueFormQuestions = Shared_GithubIssueFormQuestion[];

export type Shared_NovaConfigGithubIssueTemplateForm = 'bug' | 'feature' | 'support';

export type Shared_NovaConfig_Github_IssueTemplate_CustomQuestions_Bug = Shared_GithubIssueFormQuestions;

export type Shared_NovaConfig_Github_IssueTemplate_CustomQuestions_Feature = Shared_GithubIssueFormQuestions;

export type Shared_NovaConfig_Github_IssueTemplate_CustomQuestions_Support = Shared_GithubIssueFormQuestions;

export type Shared_NovaConfig_Github_IssueTemplate_CustomQuestions = {
  bug?: Shared_NovaConfig_Github_IssueTemplate_CustomQuestions_Bug;
  feature?: Shared_NovaConfig_Github_IssueTemplate_CustomQuestions_Feature;
  support?: Shared_NovaConfig_Github_IssueTemplate_CustomQuestions_Support;
};

export type Shared_NovaConfig_Github_IssueTemplate = {
  bugReportFields?: Shared_NovaConfig_Github_IssueTemplate_BugReportFields;
  customQuestions?: Shared_NovaConfig_Github_IssueTemplate_CustomQuestions;
};

export type Shared_NovaConfig_Github = {
  owner?: Shared_NovaConfig_Github_Owner;
  repo?: Shared_NovaConfig_Github_Repo;
  topics?: Shared_NovaConfig_Github_Topics;
  features?: Shared_NovaConfig_Github_Features;
  policies?: Shared_NovaConfig_Github_Policies;
  security?: Shared_NovaConfig_Github_Security;
  rulesets?: Shared_NovaConfig_Github_Rulesets;
  actions?: Shared_NovaConfig_Github_Actions;
  labels?: Shared_NovaConfig_Github_Labels;
  issueTemplate?: Shared_NovaConfig_Github_IssueTemplate;
};

export type Shared_NovaConfig_DockerHub_Namespace = string;

export type Shared_NovaConfig_DockerHub_Repository = string;

export type Shared_NovaConfig_DockerHub_Description = string;

export type Shared_NovaConfigDockerHubVisibility = 'public' | 'private';

export type Shared_NovaConfig_DockerHub_Visibility = Shared_NovaConfigDockerHubVisibility;

export type Shared_NovaConfig_DockerHub_Category = string;

export type Shared_NovaConfig_DockerHub_Categories = Shared_NovaConfig_DockerHub_Category[];

export type Shared_NovaConfig_DockerHub_ImmutableTags_Enabled = boolean;

export type Shared_NovaConfig_DockerHub_ImmutableTags_Rules = string[];

export type Shared_NovaConfig_DockerHub_ImmutableTags = {
  enabled: Shared_NovaConfig_DockerHub_ImmutableTags_Enabled;
  rules: Shared_NovaConfig_DockerHub_ImmutableTags_Rules;
};

export type Shared_NovaConfig_DockerHub = {
  namespace: Shared_NovaConfig_DockerHub_Namespace;
  repository: Shared_NovaConfig_DockerHub_Repository;
  description?: Shared_NovaConfig_DockerHub_Description;
  visibility?: Shared_NovaConfig_DockerHub_Visibility;
  categories?: Shared_NovaConfig_DockerHub_Categories;
  immutableTags?: Shared_NovaConfig_DockerHub_ImmutableTags;
};

export type Shared_NovaConfigWorkflow_Name = string;

export type Shared_NovaConfigWorkflow_Template = string;

export type Shared_NovaConfigWorkflowTrigger = string;

export type Shared_NovaConfigWorkflowTriggerObject_Name = string;

export type Shared_NovaConfigWorkflowTriggerObjectBranch = string;

export type Shared_NovaConfigWorkflowTriggerObject_Branches = Shared_NovaConfigWorkflowTriggerObjectBranch[];

export type Shared_NovaConfigWorkflowTriggerObjectPath = string;

export type Shared_NovaConfigWorkflowTriggerObject_Paths = Shared_NovaConfigWorkflowTriggerObjectPath[];

export type Shared_NovaConfigWorkflowTriggerObjectTag = string;

export type Shared_NovaConfigWorkflowTriggerObject_Tags = Shared_NovaConfigWorkflowTriggerObjectTag[];

export type Shared_NovaConfigWorkflowTriggerObjectWorkflow = string;

export type Shared_NovaConfigWorkflowTriggerObject_Workflows = Shared_NovaConfigWorkflowTriggerObjectWorkflow[];

export type Shared_NovaConfigWorkflowTriggerObject = {
  name: Shared_NovaConfigWorkflowTriggerObject_Name;
  branches?: Shared_NovaConfigWorkflowTriggerObject_Branches;
  paths?: Shared_NovaConfigWorkflowTriggerObject_Paths;
  tags?: Shared_NovaConfigWorkflowTriggerObject_Tags;
  workflows?: Shared_NovaConfigWorkflowTriggerObject_Workflows;
};

export type Shared_NovaConfigWorkflowTriggerWideEntry = Shared_NovaConfigWorkflowTrigger | Shared_NovaConfigWorkflowTriggerObject;

export type Shared_NovaConfigWorkflow_Triggers = Shared_NovaConfigWorkflowTriggerWideEntry[];

export type Shared_NovaConfigWorkflowTriggersWide = Shared_NovaConfigWorkflow_Triggers;

export type Shared_NovaConfigWorkflow_RunsOn = string;

export type Shared_NovaConfigWorkflow_TimeoutMinutes = number;

export type Shared_NovaConfigWorkflow_BuildTimeoutMinutes = number;

export type Shared_NovaConfigWorkflowStepTimeoutMinutes = Partial<Record<Shared_WorkflowStepKind, number>>;

export type Shared_NovaConfigWorkflow_StepTimeoutMinutes = Shared_NovaConfigWorkflowStepTimeoutMinutes;

export type Shared_NovaConfigWorkflowEnvironmentSelectionVersionTags_Prerelease = 'staging';

export type Shared_NovaConfigWorkflowEnvironmentSelectionVersionTags_Stable = 'production';

export type Shared_NovaConfigWorkflowEnvironmentSelectionVersionTags = {
  prerelease: Shared_NovaConfigWorkflowEnvironmentSelectionVersionTags_Prerelease;
  stable: Shared_NovaConfigWorkflowEnvironmentSelectionVersionTags_Stable;
};

export type Shared_NovaConfigWorkflowEnvironmentSelection_VersionTags = Shared_NovaConfigWorkflowEnvironmentSelectionVersionTags;

export type Shared_NovaConfigWorkflowEnvironmentSelection_Manual = boolean;

export type Shared_NovaConfigWorkflowEnvironmentSelection = {
  versionTags: Shared_NovaConfigWorkflowEnvironmentSelection_VersionTags;
  manual: Shared_NovaConfigWorkflowEnvironmentSelection_Manual;
};

export type Shared_NovaConfigWorkflowContainerPlatform = 'linux/amd64' | 'linux/arm64';

export type Shared_NovaConfigWorkflow_ContainerPlatforms = Shared_NovaConfigWorkflowContainerPlatform[];

export type Shared_NovaConfigWorkflowBuildEntry = string;

export type Shared_NovaConfigWorkflow_Build = Shared_NovaConfigWorkflowBuildEntry[];

export type Shared_NovaConfigWorkflowWithKey = string;

export type Shared_NovaConfigWorkflowWithValue = string;

export type Shared_NovaConfigWorkflowDeployTarget_To = string;

export type Shared_NovaConfigWorkflowDeployTarget_Path = string;

export type Shared_NovaConfigWorkflowDeployTarget_Artifact = Shared_NovaConfigArtifactName;

export type Shared_NovaConfigWorkflowDeployTarget_TimeoutMinutes = number;

export type Shared_NovaConfigWorkflowDeployTargetAfterEntry = string;

export type Shared_NovaConfigWorkflowDeployTarget_After = Shared_NovaConfigWorkflowDeployTargetAfterEntry[];

export type Shared_NovaConfigWorkflowDeployTarget_With = {
  [key: Shared_NovaConfigWorkflowWithKey]: Shared_NovaConfigWorkflowWithValue;
};

export type Shared_NovaConfigWorkflowDeployTarget = {
  to: Shared_NovaConfigWorkflowDeployTarget_To;
  path: Shared_NovaConfigWorkflowDeployTarget_Path;
  artifact?: Shared_NovaConfigWorkflowDeployTarget_Artifact;
  timeoutMinutes?: Shared_NovaConfigWorkflowDeployTarget_TimeoutMinutes;
  after?: Shared_NovaConfigWorkflowDeployTarget_After;
  with?: Shared_NovaConfigWorkflowDeployTarget_With;
};

export type Shared_NovaConfigWorkflow_Deploy = Shared_NovaConfigWorkflowDeployTarget[];

export type Shared_NovaConfigWorkflow_With = {
  [key: Shared_NovaConfigWorkflowWithKey]: Shared_NovaConfigWorkflowWithValue;
};

export type Shared_NovaConfigWorkflow = {
  'template': Shared_NovaConfigWorkflow_Template;
  'name': Shared_NovaConfigWorkflow_Name;
  'triggers': Shared_NovaConfigWorkflow_Triggers;
  'runsOn'?: Shared_NovaConfigWorkflow_RunsOn;
  'timeoutMinutes'?: Shared_NovaConfigWorkflow_TimeoutMinutes;
  'buildTimeoutMinutes'?: Shared_NovaConfigWorkflow_BuildTimeoutMinutes;
  'stepTimeoutMinutes'?: Shared_NovaConfigWorkflow_StepTimeoutMinutes;
  'environmentSelection'?: Shared_NovaConfigWorkflowEnvironmentSelection;
  'containerPlatforms'?: Shared_NovaConfigWorkflow_ContainerPlatforms;
  'build'?: Shared_NovaConfigWorkflow_Build;
  'deploy'?: Shared_NovaConfigWorkflow_Deploy;
  'with'?: Shared_NovaConfigWorkflow_With;
};

// The workflow generator keeps its own vocabulary for several of the values above. A workflow
// name is the trailing segment of the generated file name ("project" in
// "nova-publish-project.yml"), a build entry is the scope a setup step runs in, a "with" map is
// a settings map, and a deploy target's "after" list is the jobs it needs. The aliases below let
// the generator keep those names while the config types stay named after the fields on disk.

export type Shared_NovaConfigWorkflow_Suffix = Shared_NovaConfigWorkflow_Name;

export type Shared_NovaConfigWorkflowScope = Shared_NovaConfigWorkflowBuildEntry;

export type Shared_NovaConfigWorkflow_Scopes = Shared_NovaConfigWorkflow_Build;

export type Shared_NovaConfigWorkflow_Settings = Shared_NovaConfigWorkflow_With;

export type Shared_NovaConfigWorkflowTarget_Settings = Shared_NovaConfigWorkflowDeployTarget_With;

export type Shared_NovaConfigWorkflowTargetNeedsEntry = Shared_NovaConfigWorkflowDeployTargetAfterEntry;

export type Shared_NovaConfigWorkflowTarget_Needs = Shared_NovaConfigWorkflowDeployTarget_After;

export type Shared_NovaConfig_Workflows = Shared_NovaConfigWorkflow[];

export type Shared_NovaConfig_Urls_Homepage = string;

export type Shared_NovaConfig_Urls_Repository = string;

export type Shared_NovaConfig_Urls_Bugs = string;

export type Shared_NovaConfig_Urls_License = string;

export type Shared_NovaConfig_Urls_Logo = string;

export type Shared_NovaConfig_Urls_Docker = string;

export type Shared_NovaConfig_Urls_Documentation = string;

export type Shared_NovaConfig_Urls_Npm = string;

export type Shared_NovaConfigUrlsFundSource = string;

export type Shared_NovaConfig_Urls_FundSources = Shared_NovaConfigUrlsFundSource[];

export type Shared_NovaConfig_Urls_PrivacyPolicy = string;

export type Shared_NovaConfig_Urls_TermsOfUse = string;

export type Shared_NovaConfig_Urls = {
  homepage?: Shared_NovaConfig_Urls_Homepage;
  repository?: Shared_NovaConfig_Urls_Repository;
  bugs?: Shared_NovaConfig_Urls_Bugs;
  license?: Shared_NovaConfig_Urls_License;
  logo?: Shared_NovaConfig_Urls_Logo;
  docker?: Shared_NovaConfig_Urls_Docker;
  documentation?: Shared_NovaConfig_Urls_Documentation;
  npm?: Shared_NovaConfig_Urls_Npm;
  fundSources?: Shared_NovaConfig_Urls_FundSources;
  privacyPolicy?: Shared_NovaConfig_Urls_PrivacyPolicy;
  termsOfUse?: Shared_NovaConfig_Urls_TermsOfUse;
};

export type Shared_NovaConfigReadMeBadge =
  'homebridge'
  | 'homebridge-verified'
  | 'npm-version'
  | 'npm-downloads'
  | 'docker-pulls'
  | 'docker-image-size'
  | 'github-release'
  | 'github-top-language'
  | 'github-license'
  | 'coverage'
  | 'funding';

export type Shared_NovaConfig_ReadMe_Badges = Shared_NovaConfigReadMeBadge[];

/**
 * Shared - Nova Config - Read Me Profile.
 *
 * @since 0.50.0
 */
export type Shared_NovaConfigReadMeProfileBadge_Label = string;

export type Shared_NovaConfigReadMeProfileBadge_Logo = string;

export type Shared_NovaConfigReadMeProfileBadge_Color = string;

export type Shared_NovaConfigReadMeProfileBadge_Link = string;

export type Shared_NovaConfigReadMeProfileBadge = {
  label: Shared_NovaConfigReadMeProfileBadge_Label;
  logo: Shared_NovaConfigReadMeProfileBadge_Logo;
  color: Shared_NovaConfigReadMeProfileBadge_Color;
  link: Shared_NovaConfigReadMeProfileBadge_Link;
};

export type Shared_NovaConfigReadMeProfileBadgeGroup_Title = string;

export type Shared_NovaConfigReadMeProfileBadgeGroup_Emoji = string;

export type Shared_NovaConfigReadMeProfileBadgeGroup_Badges = Shared_NovaConfigReadMeProfileBadge[];

export type Shared_NovaConfigReadMeProfileBadgeGroup = {
  title: Shared_NovaConfigReadMeProfileBadgeGroup_Title;
  emoji?: Shared_NovaConfigReadMeProfileBadgeGroup_Emoji;
  badges: Shared_NovaConfigReadMeProfileBadgeGroup_Badges;
};

export type Shared_NovaConfigReadMeProfileLink_Label = string;

export type Shared_NovaConfigReadMeProfileLink_Url = string;

export type Shared_NovaConfigReadMeProfileLink_Description = string;

export type Shared_NovaConfigReadMeProfileLink = {
  label: Shared_NovaConfigReadMeProfileLink_Label;
  url: Shared_NovaConfigReadMeProfileLink_Url;
  description?: Shared_NovaConfigReadMeProfileLink_Description;
};

export type Shared_NovaConfigReadMeProfileLinkGroup_Title = string;

export type Shared_NovaConfigReadMeProfileLinkGroup_Emoji = string;

export type Shared_NovaConfigReadMeProfileLinkGroup_Column = string;

export type Shared_NovaConfigReadMeProfileLinkGroup_Columns = [Shared_NovaConfigReadMeProfileLinkGroup_Column, Shared_NovaConfigReadMeProfileLinkGroup_Column];

export type Shared_NovaConfigReadMeProfileLinkGroup_Links = Shared_NovaConfigReadMeProfileLink[];

export type Shared_NovaConfigReadMeProfileLinkGroup = {
  title: Shared_NovaConfigReadMeProfileLinkGroup_Title;
  emoji?: Shared_NovaConfigReadMeProfileLinkGroup_Emoji;
  columns?: Shared_NovaConfigReadMeProfileLinkGroup_Columns;
  links: Shared_NovaConfigReadMeProfileLinkGroup_Links;
};

export type Shared_NovaConfig_ReadMe_Profile_Heading = string;

export type Shared_NovaConfig_ReadMe_Profile_Paragraph = string;

export type Shared_NovaConfig_ReadMe_Profile_Introduction = Shared_NovaConfig_ReadMe_Profile_Paragraph[];

export type Shared_NovaConfig_ReadMe_Profile_BadgeGroups = Shared_NovaConfigReadMeProfileBadgeGroup[];

export type Shared_NovaConfig_ReadMe_Profile_LinkGroups = Shared_NovaConfigReadMeProfileLinkGroup[];

export type Shared_NovaConfigReadMeProfileSupport_Title = string;

export type Shared_NovaConfigReadMeProfileSupport_Emoji = string;

export type Shared_NovaConfigReadMeProfileSupport_Message = Shared_NovaConfig_ReadMe_Profile_Paragraph[];

export type Shared_NovaConfigReadMeProfileSupport_Badges = Shared_NovaConfigReadMeProfileBadge[];

export type Shared_NovaConfigReadMeProfileSupport = {
  title?: Shared_NovaConfigReadMeProfileSupport_Title;
  emoji?: Shared_NovaConfigReadMeProfileSupport_Emoji;
  message?: Shared_NovaConfigReadMeProfileSupport_Message;
  badges?: Shared_NovaConfigReadMeProfileSupport_Badges;
};

export type Shared_NovaConfig_ReadMe_Profile_Support = Shared_NovaConfigReadMeProfileSupport;

export type Shared_NovaConfig_ReadMe_Profile = {
  heading?: Shared_NovaConfig_ReadMe_Profile_Heading;
  introduction?: Shared_NovaConfig_ReadMe_Profile_Introduction;
  badgeGroups?: Shared_NovaConfig_ReadMe_Profile_BadgeGroups;
  linkGroups?: Shared_NovaConfig_ReadMe_Profile_LinkGroups;
  support?: Shared_NovaConfig_ReadMe_Profile_Support;
};

export type Shared_NovaConfig_ReadMe = {
  badges?: Shared_NovaConfig_ReadMe_Badges;
  profile?: Shared_NovaConfig_ReadMe_Profile;
};

export type Shared_NovaConfigWorkspace_Name = string;

export type Shared_NovaConfigWorkspace_Role = 'project' | 'docs' | 'config' | 'app' | 'package' | 'tool' | 'template';

export type Shared_NovaConfigWorkspace_Policy = 'freezable' | 'trackable' | 'distributable';

export type Shared_NovaConfigWorkspaceRecipeName =
  'cleanup'
  | 'normalize-artifacts'
  | 'normalize-bundler'
  | 'normalize-dependencies'
  | 'normalize-modules'
  | 'normalize-tooling'
  | 'sync-environment'
  | 'sync-identity'
  | 'sync-ownership';

export type Shared_NovaConfigWorkspaceRecipeSettings = Record<string, boolean>;

export type Shared_NovaConfigWorkspace_GithubAction_Description = string;

export type Shared_NovaConfigWorkspace_GithubAction = {
  description?: Shared_NovaConfigWorkspace_GithubAction_Description;
};

export type Shared_NovaConfigWorkspace_Pfsense_Comment = string;

export type Shared_NovaConfigWorkspace_Pfsense = {
  comment?: Shared_NovaConfigWorkspace_Pfsense_Comment;
};

export type Shared_NovaConfigWorkspace = {
  name: Shared_NovaConfigWorkspace_Name;
  role: Shared_NovaConfigWorkspace_Role;
  policy: Shared_NovaConfigWorkspace_Policy;
  githubAction?: Shared_NovaConfigWorkspace_GithubAction;
  pfsense?: Shared_NovaConfigWorkspace_Pfsense;
};

export type Shared_NovaConfig_Workspaces = {
  [key: string]: Shared_NovaConfigWorkspace;
};

export type Shared_NovaConfigArtifactName = string;

export type Shared_NovaConfigArtifactBuildEntry = string;

export type Shared_NovaConfigArtifact_Build = Shared_NovaConfigArtifactBuildEntry[];

export type Shared_NovaConfigArtifactSource_From = string;

export type Shared_NovaConfigArtifactSource_To = string;

export type Shared_NovaConfigArtifactSource = {
  from: Shared_NovaConfigArtifactSource_From;
  to: Shared_NovaConfigArtifactSource_To;
};

export type Shared_NovaConfigArtifact_Sources = Shared_NovaConfigArtifactSource[];

export type Shared_NovaConfigArtifact = {
  build: Shared_NovaConfigArtifact_Build;
  sources: Shared_NovaConfigArtifact_Sources;
};

export type Shared_NovaConfig_Artifacts = {
  [key: Shared_NovaConfigArtifactName]: Shared_NovaConfigArtifact;
};

export type Shared_BlueprintConfigWorkflow_Template = Shared_NovaConfigWorkflow_Template;

export type Shared_BlueprintConfigWorkflow_Name = Shared_NovaConfigWorkflow_Name;

export type Shared_BlueprintConfigTriggerObjectWorkflow = Shared_NovaConfigWorkflowTriggerObjectWorkflow;

export type Shared_BlueprintConfigTriggerObject_Workflows = Shared_NovaConfigWorkflowTriggerObject_Workflows;

export type Shared_BlueprintConfigTriggerObject_Name = Shared_NovaConfigWorkflowTriggerObject_Name;

export type Shared_BlueprintConfigTriggerObject_Branches = Shared_NovaConfigWorkflowTriggerObject_Branches;

export type Shared_BlueprintConfigTriggerObject_Paths = Shared_NovaConfigWorkflowTriggerObject_Paths;

export type Shared_BlueprintConfigTriggerObject_Tags = Shared_NovaConfigWorkflowTriggerObject_Tags;

export type Shared_BlueprintConfigTriggerObject = Shared_NovaConfigWorkflowTriggerObject;

export type Shared_BlueprintConfigTriggerWideEntry = Shared_NovaConfigWorkflowTriggerWideEntry;

export type Shared_BlueprintConfigWorkflow_Triggers = Shared_NovaConfigWorkflow_Triggers;

export type Shared_BlueprintConfigWorkflow_RunsOn = Shared_NovaConfigWorkflow_RunsOn;

export type Shared_BlueprintConfigWorkflow_TimeoutMinutes = Shared_NovaConfigWorkflow_TimeoutMinutes;

export type Shared_BlueprintConfigWorkflow_BuildTimeoutMinutes = Shared_NovaConfigWorkflow_BuildTimeoutMinutes;

export type Shared_BlueprintConfigWorkflow_StepTimeoutMinutes = Shared_NovaConfigWorkflow_StepTimeoutMinutes;

export type Shared_BlueprintConfigWorkflow_EnvironmentSelection = Shared_NovaConfigWorkflowEnvironmentSelection;

export type Shared_BlueprintConfigWorkflow_ContainerPlatforms = Shared_NovaConfigWorkflow_ContainerPlatforms;

export type Shared_BlueprintConfigWorkflow_Build = Shared_NovaConfigWorkflow_Build;

export type Shared_BlueprintConfigDeployTarget_To = Shared_NovaConfigWorkflowDeployTarget_To;

export type Shared_BlueprintConfigDeployTarget_Path = Shared_NovaConfigWorkflowDeployTarget_Path;

export type Shared_BlueprintConfigDeployTarget_Artifact = Shared_NovaConfigWorkflowDeployTarget_Artifact;

export type Shared_BlueprintConfigDeployTarget_TimeoutMinutes = Shared_NovaConfigWorkflowDeployTarget_TimeoutMinutes;

export type Shared_BlueprintConfigDeployTarget_After = Shared_NovaConfigWorkflowDeployTarget_After;

export type Shared_BlueprintConfigDeployTarget_With = Shared_NovaConfigWorkflowDeployTarget_With;

export type Shared_BlueprintConfigDeployTarget = {
  to: Shared_BlueprintConfigDeployTarget_To;
  path: Shared_BlueprintConfigDeployTarget_Path;
  artifact?: Shared_BlueprintConfigDeployTarget_Artifact;
  timeoutMinutes?: Shared_BlueprintConfigDeployTarget_TimeoutMinutes;
  after?: Shared_BlueprintConfigDeployTarget_After;
  with?: Shared_BlueprintConfigDeployTarget_With;
};

export type Shared_BlueprintConfigWorkflow_Deploy = Shared_BlueprintConfigDeployTarget[];

export type Shared_BlueprintConfigWorkflow_With = Shared_NovaConfigWorkflow_With;

export type Shared_BlueprintConfigWorkflow = {
  'template': Shared_BlueprintConfigWorkflow_Template;
  'name': Shared_BlueprintConfigWorkflow_Name;
  'triggers': Shared_BlueprintConfigWorkflow_Triggers;
  'runsOn'?: Shared_BlueprintConfigWorkflow_RunsOn;
  'timeoutMinutes'?: Shared_BlueprintConfigWorkflow_TimeoutMinutes;
  'buildTimeoutMinutes'?: Shared_BlueprintConfigWorkflow_BuildTimeoutMinutes;
  'stepTimeoutMinutes'?: Shared_BlueprintConfigWorkflow_StepTimeoutMinutes;
  'environmentSelection'?: Shared_BlueprintConfigWorkflow_EnvironmentSelection;
  'containerPlatforms'?: Shared_BlueprintConfigWorkflow_ContainerPlatforms;
  'build'?: Shared_BlueprintConfigWorkflow_Build;
  'deploy'?: Shared_BlueprintConfigWorkflow_Deploy;
  'with'?: Shared_BlueprintConfigWorkflow_With;
};

export type Shared_BlueprintConfig_Workflows = Shared_BlueprintConfigWorkflow[];

export type Shared_BlueprintValidationResultDiagnostic_Severity = 'error' | 'warning';

export type Shared_BlueprintValidationResultDiagnostic_Message = string;

export type Shared_BlueprintValidationResultDiagnostic = {
  severity: Shared_BlueprintValidationResultDiagnostic_Severity;
  message: Shared_BlueprintValidationResultDiagnostic_Message;
};

export type Shared_BlueprintValidationResult_Workflows = Shared_BlueprintConfig_Workflows;

export type Shared_BlueprintValidationResult_Diagnostics = Shared_BlueprintValidationResultDiagnostic[];

export type Shared_BlueprintValidationResult = {
  workflows: Shared_BlueprintValidationResult_Workflows;
  diagnostics: Shared_BlueprintValidationResult_Diagnostics;
};

/**
 * Shared - Blueprint Publish Target Context.
 *
 * @since 0.21.0
 */
export type Shared_BlueprintPublishTargetContext_WorkingDir = string;

export type Shared_BlueprintPublishTargetContext_ArtifactName = string;

export type Shared_BlueprintPublishTargetContext_ArtifactDirectory = string | undefined;

export type Shared_BlueprintPublishTargetContext_Needs = Shared_BlueprintJob_Needs;

export type Shared_BlueprintPublishTargetContext_TargetSettings = Shared_NovaConfigWorkflowDeployTarget_With | undefined;

export type Shared_BlueprintPublishTargetContext_WorkflowSettings = Shared_NovaConfigWorkflow_With | undefined;

export type Shared_BlueprintPublishTargetContext_Workspace = Shared_NovaConfigWorkspace | undefined;

export type Shared_BlueprintPublishTargetContext_Environment = Shared_NovaConfigEnvironment | undefined;

export type Shared_BlueprintPublishTargetContext_PackageManager = Shared_CorepackPackageManager;

export type Shared_BlueprintPublishTargetContext_EnvironmentSelection = Shared_NovaConfigWorkflowEnvironmentSelection | undefined;

export type Shared_BlueprintPublishTargetContext_TimeoutMinutes = number;

export type Shared_BlueprintPublishTargetContext_DockerHub = Shared_NovaConfig_DockerHub;

export type Shared_BlueprintPublishTargetContext_TagPushPrereleaseExpression = string;

export type Shared_BlueprintPublishTargetContext_HasTagInput = true;

export type Shared_BlueprintPublishTargetContext = {
  workingDir: Shared_BlueprintPublishTargetContext_WorkingDir;
  artifactName: Shared_BlueprintPublishTargetContext_ArtifactName;
  artifactDirectory?: Shared_BlueprintPublishTargetContext_ArtifactDirectory;
  needs: Shared_BlueprintPublishTargetContext_Needs;
  targetSettings?: Shared_BlueprintPublishTargetContext_TargetSettings;
  workflowSettings?: Shared_BlueprintPublishTargetContext_WorkflowSettings;
  workspace?: Shared_BlueprintPublishTargetContext_Workspace;
  environment?: Shared_BlueprintPublishTargetContext_Environment;
  packageManager: Shared_BlueprintPublishTargetContext_PackageManager;
  environmentSelection?: Shared_BlueprintPublishTargetContext_EnvironmentSelection;
  timeoutMinutes: Shared_BlueprintPublishTargetContext_TimeoutMinutes;
  dockerHub?: Shared_BlueprintPublishTargetContext_DockerHub;
  tagPushPrereleaseExpression?: Shared_BlueprintPublishTargetContext_TagPushPrereleaseExpression;
  hasTagInput?: Shared_BlueprintPublishTargetContext_HasTagInput;
};

/**
 * Shared - Nova Config Ignore File.
 *
 * @since 0.32.0
 */
export type Shared_NovaConfigIgnoreFile_Bundle = string;

export type Shared_NovaConfig_IgnoreFile_Bundles = Shared_NovaConfigIgnoreFile_Bundle[];

export type Shared_NovaConfigIgnoreFile_Pattern = string;

export type Shared_NovaConfig_IgnoreFile_Patterns = Shared_NovaConfigIgnoreFile_Pattern[];

export type Shared_NovaConfig_IgnoreFile = {
  bundles: Shared_NovaConfig_IgnoreFile_Bundles;
  patterns?: Shared_NovaConfig_IgnoreFile_Patterns;
};

export type Shared_NovaConfigIgnoreFiles_Path = string;

export type Shared_NovaConfig_IgnoreFiles = Record<Shared_NovaConfigIgnoreFiles_Path, Shared_NovaConfig_IgnoreFile>;

/**
 * Shared - Nova Config Attribute File.
 *
 * @since 0.49.0
 */
export type Shared_NovaConfigAttributeFile_Bundle = string;

export type Shared_NovaConfig_AttributeFile_Bundles = Shared_NovaConfigAttributeFile_Bundle[];

export type Shared_NovaConfigAttributeFile_Pattern = string;

export type Shared_NovaConfig_AttributeFile_Patterns = Shared_NovaConfigAttributeFile_Pattern[];

export type Shared_NovaConfig_AttributeFile = {
  bundles: Shared_NovaConfig_AttributeFile_Bundles;
  patterns?: Shared_NovaConfig_AttributeFile_Patterns;
};

export type Shared_NovaConfigAttributeFiles_Path = string;

export type Shared_NovaConfig_AttributeFiles = Record<Shared_NovaConfigAttributeFiles_Path, Shared_NovaConfig_AttributeFile>;

export type Shared_AttributeFileMerge_Line = string;

export type Shared_AttributeFileMerge_Lines = Shared_AttributeFileMerge_Line[];

export type Shared_AttributeFileMerge_Conflict = string;

export type Shared_AttributeFileMerge_Conflicts = Shared_AttributeFileMerge_Conflict[];

export type Shared_AttributeFileMerge = {
  lines: Shared_AttributeFileMerge_Lines;
  conflicts: Shared_AttributeFileMerge_Conflicts;
};

export type Shared_BlueprintPublicDotenvVariable_Key = string;

export type Shared_BlueprintPublicDotenvVariable_Source = string;

export type Shared_BlueprintPublicDotenvVariable = {
  key: Shared_BlueprintPublicDotenvVariable_Key;
  source: Shared_BlueprintPublicDotenvVariable_Source;
};

export type Shared_BlueprintPublicDotenvVariables = Shared_BlueprintPublicDotenvVariable[];

export type Shared_BlueprintManagedSecret_Key = string;

export type Shared_BlueprintManagedSecret_From = string;

export type Shared_BlueprintManagedSecret = {
  key: Shared_BlueprintManagedSecret_Key;
  from: Shared_BlueprintManagedSecret_From;
};

export type Shared_BlueprintManagedSecrets = Shared_BlueprintManagedSecret[];

/**
 * Shared - Blueprint Delivery Value.
 *
 * A single environment value resolved for delivery: its source key, the derived
 * GitHub name (prefix + key), and whether it stores as a Secret (which only
 * picks the GitHub source and vendor channel, never the delivery route).
 *
 * @since 0.21.0
 */
export type Shared_BlueprintDeliveryValue_Key = string;

export type Shared_BlueprintDeliveryValue_Name = string;

export type Shared_BlueprintDeliveryValue_Secret = boolean;

export type Shared_BlueprintDeliveryValue_DefaultValue = string;

export type Shared_BlueprintDeliveryValue_StagingName = string;

export type Shared_BlueprintDeliveryValue_ProductionName = string;

export type Shared_BlueprintDeliveryValue = {
  key: Shared_BlueprintDeliveryValue_Key;
  name: Shared_BlueprintDeliveryValue_Name;
  secret: Shared_BlueprintDeliveryValue_Secret;
  defaultValue?: Shared_BlueprintDeliveryValue_DefaultValue;
  stagingName?: Shared_BlueprintDeliveryValue_StagingName;
  productionName?: Shared_BlueprintDeliveryValue_ProductionName;
};

export type Shared_BlueprintDeliveryValues = Shared_BlueprintDeliveryValue[];

export type Shared_BlueprintDotenvMode = 'plain' | 'production' | 'selected';

/**
 * Shared - Bootstrap Env Config.
 *
 * The nearest "nova.config.json" directory (undefined outside a Nova project) and whether
 * its environment profiles are enabled, shared by dotenv discovery, validation, and loading.
 *
 * @since 0.59.0
 */
export type Shared_BootstrapEnvConfig_ConfigDirectory = string | undefined;

export type Shared_BootstrapEnvConfig_ProfilesEnabled = boolean;

export type Shared_BootstrapEnvConfig = {
  configDirectory: Shared_BootstrapEnvConfig_ConfigDirectory;
  profilesEnabled: Shared_BootstrapEnvConfig_ProfilesEnabled;
};

/**
 * Shared - Bootstrap Migrate Root Config Result.
 *
 * Structured summary returned when migrating legacy root configuration entries
 * into a named configuration subdirectory, separating moved, skipped, and missing items.
 *
 * @since 0.64.0
 */
export type Shared_BootstrapMigrateRootConfigResult_TargetPath = string;

export type Shared_BootstrapMigrateRootConfigResult_Moved = string[];

export type Shared_BootstrapMigrateRootConfigResult_Skipped = string[];

export type Shared_BootstrapMigrateRootConfigResult_Missing = string[];

export type Shared_BootstrapMigrateRootConfigResult = {
  targetPath: Shared_BootstrapMigrateRootConfigResult_TargetPath;
  moved: Shared_BootstrapMigrateRootConfigResult_Moved;
  skipped: Shared_BootstrapMigrateRootConfigResult_Skipped;
  missing: Shared_BootstrapMigrateRootConfigResult_Missing;
};

/**
 * Shared - Blueprint Profiled Names.
 *
 * The GitHub namespace and the staging and production names of one profile-isolated
 * credential, so a workflow selects the profile's name before reading any value.
 *
 * @since 0.59.0
 */
export type Shared_BlueprintProfiledNames_Namespace = 'secrets' | 'vars';

export type Shared_BlueprintProfiledNames_StagingName = string;

export type Shared_BlueprintProfiledNames_ProductionName = string;

export type Shared_BlueprintProfiledNames = {
  namespace: Shared_BlueprintProfiledNames_Namespace;
  stagingName: Shared_BlueprintProfiledNames_StagingName;
  productionName: Shared_BlueprintProfiledNames_ProductionName;
};

/**
 * Shared - Nova Config Environment.
 *
 * @since 0.21.0
 */
export type Shared_NovaConfigEnvironmentValue_Key = string;

export type Shared_NovaConfigEnvironmentProfile = 'development' | 'staging' | 'production';

export type Shared_NovaConfigEnvironmentDeployProfile = 'staging' | 'production';

export type Shared_NovaConfigEnvironmentProfiles_Enabled = boolean;

export type Shared_NovaConfigEnvironmentProfiles = {
  enabled: Shared_NovaConfigEnvironmentProfiles_Enabled;
};

export type Shared_NovaConfigEnvironment_Profiles = Shared_NovaConfigEnvironmentProfiles;

export type Shared_NovaConfigEnvironmentValue_Secret = boolean;

export type Shared_NovaConfigEnvironmentValue_DefaultValue = string;

/**
 * Shared - Nova Config Environment Value Sample Values.
 *
 * Public or test values keyed by profile, written only into the matching committed
 * sample file; they never reach ".env", GitHub, CI, or environment status.
 *
 * @since 0.53.0
 */
export type Shared_NovaConfigEnvironmentValue_SampleValues_Development = string;

export type Shared_NovaConfigEnvironmentValue_SampleValues_Staging = string;

export type Shared_NovaConfigEnvironmentValue_SampleValues_Production = string;

export type Shared_NovaConfigEnvironmentValue_SampleValues = {
  development?: Shared_NovaConfigEnvironmentValue_SampleValues_Development;
  staging?: Shared_NovaConfigEnvironmentValue_SampleValues_Staging;
  production?: Shared_NovaConfigEnvironmentValue_SampleValues_Production;
};

/**
 * Shared - Nova Config Environment Value Reach.
 *
 * @since 0.22.0
 */
export type Shared_NovaConfigEnvironmentValue_Reach = 'local' | 'managed' | 'build' | 'runtime';

/**
 * Shared - Nova Config Environment Value Local.
 *
 * A key that lives only in ".env" / ".env.sample" and never reaches GitHub, so it
 * has no secret slot (the structure is the guard against a local secret).
 *
 * @since 0.22.0
 */
export type Shared_NovaConfigEnvironmentValueLocal_Key = Shared_NovaConfigEnvironmentValue_Key;

export type Shared_NovaConfigEnvironmentValueLocal_Reach = 'local';

export type Shared_NovaConfigEnvironmentValueLocal_DefaultValue = Shared_NovaConfigEnvironmentValue_DefaultValue;

export type Shared_NovaConfigEnvironmentValueLocal_SampleValues = Shared_NovaConfigEnvironmentValue_SampleValues;

export type Shared_NovaConfigEnvironmentValueLocal = {
  key: Shared_NovaConfigEnvironmentValueLocal_Key;
  reach: Shared_NovaConfigEnvironmentValueLocal_Reach;
  defaultValue?: Shared_NovaConfigEnvironmentValueLocal_DefaultValue;
  sampleValues?: Shared_NovaConfigEnvironmentValueLocal_SampleValues;
};

/**
 * Shared - Nova Config Environment Value Managed.
 *
 * A key provisioned as a GitHub Variable or Secret but never delivered to a
 * build or server by CI. Workspace-scoped values also appear blank in local
 * ".env" files; project-scoped values do not. Neither kind accepts a default.
 *
 * @since 0.26.0
 */
export type Shared_NovaConfigEnvironmentValueManaged_Key = Shared_NovaConfigEnvironmentValue_Key;

export type Shared_NovaConfigEnvironmentValueManaged_Reach = 'managed';

export type Shared_NovaConfigEnvironmentValueManaged_Secret = Shared_NovaConfigEnvironmentValue_Secret;

export type Shared_NovaConfigEnvironmentValueManaged_SampleValues = Shared_NovaConfigEnvironmentValue_SampleValues;

export type Shared_NovaConfigEnvironmentValueManaged = {
  key: Shared_NovaConfigEnvironmentValueManaged_Key;
  reach: Shared_NovaConfigEnvironmentValueManaged_Reach;
  secret: Shared_NovaConfigEnvironmentValueManaged_Secret;
  sampleValues?: Shared_NovaConfigEnvironmentValueManaged_SampleValues;
};

/**
 * Shared - Nova Config Environment Value Build.
 *
 * The former "buildOnly: true" kind: provisioned on GitHub and baked into the build.
 *
 * @since 0.22.0
 */
export type Shared_NovaConfigEnvironmentValueBuild_Key = Shared_NovaConfigEnvironmentValue_Key;

export type Shared_NovaConfigEnvironmentValueBuild_Reach = 'build';

export type Shared_NovaConfigEnvironmentValueBuild_Secret = Shared_NovaConfigEnvironmentValue_Secret;

export type Shared_NovaConfigEnvironmentValueBuild_DefaultValue = Shared_NovaConfigEnvironmentValue_DefaultValue;

export type Shared_NovaConfigEnvironmentValueBuild_SampleValues = Shared_NovaConfigEnvironmentValue_SampleValues;

export type Shared_NovaConfigEnvironmentValueBuild = {
  key: Shared_NovaConfigEnvironmentValueBuild_Key;
  reach: Shared_NovaConfigEnvironmentValueBuild_Reach;
  secret: Shared_NovaConfigEnvironmentValueBuild_Secret;
  defaultValue?: Shared_NovaConfigEnvironmentValueBuild_DefaultValue;
  sampleValues?: Shared_NovaConfigEnvironmentValueBuild_SampleValues;
};

/**
 * Shared - Nova Config Environment Value Runtime.
 *
 * The former "buildOnly: false" kind: provisioned on GitHub and synced to server(s).
 *
 * @since 0.22.0
 */
export type Shared_NovaConfigEnvironmentValueRuntime_Key = Shared_NovaConfigEnvironmentValue_Key;

export type Shared_NovaConfigEnvironmentValueRuntime_Reach = 'runtime';

export type Shared_NovaConfigEnvironmentValueRuntime_Secret = Shared_NovaConfigEnvironmentValue_Secret;

export type Shared_NovaConfigEnvironmentValueRuntime_DefaultValue = Shared_NovaConfigEnvironmentValue_DefaultValue;

export type Shared_NovaConfigEnvironmentValueRuntime_SampleValues = Shared_NovaConfigEnvironmentValue_SampleValues;

export type Shared_NovaConfigEnvironmentValueRuntime = {
  key: Shared_NovaConfigEnvironmentValueRuntime_Key;
  reach: Shared_NovaConfigEnvironmentValueRuntime_Reach;
  secret: Shared_NovaConfigEnvironmentValueRuntime_Secret;
  defaultValue?: Shared_NovaConfigEnvironmentValueRuntime_DefaultValue;
  sampleValues?: Shared_NovaConfigEnvironmentValueRuntime_SampleValues;
};

/**
 * Shared - Nova Config Environment Value Build Runtime.
 *
 * A value delivered both ways from one GitHub name: written into the build ".env" like a
 * build value and synced to the deploy target like a runtime value.
 *
 * @since 0.41.0
 */
export type Shared_NovaConfigEnvironmentValueBuildRuntime_Key = Shared_NovaConfigEnvironmentValue_Key;

export type Shared_NovaConfigEnvironmentValueBuildRuntime_Reach = ['build', 'runtime'];

export type Shared_NovaConfigEnvironmentValueBuildRuntime_Secret = Shared_NovaConfigEnvironmentValue_Secret;

export type Shared_NovaConfigEnvironmentValueBuildRuntime_DefaultValue = Shared_NovaConfigEnvironmentValue_DefaultValue;

export type Shared_NovaConfigEnvironmentValueBuildRuntime_SampleValues = Shared_NovaConfigEnvironmentValue_SampleValues;

export type Shared_NovaConfigEnvironmentValueBuildRuntime = {
  key: Shared_NovaConfigEnvironmentValueBuildRuntime_Key;
  reach: Shared_NovaConfigEnvironmentValueBuildRuntime_Reach;
  secret: Shared_NovaConfigEnvironmentValueBuildRuntime_Secret;
  defaultValue?: Shared_NovaConfigEnvironmentValueBuildRuntime_DefaultValue;
  sampleValues?: Shared_NovaConfigEnvironmentValueBuildRuntime_SampleValues;
};

export type Shared_NovaConfigEnvironmentValue =
  | Shared_NovaConfigEnvironmentValueLocal
  | Shared_NovaConfigEnvironmentValueManaged
  | Shared_NovaConfigEnvironmentValueBuild
  | Shared_NovaConfigEnvironmentValueRuntime
  | Shared_NovaConfigEnvironmentValueBuildRuntime;

export type Shared_NovaConfigEnvironmentWorkspace_Prefix = string;

export type Shared_NovaConfigEnvironmentWorkspace_Variables = Shared_NovaConfigEnvironmentValue[];

export type Shared_NovaConfigEnvironmentWorkspace = {
  prefix: Shared_NovaConfigEnvironmentWorkspace_Prefix;
  variables?: Shared_NovaConfigEnvironmentWorkspace_Variables;
};

export type Shared_NovaConfigEnvironmentProject_Prefix = string;

export type Shared_NovaConfigEnvironmentProject_Variables = Shared_NovaConfigEnvironmentValue[];

export type Shared_NovaConfigEnvironmentProject = {
  prefix: Shared_NovaConfigEnvironmentProject_Prefix;
  variables?: Shared_NovaConfigEnvironmentProject_Variables;
};

export type Shared_NovaConfigEnvironmentWorkflow_Prefix = string;

export type Shared_NovaConfigEnvironmentWorkflow = {
  prefix: Shared_NovaConfigEnvironmentWorkflow_Prefix;
};

export type Shared_NovaConfigEnvironment_Project = Shared_NovaConfigEnvironmentProject;

export type Shared_NovaConfigEnvironment_Workspaces = {
  [key: string]: Shared_NovaConfigEnvironmentWorkspace;
};

export type Shared_NovaConfigEnvironment_Workflows = {
  [key: string]: Shared_NovaConfigEnvironmentWorkflow;
};

export type Shared_NovaConfigEnvironment = {
  profiles?: Shared_NovaConfigEnvironment_Profiles;
  project?: Shared_NovaConfigEnvironment_Project;
  workspaces?: Shared_NovaConfigEnvironment_Workspaces;
  workflows?: Shared_NovaConfigEnvironment_Workflows;
};

export type Shared_NovaConfigAgent = 'claude-code' | 'codex' | 'gemini';

export type Shared_NovaConfig_Agents = Shared_NovaConfigAgent[];

export type Shared_NovaConfig_RecipeEntry_Enabled = boolean;

export type Shared_NovaConfig_RecipeEntry_Settings = {
  [key: string]: boolean;
};

export type Shared_NovaConfig_RecipeEntry = {
  enabled: Shared_NovaConfig_RecipeEntry_Enabled;
  settings?: Shared_NovaConfig_RecipeEntry_Settings;
};

export type Shared_NovaConfigOperatingSystemFilePlatform = 'linux' | 'macos' | 'windows';

export type Shared_NovaConfigOperatingSystemFileName =
  'appleDouble'
  | 'desktopServicesStore'
  | 'enhancedThumbnailDatabase'
  | 'enhancedVistaThumbnailDatabase'
  | 'thumbnailDatabase';

export type Shared_NovaConfigOperatingSystemFileSettings_Linux = Record<never, never>;

export type Shared_NovaConfigOperatingSystemFileSettings_Macos_AppleDouble = boolean;

export type Shared_NovaConfigOperatingSystemFileSettings_Macos_DesktopServicesStore = boolean;

export type Shared_NovaConfigOperatingSystemFileSettings_Macos = {
  appleDouble?: Shared_NovaConfigOperatingSystemFileSettings_Macos_AppleDouble;
  desktopServicesStore?: Shared_NovaConfigOperatingSystemFileSettings_Macos_DesktopServicesStore;
};

export type Shared_NovaConfigOperatingSystemFileSettings_Windows_EnhancedThumbnailDatabase = boolean;

export type Shared_NovaConfigOperatingSystemFileSettings_Windows_EnhancedVistaThumbnailDatabase = boolean;

export type Shared_NovaConfigOperatingSystemFileSettings_Windows_ThumbnailDatabase = boolean;

export type Shared_NovaConfigOperatingSystemFileSettings_Windows = {
  enhancedThumbnailDatabase?: Shared_NovaConfigOperatingSystemFileSettings_Windows_EnhancedThumbnailDatabase;
  enhancedVistaThumbnailDatabase?: Shared_NovaConfigOperatingSystemFileSettings_Windows_EnhancedVistaThumbnailDatabase;
  thumbnailDatabase?: Shared_NovaConfigOperatingSystemFileSettings_Windows_ThumbnailDatabase;
};

export type Shared_NovaConfigOperatingSystemFileSettings = {
  linux?: Shared_NovaConfigOperatingSystemFileSettings_Linux;
  macos?: Shared_NovaConfigOperatingSystemFileSettings_Macos;
  windows?: Shared_NovaConfigOperatingSystemFileSettings_Windows;
};

export type Shared_NovaConfigOperatingSystemFileRecipeEntry_Enabled = boolean;

export type Shared_NovaConfigOperatingSystemFileRecipeEntry_Settings = Shared_NovaConfigOperatingSystemFileSettings;

export type Shared_NovaConfigOperatingSystemFileRecipeEntry = {
  enabled: Shared_NovaConfigOperatingSystemFileRecipeEntry_Enabled;
  settings?: Shared_NovaConfigOperatingSystemFileRecipeEntry_Settings;
};

export type Shared_NovaConfig_Recipes_Github = {
  [K in Shared_NovaConfigGithubRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigGithubActionRecipeName = 'sync-identity';

export type Shared_NovaConfig_Recipes_GithubAction = {
  [K in Shared_NovaConfigGithubActionRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigDockerRecipeName = 'sync-image';

export type Shared_NovaConfig_Recipes_Docker = {
  [K in Shared_NovaConfigDockerRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigDockerHubRecipeName = 'sync-identity' | 'sync-policies';

export type Shared_NovaConfig_Recipes_DockerHub = {
  [K in Shared_NovaConfigDockerHubRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigLicenseRecipeName = 'update-copyright';

export type Shared_NovaConfig_Recipes_License = {
  [K in Shared_NovaConfigLicenseRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigMiscellaneousRecipeName = 'fix-markdown-tables' | 'remove-operating-system-files' | 'sync-versions';

export type Shared_NovaConfig_Recipes_Miscellaneous = {
  'fix-markdown-tables'?: Shared_NovaConfig_RecipeEntry;
  'remove-operating-system-files'?: Shared_NovaConfigOperatingSystemFileRecipeEntry;
  'sync-versions'?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigNovaConfigRecipeName = 'normalize-order';

export type Shared_NovaConfig_Recipes_NovaConfig = {
  [K in Shared_NovaConfigNovaConfigRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigPfsenseRecipeName = 'sync-identity';

export type Shared_NovaConfig_Recipes_Pfsense = {
  [K in Shared_NovaConfigPfsenseRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigReadMeRecipeName =
  'update-badges'
  | 'update-credits'
  | 'update-documentation'
  | 'update-header'
  | 'update-introduction';

export type Shared_NovaConfig_Recipes_ReadMe = {
  [K in Shared_NovaConfigReadMeRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigTsconfigRecipeName = 'sync-references';

export type Shared_NovaConfig_Recipes_Tsconfig = {
  [K in Shared_NovaConfigTsconfigRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfigXcodegenRecipeName = 'exclude-agent-folders';

export type Shared_NovaConfig_Recipes_Xcodegen = {
  [K in Shared_NovaConfigXcodegenRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfig_Recipes_PackageJsonWorkspace = {
  [K in Shared_NovaConfigWorkspaceRecipeName]?: Shared_NovaConfig_RecipeEntry;
};

export type Shared_NovaConfig_Recipes_PackageJson = {
  [workspacePath: string]: Shared_NovaConfig_Recipes_PackageJsonWorkspace;
};

export type Shared_NovaConfig_Recipes = {
  'docker'?: Shared_NovaConfig_Recipes_Docker;
  'docker-hub'?: Shared_NovaConfig_Recipes_DockerHub;
  'github'?: Shared_NovaConfig_Recipes_Github;
  'github-action'?: Shared_NovaConfig_Recipes_GithubAction;
  'license'?: Shared_NovaConfig_Recipes_License;
  'miscellaneous'?: Shared_NovaConfig_Recipes_Miscellaneous;
  'nova-config'?: Shared_NovaConfig_Recipes_NovaConfig;
  'pfsense'?: Shared_NovaConfig_Recipes_Pfsense;
  'read-me'?: Shared_NovaConfig_Recipes_ReadMe;
  'tsconfig'?: Shared_NovaConfig_Recipes_Tsconfig;
  'xcodegen'?: Shared_NovaConfig_Recipes_Xcodegen;
  'package-json'?: Shared_NovaConfig_Recipes_PackageJson;
};

export type Shared_NovaConfig_Environment = Shared_NovaConfigEnvironment;

/**
 * Shared - Nova Config Settings - Changelog.
 *
 * @since 0.50.0
 */
export type Shared_NovaConfigSettings_Changelog_WorkspaceOrder_Item = string;

export type Shared_NovaConfigSettings_Changelog_WorkspaceOrder = Shared_NovaConfigSettings_Changelog_WorkspaceOrder_Item[];

export type Shared_NovaConfigSettings_Changelog = {
  workspaceOrder?: Shared_NovaConfigSettings_Changelog_WorkspaceOrder;
};

/**
 * Shared - Nova Config Settings - Coverage.
 *
 * @since 0.49.0
 */
export type Shared_NovaConfigSettings_Coverage_Minimum = number;

export type Shared_NovaConfigSettings_Coverage = {
  minimum?: Shared_NovaConfigSettings_Coverage_Minimum;
};

/**
 * Shared - Nova Config Settings - Version Strategy.
 *
 * @since 0.23.0
 */
export type Shared_NovaConfigSettings_VersionStrategy = 'semver' | 'calver';

export type Shared_NovaConfigSettings_RunWorkspacesCache_Directory = string;

export type Shared_NovaConfigSettings_RunWorkspacesCache_Enabled = boolean;

export type Shared_NovaConfigSettings_RunWorkspacesCache_Scripts = string[];

export type Shared_NovaConfigSettings_RunWorkspacesCache = {
  directory?: Shared_NovaConfigSettings_RunWorkspacesCache_Directory;
  enabled?: Shared_NovaConfigSettings_RunWorkspacesCache_Enabled;
  scripts?: Shared_NovaConfigSettings_RunWorkspacesCache_Scripts;
};

export type Shared_NovaConfigSettings_RunWorkspaces_Cache = Shared_NovaConfigSettings_RunWorkspacesCache;

export type Shared_NovaConfigSettings_RunWorkspacesConcurrency_Value = number;

export type Shared_NovaConfigSettings_RunWorkspacesConcurrency = Record<string, Shared_NovaConfigSettings_RunWorkspacesConcurrency_Value>;

export type Shared_NovaConfigSettings_RunWorkspaces_Concurrency = Shared_NovaConfigSettings_RunWorkspacesConcurrency;

export type Shared_NovaConfigSettings_RunWorkspaces_Root = 'first' | 'skip';

export type Shared_NovaConfigSettings_RunWorkspaces = {
  cache?: Shared_NovaConfigSettings_RunWorkspaces_Cache;
  concurrency?: Shared_NovaConfigSettings_RunWorkspaces_Concurrency;
  root?: Shared_NovaConfigSettings_RunWorkspaces_Root;
};

export type Shared_NovaConfig_Settings_Changelog = Shared_NovaConfigSettings_Changelog;

export type Shared_NovaConfig_Settings_Coverage = Shared_NovaConfigSettings_Coverage;

export type Shared_NovaConfig_Settings_LockStepVersioning = boolean;

export type Shared_NovaConfig_Settings_RunWorkspaces = Shared_NovaConfigSettings_RunWorkspaces;

export type Shared_NovaConfig_Settings_VersionStrategy = Shared_NovaConfigSettings_VersionStrategy;

export type Shared_NovaConfig_Settings = {
  changelog?: Shared_NovaConfig_Settings_Changelog;
  coverage?: Shared_NovaConfig_Settings_Coverage;
  lockStepVersioning?: Shared_NovaConfig_Settings_LockStepVersioning;
  runWorkspaces?: Shared_NovaConfig_Settings_RunWorkspaces;
  versionStrategy?: Shared_NovaConfig_Settings_VersionStrategy;
};

export type Shared_NovaConfig = {
  project?: Shared_NovaConfig_Project;
  entities?: Shared_NovaConfig_Entities;
  emails?: Shared_NovaConfig_Emails;
  github?: Shared_NovaConfig_Github;
  dockerHub?: Shared_NovaConfig_DockerHub;
  workflows?: Shared_NovaConfig_Workflows;
  urls?: Shared_NovaConfig_Urls;
  readme?: Shared_NovaConfig_ReadMe;
  workspaces?: Shared_NovaConfig_Workspaces;
  artifacts?: Shared_NovaConfig_Artifacts;
  ignoreFiles?: Shared_NovaConfig_IgnoreFiles;
  attributeFiles?: Shared_NovaConfig_AttributeFiles;
  agents?: Shared_NovaConfig_Agents;
  recipes?: Shared_NovaConfig_Recipes;
  environment?: Shared_NovaConfig_Environment;
  settings?: Shared_NovaConfig_Settings;
};

export type Shared_NovaConfigConfig = Shared_NovaConfig;

/**
 * Shared - Nova Config Category.
 *
 * @since 0.11.0
 */
export type Shared_NovaConfigCategory = 'project' | 'entities' | 'emails' | 'github' | 'dockerHub' | 'urls' | 'readme' | 'workspaces' | 'artifacts' | 'workflows' | 'ignoreFiles' | 'attributeFiles' | 'agents' | 'recipes' | 'environment' | 'settings';

/**
 * Shared - Prompt With Cancel.
 *
 * @since 0.15.0
 */
export type Shared_PromptWithCancelResolved_Cancelled = false;

export type Shared_PromptWithCancelResolved_Result<Keys extends string, Result> = Record<Keys, Result>;

export type Shared_PromptWithCancelResolved<Keys extends string, Result> = {
  cancelled: Shared_PromptWithCancelResolved_Cancelled;
  result: Shared_PromptWithCancelResolved_Result<Keys, Result>;
};

export type Shared_PromptWithCancelReject_Cancelled = true;

export type Shared_PromptWithCancelReject = {
  cancelled: Shared_PromptWithCancelReject_Cancelled;
};

/**
 * Shared - Run Scripts Options.
 *
 * @since 0.15.0
 */
export type Shared_RunScriptsOptions_Pattern = string;

export type Shared_RunScriptsOptions_Sequential = true | undefined;

export type Shared_RunScriptsOptions_Parallel = true | undefined;

export type Shared_RunScriptsOptions_Buffer = string | undefined;

export type Shared_RunScriptsOptions_NodeEnv = string | undefined;

export type Shared_RunScriptsOptions_DryRun = true | undefined;

export type Shared_RunScriptsOptions = {
  pattern?: Shared_RunScriptsOptions_Pattern;
  sequential?: Shared_RunScriptsOptions_Sequential;
  parallel?: Shared_RunScriptsOptions_Parallel;
  buffer?: Shared_RunScriptsOptions_Buffer;
  nodeEnv?: Shared_RunScriptsOptions_NodeEnv;
  dryRun?: Shared_RunScriptsOptions_DryRun;
};

/**
 * Shared - Run Workspaces Cache Record.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesCacheRecord_ContextDigest = string;

export type Shared_RunWorkspacesCacheRecord_StateDigest = string;

export type Shared_RunWorkspacesCacheRecord_Version = 1;

export type Shared_RunWorkspacesCacheRecord = {
  contextDigest: Shared_RunWorkspacesCacheRecord_ContextDigest;
  stateDigest: Shared_RunWorkspacesCacheRecord_StateDigest;
  version: Shared_RunWorkspacesCacheRecord_Version;
};

/**
 * Shared - Run Workspaces Options.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesOptions_Task = string;

export type Shared_RunWorkspacesOptions_Artifact = string[] | undefined;

export type Shared_RunWorkspacesOptions_Buffer = string | undefined;

export type Shared_RunWorkspacesOptions_Concurrency = string | undefined;

export type Shared_RunWorkspacesOptions_ContinueOnError = true | undefined;

export type Shared_RunWorkspacesOptions_DryRun = true | undefined;

export type Shared_RunWorkspacesOptions_ExcludeWorkspace = string[] | undefined;

export type Shared_RunWorkspacesOptions_Force = true | undefined;

export type Shared_RunWorkspacesOptions_NodeEnv = string | undefined;

export type Shared_RunWorkspacesOptions_ScriptArgs = string[] | undefined;

export type Shared_RunWorkspacesOptions_Workspace = string[] | undefined;

export type Shared_RunWorkspacesOptions = {
  task?: Shared_RunWorkspacesOptions_Task;
  artifact?: Shared_RunWorkspacesOptions_Artifact;
  buffer?: Shared_RunWorkspacesOptions_Buffer;
  concurrency?: Shared_RunWorkspacesOptions_Concurrency;
  continueOnError?: Shared_RunWorkspacesOptions_ContinueOnError;
  dryRun?: Shared_RunWorkspacesOptions_DryRun;
  excludeWorkspace?: Shared_RunWorkspacesOptions_ExcludeWorkspace;
  force?: Shared_RunWorkspacesOptions_Force;
  nodeEnv?: Shared_RunWorkspacesOptions_NodeEnv;
  scriptArgs?: Shared_RunWorkspacesOptions_ScriptArgs;
  workspace?: Shared_RunWorkspacesOptions_Workspace;
};

/**
 * Shared - Run Workspaces Output Entry.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesOutputEntry_Kind = 'output' | 'result';

export type Shared_RunWorkspacesOutputEntry_Key = string;

export type Shared_RunWorkspacesOutputEntry_Stream = 'stdout' | 'stderr';

export type Shared_RunWorkspacesOutputEntry_Line = string;

export type Shared_RunWorkspacesOutputEntry = {
  kind: Shared_RunWorkspacesOutputEntry_Kind;
  key: Shared_RunWorkspacesOutputEntry_Key;
  stream: Shared_RunWorkspacesOutputEntry_Stream;
  line: Shared_RunWorkspacesOutputEntry_Line;
};

export type Shared_RunWorkspacesOutputQueue = Shared_RunWorkspacesOutputEntry[];

/**
 * Shared - Run Workspaces Plan.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesPlan_Tasks = Map<string, Shared_RunWorkspacesTask>;

export type Shared_RunWorkspacesPlan_Skipped = string[];

export type Shared_RunWorkspacesPlan = {
  tasks: Shared_RunWorkspacesPlan_Tasks;
  skipped: Shared_RunWorkspacesPlan_Skipped;
};

/**
 * Shared - Run Workspaces Project.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesProject_Artifacts = Shared_NovaConfig_Artifacts;

export type Shared_RunWorkspacesProject_Cache_Directory = string;

export type Shared_RunWorkspacesProject_Cache_Enabled = boolean;

export type Shared_RunWorkspacesProject_Cache_Scripts = Set<string>;

export type Shared_RunWorkspacesProject_Cache = {
  directory: Shared_RunWorkspacesProject_Cache_Directory;
  enabled: Shared_RunWorkspacesProject_Cache_Enabled;
  scripts: Shared_RunWorkspacesProject_Cache_Scripts;
};

export type Shared_RunWorkspacesProject_Concurrency = Shared_NovaConfigSettings_RunWorkspacesConcurrency;

export type Shared_RunWorkspacesProject_PackageManager = Shared_CorepackPackageManager;

export type Shared_RunWorkspacesProject_PackageManagerDescriptor = string;

export type Shared_RunWorkspacesProject_RootDirectory = string;

export type Shared_RunWorkspacesProject_Workspaces = Map<string, Shared_RunWorkspacesWorkspace>;

export type Shared_RunWorkspacesProject_Root = Shared_RunWorkspacesWorkspace | undefined;

export type Shared_RunWorkspacesProject = {
  artifacts: Shared_RunWorkspacesProject_Artifacts;
  cache: Shared_RunWorkspacesProject_Cache;
  concurrency: Shared_RunWorkspacesProject_Concurrency;
  packageManager: Shared_RunWorkspacesProject_PackageManager;
  packageManagerDescriptor: Shared_RunWorkspacesProject_PackageManagerDescriptor;
  rootDirectory: Shared_RunWorkspacesProject_RootDirectory;
  workspaces: Shared_RunWorkspacesProject_Workspaces;
  root: Shared_RunWorkspacesProject_Root;
};

/**
 * Shared - Run Workspaces State.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesState_Interrupted = boolean;

export type Shared_RunWorkspacesState_Stopping = boolean;

export type Shared_RunWorkspacesState = {
  interrupted: Shared_RunWorkspacesState_Interrupted;
  stopping: Shared_RunWorkspacesState_Stopping;
};

/**
 * Shared - Run Workspaces Task.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesTask_Key = string;

export type Shared_RunWorkspacesTask_Label = string;

export type Shared_RunWorkspacesTask_Script = string;

export type Shared_RunWorkspacesTask_Command = string;

export type Shared_RunWorkspacesTask_WorkspaceName = string;

export type Shared_RunWorkspacesTask_Directory = string;

export type Shared_RunWorkspacesTask_Dependencies = Set<string>;

export type Shared_RunWorkspacesTask_Cacheable = boolean;

export type Shared_RunWorkspacesTask = {
  key: Shared_RunWorkspacesTask_Key;
  label: Shared_RunWorkspacesTask_Label;
  script: Shared_RunWorkspacesTask_Script;
  command: Shared_RunWorkspacesTask_Command;
  workspaceName: Shared_RunWorkspacesTask_WorkspaceName;
  directory: Shared_RunWorkspacesTask_Directory;
  dependencies: Shared_RunWorkspacesTask_Dependencies;
  cacheable: Shared_RunWorkspacesTask_Cacheable;
};

/**
 * Shared - Run Workspaces Task Result.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesTaskResult_Key = string;

export type Shared_RunWorkspacesTaskResult_Status = 'cached' | 'cancelled' | 'failed' | 'interrupted' | 'succeeded';

export type Shared_RunWorkspacesTaskResult_ExitCode = number;

export type Shared_RunWorkspacesTaskResult_StateDigest = string | undefined;

export type Shared_RunWorkspacesTaskResult = {
  key: Shared_RunWorkspacesTaskResult_Key;
  status: Shared_RunWorkspacesTaskResult_Status;
  exitCode: Shared_RunWorkspacesTaskResult_ExitCode;
  stateDigest?: Shared_RunWorkspacesTaskResult_StateDigest;
};

/**
 * Shared - Run Workspaces Workspace.
 *
 * @since 0.32.0
 */
export type Shared_RunWorkspacesWorkspace_Path = string;

export type Shared_RunWorkspacesWorkspace_Directory = string;

export type Shared_RunWorkspacesWorkspace_Name = string;

export type Shared_RunWorkspacesWorkspace_Scripts = Record<string, string>;

export type Shared_RunWorkspacesWorkspace_Dependency = string;

export type Shared_RunWorkspacesWorkspace_Dependencies = Shared_RunWorkspacesWorkspace_Dependency[];

export type Shared_RunWorkspacesWorkspace = {
  path: Shared_RunWorkspacesWorkspace_Path;
  directory: Shared_RunWorkspacesWorkspace_Directory;
  name: Shared_RunWorkspacesWorkspace_Name;
  scripts: Shared_RunWorkspacesWorkspace_Scripts;
  dependencies: Shared_RunWorkspacesWorkspace_Dependencies;
};

/**
 * Shared - Scaffold Config.
 *
 * @since 0.15.0
 */
export type Shared_ScaffoldConfig_Mode = 'monorepo' | 'workspace';

export type Shared_ScaffoldConfig_Name = string;

export type Shared_ScaffoldConfig_OutputDirectory = string;

export type Shared_ScaffoldConfig_WorkspaceName = string;

export type Shared_ScaffoldConfig = {
  mode: Shared_ScaffoldConfig_Mode;
  name: Shared_ScaffoldConfig_Name;
  outputDirectory: Shared_ScaffoldConfig_OutputDirectory;
  workspaceName: Shared_ScaffoldConfig_WorkspaceName;
};

/**
 * Shared - Scaffold Existing Root.
 *
 * @since 0.26.0
 */
export type Shared_ScaffoldExistingRoot_Config = Record<string, unknown>;

export type Shared_ScaffoldExistingRoot_PackageJson = Record<string, unknown>;

export type Shared_ScaffoldExistingRoot_ProjectSlug = string;

export type Shared_ScaffoldExistingRoot_WorkspacePatterns = string[];

export type Shared_ScaffoldExistingRoot_Workspaces = Record<string, unknown>;

export type Shared_ScaffoldExistingRoot = {
  config: Shared_ScaffoldExistingRoot_Config;
  packageJson: Shared_ScaffoldExistingRoot_PackageJson;
  projectSlug: Shared_ScaffoldExistingRoot_ProjectSlug;
  workspacePatterns: Shared_ScaffoldExistingRoot_WorkspacePatterns;
  workspaces: Shared_ScaffoldExistingRoot_Workspaces;
};

/**
 * Shared - Scaffold Non Interactive Workspace Options.
 *
 * @since 0.26.0
 */
export type Shared_ScaffoldNonInteractiveWorkspaceOptions_Name = string;

export type Shared_ScaffoldNonInteractiveWorkspaceOptions_NonInteractive = true;

export type Shared_ScaffoldNonInteractiveWorkspaceOptions_Output = string;

export type Shared_ScaffoldNonInteractiveWorkspaceOptions_WorkspaceName = string;

export type Shared_ScaffoldNonInteractiveWorkspaceOptions = {
  name: Shared_ScaffoldNonInteractiveWorkspaceOptions_Name;
  nonInteractive: Shared_ScaffoldNonInteractiveWorkspaceOptions_NonInteractive;
  output: Shared_ScaffoldNonInteractiveWorkspaceOptions_Output;
  workspaceName: Shared_ScaffoldNonInteractiveWorkspaceOptions_WorkspaceName;
};

/**
 * Shared - Scaffold Output Contract.
 *
 * @since 0.26.0
 */
export type Shared_ScaffoldOutputContract_Name = string;

export type Shared_ScaffoldOutputContract_TemplateSubpath = string;

export type Shared_ScaffoldOutputContract_TemplateOptionSubpath = string;

export type Shared_ScaffoldOutputContract_TemplateOptionSubpaths = Shared_ScaffoldOutputContract_TemplateOptionSubpath[];

export type Shared_ScaffoldOutputContract_ExpectedFile = string;

export type Shared_ScaffoldOutputContract_ExpectedFiles = Shared_ScaffoldOutputContract_ExpectedFile[];

export type Shared_ScaffoldOutputContract_ExpectedScripts = Record<string, string>;

export type Shared_ScaffoldOutputContract_Replacements = Map<RegExp, string>;

export type Shared_ScaffoldOutputContract = {
  name: Shared_ScaffoldOutputContract_Name;
  templateSubpath: Shared_ScaffoldOutputContract_TemplateSubpath;
  templateOptionSubpaths?: Shared_ScaffoldOutputContract_TemplateOptionSubpaths;
  expectedFiles: Shared_ScaffoldOutputContract_ExpectedFiles;
  expectedScripts?: Shared_ScaffoldOutputContract_ExpectedScripts;
  replacements: Shared_ScaffoldOutputContract_Replacements;
};

/**
 * Shared - Scaffold Resolved Artifact.
 *
 * @since 0.38.0
 */
export type Shared_ScaffoldResolvedArtifact_Name = string;

export type Shared_ScaffoldResolvedArtifact = Shared_NovaConfigArtifact & {
  name: Shared_ScaffoldResolvedArtifact_Name;
};

/**
 * Shared - Scaffold Version Catalog.
 *
 * @since 0.32.0
 */
export type Shared_ScaffoldVersionCatalog_Entry_Value = string;

export type Shared_ScaffoldVersionCatalog_Entry_Placeholder = string;

export type Shared_ScaffoldVersionCatalog_Entry_Group = string;

export type Shared_ScaffoldVersionCatalog_Entry_Source = Record<string, unknown>;

export type Shared_ScaffoldVersionCatalog_Entry = {
  value: Shared_ScaffoldVersionCatalog_Entry_Value;
  placeholder: Shared_ScaffoldVersionCatalog_Entry_Placeholder;
  group: Shared_ScaffoldVersionCatalog_Entry_Group;
  source: Shared_ScaffoldVersionCatalog_Entry_Source;
};

export type Shared_ScaffoldVersionCatalog_SchemaVersion = number;

export type Shared_ScaffoldVersionCatalog_Entries = Record<string, Shared_ScaffoldVersionCatalog_Entry>;

export type Shared_ScaffoldVersionCatalog = {
  schemaVersion: Shared_ScaffoldVersionCatalog_SchemaVersion;
  entries: Shared_ScaffoldVersionCatalog_Entries;
};

/**
 * Shared - Scaffold Template Question.
 *
 * @since 0.26.0
 */
export type Shared_ScaffoldTemplateQuestionChoice_Description = string;

export type Shared_ScaffoldTemplateQuestionChoice_Replacement = string;

export type Shared_ScaffoldTemplateQuestionChoice_Title = string;

export type Shared_ScaffoldTemplateQuestionChoice_Value = string;

export type Shared_ScaffoldTemplateQuestionChoice = {
  description: Shared_ScaffoldTemplateQuestionChoice_Description;
  replacement?: Shared_ScaffoldTemplateQuestionChoice_Replacement;
  title: Shared_ScaffoldTemplateQuestionChoice_Title;
  value: Shared_ScaffoldTemplateQuestionChoice_Value;
};

export type Shared_ScaffoldTemplateQuestion_Choices = Shared_ScaffoldTemplateQuestionChoice[];

export type Shared_ScaffoldTemplateQuestion_DefaultValue = string;

export type Shared_ScaffoldTemplateQuestion_DependsOn_Name = string;

export type Shared_ScaffoldTemplateQuestion_DependsOn_Value = string;

export type Shared_ScaffoldTemplateQuestion_DependsOn_Values = Shared_ScaffoldTemplateQuestion_DependsOn_Value[];

export type Shared_ScaffoldTemplateQuestion_DependsOn = {
  name: Shared_ScaffoldTemplateQuestion_DependsOn_Name;
  values: Shared_ScaffoldTemplateQuestion_DependsOn_Values;
};

export type Shared_ScaffoldTemplateQuestion_Flag = string;

export type Shared_ScaffoldTemplateQuestion_FlagValue = string;

export type Shared_ScaffoldTemplateQuestion_Initial = number;

export type Shared_ScaffoldTemplateQuestion_Message = string;

export type Shared_ScaffoldTemplateQuestion_Name = string;

export type Shared_ScaffoldTemplateQuestion_Placeholder = RegExp;

export type Shared_ScaffoldTemplateQuestion = {
  choices: Shared_ScaffoldTemplateQuestion_Choices;
  defaultValue?: Shared_ScaffoldTemplateQuestion_DefaultValue;
  dependsOn?: Shared_ScaffoldTemplateQuestion_DependsOn;
  flag: Shared_ScaffoldTemplateQuestion_Flag;
  flagValue?: Shared_ScaffoldTemplateQuestion_FlagValue;
  initial: Shared_ScaffoldTemplateQuestion_Initial;
  message: Shared_ScaffoldTemplateQuestion_Message;
  name: Shared_ScaffoldTemplateQuestion_Name;
  placeholder: Shared_ScaffoldTemplateQuestion_Placeholder;
};

export type Shared_ScaffoldTemplateQuestions = Shared_ScaffoldTemplateQuestion[];

/**
 * Shared - Scaffold Template Resolution.
 *
 * @since 0.29.0
 */
export type Shared_ScaffoldTemplateResolution_AnswerName = string;

export type Shared_ScaffoldTemplateResolution_AnswerValue = string;

export type Shared_ScaffoldTemplateResolution_Answers = Map<Shared_ScaffoldTemplateResolution_AnswerName, Shared_ScaffoldTemplateResolution_AnswerValue>;

export type Shared_ScaffoldTemplateResolution_Replacements = Map<RegExp, string>;

export type Shared_ScaffoldTemplateResolution = {
  answers: Shared_ScaffoldTemplateResolution_Answers;
  replacements: Shared_ScaffoldTemplateResolution_Replacements;
};

/**
 * Shared - Shell Output.
 *
 * @since 0.15.0
 */
export type Shared_ShellOutput_TextOut = string;

export type Shared_ShellOutput_TextError = string;

export type Shared_ShellOutput_Code = number;

export type Shared_ShellOutput = {
  textOut: Shared_ShellOutput_TextOut;
  textError: Shared_ShellOutput_TextError;
  code: Shared_ShellOutput_Code;
};

/**
 * Shared - Text Align.
 *
 * @since 0.11.0
 */
export type Shared_TextAlign = 'left' | 'center' | 'right';

/**
 * Shared - Transpile.
 *
 * @since 0.30.0
 */
export type Shared_TranspileOptions_Project = string | undefined;

export type Shared_TranspileOptions_Watch = true | undefined;

export type Shared_TranspileOptions_PrintError = (message: string) => void;

export type Shared_TranspileOptions_PrintInfo = (message: string) => void;

export type Shared_TranspileOptions = {
  project: Shared_TranspileOptions_Project;
  watch: Shared_TranspileOptions_Watch;
  printError: Shared_TranspileOptions_PrintError;
  printInfo: Shared_TranspileOptions_PrintInfo;
};

export type Shared_TranspileWatcher = WatchOfConfigFile<EmitAndSemanticDiagnosticsBuilderProgram>;

export type Shared_TranspileResult = number | Shared_TranspileWatcher;

/**
 * Shared - Type Declaration Dts Mapping.
 *
 * @since 0.18.0
 */
export type Shared_TypeDeclarationDtsMapping_SourceToDts = (file: string) => string;

export type Shared_TypeDeclarationDtsMapping_DtsToSource = (file: string) => string;

export type Shared_TypeDeclarationDtsMapping = {
  sourceToDts: Shared_TypeDeclarationDtsMapping_SourceToDts;
  dtsToSource: Shared_TypeDeclarationDtsMapping_DtsToSource;
};

/**
 * Shared - Type Declaration Engine Config.
 *
 * @since 0.18.0
 */
export type Shared_TypeDeclarationEngineConfig_PackageRoot = string;

export type Shared_TypeDeclarationEngineConfig_TypeRoots = string[];

export type Shared_TypeDeclarationEngineConfig = {
  packageRoot?: Shared_TypeDeclarationEngineConfig_PackageRoot;
  typeRoots?: Shared_TypeDeclarationEngineConfig_TypeRoots;
};

/**
 * Shared - URL Protocol.
 *
 * @since 0.11.0
 */
export type Shared_UrlProtocol = 'generic' | 'repository';

/**
 * Shared - Workflow Template Permission.
 *
 * @since 0.18.0
 */
export type Shared_WorkflowTemplatePermissionRead = 'read';

export type Shared_WorkflowTemplatePermissionWrite = 'write';

export type Shared_WorkflowTemplatePermission = Shared_WorkflowTemplatePermissionRead | Shared_WorkflowTemplatePermissionWrite;

export type Shared_WorkflowTemplatePermissionKey = string;

export type Shared_WorkflowTemplatePermissions = {
  [key: Shared_WorkflowTemplatePermissionKey]: Shared_WorkflowTemplatePermission;
};

/**
 * Shared - Workflow Template Target.
 *
 * @since 0.18.0
 */
export type Shared_WorkflowTemplateTarget_Description = string;

export type Shared_WorkflowTemplateTargetArtifactPath = string;

export type Shared_WorkflowTemplateTarget_ArtifactPaths = Shared_WorkflowTemplateTargetArtifactPath[];

export type Shared_WorkflowTemplateTarget_Variables = Shared_WorkflowTemplateVariables;

export type Shared_WorkflowTemplateTargetRequiredLiteral_Description = string;

export type Shared_WorkflowTemplateTargetRequiredLiteral_Example = string;

export type Shared_WorkflowTemplateTargetRequiredLiteral = {
  description: Shared_WorkflowTemplateTargetRequiredLiteral_Description;
  example?: Shared_WorkflowTemplateTargetRequiredLiteral_Example;
};

export type Shared_WorkflowTemplateTargetRequiredLiteralName = string;

export type Shared_WorkflowTemplateTarget_RequiredLiterals = {
  [key: Shared_WorkflowTemplateTargetRequiredLiteralName]: Shared_WorkflowTemplateTargetRequiredLiteral;
};

export type Shared_WorkflowTemplateTarget_Permissions = Shared_WorkflowTemplatePermissions;

export type Shared_WorkflowTemplateTargetUniquenessKeyEntry = Shared_WorkflowTemplateVariableName;

export type Shared_WorkflowTemplateTarget_UniquenessKey = Shared_WorkflowTemplateTargetUniquenessKeyEntry[];

export type Shared_WorkflowTemplateTarget_SupportsRuntimeSecretSync = boolean;

export type Shared_WorkflowTemplateTarget_WorkspaceRole = Shared_NovaConfigWorkspace_Role;

export type Shared_WorkflowTemplateTarget_WorkspaceNamePrefix = string;

export type Shared_WorkflowTemplateTarget = {
  description: Shared_WorkflowTemplateTarget_Description;
  artifactPaths: Shared_WorkflowTemplateTarget_ArtifactPaths;
  variables: Shared_WorkflowTemplateTarget_Variables;
  requiredLiterals?: Shared_WorkflowTemplateTarget_RequiredLiterals;
  permissions: Shared_WorkflowTemplateTarget_Permissions;
  uniquenessKey?: Shared_WorkflowTemplateTarget_UniquenessKey;
  supportsRuntimeSecretSync?: Shared_WorkflowTemplateTarget_SupportsRuntimeSecretSync;
  workspaceRole?: Shared_WorkflowTemplateTarget_WorkspaceRole;
  workspaceNamePrefix?: Shared_WorkflowTemplateTarget_WorkspaceNamePrefix;
};

export type Shared_WorkflowTemplateTargetType = string;

export type Shared_WorkflowTemplateTargets = {
  [key: Shared_WorkflowTemplateTargetType]: Shared_WorkflowTemplateTarget;
};

/**
 * Shared - Workflow Template Variable.
 *
 * @since 0.18.0
 */
export type Shared_WorkflowTemplateVariableFormatSecret = 'secret';

export type Shared_WorkflowTemplateVariableFormatVar = 'var';

export type Shared_WorkflowTemplateVariableFormatLiteral = 'literal';

export type Shared_WorkflowTemplateVariable_Format = Shared_WorkflowTemplateVariableFormatSecret | Shared_WorkflowTemplateVariableFormatVar | Shared_WorkflowTemplateVariableFormatLiteral;

export type Shared_WorkflowTemplateVariable_Default = string;

export type Shared_WorkflowTemplateVariable_Auto = true;

export type Shared_WorkflowTemplateVariable_Description = string;

export type Shared_WorkflowTemplateVariable_Example = string;

/**
 * Shared - Workflow Template Variable Scope.
 *
 * @since 0.21.0
 */
export type Shared_WorkflowTemplateVariable_Scope = 'account' | 'app';

/**
 * Shared - Workflow Template Variable Optional.
 *
 * @since 0.21.0
 */
export type Shared_WorkflowTemplateVariable_Optional = boolean;

/**
 * Shared - Workflow Template Variable.
 *
 * @since 0.18.0
 */
export type Shared_WorkflowTemplateVariable = {
  format: Shared_WorkflowTemplateVariable_Format;
  default?: Shared_WorkflowTemplateVariable_Default;
  auto?: Shared_WorkflowTemplateVariable_Auto;
  description?: Shared_WorkflowTemplateVariable_Description;
  example?: Shared_WorkflowTemplateVariable_Example;
  scope?: Shared_WorkflowTemplateVariable_Scope;
  optional?: Shared_WorkflowTemplateVariable_Optional;
};

export type Shared_WorkflowTemplateVariableName = string;

export type Shared_WorkflowTemplateVariables = {
  [key: Shared_WorkflowTemplateVariableName]: Shared_WorkflowTemplateVariable;
};

/**
 * Shared - Workspace Manifest.
 *
 * @since 0.13.0
 */
export type Shared_WorkspaceManifest_WorkspacePath = string;

export type Shared_WorkspaceManifest_Manifest = Shared_NovaConfigWorkspace;

export type Shared_WorkspaceManifest_FilePath = string;

export type Shared_WorkspaceManifest_FileContents = Record<string, unknown>;

export type Shared_WorkspaceManifest = {
  workspacePath: Shared_WorkspaceManifest_WorkspacePath;
  manifest: Shared_WorkspaceManifest_Manifest;
  filePath: Shared_WorkspaceManifest_FilePath;
  fileContents: Shared_WorkspaceManifest_FileContents;
};

/**
 * Shared - Workspace Graph.
 *
 * @since 0.41.1
 */
export type Shared_WorkspaceGraphNode_Dependency = string;

export type Shared_WorkspaceGraphNode_Dependencies = Shared_WorkspaceGraphNode_Dependency[];

export type Shared_WorkspaceGraphNode = {
  dependencies: Shared_WorkspaceGraphNode_Dependencies;
};

export type Shared_WorkspaceGraphPath = string;

export type Shared_WorkspaceGraph = {
  [key: Shared_WorkspaceGraphPath]: Shared_WorkspaceGraphNode;
};

/**
 * Shared - Vendor Integrations.
 *
 * @since 0.34.0
 */
export type Shared_IntegrationWorkspace_AbsolutePath = string;

export type Shared_IntegrationWorkspace_ConfiguredName = string;

export type Shared_IntegrationWorkspace_Name = string;

export type Shared_IntegrationWorkspace_Path = string;

export type Shared_IntegrationWorkspace_RelativePath = string;

export type Shared_IntegrationWorkspace = {
  absolutePath: Shared_IntegrationWorkspace_AbsolutePath;
  configuredName: Shared_IntegrationWorkspace_ConfiguredName;
  name: Shared_IntegrationWorkspace_Name;
  path: Shared_IntegrationWorkspace_Path;
  relativePath: Shared_IntegrationWorkspace_RelativePath;
};

export type Shared_IntegrationMetadataTarget_Attributes = Record<string, string>;

export type Shared_IntegrationMetadataTarget_FilePath = string;

export type Shared_IntegrationMetadataTarget_Locale = string;

export type Shared_IntegrationMetadataTarget_Platform = string;

export type Shared_IntegrationMetadataTarget = {
  attributes: Shared_IntegrationMetadataTarget_Attributes;
  filePath: Shared_IntegrationMetadataTarget_FilePath;
  locale: Shared_IntegrationMetadataTarget_Locale;
  platform: Shared_IntegrationMetadataTarget_Platform;
};

export type Shared_IntegrationAssetFile_FileName = string;

export type Shared_IntegrationAssetFile_FilePath = string;

export type Shared_IntegrationAssetFile_Position = number;

export type Shared_IntegrationAssetFile = {
  fileName: Shared_IntegrationAssetFile_FileName;
  filePath: Shared_IntegrationAssetFile_FilePath;
  position: Shared_IntegrationAssetFile_Position;
};

export type Shared_IntegrationAssetTarget_Files = Shared_IntegrationAssetFile[];

export type Shared_IntegrationAssetTarget_Locale = string;

export type Shared_IntegrationAssetTarget_Platform = string;

export type Shared_IntegrationAssetTarget_RelativePath = string;

export type Shared_IntegrationAssetTarget_Target = string;

export type Shared_IntegrationAssetTarget = {
  files: Shared_IntegrationAssetTarget_Files;
  locale: Shared_IntegrationAssetTarget_Locale;
  platform: Shared_IntegrationAssetTarget_Platform;
  relativePath: Shared_IntegrationAssetTarget_RelativePath;
  target: Shared_IntegrationAssetTarget_Target;
};

export type Shared_AppStoreConnectResource = Record<string, unknown>;

export type Shared_AppStoreConnectScreenshotProcessingWaiter_FileName = string;

export type Shared_AppStoreConnectScreenshotProcessingWaiter_Reject = (reason?: unknown) => void;

export type Shared_AppStoreConnectScreenshotProcessingWaiter_Resolve = () => void;

export type Shared_AppStoreConnectScreenshotProcessingWaiter = {
  fileName: Shared_AppStoreConnectScreenshotProcessingWaiter_FileName;
  reject: Shared_AppStoreConnectScreenshotProcessingWaiter_Reject;
  resolve: Shared_AppStoreConnectScreenshotProcessingWaiter_Resolve;
};

export type Shared_AppStoreConnectTestFakeState_AssetImageCreateCount = number;

export type Shared_AppStoreConnectTestFakeState_Events = string[];

export type Shared_AppStoreConnectTestFakeState_Images = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectTestFakeState_LocalizationCreateCount = number;

export type Shared_AppStoreConnectTestFakeState_Localizations = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectTestFakeState_LocalizationUpdateCount = number;

export type Shared_AppStoreConnectTestFakeState_LocalizationUpdateFields = string[][];

export type Shared_AppStoreConnectTestFakeState_MaximumPlacementCount = number;

export type Shared_AppStoreConnectTestFakeState_MaximumScreenshotCount = number;

export type Shared_AppStoreConnectTestFakeState_MinimumPlacementCount = number;

export type Shared_AppStoreConnectTestFakeState_MinimumScreenshotCount = number;

export type Shared_AppStoreConnectTestFakeState_PlacementCreateCount = number;

export type Shared_AppStoreConnectTestFakeState_Placements = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectTestFakeState_RequestCount = number;

export type Shared_AppStoreConnectTestFakeState_ScreenshotCreateCount = number;

export type Shared_AppStoreConnectTestFakeState_ScreenshotSetCreateCount = number;

export type Shared_AppStoreConnectTestFakeState_ScreenshotSets = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectTestFakeState_Screenshots = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectTestFakeState = {
  assetImageCreateCount: Shared_AppStoreConnectTestFakeState_AssetImageCreateCount;
  events: Shared_AppStoreConnectTestFakeState_Events;
  images: Shared_AppStoreConnectTestFakeState_Images;
  localizationCreateCount: Shared_AppStoreConnectTestFakeState_LocalizationCreateCount;
  localizations: Shared_AppStoreConnectTestFakeState_Localizations;
  localizationUpdateCount: Shared_AppStoreConnectTestFakeState_LocalizationUpdateCount;
  localizationUpdateFields: Shared_AppStoreConnectTestFakeState_LocalizationUpdateFields;
  maximumPlacementCount: Shared_AppStoreConnectTestFakeState_MaximumPlacementCount;
  maximumScreenshotCount: Shared_AppStoreConnectTestFakeState_MaximumScreenshotCount;
  minimumPlacementCount: Shared_AppStoreConnectTestFakeState_MinimumPlacementCount;
  minimumScreenshotCount: Shared_AppStoreConnectTestFakeState_MinimumScreenshotCount;
  placementCreateCount: Shared_AppStoreConnectTestFakeState_PlacementCreateCount;
  placements: Shared_AppStoreConnectTestFakeState_Placements;
  requestCount: Shared_AppStoreConnectTestFakeState_RequestCount;
  screenshotCreateCount: Shared_AppStoreConnectTestFakeState_ScreenshotCreateCount;
  screenshotSetCreateCount: Shared_AppStoreConnectTestFakeState_ScreenshotSetCreateCount;
  screenshotSets: Shared_AppStoreConnectTestFakeState_ScreenshotSets;
  screenshots: Shared_AppStoreConnectTestFakeState_Screenshots;
};

export type Shared_AppStoreConnectCredentials_IssuerId = string;

export type Shared_AppStoreConnectCredentials_KeyId = string;

export type Shared_AppStoreConnectCredentials_PrivateKey = string;

export type Shared_AppStoreConnectCredentials = {
  issuerId?: Shared_AppStoreConnectCredentials_IssuerId;
  keyId: Shared_AppStoreConnectCredentials_KeyId;
  privateKey: Shared_AppStoreConnectCredentials_PrivateKey;
};

export type Shared_AppStoreConnectRequestOptions_Body = Record<string, unknown>;

export type Shared_AppStoreConnectRequestOptions_ExpectedStatuses = number[];

export type Shared_AppStoreConnectRequestOptions_Idempotent = boolean;

export type Shared_AppStoreConnectRequestOptions_Method = string;

export type Shared_AppStoreConnectRequestOptions = {
  body?: Shared_AppStoreConnectRequestOptions_Body;
  expectedStatuses?: Shared_AppStoreConnectRequestOptions_ExpectedStatuses;
  idempotent?: Shared_AppStoreConnectRequestOptions_Idempotent;
  method?: Shared_AppStoreConnectRequestOptions_Method;
};

export type Shared_AppStoreConnectIntegrationOptions_Archive = string;

export type Shared_AppStoreConnectIntegrationOptions_BuildNumber = string;

export type Shared_AppStoreConnectIntegrationOptions_BundleId = string;

export type Shared_AppStoreConnectIntegrationOptions_DryRun = true;

export type Shared_AppStoreConnectIntegrationOptions_IssuerId = string;

export type Shared_AppStoreConnectIntegrationOptions_KeyId = string;

export type Shared_AppStoreConnectIntegrationOptions_Locales = string;

export type Shared_AppStoreConnectIntegrationOptions_NonInteractive = true;

export type Shared_AppStoreConnectIntegrationOptions_Plan = true;

export type Shared_AppStoreConnectIntegrationOptions_Platforms = string;

export type Shared_AppStoreConnectIntegrationOptions_SkipImageChecks = true;

export type Shared_AppStoreConnectIntegrationOptions_Targets = string;

export type Shared_AppStoreConnectIntegrationOptions_Version = string;

export type Shared_AppStoreConnectIntegrationOptions_Workspace = string;

export type Shared_AppStoreConnectIntegrationOptions_Yes = true;

export type Shared_AppStoreConnectIntegrationOptions = {
  archive?: Shared_AppStoreConnectIntegrationOptions_Archive;
  buildNumber?: Shared_AppStoreConnectIntegrationOptions_BuildNumber;
  bundleId?: Shared_AppStoreConnectIntegrationOptions_BundleId;
  dryRun?: Shared_AppStoreConnectIntegrationOptions_DryRun;
  issuerId?: Shared_AppStoreConnectIntegrationOptions_IssuerId;
  keyId?: Shared_AppStoreConnectIntegrationOptions_KeyId;
  locales?: Shared_AppStoreConnectIntegrationOptions_Locales;
  nonInteractive?: Shared_AppStoreConnectIntegrationOptions_NonInteractive;
  plan?: Shared_AppStoreConnectIntegrationOptions_Plan;
  platforms?: Shared_AppStoreConnectIntegrationOptions_Platforms;
  skipImageChecks?: Shared_AppStoreConnectIntegrationOptions_SkipImageChecks;
  targets?: Shared_AppStoreConnectIntegrationOptions_Targets;
  version?: Shared_AppStoreConnectIntegrationOptions_Version;
  workspace?: Shared_AppStoreConnectIntegrationOptions_Workspace;
  yes?: Shared_AppStoreConnectIntegrationOptions_Yes;
};

export type Shared_AppStoreConnectWorkspaceContext_BundleIdentifier = string;

export type Shared_AppStoreConnectWorkspaceContext_Version = string;

export type Shared_AppStoreConnectWorkspaceContext_Workspace = Shared_IntegrationWorkspace;

export type Shared_AppStoreConnectWorkspaceContext = {
  bundleIdentifier: Shared_AppStoreConnectWorkspaceContext_BundleIdentifier;
  version: Shared_AppStoreConnectWorkspaceContext_Version;
  workspace: Shared_AppStoreConnectWorkspaceContext_Workspace;
};

export type Shared_AppStoreConnectRemoteContext_Localization = Shared_AppStoreConnectResource;

export type Shared_AppStoreConnectRemoteContext_Version = Shared_AppStoreConnectResource;

export type Shared_AppStoreConnectRemoteContext = {
  localization: Shared_AppStoreConnectRemoteContext_Localization;
  version: Shared_AppStoreConnectRemoteContext_Version;
};

export type Shared_AppStoreConnectPlanContext_Localization = Shared_AppStoreConnectResource | undefined;

export type Shared_AppStoreConnectPlanContext_Version = Shared_AppStoreConnectResource;

export type Shared_AppStoreConnectPlanContext = {
  localization: Shared_AppStoreConnectPlanContext_Localization;
  version: Shared_AppStoreConnectPlanContext_Version;
};

export type Shared_AppStoreConnectPlanOrderEntry_Action = 'keep' | 'upload';

export type Shared_AppStoreConnectPlanOrderEntry_FileName = string;

export type Shared_AppStoreConnectPlanOrderEntry = {
  action: Shared_AppStoreConnectPlanOrderEntry_Action;
  fileName: Shared_AppStoreConnectPlanOrderEntry_FileName;
};

export type Shared_AppStoreConnectContextCache = Map<string, Promise<Shared_AppStoreConnectRemoteContext>>;

export type Shared_AppStoreConnectKeyCandidate_KeyId = string;

export type Shared_AppStoreConnectKeyCandidate_Path = string;

export type Shared_AppStoreConnectKeyCandidate = {
  keyId: Shared_AppStoreConnectKeyCandidate_KeyId;
  path: Shared_AppStoreConnectKeyCandidate_Path;
};

export type Shared_AppStoreConnectRelease_BuildNumber = string;

export type Shared_AppStoreConnectRelease_Platforms = string[];

export type Shared_AppStoreConnectRelease_ProjectPath = string;

export type Shared_AppStoreConnectRelease_Scheme = string;

export type Shared_AppStoreConnectRelease_SigningStyle = string | undefined;

export type Shared_AppStoreConnectRelease_TeamId = string | undefined;

export type Shared_AppStoreConnectRelease = {
  buildNumber: Shared_AppStoreConnectRelease_BuildNumber;
  platforms: Shared_AppStoreConnectRelease_Platforms;
  projectPath: Shared_AppStoreConnectRelease_ProjectPath;
  scheme: Shared_AppStoreConnectRelease_Scheme;
  signingStyle: Shared_AppStoreConnectRelease_SigningStyle;
  teamId: Shared_AppStoreConnectRelease_TeamId;
};

export type Shared_AppStoreConnectToolCredentials_Credentials = Shared_AppStoreConnectCredentials;

export type Shared_AppStoreConnectToolCredentials_Signing = Shared_XcodeToolsSigning;

export type Shared_AppStoreConnectToolCredentials = {
  credentials: Shared_AppStoreConnectToolCredentials_Credentials;
  signing: Shared_AppStoreConnectToolCredentials_Signing;
};

export type Shared_AppStoreConnectUploadBinary_ExportFirst = boolean;

export type Shared_AppStoreConnectUploadBinary_ExportPath = string;

export type Shared_AppStoreConnectUploadBinary_Platform = string;

export type Shared_AppStoreConnectUploadBinary_SourcePath = string;

export type Shared_AppStoreConnectUploadBinary = {
  exportFirst: Shared_AppStoreConnectUploadBinary_ExportFirst;
  exportPath: Shared_AppStoreConnectUploadBinary_ExportPath;
  platform: Shared_AppStoreConnectUploadBinary_Platform;
  sourcePath: Shared_AppStoreConnectUploadBinary_SourcePath;
};

export type Shared_AppStoreConnectReviewDetailAttributes = Record<string, boolean | string>;

export type Shared_AppStoreConnectReviewAttachmentFile_FileName = string;

export type Shared_AppStoreConnectReviewAttachmentFile_FilePath = string;

export type Shared_AppStoreConnectReviewAttachmentFile = {
  fileName: Shared_AppStoreConnectReviewAttachmentFile_FileName;
  filePath: Shared_AppStoreConnectReviewAttachmentFile_FilePath;
};

export type Shared_AppStoreConnectSubmitTarget_Attachments = Shared_AppStoreConnectReviewAttachmentFile[] | undefined;

export type Shared_AppStoreConnectSubmitTarget_Platform = string;

export type Shared_AppStoreConnectSubmitTarget_ReleaseNotes = Map<string, string>;

export type Shared_AppStoreConnectSubmitTarget_ReviewDetail = Shared_AppStoreConnectReviewDetailAttributes | undefined;

export type Shared_AppStoreConnectSubmitTarget = {
  attachments: Shared_AppStoreConnectSubmitTarget_Attachments;
  platform: Shared_AppStoreConnectSubmitTarget_Platform;
  releaseNotes: Shared_AppStoreConnectSubmitTarget_ReleaseNotes;
  reviewDetail: Shared_AppStoreConnectSubmitTarget_ReviewDetail;
};

export type Shared_AppStoreConnectReleaseState_ApiPlatform = string;

export type Shared_AppStoreConnectReleaseState_AttachedBuildId = string | undefined;

export type Shared_AppStoreConnectReleaseState_Attachments = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseState_BlockingSubmission = Shared_AppStoreConnectResource | undefined;

export type Shared_AppStoreConnectReleaseState_BuildProblem = string | undefined;

export type Shared_AppStoreConnectReleaseState_InitialRelease = boolean;

export type Shared_AppStoreConnectReleaseState_Localizations = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseState_OtherItemCount = number;

export type Shared_AppStoreConnectReleaseState_PreviousVersionString = string | undefined;

export type Shared_AppStoreConnectReleaseState_ReusableSubmission = Shared_AppStoreConnectResource | undefined;

export type Shared_AppStoreConnectReleaseState_ReviewDetail = Shared_AppStoreConnectResource | undefined;

export type Shared_AppStoreConnectReleaseState_SubmissionHasVersion = boolean;

export type Shared_AppStoreConnectReleaseState_ValidBuild = Shared_AppStoreConnectResource | undefined;

export type Shared_AppStoreConnectReleaseState_Version = Shared_AppStoreConnectResource | undefined;

export type Shared_AppStoreConnectReleaseState_VersionAction = 'create' | 'rename' | 'resume' | 'reuse';

export type Shared_AppStoreConnectReleaseState = {
  apiPlatform: Shared_AppStoreConnectReleaseState_ApiPlatform;
  attachedBuildId: Shared_AppStoreConnectReleaseState_AttachedBuildId;
  attachments: Shared_AppStoreConnectReleaseState_Attachments;
  blockingSubmission: Shared_AppStoreConnectReleaseState_BlockingSubmission;
  buildProblem: Shared_AppStoreConnectReleaseState_BuildProblem;
  initialRelease: Shared_AppStoreConnectReleaseState_InitialRelease;
  localizations: Shared_AppStoreConnectReleaseState_Localizations;
  otherItemCount: Shared_AppStoreConnectReleaseState_OtherItemCount;
  previousVersionString: Shared_AppStoreConnectReleaseState_PreviousVersionString;
  reusableSubmission: Shared_AppStoreConnectReleaseState_ReusableSubmission;
  reviewDetail: Shared_AppStoreConnectReleaseState_ReviewDetail;
  submissionHasVersion: Shared_AppStoreConnectReleaseState_SubmissionHasVersion;
  validBuild: Shared_AppStoreConnectReleaseState_ValidBuild;
  version: Shared_AppStoreConnectReleaseState_Version;
  versionAction: Shared_AppStoreConnectReleaseState_VersionAction;
};

export type Shared_AppStoreConnectPlatformInspection_LockedState = string | undefined;

export type Shared_AppStoreConnectPlatformInspection_Problem = string | undefined;

export type Shared_AppStoreConnectPlatformInspection_State = Shared_AppStoreConnectReleaseState | undefined;

export type Shared_AppStoreConnectPlatformInspection_Target = Shared_AppStoreConnectSubmitTarget;

export type Shared_AppStoreConnectPlatformInspection = {
  lockedState: Shared_AppStoreConnectPlatformInspection_LockedState;
  problem: Shared_AppStoreConnectPlatformInspection_Problem;
  state: Shared_AppStoreConnectPlatformInspection_State;
  target: Shared_AppStoreConnectPlatformInspection_Target;
};

export type Shared_AppStoreConnectWhatsNewChange_Locale = string;

export type Shared_AppStoreConnectWhatsNewChange_LocalizationId = string;

export type Shared_AppStoreConnectWhatsNewChange_RemoteWhatsNew = unknown;

export type Shared_AppStoreConnectWhatsNewChange_WhatsNew = string;

export type Shared_AppStoreConnectWhatsNewChange = {
  locale: Shared_AppStoreConnectWhatsNewChange_Locale;
  localizationId: Shared_AppStoreConnectWhatsNewChange_LocalizationId;
  remoteWhatsNew: Shared_AppStoreConnectWhatsNewChange_RemoteWhatsNew;
  whatsNew: Shared_AppStoreConnectWhatsNewChange_WhatsNew;
};

export type Shared_AppStoreConnectWhatsNewPlan_Changes = Shared_AppStoreConnectWhatsNewChange[];

export type Shared_AppStoreConnectWhatsNewPlan_MissingLocales = string[];

export type Shared_AppStoreConnectWhatsNewPlan = {
  changes: Shared_AppStoreConnectWhatsNewPlan_Changes;
  missingLocales: Shared_AppStoreConnectWhatsNewPlan_MissingLocales;
};

export type Shared_AppStoreConnectAttachmentPlan_DeleteIds = string[];

export type Shared_AppStoreConnectAttachmentPlan_KeepCount = number;

export type Shared_AppStoreConnectAttachmentPlan_UploadFiles = Shared_AppStoreConnectReviewAttachmentFile[];

export type Shared_AppStoreConnectAttachmentPlan = {
  deleteIds: Shared_AppStoreConnectAttachmentPlan_DeleteIds;
  keepCount: Shared_AppStoreConnectAttachmentPlan_KeepCount;
  uploadFiles: Shared_AppStoreConnectAttachmentPlan_UploadFiles;
};

export type Shared_XcodeToolsSigning_IssuerId = string;

export type Shared_XcodeToolsSigning_KeyId = string;

export type Shared_XcodeToolsSigning_KeyPath = string;

export type Shared_XcodeToolsSigning = {
  issuerId: Shared_XcodeToolsSigning_IssuerId;
  keyId: Shared_XcodeToolsSigning_KeyId;
  keyPath: Shared_XcodeToolsSigning_KeyPath;
};

export type Shared_XcodeToolsExportSettings_SigningStyle = string | undefined;

export type Shared_XcodeToolsExportSettings_TeamId = string | undefined;

export type Shared_XcodeToolsExportSettings = {
  signingStyle: Shared_XcodeToolsExportSettings_SigningStyle;
  teamId: Shared_XcodeToolsExportSettings_TeamId;
};

export type Shared_XcodeToolsArchiveOptions_ArchivePath = string;

export type Shared_XcodeToolsArchiveOptions_BuildNumber = string;

export type Shared_XcodeToolsArchiveOptions_Destination = string;

export type Shared_XcodeToolsArchiveOptions_ProjectPath = string;

export type Shared_XcodeToolsArchiveOptions_Scheme = string;

export type Shared_XcodeToolsArchiveOptions_Signing = Shared_XcodeToolsSigning;

export type Shared_XcodeToolsArchiveOptions_Version = string;

export type Shared_XcodeToolsArchiveOptions = {
  archivePath: Shared_XcodeToolsArchiveOptions_ArchivePath;
  buildNumber: Shared_XcodeToolsArchiveOptions_BuildNumber;
  destination: Shared_XcodeToolsArchiveOptions_Destination;
  projectPath: Shared_XcodeToolsArchiveOptions_ProjectPath;
  scheme: Shared_XcodeToolsArchiveOptions_Scheme;
  signing: Shared_XcodeToolsArchiveOptions_Signing;
  version: Shared_XcodeToolsArchiveOptions_Version;
};

export type Shared_XcodeToolsUploadOptions_AppId = string;

export type Shared_XcodeToolsUploadOptions_BinaryPath = string;

export type Shared_XcodeToolsUploadOptions_BuildNumber = string;

export type Shared_XcodeToolsUploadOptions_BundleId = string;

export type Shared_XcodeToolsUploadOptions_Platform = string;

export type Shared_XcodeToolsUploadOptions_Signing = Shared_XcodeToolsSigning;

export type Shared_XcodeToolsUploadOptions_Version = string;

export type Shared_XcodeToolsUploadOptions = {
  appId: Shared_XcodeToolsUploadOptions_AppId;
  binaryPath: Shared_XcodeToolsUploadOptions_BinaryPath;
  buildNumber: Shared_XcodeToolsUploadOptions_BuildNumber;
  bundleId: Shared_XcodeToolsUploadOptions_BundleId;
  platform: Shared_XcodeToolsUploadOptions_Platform;
  signing: Shared_XcodeToolsUploadOptions_Signing;
  version: Shared_XcodeToolsUploadOptions_Version;
};

export type Shared_XcodeToolsRunOptions_CaptureStdout = boolean;

export type Shared_XcodeToolsRunOptions_Environment = Record<string, string>;

export type Shared_XcodeToolsRunOptions_WorkingDirectory = string;

export type Shared_XcodeToolsRunOptions = {
  captureStdout: Shared_XcodeToolsRunOptions_CaptureStdout;
  environment: Shared_XcodeToolsRunOptions_Environment;
  workingDirectory?: Shared_XcodeToolsRunOptions_WorkingDirectory;
};

export type Shared_XcodeToolsRunResult_ExitCode = number;

export type Shared_XcodeToolsRunResult_OutputTail = string[];

export type Shared_XcodeToolsRunResult_Stdout = string;

export type Shared_XcodeToolsRunResult = {
  exitCode: Shared_XcodeToolsRunResult_ExitCode;
  outputTail: Shared_XcodeToolsRunResult_OutputTail;
  stdout: Shared_XcodeToolsRunResult_Stdout;
};

export type Shared_XcodeToolsBundleVersions_BuildNumber = string;

export type Shared_XcodeToolsBundleVersions_Version = string;

export type Shared_XcodeToolsBundleVersions = {
  buildNumber: Shared_XcodeToolsBundleVersions_BuildNumber;
  version: Shared_XcodeToolsBundleVersions_Version;
};

export type Shared_AppStoreConnectReleaseTestSandbox_HomeRoot = string;

export type Shared_AppStoreConnectReleaseTestSandbox_OriginalCwd = string;

export type Shared_AppStoreConnectReleaseTestSandbox_OriginalHome = string | undefined;

export type Shared_AppStoreConnectReleaseTestSandbox_OriginalKeysDirectory = string | undefined;

export type Shared_AppStoreConnectReleaseTestSandbox_PrivateKey = string;

export type Shared_AppStoreConnectReleaseTestSandbox_ProjectRoot = string;

export type Shared_AppStoreConnectReleaseTestSandbox_SandboxRoot = string;

export type Shared_AppStoreConnectReleaseTestSandbox_WorkspaceRoot = string;

export type Shared_AppStoreConnectReleaseTestSandbox = {
  homeRoot: Shared_AppStoreConnectReleaseTestSandbox_HomeRoot;
  originalCwd: Shared_AppStoreConnectReleaseTestSandbox_OriginalCwd;
  originalHome: Shared_AppStoreConnectReleaseTestSandbox_OriginalHome;
  originalKeysDirectory: Shared_AppStoreConnectReleaseTestSandbox_OriginalKeysDirectory;
  privateKey: Shared_AppStoreConnectReleaseTestSandbox_PrivateKey;
  projectRoot: Shared_AppStoreConnectReleaseTestSandbox_ProjectRoot;
  sandboxRoot: Shared_AppStoreConnectReleaseTestSandbox_SandboxRoot;
  workspaceRoot: Shared_AppStoreConnectReleaseTestSandbox_WorkspaceRoot;
};

export type Shared_AppStoreConnectReleaseTestSandboxOptions_KeyFileName = string;

export type Shared_AppStoreConnectReleaseTestSandboxOptions_XcodeProject = boolean;

export type Shared_AppStoreConnectReleaseTestSandboxOptions = {
  keyFileName?: Shared_AppStoreConnectReleaseTestSandboxOptions_KeyFileName;
  xcodeProject?: Shared_AppStoreConnectReleaseTestSandboxOptions_XcodeProject;
};

export type Shared_AppStoreConnectReleaseTestFakeOptions_AttachedBuildId = string;

export type Shared_AppStoreConnectReleaseTestFakeOptions_Attachments = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeOptions_Builds = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeOptions_FailAttachmentUpload = boolean;

export type Shared_AppStoreConnectReleaseTestFakeOptions_Items = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeOptions_Localizations = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeOptions_ReviewDetail = Shared_AppStoreConnectResource;

export type Shared_AppStoreConnectReleaseTestFakeOptions_Submissions = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeOptions_Unauthorized = boolean;

export type Shared_AppStoreConnectReleaseTestFakeOptions_Versions = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeOptions = {
  attachedBuildId?: Shared_AppStoreConnectReleaseTestFakeOptions_AttachedBuildId;
  attachments?: Shared_AppStoreConnectReleaseTestFakeOptions_Attachments;
  builds?: Shared_AppStoreConnectReleaseTestFakeOptions_Builds;
  failAttachmentUpload?: Shared_AppStoreConnectReleaseTestFakeOptions_FailAttachmentUpload;
  items?: Shared_AppStoreConnectReleaseTestFakeOptions_Items;
  localizations?: Shared_AppStoreConnectReleaseTestFakeOptions_Localizations;
  reviewDetail?: Shared_AppStoreConnectReleaseTestFakeOptions_ReviewDetail;
  submissions?: Shared_AppStoreConnectReleaseTestFakeOptions_Submissions;
  unauthorized?: Shared_AppStoreConnectReleaseTestFakeOptions_Unauthorized;
  versions?: Shared_AppStoreConnectReleaseTestFakeOptions_Versions;
};

export type Shared_AppStoreConnectReleaseTestWrite_Data = Record<string, unknown>;

export type Shared_AppStoreConnectReleaseTestWrite_Request = string;

export type Shared_AppStoreConnectReleaseTestWrite = {
  data: Shared_AppStoreConnectReleaseTestWrite_Data;
  request: Shared_AppStoreConnectReleaseTestWrite_Request;
};

export type Shared_AppStoreConnectReleaseTestFakeState_AttachedBuildId = string | undefined;

export type Shared_AppStoreConnectReleaseTestFakeState_Attachments = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeState_Authorizations = string[];

export type Shared_AppStoreConnectReleaseTestFakeState_Builds = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeState_Items = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeState_Localizations = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeState_Queries = string[];

export type Shared_AppStoreConnectReleaseTestFakeState_Requests = string[];

export type Shared_AppStoreConnectReleaseTestFakeState_ReviewDetail = Shared_AppStoreConnectResource | undefined;

export type Shared_AppStoreConnectReleaseTestFakeState_Submissions = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeState_Versions = Shared_AppStoreConnectResource[];

export type Shared_AppStoreConnectReleaseTestFakeState_Writes = Shared_AppStoreConnectReleaseTestWrite[];

export type Shared_AppStoreConnectReleaseTestFakeState = {
  attachedBuildId: Shared_AppStoreConnectReleaseTestFakeState_AttachedBuildId;
  attachments: Shared_AppStoreConnectReleaseTestFakeState_Attachments;
  authorizations: Shared_AppStoreConnectReleaseTestFakeState_Authorizations;
  builds: Shared_AppStoreConnectReleaseTestFakeState_Builds;
  items: Shared_AppStoreConnectReleaseTestFakeState_Items;
  localizations: Shared_AppStoreConnectReleaseTestFakeState_Localizations;
  queries: Shared_AppStoreConnectReleaseTestFakeState_Queries;
  requests: Shared_AppStoreConnectReleaseTestFakeState_Requests;
  reviewDetail: Shared_AppStoreConnectReleaseTestFakeState_ReviewDetail;
  submissions: Shared_AppStoreConnectReleaseTestFakeState_Submissions;
  versions: Shared_AppStoreConnectReleaseTestFakeState_Versions;
  writes: Shared_AppStoreConnectReleaseTestFakeState_Writes;
};

export type Shared_GooglePlayConsoleResource = Record<string, unknown>;

export type Shared_GooglePlayConsoleRequestOptions_Body = Record<string, unknown>;

export type Shared_GooglePlayConsoleRequestOptions_ExpectedStatuses = number[];

export type Shared_GooglePlayConsoleRequestOptions_Method = string;

export type Shared_GooglePlayConsoleRequestOptions = {
  body?: Shared_GooglePlayConsoleRequestOptions_Body;
  expectedStatuses?: Shared_GooglePlayConsoleRequestOptions_ExpectedStatuses;
  method?: Shared_GooglePlayConsoleRequestOptions_Method;
};

export type Shared_GooglePlayConsoleIntegrationOptions_DryRun = true;

export type Shared_GooglePlayConsoleIntegrationOptions_Locales = string;

export type Shared_GooglePlayConsoleIntegrationOptions_NonInteractive = true;

export type Shared_GooglePlayConsoleIntegrationOptions_PackageName = string;

export type Shared_GooglePlayConsoleIntegrationOptions_Workspace = string;

export type Shared_GooglePlayConsoleIntegrationOptions_Yes = true;

export type Shared_GooglePlayConsoleIntegrationOptions = {
  dryRun?: Shared_GooglePlayConsoleIntegrationOptions_DryRun;
  locales?: Shared_GooglePlayConsoleIntegrationOptions_Locales;
  nonInteractive?: Shared_GooglePlayConsoleIntegrationOptions_NonInteractive;
  packageName?: Shared_GooglePlayConsoleIntegrationOptions_PackageName;
  workspace?: Shared_GooglePlayConsoleIntegrationOptions_Workspace;
  yes?: Shared_GooglePlayConsoleIntegrationOptions_Yes;
};

export type Shared_GooglePlayConsoleWorkspaceContext_PackageName = string;

export type Shared_GooglePlayConsoleWorkspaceContext_Workspace = Shared_IntegrationWorkspace;

export type Shared_GooglePlayConsoleWorkspaceContext = {
  packageName: Shared_GooglePlayConsoleWorkspaceContext_PackageName;
  workspace: Shared_GooglePlayConsoleWorkspaceContext_Workspace;
};

export type Shared_GooglePlayConsoleBuildOptions_Aab = string;

export type Shared_GooglePlayConsoleBuildOptions_BuildNumber = string;

export type Shared_GooglePlayConsoleBuildOptions_DryRun = true;

export type Shared_GooglePlayConsoleBuildOptions_NonInteractive = true;

export type Shared_GooglePlayConsoleBuildOptions_PackageName = string;

export type Shared_GooglePlayConsoleBuildOptions_Plan = true;

export type Shared_GooglePlayConsoleBuildOptions_PlanCheckPlay = true;

export type Shared_GooglePlayConsoleBuildOptions_Version = string;

export type Shared_GooglePlayConsoleBuildOptions_Workspace = string;

export type Shared_GooglePlayConsoleBuildOptions_Yes = true;

export type Shared_GooglePlayConsoleBuildOptions = {
  aab?: Shared_GooglePlayConsoleBuildOptions_Aab;
  buildNumber?: Shared_GooglePlayConsoleBuildOptions_BuildNumber;
  dryRun?: Shared_GooglePlayConsoleBuildOptions_DryRun;
  nonInteractive?: Shared_GooglePlayConsoleBuildOptions_NonInteractive;
  packageName?: Shared_GooglePlayConsoleBuildOptions_PackageName;
  plan?: Shared_GooglePlayConsoleBuildOptions_Plan;
  planCheckPlay?: Shared_GooglePlayConsoleBuildOptions_PlanCheckPlay;
  version?: Shared_GooglePlayConsoleBuildOptions_Version;
  workspace?: Shared_GooglePlayConsoleBuildOptions_Workspace;
  yes?: Shared_GooglePlayConsoleBuildOptions_Yes;
};

export type Shared_GooglePlayConsoleUploadOptions_Aab = string;

export type Shared_GooglePlayConsoleUploadOptions_BuildNumber = string;

export type Shared_GooglePlayConsoleUploadOptions_DryRun = true;

export type Shared_GooglePlayConsoleUploadOptions_Locales = string;

export type Shared_GooglePlayConsoleUploadOptions_NonInteractive = true;

export type Shared_GooglePlayConsoleUploadOptions_PackageName = string;

export type Shared_GooglePlayConsoleUploadOptions_Plan = true;

export type Shared_GooglePlayConsoleUploadOptions_PlanCheckPlay = true;

export type Shared_GooglePlayConsoleUploadOptions_Track = string;

export type Shared_GooglePlayConsoleUploadOptions_Version = string;

export type Shared_GooglePlayConsoleUploadOptions_Workspace = string;

export type Shared_GooglePlayConsoleUploadOptions_Yes = true;

export type Shared_GooglePlayConsoleUploadOptions = {
  aab?: Shared_GooglePlayConsoleUploadOptions_Aab;
  buildNumber?: Shared_GooglePlayConsoleUploadOptions_BuildNumber;
  dryRun?: Shared_GooglePlayConsoleUploadOptions_DryRun;
  locales?: Shared_GooglePlayConsoleUploadOptions_Locales;
  nonInteractive?: Shared_GooglePlayConsoleUploadOptions_NonInteractive;
  packageName?: Shared_GooglePlayConsoleUploadOptions_PackageName;
  plan?: Shared_GooglePlayConsoleUploadOptions_Plan;
  planCheckPlay?: Shared_GooglePlayConsoleUploadOptions_PlanCheckPlay;
  track?: Shared_GooglePlayConsoleUploadOptions_Track;
  version?: Shared_GooglePlayConsoleUploadOptions_Version;
  workspace?: Shared_GooglePlayConsoleUploadOptions_Workspace;
  yes?: Shared_GooglePlayConsoleUploadOptions_Yes;
};

export type Shared_GooglePlayConsoleReleaseContext_BundlePath = string;

export type Shared_GooglePlayConsoleReleaseContext_BuildNumber = number;

export type Shared_GooglePlayConsoleReleaseContext_PackageName = string;

export type Shared_GooglePlayConsoleReleaseContext_ReleaseName = string;

export type Shared_GooglePlayConsoleReleaseContext_Version = string;

export type Shared_GooglePlayConsoleReleaseContext_Workspace = Shared_IntegrationWorkspace;

export type Shared_GooglePlayConsoleReleaseContext = {
  bundlePath: Shared_GooglePlayConsoleReleaseContext_BundlePath;
  buildNumber: Shared_GooglePlayConsoleReleaseContext_BuildNumber;
  packageName: Shared_GooglePlayConsoleReleaseContext_PackageName;
  releaseName: Shared_GooglePlayConsoleReleaseContext_ReleaseName;
  version: Shared_GooglePlayConsoleReleaseContext_Version;
  workspace: Shared_GooglePlayConsoleReleaseContext_Workspace;
};

export type Shared_GooglePlayConsoleTrackName = 'alpha' | 'beta' | 'internal' | 'production';

export type Shared_GooglePlayConsoleReleaseNote_Language = string;

export type Shared_GooglePlayConsoleReleaseNote_Text = string;

export type Shared_GooglePlayConsoleReleaseNote = {
  language: Shared_GooglePlayConsoleReleaseNote_Language;
  text: Shared_GooglePlayConsoleReleaseNote_Text;
};

export type Shared_GooglePlayConsoleTrackRelease_Name = string;

export type Shared_GooglePlayConsoleTrackRelease_ReleaseNotes = Shared_GooglePlayConsoleReleaseNote[];

export type Shared_GooglePlayConsoleTrackRelease_Status = 'completed';

export type Shared_GooglePlayConsoleTrackRelease_VersionCodes = string[];

export type Shared_GooglePlayConsoleTrackRelease = {
  name: Shared_GooglePlayConsoleTrackRelease_Name;
  releaseNotes: Shared_GooglePlayConsoleTrackRelease_ReleaseNotes;
  status: Shared_GooglePlayConsoleTrackRelease_Status;
  versionCodes: Shared_GooglePlayConsoleTrackRelease_VersionCodes;
};

export type Shared_GooglePlayConsoleTestFakeOptions_FailOn = string;

export type Shared_GooglePlayConsoleTestFakeOptions_Tracks = Shared_GooglePlayConsoleResource[];

export type Shared_GooglePlayConsoleTestFakeOptions_UploadedVersionCode = number;

export type Shared_GooglePlayConsoleTestFakeOptions = {
  failOn?: Shared_GooglePlayConsoleTestFakeOptions_FailOn;
  tracks?: Shared_GooglePlayConsoleTestFakeOptions_Tracks;
  uploadedVersionCode?: Shared_GooglePlayConsoleTestFakeOptions_UploadedVersionCode;
};

export type Shared_GooglePlayConsoleTestFakeState_Bodies = Record<string, unknown>;

export type Shared_GooglePlayConsoleTestFakeState_Events = string[];

export type Shared_GooglePlayConsoleTestFakeState = {
  bodies: Shared_GooglePlayConsoleTestFakeState_Bodies;
  events: Shared_GooglePlayConsoleTestFakeState_Events;
};

export type Shared_GooglePlayConsoleTestFetchCall_Body = string;

export type Shared_GooglePlayConsoleTestFetchCall_BodyBytes = Buffer | undefined;

export type Shared_GooglePlayConsoleTestFetchCall_Headers = Headers;

export type Shared_GooglePlayConsoleTestFetchCall_Method = string;

export type Shared_GooglePlayConsoleTestFetchCall_Url = string;

export type Shared_GooglePlayConsoleTestFetchCall = {
  body: Shared_GooglePlayConsoleTestFetchCall_Body;
  bodyBytes: Shared_GooglePlayConsoleTestFetchCall_BodyBytes;
  headers: Shared_GooglePlayConsoleTestFetchCall_Headers;
  method: Shared_GooglePlayConsoleTestFetchCall_Method;
  url: Shared_GooglePlayConsoleTestFetchCall_Url;
};

export type Shared_AndroidToolsTestSandbox_GradleUserHome = string;

export type Shared_AndroidToolsTestSandbox_Root = string;

export type Shared_AndroidToolsTestSandbox_WorkspaceDirectory = string;

export type Shared_AndroidToolsTestSandbox = {
  gradleUserHome: Shared_AndroidToolsTestSandbox_GradleUserHome;
  root: Shared_AndroidToolsTestSandbox_Root;
  workspaceDirectory: Shared_AndroidToolsTestSandbox_WorkspaceDirectory;
};

export type Shared_AndroidBundleInspection_ApplicationId = string;

export type Shared_AndroidBundleInspection_Signed = boolean;

export type Shared_AndroidBundleInspection_VersionCode = number;

export type Shared_AndroidBundleInspection_VersionName = string;

export type Shared_AndroidBundleInspection = {
  applicationId: Shared_AndroidBundleInspection_ApplicationId;
  signed: Shared_AndroidBundleInspection_Signed;
  versionCode: Shared_AndroidBundleInspection_VersionCode;
  versionName: Shared_AndroidBundleInspection_VersionName;
};

export type Shared_AndroidToolsExecuteOptions_Capture = boolean;

export type Shared_AndroidToolsExecuteOptions_Cwd = string;

export type Shared_AndroidToolsExecuteOptions_Environment = Record<string, string>;

export type Shared_AndroidToolsExecuteOptions = {
  capture: Shared_AndroidToolsExecuteOptions_Capture;
  cwd?: Shared_AndroidToolsExecuteOptions_Cwd;
  environment?: Shared_AndroidToolsExecuteOptions_Environment;
};

export type Shared_AndroidUploadSigningField = 'KEY_ALIAS' | 'KEY_PASSWORD' | 'STORE_FILE' | 'STORE_PASSWORD';

export type Shared_AndroidUploadSigningOrigin = 'environment' | 'gradle-environment' | 'gradle-project' | 'gradle-user-home';

export type Shared_AndroidUploadSigningCandidate_Origin = Shared_AndroidUploadSigningOrigin;

export type Shared_AndroidUploadSigningCandidate_Value = string | undefined;

export type Shared_AndroidUploadSigningCandidate = {
  origin: Shared_AndroidUploadSigningCandidate_Origin;
  value: Shared_AndroidUploadSigningCandidate_Value;
};

export type Shared_AndroidUploadSigningEntry_Field = Shared_AndroidUploadSigningField;

export type Shared_AndroidUploadSigningEntry_Key = string;

export type Shared_AndroidUploadSigningEntry_Keys = string[];

export type Shared_AndroidUploadSigningEntry_Origin = Shared_AndroidUploadSigningOrigin;

export type Shared_AndroidUploadSigningEntry = {
  field: Shared_AndroidUploadSigningEntry_Field;
  key?: Shared_AndroidUploadSigningEntry_Key;
  keys: Shared_AndroidUploadSigningEntry_Keys;
  origin?: Shared_AndroidUploadSigningEntry_Origin;
};

export type Shared_AndroidUploadSigning_AppPrefix = string;

export type Shared_AndroidUploadSigning_Entries = Shared_AndroidUploadSigningEntry[];

export type Shared_AndroidUploadSigning_StoreFile = string | undefined;

export type Shared_AndroidUploadSigning = {
  appPrefix: Shared_AndroidUploadSigning_AppPrefix;
  entries: Shared_AndroidUploadSigning_Entries;
  storeFile: Shared_AndroidUploadSigning_StoreFile;
};

export type Shared_AndroidUploadSigningSources_Environment = Record<string, string | undefined>;

export type Shared_AndroidUploadSigningSources_GradleUserHome = string;

export type Shared_AndroidUploadSigningSources_WorkspaceDirectory = string;

export type Shared_AndroidUploadSigningSources = {
  environment: Shared_AndroidUploadSigningSources_Environment;
  gradleUserHome: Shared_AndroidUploadSigningSources_GradleUserHome;
  workspaceDirectory: Shared_AndroidUploadSigningSources_WorkspaceDirectory;
};

export type Shared_AndroidToolsExecution_ExitCode = number;

export type Shared_AndroidToolsExecution_Stderr = string;

export type Shared_AndroidToolsExecution_Stdout = string;

export type Shared_AndroidToolsExecution = {
  exitCode: Shared_AndroidToolsExecution_ExitCode;
  stderr: Shared_AndroidToolsExecution_Stderr;
  stdout: Shared_AndroidToolsExecution_Stdout;
};

export type Shared_DiscordDeveloperPortalOptions_Token = string;

export type Shared_DiscordDeveloperPortalOptions_Workspace = string;

export type Shared_DiscordDeveloperPortalOptions = {
  token?: Shared_DiscordDeveloperPortalOptions_Token;
  workspace?: Shared_DiscordDeveloperPortalOptions_Workspace;
};

export type Shared_GithubOwnerType = 'Organization' | 'User';

export type Shared_GithubRepositoryVisibility_IsPrivate = boolean;

export type Shared_GithubRepositoryVisibility_OwnerType = Shared_GithubOwnerType;

export type Shared_GithubRepositoryVisibility = {
  isPrivate: Shared_GithubRepositoryVisibility_IsPrivate;
  ownerType: Shared_GithubRepositoryVisibility_OwnerType;
};

export type Shared_DiscordApplication_Id = string;

export type Shared_DiscordApplication_Name = string;

export type Shared_DiscordApplication = {
  id: Shared_DiscordApplication_Id;
  name: Shared_DiscordApplication_Name;
};

/**
 * Shared - XcodeGen Exclude Edit.
 *
 * @since 0.56.0
 */
export type Shared_XcodegenExcludeEdit_Start = number;

export type Shared_XcodegenExcludeEdit_End = number;

export type Shared_XcodegenExcludeEdit_Text = string;

export type Shared_XcodegenExcludeEdit = {
  start: Shared_XcodegenExcludeEdit_Start;
  end: Shared_XcodegenExcludeEdit_End;
  text: Shared_XcodegenExcludeEdit_Text;
};

/**
 * Shared - Cargo TOML Token.
 *
 * @since 0.60.0
 */
export type Shared_CargoTomlToken_Value = string | undefined;

export type Shared_CargoTomlToken_Start = number;

export type Shared_CargoTomlToken_End = number;

export type Shared_CargoTomlToken = {
  value: Shared_CargoTomlToken_Value;
  start: Shared_CargoTomlToken_Start;
  end: Shared_CargoTomlToken_End;
};

/**
 * Shared - Cargo TOML Entry.
 *
 * @since 0.60.0
 */
export type Shared_CargoTomlEntry_Kind = 'table' | 'string' | 'array' | 'other';

export type Shared_CargoTomlEntry_Path = string[];

export type Shared_CargoTomlEntry_TableId = number;

export type Shared_CargoTomlEntry_Value = string | undefined;

export type Shared_CargoTomlEntry_Start = number;

export type Shared_CargoTomlEntry_End = number;

export type Shared_CargoTomlEntry_Items = Shared_CargoTomlToken[];

export type Shared_CargoTomlEntry = {
  kind: Shared_CargoTomlEntry_Kind;
  path: Shared_CargoTomlEntry_Path;
  tableId: Shared_CargoTomlEntry_TableId;
  value: Shared_CargoTomlEntry_Value;
  start: Shared_CargoTomlEntry_Start;
  end: Shared_CargoTomlEntry_End;
  items: Shared_CargoTomlEntry_Items;
};

export type Shared_CargoTomlEntries = Shared_CargoTomlEntry[];

/**
 * Shared - Cargo TOML Cursor.
 *
 * @since 0.60.0
 */
export type Shared_CargoTomlCursor_Content = string;

export type Shared_CargoTomlCursor_Index = number;

export type Shared_CargoTomlCursor_DisplayPath = string;

export type Shared_CargoTomlCursor = {
  content: Shared_CargoTomlCursor_Content;
  index: Shared_CargoTomlCursor_Index;
  displayPath: Shared_CargoTomlCursor_DisplayPath;
};

/**
 * Shared - Cargo Manifest Dependency.
 *
 * @since 0.60.0
 */
export type Shared_CargoManifestDependency_Key = string;

export type Shared_CargoManifestDependency_Name = string;

export type Shared_CargoManifestDependency_Path = string | undefined;

export type Shared_CargoManifestDependency_HasVersion = boolean;

export type Shared_CargoManifestDependency_InheritsWorkspace = boolean;

export type Shared_CargoManifestDependency_IsWorkspace = boolean;

export type Shared_CargoManifestDependency = {
  key: Shared_CargoManifestDependency_Key;
  name: Shared_CargoManifestDependency_Name;
  path: Shared_CargoManifestDependency_Path;
  hasVersion: Shared_CargoManifestDependency_HasVersion;
  inheritsWorkspace: Shared_CargoManifestDependency_InheritsWorkspace;
  isWorkspace: Shared_CargoManifestDependency_IsWorkspace;
};

/**
 * Shared - Cargo Lock Rewrite.
 *
 * @since 0.60.0
 */
export type Shared_CargoLockRewrite_Content = string;

export type Shared_CargoLockRewrite_StaleEntries = string[];

export type Shared_CargoLockRewrite = {
  content: Shared_CargoLockRewrite_Content;
  staleEntries: Shared_CargoLockRewrite_StaleEntries;
};

/**
 * Shared - Cargo Manifest Parsed.
 *
 * @since 0.60.0
 */
export type Shared_CargoManifestParsed_HasWorkspace = boolean;

export type Shared_CargoManifestParsed_HasPackage = boolean;

export type Shared_CargoManifestParsed_PackageName = string | undefined;

export type Shared_CargoManifestParsed_PackageVersion = Shared_CargoTomlEntry | undefined;

export type Shared_CargoManifestParsed_PackageVersionInherited = boolean;

export type Shared_CargoManifestParsed_WorkspacePackageVersion = Shared_CargoTomlEntry | undefined;

export type Shared_CargoManifestParsed_Members = string[];

export type Shared_CargoManifestParsed_Excludes = string[];

export type Shared_CargoManifestParsed_Dependencies = Shared_CargoManifestDependency[];

export type Shared_CargoManifestParsed_HasOverrides = boolean;

export type Shared_CargoManifestParsed = {
  hasWorkspace: Shared_CargoManifestParsed_HasWorkspace;
  hasPackage: Shared_CargoManifestParsed_HasPackage;
  packageName: Shared_CargoManifestParsed_PackageName;
  packageVersion: Shared_CargoManifestParsed_PackageVersion;
  packageVersionInherited: Shared_CargoManifestParsed_PackageVersionInherited;
  workspacePackageVersion: Shared_CargoManifestParsed_WorkspacePackageVersion;
  members: Shared_CargoManifestParsed_Members;
  excludes: Shared_CargoManifestParsed_Excludes;
  dependencies: Shared_CargoManifestParsed_Dependencies;
  hasOverrides: Shared_CargoManifestParsed_HasOverrides;
};

/**
 * Shared - Cargo Workspace Crates.
 *
 * @since 0.60.0
 */
export type Shared_CargoWorkspaceCrates_CrateNames = string[];

export type Shared_CargoWorkspaceCrates_ManagedDirectories = string[];

export type Shared_CargoWorkspaceCrates_ExternalDirectories = string[];

export type Shared_CargoWorkspaceCrates = {
  crateNames: Shared_CargoWorkspaceCrates_CrateNames;
  managedDirectories: Shared_CargoWorkspaceCrates_ManagedDirectories;
  externalDirectories: Shared_CargoWorkspaceCrates_ExternalDirectories;
};

/**
 * Shared - Cargo External Crates.
 *
 * @since 0.60.0
 */
export type Shared_CargoExternalCrates_Versions = Map<string, (string | undefined)[]>;

export type Shared_CargoExternalCrates_IsComplete = boolean;

export type Shared_CargoExternalCrates = {
  versions: Shared_CargoExternalCrates_Versions;
  isComplete: Shared_CargoExternalCrates_IsComplete;
};

/**
 * Shared - Native Version File.
 *
 * @since 0.60.0
 */
export type Shared_NativeVersionFile_Path = string;

export type Shared_NativeVersionFile_Content = string;

export type Shared_NativeVersionFile_Platform = 'android' | 'apple';

export type Shared_NativeVersionFile_IsXcodeGen = boolean;

export type Shared_NativeVersionFile_Versions = string[];

export type Shared_NativeVersionFile_Builds = string[];

export type Shared_NativeVersionFile = {
  path: Shared_NativeVersionFile_Path;
  content: Shared_NativeVersionFile_Content;
  platform: Shared_NativeVersionFile_Platform;
  isXcodeGen: Shared_NativeVersionFile_IsXcodeGen;
  versions: Shared_NativeVersionFile_Versions;
  builds: Shared_NativeVersionFile_Builds;
};

export type Shared_NativeVersionFiles = Shared_NativeVersionFile[];

/**
 * Shared - Native Version Assignment.
 *
 * @since 0.60.0
 */
export type Shared_NativeVersionAssignment_Start = number;

export type Shared_NativeVersionAssignment_End = number;

export type Shared_NativeVersionAssignment_Value = string;

export type Shared_NativeVersionAssignment_Quote = string;

export type Shared_NativeVersionAssignment = {
  start: Shared_NativeVersionAssignment_Start;
  end: Shared_NativeVersionAssignment_End;
  value: Shared_NativeVersionAssignment_Value;
  quote: Shared_NativeVersionAssignment_Quote;
};

export type Shared_NativeVersionAssignments = Shared_NativeVersionAssignment[];

/**
 * Shared - Native Version Strict Scan.
 *
 * @since 0.60.0
 */
export type Shared_NativeVersionStrictScan_Assignments = Shared_NativeVersionAssignments;

export type Shared_NativeVersionStrictScan_Refusal = string | undefined;

export type Shared_NativeVersionStrictScan = {
  assignments: Shared_NativeVersionStrictScan_Assignments;
  refusal: Shared_NativeVersionStrictScan_Refusal;
};

/**
 * Shared - Native Version Line.
 *
 * @since 0.60.0
 */
export type Shared_NativeVersionLine_Text = string;

export type Shared_NativeVersionLine_Start = number;

export type Shared_NativeVersionLine_Number = number;

export type Shared_NativeVersionLine = {
  text: Shared_NativeVersionLine_Text;
  start: Shared_NativeVersionLine_Start;
  number: Shared_NativeVersionLine_Number;
};

/**
 * Shared - Native Version Mask.
 *
 * @since 0.60.0
 */
export type Shared_NativeVersionMask_Text = string;

export type Shared_NativeVersionMask_Code = string;

export type Shared_NativeVersionMask_IsComplete = boolean;

export type Shared_NativeVersionMask = {
  text: Shared_NativeVersionMask_Text;
  code: Shared_NativeVersionMask_Code;
  isComplete: Shared_NativeVersionMask_IsComplete;
};

/**
 * Shared - Native Version Status.
 *
 * @since 0.70.1
 */
export type Shared_NativeVersionStatus = 'matches' | 'behind' | 'test-build' | 'beyond-test-build';

/**
 * Shared - Cargo Manifest Edit.
 *
 * @since 0.60.0
 */
export type Shared_CargoManifestEdit_Start = number;

export type Shared_CargoManifestEdit_End = number;

export type Shared_CargoManifestEdit_Text = string;

export type Shared_CargoManifestEdit = {
  start: Shared_CargoManifestEdit_Start;
  end: Shared_CargoManifestEdit_End;
  text: Shared_CargoManifestEdit_Text;
};

export type Shared_CargoManifestEdits = Shared_CargoManifestEdit[];

/**
 * Shared - Cargo Manifest Plan.
 *
 * @since 0.60.0
 */
export type Shared_CargoManifestPlan_ManifestPath = string;

export type Shared_CargoManifestPlan_CurrentVersion = string;

export type Shared_CargoManifestPlan_NewVersion = string;

export type Shared_CargoManifestPlan_CrateName = string;

export type Shared_CargoManifestPlan_CrateNames = Shared_CargoManifestPlan_CrateName[];

export type Shared_CargoManifestPlan_StaleLockEntries = string[];

export type Shared_CargoManifestPlan_Write_Path = string;

export type Shared_CargoManifestPlan_Write_Content = string;

export type Shared_CargoManifestPlan_Write = {
  path: Shared_CargoManifestPlan_Write_Path;
  content: Shared_CargoManifestPlan_Write_Content;
};

export type Shared_CargoManifestPlan_Writes = Shared_CargoManifestPlan_Write[];

export type Shared_CargoManifestPlan = {
  manifestPath: Shared_CargoManifestPlan_ManifestPath;
  currentVersion: Shared_CargoManifestPlan_CurrentVersion;
  newVersion: Shared_CargoManifestPlan_NewVersion;
  crateNames: Shared_CargoManifestPlan_CrateNames;
  staleLockEntries: Shared_CargoManifestPlan_StaleLockEntries;
  writes: Shared_CargoManifestPlan_Writes;
};

/**
 * Shared - Blueprint Store Name Rules.
 *
 * @since 0.70.0
 */
export type Shared_BlueprintStoreNameRules_Required = string[];

export type Shared_BlueprintStoreNameRules_Optional = string[];

export type Shared_BlueprintStoreNameRules = {
  required: Shared_BlueprintStoreNameRules_Required;
  optional: Shared_BlueprintStoreNameRules_Optional;
};

/**
 * Shared - Blueprint Store Name Source.
 *
 * @since 0.70.0
 */
export type Shared_BlueprintStoreNameSource_Variables = Shared_WorkflowTemplateVariables;

export type Shared_BlueprintStoreNameSource_Settings = Shared_NovaConfigWorkflow_With;

export type Shared_BlueprintStoreNameSource = {
  variables: Shared_BlueprintStoreNameSource_Variables;
  settings: Shared_BlueprintStoreNameSource_Settings;
};
