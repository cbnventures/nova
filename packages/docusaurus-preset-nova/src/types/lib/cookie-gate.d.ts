/**
 * Lib - Cookie Gate - Open Cookie Preferences.
 *
 * @since 0.63.0
 */
export type Lib_CookieGate_OpenCookiePreferences_Returns = boolean;

export type Lib_CookieGate_OpenCookiePreferences_Browser = Window & {
  CookieGate?: {
    getState?: () => {
      status: string;
    };
    openPreferences?: () => void;
  };
};
