import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  expectNpmCommandFailure,
  readNpmOutput,
  runNpm,
} from './scaffold-commands.mjs';

/**
 * Lib - Scaffold Verify Runtimes - Verify Install Script Decisions.
 *
 * Confirms the generated root lifecycle policy covers every dependency that
 * requests an install script. npm may otherwise complete installation while
 * leaving required scripts pending approval.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner           - Runner.
 * @param {string}                                                      projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyInstallScriptDecisions(runner, projectDirectory) {
  const output = readNpmOutput(runner, [
    'install-scripts',
    'ls',
    '--json',
  ], projectDirectory);
  const report = JSON.parse(output);
  const pending = report['allowScripts'];

  if (Array.isArray(pending) === false) {
    throw new TypeError('npm install-scripts should return an allowScripts array.');
  }

  if (pending.length > 0) {
    throw new Error(`Generated scaffold lifecycle policy is missing decisions for: ${pending.join(', ')}.`);
  }

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify Node CLI Runtime.
 *
 * Exercises the built scaffolded executable across its normal, help, version,
 * and invalid-command lifecycles. These Nova-owned assertions keep presentation
 * regressions out of the generated consumer test suite.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner               - Runner.
 * @param {string}                                                      projectDirectory     - Project directory.
 * @param {string}                                                      workspaceName        - Workspace name.
 * @param {string}                                                      workspacePackageName - Workspace package name.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyNodeCliRuntime(runner, projectDirectory, workspaceName, workspacePackageName = workspaceName) {
  const cliExecutable = (process.platform === 'win32') ? `${workspaceName}.cmd` : workspaceName;
  const cliPath = join(projectDirectory, 'node_modules', '.bin', cliExecutable);

  if (existsSync(cliPath) === false) {
    throw new Error('The generated Node CLI should be linked into node_modules/.bin during installation.');
  }

  const npmExecArguments = [
    'exec',
    '--offline',
    '--workspace',
    workspacePackageName,
    '--',
    workspaceName,
  ];
  const statusOutput = readNpmOutput(runner, [
    ...npmExecArguments,
    'status',
  ], projectDirectory);

  for (const expectedText of [
    `${workspacePackageName} v0.0.1`,
    'CURRENTLY RUNNING:',
    `${workspacePackageName} status`,
    'Your command is ready.',
  ]) {
    if (statusOutput.includes(expectedText) === false) {
      throw new Error(`The generated Node CLI status command should include "${expectedText}".`);
    }
  }

  const helpOutput = readNpmOutput(runner, [
    ...npmExecArguments,
    '--help',
  ], projectDirectory);

  for (const expectedText of [
    `${workspacePackageName} v0.0.1`,
    `Usage: ${workspacePackageName} <command> [options]`,
    'Commands:',
    'status [options]',
  ]) {
    if (helpOutput.includes(expectedText) === false) {
      throw new Error(`The generated Node CLI help should include "${expectedText}".`);
    }
  }

  const versionOutput = readNpmOutput(runner, [
    ...npmExecArguments,
    '--version',
  ], projectDirectory).trim();

  if (versionOutput !== '0.0.1') {
    throw new Error(`The generated Node CLI should report version "0.0.1"; received "${versionOutput}".`);
  }

  expectNpmCommandFailure(runner, [
    ...npmExecArguments,
    'unknown-command',
  ], projectDirectory, 'ERROR Unknown command');

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify Homebridge Utility Runtime.
 *
 * Exercises the built Homebridge REPL and API-test launchers through help mode.
 * This proves both installed commands resolve compiled output without opening
 * an interactive shell or requiring a user's live Homebridge configuration.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner           - Runner.
 * @param {string}                                                      projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyHomebridgeUtilityRuntime(runner, projectDirectory) {
  const packageJson = JSON.parse(readFileSync(join(projectDirectory, 'packages', 'scaffold', 'package.json'), 'utf-8'));
  const commandNames = [
    'homebridge-scaffold-repl',
    'homebridge-scaffold-test-api',
  ];

  for (const commandName of commandNames) {
    const executableName = (process.platform === 'win32') ? `${commandName}.cmd` : commandName;
    const commandPath = join(projectDirectory, 'node_modules', '.bin', executableName);

    if (existsSync(commandPath) === false) {
      throw new Error(`The generated Homebridge utility "${commandName}" should be linked into node_modules/.bin.`);
    }

    const helpOutput = readNpmOutput(runner, [
      'exec',
      '--offline',
      '--workspace',
      './packages/scaffold',
      '--',
      commandName,
      '--help',
    ], projectDirectory);

    for (const expectedText of [
      `homebridge-scaffold v${packageJson.version}`,
      `Usage: ${commandName} [options]`,
      'Display the help menu',
    ]) {
      if (helpOutput.includes(expectedText) === false) {
        throw new Error(`The generated Homebridge utility "${commandName}" should include "${expectedText}".`);
      }
    }
  }

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify GitHub Action Runtime.
 *
 * Exercises source through local-action and the isolated NCC output without
 * node_modules, proving simulation and the published artifact independently.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner           - Runner.
 * @param {string}                                                      projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyGithubActionRuntime(runner, projectDirectory) {
  const workspaceDirectory = join(projectDirectory, 'tools', 'scaffold-action');
  const environmentPath = join(workspaceDirectory, '.env');
  const environment = readFileSync(environmentPath, 'utf-8').split('\n').map((environmentLine) => {
    return (environmentLine.startsWith('INPUT_NAME=') === true) ? 'INPUT_NAME="Nova"' : environmentLine;
  }).join('\n');

  writeFileSync(environmentPath, environment, 'utf-8');

  runNpm(runner, [
    'run',
    'dev',
    '--workspace',
    './tools/scaffold-action',
  ], projectDirectory);

  const isolatedDirectory = mkdtempSync(join(tmpdir(), 'nova-github-action-bundle-'));

  try {
    const isolatedBuildDirectory = join(isolatedDirectory, 'action');
    const outputPath = join(isolatedDirectory, 'github-output');

    mkdirSync(isolatedBuildDirectory, { recursive: true });

    for (const buildFileName of readdirSync(join(workspaceDirectory, 'build'))) {
      copyFileSync(join(workspaceDirectory, 'build', buildFileName), join(isolatedBuildDirectory, buildFileName));
    }

    writeFileSync(outputPath, '', 'utf-8');

    runner.read(process.execPath, [join(isolatedBuildDirectory, 'index.js')], isolatedDirectory, {
      ...process.env,
      GITHUB_OUTPUT: outputPath,
      INPUT_NAME: 'Nova',
      NODE_PATH: '',
    });

    const actionOutput = readFileSync(outputPath, 'utf-8');

    if (actionOutput.includes('Hello, Nova!') === false) {
      throw new Error('The isolated GitHub Action bundle should publish the generated greeting without node_modules.');
    }
  } finally {
    rmSync(isolatedDirectory, {
      force: true,
      recursive: true,
    });
  }

  process.stdout.write('Generated GitHub Action source runner and isolated bundle passed.\n');

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify Cloudflare Worker Runtime.
 *
 * Starts the generated Worker long enough for Wrangler and workerd to accept
 * the scaffold configuration. Static checks and dry-run deployments do not
 * reject a compatibility date newer than the bundled runtime supports.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner           - Runner.
 * @param {string}                                                      projectDirectory - Project directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyCloudflareWorkerRuntime(runner, projectDirectory) {
  const workspaceDirectory = join(projectDirectory, 'packages', 'cloudflare-tool');
  const configSamplePath = join(projectDirectory, 'config.sample.json');

  runNpm(runner, [
    'exec',
    '--offline',
    '--workspace',
    'scaffold-smoke-tool-cloudflare-tool',
    '--',
    'tsx',
    'src/cli/index.ts',
    'generate',
    '--config',
    configSamplePath,
  ], projectDirectory);

  const probeLines = [
    'import { createRequire } from \'node:module\';',
    'import { join } from \'node:path\';',
    'import { pathToFileURL } from \'node:url\';',
    'const projectDirectory = process.argv[1];',
    'const workspaceDirectory = process.argv[2];',
    'const workspaceRequire = createRequire(join(workspaceDirectory, \'package.json\'));',
    'const wranglerModulePath = workspaceRequire.resolve(\'wrangler\');',
    'const wranglerModule = await import(pathToFileURL(wranglerModulePath).href);',
    'const server = wranglerModule.createTestHarness({',
    '  root: projectDirectory,',
    '  workers: [{ configPath: \'./wrangler.toml\' }],',
    '});',
    'try {',
    '  await server.listen();',
    '  const response = await server.fetch(\'/\');',
    '  const body = await response.text();',
    '  if (',
    '    response.status !== 200',
    '    || response.headers.get(\'Content-Type\') !== \'text/html; charset=utf-8\'',
    '    || response.headers.get(\'X-Content-Type-Options\') !== \'nosniff\'',
    '    || body.includes(\'<h1>scaffold-smoke</h1>\') === false',
    '    || body.includes(\'>Running</span>\') === false',
    '    || body.includes(\'class="button ghost" href="https://github.com/example/scaffold-smoke" target="_blank" rel="noopener noreferrer"\') === false',
    '  ) {',
    '    throw new Error(\'The generated Cloudflare Worker should return the service homepage.\');',
    '  }',
    '  const headResponse = await server.fetch(\'/\', { method: \'HEAD\' });',
    '  if (headResponse.status !== 200 || await headResponse.text() !== \'\') {',
    '    throw new Error(\'The generated Cloudflare Worker should return homepage headers without a HEAD body.\');',
    '  }',
    '  const notFoundResponse = await server.fetch(\'/missing\');',
    '  const expectedNotFoundBody = JSON.stringify({ status: \'error\', message: \'Not found\' });',
    '  if (notFoundResponse.status !== 404 || await notFoundResponse.text() !== expectedNotFoundBody) {',
    '    throw new Error(\'The generated Cloudflare Worker should return the JSON 404 contract.\');',
    '  }',
    '  const methodResponse = await server.fetch(\'/\', { method: \'POST\' });',
    '  const expectedMethodBody = JSON.stringify({ status: \'error\', message: \'Method not allowed\' });',
    '  if (',
    '    methodResponse.status !== 405',
    '    || methodResponse.headers.get(\'Allow\') !== \'GET, HEAD\'',
    '    || await methodResponse.text() !== expectedMethodBody',
    '  ) {',
    '    throw new Error(\'The generated Cloudflare Worker should return the JSON 405 contract.\');',
    '  }',
    '} finally {',
    '  await server.close();',
    '}',
  ];

  // Keep Wrangler and workerd in a short-lived process so Windows releases
  // their native modules before the generated scaffold directory is removed.
  runner.run(process.execPath, [
    '--input-type=module',
    '--eval',
    probeLines.join('\n'),
    projectDirectory,
    workspaceDirectory,
  ], projectDirectory);

  process.stdout.write('Generated Cloudflare Worker runtime responded successfully.\n');

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify Cloudflare CLI Runtime.
 *
 * Exercises the built Cloudflare Workers tool CLI through its compiled bin
 * entrypoint to confirm version, help, validate, and generate commands work.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner           - Runner.
 * @param {string}                                                      projectDirectory - Project directory.
 * @param {string}                                                      workspaceName    - Workspace name.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyCloudflareCliRuntime(runner, projectDirectory, workspaceName) {
  const workspaceDirectory = join(projectDirectory, 'packages', workspaceName);
  const packageJson = JSON.parse(readFileSync(join(workspaceDirectory, 'package.json'), 'utf-8'));
  const packageBins = packageJson['bin'];
  const declaredBinPath = (typeof packageBins === 'object' && packageBins !== null) ? packageBins[workspaceName] : undefined;

  if (declaredBinPath !== './build/cli/index.js') {
    throw new Error(`The generated Cloudflare Workers CLI package.json should declare bin["${workspaceName}"] as "./build/cli/index.js".`);
  }

  const cliPath = join(workspaceDirectory, 'build', 'cli', 'index.js');

  if (existsSync(cliPath) === false) {
    throw new Error('The generated Cloudflare Workers CLI build output should exist at build/cli/index.js after building.');
  }

  const versionOutput = runner.read(process.execPath, [
    cliPath,
    '--version',
  ], projectDirectory).trim();

  if (versionOutput !== '0.0.1') {
    throw new Error(`The generated Cloudflare Workers CLI should report version "0.0.1"; received "${versionOutput}".`);
  }

  const helpOutput = runner.read(process.execPath, [
    cliPath,
    '--help',
  ], projectDirectory);

  for (const expectedText of [
    `Usage: ${workspaceName}`,
    'validate',
    'generate',
    'deploy',
    'worker',
  ]) {
    if (helpOutput.includes(expectedText) === false) {
      throw new Error(`The generated Cloudflare Workers CLI help should include "${expectedText}".`);
    }
  }

  const configSamplePath = join(projectDirectory, 'config.sample.json');

  runner.run(process.execPath, [
    cliPath,
    'validate',
    '--config',
    configSamplePath,
  ], projectDirectory);
  runner.run(process.execPath, [
    cliPath,
    'generate',
    '--config',
    configSamplePath,
  ], projectDirectory);

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify Vercel Function Runtime.
 *
 * Loads the compiled starter function through its emitted package boundary and
 * verifies the web-standard response without requiring a Vercel account.
 *
 * @param {string} projectDirectory - Project directory.
 *
 * @returns {Promise<void>}
 *
 * @since 0.0.0
 */
export async function verifyVercelFunctionRuntime(projectDirectory) {
  const functionPath = join(projectDirectory, 'packages', 'vercel-tool', 'build', 'api', 'index.js');
  const functionModule = await import(pathToFileURL(functionPath).href);
  const functionHandler = functionModule.default;
  const response = await functionHandler.fetch(new Request('https://example.com/'));
  const body = await response.text();

  if (
    response instanceof Response === false
    || response.status !== 200
    || response.headers.get('Content-Type') !== 'text/html; charset=utf-8'
    || response.headers.get('X-Content-Type-Options') !== 'nosniff'
    || body.includes('<h1>scaffold-smoke</h1>') === false
    || body.includes('>Running</span>') === false
    || body.includes('class="button ghost" href="https://github.com/example/scaffold-smoke" target="_blank" rel="noopener noreferrer"') === false
  ) {
    throw new Error('The generated Vercel Function should return the service homepage.');
  }

  const headResponse = await functionHandler.fetch(new Request('https://example.com/', {
    method: 'HEAD',
  }));

  if (headResponse.status !== 200 || await headResponse.text() !== '') {
    throw new Error('The generated Vercel Function should return homepage headers without a HEAD body.');
  }

  const notFoundResponse = await functionHandler.fetch(new Request('https://example.com/api?path=missing'));

  if (
    notFoundResponse.status !== 404
    || await notFoundResponse.text() !== JSON.stringify({
      status: 'error',
      message: 'Not found',
    })
  ) {
    throw new Error('The generated Vercel Function should return the JSON 404 contract.');
  }

  const methodResponse = await functionHandler.fetch(new Request('https://example.com/', {
    method: 'POST',
  }));

  if (
    methodResponse.status !== 405
    || methodResponse.headers.get('Allow') !== 'GET, HEAD'
    || await methodResponse.text() !== JSON.stringify({
      status: 'error',
      message: 'Method not allowed',
    })
  ) {
    throw new Error('The generated Vercel Function should return the JSON 405 contract.');
  }

  process.stdout.write('Generated Vercel Function runtime loaded successfully.\n');

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify Installed Nova Help.
 *
 * Runs the packed and installed Nova executable through npm and requires its
 * help menu to report the version declared by the repository package.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner              - Runner.
 * @param {string}                                                      projectDirectory    - Project directory.
 * @param {string}                                                      repositoryDirectory - Repository directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyInstalledNovaHelp(runner, projectDirectory, repositoryDirectory) {
  const novaPackageJson = JSON.parse(readFileSync(join(repositoryDirectory, 'packages', 'nova', 'package.json'), 'utf-8'));
  const novaVersion = novaPackageJson['version'];
  const novaHelpOutput = readNpmOutput(runner, [
    'exec',
    '--offline',
    '--',
    'nova',
    '--help',
  ], projectDirectory);

  process.stdout.write(novaHelpOutput);

  if (
    novaHelpOutput.includes(`Nova v${novaVersion}`) === false
    || novaHelpOutput.includes('Usage: nova') === false
  ) {
    throw new Error(`Installed Nova executable should report version "${novaVersion}" and render its help menu.`);
  }

  return;
}

/**
 * Lib - Scaffold Verify Runtimes - Verify Installed Theme Nova Help.
 *
 * Runs the packed preset's theme-nova executable in the docs workspace and
 * requires its help menu to report the repository preset version.
 *
 * @param {import('./scaffold-commands.mjs').LibScaffoldCommandsRunner} runner              - Runner.
 * @param {string}                                                      projectDirectory    - Project directory.
 * @param {string}                                                      repositoryDirectory - Repository directory.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function verifyInstalledThemeNovaHelp(runner, projectDirectory, repositoryDirectory) {
  const docusaurusPresetPackageJson = JSON.parse(readFileSync(join(repositoryDirectory, 'packages', 'docusaurus-preset-nova', 'package.json'), 'utf-8'));
  const docusaurusPresetVersion = docusaurusPresetPackageJson['version'];
  const themeNovaHelpOutput = readNpmOutput(runner, [
    'exec',
    '--offline',
    '--workspace',
    './apps/docs',
    '--',
    'theme-nova',
    '--help',
  ], projectDirectory);

  process.stdout.write(themeNovaHelpOutput);

  if (
    themeNovaHelpOutput.includes(`theme-nova v${docusaurusPresetVersion}`) === false
    || themeNovaHelpOutput.includes('Usage: theme-nova') === false
  ) {
    throw new Error(`Installed theme-nova executable should report version "${docusaurusPresetVersion}" and render its help menu.`);
  }

  return;
}
