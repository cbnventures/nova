import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  appScaffoldArguments,
  baseStarterArguments,
  baseStarterWorkspaces,
  buildArguments,
  bundlerLoads,
  dockerBuildExclusions,
  dockerlessBuildExclusions,
  launchpadPaths,
  matrixWorkspaces,
  packageOverrideCommands,
  pfsenseScaffoldArguments,
  rejectedAstroScaffold,
  scaffoldConcurrency,
  starterScaffoldArguments,
  starterWorkspaces,
  toolScaffoldArguments,
  workspaceSampleVariables,
} from '../../lib/scaffold-plan.mjs';

/**
 * Tests - Lib - Scaffold Plan - Option Value.
 *
 * Reads the value that follows a CLI flag in one scaffold argument list,
 * so plan invariants can compare flags with expectations.
 *
 * @param {string[]} args - Args.
 * @param {string}   flag - Flag.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
function optionValue(args, flag) {
  const index = args.indexOf(flag);

  return (index === -1) ? undefined : args[index + 1];
}

/**
 * Tests - Lib - Scaffold Plan - Matrix Scaffolds.
 *
 * Every scaffold run inside the smoke project, in order, so invariants can
 * relate each command to the workspace it should register.
 *
 * @since 0.0.0
 */
const matrixScaffolds = [
  ...appScaffoldArguments,
  ...toolScaffoldArguments,
  pfsenseScaffoldArguments,
];

/**
 * Tests - Lib - Scaffold Plan - Workspace Name Of Path.
 *
 * Looks up the package name the matrix expects for a workspace folder such
 * as "apps/web".
 *
 * @param {string} workspacePath - Workspace path.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
function workspaceNameOfPath(workspacePath) {
  const workspace = Object.entries(matrixWorkspaces).find((entry) => entry[0] === `./${workspacePath}`);

  return (workspace === undefined) ? undefined : workspace[1]['name'];
}

/**
 * Tests - Lib - Scaffold Plan - Scaffold Plan.
 *
 * Checks that the smoke matrix data stays internally consistent, so a new
 * scaffold cannot be run without being verified, or the reverse.
 *
 * @since 0.0.0
 */
describe('Scaffold plan', () => {
  it('expects exactly one registered workspace per scaffold output', () => {
    const scaffoldOutputs = [
      optionValue(starterScaffoldArguments, '--workspace-name'),
      ...matrixScaffolds.map((args) => optionValue(args, '--output')),
    ];
    const expectedPaths = Object.keys(matrixWorkspaces).filter((workspacePath) => workspacePath !== './');

    expect(scaffoldOutputs[0]).toBe('web');

    expect([
      './apps/web',
      ...scaffoldOutputs.slice(1),
    ].sort()).toEqual(expectedPaths.sort());

    return;
  });

  it('runs every scaffold without installing and without prompts', () => {
    for (const args of [
      starterScaffoldArguments,
      rejectedAstroScaffold['args'],
      ...matrixScaffolds,
      baseStarterArguments,
    ]) {
      expect(args.slice(0, 1)).toEqual(['scaffold']);

      expect(args).toContain('--non-interactive');

      expect(args).toContain('--no-install');
    }

    return;
  });

  it('names each workspace folder after its workspace name', () => {
    for (const args of matrixScaffolds) {
      const output = optionValue(args, '--output') ?? '';

      expect(output.endsWith(`/${optionValue(args, '--workspace-name') ?? ''}`)).toBe(true);
    }

    return;
  });

  it('keeps the starter and base workspaces in step with their projects', () => {
    expect(optionValue(starterScaffoldArguments, '--output')).toBe('./project');

    expect(starterWorkspaces['./']).toEqual(matrixWorkspaces['./']);

    expect(starterWorkspaces['./apps/web']).toEqual(matrixWorkspaces['./apps/web']);

    expect(optionValue(baseStarterArguments, '--output')).toBe('./base-project');

    expect(baseStarterWorkspaces['./']['name']).toBe(`${optionValue(baseStarterArguments, '--name') ?? ''}-project`);

    return;
  });

  it('expects the refused Astro scaffold to leave its own output folder empty', () => {
    expect(optionValue(rejectedAstroScaffold['args'], '--output')).toBe(`./${rejectedAstroScaffold['outputPath'].join('/')}`);

    expect(Object.keys(matrixWorkspaces)).not.toContain(`./${rejectedAstroScaffold['outputPath'].join('/')}`);

    return;
  });

  it('checks environment variables, launchpads, and bundlers only for registered workspaces', () => {
    for (const sample of workspaceSampleVariables) {
      expect(Object.keys(matrixWorkspaces)).toContain(sample['workspacePath']);
    }

    for (const launchpadPath of launchpadPaths) {
      expect(workspaceNameOfPath(launchpadPath.slice(0, 2).join('/'))).toBeDefined();
    }

    for (const bundlerLoad of bundlerLoads) {
      expect(workspaceNameOfPath(bundlerLoad['workspacePath'])).toBeDefined();
    }

    return;
  });

  it('skips exactly the Docker-packaged workspaces when Docker is unavailable', () => {
    const dockerPackagedNames = matrixScaffolds
      .filter((args) => args.includes('--docker-image') === true)
      .map((args) => workspaceNameOfPath((optionValue(args, '--output') ?? '').slice(2)));

    expect([...dockerlessBuildExclusions].sort()).toEqual(dockerPackagedNames.sort());

    expect(dockerBuildExclusions).toEqual(['scaffold-smoke-tool-docker']);

    return;
  });

  it('points the project and docs workspace at the packed archives', () => {
    const commands = packageOverrideCommands('/packs/nova.tgz', '/packs/preset.tgz', 3);

    expect(commands).toEqual([
      [
        'pkg',
        'set',
        'dependencies.@cbnventures/nova=file:/packs/nova.tgz',
      ],
      [
        'pkg',
        'set',
        'dependencies.@cbnventures/docusaurus-preset-nova=file:/packs/preset.tgz',
        'dependencies.@cbnventures/nova=file:/packs/nova.tgz',
        '--workspace',
        './apps/docs',
      ],
      [
        'pkg',
        'set',
        'scripts.check=nova utility run-workspaces --concurrency=3 --continue-on-error check',
        'scripts.build=nova utility run-workspaces --concurrency=3 --continue-on-error --node-env production build',
      ],
    ]);

    return;
  });

  it('passes excluded workspaces after the npm argument separator', () => {
    expect(buildArguments([
      'one',
      'two',
    ])).toEqual([
      'run',
      'build',
      '--',
      '--exclude-workspace',
      'one',
      'two',
    ]);

    return;
  });

  it('limits concurrency to two on Windows and four elsewhere', () => {
    expect(scaffoldConcurrency('win32', 16)).toBe(2);

    expect(scaffoldConcurrency('darwin', 16)).toBe(4);

    expect(scaffoldConcurrency('linux', 3)).toBe(3);

    return;
  });

  return;
});
