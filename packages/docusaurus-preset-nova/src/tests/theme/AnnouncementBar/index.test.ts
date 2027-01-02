import { strictEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createStorageSlot, useThemeConfig } from '@docusaurus/theme-common';
import { Window } from 'happy-dom';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, vi } from 'vitest';

import { announcementBarInit } from '../../../scripts/announcement-bar-init.js';
import AnnouncementBar from '../../../theme/AnnouncementBar/index.js';

import type {
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CssContent,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CssPath,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CurrentDir,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_ScriptOutput,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Browser,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Container,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Root,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_StorageGet,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_RendersConsistentlyOnSsrWithoutReadingStorageDuringInitialRender_Markup,
  Tests_Theme_AnnouncementBar_Index_AnnouncementBar_RendersConsistentlyOnSsrWithoutReadingStorageDuringInitialRender_StorageGet,
  Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot,
  Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_UseThemeConfig,
  Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate,
  Tests_Theme_AnnouncementBar_Index_IconifyReactOffline_Icon,
} from '../../../types/tests/theme/AnnouncementBar/index.test.d.ts';

vi.mock('@iconify/react/offline', () => ({ Icon: 'span' satisfies Tests_Theme_AnnouncementBar_Index_IconifyReactOffline_Icon }));
vi.mock('@docusaurus/Translate', () => ({
  translate: vi.fn<Tests_Theme_AnnouncementBar_Index_DocusaurusTranslate_Translate>((descriptor) => descriptor['id']),
}));
vi.mock('@docusaurus/theme-common', () => {
  return {
    useThemeConfig: vi.fn<Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_UseThemeConfig>().mockReturnValue({}),
    createStorageSlot: vi.fn<Tests_Theme_AnnouncementBar_Index_DocusaurusThemeCommon_CreateStorageSlot>().mockReturnValue({
      get: vi.fn(() => 'true'),
      set: vi.fn(),
      del: vi.fn(),
      listen: vi.fn(() => {
        return () => undefined;
      }),
    }),
  };
});

/**
 * Tests - Theme - Announcement Bar - Announcement Bar.
 *
 * @since 0.71.2
 */
describe('AnnouncementBar', () => {
  it('aligns storage key between pre-paint script and component and hides initially dismissed banner in css', () => {
    const scriptOutput: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_ScriptOutput = announcementBarInit({
      siteStorage: {
        type: 'sessionStorage',
        namespace: '-ns',
      },
      announcementId: 'release-banner',
    });

    strictEqual(scriptOutput.includes('docusaurus.announcement.dismiss.release-banner-ns'), true);
    strictEqual(scriptOutput.includes('sessionStorage'), true);

    const currentDir: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CurrentDir = fileURLToPath(new URL('.', import.meta.url));
    const cssPath: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CssPath = resolve(currentDir, '../../../styles/theme/AnnouncementBar/style.css');
    const cssContent: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_AlignsStorageKeyBetweenPrePaintScriptAndComponentAndHidesInitiallyDismissedBannerInCss_CssContent = readFileSync(cssPath, 'utf-8');

    strictEqual(cssContent.includes('html[data-announcement-bar-initially-dismissed="true"] .nova-announcement-bar'), true);

    return;
  });

  it('renders consistently on ssr without reading storage during initial render', () => {
    const storageGet: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_RendersConsistentlyOnSsrWithoutReadingStorageDuringInitialRender_StorageGet = vi.fn(() => 'true');

    vi.mocked(createStorageSlot).mockReturnValue({
      get: storageGet,
      set: vi.fn(),
      del: vi.fn(),
      listen: vi.fn(() => () => undefined),
    });

    Reflect.set(useThemeConfig(), 'announcementBar', {
      id: 'release-banner',
      content: 'New release available',
      isCloseable: true,
    });

    const markup: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_RendersConsistentlyOnSsrWithoutReadingStorageDuringInitialRender_Markup = renderToStaticMarkup(createElement(AnnouncementBar, {}));

    strictEqual(markup.includes('New release available'), true);
    strictEqual(storageGet.mock.calls.length, 0);

    return;
  });

  it('ignores stored dismissal when isCloseable is false', async () => {
    const browser: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Browser = new Window();

    try {
      vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
      vi.stubGlobal('window', browser);
      vi.stubGlobal('document', browser.document);

      const container: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Container = document.createElement('div');
      const root: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_Root = createRoot(container);

      try {
        const storageGet: Tests_Theme_AnnouncementBar_Index_AnnouncementBar_IgnoresStoredDismissalWhenIsCloseableIsFalse_StorageGet = vi.fn(() => 'true');

        vi.mocked(createStorageSlot).mockReturnValue({
          get: storageGet,
          set: vi.fn(),
          del: vi.fn(),
          listen: vi.fn(() => () => undefined),
        });

        Reflect.set(useThemeConfig(), 'announcementBar', {
          id: 'fixed-notice',
          content: 'Important notice',
          isCloseable: false,
        });

        await act(() => root.render(createElement(AnnouncementBar, {})));

        strictEqual(container.textContent.includes('Important notice'), true);
        strictEqual(storageGet.mock.calls.length, 0);
        strictEqual(document.documentElement.getAttribute('data-announcement-bar-initially-dismissed'), null);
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
