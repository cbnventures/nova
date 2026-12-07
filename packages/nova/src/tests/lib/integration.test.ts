import {
  deepStrictEqual,
  rejects,
  strictEqual,
} from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  realpath,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import prompts from 'prompts';
import {
  afterAll,
  describe,
  it,
  vi,
} from 'vitest';

import {
  collectAssetTargets,
  collectMetadataTargets,
  confirmPlan,
  confirmPrompt,
  containWorkspace,
  parseCommaSeparated,
  promptSecret,
  readDotenvValue,
} from '../../lib/integration.js';

import type {
  Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_MetadataDirectory,
  Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_MetadataFile,
  Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_Targets,
  Tests_Lib_Integration_Integration_ConfirmPromptCountsOnlyAnExplicitYes_Prompt,
  Tests_Lib_Integration_Integration_ConfirmPromptCountsOnlyAnExplicitYes_Results,
  Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_InsideWorkspace,
  Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_RealWorkspace,
  Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_RepositoryRoot,
  Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_AssetDirectory,
  Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_TargetDirectory,
  Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_Targets,
  Tests_Lib_Integration_Integration_PromptSecretReturnsUndefinedWhenEmptyOrCancelled_Prompt,
  Tests_Lib_Integration_Integration_PromptSecretReturnsUndefinedWhenEmptyOrCancelled_Results,
  Tests_Lib_Integration_Integration_ReadsOneExactDotenvValue_DotenvFile,
  Tests_Lib_Integration_Integration_ReadsOneExactDotenvValue_Token,
  Tests_Lib_Integration_Integration_RefusesAWorkspaceThatIsTheRepositoryRoot_RepositoryRoot,
  Tests_Lib_Integration_Integration_RejectsNonInteractiveMutationWithoutConfirmation_Confirmation,
  Tests_Lib_Integration_Integration_SandboxRoot,
  Tests_Lib_Integration_Integration_TemporaryBase,
  Tests_Lib_Integration_Integration_TemporaryDirectory,
  Tests_Lib_Integration_Integration_TrimsAndDeduplicatesCommaSeparatedValues_Result,
} from '../../types/tests/lib/integration.test.d.ts';

vi.mock('prompts', () => {
  return {
    default: vi.fn(),
  };
});

/**
 * Tests - Lib - Integration - Integration.
 *
 * Protects the shared local-file contract used by every vendor integration:
 * explicit metadata patches, deterministic asset order, and secret-safe dotenv
 * lookup without depending on live vendor services.
 *
 * @since 0.34.0
 */
describe.sequential('integration', async () => {
  const temporaryDirectory: Tests_Lib_Integration_Integration_TemporaryDirectory = tmpdir();
  const temporaryBase: Tests_Lib_Integration_Integration_TemporaryBase = join(temporaryDirectory, `nova-integration-${'test'}-`);
  const sandboxRoot: Tests_Lib_Integration_Integration_SandboxRoot = await mkdtemp(temporaryBase);

  afterAll(async () => {
    await rm(sandboxRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('trims and deduplicates comma-separated values', () => {
    const result: Tests_Lib_Integration_Integration_TrimsAndDeduplicatesCommaSeparatedValues_Result = parseCommaSeparated('ios, macos,ios,, visionos ');

    deepStrictEqual(result, [
      'ios',
      'macos',
      'visionos',
    ]);

    return;
  });

  it('collects only explicit metadata fields', async () => {
    const metadataDirectory: Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_MetadataDirectory = join(sandboxRoot, 'metadata');
    const metadataFile: Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_MetadataFile = join(metadataDirectory, 'ios', 'en-US.json');

    await mkdir(join(metadataDirectory, 'ios'), { recursive: true });
    await writeFile(metadataFile, `${JSON.stringify({
      description: 'A deliberate description.',
      ignoredField: 'not forwarded',
      keywords: null,
    }, null, 2)}\n`, 'utf-8');

    const targets: Tests_Lib_Integration_Integration_CollectsOnlyExplicitMetadataFields_Targets = await collectMetadataTargets(metadataDirectory, [
      'description',
      'keywords',
    ]);

    deepStrictEqual(targets, [{
      attributes: {
        description: 'A deliberate description.',
      },
      filePath: metadataFile,
      locale: 'en-US',
      platform: 'ios',
    }]);

    return;
  });

  it('orders positioned assets by filename prefix', async () => {
    const assetDirectory: Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_AssetDirectory = join(sandboxRoot, 'screenshots');
    const targetDirectory: Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_TargetDirectory = join(assetDirectory, 'ios', 'en-US', 'iphone');

    await mkdir(targetDirectory, { recursive: true });

    await Promise.all([
      writeFile(join(targetDirectory, '02-second.png'), 'second', 'utf-8'),
      writeFile(join(targetDirectory, '01-first.jpg'), 'first', 'utf-8'),
    ]);

    const targets: Tests_Lib_Integration_Integration_OrdersPositionedAssetsByFilenamePrefix_Targets = await collectAssetTargets(assetDirectory, {
      extensions: [
        '.jpg',
        '.png',
      ],
      positioned: true,
    });

    deepStrictEqual(targets.map((target) => target['files'].map((file) => file['fileName'])), [[
      '01-first.jpg',
      '02-second.png',
    ]]);

    return;
  });

  it('rejects non-interactive mutation without confirmation', async () => {
    const confirmation: Tests_Lib_Integration_Integration_RejectsNonInteractiveMutationWithoutConfirmation_Confirmation = confirmPlan(false, true, false);

    await rejects(confirmation, {
      message: 'Non-interactive mutations require -y or --yes.',
    });

    return;
  });

  it('confirm prompt counts only an explicit yes', async () => {
    vi.mocked(prompts).mockReset();

    vi.mocked(prompts)
      .mockResolvedValueOnce({ confirmed: true })
      .mockResolvedValueOnce({ confirmed: false })
      .mockResolvedValueOnce({});

    const results: Tests_Lib_Integration_Integration_ConfirmPromptCountsOnlyAnExplicitYes_Results = [
      await confirmPrompt('Continue?'),
      await confirmPrompt('Continue?'),
      await confirmPrompt('Continue?'),
    ];
    const prompt: Tests_Lib_Integration_Integration_ConfirmPromptCountsOnlyAnExplicitYes_Prompt = JSON.stringify(vi.mocked(prompts).mock.calls[0]);

    deepStrictEqual(results, [
      true,
      false,
      false,
    ]);
    strictEqual(prompt.includes('"type":"confirm"'), true);
    strictEqual(prompt.includes('"message":"Continue?"'), true);
    strictEqual(prompt.includes('"initial":false'), true);

    return;
  });

  it('contains workspaces inside the real repository root', async () => {
    const repositoryRoot: Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_RepositoryRoot = join(sandboxRoot, 'repository');

    await Promise.all([
      mkdir(join(repositoryRoot, 'apps', 'real'), { recursive: true }),
      mkdir(join(sandboxRoot, 'other'), { recursive: true }),
      mkdir(join(sandboxRoot, 'outside'), { recursive: true }),
    ]);

    await symlink(join(sandboxRoot, 'outside'), join(repositoryRoot, 'apps', 'linked'));
    await symlink(join(repositoryRoot, 'apps', 'real'), join(repositoryRoot, 'apps', 'inside-link'));

    await rejects(containWorkspace({
      absolutePath: join(repositoryRoot, '..', 'other'),
      configuredName: 'sibling',
      name: 'other',
      path: '../other',
      relativePath: '../other',
    }, repositoryRoot), (error) => (
      error instanceof Error
      && error.message.startsWith('Workspace "../other" resolves to ') === true
      && error.message.includes('which is outside the repository') === true
    ));

    await rejects(containWorkspace({
      absolutePath: join(repositoryRoot, 'apps', 'linked'),
      configuredName: 'linked',
      name: 'linked',
      path: './apps/linked',
      relativePath: 'apps/linked',
    }, repositoryRoot), (error) => (
      error instanceof Error
      && error.message.startsWith('Workspace "./apps/linked" resolves to ') === true
      && error.message.includes('which is outside the repository') === true
    ));

    const insideWorkspace: Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_InsideWorkspace = await containWorkspace({
      absolutePath: join(repositoryRoot, 'apps', 'inside-link'),
      configuredName: 'inside',
      name: 'inside-link',
      path: './apps/inside-link',
      relativePath: 'apps/inside-link',
    }, repositoryRoot);
    const realWorkspace: Tests_Lib_Integration_Integration_ContainsWorkspacesInsideTheRealRepositoryRoot_RealWorkspace = await realpath(join(repositoryRoot, 'apps', 'real'));

    strictEqual(insideWorkspace['absolutePath'], realWorkspace);
    strictEqual(insideWorkspace['path'], './apps/inside-link');

    return;
  });

  it('refuses a workspace that is the repository root', async () => {
    const repositoryRoot: Tests_Lib_Integration_Integration_RefusesAWorkspaceThatIsTheRepositoryRoot_RepositoryRoot = join(sandboxRoot, 'root-repository');

    await mkdir(repositoryRoot, { recursive: true });
    await symlink(repositoryRoot, join(sandboxRoot, 'root-link'));

    await rejects(containWorkspace({
      absolutePath: join(sandboxRoot, 'root-link'),
      configuredName: 'root',
      name: 'root-link',
      path: './root-link',
      relativePath: 'root-link',
    }, repositoryRoot), {
      message: 'Workspace "./root-link" is the repository root; point it at a workspace folder inside the repository.',
    });

    return;
  });

  it('prompt secret returns undefined when empty or cancelled', async () => {
    vi.mocked(prompts).mockReset();

    vi.mocked(prompts)
      .mockResolvedValueOnce({ value: 'fake-secret' })
      .mockResolvedValueOnce({ value: '' })
      .mockResolvedValueOnce({});

    const results: Tests_Lib_Integration_Integration_PromptSecretReturnsUndefinedWhenEmptyOrCancelled_Results = [
      await promptSecret('Secret:'),
      await promptSecret('Secret:'),
      await promptSecret('Secret:'),
    ];
    const prompt: Tests_Lib_Integration_Integration_PromptSecretReturnsUndefinedWhenEmptyOrCancelled_Prompt = JSON.stringify(vi.mocked(prompts).mock.calls[0]);

    deepStrictEqual(results, [
      'fake-secret',
      undefined,
      undefined,
    ]);
    strictEqual(prompt.includes('"type":"password"'), true);
    strictEqual(prompt.includes('"message":"Secret:"'), true);

    return;
  });

  it('reads one exact dotenv value', async () => {
    const dotenvFile: Tests_Lib_Integration_Integration_ReadsOneExactDotenvValue_DotenvFile = join(sandboxRoot, '.env');

    await writeFile(dotenvFile, [
      'OTHER_TOKEN=do-not-read',
      'export DISCORD_TOKEN="discord-secret"',
      '',
    ].join('\n'), 'utf-8');

    const token: Tests_Lib_Integration_Integration_ReadsOneExactDotenvValue_Token = await readDotenvValue(dotenvFile, 'DISCORD_TOKEN');

    strictEqual(token, 'discord-secret');

    return;
  });

  return;
});
