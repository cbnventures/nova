import {
  existsSync,
  readFileSync,
} from 'node:fs';
import {
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from 'node:path';

import { isPlainObject } from '../lib/utility.js';

import type {
  Toolkit_VitestCoverage_Runner_FindConfigPath_CandidatePath,
  Toolkit_VitestCoverage_Runner_FindConfigPath_CurrentDirectory,
  Toolkit_VitestCoverage_Runner_FindConfigPath_ParentDirectory,
  Toolkit_VitestCoverage_Runner_FindConfigPath_Returns,
  Toolkit_VitestCoverage_Runner_FindConfigPath_StartDirectory,
  Toolkit_VitestCoverage_Runner_Minimum_Returns,
  Toolkit_VitestCoverage_Runner_Minimum_StartDirectory,
  Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config,
  Toolkit_VitestCoverage_Runner_MinimumFromConfig_Coverage,
  Toolkit_VitestCoverage_Runner_MinimumFromConfig_Returns,
  Toolkit_VitestCoverage_Runner_MinimumFromConfig_Settings,
  Toolkit_VitestCoverage_Runner_MinimumFromConfig_Value,
  Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config,
  Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Excludes,
  Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_NestedPath,
  Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Returns,
  Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_StartDirectory,
  Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_WorkspaceDirectory,
  Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Workspaces,
  Toolkit_VitestCoverage_Runner_Options_Config,
  Toolkit_VitestCoverage_Runner_Options_Exclude,
  Toolkit_VitestCoverage_Runner_Options_Minimum,
  Toolkit_VitestCoverage_Runner_Options_Options,
  Toolkit_VitestCoverage_Runner_Options_Returns,
  Toolkit_VitestCoverage_Runner_Options_StartDirectory,
  Toolkit_VitestCoverage_Runner_ReadConfig_ConfigPath,
  Toolkit_VitestCoverage_Runner_ReadConfig_Parsed,
  Toolkit_VitestCoverage_Runner_ReadConfig_RawFile,
  Toolkit_VitestCoverage_Runner_ReadConfig_Returns,
  Toolkit_VitestCoverage_Runner_ReadConfig_StartDirectory,
} from '../types/toolkit/vitest-coverage.d.ts';

/**
 * Toolkit - Vitest Coverage.
 *
 * Builds the Vitest coverage options a scaffolded workspace uses.
 * The minimum comes from "settings.coverage.minimum" in the nearest nova.config.json,
 * so one setting drives every workspace's thresholds.
 *
 * @since 0.49.0
 */
class Runner {
  /**
   * Toolkit - Vitest Coverage - Options.
   *
   * Returns the v8 provider writing "coverage/coverage-summary.json",
   * "include" and "exclude" patterns (nested workspaces are always excluded),
   * and thresholds from the configured minimum so the run fails below it.
   *
   * @param {Toolkit_VitestCoverage_Runner_Options_Options} options - Options.
   *
   * @returns {Toolkit_VitestCoverage_Runner_Options_Returns}
   *
   * @since 0.49.0
   */
  public static options(options: Toolkit_VitestCoverage_Runner_Options_Options = {}): Toolkit_VitestCoverage_Runner_Options_Returns {
    const startDirectory: Toolkit_VitestCoverage_Runner_Options_StartDirectory = options['startDirectory'] ?? process.cwd();
    const config: Toolkit_VitestCoverage_Runner_Options_Config = Runner.readConfig(startDirectory);
    const minimum: Toolkit_VitestCoverage_Runner_Options_Minimum = Runner.minimumFromConfig(config);
    const exclude: Toolkit_VitestCoverage_Runner_Options_Exclude = [
      ...(options['exclude'] ?? []),
      ...Runner.nestedWorkspaceExcludes(startDirectory, config),
    ];

    return {
      provider: 'v8',
      reporter: [
        'text-summary',
        'json-summary',
      ],
      reportsDirectory: './coverage',
      ...((options['include'] === undefined) ? {} : { include: options['include'] }),
      ...((exclude.length === 0) ? {} : { exclude }),
      ...((minimum === undefined) ? {} : {
        thresholds: {
          branches: minimum,
          functions: minimum,
          lines: minimum,
          statements: minimum,
        },
      }),
    };
  }

  /**
   * Toolkit - Vitest Coverage - Minimum.
   *
   * Reads "settings.coverage.minimum" from the nearest nova.config.json,
   * returning undefined when there is no config or minimum, and throwing when
   * the value is not a number from 0 to 100.
   *
   * @param {Toolkit_VitestCoverage_Runner_Minimum_StartDirectory} startDirectory - Start directory.
   *
   * @returns {Toolkit_VitestCoverage_Runner_Minimum_Returns}
   *
   * @since 0.49.0
   */
  public static minimum(startDirectory: Toolkit_VitestCoverage_Runner_Minimum_StartDirectory): Toolkit_VitestCoverage_Runner_Minimum_Returns {
    return Runner.minimumFromConfig(Runner.readConfig(startDirectory));
  }

  /**
   * Toolkit - Vitest Coverage - Minimum From Config.
   *
   * Validates and returns "settings.coverage.minimum" from an already
   * parsed nova.config.json.
   *
   * @param {Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config} config - Config.
   *
   * @private
   *
   * @returns {Toolkit_VitestCoverage_Runner_MinimumFromConfig_Returns}
   *
   * @since 0.70.0
   */
  private static minimumFromConfig(config: Toolkit_VitestCoverage_Runner_MinimumFromConfig_Config): Toolkit_VitestCoverage_Runner_MinimumFromConfig_Returns {
    if (config === undefined) {
      return undefined;
    }

    const settings: Toolkit_VitestCoverage_Runner_MinimumFromConfig_Settings = (isPlainObject(config['parsed']) === true) ? config['parsed']['settings'] : undefined;
    const coverage: Toolkit_VitestCoverage_Runner_MinimumFromConfig_Coverage = (isPlainObject(settings) === true) ? settings['coverage'] : undefined;
    const value: Toolkit_VitestCoverage_Runner_MinimumFromConfig_Value = (isPlainObject(coverage) === true) ? coverage['minimum'] : undefined;

    if (value === undefined) {
      return undefined;
    }

    if (
      typeof value !== 'number'
      || Number.isFinite(value) === false
      || value < 0
      || value > 100
    ) {
      throw new Error(`VitestCoverage: "settings.coverage.minimum" in "${config['configPath']}" must be a number from 0 to 100.`);
    }

    return value;
  }

  /**
   * Toolkit - Vitest Coverage - Nested Workspace Excludes.
   *
   * Lists "<path>/**" patterns for nova.config.json workspaces inside the
   * start directory, so a workspace never counts code owned by a workspace
   * nested in it.
   *
   * @param {Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_StartDirectory} startDirectory - Start directory.
   * @param {Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config}         config         - Config.
   *
   * @private
   *
   * @returns {Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Returns}
   *
   * @since 0.70.0
   */
  private static nestedWorkspaceExcludes(startDirectory: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_StartDirectory, config: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Config): Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Returns {
    if (config === undefined) {
      return [];
    }

    const workspaces: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Workspaces = (isPlainObject(config['parsed']) === true) ? config['parsed']['workspaces'] : undefined;

    if (isPlainObject(workspaces) === false) {
      return [];
    }

    const workspaceDirectory: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_WorkspaceDirectory = resolve(startDirectory);
    const excludes: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_Excludes = [];

    for (const workspacePath of Object.keys(workspaces)) {
      const nestedPath: Toolkit_VitestCoverage_Runner_NestedWorkspaceExcludes_NestedPath = relative(workspaceDirectory, resolve(dirname(config['configPath']), workspacePath));

      if (
        nestedPath === ''
        || nestedPath.startsWith('..') === true
        || isAbsolute(nestedPath) === true
      ) {
        continue;
      }

      excludes.push(`${nestedPath.split(sep).join('/')}/**`);
    }

    return excludes;
  }

  /**
   * Toolkit - Vitest Coverage - Read Config.
   *
   * Finds the nearest nova.config.json and parses it once. Returns
   * undefined when there is none, and throws when it cannot be read or
   * parsed.
   *
   * @param {Toolkit_VitestCoverage_Runner_ReadConfig_StartDirectory} startDirectory - Start directory.
   *
   * @private
   *
   * @returns {Toolkit_VitestCoverage_Runner_ReadConfig_Returns}
   *
   * @since 0.70.0
   */
  private static readConfig(startDirectory: Toolkit_VitestCoverage_Runner_ReadConfig_StartDirectory): Toolkit_VitestCoverage_Runner_ReadConfig_Returns {
    const configPath: Toolkit_VitestCoverage_Runner_ReadConfig_ConfigPath = Runner.findConfigPath(startDirectory);

    if (configPath === undefined) {
      return undefined;
    }

    try {
      const rawFile: Toolkit_VitestCoverage_Runner_ReadConfig_RawFile = readFileSync(configPath, 'utf-8');
      const parsed: Toolkit_VitestCoverage_Runner_ReadConfig_Parsed = JSON.parse(rawFile);

      return {
        configPath,
        parsed,
      };
    } catch (error) {
      throw new Error(`VitestCoverage: could not read or parse "${configPath}": ${String(error)}`);
    }
  }

  /**
   * Toolkit - Vitest Coverage - Find Config Path.
   *
   * Ascends from the start directory until a directory holds a nova.config.json file,
   * returning undefined when the filesystem root is reached first.
   *
   * @param {Toolkit_VitestCoverage_Runner_FindConfigPath_StartDirectory} startDirectory - Start directory.
   *
   * @private
   *
   * @returns {Toolkit_VitestCoverage_Runner_FindConfigPath_Returns}
   *
   * @since 0.49.0
   */
  private static findConfigPath(startDirectory: Toolkit_VitestCoverage_Runner_FindConfigPath_StartDirectory): Toolkit_VitestCoverage_Runner_FindConfigPath_Returns {
    let currentDirectory: Toolkit_VitestCoverage_Runner_FindConfigPath_CurrentDirectory = startDirectory;

    while (true) {
      const candidatePath: Toolkit_VitestCoverage_Runner_FindConfigPath_CandidatePath = join(currentDirectory, 'nova.config.json');

      if (existsSync(candidatePath) === true) {
        return candidatePath;
      }

      const parentDirectory: Toolkit_VitestCoverage_Runner_FindConfigPath_ParentDirectory = dirname(currentDirectory);

      if (parentDirectory === currentDirectory) {
        return undefined;
      }

      currentDirectory = parentDirectory;
    }
  }
}

export default Runner;
