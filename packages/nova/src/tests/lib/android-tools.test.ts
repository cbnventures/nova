import {
  deepStrictEqual,
  rejects,
  strictEqual,
  throws,
} from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  describe,
  it,
  vi,
} from 'vitest';

import { Runner as LibAndroidTools } from '../../lib/android-tools.js';

import type {
  Tests_Lib_AndroidTools_FakeExecution_ExitCode,
  Tests_Lib_AndroidTools_FakeExecution_Returns,
  Tests_Lib_AndroidTools_FakeExecution_Stderr,
  Tests_Lib_AndroidTools_FakeExecution_Stdout,
  Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_FailsWhenGradleFails_WorkspaceDirectory,
  Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_BundlePath,
  Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_CommandArguments,
  Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_ExecuteCall,
  Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_ExecuteSpy,
  Tests_Lib_AndroidTools_LibAndroidToolsExecute_CapturesOutputAndExitCodeFromAChildProcess_Execution,
  Tests_Lib_AndroidTools_LibAndroidToolsExecute_PassesExtraEnvironmentValuesToTheChild_Execution,
  Tests_Lib_AndroidTools_LibAndroidToolsExecute_RejectsWhenTheCommandCannotStart_MissingCommand,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAFullySignedBundleWithASelfSignedUploadKey_JarsignerOutput,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAFullySignedBundleWithASelfSignedUploadKey_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_EntryNames,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_JarsignerOutput,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ExplainsABundletoolFailure_ExecuteSpy,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_ExecuteSpy,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_Invocations,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAnInvalidVersionCode_ExecuteSpy,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_ListedOnly,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Outputs,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_WarnedOnly,
  Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReportsAnUnsignedBundle_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_AcceptsEqualsColonAndWhitespaceSeparators_Properties,
  Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_DecodesCharacterEscapesInKeysAndValues_Properties,
  Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_JoinsContinuationLinesAndKeepsEscapedTrailingBackslashes_Properties,
  Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_RejectsAMalformedUnicodeEscape_Content,
  Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_SkipsHashAndExclamationComments_Properties,
  Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_UnescapesAWindowsKeystorePath_Properties,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_FallsBackToTheAccountLevelKeys_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_FallsBackToTheAccountLevelKeys_Sandbox,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_LetsABlankGradlePropertyFallBackToThePlainEnvironmentVariable_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_LetsABlankGradlePropertyFallBackToThePlainEnvironmentVariable_Sandbox,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Sandbox,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Serialized,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_PrefersThePerAppOverrideOverTheAccountLevelKey_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_PrefersThePerAppOverrideOverTheAccountLevelKey_Sandbox,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleProjectEnvironmentVariablesBeforeEveryPropertiesFile_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleProjectEnvironmentVariablesBeforeEveryPropertiesFile_Sandbox,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleUserHomeBeforeProjectPropertiesAndEnvironment_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleUserHomeBeforeProjectPropertiesAndEnvironment_Sandbox,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsProjectPropertiesBeforeEnvironmentVariables_Result,
  Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsProjectPropertiesBeforeEnvironmentVariables_Sandbox,
  Tests_Lib_AndroidTools_LibAndroidToolsUploadSigningPrefix_UpperSnakeCasesTheApplicationIdentifier_Result,
  Tests_Lib_AndroidTools_PrepareSandbox_GradleUserHome,
  Tests_Lib_AndroidTools_PrepareSandbox_ProjectProperties,
  Tests_Lib_AndroidTools_PrepareSandbox_Returns,
  Tests_Lib_AndroidTools_PrepareSandbox_Root,
  Tests_Lib_AndroidTools_PrepareSandbox_UserHomeProperties,
  Tests_Lib_AndroidTools_PrepareSandbox_WorkspaceDirectory,
} from '../../types/tests/lib/android-tools.test.d.ts';

/**
 * Tests - Lib - Android Tools - Fake Execution.
 *
 * Builds the captured result of a stubbed tool invocation so tests never start
 * Gradle, bundletool, or jarsigner.
 *
 * @param {Tests_Lib_AndroidTools_FakeExecution_Stdout}   stdout   - Stdout.
 * @param {Tests_Lib_AndroidTools_FakeExecution_Stderr}   stderr   - Stderr.
 * @param {Tests_Lib_AndroidTools_FakeExecution_ExitCode} exitCode - Exit code.
 *
 * @returns {Tests_Lib_AndroidTools_FakeExecution_Returns}
 *
 * @since 0.59.0
 */
function fakeExecution(stdout: Tests_Lib_AndroidTools_FakeExecution_Stdout, stderr: Tests_Lib_AndroidTools_FakeExecution_Stderr = '', exitCode: Tests_Lib_AndroidTools_FakeExecution_ExitCode = 0): Tests_Lib_AndroidTools_FakeExecution_Returns {
  return Promise.resolve({
    exitCode,
    stderr,
    stdout,
  });
}

/**
 * Tests - Lib - Android Tools - Prepare Sandbox.
 *
 * Creates a temporary Gradle user home and Android workspace with fake
 * gradle.properties files so the real home directory is never read.
 *
 * @param {Tests_Lib_AndroidTools_PrepareSandbox_UserHomeProperties} userHomeProperties - User home properties.
 * @param {Tests_Lib_AndroidTools_PrepareSandbox_ProjectProperties}  projectProperties  - Project properties.
 *
 * @returns {Tests_Lib_AndroidTools_PrepareSandbox_Returns}
 *
 * @since 0.59.0
 */
async function prepareSandbox(userHomeProperties: Tests_Lib_AndroidTools_PrepareSandbox_UserHomeProperties, projectProperties: Tests_Lib_AndroidTools_PrepareSandbox_ProjectProperties): Tests_Lib_AndroidTools_PrepareSandbox_Returns {
  const root: Tests_Lib_AndroidTools_PrepareSandbox_Root = await mkdtemp(join(tmpdir(), 'nova-android-tools-test-'));
  const gradleUserHome: Tests_Lib_AndroidTools_PrepareSandbox_GradleUserHome = join(root, 'gradle-home');
  const workspaceDirectory: Tests_Lib_AndroidTools_PrepareSandbox_WorkspaceDirectory = join(root, 'workspace');

  await mkdir(gradleUserHome, { recursive: true });

  await mkdir(workspaceDirectory, { recursive: true });

  await writeFile(join(gradleUserHome, 'gradle.properties'), [
    '# Fake account-level values.',
    ...userHomeProperties,
    '',
  ].join('\n'), 'utf-8');

  await writeFile(join(workspaceDirectory, 'gradle.properties'), [
    'org.gradle.jvmargs=-Xmx2048m',
    ...projectProperties,
    '',
  ].join('\n'), 'utf-8');

  return {
    gradleUserHome,
    root,
    workspaceDirectory,
  };
}

/**
 * Tests - Lib - Android Tools - Inspect Bundle.
 *
 * @since 0.59.0
 */
describe('LibAndroidTools.inspectBundle', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('reads the manifest values and signature through the adapter', async () => {
    const invocations: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_Invocations = [];
    const executeSpy: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_ExecuteSpy = vi.spyOn(LibAndroidTools, 'execute').mockImplementation((command, commandArguments) => {
      invocations.push([
        command,
        ...commandArguments,
      ].join(' '));

      if (command === 'jarsigner') {
        return fakeExecution('jar verified.\n');
      }

      if (commandArguments.includes('--xpath=/manifest/@package') === true) {
        return fakeExecution('io.cbnventures.fixture\n');
      }

      if (commandArguments.includes('--xpath=/manifest/@android:versionName') === true) {
        return fakeExecution('1.2.3\n');
      }

      return fakeExecution('45\n');
    });
    const result: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReadsTheManifestValuesAndSignatureThroughTheAdapter_Result = await LibAndroidTools.inspectBundle('/tmp/app-release.aab');

    deepStrictEqual(result, {
      applicationId: 'io.cbnventures.fixture',
      signed: true,
      versionCode: 45,
      versionName: '1.2.3',
    });
    strictEqual(executeSpy.mock.calls.length, 4);
    deepStrictEqual(invocations, [
      'bundletool dump manifest --bundle=/tmp/app-release.aab --xpath=/manifest/@package',
      'bundletool dump manifest --bundle=/tmp/app-release.aab --xpath=/manifest/@android:versionName',
      'bundletool dump manifest --bundle=/tmp/app-release.aab --xpath=/manifest/@android:versionCode',
      'jarsigner -verify -strict -verbose /tmp/app-release.aab',
    ]);

    return;
  });

  it('reports an unsigned bundle', async () => {
    vi.spyOn(LibAndroidTools, 'execute').mockImplementation((command, commandArguments) => {
      if (command === 'jarsigner') {
        return fakeExecution('jar is unsigned.\n');
      }

      return fakeExecution((commandArguments.includes('--xpath=/manifest/@android:versionCode') === true) ? '45' : 'value');
    });

    const result: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ReportsAnUnsignedBundle_Result = await LibAndroidTools.inspectBundle('/tmp/app-release.aab');

    strictEqual(result['signed'], false);

    return;
  });

  it('accepts a fully signed bundle with a self-signed upload key', async () => {
    const jarsignerOutput: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAFullySignedBundleWithASelfSignedUploadKey_JarsignerOutput = [
      '         335 Thu Jan 01 00:00:00 UTC 1981 META-INF/MANIFEST.MF',
      '         388 Thu Jan 01 00:00:00 UTC 1981 META-INF/UPLOAD.SF',
      '        1302 Thu Jan 01 00:00:00 UTC 1981 META-INF/UPLOAD.RSA',
      '           0 Thu Jan 01 00:00:00 UTC 1981 base/',
      'sm      1024 Thu Jan 01 00:00:00 UTC 1981 base/manifest/AndroidManifest.xml',
      'sm      4096 Thu Jan 01 00:00:00 UTC 1981 base/dex/classes.dex',
      '',
      '  s = signature was verified ',
      '  m = entry is listed in manifest',
      '  k = at least one certificate was found in keystore',
      '',
      'jar verified, with signer errors.',
      '',
      'Error:',
      'This jar contains entries whose signer certificate is self-signed.',
      '',
    ].join('\n');

    vi.spyOn(LibAndroidTools, 'execute').mockImplementation((command, commandArguments) => {
      if (command === 'jarsigner') {
        return fakeExecution(jarsignerOutput, '', 4);
      }

      return fakeExecution((commandArguments.includes('--xpath=/manifest/@android:versionCode') === true) ? '45' : 'value');
    });

    const result: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAFullySignedBundleWithASelfSignedUploadKey_Result = await LibAndroidTools.inspectBundle('/tmp/app-release.aab');

    strictEqual(result['signed'], true);

    return;
  });

  it('accepts a Gradle-signed bundle that lists JarFile and JarInputStream notices', async () => {
    const entryNames: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_EntryNames = Array.from({ length: 250 }, (_value, index) => `base/res/drawable/image_${String(index)}.png`);
    const jarsignerOutput: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_JarsignerOutput = [
      '           0 Thu Jan 01 00:00:00 UTC 1981 base/',
      ...entryNames.map((entryName) => `sm       512 Thu Jan 01 00:00:00 UTC 1981 ${entryName}`),
      'sm      1024 Thu Jan 01 00:00:00 UTC 1981 base/manifest/AndroidManifest.xml',
      '         335 Thu Jan 01 00:00:00 UTC 1981 META-INF/MANIFEST.MF',
      '         388 Thu Jan 01 00:00:00 UTC 1981 META-INF/CBNVENTU.SF',
      '        1302 Thu Jan 01 00:00:00 UTC 1981 META-INF/CBNVENTU.RSA',
      '',
      '  s = signature was verified ',
      '  m = entry is listed in manifest',
      '  k = at least one certificate was found in keystore',
      '',
      'jar verified.',
      '',
      'Warning: ',
      'This jar contains entries whose certificate chain is invalid. Reason: PKIX path building failed',
      ...entryNames.map((entryName) => `- Entry ${entryName} is signed in JarFile but is not signed in JarInputStream`),
      '',
    ].join('\n');

    vi.spyOn(LibAndroidTools, 'execute').mockImplementation((command, commandArguments) => {
      if (command === 'jarsigner') {
        return fakeExecution(jarsignerOutput, '', 4);
      }

      return fakeExecution((commandArguments.includes('--xpath=/manifest/@android:versionCode') === true) ? '45' : 'value');
    });

    const result: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_AcceptsAGradleSignedBundleThatListsJarFileAndJarInputStreamNotices_Result = await LibAndroidTools.inspectBundle('/tmp/app-release.aab');

    strictEqual(result['signed'], true);

    return;
  });

  it('rejects a partially unsigned bundle', async () => {
    const listedOnly: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_ListedOnly = [
      'sm      1024 Thu Jan 01 00:00:00 UTC 1981 base/manifest/AndroidManifest.xml',
      '          42 Thu Jan 01 00:00:00 UTC 1981 base/assets/injected.txt',
      '',
      'jar verified.',
      '',
    ].join('\n');
    const warnedOnly: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_WarnedOnly = [
      'jar verified, with signer errors.',
      '',
      'Error:',
      'This jar contains unsigned entries which have not been integrity-checked.',
      '',
    ].join('\n');
    const outputs: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Outputs = [
      {
        exitCode: 0,
        text: listedOnly,
      },
      {
        exitCode: 16,
        text: warnedOnly,
      },
      {
        exitCode: 16,
        text: 'jar verified.',
      },
      {
        exitCode: 4,
        text: [
          'sm      1024 Thu Jan 01 00:00:00 UTC 1981 base/manifest/AndroidManifest.xml',
          '',
          'jar verified.',
          '',
          'Warning: ',
          '- Entry base/manifest/AndroidManifest.xml is signed in JarFile but is not signed in JarInputStream',
          'This jar contains unsigned entries which have not been integrity-checked.',
          '',
        ].join('\n'),
      },
      {
        exitCode: 4,
        text: [
          'sm      1024 Thu Jan 01 00:00:00 UTC 1981 base/manifest/AndroidManifest.xml',
          '',
          'jar verified.',
          '',
          'Warning: ',
          '- Entry base/manifest/AndroidManifest.xml is signed in JarFile but is not signed in JarInputStream. This jar contains unsigned entries which have not been integrity-checked.',
          '',
        ].join('\n'),
      },
    ];

    for (const output of outputs) {
      vi.spyOn(LibAndroidTools, 'execute').mockImplementation((command, commandArguments) => {
        if (command === 'jarsigner') {
          return fakeExecution(output['text'], '', output['exitCode']);
        }

        return fakeExecution((commandArguments.includes('--xpath=/manifest/@android:versionCode') === true) ? '45' : 'value');
      });

      const result: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAPartiallyUnsignedBundle_Result = await LibAndroidTools.inspectBundle('/tmp/app-release.aab');

      strictEqual(result['signed'], false, output['text']);
    }

    return;
  });

  it('rejects an invalid version code', async () => {
    const executeSpy: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_RejectsAnInvalidVersionCode_ExecuteSpy = vi.spyOn(LibAndroidTools, 'execute').mockImplementation(() => fakeExecution('4.5'));

    await rejects(LibAndroidTools.inspectBundle('/tmp/app-release.aab'), (error) => String(error).includes('invalid versionCode "4.5"'));

    strictEqual(executeSpy.mock.calls.length, 3);

    return;
  });

  it('explains a bundletool failure', async () => {
    const executeSpy: Tests_Lib_AndroidTools_LibAndroidToolsInspectBundle_ExplainsABundletoolFailure_ExecuteSpy = vi.spyOn(LibAndroidTools, 'execute').mockImplementation(() => fakeExecution('', 'Error: File is not a bundle.', 1));

    await rejects(LibAndroidTools.inspectBundle('/tmp/app-release.aab'), (error) => String(error).includes('bundletool could not read /manifest/@package from /tmp/app-release.aab: Error: File is not a bundle.'));

    strictEqual(executeSpy.mock.calls.length, 1);

    return;
  });

  return;
});

/**
 * Tests - Lib - Android Tools - Build Release Bundle.
 *
 * @since 0.59.0
 */
describe('LibAndroidTools.buildReleaseBundle', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('runs the release bundle task through the wrapper', async () => {
    const executeSpy: Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_ExecuteSpy = vi.spyOn(LibAndroidTools, 'execute').mockImplementation(() => fakeExecution(''));
    const bundlePath: Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_BundlePath = await LibAndroidTools.buildReleaseBundle('/tmp/workspace', { IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_PASSWORD: 'fake-store-password' });
    const executeCall: Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_ExecuteCall = executeSpy.mock.calls[0];

    if (executeCall === undefined) {
      throw new Error('Expected one Gradle invocation.');
    }

    const commandArguments: Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_RunsTheReleaseBundleTaskThroughTheWrapper_CommandArguments = executeCall[1];

    strictEqual(bundlePath, join('/tmp/workspace', 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab'));
    deepStrictEqual(commandArguments.slice(-2), [
      ':app:bundleRelease',
      '--no-daemon',
    ]);
    strictEqual(commandArguments.some((argument) => argument.includes('fake-store-password')), false);
    deepStrictEqual(executeCall[2], {
      capture: false,
      cwd: '/tmp/workspace',
      environment: { IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_PASSWORD: 'fake-store-password' },
    });

    return;
  });

  it('fails when Gradle fails', async () => {
    const workspaceDirectory: Tests_Lib_AndroidTools_LibAndroidToolsBuildReleaseBundle_FailsWhenGradleFails_WorkspaceDirectory = '/tmp/workspace';

    vi.spyOn(LibAndroidTools, 'execute').mockImplementation(() => fakeExecution('', '', 1));

    await rejects(LibAndroidTools.buildReleaseBundle(workspaceDirectory), (error) => String(error).includes('Gradle :app:bundleRelease failed with exit code 1.'));

    return;
  });

  return;
});

/**
 * Tests - Lib - Android Tools - Execute.
 *
 * @since 0.59.0
 */
describe('LibAndroidTools.execute', () => {
  it('captures output and exit code from a child process', async () => {
    const execution: Tests_Lib_AndroidTools_LibAndroidToolsExecute_CapturesOutputAndExitCodeFromAChildProcess_Execution = await LibAndroidTools.execute(process.execPath, [
      '-e',
      'process.stdout.write(\'out\'); process.stderr.write(\'err\'); process.exitCode = 3;',
    ], { capture: true });

    deepStrictEqual(execution, {
      exitCode: 3,
      stderr: 'err',
      stdout: 'out',
    });

    return;
  });

  it('passes extra environment values to the child', async () => {
    const execution: Tests_Lib_AndroidTools_LibAndroidToolsExecute_PassesExtraEnvironmentValuesToTheChild_Execution = await LibAndroidTools.execute(process.execPath, [
      '-e',
      'process.stdout.write(String(process.env[\'NOVA_ANDROID_TOOLS_TEST_VALUE\']));',
    ], {
      capture: true,
      environment: { NOVA_ANDROID_TOOLS_TEST_VALUE: 'fake-value' },
    });

    strictEqual(execution['stdout'], 'fake-value');

    return;
  });

  it('rejects when the command cannot start', async () => {
    const missingCommand: Tests_Lib_AndroidTools_LibAndroidToolsExecute_RejectsWhenTheCommandCannotStart_MissingCommand = 'nova-missing-android-tool-for-tests';

    await rejects(LibAndroidTools.execute(missingCommand, [], { capture: true }), (error) => String(error).includes('Unable to start "nova-missing-android-tool-for-tests"'));

    return;
  });

  return;
});

/**
 * Tests - Lib - Android Tools - Parse Gradle Properties.
 *
 * @since 0.59.0
 */
describe('LibAndroidTools.parseGradleProperties', () => {
  it('unescapes a Windows keystore path', () => {
    const properties: Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_UnescapesAWindowsKeystorePath_Properties = LibAndroidTools.parseGradleProperties('ANDROID_UPLOAD_STORE_FILE=C\\:\\\\keys\\\\upload.jks');

    strictEqual(properties.get('ANDROID_UPLOAD_STORE_FILE'), 'C:\\keys\\upload.jks');

    return;
  });

  it('accepts equals, colon, and whitespace separators', () => {
    const properties: Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_AcceptsEqualsColonAndWhitespaceSeparators_Properties = LibAndroidTools.parseGradleProperties([
      'equals=one',
      'colon : two',
      'space three',
      '  \tindented\t=\tfour',
      'emptyKey',
      'spaced = five = six',
    ].join('\n'));

    deepStrictEqual([...properties.entries()], [
      [
        'equals',
        'one',
      ],
      [
        'colon',
        'two',
      ],
      [
        'space',
        'three',
      ],
      [
        'indented',
        'four',
      ],
      [
        'emptyKey',
        '',
      ],
      [
        'spaced',
        'five = six',
      ],
    ]);

    return;
  });

  it('skips hash and exclamation comments', () => {
    const properties: Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_SkipsHashAndExclamationComments_Properties = LibAndroidTools.parseGradleProperties([
      '# ANDROID_UPLOAD_KEY_ALIAS=hash',
      '  ! ANDROID_UPLOAD_KEY_ALIAS=bang',
      '',
      'ANDROID_UPLOAD_KEY_ALIAS=upload',
    ].join('\r\n'));

    deepStrictEqual([...properties.entries()], [[
      'ANDROID_UPLOAD_KEY_ALIAS',
      'upload',
    ]]);

    return;
  });

  it('joins continuation lines and keeps escaped trailing backslashes', () => {
    const properties: Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_JoinsContinuationLinesAndKeepsEscapedTrailingBackslashes_Properties = LibAndroidTools.parseGradleProperties([
      'joined=first \\',
      '    second \\',
      '    # not a comment',
      'folder=C\\:\\\\keys\\\\',
      'next=value',
    ].join('\n'));

    strictEqual(properties.get('joined'), 'first second # not a comment');
    strictEqual(properties.get('folder'), 'C:\\keys\\');
    strictEqual(properties.get('next'), 'value');

    return;
  });

  it('decodes character escapes in keys and values', () => {
    const properties: Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_DecodesCharacterEscapesInKeysAndValues_Properties = LibAndroidTools.parseGradleProperties([
      'a\\=b\\ c=tab\\there\\',
      'nnewline\\u0041\\=\\: ',
    ].join(''));

    deepStrictEqual([...properties.entries()], [[
      'a=b c',
      [
        'tab\there',
        'newlineA=: ',
      ].join('\n'),
    ]]);

    return;
  });

  it('rejects a malformed unicode escape', () => {
    const content: Tests_Lib_AndroidTools_LibAndroidToolsParseGradleProperties_RejectsAMalformedUnicodeEscape_Content = 'key=\\u00G1';

    throws(() => LibAndroidTools.parseGradleProperties(content), (error) => String(error).includes('malformed'));

    return;
  });

  return;
});

/**
 * Tests - Lib - Android Tools - Upload Signing Prefix.
 *
 * @since 0.59.0
 */
describe('LibAndroidTools.uploadSigningPrefix', () => {
  it('upper snake cases the application identifier', () => {
    const result: Tests_Lib_AndroidTools_LibAndroidToolsUploadSigningPrefix_UpperSnakeCasesTheApplicationIdentifier_Result = LibAndroidTools.uploadSigningPrefix('io.cbnventures.my_app');

    strictEqual(result, 'IO_CBNVENTURES_MY_APP');

    return;
  });

  return;
});

/**
 * Tests - Lib - Android Tools - Resolve Upload Signing.
 *
 * @since 0.59.0
 */
describe('LibAndroidTools.resolveUploadSigning', () => {
  it('prefers the per-app override over the account-level key', async () => {
    const sandbox: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_PrefersThePerAppOverrideOverTheAccountLevelKey_Sandbox = await prepareSandbox([
      'ANDROID_UPLOAD_STORE_FILE=/fake/account.jks',
      'ANDROID_UPLOAD_KEY_ALIAS=account',
    ], []);

    try {
      const result: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_PrefersThePerAppOverrideOverTheAccountLevelKey_Result = await LibAndroidTools.resolveUploadSigning('io.cbnventures.fixture', {
        environment: {
          IO_CBNVENTURES_FIXTURE_UPLOAD_KEY_ALIAS: 'fixture',
          IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_FILE: '/fake/fixture.jks',
        },
        gradleUserHome: sandbox['gradleUserHome'],
        workspaceDirectory: sandbox['workspaceDirectory'],
      });

      strictEqual(result['appPrefix'], 'IO_CBNVENTURES_FIXTURE');
      strictEqual(result['storeFile'], '/fake/fixture.jks');
      deepStrictEqual(result['entries'].map((entry) => [
        entry['field'],
        entry['key'],
        entry['origin'],
      ]), [
        [
          'STORE_FILE',
          'IO_CBNVENTURES_FIXTURE_UPLOAD_STORE_FILE',
          'environment',
        ],
        [
          'STORE_PASSWORD',
          undefined,
          undefined,
        ],
        [
          'KEY_ALIAS',
          'IO_CBNVENTURES_FIXTURE_UPLOAD_KEY_ALIAS',
          'environment',
        ],
        [
          'KEY_PASSWORD',
          undefined,
          undefined,
        ],
      ]);
    } finally {
      await rm(sandbox['root'], {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('falls back to the account-level keys', async () => {
    const sandbox: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_FallsBackToTheAccountLevelKeys_Sandbox = await prepareSandbox([
      'ANDROID_UPLOAD_STORE_FILE=/fake/account.jks',
      'ANDROID_UPLOAD_STORE_PASSWORD=fake-store-password',
      'ANDROID_UPLOAD_KEY_ALIAS: upload',
      'ANDROID_UPLOAD_KEY_PASSWORD=fake-key-password',
    ], []);

    try {
      const result: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_FallsBackToTheAccountLevelKeys_Result = await LibAndroidTools.resolveUploadSigning('io.cbnventures.fixture', {
        environment: {},
        gradleUserHome: sandbox['gradleUserHome'],
        workspaceDirectory: sandbox['workspaceDirectory'],
      });

      strictEqual(result['storeFile'], '/fake/account.jks');
      deepStrictEqual(result['entries'].map((entry) => entry['key']), [
        'ANDROID_UPLOAD_STORE_FILE',
        'ANDROID_UPLOAD_STORE_PASSWORD',
        'ANDROID_UPLOAD_KEY_ALIAS',
        'ANDROID_UPLOAD_KEY_PASSWORD',
      ]);
      strictEqual(result['entries'].every((entry) => entry['origin'] === 'gradle-user-home'), true);
    } finally {
      await rm(sandbox['root'], {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('reads Gradle user home before project properties and environment', async () => {
    const sandbox: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleUserHomeBeforeProjectPropertiesAndEnvironment_Sandbox = await prepareSandbox(['ANDROID_UPLOAD_STORE_FILE=/fake/user-home.jks'], ['ANDROID_UPLOAD_STORE_FILE=/fake/project.jks']);

    try {
      const result: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleUserHomeBeforeProjectPropertiesAndEnvironment_Result = await LibAndroidTools.resolveUploadSigning('io.cbnventures.fixture', {
        environment: { ANDROID_UPLOAD_STORE_FILE: '/fake/environment.jks' },
        gradleUserHome: sandbox['gradleUserHome'],
        workspaceDirectory: sandbox['workspaceDirectory'],
      });

      strictEqual(result['storeFile'], '/fake/user-home.jks');
    } finally {
      await rm(sandbox['root'], {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('reads project properties before environment variables', async () => {
    const sandbox: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsProjectPropertiesBeforeEnvironmentVariables_Sandbox = await prepareSandbox([], ['ANDROID_UPLOAD_STORE_FILE=/fake/project.jks']);

    try {
      const result: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsProjectPropertiesBeforeEnvironmentVariables_Result = await LibAndroidTools.resolveUploadSigning('io.cbnventures.fixture', {
        environment: { ANDROID_UPLOAD_STORE_FILE: '/fake/environment.jks' },
        gradleUserHome: sandbox['gradleUserHome'],
        workspaceDirectory: sandbox['workspaceDirectory'],
      });

      strictEqual(result['storeFile'], '/fake/project.jks');
      strictEqual(result['entries'].map((entry) => entry['origin'])[0], 'gradle-project');
    } finally {
      await rm(sandbox['root'], {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('reads Gradle project environment variables before every properties file', async () => {
    const sandbox: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleProjectEnvironmentVariablesBeforeEveryPropertiesFile_Sandbox = await prepareSandbox(['ANDROID_UPLOAD_STORE_FILE=/fake/user-home.jks'], ['ANDROID_UPLOAD_STORE_FILE=/fake/project.jks']);

    try {
      const result: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_ReadsGradleProjectEnvironmentVariablesBeforeEveryPropertiesFile_Result = await LibAndroidTools.resolveUploadSigning('io.cbnventures.fixture', {
        environment: {
          ANDROID_UPLOAD_STORE_FILE: '/fake/environment.jks',
          ORG_GRADLE_PROJECT_ANDROID_UPLOAD_STORE_FILE: '/fake/gradle-environment.jks',
        },
        gradleUserHome: sandbox['gradleUserHome'],
        workspaceDirectory: sandbox['workspaceDirectory'],
      });

      strictEqual(result['storeFile'], '/fake/gradle-environment.jks');
      strictEqual(result['entries'].map((entry) => entry['origin'])[0], 'gradle-environment');
    } finally {
      await rm(sandbox['root'], {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('lets a blank Gradle property fall back to the plain environment variable', async () => {
    const sandbox: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_LetsABlankGradlePropertyFallBackToThePlainEnvironmentVariable_Sandbox = await prepareSandbox(['ANDROID_UPLOAD_STORE_FILE=/fake/user-home.jks'], []);

    try {
      const result: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_LetsABlankGradlePropertyFallBackToThePlainEnvironmentVariable_Result = await LibAndroidTools.resolveUploadSigning('io.cbnventures.fixture', {
        environment: {
          ANDROID_UPLOAD_STORE_FILE: '/fake/environment.jks',
          ORG_GRADLE_PROJECT_ANDROID_UPLOAD_STORE_FILE: ' ',
        },
        gradleUserHome: sandbox['gradleUserHome'],
        workspaceDirectory: sandbox['workspaceDirectory'],
      });

      strictEqual(result['storeFile'], '/fake/environment.jks');
      strictEqual(result['entries'].map((entry) => entry['origin'])[0], 'environment');
    } finally {
      await rm(sandbox['root'], {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('never returns password values', async () => {
    const sandbox: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Sandbox = await prepareSandbox(['ANDROID_UPLOAD_STORE_PASSWORD=fake-secret-store-password'], []);

    try {
      const result: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Result = await LibAndroidTools.resolveUploadSigning('io.cbnventures.fixture', {
        environment: { ANDROID_UPLOAD_KEY_PASSWORD: 'fake-secret-key-password' },
        gradleUserHome: sandbox['gradleUserHome'],
        workspaceDirectory: sandbox['workspaceDirectory'],
      });
      const serialized: Tests_Lib_AndroidTools_LibAndroidToolsResolveUploadSigning_NeverReturnsPasswordValues_Serialized = JSON.stringify(result);

      strictEqual(serialized.includes('fake-secret'), false);
      strictEqual(serialized.includes('ANDROID_UPLOAD_STORE_PASSWORD'), true);
    } finally {
      await rm(sandbox['root'], {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  return;
});
