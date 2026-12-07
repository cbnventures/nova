import type { Runner as ApiGooglePlayConsole } from '../../../api/google-play-console.js';
import type {
  Shared_AndroidBundleInspection,
  Shared_AndroidUploadSigning,
  Shared_AndroidUploadSigningEntry,
  Shared_AndroidUploadSigningOrigin,
  Shared_GooglePlayConsoleBuildOptions,
  Shared_GooglePlayConsoleIntegrationOptions,
  Shared_GooglePlayConsoleReleaseContext,
  Shared_GooglePlayConsoleReleaseNote,
  Shared_GooglePlayConsoleResource,
  Shared_GooglePlayConsoleTrackName,
  Shared_GooglePlayConsoleUploadOptions,
  Shared_GooglePlayConsoleWorkspaceContext,
  Shared_IntegrationAssetFile,
  Shared_IntegrationAssetTarget,
  Shared_IntegrationMetadataTarget,
  Shared_IntegrationWorkspace,
} from '../../shared.d.ts';

/**
 * CLI - Integration - Google Play Console.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_TrackNames = Shared_GooglePlayConsoleTrackName[];

export type Cli_Integration_GooglePlayConsole_SigningOriginLabels = Record<Shared_AndroidUploadSigningOrigin, string>;

/**
 * CLI - Integration - Google Play Console - Active Releases.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Tracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Track = Shared_GooglePlayConsoleTrackName;

export type Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Returns = string[];

export type Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_RemoteTrack = Shared_GooglePlayConsoleResource | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Releases = unknown[];

export type Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Descriptions = string[];

export type Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_ReleaseObject = Shared_GooglePlayConsoleResource;

/**
 * CLI - Integration - Google Play Console - Build.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_Build_Options = Shared_GooglePlayConsoleBuildOptions;

export type Cli_Integration_GooglePlayConsole_Runner_Build_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_Build_Release = Shared_GooglePlayConsoleReleaseContext;

export type Cli_Integration_GooglePlayConsole_Runner_Build_WillBuild = boolean;

export type Cli_Integration_GooglePlayConsole_Runner_Build_Signing = Shared_AndroidUploadSigning | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_Build_Lines = string[];

export type Cli_Integration_GooglePlayConsole_Runner_Build_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_Build_EditId = string;

export type Cli_Integration_GooglePlayConsole_Runner_Build_CheckSummary = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_Build_Tracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_Build_Environment = Record<string, string>;

export type Cli_Integration_GooglePlayConsole_Runner_Build_BundlePath = string;

/**
 * CLI - Integration - Google Play Console - Check Version Code.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Tracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Release = Shared_GooglePlayConsoleReleaseContext;

export type Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Returns = number;

export type Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_VersionCodes = number[];

export type Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_LatestVersionCode = number;

/**
 * CLI - Integration - Google Play Console - Collect Release Notes.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Release = Shared_GooglePlayConsoleReleaseContext;

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Options = Shared_GooglePlayConsoleUploadOptions;

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Returns = Promise<Shared_GooglePlayConsoleReleaseNote[]>;

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Directory = string;

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_CollectedTargets = Shared_IntegrationMetadataTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Locales = string[] | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Targets = Shared_IntegrationMetadataTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_ReleaseNotes = Shared_GooglePlayConsoleReleaseNote[];

export type Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Text = string | undefined;

/**
 * CLI - Integration - Google Play Console - Confirm Active Releases.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Tracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Track = Shared_GooglePlayConsoleTrackName;

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Options = Shared_GooglePlayConsoleUploadOptions;

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_ActiveReleases = string[];

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Summary = string;

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Confirmed = boolean;

/**
 * CLI - Integration - Google Play Console - Confirm Play Check.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_PackageName = string;

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Options = Shared_GooglePlayConsoleBuildOptions | Shared_GooglePlayConsoleUploadOptions;

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Returns = Promise<boolean>;

export type Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Confirmed = boolean;

export type Cli_Integration_GooglePlayConsole_Runner_CreateClient_Context = Shared_GooglePlayConsoleWorkspaceContext;

export type Cli_Integration_GooglePlayConsole_Runner_CreateClient_Returns = ApiGooglePlayConsole;

/**
 * CLI - Integration - Google Play Console - Describe Check.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Tracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Release = Shared_GooglePlayConsoleReleaseContext;

export type Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Returns = string;

export type Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_LatestVersionCode = number;

export type Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_CheckedTrackNames = string[];

export type Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_TrackList = string;

/**
 * CLI - Integration - Google Play Console - Describe Signing.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Signing = Shared_AndroidUploadSigning | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Returns = string[];

/**
 * CLI - Integration - Google Play Console - Describe Track.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Tracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Track = Shared_GooglePlayConsoleTrackName;

export type Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Returns = string;

export type Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_RemoteTrack = Shared_GooglePlayConsoleResource | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Releases = unknown[];

export type Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_ReleaseObject = Shared_GooglePlayConsoleResource;

export type Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Targets = Shared_IntegrationAssetTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Options = Shared_GooglePlayConsoleIntegrationOptions;

export type Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Returns = Shared_IntegrationAssetTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Locales = string[] | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Targets = Shared_IntegrationMetadataTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Options = Shared_GooglePlayConsoleIntegrationOptions;

export type Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Returns = Shared_IntegrationMetadataTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Locales = string[] | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Options = Shared_GooglePlayConsoleIntegrationOptions;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Context = Shared_GooglePlayConsoleWorkspaceContext;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Directory = string;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_CollectedTargets = Shared_IntegrationAssetTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Targets = Shared_IntegrationAssetTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Lines = string[];

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_File = Shared_IntegrationAssetFile | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_FileName = string;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_EditId = string;

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_Options = Shared_GooglePlayConsoleIntegrationOptions;

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_Context = Shared_GooglePlayConsoleWorkspaceContext;

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_Directory = string;

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_CollectedTargets = Shared_IntegrationMetadataTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_Targets = Shared_IntegrationMetadataTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_Lines = string[];

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_Metadata_EditId = string;

/**
 * CLI - Integration - Google Play Console - Prepare Release.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Options = Shared_GooglePlayConsoleBuildOptions;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Returns = Promise<Shared_GooglePlayConsoleReleaseContext>;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Context = Shared_GooglePlayConsoleWorkspaceContext;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_WorkspaceDirectory = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildFile = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_VersionCodeMatch = RegExpExecArray | null;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_VersionNameMatch = RegExpExecArray | null;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_PackageJsonVersion = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_GradleVersionName = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_WorkspaceVersion = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Version = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildNumberText = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildNumber = number;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BundlePath = string;

/**
 * CLI - Integration - Google Play Console - Prepare Upload Signing.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Signing = Shared_AndroidUploadSigning | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_WorkspaceDirectory = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Options = Shared_GooglePlayConsoleBuildOptions;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Returns = Promise<Record<string, string>>;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Environment = Record<string, string>;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFileEntry = Shared_AndroidUploadSigningEntry | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFileKey = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFilePath = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_MissingEntries = Shared_AndroidUploadSigningEntry[];

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_MissingAlias = Shared_AndroidUploadSigningEntry | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Value = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Options = Shared_GooglePlayConsoleIntegrationOptions;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Returns = Promise<Shared_GooglePlayConsoleWorkspaceContext>;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Workspace = Shared_IntegrationWorkspace;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_PackageName = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_BuildFilePath = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_BuildFile = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Lines = string[];

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_ApplicationIdPrefix = string;

export type Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_ApplicationIdLine = string | undefined;

/**
 * CLI - Integration - Google Play Console - Read Package Version.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_WorkspaceDirectory = string;

export type Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_Returns = Promise<string | undefined>;

export type Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_PackageJsonPath = string;

export type Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_Parsed = unknown;

export type Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_EditId = string;

export type Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Target = Shared_IntegrationAssetTarget;

export type Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Returns = Promise<void>;

/**
 * CLI - Integration - Google Play Console - Resolve Track.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Value = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Returns = Shared_GooglePlayConsoleTrackName;

export type Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Track = Shared_GooglePlayConsoleTrackName | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_EditId = string;

export type Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Returns = Promise<boolean>;

export type Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Cause = string;

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_Options = Shared_GooglePlayConsoleIntegrationOptions;

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_Context = Shared_GooglePlayConsoleWorkspaceContext;

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_Directory = string;

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_CollectedTargets = Shared_IntegrationAssetTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_Targets = Shared_IntegrationAssetTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_Lines = string[];

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_Screenshots_EditId = string;

/**
 * CLI - Integration - Google Play Console - Track Version Codes.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Track = Shared_GooglePlayConsoleResource;

export type Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Returns = number[];

export type Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Releases = unknown[];

export type Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_VersionCodes = number[];

export type Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_ReleaseObject = Shared_GooglePlayConsoleResource;

export type Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_ReleaseVersionCodes = unknown[];

export type Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_VersionCode = number;

/**
 * CLI - Integration - Google Play Console - Upload.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_Upload_Options = Shared_GooglePlayConsoleUploadOptions;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_Track = Shared_GooglePlayConsoleTrackName;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_Release = Shared_GooglePlayConsoleReleaseContext;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_ReleaseNotes = Shared_GooglePlayConsoleReleaseNote[];

export type Cli_Integration_GooglePlayConsole_Runner_Upload_Lines = string[];

export type Cli_Integration_GooglePlayConsole_Runner_Upload_PlanClient = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_PlanEditId = string;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_PlanSummary = string | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_PlanTracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_Upload_PlanLatestVersionCode = number;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_PlanActiveReleases = string[];

export type Cli_Integration_GooglePlayConsole_Runner_Upload_PlanLines = string[];

export type Cli_Integration_GooglePlayConsole_Runner_Upload_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_EditId = string;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_Tracks = Shared_GooglePlayConsoleResource[];

export type Cli_Integration_GooglePlayConsole_Runner_Upload_File = Buffer;

export type Cli_Integration_GooglePlayConsole_Runner_Upload_UploadedVersionCode = number;

export type Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Client = ApiGooglePlayConsole;

export type Cli_Integration_GooglePlayConsole_Runner_UploadFiles_EditId = string;

export type Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Target = Shared_IntegrationAssetTarget;

export type Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Index = number;

export type Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_UploadFiles_File = Shared_IntegrationAssetFile | undefined;

export type Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Buffer = Buffer;

export type Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Targets = Shared_IntegrationAssetTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_AllowedTargets = Set<string>;

export type Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_OneFile = boolean;

export type Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Returns = void;

export type Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Targets = Shared_IntegrationMetadataTarget[];

export type Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Returns = void;

/**
 * CLI - Integration - Google Play Console - Verify Bundle.
 *
 * @since 0.59.0
 */
export type Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Release = Shared_GooglePlayConsoleReleaseContext;

export type Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Returns = Promise<void>;

export type Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Inspection = Shared_AndroidBundleInspection;
