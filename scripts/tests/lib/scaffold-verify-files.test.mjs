import {
  appendFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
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
  launchpadPaths,
  matrixWorkspaces,
  pfsensePackageExpectations,
  pfsensePackageRoot,
} from '../../lib/scaffold-plan.mjs';
import {
  verifyActionManifest,
  verifyAppleRelease,
  verifyDockerfileBanners,
  verifyLaunchSequenceCopy,
  verifyPfsensePackage,
  verifyPfsenseWorkflowRegistration,
  verifyRegeneratedDockerignore,
  verifyRejectedScaffoldOutput,
  verifyWorkspaceEnvironment,
  verifyWorkspaceEnvironmentVariables,
  verifyWorkspaceRegistrations,
} from '../../lib/scaffold-verify-files.mjs';
import {
  workspaceDirectory,
  writeFixtureFile,
  writeGeneratedProject,
} from './fixtures/generated-project.mjs';

let projectDirectory = '';

/**
 * Tests - Lib - Scaffold Verify Files - Read Config.
 *
 * Reads the fixture nova.config.json so a test can break one field and
 * write it back.
 *
 * @returns {Record<string, any>}
 *
 * @since 0.0.0
 */
function readConfig() {
  return JSON.parse(readFileSync(join(projectDirectory, 'nova.config.json'), 'utf-8'));
}

/**
 * Tests - Lib - Scaffold Verify Files - Write Config.
 *
 * Writes a changed fixture nova.config.json back in place.
 * Only the field under test differs from the valid fixture.
 *
 * @param {Record<string, unknown>} config - Config.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
function writeConfig(config) {
  writeFileSync(join(projectDirectory, 'nova.config.json'), JSON.stringify(config), 'utf-8');

  return;
}

/**
 * Tests - Lib - Scaffold Verify Files - Pfsense File.
 *
 * Resolves one expected pfSense file in the fixture project by its index in
 * the plan, so tests can rewrite it.
 *
 * @param {number} index - Index.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function pfsenseFile(index) {
  const expectation = pfsensePackageExpectations[index];

  if (expectation === undefined) {
    throw new Error(`No pfSense expectation at index ${String(index)}.`);
  }

  return join(projectDirectory, ...pfsensePackageRoot, ...expectation['path']);
}

/**
 * Tests - Lib - Scaffold Verify Files - Scaffold File Verifiers.
 *
 * Runs each file verifier against a generated-project fixture under the
 * system temporary directory, then breaks one file at a time.
 *
 * @since 0.0.0
 */
describe('Scaffold file verifiers', () => {
  beforeEach(() => {
    projectDirectory = mkdtempSync(join(tmpdir(), 'nova-scaffold-verify-files-'));

    writeGeneratedProject(projectDirectory);

    return;
  });

  afterEach(() => {
    rmSync(projectDirectory, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('accepts a project whose generated files match the plan', () => {
    expect(() => {
      verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces);
      verifyRejectedScaffoldOutput(projectDirectory);
      verifyAppleRelease(projectDirectory, join(projectDirectory, '.changelog', 'consumed.md'));
      verifyWorkspaceEnvironmentVariables(projectDirectory, './apps/express', { PORT: '3000' });
      verifyRegeneratedDockerignore(join(projectDirectory, '.dockerignore'));
      verifyDockerfileBanners([join(projectDirectory, 'Dockerfile')]);
      verifyLaunchSequenceCopy(launchpadPaths.map((launchpadPath) => join(projectDirectory, ...launchpadPath)));
      verifyActionManifest(projectDirectory);
      verifyPfsenseWorkflowRegistration(projectDirectory);
      verifyPfsensePackage(projectDirectory);

      return;
    }).not.toThrow();

    return;
  });

  it('accepts a workspace expectation given only as a name', () => {
    expect(() => verifyWorkspaceRegistrations(projectDirectory, {
      './apps/web': 'scaffold-smoke-app-web',
    })).not.toThrow();

    return;
  });

  it('requires environment namespaces in nova.config.json', () => {
    const config = readConfig();

    Reflect.deleteProperty(config, 'environment');

    writeConfig(config);

    expect(() => verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces)).toThrow('The generated nova.config.json should register environment namespaces.');

    return;
  });

  it('requires workspace environment namespaces in nova.config.json', () => {
    const config = readConfig();

    Reflect.set(config, 'environment', {});

    writeConfig(config);

    expect(() => verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces)).toThrow('The generated nova.config.json should register workspace environment namespaces.');

    return;
  });

  it('rejects a missing or renamed workspace registration', () => {
    const config = readConfig();

    Reflect.set(config['workspaces']['./apps/web'], 'name', 'web');

    writeConfig(config);

    expect(() => verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces)).toThrow('Workspace "./apps/web" should be registered as "scaffold-smoke-app-web".');

    Reflect.deleteProperty(config['workspaces'], './apps/web');

    writeConfig(config);

    expect(() => verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces)).toThrow('Workspace "./apps/web" should be registered as "scaffold-smoke-app-web".');

    return;
  });

  it('rejects a workspace registered with the wrong role or policy', () => {
    const config = readConfig();

    Reflect.set(config['workspaces']['./apps/docs'], 'policy', 'trackable');

    writeConfig(config);

    expect(() => verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces)).toThrow('Workspace "./apps/docs" should use role "docs" and policy "freezable".');

    return;
  });

  it('rejects a workspace package.json with another name', () => {
    writeFixtureFile(join(projectDirectory, 'apps', 'bot', 'package.json'), JSON.stringify({ name: 'bot' }));

    expect(() => verifyWorkspaceRegistrations(projectDirectory, matrixWorkspaces)).toThrow('Workspace "./apps/bot" package.json should be named "scaffold-smoke-app-bot".');

    return;
  });

  it('accepts a workspace path written without the leading dot slash', () => {
    expect(() => verifyWorkspaceEnvironment(projectDirectory, 'apps/web', {
      'apps/web': { prefix: 'WEB' },
    })).not.toThrow();

    expect(() => verifyWorkspaceEnvironmentVariables(projectDirectory, 'apps/bot', { DISCORD_TOKEN: '' })).not.toThrow();

    return;
  });

  it('requires a non-empty environment prefix for each workspace', () => {
    expect(() => verifyWorkspaceEnvironment(projectDirectory, './', {})).toThrow('Workspace "./" should have a non-empty environment prefix.');

    expect(() => verifyWorkspaceEnvironment(projectDirectory, './', { './': { prefix: '' } })).toThrow('Workspace "./" should have a non-empty environment prefix.');

    return;
  });

  it('requires both dotenv files with the shared baseline', () => {
    rmSync(join(projectDirectory, 'apps', 'web', '.env.sample'));

    expect(() => verifyWorkspaceEnvironment(projectDirectory, './apps/web', { './apps/web': { prefix: 'WEB' } })).toThrow('Workspace "./apps/web" should include ".env.sample".');

    writeFixtureFile(join(projectDirectory, '.env'), 'NODE_ENV="development"\n');

    expect(() => verifyWorkspaceEnvironment(projectDirectory, './', { './': { prefix: 'ROOT' } })).toThrow('Workspace "./" .env should include "LOG_LEVEL="auto"".');

    return;
  });

  it('requires blank local values and documented sample defaults', () => {
    writeFixtureFile(join(projectDirectory, 'apps', 'express', '.env'), 'PORT="3000"\n');

    expect(() => verifyWorkspaceEnvironmentVariables(projectDirectory, './apps/express', { PORT: '3000' })).toThrow('Workspace "./apps/express" .env should include a blank "PORT" value.');

    writeFixtureFile(join(projectDirectory, 'apps', 'express', '.env'), 'PORT=""\n');
    writeFixtureFile(join(projectDirectory, 'apps', 'express', '.env.sample'), 'PORT="8080"\n');

    expect(() => verifyWorkspaceEnvironmentVariables(projectDirectory, './apps/express', { PORT: '3000' })).toThrow('Workspace "./apps/express" .env.sample should include "PORT="3000"".');

    return;
  });

  it('rejects a workspace written by the refused Astro scaffold', () => {
    mkdirSync(join(projectDirectory, 'apps', 'invalid-astro'), { recursive: true });

    expect(() => verifyRejectedScaffoldOutput(projectDirectory)).toThrow('The rejected Astro option combination should not write a workspace.');

    return;
  });

  it('rejects an Apple release that kept its entry or missed a version', () => {
    const entryPath = join(projectDirectory, '.changelog', 'apple-scaffold-release.md');

    writeFixtureFile(entryPath, 'pending\n');

    expect(() => verifyAppleRelease(projectDirectory, entryPath)).toThrow('The generated Apple scaffold should release package version 0.0.2 with marketing version 0.0.2 and build 2.');

    rmSync(entryPath);
    writeFixtureFile(join(projectDirectory, 'apps', 'apple', 'CHANGELOG.md'), '## 0.0.2 - 2026-01-02\n');

    expect(() => verifyAppleRelease(projectDirectory, entryPath)).toThrow('The generated Apple scaffold should release package version 0.0.2');

    return;
  });

  it('names the first category or pattern the regenerated dockerignore lacks', () => {
    const dockerignorePath = join(projectDirectory, '.dockerignore');

    writeFixtureFile(dockerignorePath, '**/.env\n');

    expect(() => verifyRegeneratedDockerignore(dockerignorePath)).toThrow('The ignore-files generator should restore #### Shared #### in the root .dockerignore.');

    writeFixtureFile(dockerignorePath, [
      '#### Shared ####',
      '#### Version Control - Git / GitHub ####',
      '#### Language - Node.js ####',
      '#### Tooling - Nova ####',
      '#### Project Excludes ####',
      '**/.env',
    ].join('\n'));

    expect(() => verifyRegeneratedDockerignore(dockerignorePath)).toThrow('The ignore-files generator should restore **/.env.* in the root .dockerignore.');

    return;
  });

  it('reports the line of a misaligned Dockerfile banner', () => {
    const dockerfilePath = join(projectDirectory, 'Dockerfile');

    writeFixtureFile(dockerfilePath, [
      'FROM scratch',
      '#############',
      '#### Base ####',
      '##############',
    ].join('\n'));

    expect(() => verifyDockerfileBanners([dockerfilePath])).toThrow(`Dockerfile banner at "${dockerfilePath}:3" is not aligned.`);

    writeFixtureFile(dockerfilePath, '#### Base ####\n');

    expect(() => verifyDockerfileBanners([dockerfilePath])).toThrow(`Dockerfile banner at "${dockerfilePath}:1" is not aligned.`);

    return;
  });

  it('ignores Dockerfile comments that are not banners', () => {
    const dockerfilePath = join(projectDirectory, 'Dockerfile');

    writeFixtureFile(dockerfilePath, [
      '# Plain comment',
      '#### Not a banner',
      'FROM scratch',
    ].join('\n'));

    expect(() => verifyDockerfileBanners([dockerfilePath])).not.toThrow();

    return;
  });

  it('names the launchpad and line that drifted from the shared copy', () => {
    const launchpadPath = join(projectDirectory, 'apps', 'web', 'src', 'main.ts');

    writeFixtureFile(launchpadPath, 'Replace this starter with your first real product experience.\n');

    expect(() => verifyLaunchSequenceCopy([launchpadPath])).toThrow(`Generated launchpad "${launchpadPath}" does not use the shared launch-sequence copy: "Run the workspace checks while the project takes shape.".`);

    return;
  });

  it('rejects an action manifest pointing at another output path', () => {
    writeFixtureFile(join(projectDirectory, 'action.yml'), [
      'runs:',
      '  main: "./build/index.js"',
      '',
    ].join('\n'));

    expect(() => verifyActionManifest(projectDirectory)).toThrow('The generated action.yml should point at the selected package output path.');

    return;
  });

  it('requires the pfSense package in the release-triggered publish workflow', () => {
    const config = readConfig();
    const registrationError = 'The pfSense scaffold should register its package in the publish-project workflow.';

    Reflect.set(config['workflows'][0], 'triggers', ['push']);

    writeConfig(config);

    expect(() => verifyPfsenseWorkflowRegistration(projectDirectory)).toThrow(registrationError);

    Reflect.set(config['workflows'][0], 'triggers', ['release']);
    Reflect.set(config['workflows'][0], 'deploy', [{
      path: './packages/other',
      to: 'pfsense',
    }]);

    writeConfig(config);

    expect(() => verifyPfsenseWorkflowRegistration(projectDirectory)).toThrow(registrationError);

    Reflect.deleteProperty(config['workflows'][0], 'deploy');
    Reflect.deleteProperty(config['workflows'][0], 'triggers');

    writeConfig(config);

    expect(() => verifyPfsenseWorkflowRegistration(projectDirectory)).toThrow(registrationError);

    Reflect.set(config['workflows'][0], 'name', 'sites');

    writeConfig(config);

    expect(() => verifyPfsenseWorkflowRegistration(projectDirectory)).toThrow(registrationError);

    Reflect.deleteProperty(config, 'workflows');

    writeConfig(config);

    expect(() => verifyPfsenseWorkflowRegistration(projectDirectory)).toThrow(registrationError);

    return;
  });

  it('rejects a standalone pfSense release workflow', () => {
    writeFixtureFile(join(projectDirectory, '.github', 'workflows', 'pfsense-my-package.yml'), 'name: release\n');

    expect(() => verifyPfsenseWorkflowRegistration(projectDirectory)).toThrow('The pfSense scaffold should not create a standalone release workflow.');

    return;
  });

  it('rejects pfSense files with missing, forbidden, misplaced, or placeholder text', () => {
    const alignmentError = 'The generated pfSense package should keep its identity, maintainer, About metadata, release signing trust list, and any-FreeBSD vital packaging aligned with nova.config.json.';
    const guiPath = pfsenseFile(0);
    const aboutIndex = pfsensePackageExpectations.findIndex((expectation) => expectation['excludes'].includes('Project Links') === true);
    const keyIndex = pfsensePackageExpectations.findIndex((expectation) => expectation['startsWith'] !== undefined);
    const guiContents = readFileSync(guiPath, 'utf-8');

    writeFixtureFile(guiPath, guiContents.replace('<name>mypackage</name>', '<name>[__NAME__]</name>'));

    expect(() => verifyPfsensePackage(projectDirectory)).toThrow(alignmentError);

    writeFixtureFile(guiPath, guiContents);
    appendFileSync(guiPath, '[__UNRESOLVED__]\n', 'utf-8');

    expect(() => verifyPfsensePackage(projectDirectory)).toThrow(alignmentError);

    writeFixtureFile(guiPath, guiContents);
    appendFileSync(pfsenseFile(aboutIndex), 'Project Links\n', 'utf-8');

    expect(() => verifyPfsensePackage(projectDirectory)).toThrow(alignmentError);

    writeGeneratedProject(projectDirectory);
    writeFixtureFile(pfsenseFile(keyIndex), [
      'ssh-ed25519 AAAA',
      `${readFileSync(pfsenseFile(keyIndex), 'utf-8')}`,
    ].join('\n'));

    expect(() => verifyPfsensePackage(projectDirectory)).toThrow(alignmentError);

    return;
  });

  it('allows placeholder text only in files exempt from the placeholder check', () => {
    const exemptIndex = pfsensePackageExpectations.findIndex((expectation) => expectation['placeholderFree'] === false);

    appendFileSync(pfsenseFile(exemptIndex), '[__ALLOWED__]\n', 'utf-8');

    expect(() => verifyPfsensePackage(projectDirectory)).not.toThrow();

    return;
  });

  it('fails on a missing pfSense file before checking contents', () => {
    rmSync(pfsenseFile(pfsensePackageExpectations.length - 1));

    expect(() => verifyPfsensePackage(projectDirectory)).toThrow('ENOENT');

    return;
  });

  it('places the root workspace files at the project root', () => {
    expect(workspaceDirectory(projectDirectory, './')).toBe(projectDirectory);

    return;
  });

  return;
});
