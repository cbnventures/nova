import { strictEqual } from 'node:assert/strict';

import { describe, it } from 'vitest';

import { slugifyHeading, stripCodeFences } from '../../lib/markdown-slug.js';

import type {
  Tests_Lib_MarkdownSlug_SlugifyHeading_KeepsAngleBracketTextInsideAnInlineCodeHeadingLikeDocusaurus_Slug,
  Tests_Lib_MarkdownSlug_SlugifyHeading_KeepsAngleBracketTextInsideInlineCodeFollowedByProse_Slug,
  Tests_Lib_MarkdownSlug_SlugifyHeading_PreservesConsecutiveHyphensFromPunctuationAdjacentToSpaces_Slug,
  Tests_Lib_MarkdownSlug_SlugifyHeading_ProducesADocusaurusStyleSlugFromAHeading_Slug,
  Tests_Lib_MarkdownSlug_SlugifyHeading_StripsHtmlTagsAndPunctuation_Slug,
  Tests_Lib_MarkdownSlug_SlugifyHeading_StripsHtmlTagsOutsideInlineCodeButKeepsAngleBracketTextInsideIt_Slug,
  Tests_Lib_MarkdownSlug_StripCodeFences_RemovesFencedCodeBlocksFromContent_Lines,
  Tests_Lib_MarkdownSlug_StripCodeFences_RemovesFencedCodeBlocksFromContent_Stripped,
} from '../../types/tests/lib/markdown-slug.test.d.ts';

/**
 * Tests - Lib - Markdown Slug - Slugify Heading.
 *
 * @since 0.19.0
 */
describe('slugifyHeading', () => {
  it('produces a Docusaurus-style slug from a heading', () => {
    const slug: Tests_Lib_MarkdownSlug_SlugifyHeading_ProducesADocusaurusStyleSlugFromAHeading_Slug = slugifyHeading('Hello World');

    strictEqual(slug, 'hello-world');

    return;
  });

  it('preserves consecutive hyphens from punctuation adjacent to spaces', () => {
    const slug: Tests_Lib_MarkdownSlug_SlugifyHeading_PreservesConsecutiveHyphensFromPunctuationAdjacentToSpaces_Slug = slugifyHeading('Forge / Ignite');

    strictEqual(slug, 'forge--ignite');

    return;
  });

  it('strips html tags and punctuation', () => {
    const slug: Tests_Lib_MarkdownSlug_SlugifyHeading_StripsHtmlTagsAndPunctuation_Slug = slugifyHeading('Config & <code>Options</code>!');

    strictEqual(slug, 'config--options');

    return;
  });

  it('keeps angle-bracket text inside an inline code heading like Docusaurus', () => {
    const slug: Tests_Lib_MarkdownSlug_SlugifyHeading_KeepsAngleBracketTextInsideAnInlineCodeHeadingLikeDocusaurus_Slug = slugifyHeading('`worker <command>`');

    strictEqual(slug, 'worker-command');

    return;
  });

  it('keeps angle-bracket text inside inline code followed by prose', () => {
    const slug: Tests_Lib_MarkdownSlug_SlugifyHeading_KeepsAngleBracketTextInsideInlineCodeFollowedByProse_Slug = slugifyHeading('`--config <path>` option');

    strictEqual(slug, '--config-path-option');

    return;
  });

  it('strips html tags outside inline code but keeps angle-bracket text inside it', () => {
    const slug: Tests_Lib_MarkdownSlug_SlugifyHeading_StripsHtmlTagsOutsideInlineCodeButKeepsAngleBracketTextInsideIt_Slug = slugifyHeading('<span>Run</span> `deploy <name>`');

    strictEqual(slug, 'run-deploy-name');

    return;
  });

  return;
});

/**
 * Tests - Lib - Markdown Slug - Strip Code Fences.
 *
 * @since 0.19.0
 */
describe('stripCodeFences', () => {
  it('removes fenced code blocks from content', () => {
    const lines: Tests_Lib_MarkdownSlug_StripCodeFences_RemovesFencedCodeBlocksFromContent_Lines = [
      'Before',
      '```ts',
      'const fenced = true;',
      '```',
      'After',
    ];
    const stripped: Tests_Lib_MarkdownSlug_StripCodeFences_RemovesFencedCodeBlocksFromContent_Stripped = stripCodeFences(lines.join('\n'));

    strictEqual(stripped.includes('const fenced'), false);
    strictEqual(stripped.includes('Before'), true);
    strictEqual(stripped.includes('After'), true);

    return;
  });

  return;
});
