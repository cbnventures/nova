import { strictEqual } from 'node:assert/strict';

import { load } from 'cheerio';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, vi } from 'vitest';

import BlocksTerminalFrame from '../../../blocks/terminal-frame/index.js';

import type {
  Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsPlainTextChildrenInTheContentWrapperInsideThePreBody_Document,
  Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsPlainTextChildrenInTheContentWrapperInsideThePreBody_Markup,
  Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsSpanChildrenInTheContentWrapperInsideThePreBody_Document,
  Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsSpanChildrenInTheContentWrapperInsideThePreBody_Markup,
  Tests_Blocks_TerminalFrame_Index_IconifyReactOffline_Icon,
} from '../../../types/tests/blocks/terminal-frame/index.test.d.ts';

vi.mock('@iconify/react/offline', () => ({ Icon: 'span' satisfies Tests_Blocks_TerminalFrame_Index_IconifyReactOffline_Icon }));

/**
 * Tests - Blocks - Terminal Frame - Blocks Terminal Frame.
 *
 * @since 0.68.0
 */
describe('BlocksTerminalFrame', () => {
  it('wraps span children in the content wrapper inside the pre body', () => {
    const markup: Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsSpanChildrenInTheContentWrapperInsideThePreBody_Markup = renderToStaticMarkup(
      createElement(
        BlocksTerminalFrame,
        {
          title: 'project — nova — 80×24',
          label: 'nova output',
          children: [
            createElement('span', {
              key: 'line-1',
              className: 'nova-terminal-frame-line-prompt',
            }, '$ nova'),
            createElement('span', {
              key: 'line-2',
              className: 'nova-terminal-frame-line-body',
            }, 'Ready'),
          ],
        },
      ),
    );
    const document: Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsSpanChildrenInTheContentWrapperInsideThePreBody_Document = load(markup);

    strictEqual(document('pre.nova-terminal-frame-body > span.nova-terminal-frame-content').length, 1);
    strictEqual(document('pre.nova-terminal-frame-body > span.nova-terminal-frame-content > span').length, 2);

    return;
  });

  it('wraps plain text children in the content wrapper inside the pre body', () => {
    const markup: Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsPlainTextChildrenInTheContentWrapperInsideThePreBody_Markup = renderToStaticMarkup(
      createElement(
        BlocksTerminalFrame,
        {
          title: 'project — nova — 80×24',
          label: 'nova output',
          children: [
            'line 1',
            'line 2',
          ].join('\n'),
        },
      ),
    );
    const document: Tests_Blocks_TerminalFrame_Index_BlocksTerminalFrame_WrapsPlainTextChildrenInTheContentWrapperInsideThePreBody_Document = load(markup);

    strictEqual(document('pre.nova-terminal-frame-body > span.nova-terminal-frame-content').length, 1);
    strictEqual(document('pre.nova-terminal-frame-body > span.nova-terminal-frame-content').text(), [
      'line 1',
      'line 2',
    ].join('\n'));

    return;
  });

  return;
});
