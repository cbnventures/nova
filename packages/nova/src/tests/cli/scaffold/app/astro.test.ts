import {
  deepStrictEqual,
  ok,
  strictEqual,
} from 'node:assert/strict';
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rm,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  afterEach,
  describe,
  it,
} from 'vitest';

import { Runner as CliScaffoldAppAstro } from '../../../../cli/scaffold/app/astro.js';
import { findPackageScriptContractViolations } from '../../../../lib/package-scripts.js';
import { getScaffoldVersion } from '../../../../lib/scaffold-versions.js';

import type {
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_OriginalCwd,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_RejectsCloudflareAdapterCombinedWithDockerImage_OutputExists,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_RejectsCloudflareAdapterCombinedWithDockerImage_ProjectDirectory,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_SandboxRoot,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_AssetsignoreExists,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_AstroConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_EnvDts,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_EslintConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_NovaConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_NovaConfigPath,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_NovaConfigRaw,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_PackageJson,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_PackageJsonRaw,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_ProjectDirectory,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_ScriptViolations,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_VitestConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_WorkerIndex,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_WorkspaceDirectory,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_WranglerConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_AstroConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_NovaConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_NovaConfigPath,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_NovaConfigRaw,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_PackageJson,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_PackageJsonRaw,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_ProjectDirectory,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_WorkspaceDirectory,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_AstroConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_NovaConfig,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_NovaConfigPath,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_NovaConfigRaw,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_PackageJson,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_PackageJsonRaw,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_ProjectDirectory,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_WorkspaceDirectory,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_TemporaryBase,
  Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_TemporaryDirectory,
} from '../../../../types/tests/cli/scaffold/app/astro.test.d.ts';

/**
 * Tests - CLI - Scaffold - App - Astro - Run.
 *
 * @since 0.63.0
 */
describe.sequential('CliScaffoldAppAstro.run', async () => {
  const originalCwd: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_OriginalCwd = process.cwd();
  const temporaryDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_TemporaryDirectory = tmpdir();
  const temporaryBase: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_TemporaryBase = join(temporaryDirectory, `nova-${'test'}-`);
  const sandboxRoot: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_SandboxRoot = await mkdtemp(temporaryBase);

  afterAll(async () => {
    process.chdir(originalCwd);

    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  afterEach(() => {
    process.exitCode = undefined;

    return;
  });

  it('scaffolds static Astro site by default', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_ProjectDirectory = join(sandboxRoot, 'static-site');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliScaffoldAppAstro.run({
      install: false,
      name: 'my-site',
      nonInteractive: true,
      workspaceName: 'web',
    });

    const novaConfigPath: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_NovaConfigPath = join(projectDirectory, 'my-site', 'nova.config.json');
    const novaConfigRaw: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_NovaConfigRaw = await readFile(novaConfigPath, 'utf-8');
    const novaConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_NovaConfig = JSON.parse(novaConfigRaw) as Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_NovaConfig;

    deepStrictEqual(novaConfig['artifacts'], {
      'my-site-app-web': {
        build: ['./apps/web'],
        sources: [{
          from: './apps/web/build',
          to: './',
        }],
      },
    });

    const workspaceDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_WorkspaceDirectory = join(projectDirectory, 'my-site', 'apps', 'web');
    const astroConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_AstroConfig = await readFile(join(workspaceDirectory, 'astro.config.mjs'), 'utf-8');
    const packageJsonRaw: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_PackageJsonRaw = await readFile(join(workspaceDirectory, 'package.json'), 'utf-8');
    const packageJson: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_PackageJson = JSON.parse(packageJsonRaw) as Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsStaticAstroSiteByDefault_PackageJson;

    ok(astroConfig.includes('output: \'static\''));
    ok(astroConfig.includes('outDir: \'./build\''));
    strictEqual((packageJson['dependencies'] ?? {})['hono'], undefined);
    strictEqual((packageJson['dependencies'] ?? {})['@astrojs/node'], undefined);
    strictEqual((packageJson['dependencies'] ?? {})['@astrojs/cloudflare'], undefined);
    strictEqual((packageJson['devDependencies'] ?? {})['wrangler'], undefined);

    return;
  });

  it('scaffolds Node server Astro app', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_ProjectDirectory = join(sandboxRoot, 'node-server');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliScaffoldAppAstro.run({
      adapter: 'node',
      install: false,
      name: 'my-node-site',
      nonInteractive: true,
      rendering: 'server',
      workspaceName: 'server',
    });

    const novaConfigPath: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_NovaConfigPath = join(projectDirectory, 'my-node-site', 'nova.config.json');
    const novaConfigRaw: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_NovaConfigRaw = await readFile(novaConfigPath, 'utf-8');
    const novaConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_NovaConfig = JSON.parse(novaConfigRaw) as Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_NovaConfig;

    deepStrictEqual(novaConfig['artifacts'], {
      'my-node-site-app-server': {
        build: ['./apps/server'],
        sources: [{
          from: './apps/server/build',
          to: './',
        }],
      },
    });

    const workspaceDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_WorkspaceDirectory = join(projectDirectory, 'my-node-site', 'apps', 'server');
    const astroConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_AstroConfig = await readFile(join(workspaceDirectory, 'astro.config.mjs'), 'utf-8');
    const packageJsonRaw: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_PackageJsonRaw = await readFile(join(workspaceDirectory, 'package.json'), 'utf-8');
    const packageJson: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_PackageJson = JSON.parse(packageJsonRaw) as Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsNodeServerAstroApp_PackageJson;

    ok(astroConfig.includes('@astrojs/node'));
    ok(astroConfig.includes('output: \'server\''));
    strictEqual((packageJson['dependencies'] ?? {})['@astrojs/node'], getScaffoldVersion('astroNode'));

    return;
  });

  it('scaffolds Cloudflare Worker Astro app', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_ProjectDirectory = join(sandboxRoot, 'cloudflare-worker');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliScaffoldAppAstro.run({
      adapter: 'cloudflare',
      install: false,
      name: 'my-edge-site',
      nonInteractive: true,
      rendering: 'server',
      workspaceName: 'edge',
    });

    const novaConfigPath: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_NovaConfigPath = join(projectDirectory, 'my-edge-site', 'nova.config.json');
    const novaConfigRaw: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_NovaConfigRaw = await readFile(novaConfigPath, 'utf-8');
    const novaConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_NovaConfig = JSON.parse(novaConfigRaw) as Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_NovaConfig;

    deepStrictEqual(novaConfig['artifacts'], {
      'my-edge-site-app-edge': {
        build: ['./apps/edge'],
        sources: [
          {
            from: './apps/edge/build',
            to: './build',
          },
          {
            from: './apps/edge/package.json',
            to: './package.json',
          },
          {
            from: './apps/edge/worker',
            to: './worker',
          },
          {
            from: './apps/edge/wrangler.jsonc',
            to: './wrangler.jsonc',
          },
        ],
      },
    });
    strictEqual((novaConfig['ignoreFiles'] ?? {})['./apps/edge/public/.assetsignore'], undefined);

    const workspaceDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_WorkspaceDirectory = join(projectDirectory, 'my-edge-site', 'apps', 'edge');
    const astroConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_AstroConfig = await readFile(join(workspaceDirectory, 'astro.config.mjs'), 'utf-8');

    strictEqual(astroConfig.includes('@astrojs/cloudflare'), false);
    ok(astroConfig.includes('output: \'static\''));
    ok(astroConfig.includes('outDir: \'./build/site\''));
    ok(astroConfig.includes('trailingSlash: \'always\''));
    ok(astroConfig.includes('apiDevProxyPlugin(8787)'));
    ok(astroConfig.includes('trailingSlashRedirectPlugin()'));
    ok(astroConfig.includes('i18n: {'));
    ok(astroConfig.includes('pathname.startsWith(\'/\') === false'));
    ok(astroConfig.includes('pathname.startsWith(\'//\') === true'));
    ok(astroConfig.includes('pathname.includes(\'\\\\\') === true'));
    ok(astroConfig.includes('pathname !== \'/api\''));
    ok(astroConfig.includes('pathname.startsWith(\'/api/\') === false'));
    ok(astroConfig.includes('pathname === \'/api\''));
    ok(astroConfig.includes('pathname.startsWith(\'/api/\') === true'));
    strictEqual(astroConfig.includes('startsWith(\'/api\')'), false);
    ok(astroConfig.includes('response.headersSent === false'));
    ok(astroConfig.includes('response.writeHead(502)'));
    strictEqual(astroConfig.includes('response.statusCode = 502'), false);

    const packageJsonRaw: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_PackageJsonRaw = await readFile(join(workspaceDirectory, 'package.json'), 'utf-8');
    const packageJson: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_PackageJson = JSON.parse(packageJsonRaw) as Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_PackageJson;

    strictEqual((packageJson['dependencies'] ?? {})['@astrojs/cloudflare'], undefined);
    strictEqual((packageJson['dependencies'] ?? {})['hono'], getScaffoldVersion('hono'));
    strictEqual((packageJson['devDependencies'] ?? {})['@cloudflare/workers-types'], getScaffoldVersion('cloudflareWorkersTypes'));
    strictEqual((packageJson['devDependencies'] ?? {})['wrangler'], getScaffoldVersion('wrangler'));
    strictEqual((packageJson['scripts'] ?? {})['dev:worker'], 'shx mkdir -p build/site && wrangler dev --env local --port 8787');
    strictEqual((packageJson['scripts'] ?? {})['prod:preview'], 'wrangler dev --env local');
    strictEqual((packageJson['scripts'] ?? {})['check:types-app'], 'nova utility type-check --project tsconfig.app.json');
    strictEqual((packageJson['scripts'] ?? {})['check:types-worker'], 'nova utility type-check --project tsconfig.worker.json');
    strictEqual((packageJson['scripts'] ?? {})['deploy'], 'nova utility run-scripts --sequential --node-env production "deploy:*"');
    strictEqual((packageJson['scripts'] ?? {})['deploy:deploy'], 'wrangler deploy --env "$CLOUDFLARE_ENV"');
    strictEqual((packageJson['scripts'] ?? {})['clean:wrangler'], 'shx rm -rf ./.wrangler');

    const scriptViolations: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_ScriptViolations = findPackageScriptContractViolations(packageJson['scripts'] ?? {});

    deepStrictEqual(scriptViolations, []);

    let assetsignoreExists: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_AssetsignoreExists = true;

    try {
      await access(join(workspaceDirectory, 'public', '.assetsignore'));
    } catch {
      assetsignoreExists = false;
    }

    strictEqual(assetsignoreExists, false);

    const wranglerConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_WranglerConfig = await readFile(join(workspaceDirectory, 'wrangler.jsonc'), 'utf-8');

    ok(wranglerConfig.includes('./NO_ENVIRONMENT_NAMED_PASS_ENV_LOCAL_STAGING_OR_PRODUCTION.py'));
    ok(wranglerConfig.includes('"directory": "./build/site"'));
    ok(wranglerConfig.includes('"binding": "ASSETS"'));
    ok(wranglerConfig.includes('"html_handling": "auto-trailing-slash"'));
    ok(wranglerConfig.includes('"not_found_handling": "404-page"'));
    ok(wranglerConfig.includes('"run_worker_first": true'));
    ok(wranglerConfig.includes('"my-edge-site-app-edge-local"'));
    ok(wranglerConfig.includes('"my-edge-site-app-edge-staging"'));
    ok(wranglerConfig.includes('"my-edge-site-app-edge"'));
    strictEqual(wranglerConfig.includes('[__'), false);

    const workerIndex: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_WorkerIndex = await readFile(join(workspaceDirectory, 'worker', 'index.ts'), 'utf-8');

    ok(workerIndex.includes('/api/health'));
    ok(workerIndex.includes('ASSETS'));

    await access(join(workspaceDirectory, 'worker', 'types', 'index.d.ts'));
    await access(join(workspaceDirectory, 'worker', 'tests', 'index.test.ts'));
    await access(join(workspaceDirectory, 'worker', 'types', 'tests', 'index.test.d.ts'));
    await access(join(workspaceDirectory, 'tsconfig.json'));
    await access(join(workspaceDirectory, 'tsconfig.app.json'));
    await access(join(workspaceDirectory, 'tsconfig.worker.json'));

    const envDts: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_EnvDts = await readFile(join(workspaceDirectory, 'src', 'types', 'env.d.ts'), 'utf-8');

    ok(envDts.includes('astro/client'));

    const eslintConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_EslintConfig = await readFile(join(workspaceDirectory, 'eslint.config.mts'), 'utf-8');

    ok(eslintConfig.includes('runtimeCloudflareWorkers'));
    ok(eslintConfig.includes('files: [\'worker/**/*\'],'));
    ok(eslintConfig.includes('\'@cbnventures/nova/no-inline-type-annotation\''));
    ok(eslintConfig.includes('./astro.config.mjs'));
    ok(eslintConfig.includes('./tsconfig.app.json'));
    ok(eslintConfig.includes('./tsconfig.worker.json'));

    const vitestConfig: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_ScaffoldsCloudflareWorkerAstroApp_VitestConfig = await readFile(join(workspaceDirectory, 'vitest.config.mts'), 'utf-8');

    ok(vitestConfig.includes('worker/**/*.test.ts'));

    return;
  });

  it('rejects Cloudflare adapter combined with Docker image', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_RejectsCloudflareAdapterCombinedWithDockerImage_ProjectDirectory = join(sandboxRoot, 'cloudflare-docker-rejected');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliScaffoldAppAstro.run({
      adapter: 'cloudflare',
      dockerImage: true,
      install: false,
      name: 'my-edge-docker',
      nonInteractive: true,
      rendering: 'server',
      workspaceName: 'edge',
    });

    strictEqual(process.exitCode, 1);

    let outputExists: Tests_Cli_Scaffold_App_Astro_CliScaffoldAppAstroRun_RejectsCloudflareAdapterCombinedWithDockerImage_OutputExists = true;

    try {
      await access(join(projectDirectory, 'my-edge-docker'));
    } catch {
      outputExists = false;
    }

    strictEqual(outputExists, false);

    return;
  });

  return;
});
