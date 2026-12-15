import { deepStrictEqual, strictEqual, throws } from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  copyFile,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import {
  dirname,
  join,
  relative,
} from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterAll, describe, it } from 'vitest';

import { Runner as LibDockerPackaging } from '../../lib/docker-packaging.js';
import { Runner as LibDockerRender } from '../../lib/docker-render.js';

import type {
  Tests_Lib_DockerRender_ApplyDifferences_Before,
  Tests_Lib_DockerRender_ApplyDifferences_Content,
  Tests_Lib_DockerRender_ApplyDifferences_Differences,
  Tests_Lib_DockerRender_ApplyDifferences_Returns,
  Tests_Lib_DockerRender_ApplyDifferences_Updated,
  Tests_Lib_DockerRender_BuildManifest_Overrides,
  Tests_Lib_DockerRender_BuildManifest_Returns,
  Tests_Lib_DockerRender_ComposeHeader,
  Tests_Lib_DockerRender_CopyDirectory_Entries,
  Tests_Lib_DockerRender_CopyDirectory_Returns,
  Tests_Lib_DockerRender_CopyDirectory_Source,
  Tests_Lib_DockerRender_CopyDirectory_Target,
  Tests_Lib_DockerRender_CopyDirectory_TargetPath,
  Tests_Lib_DockerRender_DockerfileHeader,
  Tests_Lib_DockerRender_FixturesDirectory,
  Tests_Lib_DockerRender_LibDockerRender_AppendsProjectLabelsAndCopyFlags_Dockerfile,
  Tests_Lib_DockerRender_LibDockerRender_ExposesEveryServicePortAndMapsThemInBridgeMode_Compose,
  Tests_Lib_DockerRender_LibDockerRender_ExposesEveryServicePortAndMapsThemInBridgeMode_Dockerfile,
  Tests_Lib_DockerRender_LibDockerRender_ExposesEveryServicePortAndMapsThemInBridgeMode_ManifestInput,
  Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_Dockerfile,
  Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_Heredoc,
  Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_OutsideAbsolutePath,
  Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_OutsideSecretPath,
  Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_ProjectDirectory,
  Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_Script,
  Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_TestRoot,
  Tests_Lib_DockerRender_LibDockerRender_RefusesToReplaceNovaRuntimeEnvironmentAndComposeIdentityKeys_Returns,
  Tests_Lib_DockerRender_LibDockerRender_RejectsStageFragmentsWithoutTheirOwnStageAndStagesUsedBeforeTheyExist_Returns,
  Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Dockerfile,
  Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Heredoc,
  Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Lockfile,
  Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_LockfilePackages,
  Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_ProjectDirectory,
  Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Remaining,
  Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Script,
  Tests_Lib_DockerRender_LibDockerRender_RendersGlobalAndRuntimeBuildArgumentsInTheirDeclaredFormat_Dockerfile,
  Tests_Lib_DockerRender_LibDockerRender_ReproducesTheDiscordStonkerBotFiles_AptPackageLines,
  Tests_Lib_DockerRender_LibDockerRender_ReproducesTheDiscordStonkerBotFiles_Rendered,
  Tests_Lib_DockerRender_LibDockerRender_ReproducesTheDiscordStonkerBotFiles_ShellVariableMarker,
  Tests_Lib_DockerRender_LibDockerRender_ReproducesTheOutpostFiles_Rendered,
  Tests_Lib_DockerRender_LibDockerRender_ReproducesThePfsenseActionsFiles_Rendered,
  Tests_Lib_DockerRender_LibDockerRender_ReproducesTheTransmissionVpnFiles_Rendered,
  Tests_Lib_DockerRender_LibDockerRender_SandboxRoot,
  Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_BuildOrder,
  Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_Manifest,
  Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_PnpmDockerfile,
  Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_YarnDockerfile,
  Tests_Lib_DockerRender_RenderFixture_CurrentDockerfileLines,
  Tests_Lib_DockerRender_RenderFixture_Files,
  Tests_Lib_DockerRender_RenderFixture_FixtureName,
  Tests_Lib_DockerRender_RenderFixture_ProjectDirectory,
  Tests_Lib_DockerRender_RenderFixture_Returns,
  Tests_Lib_DockerRender_RenderFixture_SandboxRoot,
  Tests_Lib_DockerRender_StagedDockerfileHeader,
} from '../../types/tests/lib/docker-render.test.d.ts';

/**
 * Tests - Lib - Docker Render - Fixtures Directory.
 *
 * Points at the copies of the four Docker repositories' current files and the
 * manifest version 2 inputs that reproduce them.
 *
 * @since 0.49.0
 */
const fixturesDirectory: Tests_Lib_DockerRender_FixturesDirectory = join(dirname(fileURLToPath(import.meta.url)), '..', 'fixtures', 'docker');

/**
 * Tests - Lib - Docker Render - Dockerfile Header.
 *
 * Holds the generated-file header Nova writes right after the syntax directive.
 * It is the one difference every fixture Dockerfile is allowed to have.
 *
 * @since 0.49.0
 */
const dockerfileHeader: Tests_Lib_DockerRender_DockerfileHeader = [
  '# This file is generated by @cbnventures/nova.',
  '# Do not edit manually.',
  '#',
  '# Edit packages/docker/manifest.json and packages/docker/project/ instead.',
  '#',
  '# Run `nova recipe docker sync-image` to regenerate.',
  '# See: https://nova.cbnventures.io/docs/cli/recipes/docker/sync-image',
];

/**
 * Tests - Lib - Docker Render - Staged Dockerfile Header.
 *
 * Holds the Dockerfile header for images built from stage fragments, which also
 * points to the stages folder as the source of truth for those pasted stages.
 *
 * @since 0.49.0
 */
const stagedDockerfileHeader: Tests_Lib_DockerRender_StagedDockerfileHeader = [
  '# This file is generated by @cbnventures/nova.',
  '# Do not edit manually.',
  '#',
  '# Edit packages/docker/manifest.json, packages/docker/stages/, and',
  '# packages/docker/project/ instead. Stages copied from stages/ are',
  '# pasted verbatim, so those fragment files are their source of truth.',
  '#',
  '# Run `nova recipe docker sync-image` to regenerate.',
  '# See: https://nova.cbnventures.io/docs/cli/recipes/docker/sync-image',
];

/**
 * Tests - Lib - Docker Render - Compose Header.
 *
 * Holds the generated-file header Nova writes at the top of compose.yml. It is
 * the one difference every fixture compose.yml is allowed to have.
 *
 * @since 0.49.0
 */
const composeHeader: Tests_Lib_DockerRender_ComposeHeader = [
  '# This file is generated by @cbnventures/nova.',
  '# Do not edit manually.',
  '#',
  '# Project-owned settings live in the "compose" section of',
  '# packages/docker/manifest.json. Edit them there instead of this file.',
  '#',
  '# Run `nova recipe docker sync-image` to regenerate.',
  '# See: https://nova.cbnventures.io/docs/cli/recipes/docker/sync-image',
];

/**
 * Tests - Lib - Docker Render - Build Manifest.
 *
 * Returns a minimal valid image manifest with the given overrides, so each
 * renderer test only states the fields it exercises.
 *
 * @param {Tests_Lib_DockerRender_BuildManifest_Overrides} overrides - Overrides.
 *
 * @returns {Tests_Lib_DockerRender_BuildManifest_Returns}
 *
 * @since 0.49.0
 */
function buildManifest(overrides: Tests_Lib_DockerRender_BuildManifest_Overrides): Tests_Lib_DockerRender_BuildManifest_Returns {
  return {
    healthPath: '/health',
    legacyStatePaths: [],
    networkMode: 'host',
    schemaVersion: 2,
    services: [],
    workspaces: [],
    ...overrides,
  };
}

/**
 * Tests - Lib - Docker Render - Copy Directory.
 *
 * Copies every file below one fixture folder into a sandbox folder, creating
 * the parent folders as it goes.
 *
 * @param {Tests_Lib_DockerRender_CopyDirectory_Source} source - Source.
 * @param {Tests_Lib_DockerRender_CopyDirectory_Target} target - Target.
 *
 * @returns {Tests_Lib_DockerRender_CopyDirectory_Returns}
 *
 * @since 0.49.0
 */
async function copyDirectory(source: Tests_Lib_DockerRender_CopyDirectory_Source, target: Tests_Lib_DockerRender_CopyDirectory_Target): Tests_Lib_DockerRender_CopyDirectory_Returns {
  const entries: Tests_Lib_DockerRender_CopyDirectory_Entries = await readdir(source, {
    recursive: true,
    withFileTypes: true,
  });

  await Promise.all(entries.filter((entry) => entry.isFile() === true).map(async (entry) => {
    const targetPath: Tests_Lib_DockerRender_CopyDirectory_TargetPath = join(target, relative(source, join(entry.parentPath, entry.name)));

    await mkdir(dirname(targetPath), { recursive: true });

    await copyFile(join(entry.parentPath, entry.name), targetPath);

    return;
  }));

  return;
}

/**
 * Tests - Lib - Docker Render - Render Fixture.
 *
 * Copies one fixture project into the sandbox, runs the same sync the recipe
 * runs, and returns the rendered and current Dockerfile and compose.yml.
 *
 * @param {Tests_Lib_DockerRender_RenderFixture_FixtureName} fixtureName - Fixture name.
 * @param {Tests_Lib_DockerRender_RenderFixture_SandboxRoot} sandboxRoot - Sandbox root.
 *
 * @returns {Tests_Lib_DockerRender_RenderFixture_Returns}
 *
 * @since 0.49.0
 */
async function renderFixture(fixtureName: Tests_Lib_DockerRender_RenderFixture_FixtureName, sandboxRoot: Tests_Lib_DockerRender_RenderFixture_SandboxRoot): Tests_Lib_DockerRender_RenderFixture_Returns {
  const projectDirectory: Tests_Lib_DockerRender_RenderFixture_ProjectDirectory = await mkdtemp(join(sandboxRoot, `${fixtureName}-`));

  await copyDirectory(join(fixturesDirectory, fixtureName, 'project'), projectDirectory);

  await LibDockerPackaging.syncImage({
    projectDirectory,
    replaceFile: true,
    reportFiles: false,
  });

  const files: Tests_Lib_DockerRender_RenderFixture_Files = await Promise.all([
    readFile(join(projectDirectory, 'Dockerfile'), 'utf-8'),
    readFile(join(projectDirectory, 'compose.yml'), 'utf-8'),
    readFile(join(fixturesDirectory, fixtureName, 'current', 'Dockerfile'), 'utf-8'),
    readFile(join(fixturesDirectory, fixtureName, 'current', 'compose.yml'), 'utf-8'),
  ]);
  const currentDockerfileLines: Tests_Lib_DockerRender_RenderFixture_CurrentDockerfileLines = (files[2] ?? '').split('\n');

  // The generated-file headers are the allowed difference, so they are added to each current file first.
  return [
    files[0] ?? '',
    files[1] ?? '',
    [
      currentDockerfileLines[0] ?? '',
      '',
      ...((fixtureName === 'transmission-vpn') ? stagedDockerfileHeader : dockerfileHeader),
      ...currentDockerfileLines.slice(1),
    ].join('\n'),
    [
      ...composeHeader,
      '',
      files[3] ?? '',
    ].join('\n'),
  ];
}

/**
 * Tests - Lib - Docker Render - Apply Differences.
 *
 * Applies each documented difference to a repository's current file. Every
 * "before" block must occur exactly once, so a stale list fails loudly.
 *
 * @param {Tests_Lib_DockerRender_ApplyDifferences_Content}     content     - Content.
 * @param {Tests_Lib_DockerRender_ApplyDifferences_Differences} differences - Differences.
 *
 * @returns {Tests_Lib_DockerRender_ApplyDifferences_Returns}
 *
 * @since 0.49.0
 */
function applyDifferences(content: Tests_Lib_DockerRender_ApplyDifferences_Content, differences: Tests_Lib_DockerRender_ApplyDifferences_Differences): Tests_Lib_DockerRender_ApplyDifferences_Returns {
  let updated: Tests_Lib_DockerRender_ApplyDifferences_Updated = content;

  for (const difference of differences) {
    const before: Tests_Lib_DockerRender_ApplyDifferences_Before = difference['before'].join('\n');

    strictEqual(updated.split(before).length, 2, `Expected exactly one block for the difference: ${difference['reason']}`);

    updated = updated.split(before).join(difference['after'].join('\n'));
  }

  return updated;
}

/**
 * Tests - Lib - Docker Render - Lib Docker Render.
 *
 * @since 0.49.0
 */
describe('LibDockerRender', async () => {
  const sandboxRoot: Tests_Lib_DockerRender_LibDockerRender_SandboxRoot = await mkdtemp(join(tmpdir(), 'nova-docker-render-'));

  afterAll(async () => {
    await rm(sandboxRoot, {
      force: true,
      recursive: true,
    });

    return;
  });

  it('reproduces the outpost files', async () => {
    const rendered: Tests_Lib_DockerRender_LibDockerRender_ReproducesTheOutpostFiles_Rendered = await renderFixture('outpost', sandboxRoot);

    // Remaining difference (comment only): Nova no longer writes placeholder comments for empty build steps.
    strictEqual(rendered[0], applyDifferences(rendered[2] ?? '', [{
      after: [],
      before: ['# This package manager does not need generated build configuration.\n'],
      reason: 'placeholder comment for an empty package-manager config step',
    }]));
    strictEqual(rendered[1], rendered[3]);

    return;
  });

  it('reproduces the pfsense actions files', async () => {
    const rendered: Tests_Lib_DockerRender_LibDockerRender_ReproducesThePfsenseActionsFiles_Rendered = await renderFixture('pfsense-actions', sandboxRoot);

    // Remaining difference (approved): the OCI source label drops the "git+" prefix and ".git" suffix.
    strictEqual(rendered[0], applyDifferences(rendered[2] ?? '', [{
      after: ['  org.opencontainers.image.source="https://github.com/mrjackyliang/pfsense-actions" \\'],
      before: ['  org.opencontainers.image.source="git+https://github.com/mrjackyliang/pfsense-actions.git" \\'],
      reason: 'plain repository URL in the OCI source label',
    }]));
    strictEqual(rendered[1], rendered[3]);

    return;
  });

  it('reproduces the discord stonker bot files', async () => {
    const rendered: Tests_Lib_DockerRender_LibDockerRender_ReproducesTheDiscordStonkerBotFiles_Rendered = await renderFixture('discord-stonker-bot', sandboxRoot);
    const shellVariableMarker: Tests_Lib_DockerRender_LibDockerRender_ReproducesTheDiscordStonkerBotFiles_ShellVariableMarker = '$';
    const aptPackageLines: Tests_Lib_DockerRender_LibDockerRender_ReproducesTheDiscordStonkerBotFiles_AptPackageLines = [
      '    ca-certificates \\',
      '    curl \\',
      '    diffutils \\',
      `    "postgresql-17=${shellVariableMarker}{POSTGRESQL_VERSION}" \\`,
      `    "postgresql-client-17=${shellVariableMarker}{POSTGRESQL_VERSION}" \\`,
      '    tzdata \\',
      '    util-linux \\',
      '  && if [ -d /etc/postgresql/17/main ]; then pg_dropcluster --stop 17 main; fi \\',
      '  && rm -rf /var/lib/apt/lists/*',
    ];

    // Remaining differences, all with the same runtime result:
    // 1. Nova installs apt packages before ENV and WORKDIR; the repository sets ENV and WORKDIR first.
    // 2. Nova spells "apt-get install -y"; the repository spells "--yes".
    // 3. Nova copies packages/docker/project/ right after the rootfs and fixes its scripts in the same RUN.
    // 4. Nova creates the "/tmp/postgresql" writable path at build time in the state-folder RUN.
    strictEqual(rendered[0], applyDifferences(rendered[2] ?? '', [
      {
        after: [
          'RUN apt-get update \\',
          '  && apt-get install -y --no-install-recommends \\',
          ...aptPackageLines,
          '',
          'ENV MIGRATIONS_DIRECTORY=/app/apps/bot/migrations \\',
        ],
        before: ['ENV MIGRATIONS_DIRECTORY=/app/apps/bot/migrations \\'],
        reason: 'apt packages are installed before ENV and WORKDIR',
      },
      {
        after: [
          'WORKDIR /app',
          '',
          'COPY --from=s6-overlay /s6-rootfs/ /',
          'COPY packages/docker/rootfs/ /',
          'COPY packages/docker/project/ /',
          '',
          'RUN find /usr/local/libexec/nova-docker -type f -exec sed -i \'s/\\r$//\' {} \\; \\',
          '  && find /usr/local/libexec/nova-docker -type f -exec chmod 0755 {} \\; \\',
          '  && find /etc/s6-overlay/s6-rc.d -type f \\( -name run -o -name finish \\) -exec sed -i \'s/\\r$//\' {} \\; \\',
          '  && find /etc/s6-overlay/s6-rc.d -type f \\( -name run -o -name finish \\) -exec chmod 0755 {} \\; \\',
          '  && find /usr/local/libexec/discord-stonker-bot -type f -exec sed -i \'s/\\r$//\' {} \\; \\',
          '  && find /usr/local/libexec/discord-stonker-bot -type f -exec chmod 0755 {} \\;',
          '',
          'COPY --from=build /workspace/apps/bot/build ./apps/bot/build',
          'COPY --from=build /workspace/apps/bot/package.json ./apps/bot/package.json',
          'COPY --from=build /workspace/node_modules ./node_modules',
          'COPY apps/bot/examples ./apps/bot/examples',
          'COPY apps/bot/migrations ./apps/bot/migrations',
          '',
          'RUN mkdir -p /config /data /tmp/postgresql',
        ],
        before: [
          'WORKDIR /app',
          '',
          'RUN apt-get update \\',
          '  && apt-get install --yes --no-install-recommends \\',
          ...aptPackageLines,
          '',
          'COPY --from=s6-overlay /s6-rootfs/ /',
          'COPY packages/docker/rootfs/ /',
          'RUN find /usr/local/libexec/nova-docker -type f -exec sed -i \'s/\\r$//\' {} \\; \\',
          '  && find /usr/local/libexec/nova-docker -type f -exec chmod 0755 {} \\; \\',
          '  && find /etc/s6-overlay/s6-rc.d -type f \\( -name run -o -name finish \\) -exec sed -i \'s/\\r$//\' {} \\; \\',
          '  && find /etc/s6-overlay/s6-rc.d -type f \\( -name run -o -name finish \\) -exec chmod 0755 {} \\;',
          'COPY packages/docker/project/ /',
          'COPY --from=build /workspace/apps/bot/build ./apps/bot/build',
          'COPY --from=build /workspace/apps/bot/package.json ./apps/bot/package.json',
          'COPY --from=build /workspace/node_modules ./node_modules',
          'COPY apps/bot/examples ./apps/bot/examples',
          'COPY apps/bot/migrations ./apps/bot/migrations',
          '',
          'RUN find /usr/local/libexec/discord-stonker-bot -type f -exec sed -i \'s/\\r$//\' {} \\; \\',
          '  && find /usr/local/libexec/discord-stonker-bot -type f -exec chmod 0755 {} \\;',
          '',
          'RUN mkdir -p /config /data',
        ],
        reason: 'project overlay placement, merged script fix, apt flag spelling, and the writable path folder',
      },
    ]));
    strictEqual(rendered[1], rendered[3]);

    return;
  });

  it('reproduces the transmission vpn files', async () => {
    const rendered: Tests_Lib_DockerRender_LibDockerRender_ReproducesTheTransmissionVpnFiles_Rendered = await renderFixture('transmission-vpn', sandboxRoot);

    // Remaining differences: three comment-only changes, plus the project overlay COPY that
    // replaces the scripts the repository keeps directly in packages/docker/rootfs today.
    strictEqual(rendered[0], applyDifferences(rendered[2] ?? '', [
      {
        after: [
          '####################################',
          '#### Step 2: Install s6-overlay ####',
          '####################################',
        ],
        before: [
          '############################',
          '#### s6-overlay Rootfs ####',
          '############################',
        ],
        reason: 'Nova stage banner for the s6-overlay stage (comment)',
      },
      {
        after: [
          '###############################',
          '#### Step 9: Runtime Image ####',
          '###############################',
          'FROM debian-base AS runtime',
          '',
          'LABEL',
        ],
        before: [
          '#######################',
          '#### Runtime Image ####',
          '#######################',
          'FROM debian-base AS runtime',
          '',
          '# The publish workflow adds org.opencontainers.image.version from the release tag.',
          'LABEL',
        ],
        reason: 'Nova stage banner and the dropped LABEL comment (comments)',
      },
      {
        after: [
          'COPY packages/docker/rootfs/ /',
          'COPY packages/docker/project/ /',
        ],
        before: ['COPY packages/docker/rootfs/ /'],
        reason: 'project overlay COPY for the scripts that move from rootfs/ to project/',
      },
      {
        after: ['ENTRYPOINT ["/init"]'],
        before: [
          '# s6-overlay must start as root so its oneshots can configure identities and networking.',
          'ENTRYPOINT ["/init"]',
        ],
        reason: 'dropped ENTRYPOINT comment (comment)',
      },
    ]));
    strictEqual(rendered[1], rendered[3]);

    return;
  });

  it('removes test tooling that only optional peers keep after the npm prune', async () => {
    const dockerfile: Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Dockerfile = LibDockerRender.renderDockerfile({
      buildOrder: new Map(),
      manifest: buildManifest({}),
      novaConfig: {},
      rootPackage: {},
      stageFragments: new Map(),
    });
    const heredoc: Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Heredoc = dockerfile.split('\nRUN node <<\'EOF\'\n')[1];

    strictEqual(typeof heredoc, 'string', 'Expected the npm build stage to remove packages that only optional peers keep');

    const script: Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Script = (heredoc ?? '').split('\nEOF\n')[0];

    const projectDirectory: Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_ProjectDirectory = await mkdtemp(join(sandboxRoot, 'optional-peers-'));

    // Mirrors the flags npm writes after "npm prune --omit=dev": the test runner is kept because a production package lists it as an optional peer.
    const lockfilePackages: Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_LockfilePackages = {
      'apps/server': {
        dependencies: { 'prod-tool': '1.0.0' },
        devDependencies: {
          'dom-shim': '1.0.0',
          'test-runner': '1.0.0',
        },
        name: 'fixture-app-server',
      },
      'node_modules/@empty-scope/test-plugin': { devOptional: true },
      'node_modules/@mixed-scope/prod-lib': {},
      'node_modules/@mixed-scope/test-lib': { devOptional: true },
      'node_modules/dom-shim': { devOptional: true },
      'node_modules/peer-required': { peer: true },
      'node_modules/prod-helper': {},
      'node_modules/prod-native': { optional: true },
      'node_modules/prod-tool': {
        dependencies: {
          '@mixed-scope/prod-lib': '1.0.0',
          'nested-helper': '1.0.0',
          'prod-helper': '1.0.0',
        },
        optionalDependencies: { 'prod-native': '1.0.0' },
        peerDependencies: {
          'peer-required': '1.0.0',
          'test-runner': '1.0.0',
        },
        peerDependenciesMeta: { 'test-runner': { optional: true } },
      },
      'node_modules/prod-tool/node_modules/bundled-helper': { inBundle: true },
      'node_modules/prod-tool/node_modules/bundled-helper/node_modules/bundled-nested': { inBundle: true },
      'node_modules/prod-tool/node_modules/nested-helper': {},
      'node_modules/test-runner': {
        dependencies: {
          '@empty-scope/test-plugin': '1.0.0',
          '@mixed-scope/test-lib': '1.0.0',
          'test-runner-helper': '1.0.0',
        },
        devOptional: true,
        optionalDependencies: { 'test-runner-native': '1.0.0' },
        peerDependencies: { 'dom-shim': '1.0.0' },
        peerDependenciesMeta: { 'dom-shim': { optional: true } },
      },
      'node_modules/test-runner-helper': { devOptional: true },
      'node_modules/test-runner-native': { optional: true },
    };

    await Promise.all(Object.keys(lockfilePackages).map(async (packagePath) => {
      await mkdir(join(projectDirectory, packagePath), { recursive: true });

      await writeFile(join(projectDirectory, packagePath, 'index.js'), '');

      return;
    }));

    await Promise.all([
      mkdir(join(projectDirectory, 'node_modules', '.bin'), { recursive: true }),
      mkdir(join(projectDirectory, 'apps', 'server', 'node_modules', '.bin'), { recursive: true }),
    ]);

    await Promise.all([
      writeFile(join(projectDirectory, 'package.json'), JSON.stringify({
        name: 'fixture-root',
        private: true,
        workspaces: ['apps/server'],
      })),
      writeFile(join(projectDirectory, 'node_modules', '.package-lock.json'), JSON.stringify({
        lockfileVersion: 3,
        name: 'fixture-root',
        packages: {
          ...lockfilePackages,
          'node_modules/fixture-app-server': {
            link: true,
            resolved: 'apps/server',
          },
        },
        requires: true,
      })),
      symlink(join('..', 'apps', 'server'), join(projectDirectory, 'node_modules', 'fixture-app-server')),
      symlink(join('..', 'prod-tool', 'index.js'), join(projectDirectory, 'node_modules', '.bin', 'prod-tool')),
      symlink(join('..', 'test-runner', 'index.js'), join(projectDirectory, 'node_modules', '.bin', 'test-runner')),
      symlink(join('..', '..', '..', '..', 'node_modules', 'prod-tool', 'index.js'), join(projectDirectory, 'apps', 'server', 'node_modules', '.bin', 'prod-tool')),
      symlink(join('..', '..', '..', '..', 'node_modules', 'test-runner', 'index.js'), join(projectDirectory, 'apps', 'server', 'node_modules', '.bin', 'test-runner')),
    ]);

    execFileSync(process.execPath, [], {
      cwd: projectDirectory,
      input: script,
    });

    const remaining: Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Remaining = await Promise.all([
      readdir(join(projectDirectory, 'node_modules')),
      readdir(join(projectDirectory, 'node_modules', '.bin')),
      readdir(join(projectDirectory, 'node_modules', '@mixed-scope')),
      readdir(join(projectDirectory, 'node_modules', 'prod-tool', 'node_modules')),
      readdir(join(projectDirectory, 'node_modules', 'prod-tool', 'node_modules', 'bundled-helper', 'node_modules')),
      readdir(join(projectDirectory, 'apps', 'server', 'node_modules', '.bin')),
    ]);
    const lockfile: Tests_Lib_DockerRender_LibDockerRender_RemovesTestToolingThatOnlyOptionalPeersKeepAfterTheNpmPrune_Lockfile = JSON.parse(await readFile(join(projectDirectory, 'node_modules', '.package-lock.json'), 'utf-8'));

    deepStrictEqual([...(remaining[0] ?? [])].sort(), [
      '.bin',
      '.package-lock.json',
      '@mixed-scope',
      'fixture-app-server',
      'peer-required',
      'prod-helper',
      'prod-native',
      'prod-tool',
    ]);
    deepStrictEqual(remaining[1], ['prod-tool']);
    deepStrictEqual(remaining[2], ['prod-lib']);
    deepStrictEqual([...(remaining[3] ?? [])].sort(), [
      'bundled-helper',
      'nested-helper',
    ]);
    deepStrictEqual(remaining[4], ['bundled-nested']);
    deepStrictEqual(remaining[5], ['prod-tool']);
    deepStrictEqual(Object.keys(lockfile['packages']).sort(), [
      'apps/server',
      'node_modules/@mixed-scope/prod-lib',
      'node_modules/fixture-app-server',
      'node_modules/peer-required',
      'node_modules/prod-helper',
      'node_modules/prod-native',
      'node_modules/prod-tool',
      'node_modules/prod-tool/node_modules/bundled-helper',
      'node_modules/prod-tool/node_modules/bundled-helper/node_modules/bundled-nested',
      'node_modules/prod-tool/node_modules/nested-helper',
    ]);

    return;
  });

  it('ignores unsafe lockfile paths outside node_modules', async () => {
    const dockerfile: Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_Dockerfile = LibDockerRender.renderDockerfile({
      buildOrder: new Map(),
      manifest: buildManifest({}),
      novaConfig: {},
      rootPackage: {},
      stageFragments: new Map(),
    });
    const heredoc: Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_Heredoc = dockerfile.split('\nRUN node <<\'EOF\'\n')[1];
    const script: Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_Script = (heredoc ?? '').split('\nEOF\n')[0];

    const testRoot: Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_TestRoot = await mkdtemp(join(sandboxRoot, 'unsafe-paths-'));
    const projectDirectory: Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_ProjectDirectory = join(testRoot, 'project');
    const outsideSecretPath: Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_OutsideSecretPath = join(testRoot, 'outside-secret.txt');
    const outsideAbsolutePath: Tests_Lib_DockerRender_LibDockerRender_IgnoresUnsafeLockfilePathsOutsideNodeModules_OutsideAbsolutePath = join(testRoot, 'outside-absolute.txt');

    await mkdir(join(projectDirectory, 'node_modules'), { recursive: true });

    await Promise.all([
      writeFile(outsideSecretPath, 'secret'),
      writeFile(outsideAbsolutePath, 'absolute'),
      writeFile(join(projectDirectory, 'package.json'), JSON.stringify({
        name: 'fixture-root',
        private: true,
      })),
      writeFile(join(projectDirectory, 'node_modules', '.package-lock.json'), JSON.stringify({
        lockfileVersion: 3,
        name: 'fixture-root',
        packages: {
          'node_modules/..': { devOptional: true },
          'node_modules/../../outside-secret.txt': { devOptional: true },
          [join(testRoot, 'node_modules', '..', 'outside-absolute.txt')]: { devOptional: true },
          [outsideAbsolutePath]: { devOptional: true },
        },
        requires: true,
      })),
    ]);

    execFileSync(process.execPath, [], {
      cwd: projectDirectory,
      input: script,
    });

    strictEqual(await readFile(outsideSecretPath, 'utf-8'), 'secret');
    strictEqual(await readFile(outsideAbsolutePath, 'utf-8'), 'absolute');
    strictEqual(JSON.parse(await readFile(join(projectDirectory, 'package.json'), 'utf-8'))['name'], 'fixture-root');

    return;
  });

  it('renders global and runtime build arguments in their declared format', () => {
    const dockerfile: Tests_Lib_DockerRender_LibDockerRender_RendersGlobalAndRuntimeBuildArgumentsInTheirDeclaredFormat_Dockerfile = LibDockerRender.renderDockerfile({
      buildOrder: new Map(),
      manifest: buildManifest({
        dockerfile: {
          arguments: [
            {
              name: 'BASE_SERIES',
              value: '4.1',
            },
            {
              name: 'PLAIN_SERIES',
              quoted: false,
              value: '17.11-0+deb13u1',
            },
            { name: 'NO_DEFAULT' },
          ],
        },
        runtime: {
          arguments: [{
            name: 'RUNTIME_SERIES',
            value: '2',
          }],
        },
      }),
      novaConfig: {},
      rootPackage: {},
      stageFragments: new Map(),
    });

    strictEqual(dockerfile.startsWith([
      '# syntax=docker/dockerfile:1',
      '',
      ...dockerfileHeader,
      '',
      'ARG BASE_SERIES="4.1"',
      'ARG PLAIN_SERIES=17.11-0+deb13u1',
      'ARG NO_DEFAULT',
      '',
      '##################################',
    ].join('\n')), true);
    strictEqual(dockerfile.includes([
      'ARG DEBIAN_FRONTEND="noninteractive"',
      'ARG RUNTIME_SERIES="2"',
      'LABEL ',
    ].join('\n')), true);

    return;
  });

  it('exposes every service port and maps them in bridge mode', () => {
    const manifestInput: Tests_Lib_DockerRender_LibDockerRender_ExposesEveryServicePortAndMapsThemInBridgeMode_ManifestInput = buildManifest({
      networkMode: 'bridge',
      runtime: { expose: [9091] },
      services: [{
        command: 'node build/index.js',
        critical: false,
        dependencies: [],
        environment: {},
        kind: 'longrun',
        name: 'api',
        port: 3000,
        ports: [
          3000,
          3001,
        ],
        requiredForHealth: true,
        runAsRoot: false,
        workspace: 'apps/api',
        writablePaths: [],
      }],
    });
    const dockerfile: Tests_Lib_DockerRender_LibDockerRender_ExposesEveryServicePortAndMapsThemInBridgeMode_Dockerfile = LibDockerRender.renderDockerfile({
      buildOrder: new Map(),
      manifest: manifestInput,
      novaConfig: {},
      rootPackage: {},
      stageFragments: new Map(),
    });
    const compose: Tests_Lib_DockerRender_LibDockerRender_ExposesEveryServicePortAndMapsThemInBridgeMode_Compose = LibDockerRender.renderCompose(manifestInput);

    strictEqual(dockerfile.includes([
      'EXPOSE 3000',
      'EXPOSE 3001',
      'EXPOSE 9091',
    ].join('\n')), true);
    strictEqual(compose.includes([
      '    network_mode: bridge',
      '    ports:',
      '      - "3000:3000"',
      '      - "3001:3001"',
      '      - "9091:9091"',
    ].join('\n')), true);

    return;
  });

  it('selects the workspace build script and offline build for each package manager', () => {
    const manifest: Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_Manifest = buildManifest({
      workspaces: [{
        buildNetwork: 'none',
        buildScript: 'build:web',
        packageName: 'fixture-app-web',
        path: 'apps/web',
        profile: 'http-service',
        runtimePaths: [],
        sources: [
          'src',
          [
            'index.html',
            'vite.config.mts',
          ],
        ],
      }],
    });
    const buildOrder: Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_BuildOrder = new Map([[
      'fixture-app-web',
      {
        packageJson: {
          name: 'fixture-app-web',
          scripts: {
            'build': 'nova utility run-scripts "build:*"',
            'build:web': 'vite build',
          },
        },
        path: 'apps/web',
      },
    ]]);
    const pnpmDockerfile: Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_PnpmDockerfile = LibDockerRender.renderDockerfile({
      buildOrder,
      manifest,
      novaConfig: {},
      rootPackage: { packageManager: 'pnpm@10.17.1' },
      stageFragments: new Map(),
    });
    const yarnDockerfile: Tests_Lib_DockerRender_LibDockerRender_SelectsTheWorkspaceBuildScriptAndOfflineBuildForEachPackageManager_YarnDockerfile = LibDockerRender.renderDockerfile({
      buildOrder,
      manifest,
      novaConfig: {},
      rootPackage: { packageManager: 'yarn@4.9.2' },
      stageFragments: new Map(),
    });

    strictEqual(pnpmDockerfile.includes('RUN --network=none pnpm --filter \'fixture-app-web\' run build:web'), true);
    strictEqual(pnpmDockerfile.includes('COPY apps/web/src ./apps/web/src'), true);
    strictEqual(pnpmDockerfile.includes('COPY apps/web/index.html apps/web/vite.config.mts ./apps/web/'), true);
    strictEqual(pnpmDockerfile.includes('COPY ["apps/web","apps/web"]'), false);
    strictEqual(pnpmDockerfile.includes('RUN node <<\'EOF\''), false);
    strictEqual(yarnDockerfile.includes('RUN --network=none yarn workspace \'fixture-app-web\' build:web'), true);
    strictEqual(yarnDockerfile.includes('COPY packages/docker/yarnrc.yml ./.yarnrc.yml'), true);
    strictEqual(yarnDockerfile.includes('RUN node <<\'EOF\''), false);

    return;
  });

  it('rejects stage fragments without their own stage and stages used before they exist', (): Tests_Lib_DockerRender_LibDockerRender_RejectsStageFragmentsWithoutTheirOwnStageAndStagesUsedBeforeTheyExist_Returns => {
    throws(() => LibDockerRender.renderDockerfile({
      buildOrder: new Map(),
      manifest: buildManifest({
        dockerfile: {
          stages: [{
            file: 'stages/tools.Dockerfile',
            name: 'tools',
          }],
        },
      }),
      novaConfig: {},
      rootPackage: {},
      stageFragments: new Map([[
        'tools',
        'FROM debian:trixie AS other',
      ]]),
    }), {
      message: 'Docker stage fragment for "tools" must contain exactly one "FROM <base> AS tools" line.',
    });
    throws(() => LibDockerRender.renderDockerfile({
      buildOrder: new Map(),
      manifest: buildManifest({
        dockerfile: {
          stages: [{
            file: 'stages/tools.Dockerfile',
            name: 'tools',
          }],
        },
        s6Overlay: { from: 'tools' },
      }),
      novaConfig: {},
      rootPackage: {},
      stageFragments: new Map([[
        'tools',
        'FROM debian:trixie AS tools',
      ]]),
    }), {
      message: 'Docker manifest field "s6Overlay.from" names stage "tools", which is not defined before it.',
    });

    return;
  });

  it('refuses to replace Nova runtime environment and compose identity keys', (): Tests_Lib_DockerRender_LibDockerRender_RefusesToReplaceNovaRuntimeEnvironmentAndComposeIdentityKeys_Returns => {
    throws(() => LibDockerRender.normalizeSettings({
      runtime: {
        environment: {
          PUID: '0',
        },
      },
    }), {
      message: 'Docker manifest field "runtime.environment.PUID" is set by Nova and cannot be replaced.',
    });
    throws(() => LibDockerRender.normalizeSettings({
      runtime: {
        environment: {
          PATH: '/usr/bin',
        },
      },
    }), {
      message: 'Docker manifest field "runtime.environment.PATH" must keep "/command" so s6-overlay can start.',
    });
    throws(() => LibDockerRender.normalizeSettings({
      compose: {
        environment: {
          TZ: 'UTC',
        },
      },
    }), {
      message: 'Docker manifest field "compose.environment.TZ" is set by Nova and cannot be replaced.',
    });

    return;
  });

  it('appends project labels and copy flags', () => {
    const dockerfile: Tests_Lib_DockerRender_LibDockerRender_AppendsProjectLabelsAndCopyFlags_Dockerfile = LibDockerRender.renderDockerfile({
      buildOrder: new Map(),
      manifest: buildManifest({
        runtime: {
          copies: [{
            chmod: '0755',
            chown: '1000:1000',
            destination: '/usr/local/bin/tool',
            from: 'build',
            source: '/workspace/tool',
          }],
          labels: {
            'com.example.role': 'appliance',
          },
        },
      }),
      novaConfig: {
        urls: {
          repository: 'git+https://github.com/example/appliance.git',
        },
      },
      rootPackage: {},
      stageFragments: new Map(),
    });

    strictEqual(dockerfile.includes('  org.opencontainers.image.source="https://github.com/example/appliance" \\'), true);
    strictEqual(dockerfile.includes([
      '  org.opencontainers.image.vendor="" \\',
      '  com.example.role="appliance"',
    ].join('\n')), true);
    strictEqual(dockerfile.includes('COPY --from=build --chown=1000:1000 --chmod=0755 /workspace/tool /usr/local/bin/tool'), true);

    return;
  });

  return;
});
