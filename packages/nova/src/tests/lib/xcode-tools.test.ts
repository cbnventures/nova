import {
  deepStrictEqual,
  rejects,
  strictEqual,
} from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  readFile,
  realpath,
  rm,
  symlink,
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

import { Runner as LibXcodeTools } from '../../lib/xcode-tools.js';
import { Logger } from '../../toolkit/index.js';

import type {
  Tests_Lib_XcodeTools_FakeRun_ExitCode,
  Tests_Lib_XcodeTools_FakeRun_OutputTail,
  Tests_Lib_XcodeTools_FakeRun_Returns,
  Tests_Lib_XcodeTools_FakeRun_Stdout,
  Tests_Lib_XcodeTools_FakeSigning,
  Tests_Lib_XcodeTools_LibXcodeToolsArchive_RunsXcodebuildArchiveWithTheReleaseSettingsAndTheTeamKeyPath_RunCall,
  Tests_Lib_XcodeTools_LibXcodeToolsArchive_RunsXcodebuildArchiveWithTheReleaseSettingsAndTheTeamKeyPath_RunSpy,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_ExportOptions,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_ExportPath,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_SandboxRoot,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_OutsideFilePath,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_OutsideRoot,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_RealExportPath,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_SandboxRoot,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_SymlinkedExportPath,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_BinaryPath,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ExportOptions,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ExportPath,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ManageIndex,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_OptionLines,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_RunCall,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_RunSpy,
  Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_SandboxRoot,
  Tests_Lib_XcodeTools_LibXcodeToolsFindExportedBinary_RejectsAnExportFolderWithoutExactlyOneBinary_SandboxRoot,
  Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_ExplainsHowToInstallXcodegenWhenItIsNotOnPath_MissingError,
  Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_QuotesTheXcodegenOutputTailWhenItFails_ExpectedMessage,
  Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_RunsXcodegenGenerateInsideTheWorkspace_RunSpy,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ExtractsOnlyTheAppInfoPlistFromAnIpa_Commands,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ExtractsOnlyTheAppInfoPlistFromAnIpa_Versions,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_ExpandedPath,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_MissingVersions,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_Versions,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_WritePackageInfo,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsTheApplicationPropertiesOfAnArchiveWithPlutil_RunSpy,
  Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsTheApplicationPropertiesOfAnArchiveWithPlutil_Versions,
  Tests_Lib_XcodeTools_LibXcodeToolsRun_CapturesStdoutTheExitCodeAndTheExtraEnvironmentFromAChildProcess_Result,
  Tests_Lib_XcodeTools_LibXcodeToolsRun_KeepsOnlyTheLastFortyLinesAndStreamsEveryLineToTheDebugLog_DebugSpy,
  Tests_Lib_XcodeTools_LibXcodeToolsRun_KeepsOnlyTheLastFortyLinesAndStreamsEveryLineToTheDebugLog_Result,
  Tests_Lib_XcodeTools_LibXcodeToolsRun_RunsTheChildInTheRequestedWorkingDirectory_Result,
  Tests_Lib_XcodeTools_LibXcodeToolsRun_RunsTheChildInTheRequestedWorkingDirectory_WorkingDirectory,
  Tests_Lib_XcodeTools_LibXcodeToolsUploadApp_UploadsWithUploadPackageTheAppRecordAndBothVersions_RunCall,
  Tests_Lib_XcodeTools_LibXcodeToolsUploadApp_UploadsWithUploadPackageTheAppRecordAndBothVersions_RunSpy,
  Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_QuotesTheOutputTailAndTheExitCodeOnFailure_ExpectedMessage,
  Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_ValidatesWithTheTeamKeyAndPointsAltoolAtItsFolder_RunCall,
  Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_ValidatesWithTheTeamKeyAndPointsAltoolAtItsFolder_RunSpy,
} from '../../types/tests/lib/xcode-tools.test.d.ts';

/**
 * Tests - Lib - Xcode Tools - Fake Signing.
 *
 * Holds a fake team key location so adapter tests can check that only the key
 * path, never key contents, reaches xcodebuild and altool.
 *
 * @since 0.59.0
 */
const fakeSigning: Tests_Lib_XcodeTools_FakeSigning = {
  issuerId: 'fake-issuer',
  keyId: 'TESTKEY1',
  keyPath: '/tmp/fixture-keys/AuthKey_TESTKEY1.p8',
};

/**
 * Tests - Lib - Xcode Tools - Fake Run.
 *
 * Resolves one canned subprocess result so adapter tests never start xcodebuild,
 * altool, plutil, unzip, or pkgutil on the developer's machine.
 *
 * @param {Tests_Lib_XcodeTools_FakeRun_Stdout}     stdout     - Stdout.
 * @param {Tests_Lib_XcodeTools_FakeRun_ExitCode}   exitCode   - Exit code.
 * @param {Tests_Lib_XcodeTools_FakeRun_OutputTail} outputTail - Output tail.
 *
 * @returns {Tests_Lib_XcodeTools_FakeRun_Returns}
 *
 * @since 0.59.0
 */
function fakeRun(stdout: Tests_Lib_XcodeTools_FakeRun_Stdout = '', exitCode: Tests_Lib_XcodeTools_FakeRun_ExitCode = 0, outputTail: Tests_Lib_XcodeTools_FakeRun_OutputTail = []): Tests_Lib_XcodeTools_FakeRun_Returns {
  return Promise.resolve({
    exitCode,
    outputTail,
    stdout,
  });
}

/**
 * Tests - Lib - Xcode Tools - Generate Project.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.generateProject', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('runs xcodegen generate inside the workspace', async () => {
    const runSpy: Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_RunsXcodegenGenerateInsideTheWorkspace_RunSpy = vi.spyOn(LibXcodeTools, 'run').mockImplementation(() => fakeRun());

    await LibXcodeTools.generateProject('/tmp/fixture/apps/apple');

    deepStrictEqual(runSpy.mock.calls, [[
      'xcodegen',
      ['generate'],
      {
        captureStdout: false,
        environment: {},
        workingDirectory: '/tmp/fixture/apps/apple',
      },
    ]]);

    return;
  });

  it('explains how to install xcodegen when it is not on path', async () => {
    const missingError: Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_ExplainsHowToInstallXcodegenWhenItIsNotOnPath_MissingError = Object.assign(new Error('spawn xcodegen ENOENT'), { code: 'ENOENT' });

    vi.spyOn(LibXcodeTools, 'run').mockRejectedValue(missingError);

    await rejects(LibXcodeTools.generateProject('/tmp/fixture/apps/apple'), (error) => (
      error instanceof Error
      && error.message.includes('XcodeGen is not installed or not on PATH') === true
      && error.message.includes('brew install xcodegen') === true
    ));

    return;
  });

  it('quotes the xcodegen output tail when it fails', async () => {
    const expectedMessage: Tests_Lib_XcodeTools_LibXcodeToolsGenerateProject_QuotesTheXcodegenOutputTailWhenItFails_ExpectedMessage = [
      'xcodegen generate failed with exit code 1.',
      'Spec validation error: target Fixture has no sources',
    ].join('\n');

    vi.spyOn(LibXcodeTools, 'run').mockImplementation(() => fakeRun('', 1, ['Spec validation error: target Fixture has no sources']));

    await rejects(LibXcodeTools.generateProject('/tmp/fixture/apps/apple'), (error) => (
      error instanceof Error
      && error.message === expectedMessage
    ));

    return;
  });

  return;
});

/**
 * Tests - Lib - Xcode Tools - Archive.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.archive', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('runs xcodebuild archive with the release settings and the team key path', async () => {
    const runSpy: Tests_Lib_XcodeTools_LibXcodeToolsArchive_RunsXcodebuildArchiveWithTheReleaseSettingsAndTheTeamKeyPath_RunSpy = vi.spyOn(LibXcodeTools, 'run').mockImplementation(() => fakeRun());

    await LibXcodeTools.archive({
      archivePath: '/tmp/fixture/Fixture.xcarchive',
      buildNumber: '7',
      destination: 'generic/platform=iOS',
      projectPath: '/tmp/fixture/Fixture.xcodeproj',
      scheme: 'Fixture',
      signing: fakeSigning,
      version: '1.2.3',
    });

    const runCall: Tests_Lib_XcodeTools_LibXcodeToolsArchive_RunsXcodebuildArchiveWithTheReleaseSettingsAndTheTeamKeyPath_RunCall = runSpy.mock.calls[0];

    deepStrictEqual(runCall, [
      'xcodebuild',
      [
        'archive',
        '-project',
        '/tmp/fixture/Fixture.xcodeproj',
        '-scheme',
        'Fixture',
        '-configuration',
        'Release',
        '-destination',
        'generic/platform=iOS',
        '-archivePath',
        '/tmp/fixture/Fixture.xcarchive',
        '-allowProvisioningUpdates',
        '-authenticationKeyPath',
        '/tmp/fixture-keys/AuthKey_TESTKEY1.p8',
        '-authenticationKeyID',
        'TESTKEY1',
        '-authenticationKeyIssuerID',
        'fake-issuer',
        'MARKETING_VERSION=1.2.3',
        'CURRENT_PROJECT_VERSION=7',
      ],
      {
        captureStdout: false,
        environment: {},
      },
    ]);
    strictEqual(JSON.stringify(runCall).includes('PRIVATE KEY'), false);

    return;
  });

  return;
});

/**
 * Tests - Lib - Xcode Tools - Export Archive.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.exportArchive', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('writes app store export options with signing settings and returns the exported binary', async () => {
    const sandboxRoot: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_SandboxRoot = await mkdtemp(join(tmpdir(), 'nova-xcode-tools-test-'));

    try {
      const exportPath: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ExportPath = join(sandboxRoot, 'export');
      const runSpy: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_RunSpy = vi.spyOn(LibXcodeTools, 'run').mockImplementation(async () => {
        await writeFile(join(exportPath, 'Fixture.ipa'), 'fake-ipa', 'utf-8');

        return fakeRun();
      });
      const binaryPath: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_BinaryPath = await LibXcodeTools.exportArchive(join(sandboxRoot, 'Fixture.xcarchive'), exportPath, fakeSigning, {
        signingStyle: 'automatic',
        teamId: 'FAKETEAM01',
      });
      const runCall: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_RunCall = runSpy.mock.calls[0];
      const exportOptions: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ExportOptions = await readFile(join(exportPath, 'ExportOptions.plist'), 'utf-8');
      const optionLines: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_OptionLines = exportOptions.split('\n').map((line) => line.trim());
      const manageIndex: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_WritesAppStoreExportOptionsWithSigningSettingsAndReturnsTheExportedBinary_ManageIndex = optionLines.indexOf('<key>manageAppVersionAndBuildNumber</key>');

      strictEqual(binaryPath, join(exportPath, 'Fixture.ipa'));
      deepStrictEqual(runCall, [
        'xcodebuild',
        [
          '-exportArchive',
          '-archivePath',
          join(sandboxRoot, 'Fixture.xcarchive'),
          '-exportPath',
          exportPath,
          '-exportOptionsPlist',
          join(exportPath, 'ExportOptions.plist'),
          '-allowProvisioningUpdates',
          '-authenticationKeyPath',
          '/tmp/fixture-keys/AuthKey_TESTKEY1.p8',
          '-authenticationKeyID',
          'TESTKEY1',
          '-authenticationKeyIssuerID',
          'fake-issuer',
        ],
        {
          captureStdout: false,
          environment: {},
        },
      ]);
      strictEqual(manageIndex === -1, false);
      strictEqual(optionLines[manageIndex + 1], '<false/>');
      strictEqual(optionLines.includes('<string>app-store-connect</string>'), true);
      strictEqual(optionLines.includes('<string>export</string>'), true);
      strictEqual(optionLines[optionLines.indexOf('<key>signingStyle</key>') + 1], '<string>automatic</string>');
      strictEqual(optionLines[optionLines.indexOf('<key>teamID</key>') + 1], '<string>FAKETEAM01</string>');
    } finally {
      await rm(sandboxRoot, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('refuses symlinked export directory and export options targets', async () => {
    const sandboxRoot: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_SandboxRoot = await mkdtemp(join(tmpdir(), 'nova-xcode-tools-symlink-'));
    const outsideRoot: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_OutsideRoot = await mkdtemp(join(tmpdir(), 'nova-xcode-tools-outside-'));

    try {
      const symlinkedExportPath: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_SymlinkedExportPath = join(sandboxRoot, 'export-link');
      const realExportPath: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_RealExportPath = join(sandboxRoot, 'export-real');
      const outsideFilePath: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_RefusesSymlinkedExportDirectoryAndExportOptionsTargets_OutsideFilePath = join(outsideRoot, 'sentinel.plist');

      await symlink(outsideRoot, symlinkedExportPath);
      await rejects(LibXcodeTools.exportArchive(join(sandboxRoot, 'Fixture.xcarchive'), symlinkedExportPath, fakeSigning, {
        signingStyle: undefined,
        teamId: undefined,
      }), (error) => error instanceof Error && error.message.includes('symlink') === true);

      await mkdir(realExportPath, { recursive: true });
      await writeFile(outsideFilePath, 'keep-me', 'utf-8');
      await symlink(outsideFilePath, join(realExportPath, 'ExportOptions.plist'));
      await rejects(LibXcodeTools.exportArchive(join(sandboxRoot, 'Fixture.xcarchive'), realExportPath, fakeSigning, {
        signingStyle: undefined,
        teamId: undefined,
      }), (error) => error instanceof Error && error.message.includes('symlink') === true);
      strictEqual(await readFile(outsideFilePath, 'utf-8'), 'keep-me');
    } finally {
      await rm(sandboxRoot, {
        force: true,
        recursive: true,
      });
      await rm(outsideRoot, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('omits signing settings that the project does not declare', async () => {
    const sandboxRoot: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_SandboxRoot = await mkdtemp(join(tmpdir(), 'nova-xcode-tools-test-'));

    try {
      const exportPath: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_ExportPath = join(sandboxRoot, 'export');

      vi.spyOn(LibXcodeTools, 'run').mockImplementation(async () => {
        await writeFile(join(exportPath, 'Fixture.pkg'), 'fake-pkg', 'utf-8');

        return fakeRun();
      });

      await LibXcodeTools.exportArchive(join(sandboxRoot, 'Fixture.xcarchive'), exportPath, fakeSigning, {
        signingStyle: undefined,
        teamId: undefined,
      });

      const exportOptions: Tests_Lib_XcodeTools_LibXcodeToolsExportArchive_OmitsSigningSettingsThatTheProjectDoesNotDeclare_ExportOptions = await readFile(join(exportPath, 'ExportOptions.plist'), 'utf-8');

      strictEqual(exportOptions.includes('signingStyle'), false);
      strictEqual(exportOptions.includes('teamID'), false);
    } finally {
      await rm(sandboxRoot, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  return;
});

/**
 * Tests - Lib - Xcode Tools - Find Exported Binary.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.findExportedBinary', () => {
  it('rejects an export folder without exactly one binary', async () => {
    const sandboxRoot: Tests_Lib_XcodeTools_LibXcodeToolsFindExportedBinary_RejectsAnExportFolderWithoutExactlyOneBinary_SandboxRoot = await mkdtemp(join(tmpdir(), 'nova-xcode-tools-test-'));

    try {
      await mkdir(join(sandboxRoot, 'empty'), { recursive: true });

      await mkdir(join(sandboxRoot, 'double'), { recursive: true });

      await writeFile(join(sandboxRoot, 'double', 'Fixture.ipa'), 'fake-ipa', 'utf-8');

      await writeFile(join(sandboxRoot, 'double', 'Fixture.pkg'), 'fake-pkg', 'utf-8');

      await rejects(LibXcodeTools.findExportedBinary(join(sandboxRoot, 'empty')), (error) => String(error).includes('found 0'));

      await rejects(LibXcodeTools.findExportedBinary(join(sandboxRoot, 'double')), (error) => String(error).includes('found 2'));
    } finally {
      await rm(sandboxRoot, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  return;
});

/**
 * Tests - Lib - Xcode Tools - Read Bundle Versions.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.readBundleVersions', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('reads the application properties of an archive with plutil', async () => {
    const runSpy: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsTheApplicationPropertiesOfAnArchiveWithPlutil_RunSpy = vi.spyOn(LibXcodeTools, 'run').mockImplementation(() => fakeRun(JSON.stringify({
      ApplicationProperties: {
        CFBundleShortVersionString: '1.2.3',
        CFBundleVersion: '7',
      },
    })));
    const versions: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsTheApplicationPropertiesOfAnArchiveWithPlutil_Versions = await LibXcodeTools.readBundleVersions('/tmp/fixture/Fixture.xcarchive');

    deepStrictEqual(versions, {
      buildNumber: '7',
      version: '1.2.3',
    });
    deepStrictEqual(runSpy.mock.calls[0], [
      'plutil',
      [
        '-convert',
        'json',
        '-o',
        '-',
        '/tmp/fixture/Fixture.xcarchive/Info.plist',
      ],
      {
        captureStdout: true,
        environment: {},
      },
    ]);

    return;
  });

  it('extracts only the app info plist from an ipa', async () => {
    const commands: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ExtractsOnlyTheAppInfoPlistFromAnIpa_Commands = [];

    vi.spyOn(LibXcodeTools, 'run').mockImplementation((command, commandArguments) => {
      commands.push([
        command,
        ...commandArguments,
      ].join(' '));

      if (commandArguments[0] === '-Z1') {
        return fakeRun([
          'Payload/',
          'Payload/Fixture.app/',
          'Payload/Fixture.app/Info.plist',
          'Payload/Fixture.app/PlugIns/Widget.appex/Info.plist',
          '',
        ].join('\n'));
      }

      if (command === 'plutil') {
        return fakeRun(JSON.stringify({
          CFBundleShortVersionString: '1.2.3',
          CFBundleVersion: '8',
        }));
      }

      return fakeRun();
    });

    const versions: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ExtractsOnlyTheAppInfoPlistFromAnIpa_Versions = await LibXcodeTools.readBundleVersions('/tmp/fixture/Fixture.ipa');

    deepStrictEqual(versions, {
      buildNumber: '8',
      version: '1.2.3',
    });
    strictEqual(commands[0], 'unzip -Z1 /tmp/fixture/Fixture.ipa');
    strictEqual(String(commands[1]).startsWith('unzip -q -o /tmp/fixture/Fixture.ipa Payload/Fixture.app/Info.plist -d '), true);
    strictEqual(String(commands[2]).endsWith('/Payload/Fixture.app/Info.plist'), true);

    return;
  });

  it('reads package info from an expanded pkg and returns undefined when it has none', async () => {
    let writePackageInfo: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_WritePackageInfo = true;

    vi.spyOn(LibXcodeTools, 'run').mockImplementation(async (command, commandArguments) => {
      const expandedPath: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_ExpandedPath = String(commandArguments[2]);

      strictEqual(command, 'pkgutil');
      strictEqual(expandedPath.startsWith(tmpdir()), true);

      await mkdir(join(expandedPath, 'Fixture.pkg'), { recursive: true });

      if (writePackageInfo === true) {
        await writeFile(join(expandedPath, 'Fixture.pkg', 'PackageInfo'), [
          '<pkg-info identifier="com.example.fixture">',
          '  <bundle path="./Fixture.app" id="com.example.fixture" CFBundleShortVersionString="2.0.0" CFBundleVersion="9"/>',
          '</pkg-info>',
          '',
        ].join('\n'), 'utf-8');
      }

      return fakeRun();
    });

    const versions: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_Versions = await LibXcodeTools.readBundleVersions('/tmp/fixture/Fixture.pkg');

    writePackageInfo = false;

    const missingVersions: Tests_Lib_XcodeTools_LibXcodeToolsReadBundleVersions_ReadsPackageInfoFromAnExpandedPkgAndReturnsUndefinedWhenItHasNone_MissingVersions = await LibXcodeTools.readBundleVersions('/tmp/fixture/Fixture.pkg');

    deepStrictEqual(versions, {
      buildNumber: '9',
      version: '2.0.0',
    });
    strictEqual(missingVersions, undefined);

    return;
  });

  return;
});

/**
 * Tests - Lib - Xcode Tools - Validate App.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.validateApp', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('validates with the team key and points altool at its folder', async () => {
    const runSpy: Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_ValidatesWithTheTeamKeyAndPointsAltoolAtItsFolder_RunSpy = vi.spyOn(LibXcodeTools, 'run').mockImplementation(() => fakeRun());

    await LibXcodeTools.validateApp('/tmp/fixture/Fixture.pkg', 'macos', fakeSigning);

    const runCall: Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_ValidatesWithTheTeamKeyAndPointsAltoolAtItsFolder_RunCall = runSpy.mock.calls[0];

    deepStrictEqual(runCall, [
      'xcrun',
      [
        'altool',
        '--validate-app',
        '--file',
        '/tmp/fixture/Fixture.pkg',
        '--type',
        'macos',
        '--apiKey',
        'TESTKEY1',
        '--apiIssuer',
        'fake-issuer',
      ],
      {
        captureStdout: false,
        environment: { API_PRIVATE_KEYS_DIR: '/tmp/fixture-keys' },
      },
    ]);

    return;
  });

  it('quotes the output tail and the exit code on failure', async () => {
    const expectedMessage: Tests_Lib_XcodeTools_LibXcodeToolsValidateApp_QuotesTheOutputTailAndTheExitCodeOnFailure_ExpectedMessage = [
      'xcrun altool --validate-app failed with exit code 1.',
      'altool line 1',
      'altool line 2',
    ].join('\n');

    vi.spyOn(LibXcodeTools, 'run').mockImplementation(() => fakeRun('', 1, [
      'altool line 1',
      'altool line 2',
    ]));

    await rejects(LibXcodeTools.validateApp('/tmp/fixture/Fixture.ipa', 'ios', fakeSigning), (error) => (
      error instanceof Error
      && error.message === expectedMessage
    ));

    return;
  });

  return;
});

/**
 * Tests - Lib - Xcode Tools - Upload App.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.uploadApp', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('uploads with upload package, the app record, and both versions', async () => {
    const runSpy: Tests_Lib_XcodeTools_LibXcodeToolsUploadApp_UploadsWithUploadPackageTheAppRecordAndBothVersions_RunSpy = vi.spyOn(LibXcodeTools, 'run').mockImplementation(() => fakeRun());

    await LibXcodeTools.uploadApp({
      appId: '1234567890',
      binaryPath: '/tmp/fixture/Fixture.ipa',
      buildNumber: '7',
      bundleId: 'com.example.fixture',
      platform: 'visionos',
      signing: fakeSigning,
      version: '1.2.3',
    });

    const runCall: Tests_Lib_XcodeTools_LibXcodeToolsUploadApp_UploadsWithUploadPackageTheAppRecordAndBothVersions_RunCall = runSpy.mock.calls[0];

    deepStrictEqual(runCall, [
      'xcrun',
      [
        'altool',
        '--upload-package',
        '/tmp/fixture/Fixture.ipa',
        '--type',
        'visionos',
        '--apple-id',
        '1234567890',
        '--bundle-id',
        'com.example.fixture',
        '--bundle-version',
        '7',
        '--bundle-short-version-string',
        '1.2.3',
        '--apiKey',
        'TESTKEY1',
        '--apiIssuer',
        'fake-issuer',
      ],
      {
        captureStdout: false,
        environment: { API_PRIVATE_KEYS_DIR: '/tmp/fixture-keys' },
      },
    ]);

    return;
  });

  return;
});

/**
 * Tests - Lib - Xcode Tools - Run.
 *
 * @since 0.59.0
 */
describe('LibXcodeTools.run', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    return;
  });

  it('captures stdout, the exit code, and the extra environment from a child process', async () => {
    const result: Tests_Lib_XcodeTools_LibXcodeToolsRun_CapturesStdoutTheExitCodeAndTheExtraEnvironmentFromAChildProcess_Result = await LibXcodeTools.run(process.execPath, [
      '-e',
      'process.stdout.write(String(process.env.NOVA_XCODE_TOOLS_TEST)); process.stderr.write(\'err\'); process.exitCode = 3;',
    ], {
      captureStdout: true,
      environment: { NOVA_XCODE_TOOLS_TEST: 'fake-value' },
    });

    strictEqual(result['exitCode'], 3);
    strictEqual(result['stdout'], 'fake-value');
    deepStrictEqual(result['outputTail'], [
      'fake-value',
      'err',
    ]);

    return;
  });

  it('runs the child in the requested working directory', async () => {
    const workingDirectory: Tests_Lib_XcodeTools_LibXcodeToolsRun_RunsTheChildInTheRequestedWorkingDirectory_WorkingDirectory = await realpath(await mkdtemp(join(tmpdir(), 'nova-xcode-tools-test-')));

    try {
      const result: Tests_Lib_XcodeTools_LibXcodeToolsRun_RunsTheChildInTheRequestedWorkingDirectory_Result = await LibXcodeTools.run(process.execPath, [
        '-e',
        'process.stdout.write(process.cwd());',
      ], {
        captureStdout: true,
        environment: {},
        workingDirectory,
      });

      strictEqual(result['stdout'], workingDirectory);
    } finally {
      await rm(workingDirectory, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('keeps only the last forty lines and streams every line to the debug log', async () => {
    const debugSpy: Tests_Lib_XcodeTools_LibXcodeToolsRun_KeepsOnlyTheLastFortyLinesAndStreamsEveryLineToTheDebugLog_DebugSpy = vi.spyOn(Logger, 'debug').mockImplementation(() => undefined);
    const result: Tests_Lib_XcodeTools_LibXcodeToolsRun_KeepsOnlyTheLastFortyLinesAndStreamsEveryLineToTheDebugLog_Result = await LibXcodeTools.run(process.execPath, [
      '-e',
      'for (let index = 1; index <= 50; index += 1) { process.stdout.write(\'tool line \' + index + String.fromCharCode(10)); }',
    ], {
      captureStdout: false,
      environment: {},
    });

    strictEqual(result['exitCode'], 0);
    strictEqual(result['stdout'], '');
    strictEqual(result['outputTail'].length, 40);
    strictEqual(result['outputTail'][0], 'tool line 11');
    strictEqual(result['outputTail'][39], 'tool line 50');
    strictEqual(debugSpy.mock.calls.length, 50);

    return;
  });

  return;
});
