import {
  deepStrictEqual,
  ok,
  strictEqual,
} from 'node:assert';
import { spawnSync } from 'node:child_process';
import {
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  describe,
  it,
  vi,
} from 'vitest';

import {
  getIgnorePatternKey,
  getSupportedIgnoreFileBundles,
  isSupportedIgnoreFileConfigPath,
  keepIgnorePattern,
  renderIgnoreFile,
} from '../../lib/ignore-files.js';
import { libItemAgentToolPaths } from '../../lib/item.js';
import { buildGeneratedFileHeader } from '../../lib/utility.js';
import { Logger } from '../../toolkit/index.js';

import type {
  Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_AssetsignoreResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_DockerignoreResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_GitignoreResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_AssetsignoreContent,
  Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_DockerignoreContent,
  Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_GitignoreContent,
  Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_ProjectMarkerCount,
  Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_Content,
  Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_Lines,
  Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_MarkerIndex,
  Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnCount,
  Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnMessage,
  Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnSpy,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_CheckResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_Content,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_GitEnvironment,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_InitResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_Lines,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_RepositoryDirectory,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_WarnCount,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_WarnSpy,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_KindCounts,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_LastOppositeCounts,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_Results,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_ExpectedContent,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_RenderedContent,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_StaticContent,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_StaticPath,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_HeaderIndex,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_SectionLines,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_TemplateLines,
  Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_TemplatePath,
  Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsABundleThatDoesNotBelongToTheTargetFile_DidReject,
  Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsABundleThatDoesNotBelongToTheTargetFile_RenderError,
  Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_AbsoluteResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_NestedDockerignoreResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_TraversalResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_UnsupportedResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_WindowsResult,
  Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_AssetsignoreBundles,
  Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_DockerignoreBundles,
  Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_GitignoreBundles,
  Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_Content,
  Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_Lines,
  Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_MarkerIndex,
  Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnCount,
  Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnMessage,
  Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnSpy,
} from '../../types/tests/lib/ignore-files.test.d.ts';

/**
 * Tests - Lib - Ignore Files - Ignore Files.
 *
 * Exercises path validation, bundle discovery, and deterministic rendering for
 * every physical ignore file managed through nova.config.json.
 *
 * @since 0.32.0
 */
describe('ignore files', () => {
  it('returns file-specific bundle names', () => {
    const gitignoreBundles: Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_GitignoreBundles = getSupportedIgnoreFileBundles('./.gitignore');
    const dockerignoreBundles: Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_DockerignoreBundles = getSupportedIgnoreFileBundles('./.dockerignore');
    const assetsignoreBundles: Tests_Lib_IgnoreFiles_IgnoreFiles_ReturnsFileSpecificBundleNames_AssetsignoreBundles = getSupportedIgnoreFileBundles('./apps/site/public/.assetsignore');

    deepStrictEqual(gitignoreBundles, ['nova']);
    deepStrictEqual(dockerignoreBundles, ['nova']);
    deepStrictEqual(assetsignoreBundles, ['cloudflare-astro']);

    return;
  });

  it('accepts safe physical ignore file paths', () => {
    const gitignoreResult: Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_GitignoreResult = isSupportedIgnoreFileConfigPath('./.gitignore');
    const dockerignoreResult: Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_DockerignoreResult = isSupportedIgnoreFileConfigPath('./.dockerignore');
    const assetsignoreResult: Tests_Lib_IgnoreFiles_IgnoreFiles_AcceptsSafePhysicalIgnoreFilePaths_AssetsignoreResult = isSupportedIgnoreFileConfigPath('./apps/site/public/.assetsignore');

    strictEqual(gitignoreResult, true);
    strictEqual(dockerignoreResult, true);
    strictEqual(assetsignoreResult, true);

    return;
  });

  it('rejects unsafe or unsupported paths', () => {
    const absoluteResult: Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_AbsoluteResult = isSupportedIgnoreFileConfigPath('/tmp/.gitignore');
    const nestedDockerignoreResult: Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_NestedDockerignoreResult = isSupportedIgnoreFileConfigPath('./apps/api/.dockerignore');
    const traversalResult: Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_TraversalResult = isSupportedIgnoreFileConfigPath('./apps/../.dockerignore');
    const unsupportedResult: Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_UnsupportedResult = isSupportedIgnoreFileConfigPath('./apps/api/.npmignore');
    const windowsResult: Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsUnsafeOrUnsupportedPaths_WindowsResult = isSupportedIgnoreFileConfigPath('.\\apps\\api\\.dockerignore');

    strictEqual(absoluteResult, false);
    strictEqual(nestedDockerignoreResult, false);
    strictEqual(traversalResult, false);
    strictEqual(unsupportedResult, false);
    strictEqual(windowsResult, false);

    return;
  });

  it('combines bundles with project patterns', async () => {
    const gitignoreContent: Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_GitignoreContent = await renderIgnoreFile('./.gitignore', {
      bundles: ['nova'],
      patterns: ['project-output/'],
    });
    const dockerignoreContent: Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_DockerignoreContent = await renderIgnoreFile('./.dockerignore', {
      bundles: ['nova'],
      patterns: ['local-output/'],
    });
    const assetsignoreContent: Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_AssetsignoreContent = await renderIgnoreFile('./apps/site/public/.assetsignore', {
      bundles: ['cloudflare-astro'],
      patterns: ['private-assets/'],
    });
    const projectMarkerCount: Tests_Lib_IgnoreFiles_IgnoreFiles_CombinesBundlesWithProjectPatterns_ProjectMarkerCount = gitignoreContent.split('#### Project Excludes ####').length - 1;

    ok(gitignoreContent.includes('node_modules'));
    ok(gitignoreContent.includes('.astro/'));
    ok(gitignoreContent.includes('.cxx/'));
    ok(gitignoreContent.includes('.dev.vars*'));
    ok(gitignoreContent.includes('.externalNativeBuild/'));
    ok(gitignoreContent.includes('.kotlin/'));
    ok(gitignoreContent.includes('.svelte-kit/'));
    ok(gitignoreContent.includes('.vercel/'));
    ok(gitignoreContent.includes('.vite/'));
    ok(gitignoreContent.includes('*.jks'));
    ok(gitignoreContent.includes('*.keystore'));
    ok(gitignoreContent.includes('captures/'));
    ok(gitignoreContent.includes('keystore.properties'));
    ok(gitignoreContent.includes('next-env.d.ts'));
    ok(gitignoreContent.includes([
      'Cargo.lock',
      'target/',
    ].join('\n')));
    ok(gitignoreContent.includes('graphify-out/'));
    ok(gitignoreContent.includes([
      '##########################',
      '#### Project Excludes ####',
      '##########################',
      'project-output/',
      '',
    ].join('\n')));
    strictEqual(projectMarkerCount, 1);
    ok(dockerignoreContent.includes('.env'));
    ok(dockerignoreContent.includes([
      '################',
      '#### Shared ####',
      '################',
    ].join('\n')));
    ok(dockerignoreContent.includes([
      '########################################',
      '#### Version Control - Git / GitHub ####',
      '########################################',
    ].join('\n')));
    ok(dockerignoreContent.includes([
      '############################',
      '#### Language - Node.js ####',
      '############################',
    ].join('\n')));
    ok(dockerignoreContent.includes([
      '########################',
      '#### Tooling - Nova ####',
      '########################',
    ].join('\n')));
    ok(dockerignoreContent.includes('local-output/'));
    ok(dockerignoreContent.includes('**/.astro'));
    ok(dockerignoreContent.includes('**/.cxx'));
    ok(dockerignoreContent.includes('**/.docusaurus'));
    ok(dockerignoreContent.includes('**/.externalNativeBuild'));
    ok(dockerignoreContent.includes('**/.kotlin'));
    ok(dockerignoreContent.includes('**/.svelte-kit'));
    ok(dockerignoreContent.includes('**/.vercel'));
    ok(dockerignoreContent.includes('**/.vite'));
    ok(dockerignoreContent.includes('**/.wrangler'));
    ok(dockerignoreContent.includes('**/*.jks'));
    ok(dockerignoreContent.includes('**/*.keystore'));
    ok(dockerignoreContent.includes('**/coverage'));
    ok(dockerignoreContent.includes('**/keystore.properties'));
    ok(dockerignoreContent.includes([
      '#############################',
      '#### Tooling - AI Agents ####',
      '#############################',
    ].join('\n')));
    ok(dockerignoreContent.includes('**/.antigravity'));
    ok(dockerignoreContent.includes('**/.claude'));
    ok(dockerignoreContent.includes('**/.graphifyignore'));
    ok(dockerignoreContent.includes('**/graphify-out'));
    ok(dockerignoreContent.includes('**/.worktrees'));
    ok(dockerignoreContent.includes('**/target'));
    ok(assetsignoreContent.includes([
      '########################################',
      '#### Web Hosting - Cloudflare Astro ####',
      '########################################',
      '_worker.js',
      '_routes.json',
    ].join('\n')));
    ok(assetsignoreContent.includes('private-assets/'));

    return;
  });

  it('drops duplicate project patterns and warns about them', async () => {
    const warnSpy: Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);
    const content: Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_Content = await renderIgnoreFile('./.gitignore', {
      bundles: ['nova'],
      patterns: [
        'generated-cache/',
        '*.class',
        'generated-cache/   ',
        'graphify-out/',
        'local-output/',
        'local-output/',
      ],
    });
    const lines: Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_Lines = content.split('\n');
    const markerIndex: Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_MarkerIndex = lines.lastIndexOf('#### Project Excludes ####');
    const warnCount: Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnCount = warnSpy.mock.calls.length;
    const warnMessage: Tests_Lib_IgnoreFiles_IgnoreFiles_DropsDuplicateProjectPatternsAndWarnsAboutThem_WarnMessage = String(warnSpy.mock.calls[0]);

    warnSpy.mockRestore();

    strictEqual(lines.filter((line) => line === '*.class').length, 1);
    deepStrictEqual(lines.slice(markerIndex + 2), [
      'generated-cache/',
      'local-output/',
      '',
    ]);
    strictEqual(warnCount, 1);
    ok(warnMessage.includes('"./.gitignore": "*.class", "generated-cache/   ", "graphify-out/", "local-output/".'));

    return;
  });

  it('keeps a repeat only when an opposite line sits between', () => {
    const lastOppositeCounts: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_LastOppositeCounts = new Map();
    const kindCounts: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_KindCounts = [
      0,
      0,
    ];
    const results: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatOnlyWhenAnOppositeLineSitsBetween_Results = [
      'build/',
      'build/',
      '!build/keep',
      'build/',
      '!build/keep',
      'build/',
      '!build/keep',
    ].map((key) => keepIgnorePattern(key, lastOppositeCounts, kindCounts));

    deepStrictEqual(results, [
      true,
      false,
      true,
      true,
      true,
      true,
      true,
    ]);
    strictEqual(getIgnorePatternKey('# comment'), undefined);
    strictEqual(getIgnorePatternKey('   '), undefined);
    strictEqual(getIgnorePatternKey('foo   '), 'foo');
    strictEqual(getIgnorePatternKey('trail\\ '), 'trail\\ ');
    strictEqual(getIgnorePatternKey(' lead'), ' lead');

    return;
  });

  it('keeps a repeated pattern that follows a negation', async () => {
    const warnSpy: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);
    const content: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_Content = await renderIgnoreFile('./.gitignore', {
      bundles: ['nova'],
      patterns: [
        '*.pbxuser',
        '*.tmp',
        '!keep.tmp',
        '*.tmp',
      ],
    });
    const warnCount: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_WarnCount = warnSpy.mock.calls.length;
    const lines: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_Lines = content.split('\n');
    const repositoryDirectory: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_RepositoryDirectory = mkdtempSync(join(tmpdir(), 'nova-ignore-files-test-'));
    const gitEnvironment: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_GitEnvironment = {
      ...process.env,
      GIT_CONFIG_GLOBAL: '/dev/null',
      GIT_CONFIG_NOSYSTEM: '1',
    };

    warnSpy.mockRestore();

    try {
      writeFileSync(join(repositoryDirectory, '.gitignore'), content);

      const initResult: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_InitResult = spawnSync('git', [
        'init',
        '--quiet',
      ], {
        cwd: repositoryDirectory,
        encoding: 'utf-8',
        env: gitEnvironment,
      });
      const checkResult: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsARepeatedPatternThatFollowsANegation_CheckResult = spawnSync('git', [
        'check-ignore',
        '--',
        'default.pbxuser',
        'keep.tmp',
        'other.tmp',
      ], {
        cwd: repositoryDirectory,
        encoding: 'utf-8',
        env: gitEnvironment,
      });

      strictEqual(initResult.status, 0, initResult.stderr);
      strictEqual(checkResult.status, 0, checkResult.stderr);
      deepStrictEqual(checkResult.stdout.trim().split('\n'), [
        'default.pbxuser',
        'keep.tmp',
        'other.tmp',
      ]);
    } finally {
      rmSync(repositoryDirectory, {
        force: true,
        recursive: true,
      });
    }

    strictEqual(lines.filter((line) => line === '*.pbxuser').length, 2);
    strictEqual(lines.filter((line) => line === '*.tmp').length, 2);
    strictEqual(warnCount, 0);

    return;
  });

  it('keeps scaffold assetsignore aligned with renderer', async () => {
    const staticPath: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_StaticPath = join(fileURLToPath(import.meta.url), '..', '..', '..', '..', 'templates', 'scaffold-options', 'app', 'astro', 'cloudflare', 'public', '.assetsignore');
    const staticContent: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_StaticContent = await readFile(staticPath, 'utf-8');
    const renderedContent: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_RenderedContent = await renderIgnoreFile('./apps/site/public/.assetsignore', {
      bundles: ['cloudflare-astro'],
      patterns: [],
    });
    const expectedContent: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsScaffoldAssetsignoreAlignedWithRenderer_ExpectedContent = `${buildGeneratedFileHeader({
      command: 'nova generate must-haves ignore-files',
      docsSlug: 'cli/generators/must-haves/ignore-files',
      mode: 'strict',
      targetPath: staticPath,
    })}${renderedContent}`;

    strictEqual(staticContent, expectedContent);

    return;
  });

  it('keeps the gitignore AI agent section aligned with the shared agent list', async () => {
    const templatePath: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_TemplatePath = join(fileURLToPath(import.meta.url), '..', '..', '..', '..', 'templates', 'generators', 'must-haves', 'ignore-files', 'gitignore');
    const templateLines: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_TemplateLines = (await readFile(templatePath, 'utf-8')).split('\n');
    const headerIndex: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_HeaderIndex = templateLines.indexOf('#### Tooling - AI Agents ####');
    const sectionLines: Tests_Lib_IgnoreFiles_IgnoreFiles_KeepsTheGitignoreAIAgentSectionAlignedWithTheSharedAgentList_SectionLines = [];

    ok(headerIndex !== -1);

    // The section starts after the closing "#" rule and ends at the next blank line.
    for (const templateLine of templateLines.slice(headerIndex + 2)) {
      if (templateLine === '') {
        break;
      }

      sectionLines.push(templateLine);
    }

    deepStrictEqual(sectionLines, [...libItemAgentToolPaths]);

    return;
  });

  it('writes patterns verbatim and drops trailing-space repeats', async () => {
    const warnSpy: Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);
    const content: Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_Content = await renderIgnoreFile('./.gitignore', {
      bundles: ['nova'],
      patterns: [
        'trail\\ ',
        ' lead',
        'foo',
        'foo   ',
      ],
    });
    const lines: Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_Lines = content.split('\n');
    const markerIndex: Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_MarkerIndex = lines.lastIndexOf('#### Project Excludes ####');
    const warnCount: Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnCount = warnSpy.mock.calls.length;
    const warnMessage: Tests_Lib_IgnoreFiles_IgnoreFiles_WritesPatternsVerbatimAndDropsTrailingSpaceRepeats_WarnMessage = String(warnSpy.mock.calls[0]);

    warnSpy.mockRestore();

    deepStrictEqual(lines.slice(markerIndex + 2), [
      'trail\\ ',
      ' lead',
      'foo',
      '',
    ]);
    strictEqual(warnCount, 1);
    ok(warnMessage.includes('"foo   "'));

    return;
  });

  it('rejects a bundle that does not belong to the target file', async () => {
    let didReject: Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsABundleThatDoesNotBelongToTheTargetFile_DidReject = false;

    try {
      await renderIgnoreFile('./.gitignore', {
        bundles: ['cloudflare-astro'],
        patterns: [],
      });
    } catch (error) {
      const renderError: Tests_Lib_IgnoreFiles_IgnoreFiles_RejectsABundleThatDoesNotBelongToTheTargetFile_RenderError = error;

      didReject = renderError instanceof Error && renderError.message.includes('not supported');
    }

    strictEqual(didReject, true);

    return;
  });

  return;
});
