import { deepStrictEqual, strictEqual } from 'node:assert/strict';

import { describe, it, vi } from 'vitest';

import {
  cookieGateDemoContractBanner,
  cookieGateDemoContractClasses,
  cookieGateDemoContractDesigns,
  cookieGateDemoContractHostAttributes,
  cookieGateDemoContractParts,
  cookieGateDemoContractPositions,
  cookieGateDemoContractStyles,
  cookieGateDemoContractTags,
  cookieGateDemoContractUi,
} from '../../lib/cookie-gate-demo-contract.js';
import { cookieGateDemoCopy, Runner as LibCookieGateDemo } from '../../lib/cookie-gate-demo.js';
import { openCookiePreferences } from '../../lib/cookie-gate.js';

import type {
  Tests_Lib_CookieGateDemo_Action_Browser,
  Tests_Lib_CookieGateDemo_Action_Name,
  Tests_Lib_CookieGateDemo_Action_Returns,
  Tests_Lib_CookieGateDemo_Api_Browser,
  Tests_Lib_CookieGateDemo_Api_Returns,
  Tests_Lib_CookieGateDemo_AsWindow_Browser,
  Tests_Lib_CookieGateDemo_AsWindow_Returns,
  Tests_Lib_CookieGateDemo_Collect_Attribute,
  Tests_Lib_CookieGateDemo_Collect_Node,
  Tests_Lib_CookieGateDemo_Collect_Returns,
  Tests_Lib_CookieGateDemo_Collect_Values,
  Tests_Lib_CookieGateDemo_Collect_Visit,
  Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Card,
  Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_KeydownCall,
  Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Prevented,
  Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Root,
  Tests_Lib_CookieGateDemo_CookieGateDemo_FollowsGlobalPrivacyControlLikeADefaultBanner_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_FollowsThePageThemeThenTheSystemColorSchemeAndUpdatesLive_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_FirstToggle,
  Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_Toggles,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_DefaultBrowser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_DefaultHost,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_Host,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Classes,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Parts,
  Tests_Lib_CookieGateDemo_CookieGateDemo_RendersTheDefaultDocsNativeBannerWithTheMirroredContractAndADemoNotice_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_SetsTheDesignAndPositionOnTheHostOnEveryRenderLikeCookieGate_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_SetsTheDesignAndPositionOnTheHostOnEveryRenderLikeCookieGate_Host,
  Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Browser,
  Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Cancel,
  Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_CloseButton,
  Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Modal,
  Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Prevented,
  Tests_Lib_CookieGateDemo_CookieGateDemo_WaitsForTheDocumentBeforeMounting_Browser,
  Tests_Lib_CookieGateDemo_CreateBrowser_Browser,
  Tests_Lib_CookieGateDemo_CreateBrowser_Options,
  Tests_Lib_CookieGateDemo_CreateBrowser_Returns,
  Tests_Lib_CookieGateDemo_CreateBrowser_TextNode,
  Tests_Lib_CookieGateDemo_CreateNode_AttachShadow_ShadowRoot,
  Tests_Lib_CookieGateDemo_CreateNode_Returns,
  Tests_Lib_CookieGateDemo_CreateNode_TagName,
  Tests_Lib_CookieGateDemo_Find_Found,
  Tests_Lib_CookieGateDemo_Find_Node,
  Tests_Lib_CookieGateDemo_Find_Predicate,
  Tests_Lib_CookieGateDemo_Find_Returns,
  Tests_Lib_CookieGateDemo_Part_Browser,
  Tests_Lib_CookieGateDemo_Part_Name,
  Tests_Lib_CookieGateDemo_Part_Returns,
  Tests_Lib_CookieGateDemo_Required_Found,
  Tests_Lib_CookieGateDemo_Required_Label,
  Tests_Lib_CookieGateDemo_Required_Returns,
  Tests_Lib_CookieGateDemo_Shadow_Browser,
  Tests_Lib_CookieGateDemo_Shadow_Host,
  Tests_Lib_CookieGateDemo_Shadow_Returns,
} from '../../types/tests/lib/cookie-gate-demo.test.d.ts';

/**
 * Tests - Lib - Cookie Gate Demo - Create Node.
 *
 * Builds a minimal DOM node that records attributes, children, listeners, and
 * the dialog and focus calls the demo makes, since the repo ships no DOM library.
 *
 * @param {Tests_Lib_CookieGateDemo_CreateNode_TagName} tagName - Tag name.
 *
 * @returns {Tests_Lib_CookieGateDemo_CreateNode_Returns}
 *
 * @since 0.65.0
 */
function createNode(tagName: Tests_Lib_CookieGateDemo_CreateNode_TagName): Tests_Lib_CookieGateDemo_CreateNode_Returns {
  return {
    tagName,
    attributes: {},
    children: [],
    listeners: {},
    text: '',
    checked: false,
    disabled: false,
    open: false,
    focused: false,
    shadow: undefined,
    parentNode: null,
    get firstChild() {
      return this['children'][0] ?? null;
    },
    get textContent() {
      if (this['children'].length === 0) {
        return this['text'];
      }

      return this['children'].map((child) => child['textContent']).join('');
    },
    set textContent(value) {
      Reflect.set(this, 'children', []);

      Reflect.set(this, 'text', value);

      return;
    },
    get name() {
      return this['attributes']['name'] ?? '';
    },
    set name(value) {
      Reflect.set(this['attributes'], 'name', value);

      return;
    },
    setAttribute(key, value) {
      Reflect.set(this['attributes'], key, value);

      return;
    },
    getAttribute(key) {
      return this['attributes'][key] ?? null;
    },
    appendChild(child) {
      Reflect.set(child, 'parentNode', this);

      this['children'].push(child);

      return child;
    },
    removeChild(child) {
      Reflect.set(this, 'children', this['children'].filter((entry) => entry !== child));

      return child;
    },
    addEventListener(type, listener) {
      Reflect.set(this['listeners'], type, [
        ...(this['listeners'][type] ?? []),
        listener,
      ]);

      return;
    },
    dispatch(type, event) {
      for (const listener of this['listeners'][type] ?? []) {
        listener.call(this, event);
      }

      return;
    },
    click() {
      this.dispatch('click', { target: this });

      return;
    },
    focus() {
      Reflect.set(this, 'focused', true);

      return;
    },
    attachShadow() {
      const shadowRoot: Tests_Lib_CookieGateDemo_CreateNode_AttachShadow_ShadowRoot = createNode('#shadow-root');

      Reflect.set(this, 'shadow', shadowRoot);

      return shadowRoot;
    },
    showModal() {
      Reflect.set(this, 'open', true);

      return;
    },
    close() {
      Reflect.set(this, 'open', false);

      return;
    },
  };
}

/**
 * Tests - Lib - Cookie Gate Demo - Create Browser.
 *
 * Builds a fake window with the document, media query, observer, network, and
 * storage hooks the demo could touch, so tests can prove what it never calls.
 *
 * @param {Tests_Lib_CookieGateDemo_CreateBrowser_Options} options - Options.
 *
 * @returns {Tests_Lib_CookieGateDemo_CreateBrowser_Returns}
 *
 * @since 0.65.0
 */
function createBrowser(options: Tests_Lib_CookieGateDemo_CreateBrowser_Options): Tests_Lib_CookieGateDemo_CreateBrowser_Returns {
  const browser: Tests_Lib_CookieGateDemo_CreateBrowser_Browser = {
    observers: [],
    mediaListeners: [],
    darkScheme: options['darkScheme'] ?? false,
    document: {
      readyState: 'complete',
      documentElement: createNode('html'),
      body: createNode('body'),
      createElement: (tagName) => createNode(tagName),
      createTextNode: (text) => {
        const textNode: Tests_Lib_CookieGateDemo_CreateBrowser_TextNode = createNode('#text');

        Reflect.set(textNode, 'text', text);

        return textNode;
      },
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    },
    navigator: { globalPrivacyControl: options['gpc'] ?? false },
    fetch: vi.fn(),
    localStorage: {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    },
    matchMedia: () => ({
      matches: browser['darkScheme'],
      addEventListener: (_type, listener) => {
        browser['mediaListeners'].push(listener);

        return;
      },
    }),
    MutationObserver: vi.fn(function fakeMutationObserver(callback) {
      browser['observers'].push(callback);

      return { observe: vi.fn() };
    }),
    CookieGate: undefined,
  };

  if (options['dataTheme'] !== undefined) {
    browser['document']['documentElement'].setAttribute('data-theme', options['dataTheme']);
  }

  return browser;
}

/**
 * Tests - Lib - Cookie Gate Demo - As Window.
 *
 * Hands the fake window to the demo, which expects a real `Window`, without
 * an inline type assertion.
 *
 * @param {Tests_Lib_CookieGateDemo_AsWindow_Browser} browser - Browser.
 *
 * @returns {Tests_Lib_CookieGateDemo_AsWindow_Returns}
 *
 * @since 0.65.0
 */
function asWindow(browser: Tests_Lib_CookieGateDemo_AsWindow_Browser): Tests_Lib_CookieGateDemo_AsWindow_Returns {
  return Object(browser);
}

/**
 * Tests - Lib - Cookie Gate Demo - Required.
 *
 * Fails with a clear message when an expected node is missing, so tests read
 * values without optional chaining.
 *
 * @param {Tests_Lib_CookieGateDemo_Required_Found} found - Found.
 * @param {Tests_Lib_CookieGateDemo_Required_Label} label - Label.
 *
 * @returns {Tests_Lib_CookieGateDemo_Required_Returns}
 *
 * @since 0.65.0
 */
function required(found: Tests_Lib_CookieGateDemo_Required_Found, label: Tests_Lib_CookieGateDemo_Required_Label): Tests_Lib_CookieGateDemo_Required_Returns {
  if (found === undefined) {
    throw new Error(`Expected ${label}`);
  }

  return found;
}

/**
 * Tests - Lib - Cookie Gate Demo - Shadow.
 *
 * Returns the demo banner's shadow root from the `#cookiegate-root` host the
 * demo appends to the body.
 *
 * @param {Tests_Lib_CookieGateDemo_Shadow_Browser} browser - Browser.
 *
 * @returns {Tests_Lib_CookieGateDemo_Shadow_Returns}
 *
 * @since 0.65.0
 */
function shadow(browser: Tests_Lib_CookieGateDemo_Shadow_Browser): Tests_Lib_CookieGateDemo_Shadow_Returns {
  const host: Tests_Lib_CookieGateDemo_Shadow_Host = browser['document']['body']['children'].find((child) => child.getAttribute('id') === 'cookiegate-root');

  return required(required(host, 'the #cookiegate-root host')['shadow'], 'an open shadow root');
}

/**
 * Tests - Lib - Cookie Gate Demo - API.
 *
 * Returns the `window.CookieGate` surface the demo exposes for the footer
 * "Your Privacy Choices" link.
 *
 * @param {Tests_Lib_CookieGateDemo_Api_Browser} browser - Browser.
 *
 * @returns {Tests_Lib_CookieGateDemo_Api_Returns}
 *
 * @since 0.65.0
 */
function api(browser: Tests_Lib_CookieGateDemo_Api_Browser): Tests_Lib_CookieGateDemo_Api_Returns {
  if (browser['CookieGate'] === undefined) {
    throw new Error('Expected window.CookieGate');
  }

  return browser['CookieGate'];
}

/**
 * Tests - Lib - Cookie Gate Demo - Collect.
 *
 * Collects one attribute's space-separated values from every node in a tree,
 * sorted and without duplicates.
 *
 * @param {Tests_Lib_CookieGateDemo_Collect_Node}      node      - Node.
 * @param {Tests_Lib_CookieGateDemo_Collect_Attribute} attribute - Attribute.
 *
 * @returns {Tests_Lib_CookieGateDemo_Collect_Returns}
 *
 * @since 0.65.0
 */
function collect(node: Tests_Lib_CookieGateDemo_Collect_Node, attribute: Tests_Lib_CookieGateDemo_Collect_Attribute): Tests_Lib_CookieGateDemo_Collect_Returns {
  const values: Tests_Lib_CookieGateDemo_Collect_Values = new Set();
  const visit: Tests_Lib_CookieGateDemo_Collect_Visit = (current) => {
    for (const value of (current.getAttribute(attribute) ?? '').split(' ').filter((entry) => entry !== '')) {
      values.add(value);
    }

    current['children'].forEach(visit);

    return;
  };

  visit(node);

  return [...values].sort();
}

/**
 * Tests - Lib - Cookie Gate Demo - Find.
 *
 * Finds the first node in a tree that matches a predicate, depth first in
 * document order.
 *
 * @param {Tests_Lib_CookieGateDemo_Find_Node}      node      - Node.
 * @param {Tests_Lib_CookieGateDemo_Find_Predicate} predicate - Predicate.
 *
 * @returns {Tests_Lib_CookieGateDemo_Find_Returns}
 *
 * @since 0.65.0
 */
function find(node: Tests_Lib_CookieGateDemo_Find_Node, predicate: Tests_Lib_CookieGateDemo_Find_Predicate): Tests_Lib_CookieGateDemo_Find_Returns {
  if (predicate(node) === true) {
    return node;
  }

  for (const child of node['children']) {
    const found: Tests_Lib_CookieGateDemo_Find_Found = find(child, predicate);

    if (found !== undefined) {
      return found;
    }
  }

  return undefined;
}

/**
 * Tests - Lib - Cookie Gate Demo - Part.
 *
 * Finds the banner node whose `part` attribute equals a value, the hook
 * preset styles use.
 *
 * @param {Tests_Lib_CookieGateDemo_Part_Browser} browser - Browser.
 * @param {Tests_Lib_CookieGateDemo_Part_Name}    name    - Name.
 *
 * @returns {Tests_Lib_CookieGateDemo_Part_Returns}
 *
 * @since 0.65.0
 */
function part(browser: Tests_Lib_CookieGateDemo_Part_Browser, name: Tests_Lib_CookieGateDemo_Part_Name): Tests_Lib_CookieGateDemo_Part_Returns {
  return find(shadow(browser), (node) => node.getAttribute('part') === name);
}

/**
 * Tests - Lib - Cookie Gate Demo - Action.
 *
 * Finds the banner control for one `data-cg-action` value, the hook the real
 * banner also uses.
 *
 * @param {Tests_Lib_CookieGateDemo_Action_Browser} browser - Browser.
 * @param {Tests_Lib_CookieGateDemo_Action_Name}    name    - Name.
 *
 * @returns {Tests_Lib_CookieGateDemo_Action_Returns}
 *
 * @since 0.65.0
 */
function action(browser: Tests_Lib_CookieGateDemo_Action_Browser, name: Tests_Lib_CookieGateDemo_Action_Name): Tests_Lib_CookieGateDemo_Action_Returns {
  return required(find(shadow(browser), (node) => node.getAttribute('data-cg-action') === name), `a "${name}" control`);
}

/**
 * Tests - Lib - Cookie Gate Demo - Cookie Gate Demo.
 *
 * @since 0.65.0
 */
describe('cookie gate demo', () => {
  it('renders the default docs-native banner with the mirrored contract and a demo notice', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersTheDefaultDocsNativeBannerWithTheMirroredContractAndADemoNotice_Browser = createBrowser({});

    new LibCookieGateDemo(asWindow(browser), { entityName: 'Example Docs' }).mount();

    strictEqual(required(shadow(browser)['children'][0], 'a style element')['tagName'], 'style');
    strictEqual(required(shadow(browser)['children'][0], 'a style element')['textContent'], cookieGateDemoContractStyles.join('\n'));

    // The mirrored CookieGate base is the demo's only own CSS: one style element, no inline styles.
    strictEqual(shadow(browser)['children'].filter((child) => child['tagName'] === 'style').length, 1);
    strictEqual(find(shadow(browser), (node) => node['tagName'] === 'style' && node !== shadow(browser)['children'][0]), undefined);
    deepStrictEqual(collect(shadow(browser), 'style'), []);
    strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('class'), 'cg-wrap cg-design-docs-native cg-pos-bottom-right cg-theme-light');
    strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('data-cg-theme'), 'light');
    strictEqual(required(part(browser, 'card'), 'the card part').getAttribute('role'), 'dialog');
    strictEqual(required(part(browser, 'card'), 'the card part').getAttribute('aria-modal'), 'false');
    strictEqual(required(part(browser, 'card'), 'the card part').getAttribute('aria-label'), cookieGateDemoContractBanner['title']);
    strictEqual(required(part(browser, 'title'), 'the title part')['textContent'], cookieGateDemoContractBanner['title']);
    strictEqual(required(part(browser, 'description'), 'the description part')['textContent'], `Example Docs: ${cookieGateDemoContractBanner['description']}`);
    strictEqual(action(browser, 'reject-all')['textContent'], cookieGateDemoContractBanner['reject_all_label']);
    strictEqual(action(browser, 'accept-all')['textContent'], cookieGateDemoContractBanner['accept_all_label']);
    strictEqual(action(browser, 'preferences')['textContent'], cookieGateDemoContractBanner['preferences_label']);
    strictEqual(action(browser, 'dismiss')['textContent'], cookieGateDemoContractUi['dismiss_label']);
    strictEqual(action(browser, 'open-policy')['textContent'], cookieGateDemoCopy['policyTitle']);
    strictEqual(required(find(shadow(browser), (node) => node.getAttribute('data-cg-demo') === 'true'), 'the demo notice')['textContent'], cookieGateDemoCopy['notice']);
    strictEqual(required(find(shadow(browser), (node) => node['tagName'] === 'a'), 'the CookieGate link').getAttribute('href'), cookieGateDemoCopy['docsUrl']);

    return;
  });

  it('renders only mirrored parts and classes, and every part a default banner shows', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Browser = createBrowser({});

    new LibCookieGateDemo(asWindow(browser), {}).mount();

    action(browser, 'preferences').click();

    action(browser, 'open-policy').click();

    const parts: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Parts = collect(shadow(browser), 'part');
    const classes: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersOnlyMirroredPartsAndClassesAndEveryPartADefaultBannerShows_Classes = collect(shadow(browser), 'class');

    // A default banner is dismissible (no mask) and hides the location badge.
    deepStrictEqual(parts, cookieGateDemoContractParts.filter((name) => name !== 'mask' && name !== 'location').sort());
    deepStrictEqual(classes.filter((name) => cookieGateDemoContractClasses.some((contractClass) => (
      name === contractClass
      || (
        contractClass.endsWith('-') === true
        && name.startsWith(contractClass) === true
      )
    )) === false), []);

    return;
  });

  it('renders every CookieGate design and position on the banner root', () => {
    for (const design of cookieGateDemoContractDesigns) {
      for (const position of cookieGateDemoContractPositions) {
        const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_Browser = createBrowser({});

        new LibCookieGateDemo(asWindow(browser), {
          design,
          position,
        }).mount();

        strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('class'), `cg-wrap cg-design-${design} cg-pos-${position} cg-theme-light`);

        // A theme change swaps only the theme class.
        browser['document']['documentElement'].setAttribute('data-theme', 'dark');

        browser['observers'].forEach((observer) => observer());

        strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('class'), `cg-wrap cg-design-${design} cg-pos-${position} cg-theme-dark`);

        // Opening preferences re-renders the banner with the same layout.
        action(browser, 'preferences').click();

        strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('class'), `cg-wrap cg-design-${design} cg-pos-${position} cg-theme-dark`);

        // The host carries the design and position too, so preset styles can pick a look per design.
        const host: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_Host = required(browser['document']['body']['children'].find((child) => child.getAttribute('id') === 'cookiegate-root'), 'the #cookiegate-root host');

        strictEqual(host.getAttribute(cookieGateDemoContractHostAttributes['design']), design);
        strictEqual(host.getAttribute(cookieGateDemoContractHostAttributes['position']), position);
      }
    }

    // A demo without design or position still marks the host with the defaults, like a default CookieGate banner.
    const defaultBrowser: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_DefaultBrowser = createBrowser({});

    new LibCookieGateDemo(asWindow(defaultBrowser), {}).mount();

    const defaultHost: Tests_Lib_CookieGateDemo_CookieGateDemo_RendersEveryCookieGateDesignAndPositionOnTheBannerRoot_DefaultHost = required(defaultBrowser['document']['body']['children'].find((child) => child.getAttribute('id') === 'cookiegate-root'), 'the #cookiegate-root host');

    strictEqual(defaultHost.getAttribute(cookieGateDemoContractHostAttributes['design']), 'docs-native');
    strictEqual(defaultHost.getAttribute(cookieGateDemoContractHostAttributes['position']), 'bottom-right');

    return;
  });

  it('sets the design and position on the host on every render, like CookieGate', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_SetsTheDesignAndPositionOnTheHostOnEveryRenderLikeCookieGate_Browser = createBrowser({});

    new LibCookieGateDemo(asWindow(browser), {
      design: 'minimal-bar',
      position: 'bottom-bar',
    }).mount();

    const host: Tests_Lib_CookieGateDemo_CookieGateDemo_SetsTheDesignAndPositionOnTheHostOnEveryRenderLikeCookieGate_Host = required(browser['document']['body']['children'].find((child) => child.getAttribute('id') === 'cookiegate-root'), 'the #cookiegate-root host');

    // CookieGate's `applyLayout()` runs right after `ensureRoot()`, so even a render that hides the banner re-applies both.
    host.setAttribute(cookieGateDemoContractHostAttributes['design'], 'stale');
    host.setAttribute(cookieGateDemoContractHostAttributes['position'], 'stale');

    action(browser, 'dismiss').click();

    strictEqual(shadow(browser)['children'].length, 0);
    strictEqual(host.getAttribute(cookieGateDemoContractHostAttributes['design']), 'minimal-bar');
    strictEqual(host.getAttribute(cookieGateDemoContractHostAttributes['position']), 'bottom-bar');

    // Reopening preferences from the footer renders again with the same values.
    host.setAttribute(cookieGateDemoContractHostAttributes['design'], 'stale');

    vi.stubGlobal('window', browser);

    try {
      strictEqual(openCookiePreferences(), true);
    } finally {
      vi.unstubAllGlobals();
    }

    strictEqual(host.getAttribute(cookieGateDemoContractHostAttributes['design']), 'minimal-bar');

    return;
  });

  it('follows the page theme, then the system color scheme, and updates live', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_FollowsThePageThemeThenTheSystemColorSchemeAndUpdatesLive_Browser = createBrowser({ dataTheme: 'dark' });

    new LibCookieGateDemo(asWindow(browser), {}).mount();

    strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('class'), 'cg-wrap cg-design-docs-native cg-pos-bottom-right cg-theme-dark');

    browser['document']['documentElement'].setAttribute('data-theme', '');

    browser['observers'].forEach((observer) => observer());

    strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('data-cg-theme'), 'light');

    Reflect.set(browser, 'darkScheme', true);

    browser['mediaListeners'].forEach((listener) => listener());

    strictEqual(required(part(browser, 'root'), 'the root part').getAttribute('class'), 'cg-wrap cg-design-docs-native cg-pos-bottom-right cg-theme-dark');

    return;
  });

  it('keeps choices in memory only and reopens them through the footer link', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_Browser = createBrowser({});

    new LibCookieGateDemo(asWindow(browser), {}).mount();

    action(browser, 'accept-all').click();

    strictEqual(shadow(browser)['children'].length, 0);
    deepStrictEqual(api(browser).getState(), {
      status: 'ready',
      demo: true,
      decided: true,
    });

    vi.stubGlobal('window', browser);

    try {
      strictEqual(openCookiePreferences(), true);
    } finally {
      vi.unstubAllGlobals();
    }

    const toggles: Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_Toggles = cookieGateDemoContractTags.map((tag) => required(find(shadow(browser), (node) => node.getAttribute('data-cg-tag') === tag['key']), `the ${tag['key']} toggle`));
    const firstToggle: Tests_Lib_CookieGateDemo_CookieGateDemo_KeepsChoicesInMemoryOnlyAndReopensThemThroughTheFooterLink_FirstToggle = required(toggles[0], 'the first toggle');

    deepStrictEqual(toggles.map((toggle) => toggle['checked']), [
      true,
      true,
    ]);
    strictEqual(action(browser, 'preferences').getAttribute('aria-expanded'), 'true');

    Reflect.set(firstToggle, 'checked', false);

    action(browser, 'save').click();

    api(browser).openPreferences();

    deepStrictEqual(cookieGateDemoContractTags.map((tag) => required(find(shadow(browser), (node) => node.getAttribute('data-cg-tag') === tag['key']), `the ${tag['key']} toggle`)['checked']), [
      false,
      true,
    ]);

    action(browser, 'reject-all').click();

    api(browser).openPreferences();

    deepStrictEqual(cookieGateDemoContractTags.map((tag) => required(find(shadow(browser), (node) => node.getAttribute('data-cg-tag') === tag['key']), `the ${tag['key']} toggle`)['checked']), [
      false,
      false,
    ]);
    strictEqual(browser['fetch']['mock']['calls'].length, 0);
    strictEqual(browser['localStorage']['setItem']['mock']['calls'].length, 0);
    deepStrictEqual(Object.keys(api(browser)).sort(), [
      'getState',
      'openPreferences',
    ]);

    return;
  });

  it('toggles preferences, dismisses, and opens the policy modal with Escape and focus handling', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Browser = createBrowser({});
    let prevented: Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Prevented = 0;

    new LibCookieGateDemo(asWindow(browser), {}).mount();

    action(browser, 'preferences').click();

    strictEqual(action(browser, 'preferences')['focused'], true);
    strictEqual(part(browser, 'preferences') !== undefined, true);

    action(browser, 'preferences').click();

    strictEqual(part(browser, 'preferences'), undefined);

    action(browser, 'open-policy').click();

    const modal: Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Modal = required(find(shadow(browser), (node) => node.getAttribute('class') === 'cg-modal-backdrop'), 'the policy modal');
    const closeButton: Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_CloseButton = required(part(browser, 'button modal-close'), 'the Close button');
    const cancel: Tests_Lib_CookieGateDemo_CookieGateDemo_TogglesPreferencesDismissesAndOpensThePolicyModalWithEscapeAndFocusHandling_Cancel = {
      preventDefault: () => {
        prevented += 1;

        return;
      },
    };

    strictEqual(modal['open'], true);
    strictEqual(closeButton['focused'], true);
    strictEqual(closeButton['textContent'], cookieGateDemoContractUi['close_label']);
    strictEqual(required(part(browser, 'modal-body'), 'the modal body').getAttribute('class'), 'cg-modal-body cg-modal-plain');

    modal.dispatch('cancel', cancel);

    strictEqual(prevented, 1);
    strictEqual(modal['open'], false);
    strictEqual(find(shadow(browser), (node) => node.getAttribute('class') === 'cg-modal-backdrop'), undefined);

    action(browser, 'open-policy').click();

    required(part(browser, 'button modal-close'), 'the Close button').click();

    strictEqual(find(shadow(browser), (node) => node.getAttribute('class') === 'cg-modal-backdrop'), undefined);

    action(browser, 'dismiss').click();

    strictEqual(shadow(browser)['children'].length, 0);
    strictEqual(api(browser).getState()['decided'], false);

    return;
  });

  it('follows Global Privacy Control like a default banner', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_FollowsGlobalPrivacyControlLikeADefaultBanner_Browser = createBrowser({ gpc: true });

    new LibCookieGateDemo(asWindow(browser), {}).mount();

    strictEqual(shadow(browser)['children'].length, 0);

    api(browser).openPreferences();

    strictEqual(action(browser, 'accept-all')['disabled'], true);
    strictEqual(action(browser, 'save')['disabled'], true);
    strictEqual(required(find(shadow(browser), (node) => node.getAttribute('class') === 'cg-meta'), 'the policy line')['textContent'], `${cookieGateDemoContractUi['policy_version_prefix']} ${cookieGateDemoCopy['policyVersion']} · ${cookieGateDemoContractUi['gpc_notice']}`);

    return;
  });

  it('waits for the document before mounting', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_WaitsForTheDocumentBeforeMounting_Browser = createBrowser({});

    Reflect.set(browser['document'], 'readyState', 'loading');

    new LibCookieGateDemo(asWindow(browser), {}).mount();

    strictEqual(browser['document']['body']['children'].length, 0);

    for (const call of browser['document']['addEventListener']['mock']['calls']) {
      Reflect.apply(Object(call[1]), undefined, []);
    }

    strictEqual(shadow(browser)['children'].length > 0, true);

    return;
  });

  it('dismisses the centered demo banner on backdrop click and Escape only when the policy modal is closed', () => {
    const browser: Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Browser = createBrowser({});

    new LibCookieGateDemo(asWindow(browser), { position: 'center' }).mount();

    const root: Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Root = required(part(browser, 'root'), 'the root part');
    const card: Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Card = required(part(browser, 'card'), 'the card part');

    // Clicking inside the card keeps the centered banner open.
    root.dispatch('click', { target: card });

    strictEqual(shadow(browser)['children'].length > 0, true);

    // Clicking the backdrop scrim directly dismisses the centered banner.
    root.dispatch('click', { target: root });

    strictEqual(shadow(browser)['children'].length, 0);
    strictEqual(browser['document']['removeEventListener']['mock']['calls'].length > 0, true);

    // Reopen through the footer API and test Escape while the policy modal is open vs closed.
    api(browser).openPreferences();

    action(browser, 'open-policy').click();

    const keydownCall: Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_KeydownCall = [...browser['document']['addEventListener']['mock']['calls']].reverse().find((call) => call[0] === 'keydown');
    let prevented: Tests_Lib_CookieGateDemo_CookieGateDemo_DismissesTheCenteredDemoBannerOnBackdropClickAndEscapeOnlyWhenThePolicyModalIsClosed_Prevented = 0;

    if (keydownCall === undefined) {
      throw new Error('Expected keydown listener');
    }

    Reflect.apply(Object(keydownCall[1]), undefined, [{
      key: 'Escape',
      preventDefault: () => {
        prevented += 1;

        return;
      },
    }]);

    // While the policy modal is open, Escape must not dismiss the underlying banner.
    strictEqual(prevented, 0);
    strictEqual(shadow(browser)['children'].length > 0, true);

    required(part(browser, 'button modal-close'), 'the Close button').click();

    Reflect.apply(Object(keydownCall[1]), undefined, [{
      key: 'Escape',
      preventDefault: () => {
        prevented += 1;

        return;
      },
    }]);

    strictEqual(prevented, 1);
    strictEqual(shadow(browser)['children'].length, 0);

    return;
  });

  return;
});
