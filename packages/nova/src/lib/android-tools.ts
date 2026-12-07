import { spawn } from 'node:child_process';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';

import {
  LIB_REGEX_JARSIGNER_JAR_INPUT_STREAM_WARNING,
  LIB_REGEX_JARSIGNER_SIGNATURE_FILE,
  LIB_REGEX_JARSIGNER_UNSIGNED_WARNING,
  LIB_REGEX_JARSIGNER_VERBOSE_ENTRY,
} from './regex.js';
import { pathExists } from './utility.js';

import type {
  Lib_AndroidTools_Runner_AcceptedJarsignerExitCodes,
  Lib_AndroidTools_Runner_BuildReleaseBundle_Command,
  Lib_AndroidTools_Runner_BuildReleaseBundle_Environment,
  Lib_AndroidTools_Runner_BuildReleaseBundle_Execution,
  Lib_AndroidTools_Runner_BuildReleaseBundle_IsWindows,
  Lib_AndroidTools_Runner_BuildReleaseBundle_Returns,
  Lib_AndroidTools_Runner_BuildReleaseBundle_WorkspaceDirectory,
  Lib_AndroidTools_Runner_BuildReleaseBundle_WrapperArguments,
  Lib_AndroidTools_Runner_DumpManifestValue_BundlePath,
  Lib_AndroidTools_Runner_DumpManifestValue_Execution,
  Lib_AndroidTools_Runner_DumpManifestValue_Returns,
  Lib_AndroidTools_Runner_DumpManifestValue_Value,
  Lib_AndroidTools_Runner_DumpManifestValue_Xpath,
  Lib_AndroidTools_Runner_Execute_Child,
  Lib_AndroidTools_Runner_Execute_Close_ExitCode,
  Lib_AndroidTools_Runner_Execute_Command,
  Lib_AndroidTools_Runner_Execute_CommandArguments,
  Lib_AndroidTools_Runner_Execute_Data_Returns,
  Lib_AndroidTools_Runner_Execute_Error_Returns,
  Lib_AndroidTools_Runner_Execute_Options,
  Lib_AndroidTools_Runner_Execute_Returns,
  Lib_AndroidTools_Runner_Execute_StderrChunks,
  Lib_AndroidTools_Runner_Execute_StdoutChunks,
  Lib_AndroidTools_Runner_InspectBundle_ApplicationId,
  Lib_AndroidTools_Runner_InspectBundle_BundlePath,
  Lib_AndroidTools_Runner_InspectBundle_Returns,
  Lib_AndroidTools_Runner_InspectBundle_Signed,
  Lib_AndroidTools_Runner_InspectBundle_VersionCode,
  Lib_AndroidTools_Runner_InspectBundle_VersionCodeText,
  Lib_AndroidTools_Runner_InspectBundle_VersionName,
  Lib_AndroidTools_Runner_IsBundleSigned_BundlePath,
  Lib_AndroidTools_Runner_IsBundleSigned_Execution,
  Lib_AndroidTools_Runner_IsBundleSigned_HasUnsignedWarning,
  Lib_AndroidTools_Runner_IsBundleSigned_Lines,
  Lib_AndroidTools_Runner_IsBundleSigned_Output,
  Lib_AndroidTools_Runner_IsBundleSigned_Returns,
  Lib_AndroidTools_Runner_IsBundleSigned_UnsignedEntries,
  Lib_AndroidTools_Runner_IsBundleSigned_WarningLines,
  Lib_AndroidTools_Runner_IsPropertyWhitespace_Character,
  Lib_AndroidTools_Runner_IsPropertyWhitespace_Returns,
  Lib_AndroidTools_Runner_IsUnsignedEntry_Line,
  Lib_AndroidTools_Runner_IsUnsignedEntry_Markers,
  Lib_AndroidTools_Runner_IsUnsignedEntry_Match,
  Lib_AndroidTools_Runner_IsUnsignedEntry_Name,
  Lib_AndroidTools_Runner_IsUnsignedEntry_Returns,
  Lib_AndroidTools_Runner_ParseGradleProperties_Content,
  Lib_AndroidTools_Runner_ParseGradleProperties_IsContinuing,
  Lib_AndroidTools_Runner_ParseGradleProperties_LogicalLine,
  Lib_AndroidTools_Runner_ParseGradleProperties_NaturalLines,
  Lib_AndroidTools_Runner_ParseGradleProperties_Properties,
  Lib_AndroidTools_Runner_ParseGradleProperties_Returns,
  Lib_AndroidTools_Runner_ParseGradleProperties_StrippedLine,
  Lib_AndroidTools_Runner_ParseGradleProperties_TrailingBackslashes,
  Lib_AndroidTools_Runner_PropertyEscapes,
  Lib_AndroidTools_Runner_ReadGradleProperties_Content,
  Lib_AndroidTools_Runner_ReadGradleProperties_FilePath,
  Lib_AndroidTools_Runner_ReadGradleProperties_Properties,
  Lib_AndroidTools_Runner_ReadGradleProperties_Returns,
  Lib_AndroidTools_Runner_ResolveUploadSigning_ApplicationId,
  Lib_AndroidTools_Runner_ResolveUploadSigning_AppPrefix,
  Lib_AndroidTools_Runner_ResolveUploadSigning_Candidates,
  Lib_AndroidTools_Runner_ResolveUploadSigning_Entries,
  Lib_AndroidTools_Runner_ResolveUploadSigning_Entry,
  Lib_AndroidTools_Runner_ResolveUploadSigning_GradleCandidates,
  Lib_AndroidTools_Runner_ResolveUploadSigning_GradleProperty,
  Lib_AndroidTools_Runner_ResolveUploadSigning_Keys,
  Lib_AndroidTools_Runner_ResolveUploadSigning_Match,
  Lib_AndroidTools_Runner_ResolveUploadSigning_ProjectProperties,
  Lib_AndroidTools_Runner_ResolveUploadSigning_Returns,
  Lib_AndroidTools_Runner_ResolveUploadSigning_Sources,
  Lib_AndroidTools_Runner_ResolveUploadSigning_StoreFile,
  Lib_AndroidTools_Runner_ResolveUploadSigning_UserHomeProperties,
  Lib_AndroidTools_Runner_SetPropertyLine_Character,
  Lib_AndroidTools_Runner_SetPropertyLine_HasSeparator,
  Lib_AndroidTools_Runner_SetPropertyLine_KeyEnd,
  Lib_AndroidTools_Runner_SetPropertyLine_Line,
  Lib_AndroidTools_Runner_SetPropertyLine_Properties,
  Lib_AndroidTools_Runner_SetPropertyLine_RawValue,
  Lib_AndroidTools_Runner_SetPropertyLine_Remainder,
  Lib_AndroidTools_Runner_SetPropertyLine_Returns,
  Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Returns,
  Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Start,
  Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Text,
  Lib_AndroidTools_Runner_UnescapeProperty_Character,
  Lib_AndroidTools_Runner_UnescapeProperty_Escaped,
  Lib_AndroidTools_Runner_UnescapeProperty_Hex,
  Lib_AndroidTools_Runner_UnescapeProperty_Index,
  Lib_AndroidTools_Runner_UnescapeProperty_Result,
  Lib_AndroidTools_Runner_UnescapeProperty_Returns,
  Lib_AndroidTools_Runner_UnescapeProperty_Text,
  Lib_AndroidTools_Runner_UploadSigningFields,
  Lib_AndroidTools_Runner_UploadSigningPrefix_ApplicationId,
  Lib_AndroidTools_Runner_UploadSigningPrefix_Returns,
} from '../types/lib/android-tools.d.ts';

/**
 * Lib - Android Tools.
 *
 * Owns every Gradle, bundletool, and jarsigner subprocess used by Nova's Android
 * release integrations so callers never spawn build tooling directly.
 *
 * @since 0.59.0
 */
export class Runner {
  /**
   * Lib - Android Tools - Upload Signing Fields.
   *
   * Lists the four upload-signing values read by the Android scaffold's Gradle
   * script, in the order Nova reports and prompts for them.
   *
   * @private
   *
   * @since 0.59.0
   */
  static readonly #uploadSigningFields: Lib_AndroidTools_Runner_UploadSigningFields = [
    'STORE_FILE',
    'STORE_PASSWORD',
    'KEY_ALIAS',
    'KEY_PASSWORD',
  ];

  /**
   * Lib - Android Tools - Accepted Jarsigner Exit Codes.
   *
   * Under -strict, jarsigner exits with the OR of its severe warning codes. Only
   * 0 and 4 (self-signed or unvalidated certificate chain) are accepted.
   *
   * @private
   *
   * @since 0.59.0
   */
  static readonly #acceptedJarsignerExitCodes: Lib_AndroidTools_Runner_AcceptedJarsignerExitCodes = [
    0,
    4,
  ];

  /**
   * Lib - Android Tools - Property Escapes.
   *
   * Maps the Java properties escape letters that stand for control characters.
   * Any other escaped character stands for itself, such as a colon or backslash.
   *
   * @private
   *
   * @since 0.59.0
   */
  static readonly #propertyEscapes: Lib_AndroidTools_Runner_PropertyEscapes = new Map([
    [
      'f',
      '\f',
    ],
    [
      'n',
      '\n',
    ],
    [
      'r',
      '\r',
    ],
    [
      't',
      '\t',
    ],
  ]);

  /**
   * Lib - Android Tools - Build Release Bundle.
   *
   * Runs the Gradle wrapper's release bundle task inside the Android workspace.
   * Extra values reach Gradle through the child environment, never the command line.
   *
   * @param {Lib_AndroidTools_Runner_BuildReleaseBundle_WorkspaceDirectory} workspaceDirectory - Workspace directory.
   * @param {Lib_AndroidTools_Runner_BuildReleaseBundle_Environment}        environment        - Environment.
   *
   * @returns {Lib_AndroidTools_Runner_BuildReleaseBundle_Returns}
   *
   * @since 0.59.0
   */
  public static async buildReleaseBundle(workspaceDirectory: Lib_AndroidTools_Runner_BuildReleaseBundle_WorkspaceDirectory, environment: Lib_AndroidTools_Runner_BuildReleaseBundle_Environment = {}): Lib_AndroidTools_Runner_BuildReleaseBundle_Returns {
    const isWindows: Lib_AndroidTools_Runner_BuildReleaseBundle_IsWindows = process.platform === 'win32';
    const command: Lib_AndroidTools_Runner_BuildReleaseBundle_Command = (isWindows === true) ? 'cmd.exe' : 'sh';
    const wrapperArguments: Lib_AndroidTools_Runner_BuildReleaseBundle_WrapperArguments = (isWindows === true) ? [
      '/d',
      '/c',
      'gradlew.bat',
    ] : ['./gradlew'];
    const execution: Lib_AndroidTools_Runner_BuildReleaseBundle_Execution = await Runner.execute(command, [
      ...wrapperArguments,
      ':app:bundleRelease',
      '--no-daemon',
    ], {
      capture: false,
      cwd: workspaceDirectory,
      environment,
    });

    if (execution['exitCode'] !== 0) {
      throw new Error(`Gradle :app:bundleRelease failed with exit code ${execution['exitCode']}.`);
    }

    return join(workspaceDirectory, 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab');
  }

  /**
   * Lib - Android Tools - Upload Signing Prefix.
   *
   * Derives the per-app override prefix from the application ID, so that
   * io.example.app reads IO_EXAMPLE_APP_UPLOAD_* before ANDROID_UPLOAD_*.
   *
   * @param {Lib_AndroidTools_Runner_UploadSigningPrefix_ApplicationId} applicationId - Application id.
   *
   * @returns {Lib_AndroidTools_Runner_UploadSigningPrefix_Returns}
   *
   * @since 0.59.0
   */
  public static uploadSigningPrefix(applicationId: Lib_AndroidTools_Runner_UploadSigningPrefix_ApplicationId): Lib_AndroidTools_Runner_UploadSigningPrefix_Returns {
    return applicationId.toUpperCase().replaceAll('.', '_');
  }

  /**
   * Lib - Android Tools - Resolve Upload Signing.
   *
   * Finds which key and source supply each upload-signing value without returning
   * any password, so callers can report, prompt, or fail without leaking secrets.
   *
   * @param {Lib_AndroidTools_Runner_ResolveUploadSigning_ApplicationId} applicationId - Application id.
   * @param {Lib_AndroidTools_Runner_ResolveUploadSigning_Sources}       sources       - Sources.
   *
   * @returns {Lib_AndroidTools_Runner_ResolveUploadSigning_Returns}
   *
   * @since 0.59.0
   */
  public static async resolveUploadSigning(applicationId: Lib_AndroidTools_Runner_ResolveUploadSigning_ApplicationId, sources: Lib_AndroidTools_Runner_ResolveUploadSigning_Sources): Lib_AndroidTools_Runner_ResolveUploadSigning_Returns {
    const appPrefix: Lib_AndroidTools_Runner_ResolveUploadSigning_AppPrefix = Runner.uploadSigningPrefix(applicationId);
    const userHomeProperties: Lib_AndroidTools_Runner_ResolveUploadSigning_UserHomeProperties = await Runner.readGradleProperties(join(sources['gradleUserHome'], 'gradle.properties'));
    const projectProperties: Lib_AndroidTools_Runner_ResolveUploadSigning_ProjectProperties = await Runner.readGradleProperties(join(sources['workspaceDirectory'], 'gradle.properties'));
    const entries: Lib_AndroidTools_Runner_ResolveUploadSigning_Entries = [];
    let storeFile: Lib_AndroidTools_Runner_ResolveUploadSigning_StoreFile = undefined;

    for (const field of Runner.#uploadSigningFields) {
      const keys: Lib_AndroidTools_Runner_ResolveUploadSigning_Keys = [
        `${appPrefix}_UPLOAD_${field}`,
        `ANDROID_UPLOAD_${field}`,
      ];
      const entry: Lib_AndroidTools_Runner_ResolveUploadSigning_Entry = {
        field,
        keys,
      };

      for (const key of keys) {
        const gradleCandidates: Lib_AndroidTools_Runner_ResolveUploadSigning_GradleCandidates = [
          {
            origin: 'gradle-environment',
            value: sources['environment'][`ORG_GRADLE_PROJECT_${key}`],
          },
          {
            origin: 'gradle-user-home',
            value: userHomeProperties.get(key),
          },
          {
            origin: 'gradle-project',
            value: projectProperties.get(key),
          },
        ];
        const gradleProperty: Lib_AndroidTools_Runner_ResolveUploadSigning_GradleProperty = gradleCandidates.find((candidate) => candidate['value'] !== undefined);
        const candidates: Lib_AndroidTools_Runner_ResolveUploadSigning_Candidates = [
          ...((gradleProperty === undefined) ? [] : [gradleProperty]),
          {
            origin: 'environment',
            value: sources['environment'][key],
          },
        ];
        const match: Lib_AndroidTools_Runner_ResolveUploadSigning_Match = candidates.find((candidate) => candidate['value'] !== undefined && candidate['value'].trim() !== '');

        if (match === undefined) {
          continue;
        }

        Reflect.set(entry, 'key', key);
        Reflect.set(entry, 'origin', match['origin']);

        if (field === 'STORE_FILE') {
          storeFile = match['value'];
        }

        break;
      }

      entries.push(entry);
    }

    return {
      appPrefix,
      entries,
      storeFile,
    };
  }

  /**
   * Lib - Android Tools - Inspect Bundle.
   *
   * Reads the application ID, version name, version code, and signing state of an
   * Android App Bundle with bundletool and jarsigner instead of trusting Gradle files.
   *
   * @param {Lib_AndroidTools_Runner_InspectBundle_BundlePath} bundlePath - Bundle path.
   *
   * @returns {Lib_AndroidTools_Runner_InspectBundle_Returns}
   *
   * @since 0.59.0
   */
  public static async inspectBundle(bundlePath: Lib_AndroidTools_Runner_InspectBundle_BundlePath): Lib_AndroidTools_Runner_InspectBundle_Returns {
    const applicationId: Lib_AndroidTools_Runner_InspectBundle_ApplicationId = await Runner.dumpManifestValue(bundlePath, '/manifest/@package');
    const versionName: Lib_AndroidTools_Runner_InspectBundle_VersionName = await Runner.dumpManifestValue(bundlePath, '/manifest/@android:versionName');
    const versionCodeText: Lib_AndroidTools_Runner_InspectBundle_VersionCodeText = await Runner.dumpManifestValue(bundlePath, '/manifest/@android:versionCode');
    const versionCode: Lib_AndroidTools_Runner_InspectBundle_VersionCode = Number(versionCodeText);

    if (
      Number.isSafeInteger(versionCode) === false
      || String(versionCode) !== versionCodeText
      || versionCode < 1
    ) {
      throw new Error(`The bundle manifest contains an invalid versionCode "${versionCodeText}": ${bundlePath}`);
    }

    const signed: Lib_AndroidTools_Runner_InspectBundle_Signed = await Runner.isBundleSigned(bundlePath);

    return {
      applicationId,
      signed,
      versionCode,
      versionName,
    };
  }

  /**
   * Lib - Android Tools - Execute.
   *
   * Spawns one tool without a shell so paths are never reinterpreted, either
   * streaming output to the developer or capturing it for parsing.
   *
   * @param {Lib_AndroidTools_Runner_Execute_Command}          command          - Command.
   * @param {Lib_AndroidTools_Runner_Execute_CommandArguments} commandArguments - Command arguments.
   * @param {Lib_AndroidTools_Runner_Execute_Options}          options          - Options.
   *
   * @returns {Lib_AndroidTools_Runner_Execute_Returns}
   *
   * @since 0.59.0
   */
  public static execute(command: Lib_AndroidTools_Runner_Execute_Command, commandArguments: Lib_AndroidTools_Runner_Execute_CommandArguments, options: Lib_AndroidTools_Runner_Execute_Options): Lib_AndroidTools_Runner_Execute_Returns {
    const stdoutChunks: Lib_AndroidTools_Runner_Execute_StdoutChunks = [];
    const stderrChunks: Lib_AndroidTools_Runner_Execute_StderrChunks = [];

    return new Promise((promiseResolve, reject) => {
      const child: Lib_AndroidTools_Runner_Execute_Child = spawn(command, commandArguments, {
        cwd: options['cwd'],
        env: {
          ...process.env,
          ...options['environment'],
        },
        shell: false,
        stdio: (options['capture'] === true) ? 'pipe' : 'inherit',
      });

      if (child.stdout !== null) {
        child.stdout.on('data', (chunk): Lib_AndroidTools_Runner_Execute_Data_Returns => {
          stdoutChunks.push(String(chunk));

          return;
        });
      }

      if (child.stderr !== null) {
        child.stderr.on('data', (chunk): Lib_AndroidTools_Runner_Execute_Data_Returns => {
          stderrChunks.push(String(chunk));

          return;
        });
      }

      child.on('close', (code) => {
        const exitCode: Lib_AndroidTools_Runner_Execute_Close_ExitCode = code ?? 1;

        promiseResolve({
          exitCode,
          stderr: stderrChunks.join(''),
          stdout: stdoutChunks.join(''),
        });

        return;
      });

      child.on('error', (error): Lib_AndroidTools_Runner_Execute_Error_Returns => {
        reject(new Error(`Unable to start "${command}". Install it and make sure it is on PATH. ${error.message}`));

        return;
      });

      return;
    });
  }

  /**
   * Lib - Android Tools - Dump Manifest Value.
   *
   * Reads one attribute from the bundle's base manifest through bundletool.
   * Empty or failed lookups stop the release before anything is uploaded.
   *
   * @param {Lib_AndroidTools_Runner_DumpManifestValue_BundlePath} bundlePath - Bundle path.
   * @param {Lib_AndroidTools_Runner_DumpManifestValue_Xpath}      xpath      - Xpath.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_DumpManifestValue_Returns}
   *
   * @since 0.59.0
   */
  private static async dumpManifestValue(bundlePath: Lib_AndroidTools_Runner_DumpManifestValue_BundlePath, xpath: Lib_AndroidTools_Runner_DumpManifestValue_Xpath): Lib_AndroidTools_Runner_DumpManifestValue_Returns {
    const execution: Lib_AndroidTools_Runner_DumpManifestValue_Execution = await Runner.execute('bundletool', [
      'dump',
      'manifest',
      `--bundle=${bundlePath}`,
      `--xpath=${xpath}`,
    ], { capture: true });

    if (execution['exitCode'] !== 0) {
      throw new Error(`bundletool could not read ${xpath} from ${bundlePath}: ${execution['stderr'].trim()}`);
    }

    const value: Lib_AndroidTools_Runner_DumpManifestValue_Value = execution['stdout'].trim();

    if (value === '') {
      throw new Error(`The bundle manifest does not define ${xpath}: ${bundlePath}`);
    }

    return value;
  }

  /**
   * Lib - Android Tools - Is Bundle Signed.
   *
   * Verifies full signature coverage with "jarsigner -verify -strict -verbose".
   * Unsigned, uncovered, or wrongly signed entries fail; the self-signed upload
   * key's certificate warnings (exit code 4 under -strict) are accepted.
   *
   * @param {Lib_AndroidTools_Runner_IsBundleSigned_BundlePath} bundlePath - Bundle path.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_IsBundleSigned_Returns}
   *
   * @since 0.59.0
   */
  private static async isBundleSigned(bundlePath: Lib_AndroidTools_Runner_IsBundleSigned_BundlePath): Lib_AndroidTools_Runner_IsBundleSigned_Returns {
    const execution: Lib_AndroidTools_Runner_IsBundleSigned_Execution = await Runner.execute('jarsigner', [
      '-verify',
      '-strict',
      '-verbose',
      bundlePath,
    ], { capture: true });
    const output: Lib_AndroidTools_Runner_IsBundleSigned_Output = [
      execution['stdout'],
      execution['stderr'],
    ].join('\n');

    if (output.includes('jar is unsigned') === true || output.includes('jar verified') === false) {
      return false;
    }

    const lines: Lib_AndroidTools_Runner_IsBundleSigned_Lines = output.split('\n');

    // Gradle-signed bundles list every entry as "signed in JarFile but is not signed in JarInputStream"; that notice is not an unsigned warning.
    const warningLines: Lib_AndroidTools_Runner_IsBundleSigned_WarningLines = lines.filter((line) => LIB_REGEX_JARSIGNER_JAR_INPUT_STREAM_WARNING.test(line) === false);
    const hasUnsignedWarning: Lib_AndroidTools_Runner_IsBundleSigned_HasUnsignedWarning = warningLines.some((line) => LIB_REGEX_JARSIGNER_UNSIGNED_WARNING.test(line));

    if (Runner.#acceptedJarsignerExitCodes.includes(execution['exitCode']) === false || hasUnsignedWarning === true) {
      return false;
    }

    const unsignedEntries: Lib_AndroidTools_Runner_IsBundleSigned_UnsignedEntries = lines.filter((line) => Runner.isUnsignedEntry(line));

    return unsignedEntries.length === 0;
  }

  /**
   * Lib - Android Tools - Is Unsigned Entry.
   *
   * Reads one verbose jarsigner line and reports whether it lists a file entry
   * without the "s" marker. Directories and META-INF signature files are skipped.
   *
   * @param {Lib_AndroidTools_Runner_IsUnsignedEntry_Line} line - Line.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_IsUnsignedEntry_Returns}
   *
   * @since 0.59.0
   */
  private static isUnsignedEntry(line: Lib_AndroidTools_Runner_IsUnsignedEntry_Line): Lib_AndroidTools_Runner_IsUnsignedEntry_Returns {
    const match: Lib_AndroidTools_Runner_IsUnsignedEntry_Match = LIB_REGEX_JARSIGNER_VERBOSE_ENTRY.exec(line);

    if (match === null) {
      return false;
    }

    const markers: Lib_AndroidTools_Runner_IsUnsignedEntry_Markers = match[1] ?? '';
    const name: Lib_AndroidTools_Runner_IsUnsignedEntry_Name = (match[2] ?? '').trim();

    if (name.endsWith('/') === true || LIB_REGEX_JARSIGNER_SIGNATURE_FILE.test(name) === true) {
      return false;
    }

    return markers.includes('s') === false;
  }

  /**
   * Lib - Android Tools - Parse Gradle Properties.
   *
   * Parses gradle.properties text with Java properties rules: comments, line
   * continuations, "=", ":", or whitespace separators, and backslash escapes.
   *
   * @param {Lib_AndroidTools_Runner_ParseGradleProperties_Content} content - Content.
   *
   * @returns {Lib_AndroidTools_Runner_ParseGradleProperties_Returns}
   *
   * @since 0.59.0
   */
  public static parseGradleProperties(content: Lib_AndroidTools_Runner_ParseGradleProperties_Content): Lib_AndroidTools_Runner_ParseGradleProperties_Returns {
    const properties: Lib_AndroidTools_Runner_ParseGradleProperties_Properties = new Map();
    const naturalLines: Lib_AndroidTools_Runner_ParseGradleProperties_NaturalLines = content.replaceAll('\r\n', '\n').replaceAll('\r', '\n').split('\n');
    let logicalLine: Lib_AndroidTools_Runner_ParseGradleProperties_LogicalLine = '';
    let isContinuing: Lib_AndroidTools_Runner_ParseGradleProperties_IsContinuing = false;

    for (const naturalLine of naturalLines) {
      const strippedLine: Lib_AndroidTools_Runner_ParseGradleProperties_StrippedLine = Runner.stripLeadingPropertyWhitespace(naturalLine);

      if (
        isContinuing === false
        && (
          strippedLine === ''
          || strippedLine.startsWith('#') === true
          || strippedLine.startsWith('!') === true
        )
      ) {
        continue;
      }

      let trailingBackslashes: Lib_AndroidTools_Runner_ParseGradleProperties_TrailingBackslashes = 0;

      while (trailingBackslashes < strippedLine.length && strippedLine.charAt(strippedLine.length - 1 - trailingBackslashes) === '\\') {
        trailingBackslashes += 1;
      }

      if (trailingBackslashes % 2 === 1) {
        logicalLine += strippedLine.slice(0, -1);
        isContinuing = true;

        continue;
      }

      logicalLine += strippedLine;
      isContinuing = false;

      Runner.setPropertyLine(properties, logicalLine);

      logicalLine = '';
    }

    if (isContinuing === true && logicalLine !== '') {
      Runner.setPropertyLine(properties, logicalLine);
    }

    return properties;
  }

  /**
   * Lib - Android Tools - Read Gradle Properties.
   *
   * Reads one gradle.properties file and parses it with Java properties rules.
   * A missing file yields no properties; values are never logged.
   *
   * @param {Lib_AndroidTools_Runner_ReadGradleProperties_FilePath} filePath - File path.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_ReadGradleProperties_Returns}
   *
   * @since 0.59.0
   */
  private static async readGradleProperties(filePath: Lib_AndroidTools_Runner_ReadGradleProperties_FilePath): Lib_AndroidTools_Runner_ReadGradleProperties_Returns {
    const properties: Lib_AndroidTools_Runner_ReadGradleProperties_Properties = new Map();

    if (await pathExists(filePath) === false) {
      return properties;
    }

    const content: Lib_AndroidTools_Runner_ReadGradleProperties_Content = await fs.readFile(filePath, 'utf-8');

    return Runner.parseGradleProperties(content);
  }

  /**
   * Lib - Android Tools - Set Property Line.
   *
   * Splits one logical properties line at the first unescaped "=", ":", or
   * whitespace and stores its unescaped key and value.
   *
   * @param {Lib_AndroidTools_Runner_SetPropertyLine_Properties} properties - Properties.
   * @param {Lib_AndroidTools_Runner_SetPropertyLine_Line}       line       - Line.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_SetPropertyLine_Returns}
   *
   * @since 0.59.0
   */
  private static setPropertyLine(properties: Lib_AndroidTools_Runner_SetPropertyLine_Properties, line: Lib_AndroidTools_Runner_SetPropertyLine_Line): Lib_AndroidTools_Runner_SetPropertyLine_Returns {
    let keyEnd: Lib_AndroidTools_Runner_SetPropertyLine_KeyEnd = 0;

    while (keyEnd < line.length) {
      const character: Lib_AndroidTools_Runner_SetPropertyLine_Character = line.charAt(keyEnd);

      if (character === '\\') {
        keyEnd += 2;

        continue;
      }

      if (
        character === '='
        || character === ':'
        || Runner.isPropertyWhitespace(character) === true
      ) {
        break;
      }

      keyEnd += 1;
    }

    keyEnd = Math.min(keyEnd, line.length);

    const remainder: Lib_AndroidTools_Runner_SetPropertyLine_Remainder = Runner.stripLeadingPropertyWhitespace(line.slice(keyEnd));
    const hasSeparator: Lib_AndroidTools_Runner_SetPropertyLine_HasSeparator = remainder.startsWith('=') === true || remainder.startsWith(':') === true;
    const rawValue: Lib_AndroidTools_Runner_SetPropertyLine_RawValue = (hasSeparator === true) ? Runner.stripLeadingPropertyWhitespace(remainder.slice(1)) : remainder;

    properties.set(Runner.unescapeProperty(line.slice(0, keyEnd)), Runner.unescapeProperty(rawValue));

    return;
  }

  /**
   * Lib - Android Tools - Unescape Property.
   *
   * Resolves Java properties backslash escapes for tab, newline, return, form feed,
   * and uXXXX code units; any other escaped character stands for itself.
   *
   * @param {Lib_AndroidTools_Runner_UnescapeProperty_Text} text - Text.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_UnescapeProperty_Returns}
   *
   * @since 0.59.0
   */
  private static unescapeProperty(text: Lib_AndroidTools_Runner_UnescapeProperty_Text): Lib_AndroidTools_Runner_UnescapeProperty_Returns {
    let result: Lib_AndroidTools_Runner_UnescapeProperty_Result = '';
    let index: Lib_AndroidTools_Runner_UnescapeProperty_Index = 0;

    while (index < text.length) {
      const character: Lib_AndroidTools_Runner_UnescapeProperty_Character = text.charAt(index);

      if (character !== '\\' || index + 1 >= text.length) {
        result += character;
        index += 1;

        continue;
      }

      const escaped: Lib_AndroidTools_Runner_UnescapeProperty_Escaped = text.charAt(index + 1);

      if (escaped === 'u') {
        const hex: Lib_AndroidTools_Runner_UnescapeProperty_Hex = text.slice(index + 2, index + 6);

        if (hex.length !== 4 || [...hex].every((digit) => '0123456789abcdefABCDEF'.includes(digit)) === false) {
          throw new Error('gradle.properties contains a malformed \\uXXXX escape.');
        }

        result += String.fromCharCode(Number.parseInt(hex, 16));
        index += 6;

        continue;
      }

      result += Runner.#propertyEscapes.get(escaped) ?? escaped;
      index += 2;
    }

    return result;
  }

  /**
   * Lib - Android Tools - Strip Leading Property Whitespace.
   *
   * Removes the leading spaces, tabs, and form feeds that Java properties ignore.
   * Trailing whitespace is part of a value and is preserved.
   *
   * @param {Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Text} text - Text.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Returns}
   *
   * @since 0.59.0
   */
  private static stripLeadingPropertyWhitespace(text: Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Text): Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Returns {
    let start: Lib_AndroidTools_Runner_StripLeadingPropertyWhitespace_Start = 0;

    while (start < text.length && Runner.isPropertyWhitespace(text.charAt(start)) === true) {
      start += 1;
    }

    return text.slice(start);
  }

  /**
   * Lib - Android Tools - Is Property Whitespace.
   *
   * Matches the space, tab, and form feed characters that Java properties treat
   * as whitespace between keys, separators, and values.
   *
   * @param {Lib_AndroidTools_Runner_IsPropertyWhitespace_Character} character - Character.
   *
   * @private
   *
   * @returns {Lib_AndroidTools_Runner_IsPropertyWhitespace_Returns}
   *
   * @since 0.59.0
   */
  private static isPropertyWhitespace(character: Lib_AndroidTools_Runner_IsPropertyWhitespace_Character): Lib_AndroidTools_Runner_IsPropertyWhitespace_Returns {
    return (
      character === ' '
      || character === '\t'
      || character === '\f'
    );
  }
}
