/**
 * Lib - Cookie Gate Demo Contract.
 *
 * Emulates cbnventures/cookiegate (`banner-script.ts`, `en.json`, `schema.ts`) as of
 * 2026-12-15; its `applyLayout()` host attributes ship in CookieGate 1.1.0.
 * Update by hand when CookieGate changes. Nova owns the sample tags.
 *
 * @since 0.65.0
 */

import type {
  Lib_CookieGateDemoContract_Banner,
  Lib_CookieGateDemoContract_Classes,
  Lib_CookieGateDemoContract_Defaults,
  Lib_CookieGateDemoContract_Designs,
  Lib_CookieGateDemoContract_HostAttributes,
  Lib_CookieGateDemoContract_Parts,
  Lib_CookieGateDemoContract_Positions,
  Lib_CookieGateDemoContract_Styles,
  Lib_CookieGateDemoContract_Tags,
  Lib_CookieGateDemoContract_Ui,
  Lib_CookieGateDemoContract_Variables,
} from '../types/lib/cookie-gate-demo-contract.d.ts';

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Parts.
 *
 * Every `part` name `banner-script.ts` sets, in source order. Presets style the
 * banner through these with `[id="cookiegate-root"]::part(...)`.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractParts: Lib_CookieGateDemoContract_Parts = [
  'root',
  'card',
  'header',
  'title',
  'location',
  'description',
  'links',
  'actions',
  'button',
  'button-reject',
  'button-accept',
  'button-preferences',
  'preferences',
  'tag',
  'toggle',
  'button-save',
  'mask',
  'modal',
  'modal-header',
  'modal-body',
  'modal-close',
];

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Classes.
 *
 * Every class `banner-script.ts` sets. Entries ending in a dash are prefixes the
 * banner completes with the design, position, or theme name.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractClasses: Lib_CookieGateDemoContract_Classes = [
  'cg-theme-',
  'cg-link',
  'cg-wrap',
  'cg-design-',
  'cg-pos-',
  'cg-card',
  'cg-main',
  'cg-copy',
  'cg-header',
  'cg-title',
  'cg-location',
  'cg-desc',
  'cg-meta',
  'cg-links',
  'cg-actions',
  'cg-btn',
  'cg-btn-equal',
  'cg-btn-prefs',
  'cg-prefs',
  'cg-tag',
  'cg-tag-disabled',
  'cg-tag-label',
  'cg-tag-desc',
  'cg-toggle',
  'cg-mask',
  'cg-modal-backdrop',
  'cg-modal',
  'cg-modal-header',
  'cg-modal-body',
  'cg-modal-plain',
];

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Variables.
 *
 * The public `--cg-*` custom properties `banner-script.ts` reads and a host page can
 * set. They inherit into the shadow root, which is how preset styles reach the banner.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractVariables: Lib_CookieGateDemoContract_Variables = [
  '--cg-bg',
  '--cg-surface',
  '--cg-fg',
  '--cg-muted',
  '--cg-accent',
  '--cg-accent-fg',
  '--cg-border',
  '--cg-radius',
  '--cg-shadow',
  '--cg-font',
  '--cg-mask-bg',
  '--cg-glass-bg',
  '--cg-btn-bg',
  '--cg-btn-hover',
  '--cg-btn-border',
  '--cg-focus',
  '--cg-center-max-width',
];

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Defaults.
 *
 * The banner settings `schema.ts` applies when a banner sets nothing else (the
 * `strict` preset).
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractDefaults: Lib_CookieGateDemoContract_Defaults = {
  design: 'docs-native',
  position: 'bottom-right',
  theme: 'auto',
  preset: 'strict',
  rejectAll: 'always',
  dismissible: true,
  honorGpc: true,
  showLocation: false,
};

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Designs.
 *
 * The banner designs CookieGate accepts, in the order of `VALID_DESIGNS` in
 * `banner-script.ts` (the same values `schema.ts` allows).
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractDesigns: Lib_CookieGateDemoContract_Designs = [
  'minimal-bar',
  'floating-card',
  'frosted-glass',
  'docs-native',
];

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Positions.
 *
 * The banner positions CookieGate accepts, in the order of `VALID_POSITIONS` in
 * `banner-script.ts` (the same values `schema.ts` allows).
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractPositions: Lib_CookieGateDemoContract_Positions = [
  'bottom-bar',
  'bottom-left',
  'bottom-right',
  'center',
];

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Host Attributes.
 *
 * The attributes `applyLayout()` in `banner-script.ts` sets on the
 * `#cookiegate-root` host, which preset styles use to pick a look per design.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractHostAttributes: Lib_CookieGateDemoContract_HostAttributes = {
  design: 'data-cg-design',
  position: 'data-cg-position',
};

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract UI.
 *
 * The `ui` labels from `en.json`: the banner chrome, such as the policy link, the
 * Dismiss and Close buttons, and the Global Privacy Control notice.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractUi: Lib_CookieGateDemoContract_Ui = {
  privacy_policy_link: 'Privacy Policy',
  terms_link: 'Terms',
  dismiss_label: 'Dismiss',
  close_label: 'Close',
  location_prefix: 'Location',
  policy_version_prefix: 'Policy version',
  gpc_notice: 'Tracking off (Global Privacy Control)',
  blocked_notice: 'Tracking off on this page',
  required_label: 'Required',
  last_updated_prefix: 'Last updated',
  privacy_modal_aria_label: 'Privacy choices',
};

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Banner.
 *
 * The `banner` copy from `en.json`: the title, description, and the equal-weight
 * button labels.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractBanner: Lib_CookieGateDemoContract_Banner = {
  title: 'Your privacy choices',
  description: 'Review which optional cookies and similar technologies are active. You can reject all or change individual settings.',
  accept_all_label: 'Accept all',
  reject_all_label: 'Reject all',
  preferences_label: 'Preferences',
  save_label: 'Save preferences',
};

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Tags.
 *
 * Optional categories the demo banner shows, in order. Nova owns these sample tags
 * instead of emulating `en.json` `tags`, so they name no analytics vendor.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractTags: Lib_CookieGateDemoContract_Tags = [
  {
    key: 'sample_analytics',
    label: 'Sample analytics',
    description: 'Measures page visits on this site. Demo only.',
  },
  {
    key: 'sample_session_insights',
    label: 'Sample session insights',
    description: 'Shows how visitors use each page. Demo only.',
  },
];

/**
 * Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract Styles.
 *
 * The built-in stylesheet from `buildStyles()` in `banner-script.ts`, one entry per
 * line, joined with a newline when rendered.
 *
 * @since 0.65.0
 */
export const cookieGateDemoContractStyles: Lib_CookieGateDemoContract_Styles = [
  '@layer cg-base {',
  ':host, :host([data-cg-theme="light"]), .cg-theme-light { --_cg-bg: #ffffff; --_cg-surface: #f8fafc; --_cg-fg: #0f172a; --_cg-muted: #475569; --_cg-accent: #2563eb; --_cg-accent-fg: #ffffff; --_cg-border: #cbd5e1; --_cg-radius: 12px; --_cg-shadow: 0 14px 36px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06); --_cg-font: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; --_cg-mask-bg: rgba(15, 23, 42, 0.56); --_cg-btn-bg: #f1f5f9; --_cg-btn-hover: #e2e8f0; --_cg-btn-border: #94a3b8; --_cg-link: #1d4ed8; --_cg-focus: #2563eb; --_cg-glass-bg: rgba(255, 255, 255, 0.84); --_cg-badge-bg: #eff6ff; --_cg-badge-fg: #1e40af; --_cg-badge-border: #bfdbfe; --_cg-toggle-bg: #cbd5e1; --_cg-toggle-knob: #ffffff; }',
  ':host([data-cg-theme="dark"]), .cg-theme-dark { --_cg-bg: #0f172a; --_cg-surface: #1e293b; --_cg-fg: #f8fafc; --_cg-muted: #cbd5e1; --_cg-accent: #60a5fa; --_cg-accent-fg: #0f172a; --_cg-border: #334155; --_cg-radius: 12px; --_cg-shadow: 0 18px 42px rgba(2, 6, 23, 0.62), 0 2px 8px rgba(2, 6, 23, 0.4); --_cg-font: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; --_cg-mask-bg: rgba(2, 6, 23, 0.72); --_cg-btn-bg: #1e293b; --_cg-btn-hover: #334155; --_cg-btn-border: #64748b; --_cg-link: #93c5fd; --_cg-focus: #60a5fa; --_cg-glass-bg: rgba(15, 23, 42, 0.84); --_cg-badge-bg: rgba(59, 130, 246, 0.16); --_cg-badge-fg: #bfdbfe; --_cg-badge-border: rgba(96, 165, 250, 0.35); --_cg-toggle-bg: #475569; --_cg-toggle-knob: #f8fafc; }',
  '[hidden] { display: none !important; }',
  '*, *::before, *::after { box-sizing: border-box; }',
  '.cg-wrap { position: fixed; z-index: 2147483647; left: 0; right: 0; bottom: 0; padding: 14px; max-width: 100%; font-family: var(--cg-font, var(--_cg-font)); color: var(--cg-fg, var(--_cg-fg)); -webkit-font-smoothing: antialiased; }',
  '.cg-wrap.cg-pos-bottom-left { right: auto; max-width: min(440px, 100%); }',
  '.cg-wrap.cg-pos-bottom-right { left: auto; max-width: min(440px, 100%); }',
  '.cg-wrap.cg-design-minimal-bar { left: 0; right: 0; max-width: 100%; padding: 0; }',
  '.cg-wrap.cg-pos-center { top: 0; right: 0; bottom: 0; left: 0; inset: 0; display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; place-items: safe center; padding: 16px; max-width: 100%; overflow-y: auto; overscroll-behavior: contain; background: var(--cg-mask-bg, var(--_cg-mask-bg)); }',
  '.cg-mask .cg-wrap.cg-pos-center { background: transparent; }',
  '.cg-wrap.cg-pos-center .cg-card { min-width: 0; width: min(100%, var(--cg-center-max-width, 576px)); max-width: var(--cg-center-max-width, 576px); max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px); }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-card { border: 1px solid var(--cg-border, var(--_cg-border)); border-radius: var(--cg-radius, var(--_cg-radius)); padding: 18px 20px; box-shadow: var(--cg-shadow, var(--_cg-shadow)); }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-main { display: block; }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-header { justify-content: space-between; }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-desc, .cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-meta { margin-bottom: 10px; }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-links { margin-bottom: 14px; }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-actions { flex-wrap: wrap; }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-btn.cg-btn-equal { flex: 1 1 130px; }',
  '.cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-btn-prefs { flex: 1 0 100%; }',
  '.cg-card { width: 100%; max-width: 960px; max-height: calc(100vh - 24px); max-height: calc(100dvh - 24px); overflow-y: auto; margin: 0 auto; background: var(--cg-bg, var(--_cg-bg)); border: 1px solid var(--cg-border, var(--_cg-border)); border-radius: var(--cg-radius, var(--_cg-radius)); padding: 18px 20px; box-shadow: var(--cg-shadow, var(--_cg-shadow)); }',
  '.cg-design-minimal-bar .cg-card { max-width: 100%; border-radius: 0; border-left: 0; border-right: 0; border-bottom: 0; border-top: 1px solid var(--cg-border, var(--_cg-border)); padding: 14px 24px; box-shadow: 0 -4px 20px rgba(15, 23, 42, 0.08); }',
  '.cg-design-minimal-bar .cg-main { display: flex; align-items: center; justify-content: space-between; gap: 18px; max-width: 1120px; margin: 0 auto; }',
  '.cg-design-minimal-bar .cg-header { justify-content: flex-start; }',
  '.cg-design-minimal-bar .cg-copy { flex: 1 1 auto; min-width: 0; }',
  '.cg-design-minimal-bar .cg-desc, .cg-design-minimal-bar .cg-meta, .cg-design-minimal-bar .cg-links { margin-bottom: 4px; }',
  '.cg-design-minimal-bar .cg-actions { flex: 0 0 auto; flex-wrap: nowrap; }',
  '.cg-design-minimal-bar .cg-btn.cg-btn-equal { flex: 0 0 auto; min-width: 112px; }',
  '.cg-design-minimal-bar .cg-btn-prefs { flex: 0 0 auto; }',
  '.cg-design-minimal-bar .cg-prefs { max-width: 1120px; margin: 0 auto; margin-top: 12px; }',
  '.cg-design-floating-card .cg-card { border-radius: var(--cg-radius, 16px); padding: 20px; }',
  '.cg-design-frosted-glass .cg-card { background: var(--cg-glass-bg, var(--_cg-glass-bg)); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); border-radius: var(--cg-radius, 18px); padding: 20px; }',
  '.cg-design-frosted-glass .cg-btn { border-radius: 9999px; }',
  '.cg-design-docs-native .cg-card { border-radius: var(--cg-radius, 10px); border: 1px solid var(--cg-border, var(--_cg-border)); border-top: 3px solid var(--cg-accent, var(--_cg-accent)); padding: 18px; box-shadow: var(--cg-shadow, 0 6px 20px rgba(15, 23, 42, 0.1)); }',
  '.cg-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin: 0 0 6px; }',
  '.cg-title { margin: 0; font-size: 16px; font-weight: 700; letter-spacing: -0.01em; line-height: 1.3; color: var(--cg-fg, var(--_cg-fg)); }',
  '.cg-location { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: 600; letter-spacing: 0.02em; background: var(--cg-surface, var(--_cg-surface)); color: var(--cg-accent, var(--_cg-badge-fg)); border: 1px solid var(--cg-border, var(--_cg-border)); }',
  '.cg-desc { margin: 0 0 10px; font-size: 14px; line-height: 1.55; color: var(--cg-muted, var(--_cg-muted)); }',
  '.cg-meta { margin: 0 0 10px; font-size: 12px; line-height: 1.4; color: var(--cg-muted, var(--_cg-muted)); }',
  '.cg-links { display: flex; flex-wrap: wrap; gap: 14px; margin: 0 0 14px; font-size: 13px; }',
  '.cg-link { background: none; border: 0; padding: 0; font: inherit; font-weight: 500; color: var(--cg-accent, var(--_cg-link)); text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }',
  '.cg-link:focus-visible, .cg-btn:focus-visible, .cg-toggle:focus-visible { outline: 3px solid var(--cg-focus, var(--cg-accent, var(--_cg-focus))); outline-offset: 2px; }',
  '.cg-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
  '.cg-btn { appearance: none; cursor: pointer; font-family: inherit; font-size: 14px; font-weight: 600; line-height: 1.25; padding: 0.65rem 1rem; border-radius: 8px; border: 1px solid var(--cg-btn-border, var(--_cg-btn-border)); background: var(--cg-btn-bg, var(--_cg-btn-bg)); color: var(--cg-fg, var(--_cg-fg)); min-height: 40px; text-align: center; transition: background-color 0.15s ease, border-color 0.15s ease; }',
  '.cg-btn.cg-btn-equal { flex: 1 1 130px; font-weight: 600; border: 1px solid var(--cg-btn-border, var(--_cg-btn-border)); background: var(--cg-btn-bg, var(--_cg-btn-bg)); color: var(--cg-fg, var(--_cg-fg)); }',
  '.cg-btn-prefs { flex: 1 0 100%; }',
  '.cg-btn:disabled { cursor: not-allowed; opacity: 0.6; }',
  '.cg-btn:enabled:hover { background: var(--cg-btn-hover, var(--_cg-btn-hover)); border-color: var(--cg-accent, var(--_cg-btn-border)); }',
  '.cg-prefs { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--cg-border, var(--_cg-border)); display: flex; flex-direction: column; gap: 10px; }',
  '.cg-tag { display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 12px 14px; border: 1px solid var(--cg-border, var(--_cg-border)); border-radius: 10px; background: var(--cg-surface, var(--_cg-surface)); cursor: pointer; }',
  '.cg-tag.cg-tag-disabled, .cg-tag:has(.cg-toggle:disabled) { cursor: not-allowed; opacity: 0.65; }',
  '.cg-tag-label { font-size: 14px; font-weight: 600; color: var(--cg-fg, var(--_cg-fg)); margin: 0 0 2px; }',
  '.cg-tag-desc { font-size: 13px; line-height: 1.45; color: var(--cg-muted, var(--_cg-muted)); margin: 0; }',
  '.cg-toggle { appearance: none; -webkit-appearance: none; position: relative; width: 42px; height: 24px; border-radius: 9999px; background: var(--_cg-toggle-bg); border: 1px solid var(--cg-border, var(--_cg-border)); flex: none; cursor: pointer; accent-color: var(--cg-focus); transition: background-color 0.16s ease, border-color 0.16s ease; }',
  '.cg-toggle::after { content: ""; position: absolute; top: 2px; inset-inline-start: 2px; width: 18px; height: 18px; border-radius: 9999px; background: var(--_cg-toggle-knob); box-shadow: 0 1px 3px rgba(15, 23, 42, 0.25); transition: transform 0.16s ease; }',
  '.cg-toggle:checked { background: var(--cg-accent, var(--_cg-accent)); border-color: var(--cg-accent, var(--_cg-accent)); }',
  '.cg-toggle:checked::after { transform: translateX(18px); background: var(--cg-accent-fg, var(--_cg-accent-fg)); }',
  '[dir="rtl"] .cg-toggle:checked::after { transform: translateX(-18px); }',
  '.cg-toggle:disabled { cursor: not-allowed; }',
  '.cg-mask, .cg-modal-backdrop { position: fixed; inset: 0; margin: 0; width: 100%; height: 100%; max-width: none; max-height: none; border: 0; background: transparent; padding: 0; color: var(--cg-fg, var(--_cg-fg)); overflow: hidden; overscroll-behavior: contain; }',
  '.cg-mask::backdrop { background: var(--cg-mask-bg, var(--_cg-mask-bg)); } .cg-modal-body { overflow-wrap: anywhere; } .cg-card, .cg-modal { overscroll-behavior: contain; }',
  '.cg-modal-backdrop { position: fixed; inset: 0; z-index: 2147483647; background: var(--cg-mask-bg, var(--_cg-mask-bg)); display: flex; align-items: center; justify-content: center; padding: 16px; }',
  '.cg-modal-backdrop::backdrop { background: transparent; }',
  '.cg-modal { width: 100%; max-width: 620px; max-height: 82vh; display: flex; flex-direction: column; overflow: hidden; background: var(--cg-bg, var(--_cg-bg)); color: var(--cg-fg, var(--_cg-fg)); border: 1px solid var(--cg-border, var(--_cg-border)); border-radius: var(--cg-radius, 14px); padding: 20px 22px; box-shadow: var(--cg-shadow, var(--_cg-shadow)); font-family: var(--cg-font, var(--_cg-font)); }',
  '.cg-modal-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex: 0 0 auto; padding-bottom: 12px; border-bottom: 1px solid var(--cg-border, var(--_cg-border)); }',
  '.cg-modal-header .cg-title { margin: 0; font-size: 18px; }',
  '.cg-modal-body { overflow-y: auto; flex: 1 1 auto; font-size: 14px; line-height: 1.65; color: var(--cg-muted, var(--_cg-muted)); margin-top: 12px; padding-inline-end: 4px; }',
  '.cg-modal-body p { margin: 0 0 10px; }',
  '.cg-modal-body ul { margin: 0 0 12px; padding-inline-start: 20px; }',
  '.cg-modal-body li { margin: 0 0 4px; }',
  '.cg-modal-body strong { color: var(--cg-fg, var(--_cg-fg)); }',
  '.cg-modal-body.cg-modal-plain { white-space: pre-wrap; }',
  '.cg-modal-body h1, .cg-modal-body h2, .cg-modal-body h3, .cg-modal-body h4, .cg-modal-body h5, .cg-modal-body h6 { color: var(--cg-fg, var(--_cg-fg)); margin: 16px 0 6px; line-height: 1.3; }',
  '.cg-modal-body h1 { font-size: 18px; } .cg-modal-body h2 { font-size: 17px; } .cg-modal-body h3 { font-size: 16px; } .cg-modal-body h4 { font-size: 15px; } .cg-modal-body h5 { font-size: 14px; } .cg-modal-body h6 { font-size: 13px; }',
  '@media (max-width: 640px) { .cg-wrap { left: 0; right: 0; max-width: 100%; padding: 8px; } .cg-wrap.cg-pos-bottom-left, .cg-wrap.cg-pos-bottom-right { left: 0; right: 0; max-width: 100%; } .cg-wrap.cg-design-minimal-bar { padding: 0; } .cg-wrap.cg-pos-center { padding: 12px; } .cg-wrap.cg-pos-center .cg-card { max-height: calc(100vh - 24px); max-height: calc(100dvh - 24px); } .cg-wrap .cg-card { padding: 12px; } .cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-card { padding: 12px; } .cg-design-minimal-bar .cg-main { flex-direction: column; align-items: stretch; gap: 10px; } .cg-actions, .cg-design-minimal-bar .cg-actions { flex-direction: column; align-items: stretch; flex-wrap: wrap; } .cg-btn { width: 100%; } .cg-modal-header .cg-btn { width: auto; flex: 0 0 auto; } .cg-btn.cg-btn-equal, .cg-btn-prefs, .cg-design-minimal-bar .cg-btn.cg-btn-equal, .cg-design-minimal-bar .cg-btn-prefs { flex: none; min-width: 0; } .cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-btn.cg-btn-equal, .cg-wrap.cg-pos-center.cg-design-minimal-bar .cg-btn-prefs { flex: none; min-width: 0; } }',
  '}',
];
