import { ok, strictEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { CSSGroupingRule, CSSStyleRule, Window } from 'happy-dom';
import postcss from 'postcss';
import postcssNesting from 'postcss-nesting';
import { describe, it } from 'vitest';

import { presetsIndexNames } from '../../../presets/index.js';

import type {
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Browser,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Declarations,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_FooterClass,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Index,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_MatchesSelector,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Property,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Returns,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Rules,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Selector,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Sheet,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Source,
  Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Target,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_CurrentDirectory,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_CurrentFilePath,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_PresetDeclarations,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_PresetPath,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_PresetSource,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_SharedDeclarations,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_SharedPath,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_SharedSource,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StylesRoot,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_PresetDeclarations,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_PresetPath,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_PresetSource,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_SharedDeclarations,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_SharedPath,
  Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_SharedSource,
} from '../../../types/tests/theme/Footer/legal-layout.test.d.ts';

/**
 * Tests - Theme - Footer - Legal Layout - Extract Rule Declarations.
 *
 * Reads the shared selector's top-level declarations. For preset overrides,
 * flattens CSS nesting and matches selectors against the footer in both themes.
 *
 * @param {Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Source}      source        - Source.
 * @param {Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Selector}    selector      - Selector.
 * @param {Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_FooterClass} [footerClass] - Footer class.
 *
 * @returns {Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Returns}
 *
 * @since 0.63.0
 */
async function extractRuleDeclarations(
  source: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Source,
  selector: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Selector,
  footerClass?: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_FooterClass,
): Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Returns {
  const browser: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Browser = new Window();

  try {
    const sheet: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Sheet = new browser.CSSStyleSheet();

    if (footerClass !== undefined) {
      browser.document.body.innerHTML = [
        `<footer class="${footerClass}">`,
        `<div class="${footerClass}-social nova-container"></div>`,
        `<div class="${selector.slice(1)} nova-container">`,
        '<p dir="auto">Copyright</p>',
        '<p class="nova-footer-cookie-preferences"><button type="button">Your Privacy Choices</button><span role="status"></span></p>',
        '</div>',
        '</footer>',
      ].join('');

      // Happy DOM drops native nested style rules when it parses a stylesheet.
      sheet.replaceSync(postcss([postcssNesting()]).process(source, { from: undefined }).css);
    } else {
      sheet.replaceSync(source);
    }

    const target: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Target = browser.document.querySelector(selector);

    ok((footerClass === undefined) || (target !== null), `Missing legal bar for ${selector}`);

    const rules: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Rules = [...sheet.cssRules];
    const declarations: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Declarations = new Map();

    for (const rule of rules) {
      if ((target !== null) && (rule instanceof CSSGroupingRule)) {
        rules.push(...rule.cssRules);
      }

      if ((rule instanceof CSSStyleRule) === false) {
        continue;
      }

      let matchesSelector: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_MatchesSelector = rule.selectorText === selector;

      if (target !== null) {
        matchesSelector = [
          'light',
          'dark',
        ].some((theme) => {
          browser.document.documentElement.setAttribute('data-theme', theme);

          return [...browser.document.querySelectorAll(rule.selectorText)].includes(target);
        });
      }

      if (matchesSelector === true) {
        for (let index: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Index = 0; index < rule.style.length; index += 1) {
          const property: Tests_Theme_Footer_LegalLayout_ExtractRuleDeclarations_Property = rule.style.item(index);

          declarations.set(property, rule.style.getPropertyValue(property));
        }
      }
    }

    return declarations;
  } finally {
    await browser.happyDOM.close();
  }
}

/**
 * Tests - Theme - Footer - Legal Layout - Footer Legal Layout Styles.
 *
 * Guards shared structural layout rules for Launchpad and Commons footer
 * legal bars so Your Privacy Choices aligns cleanly and keeps focus-ring
 * clearance across every preset.
 *
 * @since 0.63.0
 */
describe('Footer legal layout styles', () => {
  const currentFilePath: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_CurrentFilePath = fileURLToPath(import.meta.url);
  const currentDirectory: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_CurrentDirectory = dirname(currentFilePath);
  const stylesRoot: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StylesRoot = resolve(currentDirectory, '../../../styles');

  it('vertically centers Launchpad legal items in shared CSS without preset overrides', async () => {
    const sharedPath: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_SharedPath = resolve(stylesRoot, 'theme/Footer/Launchpad/style.css');
    const sharedSource: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_SharedSource = readFileSync(sharedPath, 'utf-8');
    const sharedDeclarations: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_SharedDeclarations = await extractRuleDeclarations(sharedSource, '.nova-footer-launchpad-legal');

    strictEqual(sharedDeclarations.get('display'), 'flex');
    strictEqual(sharedDeclarations.get('flex-wrap'), 'wrap');
    strictEqual(sharedDeclarations.get('align-items'), 'center');
    strictEqual(sharedDeclarations.get('justify-content'), 'center');
    strictEqual(sharedDeclarations.get('gap'), '0.5rem');

    for (const presetName of presetsIndexNames) {
      const presetPath: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_PresetPath = resolve(stylesRoot, `presets/${presetName}/theme/Footer/Launchpad/style.css`);
      const presetSource: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_PresetSource = readFileSync(presetPath, 'utf-8');
      const presetDeclarations: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_VerticallyCentersLaunchpadLegalItemsInSharedCSSWithoutPresetOverrides_PresetDeclarations = await extractRuleDeclarations(presetSource, '.nova-footer-launchpad-legal', 'nova-footer-launchpad');

      strictEqual(presetDeclarations.has('display'), false, `${presetName} Launchpad should inherit display from shared CSS`);
      strictEqual(presetDeclarations.has('flex-wrap'), false, `${presetName} Launchpad should inherit flex-wrap from shared CSS`);
      strictEqual(presetDeclarations.has('align-items'), false, `${presetName} Launchpad should inherit align-items from shared CSS`);
      strictEqual(presetDeclarations.has('justify-content'), false, `${presetName} Launchpad should inherit justify-content from shared CSS`);
      strictEqual(presetDeclarations.has('gap'), false, `${presetName} Launchpad should inherit gap from shared CSS`);
    }

    return;
  });

  it('stacks Commons legal items with vertical gap in shared CSS without preset overrides', async () => {
    const sharedPath: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_SharedPath = resolve(stylesRoot, 'theme/Footer/Commons/style.css');
    const sharedSource: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_SharedSource = readFileSync(sharedPath, 'utf-8');
    const sharedDeclarations: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_SharedDeclarations = await extractRuleDeclarations(sharedSource, '.nova-footer-commons-legal');

    strictEqual(sharedDeclarations.get('display'), 'flex');
    strictEqual(sharedDeclarations.get('flex-direction'), 'column');
    strictEqual(sharedDeclarations.get('align-items'), 'center');
    strictEqual(sharedDeclarations.get('gap'), '0.5rem');

    for (const presetName of presetsIndexNames) {
      const presetPath: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_PresetPath = resolve(stylesRoot, `presets/${presetName}/theme/Footer/Commons/style.css`);
      const presetSource: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_PresetSource = readFileSync(presetPath, 'utf-8');
      const presetDeclarations: Tests_Theme_Footer_LegalLayout_FooterLegalLayoutStyles_StacksCommonsLegalItemsWithVerticalGapInSharedCSSWithoutPresetOverrides_PresetDeclarations = await extractRuleDeclarations(presetSource, '.nova-footer-commons-legal', 'nova-footer-commons');

      strictEqual(presetDeclarations.has('display'), false, `${presetName} Commons should inherit display from shared CSS`);
      strictEqual(presetDeclarations.has('flex-direction'), false, `${presetName} Commons should inherit flex-direction from shared CSS`);
      strictEqual(presetDeclarations.has('align-items'), false, `${presetName} Commons should inherit align-items from shared CSS`);
      strictEqual(presetDeclarations.has('gap'), false, `${presetName} Commons should inherit gap from shared CSS`);
    }

    return;
  });

  return;
});
