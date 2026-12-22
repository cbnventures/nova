import { strictEqual } from 'node:assert/strict';

import { describe, it } from 'vitest';

import { buildGoogleFontsUrl } from '../../lib/google-fonts-url.js';

import type {
  Tests_Lib_GoogleFontsUrl_BuildGoogleFontsUrl_JoinsTheWordsOfAFamilyNameWithPlusSigns_Result,
  Tests_Lib_GoogleFontsUrl_BuildGoogleFontsUrl_PercentEncodesCharactersThatWouldChangeTheQuery_Result,
} from '../../types/tests/lib/google-fonts-url.test.d.ts';

/**
 * Tests - Lib - Google Fonts URL - Build Google Fonts URL.
 *
 * @since 0.70.0
 */
describe('buildGoogleFontsUrl', async () => {
  it('joins the words of a family name with plus signs', () => {
    const result: Tests_Lib_GoogleFontsUrl_BuildGoogleFontsUrl_JoinsTheWordsOfAFamilyNameWithPlusSigns_Result = buildGoogleFontsUrl([{
      name: 'Plus Jakarta Sans',
      axis: 'wght@400;700',
    }], 'block');

    strictEqual(result, 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700&display=block');

    return;
  });

  it('percent-encodes characters that would change the query', () => {
    const result: Tests_Lib_GoogleFontsUrl_BuildGoogleFontsUrl_PercentEncodesCharactersThatWouldChangeTheQuery_Result = buildGoogleFontsUrl([{
      name: 'Inter&display=swap#x',
      axis: 'wght@400',
    }], 'block');

    strictEqual(result, 'https://fonts.googleapis.com/css2?family=Inter%26display%3Dswap%23x:wght@400&display=block');

    return;
  });

  return;
});
