import {
  mkdtempSync,
  readFileSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import {
  createCommandRunner,
  resolveCorepackInvocation,
} from '../../lib/scaffold-commands.mjs';
import {
  verifyCloudflareCliRuntime,
  verifyCloudflareWorkerRuntime,
  verifyGithubActionRuntime,
  verifyHomebridgeUtilityRuntime,
  verifyInstalledNovaHelp,
  verifyInstalledThemeNovaHelp,
  verifyInstallScriptDecisions,
  verifyNodeCliRuntime,
  verifyVercelFunctionRuntime,
} from '../../lib/scaffold-verify-runtimes.mjs';
import { writeFixtureFile } from './fixtures/generated-project.mjs';

/**
 * Tests - Lib - Scaffold Verify Runtimes - Project Directory.
 *
 * Answers one npm invocation in place of the real package manager: returns
 * the command output, or a failed attempt result for expected failures.
 *
 * @typedef {(npmArgs: string[]) => string | { status: number, stderr: string, stdout: string }} TestsLibScaffoldVerifyRuntimesNpmHandler
 *
 * @since 0.0.0
 */

let projectDirectory = '';
let npmRuns = /** @type {string[][]} */ ([]);

/**
 * Tests - Lib - Scaffold Verify Runtimes - Corepack Script.
 *
 * The Corepack entry point every npm call is routed through.
 * The hybrid runner uses it to tell npm calls apart.
 *
 * @since 0.0.0
 */
const corepackScript = resolveCorepackInvocation([])['commandArguments'][0];

/**
 * Tests - Lib - Scaffold Verify Runtimes - Hybrid Runner.
 *
 * Runs real Node.js commands but answers npm calls from a handler, so a
 * verifier can execute fixture programs without a package manager.
 *
 * @param {TestsLibScaffoldVerifyRuntimesNpmHandler} handleNpm - Handle npm.
 *
 * @returns {import('../../lib/scaffold-commands.mjs').LibScaffoldCommandsRunner}
 *
 * @since 0.0.0
 */
function hybridRunner(handleNpm) {
  const realRunner = createCommandRunner();

  /**
   * Tests - Lib - Scaffold Verify Runtimes - Hybrid Runner - npm Arguments.
   *
   * Returns the npm arguments of a Corepack launch, or undefined when the
   * launch is some other command.
   *
   * @param {string}   command - Command.
   * @param {string[]} args    - Args.
   *
   * @returns {string[] | undefined}
   *
   * @since 0.0.0
   */
  const npmArguments = (command, args) => {
    const isCorepackNpm = command === process.execPath
      && args[0] === corepackScript
      && args[1] === 'npm';

    return (isCorepackNpm === true) ? args.slice(2) : undefined;
  };

  return {
    attempt: (command, args, cwd, env) => {
      const npmArgs = npmArguments(command, args);

      if (npmArgs === undefined) {
        return realRunner.attempt(command, args, cwd, env);
      }

      const response = handleNpm(npmArgs);

      if (typeof response === 'string') {
        return {
          error: undefined,
          status: 0,
          stderr: '',
          stdout: response,
        };
      }

      return {
        error: undefined,
        ...response,
      };
    },
    discard: realRunner.discard,
    read: (command, args, cwd, env) => {
      const npmArgs = npmArguments(command, args);

      if (npmArgs === undefined) {
        return realRunner.read(command, args, cwd, env);
      }

      const response = handleNpm(npmArgs);

      return (typeof response === 'string') ? response : response['stdout'];
    },
    run: (command, args, cwd) => {
      const npmArgs = npmArguments(command, args);

      if (npmArgs === undefined) {
        realRunner.run(command, args, cwd);

        return;
      }

      npmRuns.push(npmArgs);

      return;
    },
  };
}

/**
 * Tests - Lib - Scaffold Verify Runtimes - Write Bin Links.
 *
 * Creates the node_modules/.bin entries npm would link for the generated
 * executables, using the platform's launcher name.
 *
 * @param {string[]} names - Names.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function writeBinLinks(names) {
  for (const name of names) {
    const executable = (process.platform === 'win32') ? `${name}.cmd` : name;

    writeFixtureFile(join(projectDirectory, 'node_modules', '.bin', executable), '');
  }

  return;
}

/**
 * Tests - Lib - Scaffold Verify Runtimes - Node CLI Responses.
 *
 * Builds the npm handler for a healthy generated Node CLI, with optional
 * overrides for the status, help, version, or unknown-command replies.
 *
 * @param {Record<string, string | { status: number, stderr: string, stdout: string }>} [overrides] - Overrides.
 *
 * @returns {TestsLibScaffoldVerifyRuntimesNpmHandler}
 *
 * @since 0.0.0
 */
function nodeCliResponses(overrides = {}) {
  const responses = {
    'status': [
      'scaffold-smoke-tool-vercel-tool v0.0.1',
      'CURRENTLY RUNNING: scaffold-smoke-tool-vercel-tool status',
      'Your command is ready.',
      '',
    ].join('\n'),
    '--help': [
      'scaffold-smoke-tool-vercel-tool v0.0.1',
      'Usage: scaffold-smoke-tool-vercel-tool <command> [options]',
      'Commands:',
      '  status [options]',
      '',
    ].join('\n'),
    '--version': '0.0.1\n',
    'unknown-command': {
      status: 1,
      stderr: 'ERROR Unknown command "unknown-command".',
      stdout: '',
    },
    ...overrides,
  };

  return (npmArgs) => {
    const response = responses[/** @type {keyof typeof responses} */ (npmArgs.at(-1) ?? '')];

    if (response === undefined) {
      throw new Error(`Unexpected npm call: ${npmArgs.join(' ')}`);
    }

    return response;
  };
}

/**
 * Tests - Lib - Scaffold Verify Runtimes - Scaffold Runtime Verifiers.
 *
 * Runs each runtime verifier against fixture programs under the system
 * temporary directory, answering only npm calls from a script.
 *
 * @since 0.0.0
 */
describe('Scaffold runtime verifiers', () => {
  beforeEach(() => {
    projectDirectory = mkdtempSync(join(tmpdir(), 'nova-scaffold-verify-runtimes-'));
    npmRuns = [];

    return;
  });

  afterEach(() => {
    rmSync(projectDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('accepts an install-scripts report with no pending decisions', () => {
    const runner = hybridRunner(() => JSON.stringify({ allowScripts: [] }));

    expect(() => verifyInstallScriptDecisions(runner, projectDirectory)).not.toThrow();

    return;
  });

  it('names dependencies whose install scripts still need a decision', () => {
    const runner = hybridRunner(() => JSON.stringify({
      allowScripts: [
        'esbuild',
        'sharp',
      ],
    }));

    expect(() => verifyInstallScriptDecisions(runner, projectDirectory)).toThrow('Generated scaffold lifecycle policy is missing decisions for: esbuild, sharp.');

    return;
  });

  it('rejects an install-scripts report without an allowScripts array', () => {
    const runner = hybridRunner(() => JSON.stringify({ allowScripts: 'none' }));

    expect(() => verifyInstallScriptDecisions(runner, projectDirectory)).toThrow('npm install-scripts should return an allowScripts array.');

    return;
  });

  it('accepts a generated Node CLI across status, help, version, and unknown commands', () => {
    writeBinLinks(['vercel-tool']);

    expect(() => verifyNodeCliRuntime(hybridRunner(nodeCliResponses()), projectDirectory, 'vercel-tool', 'scaffold-smoke-tool-vercel-tool')).not.toThrow();

    return;
  });

  it('requires the generated Node CLI to be linked into node_modules/.bin', () => {
    expect(() => verifyNodeCliRuntime(hybridRunner(nodeCliResponses()), projectDirectory, 'vercel-tool')).toThrow('The generated Node CLI should be linked into node_modules/.bin during installation.');

    return;
  });

  it('names the text missing from the Node CLI status, help, or version output', () => {
    writeBinLinks(['vercel-tool']);

    expect(() => verifyNodeCliRuntime(hybridRunner(nodeCliResponses({ status: 'scaffold-smoke-tool-vercel-tool v0.0.1\n' })), projectDirectory, 'vercel-tool', 'scaffold-smoke-tool-vercel-tool')).toThrow('The generated Node CLI status command should include "CURRENTLY RUNNING:".');

    expect(() => verifyNodeCliRuntime(hybridRunner(nodeCliResponses({ '--help': 'scaffold-smoke-tool-vercel-tool v0.0.1\n' })), projectDirectory, 'vercel-tool', 'scaffold-smoke-tool-vercel-tool')).toThrow('The generated Node CLI help should include "Usage: scaffold-smoke-tool-vercel-tool <command> [options]".');

    expect(() => verifyNodeCliRuntime(hybridRunner(nodeCliResponses({ '--version': '1.0.0' })), projectDirectory, 'vercel-tool', 'scaffold-smoke-tool-vercel-tool')).toThrow('The generated Node CLI should report version "0.0.1"; received "1.0.0".');

    return;
  });

  it('requires the Node CLI to reject an unknown command', () => {
    writeBinLinks(['vercel-tool']);

    const runner = hybridRunner(nodeCliResponses({ 'unknown-command': 'ok' }));

    expect(() => verifyNodeCliRuntime(runner, projectDirectory, 'vercel-tool', 'scaffold-smoke-tool-vercel-tool')).toThrow('Expected command failure containing "ERROR Unknown command".');

    return;
  });

  it('accepts both Homebridge utilities through their help output', () => {
    writeFixtureFile(join(projectDirectory, 'packages', 'scaffold', 'package.json'), JSON.stringify({ version: '1.2.3' }));
    writeBinLinks([
      'homebridge-scaffold-repl',
      'homebridge-scaffold-test-api',
    ]);

    const runner = hybridRunner((npmArgs) => [
      'homebridge-scaffold v1.2.3',
      `Usage: ${npmArgs.at(-2) ?? ''} [options]`,
      '  -h, --help  Display the help menu',
      '',
    ].join('\n'));

    expect(() => verifyHomebridgeUtilityRuntime(runner, projectDirectory)).not.toThrow();

    return;
  });

  it('names a Homebridge utility that is not linked or misreports its help', () => {
    writeFixtureFile(join(projectDirectory, 'packages', 'scaffold', 'package.json'), JSON.stringify({ version: '1.2.3' }));
    writeBinLinks(['homebridge-scaffold-repl']);

    const runner = hybridRunner((npmArgs) => [
      'homebridge-scaffold v1.2.3',
      `Usage: ${npmArgs.at(-2) ?? ''} [options]`,
      '  -h, --help  Display the help menu',
      '',
    ].join('\n'));

    expect(() => verifyHomebridgeUtilityRuntime(runner, projectDirectory)).toThrow('The generated Homebridge utility "homebridge-scaffold-test-api" should be linked into node_modules/.bin.');

    writeBinLinks(['homebridge-scaffold-test-api']);

    expect(() => verifyHomebridgeUtilityRuntime(hybridRunner(() => 'homebridge-scaffold v0.0.1\n'), projectDirectory)).toThrow('The generated Homebridge utility "homebridge-scaffold-repl" should include "homebridge-scaffold v1.2.3".');

    return;
  });

  it('runs the isolated GitHub Action bundle with only the copied build output', () => {
    const workspaceDirectory = join(projectDirectory, 'tools', 'scaffold-action');

    writeFixtureFile(join(workspaceDirectory, '.env'), [
      'NODE_ENV="development"',
      'INPUT_NAME=""',
      '',
    ].join('\n'));
    writeFixtureFile(join(workspaceDirectory, 'build', 'index.js'), [
      'const { appendFileSync, existsSync } = require(\'node:fs\');',
      'const { join } = require(\'node:path\');',
      'if (existsSync(join(__dirname, \'..\', \'node_modules\')) === true || process.env.NODE_PATH !== \'\') {',
      '  throw new Error(\'The bundle should not see node_modules.\');',
      '}',
      'appendFileSync(process.env.GITHUB_OUTPUT, \'greeting=Hello, \' + process.env.INPUT_NAME + \'!\' + String.fromCharCode(10));',
      '',
    ].join('\n'));

    verifyGithubActionRuntime(hybridRunner(() => ''), projectDirectory);

    expect(readFileSync(join(workspaceDirectory, '.env'), 'utf-8')).toBe([
      'NODE_ENV="development"',
      'INPUT_NAME="Nova"',
      '',
    ].join('\n'));

    expect(npmRuns).toEqual([[
      'run',
      'dev',
      '--workspace',
      './tools/scaffold-action',
    ]]);

    return;
  });

  it('rejects a GitHub Action bundle that does not publish the greeting', () => {
    const workspaceDirectory = join(projectDirectory, 'tools', 'scaffold-action');

    writeFixtureFile(join(workspaceDirectory, '.env'), 'INPUT_NAME=""\n');
    writeFixtureFile(join(workspaceDirectory, 'build', 'index.js'), '\n');

    expect(() => verifyGithubActionRuntime(hybridRunner(() => ''), projectDirectory)).toThrow('The isolated GitHub Action bundle should publish the generated greeting without node_modules.');

    return;
  });

  it('starts the generated Worker through the workspace Wrangler test harness', () => {
    const wranglerDirectory = join(projectDirectory, 'packages', 'cloudflare-tool', 'node_modules', 'wrangler');
    const markerPath = join(projectDirectory, 'harness-root.txt');

    writeFixtureFile(join(projectDirectory, 'packages', 'cloudflare-tool', 'package.json'), JSON.stringify({ name: 'scaffold-smoke-tool-cloudflare-tool' }));
    writeFixtureFile(join(wranglerDirectory, 'package.json'), JSON.stringify({
      name: 'wrangler',
      main: './index.mjs',
    }));
    writeFixtureFile(join(wranglerDirectory, 'index.mjs'), [
      'import { writeFileSync } from \'node:fs\';',
      'const homepage = \'<h1>scaffold-smoke</h1><span>&gt;Running</span>>Running</span><a class="button ghost" href="https://github.com/example/scaffold-smoke" target="_blank" rel="noopener noreferrer">\';',
      'export function createTestHarness(options) {',
      '  return {',
      '    close: async () => undefined,',
      `    listen: async () => writeFileSync(${JSON.stringify(markerPath)}, options.root),`,
      '    fetch: async (path, init = {}) => {',
      '      const method = init.method ?? \'GET\';',
      '      if (method === \'POST\') {',
      '        return new Response(JSON.stringify({ status: \'error\', message: \'Method not allowed\' }), { status: 405, headers: { Allow: \'GET, HEAD\' } });',
      '      }',
      '      if (path !== \'/\') {',
      '        return new Response(JSON.stringify({ status: \'error\', message: \'Not found\' }), { status: 404 });',
      '      }',
      '      const headers = { \'Content-Type\': \'text/html; charset=utf-8\', \'X-Content-Type-Options\': \'nosniff\' };',
      '      return new Response((method === \'HEAD\') ? null : homepage, { status: 200, headers });',
      '    },',
      '  };',
      '}',
      '',
    ].join('\n'));

    verifyCloudflareWorkerRuntime(hybridRunner(() => ''), projectDirectory);

    expect(readFileSync(markerPath, 'utf-8')).toBe(projectDirectory);

    expect((npmRuns[0] ?? []).slice(0, 5)).toEqual([
      'exec',
      '--offline',
      '--workspace',
      'scaffold-smoke-tool-cloudflare-tool',
      '--',
    ]);

    return;
  });

  it('runs the compiled Cloudflare Workers CLI through version, help, validate, and generate', () => {
    const workspaceDirectory = join(projectDirectory, 'packages', 'cloudflare-tool');
    const logPath = join(projectDirectory, 'cli-log.txt');

    writeFixtureFile(join(workspaceDirectory, 'package.json'), JSON.stringify({ bin: { 'cloudflare-tool': './build/cli/index.js' } }));
    writeFixtureFile(join(workspaceDirectory, 'build', 'cli', 'index.js'), [
      'const { appendFileSync } = require(\'node:fs\');',
      'const command = process.argv[2];',
      'const newline = String.fromCharCode(10);',
      'if (command === \'--version\') { process.stdout.write(\'0.0.1\' + newline); process.exit(0); }',
      'if (command === \'--help\') { process.stdout.write([\'Usage: cloudflare-tool\', \'validate\', \'generate\', \'deploy\', \'worker\'].join(newline)); process.exit(0); }',
      `appendFileSync(${JSON.stringify(logPath)}, command + ' ' + process.argv[4] + newline);`,
      '',
    ].join('\n'));

    verifyCloudflareCliRuntime(createCommandRunner(), projectDirectory, 'cloudflare-tool');

    const configSamplePath = join(projectDirectory, 'config.sample.json');

    expect(readFileSync(logPath, 'utf-8')).toBe([
      `validate ${configSamplePath}`,
      `generate ${configSamplePath}`,
      '',
    ].join('\n'));

    return;
  });

  it('rejects a Cloudflare Workers CLI with the wrong bin, missing build, version, or help', () => {
    const workspaceDirectory = join(projectDirectory, 'packages', 'cloudflare-tool');
    const cliPath = join(workspaceDirectory, 'build', 'cli', 'index.js');
    const runner = createCommandRunner();

    writeFixtureFile(join(workspaceDirectory, 'package.json'), JSON.stringify({ bin: './build/cli/index.js' }));

    expect(() => verifyCloudflareCliRuntime(runner, projectDirectory, 'cloudflare-tool')).toThrow('The generated Cloudflare Workers CLI package.json should declare bin["cloudflare-tool"] as "./build/cli/index.js".');

    writeFixtureFile(join(workspaceDirectory, 'package.json'), JSON.stringify({ bin: { 'cloudflare-tool': './build/cli/index.js' } }));

    expect(() => verifyCloudflareCliRuntime(runner, projectDirectory, 'cloudflare-tool')).toThrow('The generated Cloudflare Workers CLI build output should exist at build/cli/index.js after building.');

    writeFixtureFile(cliPath, 'process.stdout.write(\'2.0.0\');\n');

    expect(() => verifyCloudflareCliRuntime(runner, projectDirectory, 'cloudflare-tool')).toThrow('The generated Cloudflare Workers CLI should report version "0.0.1"; received "2.0.0".');

    writeFixtureFile(cliPath, 'process.stdout.write((process.argv[2] === \'--version\') ? \'0.0.1\' : \'Usage: cloudflare-tool validate\');\n');

    expect(() => verifyCloudflareCliRuntime(runner, projectDirectory, 'cloudflare-tool')).toThrow('The generated Cloudflare Workers CLI help should include "generate".');

    return;
  });

  it('loads the compiled Vercel Function and checks its HTTP contract', async () => {
    writeFixtureFile(join(projectDirectory, 'packages', 'vercel-tool', 'build', 'api', 'index.js'), vercelFunctionSource({}));

    await expect(verifyVercelFunctionRuntime(projectDirectory)).resolves.toBeUndefined();

    return;
  });

  it('names the Vercel Function contract that broke', async () => {
    const cases = [
      {
        broken: { homepageStatus: 500 },
        message: 'The generated Vercel Function should return the service homepage.',
      },
      {
        broken: { headBody: 'body' },
        message: 'The generated Vercel Function should return homepage headers without a HEAD body.',
      },
      {
        broken: { notFoundStatus: 200 },
        message: 'The generated Vercel Function should return the JSON 404 contract.',
      },
      {
        broken: { allow: 'GET' },
        message: 'The generated Vercel Function should return the JSON 405 contract.',
      },
    ];

    for (const testCase of cases) {
      const caseDirectory = join(projectDirectory, `case-${String(cases.indexOf(testCase))}`);

      writeFixtureFile(join(caseDirectory, 'packages', 'vercel-tool', 'build', 'api', 'index.js'), vercelFunctionSource(testCase['broken']));

      await expect(verifyVercelFunctionRuntime(caseDirectory)).rejects.toThrow(testCase['message']);
    }

    return;
  });

  it('accepts installed Nova and theme-nova help that report the repository versions', () => {
    const repositoryDirectory = join(projectDirectory, 'repository');

    writeFixtureFile(join(repositoryDirectory, 'packages', 'nova', 'package.json'), JSON.stringify({ version: '1.4.0' }));
    writeFixtureFile(join(repositoryDirectory, 'packages', 'docusaurus-preset-nova', 'package.json'), JSON.stringify({ version: '2.5.0' }));

    const runner = hybridRunner((npmArgs) => (npmArgs.includes('theme-nova') === true) ? [
      'theme-nova v2.5.0',
      'Usage: theme-nova',
      '',
    ].join('\n') : [
      'Nova v1.4.0',
      'Usage: nova',
      '',
    ].join('\n'));

    expect(() => verifyInstalledNovaHelp(runner, projectDirectory, repositoryDirectory)).not.toThrow();

    expect(() => verifyInstalledThemeNovaHelp(runner, projectDirectory, repositoryDirectory)).not.toThrow();

    return;
  });

  it('rejects installed help that reports another version', () => {
    const repositoryDirectory = join(projectDirectory, 'repository');

    writeFixtureFile(join(repositoryDirectory, 'packages', 'nova', 'package.json'), JSON.stringify({ version: '1.4.0' }));
    writeFixtureFile(join(repositoryDirectory, 'packages', 'docusaurus-preset-nova', 'package.json'), JSON.stringify({ version: '2.5.0' }));

    const runner = hybridRunner((npmArgs) => (npmArgs.includes('theme-nova') === true) ? [
      'theme-nova v2.4.0',
      'Usage: theme-nova',
      '',
    ].join('\n') : [
      'Nova v1.3.0',
      'Usage: nova',
      '',
    ].join('\n'));

    expect(() => verifyInstalledNovaHelp(runner, projectDirectory, repositoryDirectory)).toThrow('Installed Nova executable should report version "1.4.0" and render its help menu.');

    expect(() => verifyInstalledThemeNovaHelp(runner, projectDirectory, repositoryDirectory)).toThrow('Installed theme-nova executable should report version "2.5.0" and render its help menu.');

    return;
  });

  return;
});

/**
 * Tests - Lib - Scaffold Verify Runtimes - Vercel Function Source.
 *
 * Writes a web-standard handler that honors the generated Vercel contract,
 * with one response optionally broken for a failure test.
 *
 * @param {{ allow?: string, headBody?: string, homepageStatus?: number, notFoundStatus?: number }} broken - Broken.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function vercelFunctionSource(broken) {
  return [
    `const settings = ${JSON.stringify(broken)};`,
    'const homepage = \'<h1>scaffold-smoke</h1><span>>Running</span><a class="button ghost" href="https://github.com/example/scaffold-smoke" target="_blank" rel="noopener noreferrer">\';',
    'export default {',
    '  async fetch(request) {',
    '    const url = new URL(request.url);',
    '    if (request.method === \'POST\') {',
    '      return new Response(JSON.stringify({ status: \'error\', message: \'Method not allowed\' }), { status: 405, headers: { Allow: settings.allow ?? \'GET, HEAD\' } });',
    '    }',
    '    if (url.searchParams.get(\'path\') === \'missing\') {',
    '      return new Response(JSON.stringify({ status: \'error\', message: \'Not found\' }), { status: settings.notFoundStatus ?? 404 });',
    '    }',
    '    const headers = { \'Content-Type\': \'text/html; charset=utf-8\', \'X-Content-Type-Options\': \'nosniff\' };',
    '    if (request.method === \'HEAD\') {',
    '      return new Response(settings.headBody ?? null, { status: 200, headers });',
    '    }',
    '    return new Response(homepage, { status: settings.homepageStatus ?? 200, headers });',
    '  },',
    '};',
    '',
  ].join('\n');
}
