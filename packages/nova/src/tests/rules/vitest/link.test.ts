import {
  ok,
  rejects,
  strictEqual,
} from 'node:assert/strict';
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import * as vitest from 'vitest';
import {
  afterAll,
  afterEach,
  describe,
  it,
} from 'vitest';

import { discoverContentFiles } from '../../../lib/file-discovery.js';
import { resetActiveVitest, setActiveVitest } from '../../../rules/vitest/internal/active-vitest.js';
import { registerLinkSuite } from '../../../rules/vitest/link/register.js';
import {
  buildLinkIndex,
  internalDocTargetExists,
  linkContentDirs,
} from '../../../rules/vitest/link/rules.js';

import type {
  Tests_Rules_Vitest_Link_BadFiles,
  Tests_Rules_Vitest_Link_BadIndex,
  Tests_Rules_Vitest_Link_BadIts,
  Tests_Rules_Vitest_Link_BadSentinel,
  Tests_Rules_Vitest_Link_BrokenFactory,
  Tests_Rules_Vitest_Link_DocsDir,
  Tests_Rules_Vitest_Link_FixtureRoot,
  Tests_Rules_Vitest_Link_GoodFiles,
  Tests_Rules_Vitest_Link_GoodIndex,
  Tests_Rules_Vitest_Link_OverviewFactory,
  Tests_Rules_Vitest_Link_OverviewHeadings,
  Tests_Rules_Vitest_Link_ResolvedConfig,
} from '../../../types/tests/rules/vitest/link.test.d.ts';

/**
 * Tests - Rules - Vitest - Link - Fixture Root.
 *
 * Isolated kit test: builds a temp fixture project under a docs dir with one VALID page (its
 * `/docs/...` link resolves and its `#anchor` matches a heading) and one page whose `/docs/...`
 * link points at a missing target. Direct helper assertions prove the index resolves good links
 * and the doc-target rule fails the planted broken target, and a single-key `registerLinkSuite` call proves the
 * enable gating: with only `link-self-anchor-exists` enabled the broken doc target does not run.
 *
 * @since 0.20.0
 */
const fixtureRoot: Tests_Rules_Vitest_Link_FixtureRoot = mkdtempSync(join(tmpdir(), 'nova-link-kit-'));

const docsDir: Tests_Rules_Vitest_Link_DocsDir = join(fixtureRoot, 'docs');

mkdirSync(docsDir, { recursive: true });
mkdirSync(join(fixtureRoot, 'blog'), { recursive: true });

writeFileSync(
  join(docsDir, 'overview.md'),
  [
    '---',
    'id: overview',
    'title: Overview',
    '---',
    '',
    '## Getting Started',
    '',
    'See the [guide](/docs/guide).',
    '',
    'Jump to [getting started](#getting-started).',
    '',
  ].join('\n'),
);

writeFileSync(
  join(docsDir, 'guide.md'),
  [
    '---',
    'id: guide',
    'title: Guide',
    '---',
    '',
    'Back to [overview](/docs/overview).',
    '',
  ].join('\n'),
);

writeFileSync(
  join(docsDir, 'broken.md'),
  [
    '---',
    'id: broken',
    'title: Broken',
    '---',
    '',
    'This points at [nothing](/docs/does-not-exist).',
    '',
  ].join('\n'),
);

writeFileSync(
  join(fixtureRoot, 'blog', '2026-10-12-release-notes.mdx'),
  [
    '---',
    'slug: "release-notes"',
    'title: Release Notes',
    '---',
    '',
    '## Highlights',
    '',
  ].join('\n'),
);

const resolvedConfig: Tests_Rules_Vitest_Link_ResolvedConfig = {
  projectRoot: fixtureRoot,
  contentDirs: {
    docs: 'docs',
    blog: 'blog',
  },
  docsRouteBasePath: 'docs',
  blogRouteBasePath: 'blog',
  categoryRouteSkipPrefix: 'category/',
  fileExtensions: [
    '.md',
    '.mdx',
  ],
};

describe(`link kit helpers${''}`, () => {
  afterEach(() => {
    resetActiveVitest();

    return;
  });

  it(`resolves good doc targets and anchors from the fixture index${''}`, async () => {
    const goodFiles: Tests_Rules_Vitest_Link_GoodFiles = await discoverContentFiles({
      rootDir: resolvedConfig['projectRoot'],
      contentDirs: linkContentDirs(resolvedConfig),
      fileExtensions: resolvedConfig['fileExtensions'],
    });
    const goodIndex: Tests_Rules_Vitest_Link_GoodIndex = await buildLinkIndex(resolvedConfig, goodFiles);

    const overviewHeadings: Tests_Rules_Vitest_Link_OverviewHeadings = goodIndex['fileHeadings'].get('overview');

    strictEqual(goodIndex['existingPaths'].has('guide'), true);
    strictEqual(goodIndex['idPaths'].has('overview'), true);
    strictEqual(goodIndex['blogPaths'].has('release-notes'), true);
    strictEqual(overviewHeadings !== undefined && overviewHeadings.has('getting-started'), true);

    return;
  });

  it(`flags a planted broken doc target as unresolvable${''}`, async () => {
    const badFiles: Tests_Rules_Vitest_Link_BadFiles = await discoverContentFiles({
      rootDir: resolvedConfig['projectRoot'],
      contentDirs: linkContentDirs(resolvedConfig),
      fileExtensions: resolvedConfig['fileExtensions'],
    });
    const badIndex: Tests_Rules_Vitest_Link_BadIndex = await buildLinkIndex(resolvedConfig, badFiles);
    const badIts: Tests_Rules_Vitest_Link_BadIts = new Map();
    const badSentinel: Tests_Rules_Vitest_Link_BadSentinel = {
      describe: () => {
        return;
      },
      it: (name, factory) => {
        badIts.set(name, factory);

        return;
      },
    };

    resetActiveVitest();
    setActiveVitest(badSentinel);

    await internalDocTargetExists(resolvedConfig, badFiles, badIndex, ['link-internal-doc-target-exists']);

    const overviewFactory: Tests_Rules_Vitest_Link_OverviewFactory = badIts.get('internal doc link targets exist in docs/overview.md');
    const brokenFactory: Tests_Rules_Vitest_Link_BrokenFactory = badIts.get('internal doc link targets exist in docs/broken.md');

    ok(overviewFactory !== undefined);
    ok(brokenFactory !== undefined);

    await overviewFactory();

    await rejects(async () => {
      await brokenFactory();

      return;
    }, (error) => error instanceof Error && error.message.includes('docs/broken.md: link target "/docs/does-not-exist" does not exist'));

    return;
  });

  return;
});

// Enable gating: only the self-anchor check runs, so the broken /docs/ target in broken.md is
// never validated and the registered suite stays green.
registerLinkSuite({
  vitest,
  projectRoot: fixtureRoot,
  contentDirs: { docs: 'docs' },
  enable: ['link-self-anchor-exists'],
});

afterAll(() => {
  rmSync(fixtureRoot, {
    recursive: true,
    force: true,
  });

  return;
});
