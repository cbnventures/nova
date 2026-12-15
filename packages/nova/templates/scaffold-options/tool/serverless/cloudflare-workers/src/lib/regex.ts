/**
 * Regex - Cloudflare Account ID Pattern.
 *
 * Matches a Cloudflare account ID, which is 32 hexadecimal characters. Used to
 * check account IDs from the API and from CLOUDFLARE_ACCOUNT_ID before use.
 *
 * @since 0.0.0
 */
export const cloudflareAccountIdPattern = /^[0-9a-fA-F]{32}$/;

/**
 * Regex - Cloudflare Zone ID Pattern.
 *
 * Matches a Cloudflare zone ID, which is 32 hexadecimal characters. Used to
 * check zone IDs from the API before they go into a request path.
 *
 * @since 0.0.0
 */
export const cloudflareZoneIdPattern = /^[0-9a-fA-F]{32}$/;

/**
 * Regex - Control Character Pattern.
 *
 * Matches one C0, DEL, or C1 control (U+0000-U+001F, U+007F-U+009F) a terminal
 * may act on, or one invisible text direction mark (U+061C, U+200E, U+200F,
 * U+202A-U+202E, U+2066-U+2069) that can make printed text read differently.
 *
 * @since 0.0.0
 */
export const controlCharacterPattern = /[\x00-\x1f\x7f-\x9f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/;

/**
 * Regex - DNS Label Pattern.
 *
 * Matches one DNS label (1 to 63 letters, digits, or inner hyphens). Used to
 * check the workers.dev subdomain before it goes into a URL or a message.
 *
 * @since 0.0.0
 */
export const dnsLabelPattern = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;

/**
 * Regex - Line Break Run Pattern.
 *
 * Matches each run of tabs, line feeds, and carriage returns so they can be
 * replaced with one space before the text is printed on one line.
 *
 * @since 0.0.0
 */
export const lineBreakRunPattern = /[\t\n\r]+/;
