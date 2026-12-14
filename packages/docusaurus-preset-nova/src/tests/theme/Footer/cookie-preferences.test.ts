import { strictEqual } from 'node:assert/strict';

import { Window } from 'happy-dom';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, it, vi } from 'vitest';

import CookiePreferences from '../../../theme/Footer/cookie-preferences.js';

import type {
  Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Browser,
  Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Button,
  Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Container,
  Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_OpenPreferences,
  Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Root,
  Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Status,
  Tests_Theme_Footer_CookiePreferences_DocusaurusTranslate_Translate,
  Tests_Theme_Footer_CookiePreferences_DocusaurusUseGlobalData_UsePluginData,
} from '../../../types/tests/theme/Footer/cookie-preferences.test.d.ts';

vi.mock('@docusaurus/useGlobalData', () => ({
  usePluginData: vi.fn<Tests_Theme_Footer_CookiePreferences_DocusaurusUseGlobalData_UsePluginData>(() => ({ cookieGateEnabled: true })),
}));
vi.mock('@docusaurus/Translate', () => ({
  translate: vi.fn<Tests_Theme_Footer_CookiePreferences_DocusaurusTranslate_Translate>((descriptor) => descriptor['message']),
}));

/**
 * Tests - Theme - Footer - Cookie Preferences - Cookie Preferences.
 *
 * @since 0.63.0
 */
describe('CookiePreferences', () => {
  it('retries until ready', async () => {
    const browser: Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Browser = new Window();

    try {
      vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
      vi.stubGlobal('window', browser);
      vi.stubGlobal('document', browser.document);

      const container: Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Container = document.createElement('div');
      const root: Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Root = createRoot(container);

      try {
        const openPreferences: Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_OpenPreferences = vi.fn();
        let status: Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Status = 'pending';

        Object.assign(browser, {
          CookieGate: {
            getState: () => ({ status }),
            openPreferences,
          },
        });

        await act(() => root.render(createElement(CookiePreferences)));

        const button: Tests_Theme_Footer_CookiePreferences_CookiePreferences_RetriesUntilReady_Button = container.querySelector('button');

        if (button === null) {
          throw new Error('Missing cookie preferences button');
        }

        strictEqual(button.textContent, 'Your Privacy Choices');

        for (const unavailable of [
          'pending',
          'error',
        ]) {
          status = unavailable;

          await act(() => button.click());

          strictEqual(container.querySelector('[role="status"]')!.textContent, 'Privacy choices are unavailable. Try again later.');
          strictEqual(openPreferences.mock.calls.length, 0);
        }

        status = 'ready';

        await act(() => button.click());

        strictEqual(openPreferences.mock.calls.length, 1);
        strictEqual(container.textContent, 'Your Privacy Choices');
      } finally {
        await act(() => root.unmount());
      }
    } finally {
      try {
        vi.unstubAllGlobals();
      } finally {
        await browser.happyDOM.close();
      }
    }

    return;
  });

  return;
});
