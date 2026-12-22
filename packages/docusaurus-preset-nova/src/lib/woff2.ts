import type {
  Lib_Woff2_HasWoff2Signature_Bytes,
  Lib_Woff2_HasWoff2Signature_FileSignature,
  Lib_Woff2_HasWoff2Signature_Returns,
  Lib_Woff2_Signature,
} from '../types/lib/woff2.d.ts';

/**
 * Lib - Woff2 - Signature.
 *
 * The four bytes every WOFF2 font file starts with, read as text.
 * An error page or another file type does not start with them.
 *
 * @since 0.70.0
 */
const signature: Lib_Woff2_Signature = 'wOF2';

/**
 * Lib - Woff2 - Has Woff2 Signature.
 *
 * Reports whether the bytes start with the WOFF2 signature, so the preset
 * never caches or serves a file that is not a WOFF2 font.
 *
 * @param {Lib_Woff2_HasWoff2Signature_Bytes} bytes - Bytes.
 *
 * @returns {Lib_Woff2_HasWoff2Signature_Returns}
 *
 * @since 0.70.0
 */
export function hasWoff2Signature(bytes: Lib_Woff2_HasWoff2Signature_Bytes): Lib_Woff2_HasWoff2Signature_Returns {
  const fileSignature: Lib_Woff2_HasWoff2Signature_FileSignature = new TextDecoder().decode(bytes.subarray(0, signature.length));

  return fileSignature === signature;
}
