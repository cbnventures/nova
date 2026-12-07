import { promises as fs } from 'node:fs';
import { homedir } from 'node:os';
import {
  join,
  resolve,
} from 'node:path';

import { Runner as GooglePlayConsole } from '../../api/google-play-console.js';
import { Runner as LibAndroidTools } from '../../lib/android-tools.js';
import {
  collectAssetTargets,
  collectMetadataTargets,
  confirmPlan,
  confirmPrompt,
  parseCommaSeparated,
  promptSecret,
  reportPlan,
  requireArray,
  requireObject,
  resolveWorkspace,
} from '../../lib/integration.js';
import {
  LIB_REGEX_ANDROID_GRADLE_VERSION_CODE,
  LIB_REGEX_ANDROID_GRADLE_VERSION_NAME,
} from '../../lib/regex.js';
import {
  isPlainObject,
  pathExists,
} from '../../lib/utility.js';
import { Logger } from '../../toolkit/index.js';

import type {
  Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Descriptions,
  Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_ReleaseObject,
  Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Releases,
  Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_RemoteTrack,
  Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Returns,
  Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Track,
  Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Tracks,
  Cli_Integration_GooglePlayConsole_Runner_Build_BundlePath,
  Cli_Integration_GooglePlayConsole_Runner_Build_CheckSummary,
  Cli_Integration_GooglePlayConsole_Runner_Build_Client,
  Cli_Integration_GooglePlayConsole_Runner_Build_EditId,
  Cli_Integration_GooglePlayConsole_Runner_Build_Environment,
  Cli_Integration_GooglePlayConsole_Runner_Build_Lines,
  Cli_Integration_GooglePlayConsole_Runner_Build_Options,
  Cli_Integration_GooglePlayConsole_Runner_Build_Release,
  Cli_Integration_GooglePlayConsole_Runner_Build_Returns,
  Cli_Integration_GooglePlayConsole_Runner_Build_Signing,
  Cli_Integration_GooglePlayConsole_Runner_Build_Tracks,
  Cli_Integration_GooglePlayConsole_Runner_Build_WillBuild,
  Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_LatestVersionCode,
  Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Release,
  Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Returns,
  Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Tracks,
  Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_VersionCodes,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_CollectedTargets,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Directory,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Locales,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Options,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Release,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_ReleaseNotes,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Returns,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Targets,
  Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Text,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_ActiveReleases,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Confirmed,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Options,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Returns,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Summary,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Track,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Tracks,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Confirmed,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Options,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_PackageName,
  Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Returns,
  Cli_Integration_GooglePlayConsole_Runner_CreateClient_Context,
  Cli_Integration_GooglePlayConsole_Runner_CreateClient_Returns,
  Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_CheckedTrackNames,
  Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_LatestVersionCode,
  Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Release,
  Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Returns,
  Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_TrackList,
  Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Tracks,
  Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Returns,
  Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Signing,
  Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_ReleaseObject,
  Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Releases,
  Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_RemoteTrack,
  Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Returns,
  Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Track,
  Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Tracks,
  Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Locales,
  Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Options,
  Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Returns,
  Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Targets,
  Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Locales,
  Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Options,
  Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Returns,
  Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Targets,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Client,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_CollectedTargets,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Context,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Directory,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_EditId,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_File,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_FileName,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Lines,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Options,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Returns,
  Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Targets,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_Client,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_CollectedTargets,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_Context,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_Directory,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_EditId,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_Lines,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_Options,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_Returns,
  Cli_Integration_GooglePlayConsole_Runner_Metadata_Targets,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildFile,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildNumber,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildNumberText,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BundlePath,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Context,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_GradleVersionName,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Options,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_PackageJsonVersion,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Returns,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Version,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_VersionCodeMatch,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_VersionNameMatch,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_WorkspaceDirectory,
  Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_WorkspaceVersion,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Environment,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_MissingAlias,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_MissingEntries,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Options,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Returns,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Signing,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFileEntry,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFileKey,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFilePath,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Value,
  Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_WorkspaceDirectory,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_ApplicationIdLine,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_ApplicationIdPrefix,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_BuildFile,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_BuildFilePath,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Lines,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Options,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_PackageName,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Returns,
  Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Workspace,
  Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_PackageJsonPath,
  Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_Parsed,
  Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_Returns,
  Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_WorkspaceDirectory,
  Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Client,
  Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_EditId,
  Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Returns,
  Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Target,
  Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Returns,
  Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Track,
  Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Value,
  Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Cause,
  Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Client,
  Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_EditId,
  Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Returns,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_Client,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_CollectedTargets,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_Context,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_Directory,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_EditId,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_Lines,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_Options,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_Returns,
  Cli_Integration_GooglePlayConsole_Runner_Screenshots_Targets,
  Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_ReleaseObject,
  Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Releases,
  Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_ReleaseVersionCodes,
  Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Returns,
  Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Track,
  Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_VersionCode,
  Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_VersionCodes,
  Cli_Integration_GooglePlayConsole_Runner_Upload_Client,
  Cli_Integration_GooglePlayConsole_Runner_Upload_EditId,
  Cli_Integration_GooglePlayConsole_Runner_Upload_File,
  Cli_Integration_GooglePlayConsole_Runner_Upload_Lines,
  Cli_Integration_GooglePlayConsole_Runner_Upload_Options,
  Cli_Integration_GooglePlayConsole_Runner_Upload_PlanActiveReleases,
  Cli_Integration_GooglePlayConsole_Runner_Upload_PlanClient,
  Cli_Integration_GooglePlayConsole_Runner_Upload_PlanEditId,
  Cli_Integration_GooglePlayConsole_Runner_Upload_PlanLatestVersionCode,
  Cli_Integration_GooglePlayConsole_Runner_Upload_PlanLines,
  Cli_Integration_GooglePlayConsole_Runner_Upload_PlanSummary,
  Cli_Integration_GooglePlayConsole_Runner_Upload_PlanTracks,
  Cli_Integration_GooglePlayConsole_Runner_Upload_Release,
  Cli_Integration_GooglePlayConsole_Runner_Upload_ReleaseNotes,
  Cli_Integration_GooglePlayConsole_Runner_Upload_Returns,
  Cli_Integration_GooglePlayConsole_Runner_Upload_Track,
  Cli_Integration_GooglePlayConsole_Runner_Upload_Tracks,
  Cli_Integration_GooglePlayConsole_Runner_Upload_UploadedVersionCode,
  Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Buffer,
  Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Client,
  Cli_Integration_GooglePlayConsole_Runner_UploadFiles_EditId,
  Cli_Integration_GooglePlayConsole_Runner_UploadFiles_File,
  Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Index,
  Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Returns,
  Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Target,
  Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_AllowedTargets,
  Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_OneFile,
  Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Returns,
  Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Targets,
  Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Returns,
  Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Targets,
  Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Inspection,
  Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Release,
  Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Returns,
  Cli_Integration_GooglePlayConsole_SigningOriginLabels,
  Cli_Integration_GooglePlayConsole_TrackNames,
} from '../../types/cli/integration/google-play-console.d.ts';

/**
 * CLI - Integration - Google Play Console - Metadata Fields.
 *
 * Restricts listing patches to fields defined by Google's listings resource.
 * Null scaffold placeholders remain local and are never sent to Google Play.
 *
 * @since 0.34.0
 */
const metadataFields = [
  'fullDescription',
  'shortDescription',
  'title',
  'video',
];

/**
 * CLI - Integration - Google Play Console - Screenshot Types.
 *
 * Uses the Android Publisher API's public imageType values without renaming them.
 * Each matching local directory replaces only its corresponding remote target.
 *
 * @since 0.34.0
 */
const screenshotTypes = new Set([
  'phoneScreenshots',
  'sevenInchScreenshots',
  'tenInchScreenshots',
  'tvScreenshots',
  'wearScreenshots',
]);

/**
 * CLI - Integration - Google Play Console - Graphic Asset Types.
 *
 * Preserves Google's official imageType vocabulary for non-screenshot graphics.
 * Every target accepts exactly one local image before replacement begins.
 *
 * @since 0.34.0
 */
const graphicAssetTypes = new Set([
  'featureGraphic',
  'icon',
  'promoGraphic',
  'tvBanner',
]);

/**
 * CLI - Integration - Google Play Console - Track Names.
 *
 * Lists the four standard Google Play tracks that the upload command accepts.
 * Custom closed-testing tracks are intentionally not supported yet.
 *
 * @since 0.59.0
 */
const trackNames: Cli_Integration_GooglePlayConsole_TrackNames = [
  'internal',
  'alpha',
  'beta',
  'production',
];

/**
 * CLI - Integration - Google Play Console - Signing Origin Labels.
 *
 * Names each upload-signing source in plan output so developers can see where a
 * value came from without Nova ever printing the value itself.
 *
 * @since 0.59.0
 */
const signingOriginLabels: Cli_Integration_GooglePlayConsole_SigningOriginLabels = {
  'environment': 'environment variable',
  'gradle-environment': 'ORG_GRADLE_PROJECT_ environment variable',
  'gradle-project': 'project gradle.properties',
  'gradle-user-home': 'Gradle user home gradle.properties',
};

/**
 * CLI - Integration - Google Play Console.
 *
 * Applies local listing and image targets through one transactional Google Play
 * edit authenticated exclusively with Application Default Credentials.
 *
 * @since 0.34.0
 */
export class Runner {
  /**
   * CLI - Integration - Google Play Console - Metadata.
   *
   * Validates every selected locale and commits only explicitly populated fields.
   * Failed mutations abandon the edit before the original error is rethrown.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_Metadata_Options} options - Options.
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_Metadata_Returns}
   *
   * @since 0.34.0
   */
  public static async metadata(options: Cli_Integration_GooglePlayConsole_Runner_Metadata_Options): Cli_Integration_GooglePlayConsole_Runner_Metadata_Returns {
    const context: Cli_Integration_GooglePlayConsole_Runner_Metadata_Context = await Runner.prepareWorkspace(options);
    const directory: Cli_Integration_GooglePlayConsole_Runner_Metadata_Directory = join(process.cwd(), 'assets', 'google-play-console', context['workspace']['name'], 'metadata');
    const collectedTargets: Cli_Integration_GooglePlayConsole_Runner_Metadata_CollectedTargets = await collectMetadataTargets(directory, metadataFields);
    const targets: Cli_Integration_GooglePlayConsole_Runner_Metadata_Targets = Runner.filterMetadataTargets(collectedTargets, options);
    const lines: Cli_Integration_GooglePlayConsole_Runner_Metadata_Lines = targets.map((target) => `${target['locale']}: ${Object.keys(target['attributes']).join(', ')}`);

    Runner.validateMetadataTargets(targets);

    reportPlan(`Update Google Play Console metadata for ${context['packageName']}:`, lines);

    if (await confirmPlan(options['dryRun'] === true, options['nonInteractive'] === true, options['yes'] === true) === false || options['dryRun'] === true) {
      return;
    }

    const client: Cli_Integration_GooglePlayConsole_Runner_Metadata_Client = Runner.createClient(context);
    const editId: Cli_Integration_GooglePlayConsole_Runner_Metadata_EditId = await client.createEdit();

    try {
      await Promise.all(targets.map((target) => client.updateListing(editId, target['locale'], target['attributes'])));

      await client.commitEdit(editId);
    } catch (error) {
      await Runner.rollbackEdit(client, editId);

      throw error;
    }

    Logger.info(`Updated ${targets.length} Google Play listing locale(s).`);

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Screenshots.
   *
   * Replaces selected screenshot types while retaining deterministic filename order.
   * Targets absent from the local asset tree remain unchanged in Google Play.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_Screenshots_Options} options - Options.
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_Screenshots_Returns}
   *
   * @since 0.34.0
   */
  public static async screenshots(options: Cli_Integration_GooglePlayConsole_Runner_Screenshots_Options): Cli_Integration_GooglePlayConsole_Runner_Screenshots_Returns {
    const context: Cli_Integration_GooglePlayConsole_Runner_Screenshots_Context = await Runner.prepareWorkspace(options);
    const directory: Cli_Integration_GooglePlayConsole_Runner_Screenshots_Directory = join(process.cwd(), 'assets', 'google-play-console', context['workspace']['name'], 'screenshots');
    const collectedTargets: Cli_Integration_GooglePlayConsole_Runner_Screenshots_CollectedTargets = await collectAssetTargets(directory, {
      extensions: [
        '.jpeg',
        '.jpg',
        '.png',
      ],
      positioned: true,
    });
    const targets: Cli_Integration_GooglePlayConsole_Runner_Screenshots_Targets = Runner.filterAssetTargets(collectedTargets, options);
    const lines: Cli_Integration_GooglePlayConsole_Runner_Screenshots_Lines = targets.map((target) => `${target['locale']}/${target['target']}: ${target['files'].length} ordered image(s)`);

    Runner.validateAssetTargets(targets, screenshotTypes, false);

    reportPlan(`Replace Google Play Console screenshots for ${context['packageName']}:`, lines);

    if (await confirmPlan(options['dryRun'] === true, options['nonInteractive'] === true, options['yes'] === true) === false || options['dryRun'] === true) {
      return;
    }

    const client: Cli_Integration_GooglePlayConsole_Runner_Screenshots_Client = Runner.createClient(context);
    const editId: Cli_Integration_GooglePlayConsole_Runner_Screenshots_EditId = await client.createEdit();

    try {
      await Promise.all(targets.map((target) => Runner.replaceImages(client, editId, target)));

      await client.commitEdit(editId);
    } catch (error) {
      await Runner.rollbackEdit(client, editId);

      throw error;
    }

    Logger.info(`Updated ${targets.length} Google Play screenshot target(s).`);

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Graphic Assets.
   *
   * Replaces selected official graphic assets while leaving absent targets alone.
   * Each selected target must contain exactly one supported local image.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Options} options - Options.
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Returns}
   *
   * @since 0.34.0
   */
  public static async graphicAssets(options: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Options): Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Returns {
    const context: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Context = await Runner.prepareWorkspace(options);
    const directory: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Directory = join(process.cwd(), 'assets', 'google-play-console', context['workspace']['name'], 'graphic-assets');
    const collectedTargets: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_CollectedTargets = await collectAssetTargets(directory, {
      extensions: [
        '.jpeg',
        '.jpg',
        '.png',
      ],
      positioned: false,
    });
    const targets: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Targets = Runner.filterAssetTargets(collectedTargets, options);
    const lines: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Lines = targets.map((target) => {
      const file: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_File = target['files'][0];
      const fileName: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_FileName = (file === undefined) ? 'missing' : file['fileName'];

      return `${target['locale']}/${target['target']}: ${fileName}`;
    });

    Runner.validateAssetTargets(targets, graphicAssetTypes, true);

    reportPlan(`Replace Google Play Console graphic assets for ${context['packageName']}:`, lines);

    if (await confirmPlan(options['dryRun'] === true, options['nonInteractive'] === true, options['yes'] === true) === false || options['dryRun'] === true) {
      return;
    }

    const client: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_Client = Runner.createClient(context);
    const editId: Cli_Integration_GooglePlayConsole_Runner_GraphicAssets_EditId = await client.createEdit();

    try {
      await Promise.all(targets.map((target) => Runner.replaceImages(client, editId, target)));

      await client.commitEdit(editId);
    } catch (error) {
      await Runner.rollbackEdit(client, editId);

      throw error;
    }

    Logger.info(`Updated ${targets.length} Google Play graphic asset target(s).`);

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Build.
   *
   * Builds a signed release bundle through Gradle, or verifies the one passed with
   * --aab, and confirms its application ID, version name, and version code.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_Build_Options} options - Options.
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_Build_Returns}
   *
   * @since 0.59.0
   */
  public static async build(options: Cli_Integration_GooglePlayConsole_Runner_Build_Options): Cli_Integration_GooglePlayConsole_Runner_Build_Returns {
    let release: Cli_Integration_GooglePlayConsole_Runner_Build_Release = await Runner.prepareRelease(options);
    const willBuild: Cli_Integration_GooglePlayConsole_Runner_Build_WillBuild = options['aab'] === undefined;
    const signing: Cli_Integration_GooglePlayConsole_Runner_Build_Signing = (willBuild === true) ? await LibAndroidTools.resolveUploadSigning(release['packageName'], {
      environment: process.env,
      gradleUserHome: process.env['GRADLE_USER_HOME'] ?? join(homedir(), '.gradle'),
      workspaceDirectory: release['workspace']['absolutePath'],
    }) : undefined;
    const lines: Cli_Integration_GooglePlayConsole_Runner_Build_Lines = [
      `Release name: ${release['releaseName']}`,
      `Expected application ID: ${release['packageName']}`,
      `Expected versionName: ${release['version']}`,
      `Expected versionCode: ${release['buildNumber']}`,
      (willBuild === true) ? `Build: ./gradlew :app:bundleRelease in ${release['workspace']['relativePath']}` : `Verify existing bundle: ${release['bundlePath']}`,
      ...Runner.describeSigning(signing),
      `Bundle: ${release['bundlePath']}`,
    ];

    if (options['plan'] === true) {
      lines.push('Before building, compare versionCode with every Google Play track in a temporary edit (asks first, because opening an edit cancels any edit already open for this app)');
    }

    reportPlan(`Build Google Play release ${release['releaseName']} for ${release['packageName']}:`, lines);

    if (options['dryRun'] === true) {
      return;
    }

    if (options['plan'] === true && await Runner.confirmPlayCheck(release['packageName'], options) === true) {
      const client: Cli_Integration_GooglePlayConsole_Runner_Build_Client = Runner.createClient(release);
      const editId: Cli_Integration_GooglePlayConsole_Runner_Build_EditId = await client.createEdit();

      let checkSummary: Cli_Integration_GooglePlayConsole_Runner_Build_CheckSummary = undefined;

      try {
        const tracks: Cli_Integration_GooglePlayConsole_Runner_Build_Tracks = await client.listTracks(editId);

        checkSummary = Runner.describeCheck(tracks, release);
      } catch (error) {
        await Runner.rollbackEdit(client, editId);

        throw error;
      }

      if (await Runner.rollbackEdit(client, editId) === true) {
        Logger.info(`Play check complete: ${checkSummary}; deleted temporary edit ${editId}; no release was committed.`);
      } else {
        Logger.info(`Play check complete: ${checkSummary}; no release was committed.`);
      }
    }

    if (willBuild === true) {
      if (await confirmPlan(false, options['nonInteractive'] === true, options['yes'] === true) === false) {
        return;
      }

      const environment: Cli_Integration_GooglePlayConsole_Runner_Build_Environment = await Runner.prepareUploadSigning(signing, release['workspace']['absolutePath'], options);
      const bundlePath: Cli_Integration_GooglePlayConsole_Runner_Build_BundlePath = await LibAndroidTools.buildReleaseBundle(release['workspace']['absolutePath'], environment);

      release = {
        ...release,
        bundlePath,
      };
    }

    await Runner.verifyBundle(release);

    Logger.info(`Verified signed bundle ${release['releaseName']}: ${release['bundlePath']}`);

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Upload.
   *
   * Uploads a verified release bundle to one track with localized release notes,
   * validating and committing one edit that is deleted again on any failure.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_Upload_Options} options - Options.
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_Upload_Returns}
   *
   * @since 0.59.0
   */
  public static async upload(options: Cli_Integration_GooglePlayConsole_Runner_Upload_Options): Cli_Integration_GooglePlayConsole_Runner_Upload_Returns {
    const track: Cli_Integration_GooglePlayConsole_Runner_Upload_Track = Runner.resolveTrack(options['track']);
    const release: Cli_Integration_GooglePlayConsole_Runner_Upload_Release = await Runner.prepareRelease(options);
    const releaseNotes: Cli_Integration_GooglePlayConsole_Runner_Upload_ReleaseNotes = await Runner.collectReleaseNotes(release, options);

    if (await pathExists(release['bundlePath']) === false) {
      throw new Error(`Android App Bundle not found: ${release['bundlePath']}. Run "nova integration google-play-console build" or pass --aab.`);
    }

    const lines: Cli_Integration_GooglePlayConsole_Runner_Upload_Lines = [
      `Bundle: ${release['bundlePath']}`,
      `Track: ${track}`,
      `Release name: ${release['releaseName']}`,
      ...releaseNotes.map((releaseNote) => `Release notes ${releaseNote['language']}: ${releaseNote['text'].length} character(s)`),
    ];

    reportPlan(`Upload ${release['releaseName']} to the Google Play ${track} track for ${release['packageName']}:`, lines);

    if (options['dryRun'] === true) {
      return;
    }

    await Runner.verifyBundle(release);

    if (options['plan'] !== true && await confirmPlan(false, options['nonInteractive'] === true, options['yes'] === true) === false) {
      return;
    }

    if (options['plan'] === true) {
      if (await Runner.confirmPlayCheck(release['packageName'], options) === false) {
        Logger.info('Plan complete; nothing was changed.');

        return;
      }

      const planClient: Cli_Integration_GooglePlayConsole_Runner_Upload_PlanClient = Runner.createClient(release);
      const planEditId: Cli_Integration_GooglePlayConsole_Runner_Upload_PlanEditId = await planClient.createEdit();
      let planSummary: Cli_Integration_GooglePlayConsole_Runner_Upload_PlanSummary = undefined;

      try {
        const planTracks: Cli_Integration_GooglePlayConsole_Runner_Upload_PlanTracks = await planClient.listTracks(planEditId);
        const planLatestVersionCode: Cli_Integration_GooglePlayConsole_Runner_Upload_PlanLatestVersionCode = Runner.checkVersionCode(planTracks, release);

        planSummary = Runner.describeCheck(planTracks, release);

        const planActiveReleases: Cli_Integration_GooglePlayConsole_Runner_Upload_PlanActiveReleases = Runner.activeReleases(planTracks, track);
        const planLines: Cli_Integration_GooglePlayConsole_Runner_Upload_PlanLines = [
          `${track} now: ${Runner.describeTrack(planTracks, track)}`,
          `${track} after upload: ${release['releaseName']} [completed]`,
        ];

        if (planActiveReleases.length > 0) {
          planLines.push(`Warning: uploading would replace a release that is still rolling out or halted: ${planActiveReleases.join(', ')}`);
        }

        reportPlan(`Compare with Google Play (latest versionCode ${planLatestVersionCode}):`, planLines);
      } catch (error) {
        await Runner.rollbackEdit(planClient, planEditId);

        throw error;
      }

      if (await Runner.rollbackEdit(planClient, planEditId) === true) {
        Logger.info(`Plan complete: ${planSummary}; deleted temporary edit ${planEditId}; no release was committed.`);
      }

      return;
    }

    const client: Cli_Integration_GooglePlayConsole_Runner_Upload_Client = Runner.createClient(release);
    const editId: Cli_Integration_GooglePlayConsole_Runner_Upload_EditId = await client.createEdit();

    try {
      const tracks: Cli_Integration_GooglePlayConsole_Runner_Upload_Tracks = await client.listTracks(editId);

      Runner.checkVersionCode(tracks, release);

      await Runner.confirmActiveReleases(tracks, track, options);

      const file: Cli_Integration_GooglePlayConsole_Runner_Upload_File = await fs.readFile(release['bundlePath']);
      const uploadedVersionCode: Cli_Integration_GooglePlayConsole_Runner_Upload_UploadedVersionCode = await client.uploadBundle(editId, file);

      if (uploadedVersionCode !== release['buildNumber']) {
        throw new Error(`Google Play processed versionCode ${uploadedVersionCode}, expected ${release['buildNumber']}.`);
      }

      await client.updateTrack(editId, track, {
        name: release['releaseName'],
        releaseNotes,
        status: 'completed',
        versionCodes: [String(release['buildNumber'])],
      });

      await client.validateEdit(editId);

      await client.commitEdit(editId);
    } catch (error) {
      await Runner.rollbackEdit(client, editId);

      throw error;
    }

    Logger.info(`Uploaded ${release['releaseName']} to the Google Play ${track} track.`);

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Prepare Workspace.
   *
   * Resolves an Android workspace and derives its application ID unless the caller
   * provides an explicit package name for an unusual existing project layout.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Returns}
   *
   * @since 0.34.0
   */
  private static async prepareWorkspace(options: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Options): Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Returns {
    const workspace: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Workspace = await resolveWorkspace(options, ['app/build.gradle.kts']);
    let packageName: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_PackageName = options['packageName'];

    if (packageName === undefined) {
      const buildFilePath: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_BuildFilePath = join(workspace['absolutePath'], 'app', 'build.gradle.kts');
      const buildFile: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_BuildFile = await fs.readFile(buildFilePath, 'utf-8');
      const lines: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_Lines = buildFile.replaceAll('\r\n', '\n').split('\n').map((line) => line.trim());
      const applicationIdPrefix: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_ApplicationIdPrefix = 'applicationId = "';
      const applicationIdLine: Cli_Integration_GooglePlayConsole_Runner_PrepareWorkspace_ApplicationIdLine = lines.find((line) => line.startsWith(applicationIdPrefix) && line.endsWith('"'));

      if (applicationIdLine !== undefined) {
        packageName = applicationIdLine.slice(applicationIdPrefix.length, -1);
      }
    }

    if (packageName === undefined || packageName === '') {
      throw new Error('Unable to derive the Google Play package name. Pass --package-name explicitly.');
    }

    return {
      packageName,
      workspace,
    };
  }

  /**
   * CLI - Integration - Google Play Console - Prepare Release.
   *
   * Resolves the expected application ID, version, build number, release name,
   * and bundle path from flags first and the Android workspace files second.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Returns}
   *
   * @since 0.59.0
   */
  private static async prepareRelease(options: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Options): Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Returns {
    if (options['plan'] === true && options['dryRun'] === true) {
      throw new Error('--plan cannot be combined with --dry-run. Use --dry-run for a local-only plan or --plan to compare with Google Play.');
    }

    if (options['planCheckPlay'] === true && options['plan'] !== true) {
      throw new Error('--plan-check-play only applies together with --plan.');
    }

    const context: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Context = await Runner.prepareWorkspace(options);
    const workspaceDirectory: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_WorkspaceDirectory = context['workspace']['absolutePath'];
    const buildFile: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildFile = await fs.readFile(join(workspaceDirectory, 'app', 'build.gradle.kts'), 'utf-8');
    const versionCodeMatch: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_VersionCodeMatch = new RegExp(LIB_REGEX_ANDROID_GRADLE_VERSION_CODE.source, 'm').exec(buildFile);
    const versionNameMatch: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_VersionNameMatch = new RegExp(LIB_REGEX_ANDROID_GRADLE_VERSION_NAME.source, 'm').exec(buildFile);
    const packageJsonVersion: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_PackageJsonVersion = await Runner.readPackageVersion(workspaceDirectory);
    const gradleVersionName: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_GradleVersionName = (versionNameMatch === null) ? undefined : versionNameMatch[3];
    const workspaceVersion: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_WorkspaceVersion = packageJsonVersion ?? gradleVersionName;
    const version: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_Version = options['version'] ?? workspaceVersion;
    const buildNumberText: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildNumberText = options['buildNumber'] ?? ((versionCodeMatch === null) ? undefined : versionCodeMatch[2]);

    if (version === undefined || version === '') {
      throw new Error('Unable to derive the Android release version. Pass --version explicitly.');
    }

    if (buildNumberText === undefined) {
      throw new Error('Unable to derive the Android versionCode from app/build.gradle.kts. Pass --build-number explicitly.');
    }

    const buildNumber: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BuildNumber = Number(buildNumberText);

    if (
      Number.isSafeInteger(buildNumber) === false
      || String(buildNumber) !== buildNumberText
      || buildNumber < 1
      || buildNumber > 2_100_000_000
    ) {
      throw new Error(`Build number "${buildNumberText}" must be a whole number from 1 through 2100000000.`);
    }

    const bundlePath: Cli_Integration_GooglePlayConsole_Runner_PrepareRelease_BundlePath = (options['aab'] !== undefined) ? resolve(process.cwd(), options['aab']) : join(workspaceDirectory, 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab');

    if (bundlePath.toLowerCase().endsWith('.aab') === false) {
      throw new Error(`The bundle must be an Android App Bundle (.aab): ${bundlePath}`);
    }

    return {
      bundlePath,
      buildNumber,
      packageName: context['packageName'],
      releaseName: `v${version} (${buildNumber})`,
      version,
      workspace: context['workspace'],
    };
  }

  /**
   * CLI - Integration - Google Play Console - Read Package Version.
   *
   * Reads the Android workspace's package.json version, which Nova's changelog
   * release flow keeps equal to the Gradle versionName.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_Returns}
   *
   * @since 0.59.0
   */
  private static async readPackageVersion(workspaceDirectory: Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_WorkspaceDirectory): Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_Returns {
    const packageJsonPath: Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_PackageJsonPath = join(workspaceDirectory, 'package.json');

    if (await pathExists(packageJsonPath) === false) {
      return undefined;
    }

    const parsed: Cli_Integration_GooglePlayConsole_Runner_ReadPackageVersion_Parsed = JSON.parse(await fs.readFile(packageJsonPath, 'utf-8'));

    if (isPlainObject(parsed) === false || typeof parsed['version'] !== 'string') {
      return undefined;
    }

    return parsed['version'];
  }

  /**
   * CLI - Integration - Google Play Console - Resolve Track.
   *
   * Accepts only Google Play's four standard tracks and defaults to internal testing,
   * the least visible track, when no track flag is supplied.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Value} value - Value.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Returns}
   *
   * @since 0.59.0
   */
  private static resolveTrack(value: Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Value): Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Returns {
    if (value === undefined) {
      return 'internal';
    }

    const track: Cli_Integration_GooglePlayConsole_Runner_ResolveTrack_Track = trackNames.find((trackName) => trackName === value);

    if (track === undefined) {
      throw new Error(`Unsupported Google Play track "${value}". Use internal, alpha, beta, or production.`);
    }

    return track;
  }

  /**
   * CLI - Integration - Google Play Console - Collect Release Notes.
   *
   * Reads releaseNotes from every selected metadata locale and requires each one,
   * so a release never ships with notes missing for an active locale.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Release} release - Release.
   * @param {Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Returns}
   *
   * @since 0.59.0
   */
  private static async collectReleaseNotes(release: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Release, options: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Options): Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Returns {
    const directory: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Directory = join(process.cwd(), 'assets', 'google-play-console', release['workspace']['name'], 'metadata');
    const collectedTargets: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_CollectedTargets = await collectMetadataTargets(directory, [
      ...metadataFields,
      'releaseNotes',
    ]);
    const locales: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Locales = parseCommaSeparated(options['locales']);
    const targets: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Targets = collectedTargets.filter((target) => locales === undefined || locales.includes(target['locale']));
    const releaseNotes: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_ReleaseNotes = [];

    Runner.validateMetadataTargets(targets);

    for (const locale of locales ?? []) {
      if (targets.some((target) => target['locale'] === locale) === false) {
        throw new Error(`No Google Play metadata file exists for the selected locale "${locale}".`);
      }
    }

    for (const target of targets) {
      const text: Cli_Integration_GooglePlayConsole_Runner_CollectReleaseNotes_Text = target['attributes']['releaseNotes'];

      if (text === undefined || text.trim() === '') {
        throw new Error(`Release notes are missing for ${target['platform']}/${target['locale']}. Add a "releaseNotes" string to ${target['filePath']}.`);
      }

      if (text.length > 500) {
        throw new Error(`Release notes for ${target['locale']} are ${text.length} characters; Google Play allows at most 500.`);
      }

      releaseNotes.push({
        language: target['locale'],
        text,
      });
    }

    return releaseNotes;
  }

  /**
   * CLI - Integration - Google Play Console - Verify Bundle.
   *
   * Inspects the bundle through the Android tools adapter and rejects unsigned
   * bundles or any application ID, versionName, or versionCode mismatch.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Release} release - Release.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Returns}
   *
   * @since 0.59.0
   */
  private static async verifyBundle(release: Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Release): Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Returns {
    if (await pathExists(release['bundlePath']) === false) {
      throw new Error(`Android App Bundle not found: ${release['bundlePath']}`);
    }

    const inspection: Cli_Integration_GooglePlayConsole_Runner_VerifyBundle_Inspection = await LibAndroidTools.inspectBundle(release['bundlePath']);

    if (inspection['signed'] === false) {
      throw new Error(`The bundle is not signed: ${release['bundlePath']}. Configure upload signing and build again.`);
    }

    if (inspection['applicationId'] !== release['packageName']) {
      throw new Error(`The bundle application ID "${inspection['applicationId']}" does not match the package name "${release['packageName']}".`);
    }

    if (inspection['versionName'] !== release['version']) {
      throw new Error(`The bundle versionName "${inspection['versionName']}" does not match the target version "${release['version']}".`);
    }

    if (inspection['versionCode'] !== release['buildNumber']) {
      throw new Error(`The bundle versionCode ${inspection['versionCode']} does not match the build number ${release['buildNumber']}.`);
    }

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Check Version Code.
   *
   * Requires the release versionCode to be strictly higher than every versionCode
   * already present on any Google Play track and returns the latest one found.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Tracks}  tracks  - Tracks.
   * @param {Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Release} release - Release.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Returns}
   *
   * @since 0.59.0
   */
  private static checkVersionCode(tracks: Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Tracks, release: Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Release): Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_Returns {
    const versionCodes: Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_VersionCodes = tracks.flatMap((track) => Runner.trackVersionCodes(track));
    const latestVersionCode: Cli_Integration_GooglePlayConsole_Runner_CheckVersionCode_LatestVersionCode = Math.max(0, ...versionCodes);

    if (release['buildNumber'] <= latestVersionCode) {
      throw new Error(`versionCode ${release['buildNumber']} must be higher than the latest Google Play versionCode ${latestVersionCode}.`);
    }

    return latestVersionCode;
  }

  /**
   * CLI - Integration - Google Play Console - Track Version Codes.
   *
   * Collects the numeric version codes of every release on one Google Play track.
   * Malformed track data fails instead of silently skipping a version code.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Track} track - Track.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Returns}
   *
   * @since 0.59.0
   */
  private static trackVersionCodes(track: Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Track): Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Returns {
    const releases: Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_Releases = (track['releases'] === undefined) ? [] : requireArray(track['releases'], 'Google Play track releases');
    const versionCodes: Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_VersionCodes = [];

    for (const release of releases) {
      const releaseObject: Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_ReleaseObject = requireObject(release, 'Google Play track release');
      const releaseVersionCodes: Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_ReleaseVersionCodes = (releaseObject['versionCodes'] === undefined) ? [] : requireArray(releaseObject['versionCodes'], 'Google Play release versionCodes');

      for (const releaseVersionCode of releaseVersionCodes) {
        const versionCode: Cli_Integration_GooglePlayConsole_Runner_TrackVersionCodes_VersionCode = Number(releaseVersionCode);

        if (Number.isSafeInteger(versionCode) === false) {
          throw new TypeError(`Google Play returned an invalid versionCode: ${String(releaseVersionCode)}.`);
        }

        versionCodes.push(versionCode);
      }
    }

    return versionCodes;
  }

  /**
   * CLI - Integration - Google Play Console - Active Releases.
   *
   * Lists the releases on one track that are still rolling out or halted, which
   * replacing the track's releases would silently end.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Tracks} tracks - Tracks.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Track}  track  - Track.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Returns}
   *
   * @since 0.59.0
   */
  private static activeReleases(tracks: Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Tracks, track: Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Track): Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Returns {
    const remoteTrack: Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_RemoteTrack = tracks.find((item) => item['track'] === track);
    const releases: Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Releases = (remoteTrack === undefined || remoteTrack['releases'] === undefined) ? [] : requireArray(remoteTrack['releases'], 'Google Play track releases');
    const descriptions: Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_Descriptions = [];

    for (const release of releases) {
      const releaseObject: Cli_Integration_GooglePlayConsole_Runner_ActiveReleases_ReleaseObject = requireObject(release, 'Google Play track release');

      if (releaseObject['status'] === 'inProgress' || releaseObject['status'] === 'halted') {
        descriptions.push(`${String(releaseObject['name'] ?? 'unnamed')} [${releaseObject['status']}]`);
      }
    }

    return descriptions;
  }

  /**
   * CLI - Integration - Google Play Console - Confirm Play Check.
   *
   * Opening a Play edit cancels any edit already open for this app,
   * so the --plan check asks first. --plan-check-play counts as consent, and
   * without it --non-interactive skips the check and stays local.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_PackageName} packageName - Package name.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Options}     options     - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Returns}
   *
   * @since 0.59.0
   */
  private static async confirmPlayCheck(packageName: Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_PackageName, options: Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Options): Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Returns {
    if (options['planCheckPlay'] === true) {
      return true;
    }

    if (options['nonInteractive'] === true) {
      Logger.info('Skipped the Google Play versionCode and track check; no edit was opened. Pass --plan-check-play to run it.');

      return false;
    }

    Logger.info(`To compare with Google Play, Nova opens a temporary edit for ${packageName} and deletes it afterwards. Opening it cancels any edit already open for this app, for example one started in Play Console.`);

    const confirmed: Cli_Integration_GooglePlayConsole_Runner_ConfirmPlayCheck_Confirmed = await confirmPrompt('Open a temporary Google Play edit now?');

    if (confirmed !== true) {
      Logger.info('Skipped the Google Play versionCode and track check; no edit was opened.');

      return false;
    }

    return true;
  }

  /**
   * CLI - Integration - Google Play Console - Confirm Active Releases.
   *
   * Refuses to replace a staged or halted rollout unless the developer confirms
   * interactively; non-interactive runs always refuse.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Tracks}  tracks  - Tracks.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Track}   track   - Track.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Returns}
   *
   * @since 0.59.0
   */
  private static async confirmActiveReleases(tracks: Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Tracks, track: Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Track, options: Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Options): Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Returns {
    const activeReleases: Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_ActiveReleases = Runner.activeReleases(tracks, track);

    if (activeReleases.length === 0) {
      return;
    }

    const summary: Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Summary = activeReleases.join(', ');

    if (options['nonInteractive'] === true) {
      throw new Error(`The ${track} track has a release that is still rolling out or halted: ${summary}. Uploading would replace it, so Nova refuses under --non-interactive. Finish or replace that rollout in Google Play Console first.`);
    }

    const confirmed: Cli_Integration_GooglePlayConsole_Runner_ConfirmActiveReleases_Confirmed = await confirmPrompt(`Replace the ${track} release that is still rolling out or halted (${summary})?`);

    if (confirmed !== true) {
      throw new Error(`Upload cancelled; the ${track} release ${summary} was left unchanged.`);
    }

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Describe Check.
   *
   * Runs the strictly-higher versionCode check and summarizes what was compared
   * for the closing plan line, naming every track that was read.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Tracks}  tracks  - Tracks.
   * @param {Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Release} release - Release.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Returns}
   *
   * @since 0.59.0
   */
  private static describeCheck(tracks: Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Tracks, release: Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Release): Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_Returns {
    const latestVersionCode: Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_LatestVersionCode = Runner.checkVersionCode(tracks, release);
    const checkedTrackNames: Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_CheckedTrackNames = tracks.map((remoteTrack) => String(remoteTrack['track']));
    const trackList: Cli_Integration_GooglePlayConsole_Runner_DescribeCheck_TrackList = (checkedTrackNames.length === 0) ? 'no existing tracks' : `the ${checkedTrackNames.join(', ')} track(s)`;

    return `checked versionCode ${release['buildNumber']} against ${trackList} (latest ${latestVersionCode})`;
  }

  /**
   * CLI - Integration - Google Play Console - Describe Track.
   *
   * Summarizes the current releases of one track for the plan report, using the
   * same "name [status]" shape as the release the upload would create.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Tracks} tracks - Tracks.
   * @param {Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Track}  track  - Track.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Returns}
   *
   * @since 0.59.0
   */
  private static describeTrack(tracks: Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Tracks, track: Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Track): Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Returns {
    const remoteTrack: Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_RemoteTrack = tracks.find((item) => item['track'] === track);
    const releases: Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_Releases = (remoteTrack === undefined || remoteTrack['releases'] === undefined) ? [] : requireArray(remoteTrack['releases'], 'Google Play track releases');

    if (releases.length === 0) {
      return 'no releases';
    }

    return releases.map((release) => {
      const releaseObject: Cli_Integration_GooglePlayConsole_Runner_DescribeTrack_ReleaseObject = requireObject(release, 'Google Play track release');

      return `${String(releaseObject['name'] ?? 'unnamed')} [${String(releaseObject['status'] ?? 'unknown')}]`;
    }).join(', ');
  }

  /**
   * CLI - Integration - Google Play Console - Describe Signing.
   *
   * Reports which key and source supply each upload-signing value for the plan.
   * Only key names and sources are printed; values are never read into the report.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Signing} signing - Signing.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Returns}
   *
   * @since 0.59.0
   */
  private static describeSigning(signing: Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Signing): Cli_Integration_GooglePlayConsole_Runner_DescribeSigning_Returns {
    if (signing === undefined) {
      return [];
    }

    if (signing['storeFile'] === undefined) {
      return [`Upload signing: no ${signing['appPrefix']}_UPLOAD_STORE_FILE or ANDROID_UPLOAD_STORE_FILE found; the project's own signing configuration applies`];
    }

    return signing['entries'].map((entry) => {
      if (entry['key'] === undefined || entry['origin'] === undefined) {
        return `Upload signing ${entry['field']}: missing (${entry['keys'].join(' or ')})`;
      }

      return `Upload signing ${entry['field']}: ${entry['key']} from ${signingOriginLabels[entry['origin']]}`;
    });
  }

  /**
   * CLI - Integration - Google Play Console - Prepare Upload Signing.
   *
   * Checks the configured upload keystore and asks for missing passwords with masked
   * input, returning them only as child-process environment values for Gradle.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Signing}            signing            - Signing.
   * @param {Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   * @param {Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Options}            options            - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Returns}
   *
   * @since 0.59.0
   */
  private static async prepareUploadSigning(signing: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Signing, workspaceDirectory: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_WorkspaceDirectory, options: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Options): Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Returns {
    const environment: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Environment = {};

    if (signing === undefined || signing['storeFile'] === undefined) {
      return environment;
    }

    const storeFileEntry: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFileEntry = signing['entries'].find((entry) => entry['field'] === 'STORE_FILE');
    const storeFileKey: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFileKey = (storeFileEntry === undefined) ? 'ANDROID_UPLOAD_STORE_FILE' : String(storeFileEntry['key']);
    const storeFilePath: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_StoreFilePath = (signing['storeFile'].startsWith('~/') === true) ? join(homedir(), signing['storeFile'].slice(2)) : resolve(workspaceDirectory, 'app', signing['storeFile']);

    if (await pathExists(storeFilePath) === false) {
      throw new Error(`The upload keystore configured by ${storeFileKey} does not exist: ${storeFilePath}`);
    }

    const missingEntries: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_MissingEntries = signing['entries'].filter((entry) => entry['key'] === undefined);
    const missingAlias: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_MissingAlias = missingEntries.find((entry) => entry['field'] === 'KEY_ALIAS');

    if (missingAlias !== undefined) {
      throw new Error(`Upload signing is missing its key alias. Set ${missingAlias['keys'].join(' or ')} as a Gradle property or environment variable.`);
    }

    if (missingEntries.length === 0) {
      return environment;
    }

    if (options['nonInteractive'] === true) {
      throw new Error(`Upload signing is missing ${missingEntries.map((entry) => entry['keys'].join(' or ')).join(', and ')}. Set them as Gradle properties or environment variables, or run interactively to be prompted.`);
    }

    for (const missingEntry of missingEntries) {
      const value: Cli_Integration_GooglePlayConsole_Runner_PrepareUploadSigning_Value = await promptSecret(`${missingEntry['keys'][0]}:`);

      if (value === undefined) {
        throw new Error(`Upload signing was cancelled; ${missingEntry['keys'].join(' or ')} is still missing.`);
      }

      Reflect.set(environment, `${signing['appPrefix']}_UPLOAD_${missingEntry['field']}`, value);
    }

    return environment;
  }

  /**
   * CLI - Integration - Google Play Console - Filter Metadata Targets.
   *
   * Applies the optional locale selector without changing target ordering.
   * Empty selections are rejected by the shared validation that follows.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Targets} targets - Targets.
   * @param {Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Returns}
   *
   * @since 0.34.0
   */
  private static filterMetadataTargets(targets: Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Targets, options: Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Options): Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Returns {
    const locales: Cli_Integration_GooglePlayConsole_Runner_FilterMetadataTargets_Locales = parseCommaSeparated(options['locales']);

    return targets.filter((target) => locales === undefined || locales.includes(target['locale']));
  }

  /**
   * CLI - Integration - Google Play Console - Filter Asset Targets.
   *
   * Applies the same locale selection semantics to screenshots and graphic assets.
   * Google Play exposes one Android platform, so no platform filter is required.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Targets} targets - Targets.
   * @param {Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Options} options - Options.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Returns}
   *
   * @since 0.34.0
   */
  private static filterAssetTargets(targets: Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Targets, options: Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Options): Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Returns {
    const locales: Cli_Integration_GooglePlayConsole_Runner_FilterAssetTargets_Locales = parseCommaSeparated(options['locales']);

    return targets.filter((target) => locales === undefined || locales.includes(target['locale']));
  }

  /**
   * CLI - Integration - Google Play Console - Validate Metadata Targets.
   *
   * Enforces the Android-only vendor tree and rejects locale filters with no match.
   * This keeps malformed paths from becoming Google listing mutations.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Targets} targets - Targets.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Returns}
   *
   * @since 0.34.0
   */
  private static validateMetadataTargets(targets: Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Targets): Cli_Integration_GooglePlayConsole_Runner_ValidateMetadataTargets_Returns {
    if (targets.length === 0) {
      throw new Error('The selected Google Play locale filter matched no metadata targets.');
    }

    if (targets.some((target) => target['platform'] !== 'android') === true) {
      throw new Error('Google Play metadata must live under the android platform directory.');
    }

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Validate Asset Targets.
   *
   * Rejects unsupported vendor image types and enforces single-file graphic assets.
   * Existing empty targets are rejected earlier by the shared collector.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Targets}        targets        - Targets.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_AllowedTargets} allowedTargets - Allowed targets.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_OneFile}        oneFile        - One file.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Returns}
   *
   * @since 0.34.0
   */
  private static validateAssetTargets(targets: Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Targets, allowedTargets: Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_AllowedTargets, oneFile: Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_OneFile): Cli_Integration_GooglePlayConsole_Runner_ValidateAssetTargets_Returns {
    if (targets.length === 0) {
      throw new Error('The selected Google Play locale filter matched no asset targets.');
    }

    for (const target of targets) {
      if (target['platform'] !== 'android') {
        throw new Error(`Google Play assets must live under android: ${target['relativePath']}.`);
      }

      if (allowedTargets.has(target['target']) === false) {
        throw new Error(`Unsupported Google Play image type: ${target['target']}.`);
      }

      if (oneFile === true && target['files'].length !== 1) {
        throw new Error(`Google Play graphic assets require exactly one image: ${target['relativePath']}.`);
      }
    }

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Create Client.
   *
   * Instantiates the ADC client only after the developer confirms the local plan.
   * Dry runs therefore never attempt to locate or read Google credentials.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_CreateClient_Context} context - Context.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_CreateClient_Returns}
   *
   * @since 0.34.0
   */
  private static createClient(context: Cli_Integration_GooglePlayConsole_Runner_CreateClient_Context): Cli_Integration_GooglePlayConsole_Runner_CreateClient_Returns {
    return new GooglePlayConsole(context['packageName']);
  }

  /**
   * CLI - Integration - Google Play Console - Rollback Edit.
   *
   * Deletes an uncommitted edit and reports success only once the delete has
   * succeeded. A failed delete is a warning with the edit ID and its cause, so
   * the caller's original error is never masked. Google also expires edits.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Client} client - Client.
   * @param {Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_EditId} editId - Edit id.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Returns}
   *
   * @since 0.34.0
   */
  private static async rollbackEdit(client: Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Client, editId: Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_EditId): Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Returns {
    try {
      await client.deleteEdit(editId);
    } catch (error) {
      const cause: Cli_Integration_GooglePlayConsole_Runner_RollbackEdit_Cause = (error instanceof Error) ? error.message : String(error);

      Logger.warn(`Unable to delete Google Play edit ${editId}: ${cause}. Nothing was committed; Google will expire the edit automatically.`);

      return false;
    }

    Logger.info(`Deleted Google Play edit ${editId}; nothing was committed.`);

    return true;
  }

  /**
   * CLI - Integration - Google Play Console - Replace Images.
   *
   * Deletes one selected vendor image type and uploads its local files in order.
   * Recursive upload avoids concurrent requests changing the visible ordering.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Client} client - Client.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_EditId} editId - Edit id.
   * @param {Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Target} target - Target.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Returns}
   *
   * @since 0.34.0
   */
  private static async replaceImages(client: Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Client, editId: Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_EditId, target: Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Target): Cli_Integration_GooglePlayConsole_Runner_ReplaceImages_Returns {
    await client.deleteImages(editId, target['locale'], target['target']);

    await Runner.uploadFiles(client, editId, target, 0);

    return;
  }

  /**
   * CLI - Integration - Google Play Console - Upload Files.
   *
   * Uploads one file and recurses to the next to preserve developer filename order.
   * The terminal case returns without reading or sending an undefined file.
   *
   * @param {Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Client} client - Client.
   * @param {Cli_Integration_GooglePlayConsole_Runner_UploadFiles_EditId} editId - Edit id.
   * @param {Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Target} target - Target.
   * @param {Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Index}  index  - Index.
   *
   * @private
   *
   * @returns {Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Returns}
   *
   * @since 0.34.0
   */
  private static async uploadFiles(client: Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Client, editId: Cli_Integration_GooglePlayConsole_Runner_UploadFiles_EditId, target: Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Target, index: Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Index): Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Returns {
    const file: Cli_Integration_GooglePlayConsole_Runner_UploadFiles_File = target['files'][index];

    if (file === undefined) {
      return;
    }

    const buffer: Cli_Integration_GooglePlayConsole_Runner_UploadFiles_Buffer = await fs.readFile(file['filePath']);

    await client.uploadImage(editId, target['locale'], target['target'], file['fileName'], buffer);

    await Runner.uploadFiles(client, editId, target, index + 1);

    return;
  }
}
