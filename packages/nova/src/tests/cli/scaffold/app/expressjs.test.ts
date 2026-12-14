import { strictEqual } from 'node:assert/strict';
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  afterEach,
  describe,
  it,
} from 'vitest';

import { Runner as CliScaffoldAppExpressjs } from '../../../../cli/scaffold/app/expressjs.js';
import { getScaffoldVersion } from '../../../../lib/scaffold-versions.js';

import type {
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvRaw,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvSamplePath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvSampleRaw,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_GitignorePath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_GitignoreRaw,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_IndexTsPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_NovaConfig,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_NovaConfigPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_PackageJson,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_PackageJsonPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_ProjectDirectory,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredConfig,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredConfigRaw,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredEnvironmentVariable,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredEnvironmentVariables,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredEnvironmentWorkspace,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_TsconfigPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_WorkspacePackageJsonPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_IndexTsPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_ProjectDirectory,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_TsconfigPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspaceDevDependencies,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspacePackageJson,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspacePackageJsonPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspaceScripts,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorForStandaloneProject_PackageJson,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorForStandaloneProject_PackageJsonPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorForStandaloneProject_ProjectDirectory,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_ChildDirectory,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_ChildPackageJson,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_ChildPackageJsonPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_RootDirectory,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_RootPackageJson,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_RootPackageJsonPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_ComposePath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerfileContent,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerfilePath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerignoreContent,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerignorePath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_NovaConfig,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_NovaConfigPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_PackageJson,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_PackageJsonPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_ProjectDirectory,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_OriginalCwd,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_RespectsDryRun_DryRunOutputPath,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_RespectsDryRun_Exists,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_RespectsDryRun_ProjectDirectory,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_SandboxRoot,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_TemporaryBase,
  Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_TemporaryDirectory,
} from '../../../../types/tests/cli/scaffold/app/expressjs.test.d.ts';

/**
 * Tests - CLI - Scaffold - App - Express.js - Run.
 *
 * @since 0.15.0
 */
describe.sequential('CliScaffoldAppExpressjs.run', async () => {
  const originalCwd: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_OriginalCwd = process.cwd();
  const temporaryDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_TemporaryDirectory = tmpdir();
  const temporaryBase: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_TemporaryBase = join(temporaryDirectory, `nova-${'test'}-`);
  const sandboxRoot: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_SandboxRoot = await mkdtemp(temporaryBase);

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

  it('exits with error when inside child workspace', async () => {
    const rootDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_RootDirectory = join(sandboxRoot, 'nested-root');
    const childDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_ChildDirectory = join(rootDirectory, 'apps', 'child');

    await mkdir(childDirectory, { recursive: true });

    const rootPackageJson: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_RootPackageJson = JSON.stringify({
      name: 'root',
      workspaces: ['apps/*'],
    }, null, 2);

    const rootPackageJsonPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_RootPackageJsonPath = join(rootDirectory, 'package.json');

    await writeFile(rootPackageJsonPath, `${rootPackageJson}\n`, 'utf-8');

    const childPackageJson: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_ChildPackageJson = JSON.stringify({ name: 'child' }, null, 2);
    const childPackageJsonPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorWhenInsideChildWorkspace_ChildPackageJsonPath = join(childDirectory, 'package.json');

    await writeFile(childPackageJsonPath, `${childPackageJson}\n`, 'utf-8');

    process.chdir(childDirectory);

    await CliScaffoldAppExpressjs.run({});

    strictEqual(process.exitCode, 1);

    return;
  });

  it('respects dry-run', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_RespectsDryRun_ProjectDirectory = join(sandboxRoot, 'dry-run');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliScaffoldAppExpressjs.run({
      dryRun: true,
      install: false,
      name: 'my-api',
      nonInteractive: true,
      workspaceName: 'express',
      output: './my-api',
    });

    let exists: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_RespectsDryRun_Exists = true;

    const dryRunOutputPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_RespectsDryRun_DryRunOutputPath = join(projectDirectory, 'my-api');

    try {
      await access(dryRunOutputPath);
    } catch {
      exists = false;
    }

    strictEqual(exists, false);

    return;
  });

  it('creates monorepo in empty directory', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_ProjectDirectory = join(sandboxRoot, 'monorepo-test');

    await mkdir(projectDirectory, { recursive: true });

    process.chdir(projectDirectory);

    await CliScaffoldAppExpressjs.run({
      install: false,
      name: 'my-api',
      nonInteractive: true,
      workspaceName: 'express',
      output: './my-api',
    });

    // Verify workspace files were created.
    const workspacePackageJsonPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspacePackageJsonPath = join(projectDirectory, 'my-api', 'apps', 'express', 'package.json');
    const tsconfigPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_TsconfigPath = join(projectDirectory, 'my-api', 'apps', 'express', 'tsconfig.source.json');
    const indexTsPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_IndexTsPath = join(projectDirectory, 'my-api', 'apps', 'express', 'src', 'index.ts');

    await access(workspacePackageJsonPath);

    await access(tsconfigPath);

    await access(indexTsPath);

    const workspacePackageJson: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspacePackageJson = JSON.parse(await readFile(workspacePackageJsonPath, 'utf-8')) as Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspacePackageJson;
    const workspaceScripts: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspaceScripts = workspacePackageJson['scripts'] as Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspaceScripts;
    const workspaceDevDependencies: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspaceDevDependencies = workspacePackageJson['devDependencies'] as Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_CreatesMonorepoInEmptyDirectory_WorkspaceDevDependencies;

    strictEqual(workspaceScripts['check:test'], 'vitest run');
    strictEqual(workspaceScripts['check:coverage'], 'vitest run --coverage');
    strictEqual(workspaceScripts['clean'], 'nova utility run-scripts --parallel "clean:*"');
    strictEqual(workspaceDevDependencies['@types/node'], getScaffoldVersion('typesNode24'));
    strictEqual(workspaceDevDependencies['tsx'], getScaffoldVersion('tsx'));

    return;
  });

  it('exits with error for standalone project', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorForStandaloneProject_ProjectDirectory = join(sandboxRoot, 'standalone');

    await mkdir(projectDirectory, { recursive: true });

    const packageJson: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorForStandaloneProject_PackageJson = JSON.stringify({ name: 'standalone' }, null, 2);
    const packageJsonPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_ExitsWithErrorForStandaloneProject_PackageJsonPath = join(projectDirectory, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    process.chdir(projectDirectory);

    await CliScaffoldAppExpressjs.run({});

    strictEqual(process.exitCode, 1);

    return;
  });

  it('adds workspace at monorepo root', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_ProjectDirectory = join(sandboxRoot, 'workspace-test');

    await mkdir(projectDirectory, { recursive: true });

    const packageJson: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_PackageJson = JSON.stringify({
      name: 'root',
      workspaces: ['apps/*'],
    }, null, 2);
    const packageJsonPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_PackageJsonPath = join(projectDirectory, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const novaConfig: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_NovaConfig = JSON.stringify({
      project: {
        name: {
          slug: 'workspace-test',
          title: 'Workspace Test',
        },
      },
      ignoreFiles: {
        './.gitignore': {
          bundles: ['nova'],
          patterns: ['private-output/'],
        },
      },
      workspaces: {
        './': {
          name: 'workspace-test-project',
          role: 'project',
          policy: 'freezable',
        },
      },
    }, null, 2);
    const novaConfigPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_NovaConfigPath = join(projectDirectory, 'nova.config.json');

    await writeFile(novaConfigPath, `${novaConfig}\n`, 'utf-8');

    process.chdir(projectDirectory);

    await CliScaffoldAppExpressjs.run({
      install: false,
      nonInteractive: true,
      workspaceName: 'express',
      output: './apps/express',
    });

    // Verify workspace files were created.
    const workspacePackageJsonPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_WorkspacePackageJsonPath = join(projectDirectory, 'apps', 'express', 'package.json');
    const tsconfigPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_TsconfigPath = join(projectDirectory, 'apps', 'express', 'tsconfig.source.json');
    const indexTsPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_IndexTsPath = join(projectDirectory, 'apps', 'express', 'src', 'index.ts');
    const gitignorePath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_GitignorePath = join(projectDirectory, '.gitignore');
    const envPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvPath = join(projectDirectory, 'apps', 'express', '.env');
    const envSamplePath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvSamplePath = join(projectDirectory, 'apps', 'express', '.env.sample');

    await access(workspacePackageJsonPath);

    await access(tsconfigPath);

    await access(indexTsPath);

    const gitignoreRaw: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_GitignoreRaw = await readFile(gitignorePath, 'utf-8');
    const envRaw: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvRaw = await readFile(envPath, 'utf-8');
    const envSampleRaw: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_EnvSampleRaw = await readFile(envSamplePath, 'utf-8');
    const registeredConfigRaw: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredConfigRaw = await readFile(novaConfigPath, 'utf-8');
    const registeredConfig: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredConfig = JSON.parse(registeredConfigRaw) as Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredConfig;
    const registeredEnvironmentWorkspace: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredEnvironmentWorkspace = registeredConfig['environment']['workspaces']['./apps/express'];

    if (registeredEnvironmentWorkspace === undefined) {
      throw new Error('Expected the Express.js workspace environment registration.');
    }

    const registeredEnvironmentVariables: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredEnvironmentVariables = registeredEnvironmentWorkspace['variables'];

    if (registeredEnvironmentVariables === undefined) {
      throw new Error('Expected the Express.js workspace environment variables.');
    }

    const registeredEnvironmentVariable: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_AddsWorkspaceAtMonorepoRoot_RegisteredEnvironmentVariable = registeredEnvironmentVariables[0];

    if (registeredEnvironmentVariable === undefined) {
      throw new Error('Expected the Express.js PORT environment variable.');
    }

    strictEqual(gitignoreRaw.includes('# This file is generated by @cbnventures/nova.'), true);
    strictEqual(gitignoreRaw.split('\n').includes('private-output/'), true);
    strictEqual(envRaw.includes('NODE_ENV="development"'), true);
    strictEqual(envRaw.includes('PORT=""'), true);
    strictEqual(envSampleRaw.includes('PORT="3000"'), true);
    strictEqual(registeredEnvironmentWorkspace['prefix'], 'EXPRESS_');
    strictEqual(registeredEnvironmentVariable['key'], 'PORT');

    return;
  });

  it('generates Docker packaging when requested', async () => {
    const projectDirectory: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_ProjectDirectory = join(sandboxRoot, 'docker-workspace-test');

    await mkdir(projectDirectory, { recursive: true });

    const packageJson: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_PackageJson = JSON.stringify({
      name: 'root',
      workspaces: ['apps/*'],
    }, null, 2);
    const packageJsonPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_PackageJsonPath = join(projectDirectory, 'package.json');

    await writeFile(packageJsonPath, `${packageJson}\n`, 'utf-8');

    const novaConfig: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_NovaConfig = JSON.stringify({
      project: {
        name: {
          slug: 'docker-workspace-test',
          title: 'Docker Workspace Test',
        },
        description: {
          short: 'Docker workspace fixture',
        },
        legalName: 'Docker Workspace Vendor',
        license: 'MIT',
      },
      urls: {
        documentation: 'https://docs.example.com/docker-workspace-test',
        homepage: 'https://example.com/docker-workspace-test',
        repository: 'https://github.com/example/docker-workspace-test',
      },
      workspaces: {
        './': {
          name: 'docker-workspace-test-project',
          role: 'project',
          policy: 'freezable',
        },
      },
    }, null, 2);
    const novaConfigPath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_NovaConfigPath = join(projectDirectory, 'nova.config.json');

    await writeFile(novaConfigPath, `${novaConfig}\n`, 'utf-8');

    process.chdir(projectDirectory);

    await CliScaffoldAppExpressjs.run({
      dockerImage: true,
      install: false,
      nonInteractive: true,
      workspaceName: 'api',
      output: './apps/api',
    });

    const dockerfilePath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerfilePath = join(projectDirectory, 'Dockerfile');
    const dockerignorePath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerignorePath = join(projectDirectory, '.dockerignore');
    const composePath: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_ComposePath = join(projectDirectory, 'compose.yml');
    const dockerfileContent: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerfileContent = await readFile(dockerfilePath, 'utf-8');
    const dockerignoreContent: Tests_Cli_Scaffold_App_Expressjs_CliScaffoldAppExpressjsRun_GeneratesDockerPackagingWhenRequested_DockerignoreContent = await readFile(dockerignorePath, 'utf-8');

    await access(composePath);
    await access(join(projectDirectory, 'packages', 'docker', 'package.json'));
    await access(join(projectDirectory, 'packages', 'docker', 'rootfs', 'etc', 's6-overlay', 's6-rc.d', 'api', 'run'));

    strictEqual(dockerfileContent.includes('EXPOSE 3000'), true);
    strictEqual(dockerfileContent.includes('HEALTHCHECK'), true);
    strictEqual(dockerfileContent.includes('ENTRYPOINT ["/init"]'), true);
    strictEqual(dockerfileContent.includes('org.opencontainers.image.title="Docker Workspace Test"'), true);
    strictEqual(dockerfileContent.includes('org.opencontainers.image.description="Docker workspace fixture"'), true);
    strictEqual(dockerfileContent.includes('org.opencontainers.image.url="https://example.com/docker-workspace-test"'), true);
    strictEqual(dockerfileContent.includes('org.opencontainers.image.source="https://github.com/example/docker-workspace-test"'), true);
    strictEqual(dockerfileContent.includes('org.opencontainers.image.documentation="https://docs.example.com/docker-workspace-test"'), true);
    strictEqual(dockerfileContent.includes('org.opencontainers.image.licenses="MIT"'), true);
    strictEqual(dockerfileContent.includes('org.opencontainers.image.vendor="Docker Workspace Vendor"'), true);
    strictEqual(dockerfileContent.includes('[__'), false);
    strictEqual(dockerignoreContent.includes('**/build'), true);
    strictEqual(dockerignoreContent.includes('**/dist'), true);
    strictEqual(dockerignoreContent.includes('**/node_modules'), true);
    strictEqual(dockerignoreContent.includes('**/.secrets'), true);

    return;
  });

  return;
});
