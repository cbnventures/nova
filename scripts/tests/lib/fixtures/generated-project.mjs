import {
  mkdirSync,
  writeFileSync,
} from 'node:fs';
import {
  dirname,
  join,
} from 'node:path';

import {
  dockerignoreCategories,
  dockerignorePatterns,
  launchpadPaths,
  launchSequenceCopy,
  matrixWorkspaces,
  pfsensePackageExpectations,
  pfsensePackageRoot,
  workspaceEnvironmentBaseline,
  workspaceSampleVariables,
} from '../../../lib/scaffold-plan.mjs';

/**
 * Tests - Lib - Fixtures - Generated Project - Write Fixture File.
 *
 * Writes one fixture file, creating its parent directories first, so the
 * project builder can describe files by path alone.
 *
 * @param {string} filePath - File path.
 * @param {string} contents - Contents.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function writeFixtureFile(filePath, contents) {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, contents, 'utf-8');

  return;
}

/**
 * Tests - Lib - Fixtures - Generated Project - Workspace Directory.
 *
 * Maps a nova.config.json workspace key such as "./apps/web" to its folder
 * inside the fixture project.
 *
 * @param {string} projectDirectory - Project directory.
 * @param {string} workspacePath    - Workspace path.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function workspaceDirectory(projectDirectory, workspacePath) {
  return (workspacePath === './') ? projectDirectory : join(projectDirectory, workspacePath.slice(2));
}

/**
 * Tests - Lib - Fixtures - Generated Project - Write Generated Project.
 *
 * Writes the files a successful scaffold matrix leaves behind, so each
 * verifier test can break one file and check the diagnostic.
 *
 * @param {string}                                                                                       projectDirectory - Project directory.
 * @param {Record<string, import('../../../lib/scaffold-plan.mjs').LibScaffoldPlanWorkspaceExpectation>} [workspaces]     - Workspaces.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function writeGeneratedProject(projectDirectory, workspaces = matrixWorkspaces) {
  const configWorkspaces = /** @type {Record<string, { name: string, policy: string, role: string }>} */ ({});
  const environmentWorkspaces = /** @type {Record<string, { prefix: string }>} */ ({});

  for (const workspaceEntry of Object.entries(workspaces)) {
    const workspacePath = workspaceEntry[0];
    const workspace = workspaceEntry[1];
    const directory = workspaceDirectory(projectDirectory, workspacePath);
    const sample = workspaceSampleVariables.find((entry) => entry['workspacePath'] === workspacePath);
    const variables = (sample === undefined) ? {} : sample['variables'];
    const envLines = [
      ...workspaceEnvironmentBaseline,
      ...Object.keys(variables).map((name) => `${name}=""`),
    ];
    const sampleLines = [
      ...workspaceEnvironmentBaseline,
      ...Object.entries(variables).map((variable) => `${variable[0]}="${variable[1]}"`),
    ];

    Reflect.set(configWorkspaces, workspacePath, workspace);
    Reflect.set(environmentWorkspaces, workspacePath, {
      prefix: workspace['name'].toUpperCase().replaceAll('-', '_'),
    });

    writeFixtureFile(join(directory, 'package.json'), `${JSON.stringify({ name: workspace['name'] }, null, 2)}\n`);
    writeFixtureFile(join(directory, '.env'), `${envLines.join('\n')}\n`);
    writeFixtureFile(join(directory, '.env.sample'), `${sampleLines.join('\n')}\n`);
  }

  writeFixtureFile(join(projectDirectory, 'nova.config.json'), `${JSON.stringify({
    environment: {
      workspaces: environmentWorkspaces,
    },
    workflows: [{
      deploy: [{
        path: './packages/my-package',
        to: 'pfsense',
      }],
      name: 'project',
      template: 'publish',
      triggers: ['release'],
    }],
    workspaces: configWorkspaces,
  }, null, 2)}\n`);

  writeFixtureFile(join(projectDirectory, 'apps', 'apple', 'package.json'), `${JSON.stringify({
    name: 'scaffold-smoke-app-apple',
    version: '0.0.2',
  }, null, 2)}\n`);
  writeFixtureFile(join(projectDirectory, 'apps', 'apple', 'project.yml'), [
    'settings:',
    '  MARKETING_VERSION: "0.0.2"',
    '  CURRENT_PROJECT_VERSION: "2"',
    '',
  ].join('\n'));
  writeFixtureFile(join(projectDirectory, 'apps', 'apple', 'CHANGELOG.md'), [
    '# Changelog',
    '',
    '## 0.0.2 (2) - 2026-01-02',
    '',
    '- Verified the generated Apple release flow.',
    '',
  ].join('\n'));

  writeFixtureFile(join(projectDirectory, '.dockerignore'), `${[
    ...dockerignoreCategories,
    ...dockerignorePatterns,
  ].join('\n')}\n`);
  writeFixtureFile(join(projectDirectory, 'Dockerfile'), [
    '##############',
    '#### Base ####',
    '##############',
    'FROM node:24-alpine',
    '',
  ].join('\n'));

  for (const launchpadPath of launchpadPaths) {
    writeFixtureFile(join(projectDirectory, ...launchpadPath), `${launchSequenceCopy.join('\n')}\n`);
  }

  writeFixtureFile(join(projectDirectory, 'action.yml'), [
    'runs:',
    '  using: "node24"',
    '  main: "./tools/scaffold-action/build/index.js"',
    '',
  ].join('\n'));

  for (const expectation of pfsensePackageExpectations) {
    writeFixtureFile(join(projectDirectory, ...pfsensePackageRoot, ...expectation['path']), [
      expectation['startsWith'] ?? '',
      ...expectation['includes'],
      '',
    ].join('\n'));
  }

  return;
}
