import { strictEqual } from 'node:assert/strict';

import { describe, it } from 'vitest';

import { hasWoff2Signature } from '../../lib/woff2.js';

import type {
  Tests_Lib_Woff2_HasWoff2Signature_AcceptsBytesThatStartWithTheWoff2Signature_Bytes,
  Tests_Lib_Woff2_HasWoff2Signature_RejectsBytesWithoutTheWoff2Signature_Samples,
} from '../../types/tests/lib/woff2.test.d.ts';

/**
 * Tests - Lib - Woff2 - Has Woff2 Signature.
 *
 * @since 0.70.0
 */
describe('hasWoff2Signature', async () => {
  it('accepts bytes that start with the woff2 signature', () => {
    const bytes: Tests_Lib_Woff2_HasWoff2Signature_AcceptsBytesThatStartWithTheWoff2Signature_Bytes = new Uint8Array([
      119,
      79,
      70,
      50,
      0,
      1,
    ]);

    strictEqual(hasWoff2Signature(bytes), true);

    return;
  });

  it('rejects bytes without the woff2 signature', () => {
    const samples: Tests_Lib_Woff2_HasWoff2Signature_RejectsBytesWithoutTheWoff2Signature_Samples = [
      new Uint8Array([]),
      new Uint8Array([
        119,
        79,
        70,
      ]),
      new TextEncoder().encode('wOFF0001'),
      new TextEncoder().encode('<html>error</html>'),
    ];

    for (const sample of samples) {
      strictEqual(hasWoff2Signature(sample), false);
    }

    return;
  });

  return;
});
