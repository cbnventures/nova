import { spawn } from 'node:child_process';
import { promises as fs } from 'node:fs';
import { tmpdir } from 'node:os';
import {
  dirname,
  join,
} from 'node:path';

import { Logger } from '../toolkit/index.js';
import { requireObject } from './integration.js';

import type {
  Lib_XcodeTools_OutputTailLineCount,
  Lib_XcodeTools_Runner_AltoolEnvironment_Returns,
  Lib_XcodeTools_Runner_AltoolEnvironment_Signing,
  Lib_XcodeTools_Runner_Archive_Options,
  Lib_XcodeTools_Runner_Archive_Returns,
  Lib_XcodeTools_Runner_AttributeValue_Marker,
  Lib_XcodeTools_Runner_AttributeValue_Name,
  Lib_XcodeTools_Runner_AttributeValue_PaddedTag,
  Lib_XcodeTools_Runner_AttributeValue_Returns,
  Lib_XcodeTools_Runner_AttributeValue_Start,
  Lib_XcodeTools_Runner_AttributeValue_Tag,
  Lib_XcodeTools_Runner_AttributeValue_ValueEnd,
  Lib_XcodeTools_Runner_AttributeValue_ValueStart,
  Lib_XcodeTools_Runner_AuthenticationArguments_Returns,
  Lib_XcodeTools_Runner_AuthenticationArguments_Signing,
  Lib_XcodeTools_Runner_BundleVersions_BinaryPath,
  Lib_XcodeTools_Runner_BundleVersions_BuildNumber,
  Lib_XcodeTools_Runner_BundleVersions_Info,
  Lib_XcodeTools_Runner_BundleVersions_Returns,
  Lib_XcodeTools_Runner_BundleVersions_Version,
  Lib_XcodeTools_Runner_ExportArchive_ArchivePath,
  Lib_XcodeTools_Runner_ExportArchive_ExportOptions,
  Lib_XcodeTools_Runner_ExportArchive_ExportOptionsPath,
  Lib_XcodeTools_Runner_ExportArchive_ExportOptionsStats,
  Lib_XcodeTools_Runner_ExportArchive_ExportPath,
  Lib_XcodeTools_Runner_ExportArchive_ExportPathStats,
  Lib_XcodeTools_Runner_ExportArchive_ExportSettings,
  Lib_XcodeTools_Runner_ExportArchive_Returns,
  Lib_XcodeTools_Runner_ExportArchive_Signing,
  Lib_XcodeTools_Runner_ExportArchive_SigningLines,
  Lib_XcodeTools_Runner_FindExportedBinary_Binaries,
  Lib_XcodeTools_Runner_FindExportedBinary_Binary,
  Lib_XcodeTools_Runner_FindExportedBinary_Entries,
  Lib_XcodeTools_Runner_FindExportedBinary_ExportPath,
  Lib_XcodeTools_Runner_FindExportedBinary_Returns,
  Lib_XcodeTools_Runner_GenerateProject_Returns,
  Lib_XcodeTools_Runner_GenerateProject_WorkspacePath,
  Lib_XcodeTools_Runner_PackageInfoVersions_BuildNumber,
  Lib_XcodeTools_Runner_PackageInfoVersions_BundleTags,
  Lib_XcodeTools_Runner_PackageInfoVersions_PackageInfo,
  Lib_XcodeTools_Runner_PackageInfoVersions_Returns,
  Lib_XcodeTools_Runner_PackageInfoVersions_Version,
  Lib_XcodeTools_Runner_ReadBundleVersions_ArchiveInfo,
  Lib_XcodeTools_Runner_ReadBundleVersions_BinaryPath,
  Lib_XcodeTools_Runner_ReadBundleVersions_ExpandedEntries,
  Lib_XcodeTools_Runner_ReadBundleVersions_ExpandedPath,
  Lib_XcodeTools_Runner_ReadBundleVersions_InfoEntry,
  Lib_XcodeTools_Runner_ReadBundleVersions_Listing,
  Lib_XcodeTools_Runner_ReadBundleVersions_PackageInfo,
  Lib_XcodeTools_Runner_ReadBundleVersions_PackageInfoPaths,
  Lib_XcodeTools_Runner_ReadBundleVersions_PackageVersions,
  Lib_XcodeTools_Runner_ReadBundleVersions_Returns,
  Lib_XcodeTools_Runner_ReadBundleVersions_WorkDirectory,
  Lib_XcodeTools_Runner_ReadPlist_PlistPath,
  Lib_XcodeTools_Runner_ReadPlist_Result,
  Lib_XcodeTools_Runner_ReadPlist_Returns,
  Lib_XcodeTools_Runner_RecordLines_Lines,
  Lib_XcodeTools_Runner_RecordLines_OutputTail,
  Lib_XcodeTools_Runner_RecordLines_Remainder,
  Lib_XcodeTools_Runner_RecordLines_Returns,
  Lib_XcodeTools_Runner_RecordLines_Text,
  Lib_XcodeTools_Runner_RecordLines_TrimmedLine,
  Lib_XcodeTools_Runner_Run_Child,
  Lib_XcodeTools_Runner_Run_Close_ExitCode,
  Lib_XcodeTools_Runner_Run_Command,
  Lib_XcodeTools_Runner_Run_CommandArguments,
  Lib_XcodeTools_Runner_Run_Data_Returns,
  Lib_XcodeTools_Runner_Run_Error_Returns,
  Lib_XcodeTools_Runner_Run_Options,
  Lib_XcodeTools_Runner_Run_OutputTail,
  Lib_XcodeTools_Runner_Run_Returns,
  Lib_XcodeTools_Runner_Run_StderrPartial,
  Lib_XcodeTools_Runner_Run_StdoutChunks,
  Lib_XcodeTools_Runner_Run_StdoutPartial,
  Lib_XcodeTools_Runner_RunTool_Command,
  Lib_XcodeTools_Runner_RunTool_CommandArguments,
  Lib_XcodeTools_Runner_RunTool_FailureLines,
  Lib_XcodeTools_Runner_RunTool_Label,
  Lib_XcodeTools_Runner_RunTool_Options,
  Lib_XcodeTools_Runner_RunTool_Result,
  Lib_XcodeTools_Runner_RunTool_Returns,
  Lib_XcodeTools_Runner_UploadApp_Options,
  Lib_XcodeTools_Runner_UploadApp_Returns,
  Lib_XcodeTools_Runner_ValidateApp_BinaryPath,
  Lib_XcodeTools_Runner_ValidateApp_Platform,
  Lib_XcodeTools_Runner_ValidateApp_Returns,
  Lib_XcodeTools_Runner_ValidateApp_Signing,
} from '../types/lib/xcode-tools.d.ts';

/**
 * Lib - Xcode Tools - Output Tail Line Count.
 *
 * Limits the tool output kept for a failure message so memory stays bounded
 * and the cause stays readable without the whole transcript.
 *
 * @since 0.59.0
 */
const outputTailLineCount: Lib_XcodeTools_OutputTailLineCount = 40;

/**
 * Lib - Xcode Tools.
 *
 * Owns every xcodegen, xcodebuild, xcrun altool, plutil, unzip, and pkgutil call
 * Nova starts, so release commands share one argument contract and test boundary.
 *
 * @since 0.59.0
 */
export class Runner {
  /**
   * Lib - Xcode Tools - Generate Project.
   *
   * Regenerates the Xcode project from project.yml with xcodegen in the workspace,
   * so every archive starts from the checked-in spec instead of a stale project.
   *
   * @param {Lib_XcodeTools_Runner_GenerateProject_WorkspacePath} workspacePath - Workspace path.
   *
   * @returns {Lib_XcodeTools_Runner_GenerateProject_Returns}
   *
   * @since 0.59.0
   */
  public static async generateProject(workspacePath: Lib_XcodeTools_Runner_GenerateProject_WorkspacePath): Lib_XcodeTools_Runner_GenerateProject_Returns {
    try {
      await Runner.runTool('xcodegen', ['generate'], 'xcodegen generate', {
        captureStdout: false,
        environment: {},
        workingDirectory: workspacePath,
      });
    } catch (error) {
      if (error instanceof Error && Reflect.get(error, 'code') === 'ENOENT') {
        throw new Error(`XcodeGen is not installed or not on PATH, so ${workspacePath}/project.yml cannot be turned into an Xcode project. Install it (for example \`brew install xcodegen\`) and run build again; nothing was archived.`);
      }

      throw error;
    }

    return;
  }

  /**
   * Lib - Xcode Tools - Archive.
   *
   * Archives one scheme in the Release configuration for a generic platform
   * destination, letting xcodebuild manage signing with the team API key file.
   *
   * @param {Lib_XcodeTools_Runner_Archive_Options} options - Options.
   *
   * @returns {Lib_XcodeTools_Runner_Archive_Returns}
   *
   * @since 0.59.0
   */
  public static async archive(options: Lib_XcodeTools_Runner_Archive_Options): Lib_XcodeTools_Runner_Archive_Returns {
    await Runner.runTool('xcodebuild', [
      'archive',
      '-project',
      options['projectPath'],
      '-scheme',
      options['scheme'],
      '-configuration',
      'Release',
      '-destination',
      options['destination'],
      '-archivePath',
      options['archivePath'],
      ...Runner.authenticationArguments(options['signing']),
      `MARKETING_VERSION=${options['version']}`,
      `CURRENT_PROJECT_VERSION=${options['buildNumber']}`,
    ], 'xcodebuild archive', {
      captureStdout: false,
      environment: {},
    });

    return;
  }

  /**
   * Lib - Xcode Tools - Export Archive.
   *
   * Exports an archive for App Store Connect without uploading it and returns the
   * single exported binary, keeping validation and upload as separate steps.
   *
   * @param {Lib_XcodeTools_Runner_ExportArchive_ArchivePath}    archivePath    - Archive path.
   * @param {Lib_XcodeTools_Runner_ExportArchive_ExportPath}     exportPath     - Export path.
   * @param {Lib_XcodeTools_Runner_ExportArchive_Signing}        signing        - Signing.
   * @param {Lib_XcodeTools_Runner_ExportArchive_ExportSettings} exportSettings - Export settings.
   *
   * @returns {Lib_XcodeTools_Runner_ExportArchive_Returns}
   *
   * @since 0.59.0
   */
  public static async exportArchive(archivePath: Lib_XcodeTools_Runner_ExportArchive_ArchivePath, exportPath: Lib_XcodeTools_Runner_ExportArchive_ExportPath, signing: Lib_XcodeTools_Runner_ExportArchive_Signing, exportSettings: Lib_XcodeTools_Runner_ExportArchive_ExportSettings): Lib_XcodeTools_Runner_ExportArchive_Returns {
    const exportOptionsPath: Lib_XcodeTools_Runner_ExportArchive_ExportOptionsPath = join(exportPath, 'ExportOptions.plist');
    const signingLines: Lib_XcodeTools_Runner_ExportArchive_SigningLines = [];

    if (exportSettings['signingStyle'] !== undefined) {
      signingLines.push('  <key>signingStyle</key>', `  <string>${exportSettings['signingStyle']}</string>`);
    }

    if (exportSettings['teamId'] !== undefined) {
      signingLines.push('  <key>teamID</key>', `  <string>${exportSettings['teamId']}</string>`);
    }

    const exportOptions: Lib_XcodeTools_Runner_ExportArchive_ExportOptions = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
      '<plist version="1.0">',
      '<dict>',
      '  <key>destination</key>',
      '  <string>export</string>',
      '  <key>manageAppVersionAndBuildNumber</key>',
      '  <false/>',
      '  <key>method</key>',
      '  <string>app-store-connect</string>',
      ...signingLines,
      '  <key>uploadSymbols</key>',
      '  <true/>',
      '</dict>',
      '</plist>',
      '',
    ].join('\n');

    const exportPathStats: Lib_XcodeTools_Runner_ExportArchive_ExportPathStats = await fs.lstat(exportPath).catch(() => undefined);

    if (exportPathStats !== undefined && exportPathStats.isSymbolicLink() === true) {
      throw new Error(`Export directory ${exportPath} is a symlink; refusing to write ExportOptions.plist or export artifacts there.`);
    }

    await fs.mkdir(exportPath, { recursive: true });

    const exportOptionsStats: Lib_XcodeTools_Runner_ExportArchive_ExportOptionsStats = await fs.lstat(exportOptionsPath).catch(() => undefined);

    if (exportOptionsStats !== undefined && exportOptionsStats.isSymbolicLink() === true) {
      throw new Error(`Export options target ${exportOptionsPath} is a symlink; refusing to overwrite it.`);
    }

    await fs.writeFile(exportOptionsPath, exportOptions, 'utf-8');

    await Runner.runTool('xcodebuild', [
      '-exportArchive',
      '-archivePath',
      archivePath,
      '-exportPath',
      exportPath,
      '-exportOptionsPlist',
      exportOptionsPath,
      ...Runner.authenticationArguments(signing),
    ], 'xcodebuild -exportArchive', {
      captureStdout: false,
      environment: {},
    });

    return Runner.findExportedBinary(exportPath);
  }

  /**
   * Lib - Xcode Tools - Find Exported Binary.
   *
   * Returns the one .ipa or .pkg file inside an export folder and refuses to
   * guess when the folder holds no binary or more than one.
   *
   * @param {Lib_XcodeTools_Runner_FindExportedBinary_ExportPath} exportPath - Export path.
   *
   * @returns {Lib_XcodeTools_Runner_FindExportedBinary_Returns}
   *
   * @since 0.59.0
   */
  public static async findExportedBinary(exportPath: Lib_XcodeTools_Runner_FindExportedBinary_ExportPath): Lib_XcodeTools_Runner_FindExportedBinary_Returns {
    const entries: Lib_XcodeTools_Runner_FindExportedBinary_Entries = await fs.readdir(exportPath, { withFileTypes: true });
    const binaries: Lib_XcodeTools_Runner_FindExportedBinary_Binaries = entries.filter((entry) => (
      entry.isFile()
      && (
        entry.name.endsWith('.ipa')
        || entry.name.endsWith('.pkg')
      )
    )).map((entry) => entry.name).sort((left, right) => left.localeCompare(right));
    const binary: Lib_XcodeTools_Runner_FindExportedBinary_Binary = binaries[0];

    if (binary === undefined || binaries.length !== 1) {
      throw new Error(`Expected one exported .ipa or .pkg in ${exportPath}; found ${binaries.length}.`);
    }

    return join(exportPath, binary);
  }

  /**
   * Lib - Xcode Tools - Read Bundle Versions.
   *
   * Reads CFBundleShortVersionString and CFBundleVersion from an archive, .ipa,
   * or .pkg; it returns undefined when a .pkg does not expose its app versions.
   *
   * @param {Lib_XcodeTools_Runner_ReadBundleVersions_BinaryPath} binaryPath - Binary path.
   *
   * @returns {Lib_XcodeTools_Runner_ReadBundleVersions_Returns}
   *
   * @since 0.59.0
   */
  public static async readBundleVersions(binaryPath: Lib_XcodeTools_Runner_ReadBundleVersions_BinaryPath): Lib_XcodeTools_Runner_ReadBundleVersions_Returns {
    if (binaryPath.endsWith('.xcarchive') === true) {
      const archiveInfo: Lib_XcodeTools_Runner_ReadBundleVersions_ArchiveInfo = await Runner.readPlist(join(binaryPath, 'Info.plist'));

      return Runner.bundleVersions(requireObject(archiveInfo['ApplicationProperties'], `ApplicationProperties in ${binaryPath}`), binaryPath);
    }

    if (
      binaryPath.endsWith('.ipa') === false
      && binaryPath.endsWith('.pkg') === false
    ) {
      throw new Error(`Cannot read bundle versions from ${binaryPath}; expected an .xcarchive, .ipa, or .pkg.`);
    }

    const workDirectory: Lib_XcodeTools_Runner_ReadBundleVersions_WorkDirectory = await fs.mkdtemp(join(tmpdir(), 'nova-xcode-tools-'));

    try {
      if (binaryPath.endsWith('.ipa') === true) {
        const listing: Lib_XcodeTools_Runner_ReadBundleVersions_Listing = await Runner.runTool('unzip', [
          '-Z1',
          binaryPath,
        ], 'unzip -Z1', {
          captureStdout: true,
          environment: {},
        });
        const infoEntry: Lib_XcodeTools_Runner_ReadBundleVersions_InfoEntry = listing['stdout'].split('\n').map((line) => line.trim()).find((line) => (
          line.startsWith('Payload/')
          && line.endsWith('.app/Info.plist')
          && line.split('/').length === 3
        ));

        if (infoEntry === undefined) {
          throw new Error(`${binaryPath} does not contain Payload/{App}.app/Info.plist.`);
        }

        await Runner.runTool('unzip', [
          '-q',
          '-o',
          binaryPath,
          infoEntry,
          '-d',
          workDirectory,
        ], 'unzip', {
          captureStdout: false,
          environment: {},
        });

        return Runner.bundleVersions(await Runner.readPlist(join(workDirectory, infoEntry)), binaryPath);
      }

      const expandedPath: Lib_XcodeTools_Runner_ReadBundleVersions_ExpandedPath = join(workDirectory, 'expanded');

      await Runner.runTool('pkgutil', [
        '--expand',
        binaryPath,
        expandedPath,
      ], 'pkgutil --expand', {
        captureStdout: false,
        environment: {},
      });

      const expandedEntries: Lib_XcodeTools_Runner_ReadBundleVersions_ExpandedEntries = await fs.readdir(expandedPath, { withFileTypes: true });
      const packageInfoPaths: Lib_XcodeTools_Runner_ReadBundleVersions_PackageInfoPaths = [
        join(expandedPath, 'PackageInfo'),
        ...expandedEntries.filter((entry) => entry.isDirectory()).map((entry) => join(expandedPath, entry.name, 'PackageInfo')),
      ];

      for (const packageInfoPath of packageInfoPaths) {
        const packageInfo: Lib_XcodeTools_Runner_ReadBundleVersions_PackageInfo = await fs.readFile(packageInfoPath, 'utf-8').catch(() => '');
        const packageVersions: Lib_XcodeTools_Runner_ReadBundleVersions_PackageVersions = Runner.packageInfoVersions(packageInfo);

        if (packageVersions !== undefined) {
          return packageVersions;
        }
      }

      return undefined;
    } finally {
      await fs.rm(workDirectory, {
        force: true,
        recursive: true,
      });
    }
  }

  /**
   * Lib - Xcode Tools - Validate App.
   *
   * Asks App Store Connect to validate an exported binary with a team API key
   * before upload, so a rejected binary never consumes its build number.
   *
   * @param {Lib_XcodeTools_Runner_ValidateApp_BinaryPath} binaryPath - Binary path.
   * @param {Lib_XcodeTools_Runner_ValidateApp_Platform}   platform   - Platform.
   * @param {Lib_XcodeTools_Runner_ValidateApp_Signing}    signing    - Signing.
   *
   * @returns {Lib_XcodeTools_Runner_ValidateApp_Returns}
   *
   * @since 0.59.0
   */
  public static async validateApp(binaryPath: Lib_XcodeTools_Runner_ValidateApp_BinaryPath, platform: Lib_XcodeTools_Runner_ValidateApp_Platform, signing: Lib_XcodeTools_Runner_ValidateApp_Signing): Lib_XcodeTools_Runner_ValidateApp_Returns {
    await Runner.runTool('xcrun', [
      'altool',
      '--validate-app',
      '--file',
      binaryPath,
      '--type',
      platform,
      '--apiKey',
      signing['keyId'],
      '--apiIssuer',
      signing['issuerId'],
    ], 'xcrun altool --validate-app', {
      captureStdout: false,
      environment: Runner.altoolEnvironment(signing),
    });

    return;
  }

  /**
   * Lib - Xcode Tools - Upload App.
   *
   * Uploads one validated binary with altool --upload-package, naming the app and
   * its versions explicitly so altool never guesses which record receives it.
   *
   * @param {Lib_XcodeTools_Runner_UploadApp_Options} options - Options.
   *
   * @returns {Lib_XcodeTools_Runner_UploadApp_Returns}
   *
   * @since 0.59.0
   */
  public static async uploadApp(options: Lib_XcodeTools_Runner_UploadApp_Options): Lib_XcodeTools_Runner_UploadApp_Returns {
    await Runner.runTool('xcrun', [
      'altool',
      '--upload-package',
      options['binaryPath'],
      '--type',
      options['platform'],
      '--apple-id',
      options['appId'],
      '--bundle-id',
      options['bundleId'],
      '--bundle-version',
      options['buildNumber'],
      '--bundle-short-version-string',
      options['version'],
      '--apiKey',
      options['signing']['keyId'],
      '--apiIssuer',
      options['signing']['issuerId'],
    ], 'xcrun altool --upload-package', {
      captureStdout: false,
      environment: Runner.altoolEnvironment(options['signing']),
    });

    return;
  }

  /**
   * Lib - Xcode Tools - Run.
   *
   * Starts one tool without a shell, keeps only the last output lines plus any
   * requested stdout, and streams progress lines to the debug logger.
   *
   * @param {Lib_XcodeTools_Runner_Run_Command}          command          - Command.
   * @param {Lib_XcodeTools_Runner_Run_CommandArguments} commandArguments - Command arguments.
   * @param {Lib_XcodeTools_Runner_Run_Options}          options          - Options.
   *
   * @returns {Lib_XcodeTools_Runner_Run_Returns}
   *
   * @since 0.59.0
   */
  public static run(command: Lib_XcodeTools_Runner_Run_Command, commandArguments: Lib_XcodeTools_Runner_Run_CommandArguments, options: Lib_XcodeTools_Runner_Run_Options): Lib_XcodeTools_Runner_Run_Returns {
    return new Promise((promiseResolve, reject) => {
      const outputTail: Lib_XcodeTools_Runner_Run_OutputTail = [];
      const stdoutChunks: Lib_XcodeTools_Runner_Run_StdoutChunks = [];
      let stdoutPartial: Lib_XcodeTools_Runner_Run_StdoutPartial = '';
      let stderrPartial: Lib_XcodeTools_Runner_Run_StderrPartial = '';
      const child: Lib_XcodeTools_Runner_Run_Child = spawn(command, commandArguments, {
        cwd: options['workingDirectory'],
        env: {
          ...process.env,
          ...options['environment'],
        },
        shell: false,
        stdio: [
          'ignore',
          'pipe',
          'pipe',
        ],
      });

      child.stdout.setEncoding('utf8');

      child.stderr.setEncoding('utf8');

      child.stdout.on('data', (chunk): Lib_XcodeTools_Runner_Run_Data_Returns => {
        if (options['captureStdout'] === true) {
          stdoutChunks.push(String(chunk));
        }

        stdoutPartial = Runner.recordLines(`${stdoutPartial}${String(chunk)}`, outputTail);

        return;
      });

      child.stderr.on('data', (chunk): Lib_XcodeTools_Runner_Run_Data_Returns => {
        stderrPartial = Runner.recordLines(`${stderrPartial}${String(chunk)}`, outputTail);

        return;
      });

      child.on('close', (code) => {
        const exitCode: Lib_XcodeTools_Runner_Run_Close_ExitCode = code ?? 1;

        Runner.recordLines([
          stdoutPartial,
          stderrPartial,
          '',
        ].join('\n'), outputTail);

        promiseResolve({
          exitCode,
          outputTail,
          stdout: stdoutChunks.join(''),
        });

        return;
      });

      child.on('error', (error): Lib_XcodeTools_Runner_Run_Error_Returns => {
        reject(error);

        return;
      });

      return;
    });
  }

  /**
   * Lib - Xcode Tools - Record Lines.
   *
   * Moves every complete line into the bounded output tail and the debug log,
   * returning the unfinished remainder for the next chunk.
   *
   * @param {Lib_XcodeTools_Runner_RecordLines_Text}       text       - Text.
   * @param {Lib_XcodeTools_Runner_RecordLines_OutputTail} outputTail - Output tail.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_RecordLines_Returns}
   *
   * @since 0.59.0
   */
  private static recordLines(text: Lib_XcodeTools_Runner_RecordLines_Text, outputTail: Lib_XcodeTools_Runner_RecordLines_OutputTail): Lib_XcodeTools_Runner_RecordLines_Returns {
    const lines: Lib_XcodeTools_Runner_RecordLines_Lines = text.split('\n');
    const remainder: Lib_XcodeTools_Runner_RecordLines_Remainder = lines.pop() ?? '';

    for (const line of lines) {
      const trimmedLine: Lib_XcodeTools_Runner_RecordLines_TrimmedLine = line.trimEnd();

      if (trimmedLine === '') {
        continue;
      }

      outputTail.push(trimmedLine);

      if (outputTail.length > outputTailLineCount) {
        outputTail.shift();
      }

      Logger.debug(trimmedLine);
    }

    return remainder;
  }

  /**
   * Lib - Xcode Tools - Run Tool.
   *
   * Runs one tool through the run boundary and turns a non-zero exit into an
   * error that quotes only the final lines of the tool output.
   *
   * @param {Lib_XcodeTools_Runner_RunTool_Command}          command          - Command.
   * @param {Lib_XcodeTools_Runner_RunTool_CommandArguments} commandArguments - Command arguments.
   * @param {Lib_XcodeTools_Runner_RunTool_Label}            label            - Label.
   * @param {Lib_XcodeTools_Runner_RunTool_Options}          options          - Options.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_RunTool_Returns}
   *
   * @since 0.59.0
   */
  private static async runTool(command: Lib_XcodeTools_Runner_RunTool_Command, commandArguments: Lib_XcodeTools_Runner_RunTool_CommandArguments, label: Lib_XcodeTools_Runner_RunTool_Label, options: Lib_XcodeTools_Runner_RunTool_Options): Lib_XcodeTools_Runner_RunTool_Returns {
    const result: Lib_XcodeTools_Runner_RunTool_Result = await Runner.run(command, commandArguments, options);

    if (result['exitCode'] === 0) {
      return result;
    }

    const failureLines: Lib_XcodeTools_Runner_RunTool_FailureLines = [
      `${label} failed with exit code ${result['exitCode']}.`,
      ...result['outputTail'].slice(-outputTailLineCount),
    ];

    throw new Error(failureLines.join('\n'));
  }

  /**
   * Lib - Xcode Tools - Read Plist.
   *
   * Converts one property list to JSON with plutil so binary and XML plists are
   * read the same way without a plist parser dependency.
   *
   * @param {Lib_XcodeTools_Runner_ReadPlist_PlistPath} plistPath - Plist path.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_ReadPlist_Returns}
   *
   * @since 0.59.0
   */
  private static async readPlist(plistPath: Lib_XcodeTools_Runner_ReadPlist_PlistPath): Lib_XcodeTools_Runner_ReadPlist_Returns {
    const result: Lib_XcodeTools_Runner_ReadPlist_Result = await Runner.runTool('plutil', [
      '-convert',
      'json',
      '-o',
      '-',
      plistPath,
    ], 'plutil -convert json', {
      captureStdout: true,
      environment: {},
    });

    return requireObject(JSON.parse(result['stdout']), `Property list ${plistPath}`);
  }

  /**
   * Lib - Xcode Tools - Bundle Versions.
   *
   * Picks CFBundleShortVersionString and CFBundleVersion out of one Info.plist
   * dictionary and fails clearly when either value is missing.
   *
   * @param {Lib_XcodeTools_Runner_BundleVersions_Info}       info       - Info.
   * @param {Lib_XcodeTools_Runner_BundleVersions_BinaryPath} binaryPath - Binary path.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_BundleVersions_Returns}
   *
   * @since 0.59.0
   */
  private static bundleVersions(info: Lib_XcodeTools_Runner_BundleVersions_Info, binaryPath: Lib_XcodeTools_Runner_BundleVersions_BinaryPath): Lib_XcodeTools_Runner_BundleVersions_Returns {
    const version: Lib_XcodeTools_Runner_BundleVersions_Version = info['CFBundleShortVersionString'];
    const buildNumber: Lib_XcodeTools_Runner_BundleVersions_BuildNumber = info['CFBundleVersion'];

    if (typeof version !== 'string' || typeof buildNumber !== 'string') {
      throw new Error(`${binaryPath} does not declare CFBundleShortVersionString and CFBundleVersion.`);
    }

    return {
      buildNumber,
      version,
    };
  }

  /**
   * Lib - Xcode Tools - Package Info Versions.
   *
   * Reads the first bundle entry with both version attributes from a flat
   * package's PackageInfo XML, which productbuild writes for the app it holds.
   *
   * @param {Lib_XcodeTools_Runner_PackageInfoVersions_PackageInfo} packageInfo - Package info.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_PackageInfoVersions_Returns}
   *
   * @since 0.59.0
   */
  private static packageInfoVersions(packageInfo: Lib_XcodeTools_Runner_PackageInfoVersions_PackageInfo): Lib_XcodeTools_Runner_PackageInfoVersions_Returns {
    const bundleTags: Lib_XcodeTools_Runner_PackageInfoVersions_BundleTags = packageInfo.split('<bundle ').slice(1).map((tag) => tag.split('>')[0] ?? '');

    for (const bundleTag of bundleTags) {
      const version: Lib_XcodeTools_Runner_PackageInfoVersions_Version = Runner.attributeValue(bundleTag, 'CFBundleShortVersionString');
      const buildNumber: Lib_XcodeTools_Runner_PackageInfoVersions_BuildNumber = Runner.attributeValue(bundleTag, 'CFBundleVersion');

      if (version !== undefined && buildNumber !== undefined) {
        return {
          buildNumber,
          version,
        };
      }
    }

    return undefined;
  }

  /**
   * Lib - Xcode Tools - Attribute Value.
   *
   * Returns one double-quoted XML attribute value from a single tag without a
   * regular expression, or undefined when the attribute is absent.
   *
   * @param {Lib_XcodeTools_Runner_AttributeValue_Tag}  tag  - Tag.
   * @param {Lib_XcodeTools_Runner_AttributeValue_Name} name - Name.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_AttributeValue_Returns}
   *
   * @since 0.59.0
   */
  private static attributeValue(tag: Lib_XcodeTools_Runner_AttributeValue_Tag, name: Lib_XcodeTools_Runner_AttributeValue_Name): Lib_XcodeTools_Runner_AttributeValue_Returns {
    const paddedTag: Lib_XcodeTools_Runner_AttributeValue_PaddedTag = ` ${tag}`;
    const marker: Lib_XcodeTools_Runner_AttributeValue_Marker = ` ${name}="`;
    const start: Lib_XcodeTools_Runner_AttributeValue_Start = paddedTag.indexOf(marker);

    if (start === -1) {
      return undefined;
    }

    const valueStart: Lib_XcodeTools_Runner_AttributeValue_ValueStart = start + marker.length;
    const valueEnd: Lib_XcodeTools_Runner_AttributeValue_ValueEnd = paddedTag.indexOf('"', valueStart);

    return (valueEnd === -1) ? undefined : paddedTag.slice(valueStart, valueEnd);
  }

  /**
   * Lib - Xcode Tools - Authentication Arguments.
   *
   * Lets xcodebuild update provisioning with the team API key file; only the key
   * path, key ID, and issuer ID are passed, never the key contents.
   *
   * @param {Lib_XcodeTools_Runner_AuthenticationArguments_Signing} signing - Signing.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_AuthenticationArguments_Returns}
   *
   * @since 0.59.0
   */
  private static authenticationArguments(signing: Lib_XcodeTools_Runner_AuthenticationArguments_Signing): Lib_XcodeTools_Runner_AuthenticationArguments_Returns {
    return [
      '-allowProvisioningUpdates',
      '-authenticationKeyPath',
      signing['keyPath'],
      '-authenticationKeyID',
      signing['keyId'],
      '-authenticationKeyIssuerID',
      signing['issuerId'],
    ];
  }

  /**
   * Lib - Xcode Tools - Altool Environment.
   *
   * Points altool at the folder of the selected key with API_PRIVATE_KEYS_DIR so
   * it signs with the same file Nova chose instead of another copy.
   *
   * @param {Lib_XcodeTools_Runner_AltoolEnvironment_Signing} signing - Signing.
   *
   * @private
   *
   * @returns {Lib_XcodeTools_Runner_AltoolEnvironment_Returns}
   *
   * @since 0.59.0
   */
  private static altoolEnvironment(signing: Lib_XcodeTools_Runner_AltoolEnvironment_Signing): Lib_XcodeTools_Runner_AltoolEnvironment_Returns {
    return { API_PRIVATE_KEYS_DIR: dirname(signing['keyPath']) };
  }
}
