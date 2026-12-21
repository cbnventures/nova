import { deepStrictEqual, strictEqual } from 'node:assert/strict';

import { describe, it } from 'vitest';

import {
  cookieGateDemoContractDesigns,
  cookieGateDemoContractHostAttributes,
  cookieGateDemoContractPositions,
  cookieGateDemoContractStyles,
  cookieGateDemoContractTags,
  cookieGateDemoContractVariables,
} from '../../lib/cookie-gate-demo-contract.js';
import { LIB_REGEX_COOKIE_GATE_STYLES_VARIABLE } from '../../lib/regex.js';

import type {
  Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_MirrorsEveryCookieGateDesignAndPositionWithItsLayoutRules_DesignRules,
  Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_MirrorsEveryCookieGateDesignAndPositionWithItsLayoutRules_PositionRules,
  Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_ReadsEveryPublicContractVariableInTheDemoStylesheet_Variables,
  Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_ShowsSampleUnbrandedTagsInsteadOfRealAnalyticsVendors_Brands,
  Tests_Lib_CookieGateDemoContract_Sorted_Returns,
  Tests_Lib_CookieGateDemoContract_Sorted_Values,
} from '../../types/tests/lib/cookie-gate-demo-contract.test.d.ts';

/**
 * Tests - Lib - Cookie Gate Demo Contract - Sorted.
 *
 * Returns a sorted copy without duplicates so sets compare in a stable order.
 *
 * @param {Tests_Lib_CookieGateDemoContract_Sorted_Values} values - Values.
 *
 * @returns {Tests_Lib_CookieGateDemoContract_Sorted_Returns}
 *
 * @since 0.65.0
 */
function sorted(values: Tests_Lib_CookieGateDemoContract_Sorted_Values): Tests_Lib_CookieGateDemoContract_Sorted_Returns {
  return [...new Set(values)].sort();
}

/**
 * Tests - Lib - Cookie Gate Demo Contract - Cookie Gate Demo Contract.
 *
 * @since 0.65.0
 */
describe('cookie gate demo contract', () => {
  it('shows sample unbranded tags instead of real analytics vendors', () => {
    deepStrictEqual(cookieGateDemoContractTags, [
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
    ]);

    const brands: Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_ShowsSampleUnbrandedTagsInsteadOfRealAnalyticsVendors_Brands = [
      'google',
      'microsoft',
      'clarity',
      'meta',
      'facebook',
      'pixel',
      'hotjar',
      'mixpanel',
      'matomo',
      'plausible',
    ];

    for (const tag of cookieGateDemoContractTags) {
      for (const brand of brands) {
        strictEqual(`${tag['key']} ${tag['label']} ${tag['description']}`.toLowerCase().includes(brand), false, `${tag['key']} names ${brand}`);
      }
    }

    return;
  });

  it('reads every public contract variable in the demo stylesheet', () => {
    const variables: Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_ReadsEveryPublicContractVariableInTheDemoStylesheet_Variables = [...cookieGateDemoContractStyles.join('\n').matchAll(new RegExp(LIB_REGEX_COOKIE_GATE_STYLES_VARIABLE.source, 'g'))].map((match) => match[0]);

    deepStrictEqual(sorted(variables), sorted(cookieGateDemoContractVariables));

    return;
  });

  it('mirrors every CookieGate design and position with its layout rules', () => {
    // Same values, in the same order, as `VALID_DESIGNS` and `VALID_POSITIONS` in CookieGate's `banner-script.ts`.
    deepStrictEqual(cookieGateDemoContractDesigns, [
      'minimal-bar',
      'floating-card',
      'frosted-glass',
      'docs-native',
    ]);
    deepStrictEqual(cookieGateDemoContractPositions, [
      'bottom-bar',
      'bottom-left',
      'bottom-right',
      'center',
    ]);

    // The host attributes CookieGate's `applyLayout()` sets, which preset styles select on.
    deepStrictEqual(cookieGateDemoContractHostAttributes, {
      design: 'data-cg-design',
      position: 'data-cg-position',
    });

    const designRules: Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_MirrorsEveryCookieGateDesignAndPositionWithItsLayoutRules_DesignRules = {
      'minimal-bar': '.cg-design-minimal-bar .cg-card { max-width: 100%; border-radius: 0;',
      'floating-card': '.cg-design-floating-card .cg-card { border-radius: var(--cg-radius, 16px); padding: 20px; }',
      'frosted-glass': '.cg-design-frosted-glass .cg-card { background: var(--cg-glass-bg, var(--_cg-glass-bg)); -webkit-backdrop-filter: blur(12px);',
      'docs-native': '.cg-design-docs-native .cg-card { border-radius: var(--cg-radius, 10px);',
    };

    // CookieGate has no own `bottom-bar` rule: the base `.cg-wrap` rule already spans the full width.
    const positionRules: Tests_Lib_CookieGateDemoContract_CookieGateDemoContract_MirrorsEveryCookieGateDesignAndPositionWithItsLayoutRules_PositionRules = {
      'bottom-bar': '.cg-wrap { position: fixed; z-index: 2147483647; left: 0; right: 0; bottom: 0;',
      'bottom-left': '.cg-wrap.cg-pos-bottom-left { right: auto; max-width: min(440px, 100%); }',
      'bottom-right': '.cg-wrap.cg-pos-bottom-right { left: auto; max-width: min(440px, 100%); }',
      'center': '.cg-wrap.cg-pos-center { top: 0; right: 0; bottom: 0; left: 0;',
    };

    deepStrictEqual(Object.keys(designRules).sort(), [...cookieGateDemoContractDesigns].sort());
    deepStrictEqual(Object.keys(positionRules).sort(), [...cookieGateDemoContractPositions].sort());

    for (const rule of [
      ...Object.entries(designRules),
      ...Object.entries(positionRules),
    ]) {
      strictEqual(cookieGateDemoContractStyles.some((line) => line.startsWith(rule[1])), true, `${rule[0]} has no layout rule`);
    }

    strictEqual(cookieGateDemoContractStyles.some((line) => line.includes('cg-pos-bottom-bar')), false);
    strictEqual(cookieGateDemoContractStyles.some((line) => line.startsWith('.cg-wrap.cg-design-minimal-bar { left: 0; right: 0; max-width: 100%; padding: 0; }')), true);
    strictEqual(cookieGateDemoContractStyles.some((line) => line === '.cg-mask .cg-wrap.cg-pos-center { background: transparent; }'), true);
    strictEqual(cookieGateDemoContractStyles.some((line) => line.startsWith('.cg-wrap.cg-pos-center .cg-card {')), true);
    strictEqual(cookieGateDemoContractVariables.includes('--cg-center-max-width'), true);

    return;
  });

  return;
});
