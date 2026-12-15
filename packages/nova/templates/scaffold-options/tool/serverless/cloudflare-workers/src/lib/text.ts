import { controlCharacterPattern, lineBreakRunPattern } from './regex.js';

import type {
  Lib_Text_RemoveControlCharacters_Returns,
  Lib_Text_RemoveControlCharacters_Spaced,
  Lib_Text_RemoveControlCharacters_Text,
} from '../types/lib/text.d.ts';

/**
 * Text - Remove Control Characters.
 *
 * Turns each run of tabs and line breaks into one space, then drops control
 * and text direction characters (such as terminal escape codes) from
 * text that comes from the Cloudflare API before it is printed or shown in a prompt.
 *
 * @param {Lib_Text_RemoveControlCharacters_Text} text - Text.
 *
 * @returns {Lib_Text_RemoveControlCharacters_Returns}
 *
 * @since 0.0.0
 */
function removeControlCharacters(text: Lib_Text_RemoveControlCharacters_Text): Lib_Text_RemoveControlCharacters_Returns {
  const spaced: Lib_Text_RemoveControlCharacters_Spaced = text.replace(new RegExp(lineBreakRunPattern.source, 'g'), ' ');

  return Array.from(spaced).filter((character) => controlCharacterPattern.test(character) === false).join('').trim();
}

export {
  removeControlCharacters,
};
