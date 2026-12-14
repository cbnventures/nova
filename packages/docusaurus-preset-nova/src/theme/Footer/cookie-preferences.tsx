import { translate } from '@docusaurus/Translate';
import { usePluginData } from '@docusaurus/useGlobalData';
import { useState } from 'react';

import { openCookiePreferences } from '../../lib/cookie-gate.js';

import type {
  Theme_Footer_CookiePreferences_CookiePreferences_Returns,
  Theme_Footer_CookiePreferences_GlobalData,
  Theme_Footer_CookiePreferences_UnavailableState,
} from '../../types/theme/Footer/cookie-preferences.d.ts';

/**
 * Theme - Footer - Cookie Preferences - Cookie Preferences.
 *
 * Announces a failed request in the footer and keeps the button available
 * so visitors can retry when the deferred banner finishes loading.
 *
 * @constructor
 *
 * @returns {ReactNode}
 *
 * @since 0.63.0
 */
function CookiePreferences(): Theme_Footer_CookiePreferences_CookiePreferences_Returns {
  const globalData: Theme_Footer_CookiePreferences_GlobalData = (usePluginData('docusaurus-theme-nova') ?? {}) as Theme_Footer_CookiePreferences_GlobalData;
  const unavailableState: Theme_Footer_CookiePreferences_UnavailableState = useState(false);

  if (globalData['cookieGateEnabled'] !== true) {
    return undefined;
  }

  return (
    <p className="nova-footer-cookie-preferences">
      <button
        type="button"
        onClick={() => {
          unavailableState[1](openCookiePreferences() === false);

          return undefined;
        }}
      >
        {translate({
          id: 'theme.footer.cookiePreferences',
          message: 'Your Privacy Choices',
          description: 'Button to reopen privacy choices',
        })}
      </button>
      <span role="status">
        {(unavailableState[0] === true) && translate({
          id: 'theme.footer.cookiePreferencesUnavailable',
          message: 'Privacy choices are unavailable. Try again later.',
          description: 'Message when privacy choices cannot open',
        })}
      </span>
    </p>
  );
}

export default CookiePreferences;
