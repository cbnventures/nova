import { LIB_REGEX_CHARACTER_SPACE } from './regex.js';

import type {
  Lib_GoogleFontsUrl_BaseUrl,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_BuildFamilyPart,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_BuildFamilyPart_EncodedName,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_BuildFamilyPart_Returns,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Display,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_DisplayPart,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Families,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Family,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_FamilyParts,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Query,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Returns,
  Lib_GoogleFontsUrl_BuildGoogleFontsUrl_SpacePattern,
} from '../types/lib/google-fonts-url.d.ts';

/**
 * Lib - Google Fonts URL - Base URL.
 *
 * Base endpoint for the Google Fonts CSS API version two, used as the
 * origin for every generated stylesheet URL.
 *
 * @since 0.21.0
 */
const baseUrl: Lib_GoogleFontsUrl_BaseUrl = 'https://fonts.googleapis.com/css2';

/**
 * Lib - Google Fonts URL - Build Google Fonts URL.
 *
 * Constructs a Google Fonts CSS API URL from a list of `{name, axis}` pairs,
 * percent-encoding family names (spaces become `+`) and appending a
 * `display=<display>` query parameter for the font-display strategy.
 *
 * @param {Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Families} families - Families.
 * @param {Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Display}  display  - Display.
 *
 * @returns {Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Returns}
 *
 * @since 0.17.0
 */
export function buildGoogleFontsUrl(families: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Families, display: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Display): Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Returns {
  const spacePattern: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_SpacePattern = new RegExp(LIB_REGEX_CHARACTER_SPACE.source, 'g');

  /**
   * Lib - Google Fonts URL - Build Google Fonts URL - Build Family Part.
   *
   * Builds a single `family=<name>:<axis>` query segment for one font
   * family, percent-encoding each word of the family name and joining the
   * words with `+`.
   *
   * @param {Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Family} family - Family.
   *
   * @private
   *
   * @returns {Lib_GoogleFontsUrl_BuildGoogleFontsUrl_BuildFamilyPart_Returns}
   *
   * @since 0.21.0
   */
  const buildFamilyPart: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_BuildFamilyPart = (family: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Family): Lib_GoogleFontsUrl_BuildGoogleFontsUrl_BuildFamilyPart_Returns => {
    const encodedName: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_BuildFamilyPart_EncodedName = family['name'].split(spacePattern).map((word) => encodeURIComponent(word)).join('+');

    return `family=${encodedName}:${family['axis']}`;
  };

  const familyParts: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_FamilyParts = families.map(buildFamilyPart);

  const query: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_Query = familyParts.join('&');

  const displayPart: Lib_GoogleFontsUrl_BuildGoogleFontsUrl_DisplayPart = `display=${display}`;

  return `${baseUrl}?${query}&${displayPart}`;
}
