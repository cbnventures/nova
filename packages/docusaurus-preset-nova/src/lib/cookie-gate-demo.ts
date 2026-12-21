import {
  cookieGateDemoContractBanner,
  cookieGateDemoContractDefaults,
  cookieGateDemoContractHostAttributes,
  cookieGateDemoContractStyles,
  cookieGateDemoContractTags,
  cookieGateDemoContractUi,
} from './cookie-gate-demo-contract.js';

import type {
  Lib_CookieGateDemo_Browser,
  Lib_CookieGateDemo_Choices,
  Lib_CookieGateDemo_CookieGateDemoCopy,
  Lib_CookieGateDemo_Decided,
  Lib_CookieGateDemo_Design,
  Lib_CookieGateDemo_Dismissed,
  Lib_CookieGateDemo_EntityName,
  Lib_CookieGateDemo_EscapeHandler,
  Lib_CookieGateDemo_Host,
  Lib_CookieGateDemo_PolicyDialog,
  Lib_CookieGateDemo_PolicyModalOpen,
  Lib_CookieGateDemo_Position,
  Lib_CookieGateDemo_PreferencesButton,
  Lib_CookieGateDemo_PreferencesOpen,
  Lib_CookieGateDemo_Ready,
  Lib_CookieGateDemo_Runner_AllChoices_Returns,
  Lib_CookieGateDemo_Runner_AllChoices_Value,
  Lib_CookieGateDemo_Runner_ApplyTheme_Resolved,
  Lib_CookieGateDemo_Runner_ApplyTheme_Returns,
  Lib_CookieGateDemo_Runner_ApplyTheme_WrapPrefix,
  Lib_CookieGateDemo_Runner_ClosePolicy_Backdrop,
  Lib_CookieGateDemo_Runner_ClosePolicy_Returns,
  Lib_CookieGateDemo_Runner_Constructor_Browser,
  Lib_CookieGateDemo_Runner_Constructor_Options,
  Lib_CookieGateDemo_Runner_Dismiss_Returns,
  Lib_CookieGateDemo_Runner_Element_Attributes,
  Lib_CookieGateDemo_Runner_Element_Element,
  Lib_CookieGateDemo_Runner_Element_Returns,
  Lib_CookieGateDemo_Runner_Element_TagName,
  Lib_CookieGateDemo_Runner_Element_Text,
  Lib_CookieGateDemo_Runner_Gpc_Returns,
  Lib_CookieGateDemo_Runner_HasConsent_Key,
  Lib_CookieGateDemo_Runner_HasConsent_Returns,
  Lib_CookieGateDemo_Runner_Init_Returns,
  Lib_CookieGateDemo_Runner_Mount_Returns,
  Lib_CookieGateDemo_Runner_OpenPolicy_Backdrop,
  Lib_CookieGateDemo_Runner_OpenPolicy_Body,
  Lib_CookieGateDemo_Runner_OpenPolicy_CloseButton,
  Lib_CookieGateDemo_Runner_OpenPolicy_Header,
  Lib_CookieGateDemo_Runner_OpenPolicy_Modal,
  Lib_CookieGateDemo_Runner_OpenPolicy_Returns,
  Lib_CookieGateDemo_Runner_OpenPolicy_Shadow,
  Lib_CookieGateDemo_Runner_OpenPreferences_Returns,
  Lib_CookieGateDemo_Runner_Post_Choices,
  Lib_CookieGateDemo_Runner_Post_Hide,
  Lib_CookieGateDemo_Runner_Post_Method,
  Lib_CookieGateDemo_Runner_Post_Returns,
  Lib_CookieGateDemo_Runner_Render_AcceptButton,
  Lib_CookieGateDemo_Runner_Render_Actions,
  Lib_CookieGateDemo_Runner_Render_Card,
  Lib_CookieGateDemo_Runner_Render_CopyColumn,
  Lib_CookieGateDemo_Runner_Render_Description,
  Lib_CookieGateDemo_Runner_Render_DescriptionPrefix,
  Lib_CookieGateDemo_Runner_Render_DismissButton,
  Lib_CookieGateDemo_Runner_Render_ExpandedState,
  Lib_CookieGateDemo_Runner_Render_Header,
  Lib_CookieGateDemo_Runner_Render_Links,
  Lib_CookieGateDemo_Runner_Render_MainRow,
  Lib_CookieGateDemo_Runner_Render_Meta,
  Lib_CookieGateDemo_Runner_Render_Notice,
  Lib_CookieGateDemo_Runner_Render_NoticeLink,
  Lib_CookieGateDemo_Runner_Render_PolicyButton,
  Lib_CookieGateDemo_Runner_Render_PreferencesButton,
  Lib_CookieGateDemo_Runner_Render_RejectButton,
  Lib_CookieGateDemo_Runner_Render_Returns,
  Lib_CookieGateDemo_Runner_Render_Shadow,
  Lib_CookieGateDemo_Runner_Render_Theme,
  Lib_CookieGateDemo_Runner_Render_Title,
  Lib_CookieGateDemo_Runner_Render_Wrap,
  Lib_CookieGateDemo_Runner_RenderPreferences_Card,
  Lib_CookieGateDemo_Runner_RenderPreferences_Click_Choices,
  Lib_CookieGateDemo_Runner_RenderPreferences_Description,
  Lib_CookieGateDemo_Runner_RenderPreferences_Disabled,
  Lib_CookieGateDemo_Runner_RenderPreferences_Info,
  Lib_CookieGateDemo_Runner_RenderPreferences_Input,
  Lib_CookieGateDemo_Runner_RenderPreferences_Label,
  Lib_CookieGateDemo_Runner_RenderPreferences_Preferences,
  Lib_CookieGateDemo_Runner_RenderPreferences_Returns,
  Lib_CookieGateDemo_Runner_RenderPreferences_Row,
  Lib_CookieGateDemo_Runner_RenderPreferences_RowClass,
  Lib_CookieGateDemo_Runner_RenderPreferences_SaveButton,
  Lib_CookieGateDemo_Runner_RenderPreferences_Toggles,
  Lib_CookieGateDemo_Runner_ResolveTheme_ClassAttribute,
  Lib_CookieGateDemo_Runner_ResolveTheme_ColorMode,
  Lib_CookieGateDemo_Runner_ResolveTheme_DataTheme,
  Lib_CookieGateDemo_Runner_ResolveTheme_Returns,
  Lib_CookieGateDemo_Runner_ResolveTheme_Root,
  Lib_CookieGateDemo_Runner_Shadow_Host,
  Lib_CookieGateDemo_Runner_Shadow_Returns,
  Lib_CookieGateDemo_Runner_WatchTheme_Observer,
  Lib_CookieGateDemo_Runner_WatchTheme_ObserverConstructor,
  Lib_CookieGateDemo_Runner_WatchTheme_Query,
  Lib_CookieGateDemo_Runner_WatchTheme_Returns,
  Lib_CookieGateDemo_Shadow,
  Lib_CookieGateDemo_Wrap,
  Lib_CookieGateDemo_WrapBaseClass,
} from '../types/lib/cookie-gate-demo.d.ts';

/**
 * Lib - Cookie Gate Demo - Cookie Gate Demo Copy.
 *
 * Demo-only copy the real banner does not have: the demo notice, the CookieGate
 * docs link, the policy version, and the built-in policy text.
 *
 * @since 0.65.0
 */
export const cookieGateDemoCopy: Lib_CookieGateDemo_CookieGateDemoCopy = {
  policyVersion: '1',
  policyTitle: cookieGateDemoContractUi['privacy_policy_link'],
  policyBody: [
    'This is a demo of the CookieGate consent banner.',
    '',
    'Nothing you choose here is saved or sent anywhere. Your choices last until you reload the page, and this site loads no analytics or tracking tools because of them.',
    '',
    'On a real site, CookieGate runs on the site owner\'s own Cloudflare Worker, keeps a log of each choice, and lets the site turn on only the tools a visitor allows.',
  ].join('\n'),
  noticePrefix: 'Powered by ',
  noticeLink: 'CookieGate',
  noticeSuffix: ' · Demo: choices aren\'t saved or sent.',
  notice: 'Powered by CookieGate · Demo: choices aren\'t saved or sent.',
  docsUrl: 'https://cookiegate.cbnventures.io/',
};

/**
 * Lib - Cookie Gate Demo.
 *
 * Front-end-only copy of a default CookieGate banner (see `cookie-gate-demo-contract.ts`)
 * that keeps choices in memory and never loads scripts, stores data, or sends requests.
 *
 * @since 0.65.0
 */
export class Runner {
  /**
   * Lib - Cookie Gate Demo - Browser.
   *
   * Window the demo renders into. Tests pass a fake window so they can prove
   * the demo never touches storage or the network.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #browser: Lib_CookieGateDemo_Browser;

  /**
   * Lib - Cookie Gate Demo - Entity Name.
   *
   * Organization name shown before the description, as a real banner shows its
   * `entity_name`. The preset passes the site title.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #entityName: Lib_CookieGateDemo_EntityName;

  /**
   * Lib - Cookie Gate Demo - Design.
   *
   * CookieGate banner design the demo draws, `docs-native` unless the preset
   * option sets another.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #design: Lib_CookieGateDemo_Design;

  /**
   * Lib - Cookie Gate Demo - Position.
   *
   * CookieGate banner position the demo uses, `bottom-right` unless the preset
   * option sets another.
   *
   * @private
   *
   * @since 0.65.0
   */
  readonly #position: Lib_CookieGateDemo_Position;

  /**
   * Lib - Cookie Gate Demo - Choices.
   *
   * Category choices kept in memory only, so they reset when the page reloads
   * and nothing leaves the browser.
   *
   * @private
   *
   * @since 0.65.0
   */
  #choices: Lib_CookieGateDemo_Choices = {};

  /**
   * Lib - Cookie Gate Demo - Decided.
   *
   * Whether the visitor made a choice. A decided banner stays hidden until the
   * footer link reopens it.
   *
   * @private
   *
   * @since 0.65.0
   */
  #decided: Lib_CookieGateDemo_Decided = false;

  /**
   * Lib - Cookie Gate Demo - Dismissed.
   *
   * Whether the visitor dismissed the banner without choosing, which hides it
   * until the footer link reopens it.
   *
   * @private
   *
   * @since 0.65.0
   */
  #dismissed: Lib_CookieGateDemo_Dismissed = false;

  /**
   * Lib - Cookie Gate Demo - Preferences Open.
   *
   * Whether the per-category toggles show below the buttons, matching the real
   * banner's preferences panel.
   *
   * @private
   *
   * @since 0.65.0
   */
  #preferencesOpen: Lib_CookieGateDemo_PreferencesOpen = false;

  /**
   * Lib - Cookie Gate Demo - Policy Modal Open.
   *
   * Whether the privacy policy modal is open, so a re-render can reopen it
   * the way the real banner does.
   *
   * @private
   *
   * @since 0.65.0
   */
  #policyModalOpen: Lib_CookieGateDemo_PolicyModalOpen = false;

  /**
   * Lib - Cookie Gate Demo - Ready.
   *
   * Whether the demo finished starting. The footer link only opens choices once
   * this is true, like the real banner's `ready` status.
   *
   * @private
   *
   * @since 0.65.0
   */
  #ready: Lib_CookieGateDemo_Ready = false;

  /**
   * Lib - Cookie Gate Demo - Host.
   *
   * The `#cookiegate-root` element that carries the shadow root and receives
   * the preset's `--cg-*` variables and `::part()` rules.
   *
   * @private
   *
   * @since 0.65.0
   */
  #host: Lib_CookieGateDemo_Host = null;

  /**
   * Lib - Cookie Gate Demo - Shadow.
   *
   * Open shadow root holding the banner, so page styles cannot leak in except
   * through variables and parts.
   *
   * @private
   *
   * @since 0.65.0
   */
  #shadow: Lib_CookieGateDemo_Shadow = null;

  /**
   * Lib - Cookie Gate Demo - Wrap.
   *
   * Outer banner element whose theme class and attribute follow the page theme
   * without a full re-render.
   *
   * @private
   *
   * @since 0.65.0
   */
  #wrap: Lib_CookieGateDemo_Wrap = null;

  /**
   * Lib - Cookie Gate Demo - Wrap Base Class.
   *
   * Design and position classes kept so a theme change only swaps the
   * `cg-theme-*` class.
   *
   * @private
   *
   * @since 0.65.0
   */
  #wrapBaseClass: Lib_CookieGateDemo_WrapBaseClass = '';

  /**
   * Lib - Cookie Gate Demo - Policy Dialog.
   *
   * The open privacy policy dialog, closed and rebuilt on every render like the
   * real banner's policy dialog.
   *
   * @private
   *
   * @since 0.65.0
   */
  #policyDialog: Lib_CookieGateDemo_PolicyDialog = null;

  /**
   * Lib - Cookie Gate Demo - Preferences Button.
   *
   * The current Preferences button, refocused after it toggles the panel so
   * keyboard users keep their place.
   *
   * @private
   *
   * @since 0.65.0
   */
  #preferencesButton: Lib_CookieGateDemo_PreferencesButton = null;

  /**
   * Lib - Cookie Gate Demo - Escape Handler.
   *
   * Document keydown listener active while the centered banner is open so
   * pressing Escape dismisses it like CookieGate's dismissible centered modal.
   *
   * @private
   *
   * @since 0.69.0
   */
  #escapeHandler: Lib_CookieGateDemo_EscapeHandler = null;

  /**
   * Lib - Cookie Gate Demo - Constructor.
   *
   * Stores the window, the organization name, and the banner design and
   * position. Nothing renders until `mount()` runs.
   *
   * @param {Lib_CookieGateDemo_Runner_Constructor_Browser} browser - Browser.
   * @param {Lib_CookieGateDemo_Runner_Constructor_Options} options - Options.
   *
   * @since 0.65.0
   */
  public constructor(browser: Lib_CookieGateDemo_Runner_Constructor_Browser, options: Lib_CookieGateDemo_Runner_Constructor_Options) {
    this.#browser = browser;
    this.#entityName = options['entityName'] ?? '';
    this.#design = options['design'] ?? cookieGateDemoContractDefaults['design'];
    this.#position = options['position'] ?? cookieGateDemoContractDefaults['position'];

    return;
  }

  /**
   * Lib - Cookie Gate Demo - Mount.
   *
   * Starts the demo once the document is ready, like the real banner script
   * waits for `DOMContentLoaded`.
   *
   * @returns {Lib_CookieGateDemo_Runner_Mount_Returns}
   *
   * @since 0.65.0
   */
  public mount(): Lib_CookieGateDemo_Runner_Mount_Returns {
    if (this.#browser['document']['readyState'] === 'loading') {
      this.#browser['document'].addEventListener('DOMContentLoaded', () => {
        this.init();

        return undefined;
      });

      return undefined;
    }

    this.init();

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Init.
   *
   * Exposes the footer API, watches the theme, and shows the banner with every
   * category off, the way an opt-in CookieGate banner starts.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_Init_Returns}
   *
   * @since 0.65.0
   */
  private init(): Lib_CookieGateDemo_Runner_Init_Returns {
    // Only the footer surface. No consent hooks, so nothing can gate trackers on a demo.
    Reflect.set(this.#browser, 'CookieGate', {
      getState: () => ({
        status: (this.#ready === true) ? 'ready' : 'pending',
        demo: true,
        decided: this.#decided,
      }),
      openPreferences: () => {
        this.openPreferences();

        return undefined;
      },
    });

    this.watchTheme();

    this.#ready = true;

    this.post('default', this.allChoices(false), this.gpc());

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Gpc.
   *
   * Reports Global Privacy Control, which a default (strict) banner honors by
   * turning every category off.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_Gpc_Returns}
   *
   * @since 0.65.0
   */
  private gpc(): Lib_CookieGateDemo_Runner_Gpc_Returns {
    return cookieGateDemoContractDefaults['honorGpc'] === true && Reflect.get(this.#browser['navigator'], 'globalPrivacyControl') === true;
  }

  /**
   * Lib - Cookie Gate Demo - All Choices.
   *
   * Builds a choice map that sets every default category to the same value,
   * for Accept all, Reject all, and the starting state.
   *
   * @param {Lib_CookieGateDemo_Runner_AllChoices_Value} value - Value.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_AllChoices_Returns}
   *
   * @since 0.65.0
   */
  private allChoices(value: Lib_CookieGateDemo_Runner_AllChoices_Value): Lib_CookieGateDemo_Runner_AllChoices_Returns {
    return Object.fromEntries(cookieGateDemoContractTags.map((tag) => [
      tag['key'],
      value,
    ]));
  }

  /**
   * Lib - Cookie Gate Demo - Has Consent.
   *
   * Reports whether a category is on, which only sets the toggle position in
   * the demo. Nothing outside the banner reads it.
   *
   * @param {Lib_CookieGateDemo_Runner_HasConsent_Key} key - Key.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_HasConsent_Returns}
   *
   * @since 0.65.0
   */
  private hasConsent(key: Lib_CookieGateDemo_Runner_HasConsent_Key): Lib_CookieGateDemo_Runner_HasConsent_Returns {
    return (
      this.#ready === true
      && this.#decided === true
      && this.gpc() === false
      && this.#choices[key] === true
    );
  }

  /**
   * Lib - Cookie Gate Demo - Post.
   *
   * Stores a choice in memory and re-renders. Unlike the real banner it never
   * writes storage or sends the choice anywhere.
   *
   * @param {Lib_CookieGateDemo_Runner_Post_Method}  method  - Method.
   * @param {Lib_CookieGateDemo_Runner_Post_Choices} choices - Choices.
   * @param {Lib_CookieGateDemo_Runner_Post_Hide}    hide    - Hide.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_Post_Returns}
   *
   * @since 0.65.0
   */
  private post(method: Lib_CookieGateDemo_Runner_Post_Method, choices: Lib_CookieGateDemo_Runner_Post_Choices, hide: Lib_CookieGateDemo_Runner_Post_Hide): Lib_CookieGateDemo_Runner_Post_Returns {
    if (
      (
        method === 'accept-all'
        || method === 'custom'
      )
      && this.gpc() === true
    ) {
      this.render();

      return undefined;
    }

    this.#choices = choices;

    if (hide === true) {
      this.#decided = true;
      this.#preferencesOpen = false;
      this.#policyModalOpen = false;
    }

    this.render();

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Resolve Theme.
   *
   * Follows `<html data-theme>`, then `data-color-mode`, then a `dark` or
   * `light` class, then the system color scheme, like the real banner.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_ResolveTheme_Returns}
   *
   * @since 0.65.0
   */
  private resolveTheme(): Lib_CookieGateDemo_Runner_ResolveTheme_Returns {
    const root: Lib_CookieGateDemo_Runner_ResolveTheme_Root = this.#browser['document']['documentElement'];
    const dataTheme: Lib_CookieGateDemo_Runner_ResolveTheme_DataTheme = (root.getAttribute('data-theme') ?? '').trim().toLowerCase();
    const colorMode: Lib_CookieGateDemo_Runner_ResolveTheme_ColorMode = (root.getAttribute('data-color-mode') ?? '').trim().toLowerCase();
    const classAttribute: Lib_CookieGateDemo_Runner_ResolveTheme_ClassAttribute = ` ${(root.getAttribute('class') ?? '').trim()} `.replaceAll('\t', ' ').replaceAll('\n', ' ');

    if (dataTheme === 'dark' || dataTheme === 'light') {
      return dataTheme;
    }

    if (colorMode === 'dark' || colorMode === 'light') {
      return colorMode;
    }

    if (classAttribute.includes(' dark ') === true) {
      return 'dark';
    }

    if (classAttribute.includes(' light ') === true) {
      return 'light';
    }

    try {
      if (typeof this.#browser['matchMedia'] === 'function') {
        return (this.#browser.matchMedia('(prefers-color-scheme: dark)')['matches'] === true) ? 'dark' : 'light';
      }
    } catch {
      return 'light';
    }

    return 'light';
  }

  /**
   * Lib - Cookie Gate Demo - Apply Theme.
   *
   * Moves the host, banner, and policy dialog to the current theme without
   * rebuilding them, as the real banner does on a theme change.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_ApplyTheme_Returns}
   *
   * @since 0.65.0
   */
  private applyTheme(): Lib_CookieGateDemo_Runner_ApplyTheme_Returns {
    const resolved: Lib_CookieGateDemo_Runner_ApplyTheme_Resolved = this.resolveTheme();
    const wrapPrefix: Lib_CookieGateDemo_Runner_ApplyTheme_WrapPrefix = (this.#wrapBaseClass !== '') ? `${this.#wrapBaseClass} ` : '';

    if (this.#host !== null) {
      this.#host.setAttribute('data-cg-theme', resolved);
    }

    if (this.#wrap !== null) {
      this.#wrap.setAttribute('data-cg-theme', resolved);

      this.#wrap.setAttribute('class', `${wrapPrefix}cg-theme-${resolved}`);
    }

    if (this.#policyDialog !== null) {
      this.#policyDialog.setAttribute('data-cg-theme', resolved);
    }

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Watch Theme.
   *
   * Re-applies the theme when the page theme attributes or the system color
   * scheme change, with the same watched attributes as the real banner.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_WatchTheme_Returns}
   *
   * @since 0.65.0
   */
  private watchTheme(): Lib_CookieGateDemo_Runner_WatchTheme_Returns {
    try {
      const ObserverConstructor: Lib_CookieGateDemo_Runner_WatchTheme_ObserverConstructor = Reflect.get(this.#browser, 'MutationObserver');

      if (typeof ObserverConstructor === 'function') {
        const observer: Lib_CookieGateDemo_Runner_WatchTheme_Observer = new ObserverConstructor(() => {
          this.applyTheme();

          return undefined;
        });

        observer.observe(this.#browser['document']['documentElement'], {
          attributes: true,
          attributeFilter: [
            'data-theme',
            'class',
            'data-color-mode',
            'lang',
          ],
        });
      }
    } catch {
      // Ignore observer setup errors, like the real banner.
    }

    try {
      if (typeof this.#browser['matchMedia'] === 'function') {
        const query: Lib_CookieGateDemo_Runner_WatchTheme_Query = this.#browser.matchMedia('(prefers-color-scheme: dark)');

        query.addEventListener('change', () => {
          this.applyTheme();

          return undefined;
        });
      }
    } catch {
      // Ignore media listener setup errors, like the real banner.
    }

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Element.
   *
   * Creates an element with attributes and optional text, so the markup below
   * reads like the real banner's `setAttribute` calls.
   *
   * @param {Lib_CookieGateDemo_Runner_Element_TagName}    tagName    - Tag name.
   * @param {Lib_CookieGateDemo_Runner_Element_Attributes} attributes - Attributes.
   * @param {Lib_CookieGateDemo_Runner_Element_Text}       [text]     - Text.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_Element_Returns}
   *
   * @since 0.65.0
   */
  private element(tagName: Lib_CookieGateDemo_Runner_Element_TagName, attributes: Lib_CookieGateDemo_Runner_Element_Attributes, text?: Lib_CookieGateDemo_Runner_Element_Text): Lib_CookieGateDemo_Runner_Element_Returns {
    const element: Lib_CookieGateDemo_Runner_Element_Element = this.#browser['document'].createElement(tagName) as Lib_CookieGateDemo_Runner_Element_Element;

    for (const attribute of Object.entries(attributes)) {
      element.setAttribute(attribute[0], attribute[1]);
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  /**
   * Lib - Cookie Gate Demo - Shadow.
   *
   * Creates the `#cookiegate-root` host and its open shadow root once, at the
   * end of `<body>` like the real banner.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_Shadow_Returns}
   *
   * @since 0.65.0
   */
  private shadow(): Lib_CookieGateDemo_Runner_Shadow_Returns {
    if (this.#shadow !== null) {
      return this.#shadow;
    }

    const host: Lib_CookieGateDemo_Runner_Shadow_Host = this.element('div', { id: 'cookiegate-root' });

    this.#shadow = host.attachShadow({ mode: 'open' });

    this.#browser['document']['body'].appendChild(host);

    this.#host = host;

    return this.#shadow;
  }

  /**
   * Lib - Cookie Gate Demo - Render.
   *
   * Rebuilds the banner from scratch on every change, in the same order and
   * with the same markup as the real banner's `render()`.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_Render_Returns}
   *
   * @since 0.65.0
   */
  private render(): Lib_CookieGateDemo_Runner_Render_Returns {
    if (this.#escapeHandler !== null) {
      this.#browser['document'].removeEventListener('keydown', this.#escapeHandler);
      this.#escapeHandler = null;
    }

    if (this.#policyDialog !== null) {
      this.#policyDialog.close();
    }

    this.#policyDialog = null;
    this.#wrap = null;

    const shadow: Lib_CookieGateDemo_Runner_Render_Shadow = this.shadow();

    // Like CookieGate's `applyLayout()` right after `ensureRoot()`: every render, even one that hides the banner.
    if (this.#host !== null) {
      this.#host.setAttribute(cookieGateDemoContractHostAttributes['design'], this.#design);

      this.#host.setAttribute(cookieGateDemoContractHostAttributes['position'], this.#position);
    }

    while (shadow.firstChild !== null) {
      shadow.removeChild(shadow.firstChild);
    }

    if (
      (
        this.#dismissed === true
        || this.#decided === true
      )
      && this.#preferencesOpen === false
      && this.#policyModalOpen === false
    ) {
      this.applyTheme();

      return undefined;
    }

    shadow.appendChild(this.element('style', {}, cookieGateDemoContractStyles.join('\n')));

    const theme: Lib_CookieGateDemo_Runner_Render_Theme = this.resolveTheme();
    this.#wrapBaseClass = `cg-wrap cg-design-${this.#design} cg-pos-${this.#position}`;

    const wrap: Lib_CookieGateDemo_Runner_Render_Wrap = this.element('div', {
      'class': `${this.#wrapBaseClass} cg-theme-${theme}`,
      'data-cg-theme': theme,
      'lang': 'en',
      'dir': 'ltr',
      'part': 'root',
    });

    if (this.#host !== null) {
      this.#host.setAttribute('lang', 'en');

      this.#host.setAttribute('dir', 'ltr');
    }

    this.#wrap = wrap;

    const card: Lib_CookieGateDemo_Runner_Render_Card = this.element('div', {
      'class': 'cg-card',
      'part': 'card',
      'role': 'dialog',
      'aria-modal': 'false',
      'aria-label': cookieGateDemoContractBanner['title'],
    });
    const mainRow: Lib_CookieGateDemo_Runner_Render_MainRow = this.element('div', { class: 'cg-main' });
    const copyColumn: Lib_CookieGateDemo_Runner_Render_CopyColumn = this.element('div', { class: 'cg-copy' });
    const header: Lib_CookieGateDemo_Runner_Render_Header = this.element('div', {
      class: 'cg-header',
      part: 'header',
    });
    const title: Lib_CookieGateDemo_Runner_Render_Title = this.element('h2', {
      class: 'cg-title',
      part: 'title',
    }, cookieGateDemoContractBanner['title']);
    const descriptionPrefix: Lib_CookieGateDemo_Runner_Render_DescriptionPrefix = (this.#entityName !== '') ? `${this.#entityName}: ` : '';
    const description: Lib_CookieGateDemo_Runner_Render_Description = this.element('p', {
      class: 'cg-desc',
      part: 'description',
    }, `${descriptionPrefix}${cookieGateDemoContractBanner['description']}`);
    const meta: Lib_CookieGateDemo_Runner_Render_Meta = this.element('p', { class: 'cg-meta' }, `${cookieGateDemoContractUi['policy_version_prefix']} ${cookieGateDemoCopy['policyVersion']}`);

    header.appendChild(title);

    copyColumn.appendChild(header);
    copyColumn.appendChild(description);

    if (this.gpc() === true) {
      meta.textContent = `${meta.textContent} · ${cookieGateDemoContractUi['gpc_notice']}`;
    }

    copyColumn.appendChild(meta);

    // Demo-only line. The real banner has no equivalent.
    const notice: Lib_CookieGateDemo_Runner_Render_Notice = this.element('p', {
      'class': 'cg-meta',
      'data-cg-demo': 'true',
    });
    const noticeLink: Lib_CookieGateDemo_Runner_Render_NoticeLink = this.element('a', {
      class: 'cg-link',
      href: cookieGateDemoCopy['docsUrl'],
      target: '_blank',
      rel: 'noopener noreferrer',
    }, cookieGateDemoCopy['noticeLink']);

    notice.appendChild(this.#browser['document'].createTextNode(cookieGateDemoCopy['noticePrefix']));
    notice.appendChild(noticeLink);
    notice.appendChild(this.#browser['document'].createTextNode(cookieGateDemoCopy['noticeSuffix']));

    copyColumn.appendChild(notice);

    const links: Lib_CookieGateDemo_Runner_Render_Links = this.element('div', {
      class: 'cg-links',
      part: 'links',
    });
    const policyButton: Lib_CookieGateDemo_Runner_Render_PolicyButton = this.element('button', {
      'type': 'button',
      'class': 'cg-link',
      'data-cg-action': 'open-policy',
    }, cookieGateDemoCopy['policyTitle']);
    const dismissButton: Lib_CookieGateDemo_Runner_Render_DismissButton = this.element('button', {
      'type': 'button',
      'class': 'cg-link',
      'data-cg-action': 'dismiss',
    }, cookieGateDemoContractUi['dismiss_label']);

    policyButton.addEventListener('click', () => {
      this.openPolicy();

      return undefined;
    });

    dismissButton.addEventListener('click', () => {
      this.dismiss();

      return undefined;
    });

    links.appendChild(policyButton);
    links.appendChild(dismissButton);

    copyColumn.appendChild(links);

    mainRow.appendChild(copyColumn);

    const actions: Lib_CookieGateDemo_Runner_Render_Actions = this.element('div', {
      class: 'cg-actions',
      part: 'actions',
    });
    const expandedState: Lib_CookieGateDemo_Runner_Render_ExpandedState = (this.#preferencesOpen === true) ? 'true' : 'false';
    const rejectButton: Lib_CookieGateDemo_Runner_Render_RejectButton = this.element('button', {
      'type': 'button',
      'class': 'cg-btn cg-btn-equal',
      'part': 'button button-reject',
      'data-cg-action': 'reject-all',
    }, cookieGateDemoContractBanner['reject_all_label']);
    const acceptButton: Lib_CookieGateDemo_Runner_Render_AcceptButton = this.element('button', {
      'type': 'button',
      'class': 'cg-btn cg-btn-equal',
      'part': 'button button-accept',
      'data-cg-action': 'accept-all',
    }, cookieGateDemoContractBanner['accept_all_label']);
    const preferencesButton: Lib_CookieGateDemo_Runner_Render_PreferencesButton = this.element('button', {
      'type': 'button',
      'class': 'cg-btn cg-btn-prefs',
      'part': 'button button-preferences',
      'data-cg-action': 'preferences',
      'aria-expanded': expandedState,
    }, cookieGateDemoContractBanner['preferences_label']);

    rejectButton.addEventListener('click', () => {
      this.post('reject-all', this.allChoices(false), true);

      return undefined;
    });

    acceptButton.disabled = this.gpc() === true || cookieGateDemoContractTags.length === 0;

    acceptButton.addEventListener('click', () => {
      if (acceptButton.disabled === true) {
        return undefined;
      }

      this.post('accept-all', this.allChoices(true), true);

      return undefined;
    });

    preferencesButton.addEventListener('click', () => {
      this.#preferencesOpen = this.#preferencesOpen === false;

      this.render();

      if (this.#preferencesButton !== null) {
        this.#preferencesButton.focus();
      }

      return undefined;
    });

    this.#preferencesButton = preferencesButton;

    // A default banner uses `reject_all: "always"`, so Reject all always shows.
    if (cookieGateDemoContractDefaults['rejectAll'] === 'always' || this.#preferencesOpen === true) {
      actions.appendChild(rejectButton);
    }

    actions.appendChild(acceptButton);
    actions.appendChild(preferencesButton);

    mainRow.appendChild(actions);

    card.appendChild(mainRow);

    if (this.#preferencesOpen === true) {
      this.renderPreferences(card);
    }

    wrap.appendChild(card);

    if (this.#position === 'center') {
      wrap.addEventListener('click', (event) => {
        if (event['target'] === wrap) {
          this.dismiss();
        }

        return undefined;
      });

      this.#escapeHandler = (event) => {
        if (event['key'] === 'Escape' && this.#policyModalOpen === false) {
          if (typeof event['preventDefault'] === 'function') {
            event.preventDefault();
          }

          this.dismiss();
        }

        return undefined;
      };

      this.#browser['document'].addEventListener('keydown', this.#escapeHandler);
    }

    shadow.appendChild(wrap);

    this.applyTheme();

    if (this.#policyModalOpen === true) {
      this.openPolicy();
    }

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Render Preferences.
   *
   * Adds one toggle row per default category and the Save button, matching the
   * real banner's preferences panel.
   *
   * @param {Lib_CookieGateDemo_Runner_RenderPreferences_Card} card - Card.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_RenderPreferences_Returns}
   *
   * @since 0.65.0
   */
  private renderPreferences(card: Lib_CookieGateDemo_Runner_RenderPreferences_Card): Lib_CookieGateDemo_Runner_RenderPreferences_Returns {
    const preferences: Lib_CookieGateDemo_Runner_RenderPreferences_Preferences = this.element('div', {
      class: 'cg-prefs',
      part: 'preferences',
    });
    const toggles: Lib_CookieGateDemo_Runner_RenderPreferences_Toggles = {};
    const disabled: Lib_CookieGateDemo_Runner_RenderPreferences_Disabled = this.gpc();
    const rowClass: Lib_CookieGateDemo_Runner_RenderPreferences_RowClass = (disabled === true) ? 'cg-tag cg-tag-disabled' : 'cg-tag';

    for (const tag of cookieGateDemoContractTags) {
      const row: Lib_CookieGateDemo_Runner_RenderPreferences_Row = this.element('label', {
        class: rowClass,
        part: 'tag',
      });
      const info: Lib_CookieGateDemo_Runner_RenderPreferences_Info = this.element('div', {});
      const label: Lib_CookieGateDemo_Runner_RenderPreferences_Label = this.element('div', { class: 'cg-tag-label' }, tag['label']);
      const description: Lib_CookieGateDemo_Runner_RenderPreferences_Description = this.element('p', { class: 'cg-tag-desc' }, tag['description']);
      const input: Lib_CookieGateDemo_Runner_RenderPreferences_Input = this.element('input', {
        'type': 'checkbox',
        'class': 'cg-toggle',
        'part': 'toggle',
        'data-cg-tag': tag['key'],
      });

      info.appendChild(label);
      info.appendChild(description);

      input.checked = this.hasConsent(tag['key']);
      input.disabled = disabled;
      input.name = tag['key'];

      input.addEventListener('change', () => {
        if (input.disabled === true || input.checked === true) {
          return undefined;
        }

        Reflect.set(this.#choices, input.name, false);

        return undefined;
      });

      Reflect.set(toggles, tag['key'], input);

      row.appendChild(info);
      row.appendChild(input);

      preferences.appendChild(row);
    }

    const saveButton: Lib_CookieGateDemo_Runner_RenderPreferences_SaveButton = this.element('button', {
      'type': 'button',
      'class': 'cg-btn',
      'part': 'button button-save',
      'data-cg-action': 'save',
    }, cookieGateDemoContractBanner['save_label']);

    saveButton.addEventListener('click', () => {
      if (saveButton.disabled === true) {
        return undefined;
      }

      const choices: Lib_CookieGateDemo_Runner_RenderPreferences_Click_Choices = Object.fromEntries(Object.entries(toggles).map((entry) => [
        entry[0],
        entry[1].checked === true,
      ]));

      this.post('custom', choices, true);

      return undefined;
    });

    saveButton.disabled = disabled;

    preferences.appendChild(saveButton);

    card.appendChild(preferences);

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Open Policy.
   *
   * Shows the demo policy in the same modal the real banner uses for an
   * embedded privacy policy. Escape, the backdrop, and Close all shut it.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_OpenPolicy_Returns}
   *
   * @since 0.65.0
   */
  private openPolicy(): Lib_CookieGateDemo_Runner_OpenPolicy_Returns {
    const shadow: Lib_CookieGateDemo_Runner_OpenPolicy_Shadow = this.shadow();
    const backdrop: Lib_CookieGateDemo_Runner_OpenPolicy_Backdrop = this.element('dialog', {
      'class': 'cg-modal-backdrop',
      'data-cg-theme': this.resolveTheme(),
      'lang': 'en',
      'dir': 'ltr',
      'aria-label': cookieGateDemoCopy['policyTitle'],
    });
    const modal: Lib_CookieGateDemo_Runner_OpenPolicy_Modal = this.element('div', {
      class: 'cg-modal',
      part: 'modal',
    });
    const header: Lib_CookieGateDemo_Runner_OpenPolicy_Header = this.element('div', {
      class: 'cg-modal-header',
      part: 'modal-header',
    });
    const body: Lib_CookieGateDemo_Runner_OpenPolicy_Body = this.element('div', {
      class: 'cg-modal-body cg-modal-plain',
      part: 'modal-body',
    }, cookieGateDemoCopy['policyBody']);
    const closeButton: Lib_CookieGateDemo_Runner_OpenPolicy_CloseButton = this.element('button', {
      type: 'button',
      class: 'cg-btn',
      part: 'button modal-close',
    }, cookieGateDemoContractUi['close_label']);

    this.#policyModalOpen = true;
    this.#policyDialog = backdrop;

    backdrop.addEventListener('cancel', (event) => {
      // Escape closes only the policy.
      event.preventDefault();

      this.closePolicy(backdrop);

      return undefined;
    });

    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        this.closePolicy(backdrop);
      }

      return undefined;
    });

    closeButton.addEventListener('click', () => {
      this.closePolicy(backdrop);

      return undefined;
    });

    header.appendChild(this.element('h2', { class: 'cg-title' }, cookieGateDemoCopy['policyTitle']));
    header.appendChild(closeButton);

    modal.appendChild(header);
    modal.appendChild(body);

    backdrop.appendChild(modal);

    shadow.appendChild(backdrop);

    backdrop.showModal();

    closeButton.focus();

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Close Policy.
   *
   * Closes and removes the policy dialog while the banner stays open, like the
   * real banner's `closeModal`.
   *
   * @param {Lib_CookieGateDemo_Runner_ClosePolicy_Backdrop} backdrop - Backdrop.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_ClosePolicy_Returns}
   *
   * @since 0.65.0
   */
  private closePolicy(backdrop: Lib_CookieGateDemo_Runner_ClosePolicy_Backdrop): Lib_CookieGateDemo_Runner_ClosePolicy_Returns {
    this.#policyModalOpen = false;

    backdrop.close();

    this.shadow().removeChild(backdrop);

    this.#policyDialog = null;

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Dismiss.
   *
   * Hides the banner without a choice. The footer link brings it back, as on a
   * dismissible CookieGate banner.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_Dismiss_Returns}
   *
   * @since 0.65.0
   */
  private dismiss(): Lib_CookieGateDemo_Runner_Dismiss_Returns {
    this.#dismissed = true;
    this.#preferencesOpen = false;
    this.#policyModalOpen = false;

    this.render();

    return undefined;
  }

  /**
   * Lib - Cookie Gate Demo - Open Preferences.
   *
   * Reopens the banner with the preferences panel showing, which the footer
   * "Your Privacy Choices" link calls.
   *
   * @private
   *
   * @returns {Lib_CookieGateDemo_Runner_OpenPreferences_Returns}
   *
   * @since 0.65.0
   */
  private openPreferences(): Lib_CookieGateDemo_Runner_OpenPreferences_Returns {
    this.#dismissed = false;
    this.#preferencesOpen = true;

    this.render();

    return undefined;
  }
}
