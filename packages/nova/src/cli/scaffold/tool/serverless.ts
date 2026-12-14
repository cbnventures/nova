import {
  access,
  readFile,
  writeFile,
} from 'node:fs/promises';
import { join } from 'node:path';

import { renderIgnoreFile } from '../../../lib/ignore-files.js';
import { Runner as LibNovaConfig } from '../../../lib/nova-config.js';
import {
  LIB_REGEX_PLACEHOLDER_PROJECT_REPOSITORY,
  LIB_REGEX_PLACEHOLDER_SERVERLESS_TARGET,
} from '../../../lib/regex.js';
import { runScaffold } from '../../../lib/scaffold.js';
import { isPlainObject, saveGeneratedFile } from '../../../lib/utility.js';

import type {
  Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Answers,
  Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Returns,
  Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Answers,
  Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Returns,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Bundles,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ConfigFilePath,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ConfigRoot,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Content,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_GitignoreEntry,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_IgnoreFiles,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ParsedConfig,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Patterns,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_RawConfig,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_RequiredPatterns,
  Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Returns,
  Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Returns,
  Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Value,
  Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Config,
  Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ConfigFilePath,
  Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ConfigRoot,
  Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ProjectRepository,
  Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Returns,
  Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Urls,
  Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_WorkspaceName,
  Cli_Scaffold_Tool_Serverless_Runner_Run_Options,
  Cli_Scaffold_Tool_Serverless_Runner_Run_Returns,
  Cli_Scaffold_Tool_Serverless_TemplateQuestions,
} from '../../../types/cli/scaffold/tool/serverless.d.ts';

/**
 * CLI - Scaffold - Tool - Serverless - Template Questions.
 *
 * Selects the serverless platform without exposing separate public scaffolds
 * for each provider.
 *
 * @since 0.32.0
 */
export const cliScaffoldToolServerlessTemplateQuestions: Cli_Scaffold_Tool_Serverless_TemplateQuestions = [{
  choices: [
    {
      title: 'Cloudflare Workers (default)',
      description: 'Deploy the service with Wrangler to Cloudflare Workers',
      value: 'cloudflare-workers',
    },
    {
      title: 'Vercel Functions',
      description: 'Deploy the service with the Vercel CLI to Vercel Functions',
      value: 'vercel-functions',
    },
  ],
  defaultValue: 'cloudflare-workers',
  flag: '--target',
  initial: 0,
  message: 'Select a serverless deployment target:',
  name: 'target',
  placeholder: LIB_REGEX_PLACEHOLDER_SERVERLESS_TARGET,
}];

/**
 * CLI - Scaffold - Tool - Serverless - Resolve Workspace Template Subpaths.
 *
 * Composes the provider layer after the shared answer resolver validates the
 * selected target, keeping Vercel Functions on node-cli-core while Cloudflare
 * Workers uses its own self-contained CLI and adapter layout.
 *
 * @param {Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Answers} answers - Answers.
 *
 * @returns {Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Returns}
 *
 * @since 0.32.0
 */
function resolveWorkspaceTemplateSubpaths(answers: Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Answers): Cli_Scaffold_Tool_Serverless_ResolveWorkspaceTemplateSubpaths_Returns {
  if (answers.get('target') === 'vercel-functions') {
    return [
      'scaffold-options/package/node-cli-core',
      'scaffold-options/tool/serverless/vercel-functions',
    ];
  }

  return ['scaffold-options/tool/serverless/cloudflare-workers'];
}

/**
 * CLI - Scaffold - Tool - Serverless - Resolve Root Template Subpaths.
 *
 * Adds the root config.sample.json companion file for Cloudflare Workers
 * scaffolds without touching Vercel Functions projects.
 *
 * @param {Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Answers} answers - Answers.
 *
 * @returns {Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Returns}
 *
 * @since 0.63.0
 */
function resolveRootTemplateSubpaths(answers: Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Answers): Cli_Scaffold_Tool_Serverless_ResolveRootTemplateSubpaths_Returns {
  if (answers.get('target') === 'vercel-functions') {
    return [];
  }

  return ['scaffold-options/tool/serverless/cloudflare-workers-root'];
}

/**
 * CLI - Scaffold - Tool - Serverless.
 *
 * Scaffolds a trackable Node.js CLI paired with a user-deployed serverless
 * service on one explicitly selected platform.
 *
 * @since 0.32.0
 */
export class Runner {
  /**
   * CLI - Scaffold - Tool - Serverless - Run.
   *
   * Delegates project creation, registration, installation, and target-layer
   * composition to Nova's shared scaffold pipeline.
   *
   * @param {Cli_Scaffold_Tool_Serverless_Runner_Run_Options} options - Options.
   *
   * @returns {Cli_Scaffold_Tool_Serverless_Runner_Run_Returns}
   *
   * @since 0.32.0
   */
  public static async run(options: Cli_Scaffold_Tool_Serverless_Runner_Run_Options): Cli_Scaffold_Tool_Serverless_Runner_Run_Returns {
    await runScaffold(options, {
      allowScriptProfiles: [
        'esbuild',
        'file-watching',
      ],
      category: 'tool',
      displayName: 'Serverless Tool',
      importMetaUrl: import.meta.url,
      platforms: [
        'nodejs',
        'web',
      ],
      projectFinalizer: async (_workspaceDirectory, _workspaceName, configRoot, answers) => {
        if (answers.get('target') !== 'vercel-functions') {
          await Runner.configureCloudflareGitignore(configRoot);
        }

        return;
      },

      // A serverless tool deploys to its platform, not to npm, so it starts out trackable,
      // the way a new package.json starts out private. Publishing it to npm is a deliberate
      // later change to "distributable".
      publishesToNpm: false,
      resolveAllowScriptProfiles: (answers) => (answers.get('target') === 'cloudflare-workers') ? ['cloudflare'] : [],
      resolveArtifact: (workspaceRelPath, workspacePackageName, answers) => ({
        name: workspacePackageName,
        build: [workspaceRelPath],
        sources: (answers.get('target') === 'cloudflare-workers') ? [
          {
            from: `${workspaceRelPath}/package.json`,
            to: './package.json',
          },
          {
            from: `${workspaceRelPath}/build`,
            to: './build',
          },
        ] : [
          {
            from: `${workspaceRelPath}/package.json`,
            to: './package.json',
          },
          {
            from: `${workspaceRelPath}/api`,
            to: './api',
          },
          {
            from: `${workspaceRelPath}/bin`,
            to: './bin',
          },
          {
            from: `${workspaceRelPath}/build`,
            to: './build',
          },
          {
            from: `${workspaceRelPath}/src/function`,
            to: './src/function',
          },
          {
            from: `${workspaceRelPath}/src/types/api`,
            to: './src/types/api',
          },
          {
            from: `${workspaceRelPath}/src/types/function`,
            to: './src/types/function',
          },
          {
            from: `${workspaceRelPath}/vercel.json`,
            to: './vercel.json',
          },
        ],
      }),
      resolveReplacements: Runner['resolveReplacements'],
      resolveRootTemplateSubpaths,
      resolveWorkspaceTemplateSubpaths,
      templateQuestions: cliScaffoldToolServerlessTemplateQuestions,
      templateSubpath: 'scaffold/tool/serverless',
      typeName: 'serverless',
    });

    return;
  }

  /**
   * CLI - Scaffold - Tool - Serverless - Configure Cloudflare Gitignore.
   *
   * Adds the Cloudflare Workers ignore rules to nova.config.json and
   * regenerates the root .gitignore so wrangler.toml and config.json stay
   * untracked alongside the gitignored worker-configuration.d.ts file.
   *
   * @param {Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ConfigRoot} configRoot - Config root.
   *
   * @private
   *
   * @returns {Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Returns}
   *
   * @since 0.63.0
   */
  private static async configureCloudflareGitignore(configRoot: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ConfigRoot): Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Returns {
    const configFilePath: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ConfigFilePath = join(configRoot, 'nova.config.json');
    const rawConfig: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_RawConfig = await readFile(configFilePath, 'utf-8');
    const parsedConfig: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ParsedConfig = JSON.parse(rawConfig) as Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_ParsedConfig;
    const ignoreFiles: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_IgnoreFiles = (isPlainObject(parsedConfig['ignoreFiles']) === true) ? parsedConfig['ignoreFiles'] : {};
    const gitignoreEntry: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_GitignoreEntry = (isPlainObject(ignoreFiles['./.gitignore']) === true) ? ignoreFiles['./.gitignore'] : {};
    const bundles: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Bundles = (
      Array.isArray(gitignoreEntry['bundles']) === true
      && gitignoreEntry['bundles'].every((bundle) => typeof bundle === 'string' && bundle.trim() !== '') === true
    ) ? [...gitignoreEntry['bundles']] : ['nova'];
    const patterns: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Patterns = (
      Array.isArray(gitignoreEntry['patterns']) === true
      && gitignoreEntry['patterns'].every((pattern) => typeof pattern === 'string' && pattern.trim() !== '') === true
    ) ? [...gitignoreEntry['patterns']] : [];
    const requiredPatterns: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_RequiredPatterns = [
      'wrangler.toml',
      'config.json',
    ];

    for (const requiredPattern of requiredPatterns) {
      if (patterns.includes(requiredPattern) === false) {
        patterns.push(requiredPattern);
      }
    }

    Reflect.set(ignoreFiles, './.gitignore', {
      bundles,
      patterns,
    });
    Reflect.set(parsedConfig, 'ignoreFiles', ignoreFiles);

    await writeFile(configFilePath, `${JSON.stringify(parsedConfig, null, 2)}\n`, 'utf-8');

    const content: Cli_Scaffold_Tool_Serverless_Runner_ConfigureCloudflareGitignore_Content = await renderIgnoreFile('./.gitignore', {
      bundles,
      patterns,
    });

    await saveGeneratedFile(join(configRoot, '.gitignore'), content, true, {
      command: 'nova generate must-haves ignore-files',
      docsSlug: 'cli/generators/must-haves/ignore-files',
      mode: 'strict',
    }, false);

    return;
  }

  /**
   * CLI - Scaffold - Tool - Serverless - Resolve Replacements.
   *
   * Reads the project repository URL before templates are written so both
   * provider homepages can link back to the generated project's source.
   *
   * @param {Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_WorkspaceName} _workspaceName - Workspace name.
   * @param {Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ConfigRoot}    configRoot     - Config root.
   *
   * @private
   *
   * @returns {Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Returns}
   *
   * @since 0.39.0
   */
  private static async resolveReplacements(_workspaceName: Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_WorkspaceName, configRoot: Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ConfigRoot): Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Returns {
    const configFilePath: Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ConfigFilePath = join(configRoot, 'nova.config.json');

    try {
      await access(configFilePath);
    } catch {
      return new Map([[
        LIB_REGEX_PLACEHOLDER_PROJECT_REPOSITORY,
        '',
      ]]);
    }

    const config: Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Config = await new LibNovaConfig().load(configRoot);
    const urls: Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_Urls = config['urls'] ?? {};
    const projectRepository: Cli_Scaffold_Tool_Serverless_Runner_ResolveReplacements_ProjectRepository = urls['repository'] ?? '';

    return new Map([[
      LIB_REGEX_PLACEHOLDER_PROJECT_REPOSITORY,
      Runner.escapeTypeScriptSingleQuoted(projectRepository),
    ]]);
  }

  /**
   * CLI - Scaffold - Tool - Serverless - Escape Type Script Single Quoted.
   *
   * Escapes project-controlled values for TypeScript single-quoted literals.
   * The generated renderer separately escapes the value for HTML attributes.
   *
   * @param {Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Value} value - Value.
   *
   * @private
   *
   * @returns {Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Returns}
   *
   * @since 0.39.0
   */
  private static escapeTypeScriptSingleQuoted(value: Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Value): Cli_Scaffold_Tool_Serverless_Runner_EscapeTypeScriptSingleQuoted_Returns {
    return value.replaceAll('\\', '\\\\').replaceAll('\'', '\\\'');
  }
}
