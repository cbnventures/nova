import {
  deepStrictEqual,
  rejects,
  strictEqual,
} from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  realpath,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';

import { GoogleAuth } from 'google-auth-library';
import prompts from 'prompts';
import {
  afterAll,
  afterEach,
  beforeEach,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as CliGooglePlayConsole } from '../../../cli/integration/google-play-console.js';
import { Runner as LibAndroidTools } from '../../../lib/android-tools.js';
import { Logger } from '../../../toolkit/index.js';

import type {
  Tests_Cli_Integration_GooglePlayConsole_CaptureOutput_Chunks,
  Tests_Cli_Integration_GooglePlayConsole_CaptureOutput_Returns,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_AndroidRoot,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildBuildsThroughTheAdapterAndVerifiesTheSignedBundle_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildDryRunMakesNoSubprocessOrNetworkCalls_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildFailsNonInteractivelyNamingOnlyTheMissingKeys_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Prompt,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Text,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanComparesTheVersionCodeAndDeletesItsEdit_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanComparesTheVersionCodeAndDeletesItsEdit_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanDeletesItsEditWhenListingTracksFails_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanFailsBeforeAnyBuildWhenTheVersionCodeIsTooLow_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanRejectsAVersionCodeThatIsNotStrictlyHigher_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanReportsAFailedCleanupWithoutClaimingTheEditWasDeleted_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanReportsAFailedCleanupWithoutClaimingTheEditWasDeleted_Text,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanShowsSigningKeysAndSourcesWithoutValues_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanShowsSigningKeysAndSourcesWithoutValues_Text,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_BuildEnvironment,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_PromptTypes,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsAnApplicationIdentifierMismatch_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsAnUnsignedBundle_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsTheOptInFlagWithoutPlan_TokenSpy,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesTheBuildNumberFlagInTheReleaseName_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesThePerAppOverrideWithoutPrompting_BuildEnvironment,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesThePerAppOverrideWithoutPrompting_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildVerifiesAnExistingBundleWithoutBuilding_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_DefaultBundlePath,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_GradleUserHome,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_KeystorePath,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_MetadataRoot,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_Options,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_OriginalCwd,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_ProjectRoot,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_SandboxRoot,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_SigningKeys,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenAnyStepAfterCreatingItFails_FailingSteps,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenAnyStepAfterCreatingItFails_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenReadingTheBundleFailsAfterTheEditIsCreated_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDryRunMakesNoAuthenticationNetworkOrSubprocessCalls_TokenSpy,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadLimitsReleaseNotesToTheSelectedLocales_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadLimitsReleaseNotesToTheSelectedLocales_TrackBody,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Text,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanDeletesItsEditWhenTheVersionCodeIsNotHigher_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanReportsAFailedCleanupWithoutASuccessLine_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanReportsAFailedCleanupWithoutASuccessLine_Text,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Text,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_TokenSpy,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRefusesToReplaceAnActiveRolloutInNonInteractiveMode_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnApplicationIdentifierMismatchBeforeAnyRequest_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnInvalidTrack_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnUnsignedBundleBeforeAnyRequest_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAVersionCodeThatIsNotStrictlyHigher_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAVersionNameMismatchBeforeAnyRequest_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsPlanCombinedWithDryRun_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_ConfirmedFake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_DeclinedFake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_Tracks,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_DeleteIndex,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_InfoSpy,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_SuccessIndex,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRequiresReleaseNotesForEverySelectedLocale_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRequiresYesInNonInteractiveMode_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadUploadsTheBundleToTheSelectedTrackAndCommitsTheEdit_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadUploadsTheBundleToTheSelectedTrackAndCommitsTheEdit_TrackBody,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Fake,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Output,
  Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Text,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Body,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Event,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Init,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Options,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Path,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Returns,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_State,
  Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Url,
  Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_Returns,
  Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_VersionCode,
  Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_BundleDirectory,
  Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Inspection,
  Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Returns,
} from '../../../types/tests/cli/integration/google-play-console.test.d.ts';

vi.mock('prompts', () => {
  return {
    default: vi.fn(),
  };
});

/**
 * Tests - CLI - Integration - Google Play Console - Capture Output.
 *
 * Collects everything Nova writes to stdout and stderr during one test so
 * plan lines can be asserted and secrets can be proven absent.
 *
 * @returns {Tests_Cli_Integration_GooglePlayConsole_CaptureOutput_Returns}
 *
 * @since 0.59.0
 */
function captureOutput(): Tests_Cli_Integration_GooglePlayConsole_CaptureOutput_Returns {
  const chunks: Tests_Cli_Integration_GooglePlayConsole_CaptureOutput_Chunks = [];

  vi.spyOn(process.stdout, 'write').mockImplementation((chunk) => {
    chunks.push(stripVTControlCharacters(String(chunk)));

    return true;
  });

  vi.spyOn(process.stderr, 'write').mockImplementation((chunk) => {
    chunks.push(stripVTControlCharacters(String(chunk)));

    return true;
  });

  return chunks;
}

/**
 * Tests - CLI - Integration - Google Play Console - Production Tracks.
 *
 * Builds a fake tracks list whose production track already holds one release,
 * which is what the strictly-higher versionCode check compares against.
 *
 * @param {Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_VersionCode} versionCode - Version code.
 *
 * @returns {Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_Returns}
 *
 * @since 0.59.0
 */
function productionTracks(versionCode: Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_VersionCode): Tests_Cli_Integration_GooglePlayConsole_ProductionTracks_Returns {
  return [
    {
      releases: [],
      track: 'internal',
    },
    {
      releases: [{
        name: `v1.2.2 (${versionCode})`,
        status: 'completed',
        versionCodes: [String(versionCode)],
      }],
      track: 'beta',
    },
    {
      releases: [{
        name: 'v1.0.0 (10)',
        status: 'completed',
        versionCodes: ['10'],
      }],
      track: 'production',
    },
  ];
}

/**
 * Tests - CLI - Integration - Google Play Console - Install Play Fake.
 *
 * Replaces fetch and Application Default Credentials with a local Android
 * Publisher stand-in that records every request and can fail one chosen step.
 *
 * @param {Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Options} options - Options.
 *
 * @returns {Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Returns}
 *
 * @since 0.59.0
 */
function installPlayFake(options: Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Options = {}): Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Returns {
  const state: Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_State = {
    bodies: {},
    events: [],
  };

  vi.spyOn(GoogleAuth.prototype, 'getAccessToken').mockImplementation(async () => 'fake-token');

  vi.spyOn(global, 'fetch').mockImplementation(async (input, requestInit) => {
    const url: Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Url = new URL(String(input));
    const init: Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Init = requestInit ?? {};
    const path: Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Path = url.pathname.replace('/androidpublisher/v3/applications/io.cbnventures.fixture', '');
    const event: Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Event = `${String(init.method)} ${path}`;
    const body: Tests_Cli_Integration_GooglePlayConsole_InstallPlayFake_Body = (typeof init.body === 'string') ? JSON.parse(init.body) : undefined;

    state['events'].push(event);

    Reflect.set(state['bodies'], event, body);

    if (options['failOn'] === event) {
      return new Response('Injected Google Play failure.', { status: 500 });
    }

    if (event === 'DELETE /edits/edit-1') {
      return new Response(null, { status: 204 });
    }

    if (event === 'POST /edits') {
      return Response.json({ id: 'edit-1' });
    }

    if (event === 'GET /edits/edit-1/tracks') {
      return Response.json({ tracks: options['tracks'] ?? productionTracks(44) });
    }

    if (event === 'POST /upload/edits/edit-1/bundles') {
      return Response.json({ versionCode: options['uploadedVersionCode'] ?? 45 });
    }

    return Response.json(body ?? {});
  });

  return state;
}

/**
 * Tests - CLI - Integration - Google Play Console - Stub Android Tools.
 *
 * Replaces every Android tooling call with fakes so no Gradle, bundletool, or
 * jarsigner process can start; the raw execute adapter fails loudly if reached.
 *
 * @param {Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Inspection} inspection - Inspection.
 *
 * @returns {Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Returns}
 *
 * @since 0.59.0
 */
function stubAndroidTools(inspection: Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Inspection = {}): Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_Returns {
  vi.spyOn(LibAndroidTools, 'execute').mockRejectedValue(new Error('Android tools must be stubbed in tests.'));

  vi.spyOn(LibAndroidTools, 'inspectBundle').mockResolvedValue({
    applicationId: 'io.cbnventures.fixture',
    signed: true,
    versionCode: 45,
    versionName: '1.2.3',
    ...inspection,
  });

  vi.spyOn(LibAndroidTools, 'buildReleaseBundle').mockImplementation(async (workspaceDirectory) => {
    const bundleDirectory: Tests_Cli_Integration_GooglePlayConsole_StubAndroidTools_BundleDirectory = join(workspaceDirectory, 'app', 'build', 'outputs', 'bundle', 'release');

    await mkdir(bundleDirectory, { recursive: true });

    await writeFile(join(bundleDirectory, 'app-release.aab'), 'PK fake bundle', 'utf-8');

    return join(bundleDirectory, 'app-release.aab');
  });

  return;
}

/**
 * Tests - CLI - Integration - Google Play Console - CLI Google Play Console.
 *
 * Runs the real build and upload workflows against a temporary Android project,
 * a fake Android Publisher API, and stubbed Android tooling.
 *
 * @since 0.59.0
 */
describe.sequential('CliGooglePlayConsole', async () => {
  const originalCwd: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_OriginalCwd = process.cwd();
  const sandboxRoot: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_SandboxRoot = await realpath(await mkdtemp(join(tmpdir(), 'nova-google-play-console-test-')));
  const projectRoot: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_ProjectRoot = join(sandboxRoot, 'project');
  const androidRoot: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_AndroidRoot = join(projectRoot, 'apps', 'android');
  const metadataRoot: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_MetadataRoot = join(projectRoot, 'assets', 'google-play-console', 'android', 'metadata', 'android');
  const defaultBundlePath: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_DefaultBundlePath = join(androidRoot, 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab');
  const gradleUserHome: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_GradleUserHome = join(sandboxRoot, 'gradle-home');
  const keystorePath: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_KeystorePath = join(sandboxRoot, 'keystores', 'upload.jks');
  const signingKeys: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_SigningKeys = [
    'STORE_FILE',
    'STORE_PASSWORD',
    'KEY_ALIAS',
    'KEY_PASSWORD',
  ].flatMap((field) => [
    `ANDROID_UPLOAD_${field}`,
    `IO_CBNVENTURES_FIXTURE_UPLOAD_${field}`,
    `ORG_GRADLE_PROJECT_ANDROID_UPLOAD_${field}`,
    `ORG_GRADLE_PROJECT_IO_CBNVENTURES_FIXTURE_UPLOAD_${field}`,
  ]);
  const options: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_Options = {
    nonInteractive: true,
    workspace: 'android',
    yes: true,
  };

  await mkdir(join(androidRoot, 'app'), { recursive: true });

  await mkdir(join(sandboxRoot, 'keystores'), { recursive: true });

  await Promise.all([
    writeFile(join(projectRoot, 'package.json'), `${JSON.stringify({
      name: 'google-play-console-fixture',
      private: true,
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(projectRoot, 'nova.config.json'), `${JSON.stringify({
      project: { name: { slug: 'google-play-console-fixture' } },
      workspaces: {
        './apps/android': {
          name: 'google-play-console-fixture-app-android',
          policy: 'trackable',
          role: 'app',
        },
      },
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(androidRoot, 'package.json'), `${JSON.stringify({
      name: 'google-play-console-fixture-app-android',
      private: true,
      version: '1.2.3',
    }, null, 2)}\n`, 'utf-8'),
    writeFile(join(androidRoot, 'app', 'build.gradle.kts'), [
      'android {',
      '  defaultConfig {',
      '    applicationId = "io.cbnventures.fixture"',
      '    versionCode = 45',
      '    versionName = "1.2.3"',
      '  }',
      '}',
      '',
    ].join('\n'), 'utf-8'),
    writeFile(keystorePath, 'fake keystore bytes', 'utf-8'),
  ]);

  process.chdir(projectRoot);

  beforeEach(async () => {
    vi.mocked(prompts).mockReset();

    vi.stubEnv('GRADLE_USER_HOME', gradleUserHome);

    for (const signingKey of signingKeys) {
      vi.stubEnv(signingKey, undefined);
    }

    await mkdir(metadataRoot, { recursive: true });

    await mkdir(gradleUserHome, { recursive: true });

    await mkdir(join(defaultBundlePath, '..'), { recursive: true });

    await Promise.all([
      writeFile(join(metadataRoot, 'de-DE.json'), `${JSON.stringify({ releaseNotes: 'Fehlerbehebungen.' }, null, 2)}\n`, 'utf-8'),
      writeFile(join(metadataRoot, 'en-US.json'), `${JSON.stringify({
        releaseNotes: 'Bug fixes.',
        title: 'Fixture',
      }, null, 2)}\n`, 'utf-8'),
      writeFile(defaultBundlePath, 'PK fake bundle', 'utf-8'),
      writeFile(join(gradleUserHome, 'gradle.properties'), '', 'utf-8'),
    ]);

    return;
  });

  afterEach(async () => {
    vi.restoreAllMocks();

    vi.unstubAllEnvs();

    await Promise.all([
      rm(join(projectRoot, 'assets'), {
        force: true,
        recursive: true,
      }),
      rm(join(androidRoot, 'app', 'build'), {
        force: true,
        recursive: true,
      }),
      rm(gradleUserHome, {
        force: true,
        recursive: true,
      }),
    ]);

    return;
  });

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('upload uploads the bundle to the selected track and commits the edit', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadUploadsTheBundleToTheSelectedTrackAndCommitsTheEdit_Fake = installPlayFake();

    await CliGooglePlayConsole.upload({
      ...options,
      track: 'beta',
    });

    const trackBody: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadUploadsTheBundleToTheSelectedTrackAndCommitsTheEdit_TrackBody = fake['bodies']['PUT /edits/edit-1/tracks/beta'];

    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'POST /upload/edits/edit-1/bundles',
      'PUT /edits/edit-1/tracks/beta',
      'POST /edits/edit-1:validate',
      'POST /edits/edit-1:commit',
    ]);
    deepStrictEqual(trackBody, {
      releases: [{
        name: 'v1.2.3 (45)',
        releaseNotes: [
          {
            language: 'de-DE',
            text: 'Fehlerbehebungen.',
          },
          {
            language: 'en-US',
            text: 'Bug fixes.',
          },
        ],
        status: 'completed',
        versionCodes: ['45'],
      }],
      track: 'beta',
    });

    return;
  });

  it('upload dry run makes no authentication, network, or subprocess calls', async () => {
    stubAndroidTools();

    const tokenSpy: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDryRunMakesNoAuthenticationNetworkOrSubprocessCalls_TokenSpy = vi.spyOn(GoogleAuth.prototype, 'getAccessToken');

    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('Dry runs must not reach the network.'));

    await CliGooglePlayConsole.upload({
      ...options,
      dryRun: true,
      track: 'production',
    });

    strictEqual(tokenSpy.mock.calls.length, 0);
    strictEqual(vi.mocked(fetch).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['execute']).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.length, 0);

    return;
  });

  it('upload plan compares with Google Play without committing', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Output = captureOutput();
    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Fake = installPlayFake();

    await CliGooglePlayConsole.upload({
      nonInteractive: true,
      plan: true,
      planCheckPlay: true,
      track: 'beta',
      workspace: 'android',
    });

    const text: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanComparesWithGooglePlayWithoutCommitting_Text = output.join('');

    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);
    strictEqual(text.includes('beta now: v1.2.2 (44) [completed]'), true);
    strictEqual(text.includes('beta after upload: v1.2.3 (45) [completed]'), true);
    strictEqual(text.includes('latest versionCode 44'), true);
    strictEqual(text.includes('Plan complete: checked versionCode 45 against the internal, beta, production track(s) (latest 44); deleted temporary edit edit-1; no release was committed.'), true);
    strictEqual(text.includes('nothing was changed'), false);

    return;
  });

  it('upload plan deletes its edit when the versionCode is not higher', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanDeletesItsEditWhenTheVersionCodeIsNotHigher_Fake = installPlayFake({ tracks: productionTracks(45) });

    await rejects(CliGooglePlayConsole.upload({
      ...options,
      plan: true,
      planCheckPlay: true,
    }), (error) => String(error).includes('versionCode 45 must be higher than the latest Google Play versionCode 45.'));

    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    return;
  });

  it('upload reports the edit as deleted only after the delete succeeds', async () => {
    stubAndroidTools();

    const infoSpy: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_InfoSpy = vi.spyOn(Logger, 'info');
    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_Output = captureOutput();
    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_Fake = installPlayFake({ tracks: productionTracks(46) });

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('versionCode 45 must be higher than the latest Google Play versionCode 46.'));

    const deleteIndex: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_DeleteIndex = fake['events'].indexOf('DELETE /edits/edit-1');
    const successIndex: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReportsTheEditAsDeletedOnlyAfterTheDeleteSucceeds_SuccessIndex = infoSpy.mock.calls.findIndex((call) => String(call[0]) === 'Deleted Google Play edit edit-1; nothing was committed.');

    strictEqual(deleteIndex >= 0, true);
    strictEqual(successIndex >= 0, true);
    strictEqual(Number(infoSpy.mock.invocationCallOrder[successIndex]) > Number(vi.mocked(fetch).mock.invocationCallOrder[deleteIndex]), true);
    strictEqual(output.join('').includes('Deleted Google Play edit edit-1; nothing was committed.'), true);

    return;
  });

  it('upload warns with the edit identifier when the cleanup delete fails and keeps the original error', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Output = captureOutput();
    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Fake = installPlayFake({
      failOn: 'DELETE /edits/edit-1',
      tracks: productionTracks(46),
    });

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('versionCode 45 must be higher than the latest Google Play versionCode 46.'));

    const text: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadWarnsWithTheEditIdentifierWhenTheCleanupDeleteFailsAndKeepsTheOriginalError_Text = output.join('');

    strictEqual(fake['events'].at(-1), 'DELETE /edits/edit-1');
    strictEqual(text.includes('Unable to delete Google Play edit edit-1: '), true);
    strictEqual(text.includes('Injected Google Play failure.'), true);
    strictEqual(text.includes('Deleted Google Play edit'), false);

    return;
  });

  it('upload plan reports a failed cleanup without a success line', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanReportsAFailedCleanupWithoutASuccessLine_Output = captureOutput();

    installPlayFake({ failOn: 'DELETE /edits/edit-1' });

    await CliGooglePlayConsole.upload({
      ...options,
      plan: true,
      planCheckPlay: true,
    });

    const text: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanReportsAFailedCleanupWithoutASuccessLine_Text = output.join('');

    strictEqual(text.includes('Unable to delete Google Play edit edit-1: '), true);
    strictEqual(text.includes('Deleted Google Play edit'), false);
    strictEqual(text.includes('Plan complete'), false);

    return;
  });

  it('upload plan skips the Google Play check in non-interactive mode without the opt-in flag', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Output = captureOutput();
    const tokenSpy: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_TokenSpy = vi.spyOn(GoogleAuth.prototype, 'getAccessToken');

    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('No request may be sent.'));

    await CliGooglePlayConsole.upload({
      ...options,
      plan: true,
    });

    const text: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Text = output.join('');

    strictEqual(tokenSpy.mock.calls.length, 0);
    strictEqual(vi.mocked(fetch).mock.calls.length, 0);
    strictEqual(vi.mocked(prompts).mock.calls.length, 0);
    strictEqual(text.includes('Skipped the Google Play versionCode and track check; no edit was opened. Pass --plan-check-play to run it.'), true);
    strictEqual(text.includes('Plan complete; nothing was changed.'), true);

    return;
  });

  it('upload rejects a versionCode that is not strictly higher', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAVersionCodeThatIsNotStrictlyHigher_Fake = installPlayFake({ tracks: productionTracks(46) });

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('versionCode 45 must be higher than the latest Google Play versionCode 46.'));

    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    return;
  });

  it('upload deletes the edit when any step after creating it fails', async () => {
    const failingSteps: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenAnyStepAfterCreatingItFails_FailingSteps = [
      'GET /edits/edit-1/tracks',
      'POST /upload/edits/edit-1/bundles',
      'PUT /edits/edit-1/tracks/internal',
      'POST /edits/edit-1:validate',
      'POST /edits/edit-1:commit',
    ];

    for (const failingStep of failingSteps) {
      stubAndroidTools();

      const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenAnyStepAfterCreatingItFails_Fake = installPlayFake({ failOn: failingStep });

      await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('Injected Google Play failure.'));

      strictEqual(fake['events'].at(-1), 'DELETE /edits/edit-1', failingStep);
      strictEqual(fake['events'].includes('POST /edits/edit-1:commit') === false || failingStep === 'POST /edits/edit-1:commit', true, failingStep);
    }

    return;
  });

  it('upload deletes the edit when reading the bundle fails after the edit is created', async () => {
    stubAndroidTools();

    vi.mocked(LibAndroidTools['inspectBundle']).mockImplementation(async () => {
      await rm(defaultBundlePath, { force: true });

      return {
        applicationId: 'io.cbnventures.fixture',
        signed: true,
        versionCode: 45,
        versionName: '1.2.3',
      };
    });

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadDeletesTheEditWhenReadingTheBundleFailsAfterTheEditIsCreated_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('ENOENT'));

    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    return;
  });

  it('upload refuses to replace an active rollout in non-interactive mode', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRefusesToReplaceAnActiveRolloutInNonInteractiveMode_Fake = installPlayFake({
      tracks: [{
        releases: [{
          name: 'v1.2.2 (44)',
          status: 'inProgress',
          userFraction: 0.2,
          versionCodes: ['44'],
        }],
        track: 'production',
      }],
    });

    await rejects(CliGooglePlayConsole.upload({
      ...options,
      track: 'production',
    }), (error) => String(error).includes('The production track has a release that is still rolling out or halted: v1.2.2 (44) [inProgress].'));

    strictEqual(vi.mocked(prompts).mock.calls.length, 0);
    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    return;
  });

  it('upload replaces a halted rollout only after interactive confirmation', async () => {
    const tracks: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_Tracks = [{
      releases: [{
        name: 'v1.2.2 (44)',
        status: 'halted',
        versionCodes: ['44'],
      }],
      track: 'beta',
    }];

    stubAndroidTools();

    vi.mocked(prompts).mockResolvedValue({ confirmed: false });

    const declinedFake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_DeclinedFake = installPlayFake({ tracks });

    await rejects(CliGooglePlayConsole.upload({
      track: 'beta',
      workspace: 'android',
      yes: true,
    }), (error) => String(error).includes('Upload cancelled; the beta release v1.2.2 (44) [halted] was left unchanged.'));

    deepStrictEqual(declinedFake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    vi.mocked(prompts).mockResolvedValue({ confirmed: true });

    const confirmedFake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadReplacesAHaltedRolloutOnlyAfterInteractiveConfirmation_ConfirmedFake = installPlayFake({ tracks });

    await CliGooglePlayConsole.upload({
      track: 'beta',
      workspace: 'android',
      yes: true,
    });

    strictEqual(confirmedFake['events'].at(-1), 'POST /edits/edit-1:commit');
    strictEqual(JSON.stringify(vi.mocked(prompts).mock.calls[0]).includes('"type":"confirm"'), true);

    return;
  });

  it('upload rejects an application identifier mismatch before any request', async () => {
    stubAndroidTools({ applicationId: 'io.cbnventures.other' });

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnApplicationIdentifierMismatchBeforeAnyRequest_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('application ID "io.cbnventures.other" does not match the package name "io.cbnventures.fixture"'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('upload rejects a versionName mismatch before any request', async () => {
    stubAndroidTools({ versionName: '1.2.4' });

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAVersionNameMismatchBeforeAnyRequest_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('versionName "1.2.4" does not match the target version "1.2.3"'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('upload rejects an unsigned bundle before any request', async () => {
    stubAndroidTools({ signed: false });

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnUnsignedBundleBeforeAnyRequest_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('The bundle is not signed'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('upload rejects an invalid track', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsAnInvalidTrack_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.upload({
      ...options,
      track: 'qa',
    }), (error) => String(error).includes('Unsupported Google Play track "qa". Use internal, alpha, beta, or production.'));

    deepStrictEqual(fake['events'], []);
    strictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls.length, 0);

    return;
  });

  it('upload requires release notes for every selected locale', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRequiresReleaseNotesForEverySelectedLocale_Fake = installPlayFake();

    await writeFile(join(metadataRoot, 'fr-FR.json'), `${JSON.stringify({ title: 'Fixture' }, null, 2)}\n`, 'utf-8');

    await rejects(CliGooglePlayConsole.upload(options), (error) => String(error).includes('Release notes are missing for android/fr-FR.'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('upload limits release notes to the selected locales', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadLimitsReleaseNotesToTheSelectedLocales_Fake = installPlayFake();

    await CliGooglePlayConsole.upload({
      ...options,
      locales: 'en-US',
    });

    const trackBody: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadLimitsReleaseNotesToTheSelectedLocales_TrackBody = JSON.stringify(fake['bodies']['PUT /edits/edit-1/tracks/internal']);

    strictEqual(trackBody.includes('"language":"en-US"'), true);
    strictEqual(trackBody.includes('de-DE'), false);

    return;
  });

  it('upload rejects plan combined with dry run', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRejectsPlanCombinedWithDryRun_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.upload({
      ...options,
      dryRun: true,
      plan: true,
    }), (error) => String(error).includes('--plan cannot be combined with --dry-run.'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('upload requires yes in non-interactive mode', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_UploadRequiresYesInNonInteractiveMode_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.upload({
      nonInteractive: true,
      workspace: 'android',
    }), (error) => String(error).includes('Non-interactive mutations require -y or --yes.'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('build builds through the adapter and verifies the signed bundle', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildBuildsThroughTheAdapterAndVerifiesTheSignedBundle_Fake = installPlayFake();

    await rm(defaultBundlePath, { force: true });

    await CliGooglePlayConsole.build(options);

    deepStrictEqual(vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls, [[
      androidRoot,
      {},
    ]]);
    deepStrictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls, [[defaultBundlePath]]);
    deepStrictEqual(fake['events'], []);

    return;
  });

  it('build verifies an existing bundle without building', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildVerifiesAnExistingBundleWithoutBuilding_Fake = installPlayFake();

    await CliGooglePlayConsole.build({
      aab: defaultBundlePath,
      nonInteractive: true,
      workspace: 'android',
    });

    strictEqual(vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.length, 0);
    deepStrictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls, [[defaultBundlePath]]);
    deepStrictEqual(fake['events'], []);

    return;
  });

  it('build dry run makes no subprocess or network calls', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildDryRunMakesNoSubprocessOrNetworkCalls_Fake = installPlayFake();

    await CliGooglePlayConsole.build({
      ...options,
      dryRun: true,
    });

    strictEqual(vi.mocked(LibAndroidTools['execute']).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls.length, 0);
    strictEqual(vi.mocked(GoogleAuth.prototype.getAccessToken).mock.calls.length, 0);
    deepStrictEqual(fake['events'], []);

    return;
  });

  it('build plan asks before opening an edit and finishes locally when declined', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Output = captureOutput();

    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('No request may be sent.'));

    vi.mocked(prompts).mockResolvedValue({ confirmed: false });

    await CliGooglePlayConsole.build({
      aab: defaultBundlePath,
      plan: true,
      workspace: 'android',
    });

    const text: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Text = output.join('');
    const prompt: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanAsksBeforeOpeningAnEditAndFinishesLocallyWhenDeclined_Prompt = JSON.stringify(vi.mocked(prompts).mock.calls[0]);

    strictEqual(vi.mocked(fetch).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls.length, 1);
    strictEqual(prompt.includes('"type":"confirm"'), true);
    strictEqual(prompt.includes('"initial":false'), true);
    strictEqual(text.includes('Opening it cancels any edit already open for this app, for example one started in Play Console.'), true);
    strictEqual(text.includes('Skipped the Google Play versionCode and track check; no edit was opened.'), true);

    return;
  });

  it('build plan skips the Google Play check in non-interactive mode without the opt-in flag', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanSkipsTheGooglePlayCheckInNonInteractiveModeWithoutTheOptInFlag_Output = captureOutput();

    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('No request may be sent.'));

    await CliGooglePlayConsole.build({
      aab: defaultBundlePath,
      nonInteractive: true,
      plan: true,
      workspace: 'android',
    });

    strictEqual(vi.mocked(fetch).mock.calls.length, 0);
    strictEqual(vi.mocked(prompts).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls.length, 1);
    strictEqual(output.join('').includes('Skipped the Google Play versionCode and track check; no edit was opened. Pass --plan-check-play to run it.'), true);

    return;
  });

  it('build rejects the opt-in flag without plan', async () => {
    const tokenSpy: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsTheOptInFlagWithoutPlan_TokenSpy = vi.spyOn(GoogleAuth.prototype, 'getAccessToken');

    await rejects(CliGooglePlayConsole.build({
      ...options,
      planCheckPlay: true,
    }), (error) => String(error).includes('--plan-check-play only applies together with --plan.'));

    strictEqual(tokenSpy.mock.calls.length, 0);

    return;
  });

  it('build plan compares the versionCode and deletes its edit', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanComparesTheVersionCodeAndDeletesItsEdit_Output = captureOutput();
    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanComparesTheVersionCodeAndDeletesItsEdit_Fake = installPlayFake();

    await CliGooglePlayConsole.build({
      aab: defaultBundlePath,
      nonInteractive: true,
      plan: true,
      planCheckPlay: true,
      workspace: 'android',
    });

    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);
    strictEqual(vi.mocked(prompts).mock.calls.length, 0);
    strictEqual(output.join('').includes('Deleted Google Play edit edit-1; nothing was committed.'), true);
    strictEqual(output.join('').includes('Play check complete: checked versionCode 45 against the internal, beta, production track(s) (latest 44); deleted temporary edit edit-1; no release was committed.'), true);
    strictEqual(output.join('').includes('nothing was changed'), false);

    return;
  });

  it('build plan reports a failed cleanup without claiming the edit was deleted', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanReportsAFailedCleanupWithoutClaimingTheEditWasDeleted_Output = captureOutput();

    installPlayFake({ failOn: 'DELETE /edits/edit-1' });

    await CliGooglePlayConsole.build({
      aab: defaultBundlePath,
      nonInteractive: true,
      plan: true,
      planCheckPlay: true,
      workspace: 'android',
    });

    const text: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanReportsAFailedCleanupWithoutClaimingTheEditWasDeleted_Text = output.join('');

    strictEqual(text.includes('Unable to delete Google Play edit edit-1: '), true);
    strictEqual(text.includes('Play check complete: checked versionCode 45 against the internal, beta, production track(s) (latest 44); no release was committed.'), true);
    strictEqual(text.includes('deleted temporary edit'), false);
    strictEqual(text.includes('Deleted Google Play edit'), false);
    strictEqual(text.includes('nothing was changed'), false);

    return;
  });

  it('build plan rejects a versionCode that is not strictly higher', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanRejectsAVersionCodeThatIsNotStrictlyHigher_Fake = installPlayFake({ tracks: productionTracks(45) });

    await rejects(CliGooglePlayConsole.build({
      aab: defaultBundlePath,
      nonInteractive: true,
      plan: true,
      planCheckPlay: true,
      workspace: 'android',
    }), (error) => String(error).includes('must be higher than the latest Google Play versionCode 45'));

    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    return;
  });

  it('build plan fails before any build when the versionCode is too low', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanFailsBeforeAnyBuildWhenTheVersionCodeIsTooLow_Fake = installPlayFake({ tracks: productionTracks(45) });

    await rejects(CliGooglePlayConsole.build({
      ...options,
      plan: true,
      planCheckPlay: true,
    }), (error) => String(error).includes('versionCode 45 must be higher than the latest Google Play versionCode 45.'));

    strictEqual(vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['inspectBundle']).mock.calls.length, 0);
    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    return;
  });

  it('build plan deletes its edit when listing tracks fails', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanDeletesItsEditWhenListingTracksFails_Fake = installPlayFake({ failOn: 'GET /edits/edit-1/tracks' });

    await rejects(CliGooglePlayConsole.build({
      ...options,
      plan: true,
      planCheckPlay: true,
    }), (error) => String(error).includes('Injected Google Play failure.'));

    strictEqual(vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.length, 0);
    deepStrictEqual(fake['events'], [
      'POST /edits',
      'GET /edits/edit-1/tracks',
      'DELETE /edits/edit-1',
    ]);

    return;
  });

  it('build rejects an unsigned bundle', async () => {
    stubAndroidTools({ signed: false });

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsAnUnsignedBundle_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.build(options), (error) => String(error).includes('The bundle is not signed'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('build rejects an application identifier mismatch', async () => {
    stubAndroidTools({ applicationId: 'io.cbnventures.other' });

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildRejectsAnApplicationIdentifierMismatch_Fake = installPlayFake();

    await rejects(CliGooglePlayConsole.build(options), (error) => String(error).includes('does not match the package name "io.cbnventures.fixture"'));

    deepStrictEqual(fake['events'], []);

    return;
  });

  it('build uses the build number flag in the release name', async () => {
    stubAndroidTools({
      versionCode: 46,
      versionName: '2.0.0',
    });

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesTheBuildNumberFlagInTheReleaseName_Output = captureOutput();

    await CliGooglePlayConsole.build({
      ...options,
      buildNumber: '46',
      version: '2.0.0',
    });

    strictEqual(output.join('').includes('Build Google Play release v2.0.0 (46) for io.cbnventures.fixture'), true);

    await rejects(CliGooglePlayConsole.build({
      ...options,
      buildNumber: '4.6',
    }), (error) => String(error).includes('Build number "4.6" must be a whole number'));

    return;
  });

  it('build prompts for missing passwords with masked input', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_Output = captureOutput();

    await writeFile(join(gradleUserHome, 'gradle.properties'), [
      `ANDROID_UPLOAD_STORE_FILE=${keystorePath}`,
      'ANDROID_UPLOAD_KEY_ALIAS=upload',
      '',
    ].join('\n'), 'utf-8');

    vi.mocked(prompts).mockResolvedValue({ value: 'fake-prompted-password' });

    await CliGooglePlayConsole.build({
      workspace: 'android',
      yes: true,
    });

    const promptTypes: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_PromptTypes = vi.mocked(prompts).mock.calls.map((call) => JSON.stringify(call[0]));
    const buildEnvironment: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPromptsForMissingPasswordsWithMaskedInput_BuildEnvironment = vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.map((call) => call[1]);

    deepStrictEqual(promptTypes, [
      JSON.stringify({
        type: 'password',
        name: 'value',
        message: 'IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_PASSWORD:',
      }),
      JSON.stringify({
        type: 'password',
        name: 'value',
        message: 'IO_CBNVENTURES_FIXTURE_UPLOAD_KEY_PASSWORD:',
      }),
    ]);
    deepStrictEqual(buildEnvironment, [{
      IO_CBNVENTURES_FIXTURE_UPLOAD_KEY_PASSWORD: 'fake-prompted-password',
      IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_PASSWORD: 'fake-prompted-password',
    }]);
    strictEqual(output.join('').includes('fake-prompted-password'), false);

    return;
  });

  it('build fails non-interactively naming only the missing keys', async () => {
    stubAndroidTools();

    const fake: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildFailsNonInteractivelyNamingOnlyTheMissingKeys_Fake = installPlayFake();

    await writeFile(join(gradleUserHome, 'gradle.properties'), [
      `ANDROID_UPLOAD_STORE_FILE=${keystorePath}`,
      'ANDROID_UPLOAD_KEY_ALIAS=upload',
      'ANDROID_UPLOAD_KEY_PASSWORD=fake-secret-key-password',
      '',
    ].join('\n'), 'utf-8');

    await rejects(CliGooglePlayConsole.build(options), (error) => (
      String(error).includes('IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_PASSWORD or ANDROID_UPLOAD_STORE_PASSWORD')
      && String(error).includes('KEY_PASSWORD') === false
      && String(error).includes('fake-secret') === false
    ));

    strictEqual(vi.mocked(prompts).mock.calls.length, 0);
    strictEqual(vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.length, 0);
    deepStrictEqual(fake['events'], []);

    return;
  });

  it('build uses the per-app override without prompting', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesThePerAppOverrideWithoutPrompting_Output = captureOutput();

    await writeFile(join(gradleUserHome, 'gradle.properties'), [
      `ANDROID_UPLOAD_STORE_FILE=${join(sandboxRoot, 'missing.jks')}`,
      '',
    ].join('\n'), 'utf-8');

    vi.stubEnv('IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_FILE', keystorePath);

    vi.stubEnv('IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_PASSWORD', 'fake-secret-store-password');

    vi.stubEnv('IO_CBNVENTURES_FIXTURE_UPLOAD_KEY_ALIAS', 'fixture');

    vi.stubEnv('IO_CBNVENTURES_FIXTURE_UPLOAD_KEY_PASSWORD', 'fake-secret-key-password');

    await CliGooglePlayConsole.build(options);

    const buildEnvironment: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildUsesThePerAppOverrideWithoutPrompting_BuildEnvironment = vi.mocked(LibAndroidTools['buildReleaseBundle']).mock.calls.map((call) => call[1]);

    deepStrictEqual(buildEnvironment, [{}]);
    strictEqual(vi.mocked(prompts).mock.calls.length, 0);
    strictEqual(output.join('').includes('Upload signing STORE_FILE: IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_FILE from environment variable'), true);
    strictEqual(output.join('').includes('fake-secret'), false);

    return;
  });

  it('build plan shows signing keys and sources without values', async () => {
    stubAndroidTools();

    const output: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanShowsSigningKeysAndSourcesWithoutValues_Output = captureOutput();

    await writeFile(join(gradleUserHome, 'gradle.properties'), [
      `ANDROID_UPLOAD_STORE_FILE=${keystorePath}`,
      'ANDROID_UPLOAD_STORE_PASSWORD=fake-secret-store-password',
      'ANDROID_UPLOAD_KEY_ALIAS=upload',
      '',
    ].join('\n'), 'utf-8');

    await writeFile(join(androidRoot, 'gradle.properties'), 'ANDROID_UPLOAD_KEY_PASSWORD=fake-secret-key-password\n', 'utf-8');

    try {
      await CliGooglePlayConsole.build({
        ...options,
        dryRun: true,
      });
    } finally {
      await rm(join(androidRoot, 'gradle.properties'), { force: true });
    }

    const text: Tests_Cli_Integration_GooglePlayConsole_CliGooglePlayConsole_BuildPlanShowsSigningKeysAndSourcesWithoutValues_Text = output.join('');

    strictEqual(text.includes('Upload signing STORE_PASSWORD: ANDROID_UPLOAD_STORE_PASSWORD from Gradle user home gradle.properties'), true);
    strictEqual(text.includes('Upload signing KEY_PASSWORD: ANDROID_UPLOAD_KEY_PASSWORD from project gradle.properties'), true);
    strictEqual(text.includes('fake-secret'), false);

    return;
  });

  return;
});
