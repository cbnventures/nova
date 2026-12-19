import { strictEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import postcss from 'postcss';
import { describe, it } from 'vitest';

import type {
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_CurrentDirectory,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_CurrentFilePath,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PadsAndSizesTheInnerContentWrapperForHorizontalScrollPadding_ChildDeclarations,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PadsAndSizesTheInnerContentWrapperForHorizontalScrollPadding_ContentDeclarations,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PreservesUnwrappedLinesAndDarkScrollbarStylingOnTheBody_BodyDeclarations,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PreservesUnwrappedLinesAndDarkScrollbarStylingOnTheBody_ContainerRules,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_Root,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_StylePath,
  Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_StyleSource,
} from '../../../types/tests/blocks/terminal-frame/style.test.d.ts';

/**
 * Tests - Blocks - Terminal Frame - Style - TerminalFrame Styles.
 *
 * Guards TerminalFrame body wrapping, dark scrollbar styling, and inner
 * content wrapper padding so Unicode box borders and CLI columns stay intact
 * with preserved right-side scroll padding on narrow viewports.
 *
 * @since 0.68.0
 */
describe('TerminalFrame styles', () => {
  const currentFilePath: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_CurrentFilePath = fileURLToPath(import.meta.url);
  const currentDirectory: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_CurrentDirectory = dirname(currentFilePath);
  const stylePath: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_StylePath = resolve(currentDirectory, '../../../styles/blocks/terminal-frame/style.css');
  const styleSource: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_StyleSource = readFileSync(stylePath, 'utf-8');
  const root: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_Root = postcss.parse(styleSource);

  it('preserves unwrapped lines and dark scrollbar styling on the body', () => {
    const bodyDeclarations: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PreservesUnwrappedLinesAndDarkScrollbarStylingOnTheBody_BodyDeclarations = new Map();
    const containerRules: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PreservesUnwrappedLinesAndDarkScrollbarStylingOnTheBody_ContainerRules = [];

    root.walkRules((rule) => {
      if (rule.selector !== '.nova-terminal-frame-body') {
        return;
      }

      if (
        (rule.parent !== undefined)
        && (rule.parent.type === 'atrule')
        && (rule.parent.name === 'container')
      ) {
        containerRules.push(rule.parent.params);

        return;
      }

      rule.walkDecls((decl) => {
        bodyDeclarations.set(decl.prop, decl.value);

        return;
      });

      return;
    });

    strictEqual(bodyDeclarations.get('display'), 'block');
    strictEqual(bodyDeclarations.get('margin'), '0');
    strictEqual(bodyDeclarations.get('padding'), '0');
    strictEqual(bodyDeclarations.get('white-space'), 'pre');
    strictEqual(bodyDeclarations.get('overflow-wrap'), 'normal');
    strictEqual(bodyDeclarations.get('overflow-x'), 'auto');
    strictEqual(bodyDeclarations.get('color-scheme'), 'dark');
    strictEqual(bodyDeclarations.get('scrollbar-color'), 'rgba(255, 255, 255, 0.35) transparent');
    strictEqual(bodyDeclarations.get('scrollbar-width'), 'thin');
    strictEqual(containerRules.length, 0);

    return;
  });

  it('pads and sizes the inner content wrapper for horizontal scroll padding', () => {
    const contentDeclarations: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PadsAndSizesTheInnerContentWrapperForHorizontalScrollPadding_ContentDeclarations = new Map();
    const childDeclarations: Tests_Blocks_TerminalFrame_Style_TerminalFrameStyles_PadsAndSizesTheInnerContentWrapperForHorizontalScrollPadding_ChildDeclarations = new Map();

    root.walkRules((rule) => {
      if (rule.selector === '.nova-terminal-frame-content') {
        rule.walkDecls((decl) => {
          contentDeclarations.set(decl.prop, decl.value);

          return;
        });

        return;
      }

      if (rule.selector === '.nova-terminal-frame-content > *') {
        rule.walkDecls((decl) => {
          childDeclarations.set(decl.prop, decl.value);

          return;
        });
      }

      return;
    });

    strictEqual(contentDeclarations.get('display'), 'flex');
    strictEqual(contentDeclarations.get('flex-direction'), 'column');
    strictEqual(contentDeclarations.get('width'), 'max-content');
    strictEqual(contentDeclarations.get('min-width'), '100%');
    strictEqual(contentDeclarations.get('padding'), 'calc(6 * var(--nova-terminal-u)) calc(12 * var(--nova-terminal-u)) calc(14 * var(--nova-terminal-u))');
    strictEqual(childDeclarations.get('min-height'), 'calc(23 * var(--nova-terminal-u))');

    return;
  });

  return;
});
