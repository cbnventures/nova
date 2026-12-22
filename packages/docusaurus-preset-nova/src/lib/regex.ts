/**
 * Lib - Regex - Character Space.
 *
 * Matches a single space character. Used by the Google Fonts URL builder to replace
 * spaces in font family names with plus signs.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_CHARACTER_SPACE = / /;

/**
 * Lib - Regex - Google Fonts Subset Font Face.
 *
 * Matches one `@font-face` rule in a Google Fonts stylesheet together with
 * the subset comment Google writes above it, such as `latin`. Captures the
 * subset name and the rule's declarations.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_SUBSET_FONT_FACE = /\/\*\s*([^*]+?)\s*\*\/\s*@font-face\s*\{([^}]*)\}/;

/**
 * Lib - Regex - Google Fonts Font Family.
 *
 * Captures the quoted family name of a Google Fonts `@font-face` rule,
 * such as `Plus Jakarta Sans`. Only letters, digits, spaces, underscores,
 * and hyphens match, so the name is safe to write into a stylesheet.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_FONT_FAMILY = /font-family:\s*'([A-Za-z0-9 _-]+)'/;

/**
 * Lib - Regex - Google Fonts Font Style.
 *
 * Captures the `font-style` keyword of a Google Fonts `@font-face` rule,
 * either `normal` or `italic`.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_FONT_STYLE = /font-style:\s*(normal|italic)\s*;/;

/**
 * Lib - Regex - Google Fonts Font Weight.
 *
 * Captures the numeric `font-weight` of a Google Fonts `@font-face` rule,
 * such as `400` or `700`.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_FONT_WEIGHT = /font-weight:\s*(\d+)\s*;/;

/**
 * Lib - Regex - Google Fonts Font Display.
 *
 * Captures the `font-display` keyword of a Google Fonts `@font-face` rule,
 * such as `block` or `swap`.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_FONT_DISPLAY = /font-display:\s*(auto|block|swap|fallback|optional)\s*;/;

/**
 * Lib - Regex - Google Fonts Source URL.
 *
 * Captures a WOFF2 file URL on fonts.gstatic.com from a `src` declaration,
 * with or without a `.woff2` path or query string. Only `format('woff2')`
 * counts, and URLs on any other host are never downloaded.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_SOURCE_URL = /src:\s*url\((https:\/\/fonts\.gstatic\.com\/[^)\s'"]+)\)\s*format\('woff2'\)/;

/**
 * Lib - Regex - Google Fonts Unicode Range.
 *
 * Captures the code point list of a `unicode-range` declaration, which
 * limits a font file to the characters of its subset.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_UNICODE_RANGE = /unicode-range:\s*([U+0-9A-Fa-f?,\s-]+);/;

/**
 * Lib - Regex - Google Fonts Woff2 File.
 *
 * Matches a font file path that ends in `.woff2`.
 * WOFF2 is the only font format the preset downloads.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_WOFF2_FILE = /\.woff2$/;

/**
 * Lib - Regex - Google Fonts Slug Separator.
 *
 * Matches a run of characters other than lowercase letters and digits, which
 * become a single hyphen in font cache file names.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_SLUG_SEPARATOR = /[^a-z0-9]+/;

/**
 * Lib - Regex - Google Fonts Slug Edge.
 *
 * Matches hyphens at the start or end of a font cache file name prefix,
 * so names never begin or end with a hyphen.
 *
 * @since 0.70.0
 */
export const LIB_REGEX_GOOGLE_FONTS_SLUG_EDGE = /^-+|-+$/;

/**
 * Lib - Regex - Cookie Gate Origin.
 *
 * Restricts the HTTPS URI to its authority without credentials or a path.
 * The banner derives its API origin from the script URL.
 *
 * @since 0.63.0
 */
export const LIB_REGEX_COOKIE_GATE_ORIGIN = /^https:\/\/[^@/?#\\\s]+\/?$/;

/**
 * Lib - Regex - Cookie Gate Banner ID.
 *
 * Matches the worker's lowercase banner slug, which must begin with a
 * letter or digit and fit within 64 characters.
 *
 * @since 0.63.0
 */
export const LIB_REGEX_COOKIE_GATE_BANNER_ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;

/**
 * Lib - Regex - Cookie Gate Tag Key.
 *
 * Matches a CookieGate tag key: a lowercase letter, then lowercase letters,
 * digits, hyphens or underscores, up to 64 characters.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_TAG_KEY = /^[a-z][a-z0-9_-]{0,63}$/;

/**
 * Lib - Regex - Cookie Gate Styles Light Block.
 *
 * Captures the body of the top-level `[id="cookiegate-root"]` rule in a
 * preset's `cookie-gate.css`. Use with the `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_LIGHT_BLOCK = /^\[id="cookiegate-root"\] \{([^}]*)\}/;

/**
 * Lib - Regex - Cookie Gate Styles Dark Block.
 *
 * Captures the body of the `[data-theme="dark"] [id="cookiegate-root"]`
 * rule in a preset's `cookie-gate.css`. Use with the `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_DARK_BLOCK = /^\[data-theme="dark"\] \[id="cookiegate-root"\] \{([^}]*)\}/;

/**
 * Lib - Regex - Cookie Gate Styles Accent Declaration.
 *
 * Matches a `--cg-accent` declaration that points at a token. Use with the
 * `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_ACCENT_DECLARATION = /^\s*--cg-accent: var\(/;

/**
 * Lib - Regex - Cookie Gate Styles Raw Color.
 *
 * Matches a hex, color function, or named color literal so banner styles stay
 * on preset tokens. Strip comments first and use with the `i` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_RAW_COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(|(?<![-\w])(?:aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|green|greenyellow|grey|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen)(?![-\w])/;

/**
 * Lib - Regex - Cookie Gate Styles Nova Token.
 *
 * Matches a `var(--nova-*)` reference and captures the token name. Use with
 * the `g` flag to list every token a stylesheet reads.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_NOVA_TOKEN = /var\((--nova-[a-z0-9-]+)\)/;

/**
 * Lib - Regex - Cookie Gate Styles Token Definition.
 *
 * Matches a `--nova-*` custom property declaration and captures its name. Use
 * with the `g` flag on preset or generated CSS.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_TOKEN_DEFINITION = /(--nova-[a-z0-9-]+)\s*:/;

/**
 * Lib - Regex - Cookie Gate Styles Part.
 *
 * Matches a `::part()` selector and captures the part name. Use with the `g`
 * flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_PART = /::part\(([a-z-]+)\)/;

/**
 * Lib - Regex - Cookie Gate Styles Button State.
 *
 * Matches a hover or focus state on the button part and captures what comes
 * before it, so tests can require `:enabled`. Use with the `g` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_BUTTON_STATE = /::part\(button\)((?::[a-z-]+)*?):(?:hover|focus-visible)/;

/**
 * Lib - Regex - Cookie Gate Styles Muted Declaration.
 *
 * Matches the `--cg-muted` declaration and captures its value. Use with the
 * `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_MUTED_DECLARATION = /^\s*--cg-muted: (.+);$/;

/**
 * Lib - Regex - Cookie Gate Styles Toggle Rule.
 *
 * Matches the light rule for the toggle part's off state and captures its
 * body. Use with the `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_TOGGLE_RULE = /^\[id="cookiegate-root"\]::part\(toggle\) \{([^}]*)\}/;

/**
 * Lib - Regex - Cookie Gate Styles Dark Toggle Rule.
 *
 * Matches the dark rule for the toggle part's off state and captures its
 * body. Use with the `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_DARK_TOGGLE_RULE = /^\[data-theme="dark"\] \[id="cookiegate-root"\]::part\(toggle\) \{([^}]*)\}/;

/**
 * Lib - Regex - Cookie Gate Styles Button Rule.
 *
 * Matches a button part rule and captures the dark prefix, the state and the
 * body. Use with the `g` and `m` flags.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_BUTTON_RULE = /^(\[data-theme="dark"\] )?\[id="cookiegate-root"\]::part\(button\)((?::[a-z-]+)*)[^{]*\{([^}]*)\}/;

/**
 * Lib - Regex - Cookie Gate Styles Primary Shade.
 *
 * Matches a label color on the primary scale and captures the shade number.
 * Use with the `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_PRIMARY_SHADE = /^\s*color: var\(--nova-color-primary-(\d+)\);/;

/**
 * Lib - Regex - Cookie Gate Styles Label Color.
 *
 * Matches a label color that points at a token and captures the token. Use
 * with the `m` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_LABEL_COLOR = /^\s*color: var\((--nova-[a-z0-9-]+)\);/;

/**
 * Lib - Regex - Cookie Gate Styles Choice Part.
 *
 * Matches a `::part()` selector aimed only at the accept or reject button,
 * which would style one consent choice differently from the other.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_CHOICE_PART = /::part\((?:button-accept|button-reject)\)/;

/**
 * Lib - Regex - Cookie Gate Styles Part Rule.
 *
 * Matches one rule whose selector targets a banner `::part()` and captures its
 * declarations. Use with the `g` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_PART_RULE = /::part\([a-z-]+\)[^{]*\{([^}]*)\}/;

/**
 * Lib - Regex - Cookie Gate Styles Hidden Declaration.
 *
 * Matches a declaration that hides an element: `display: none`, `visibility:
 * hidden` or zero opacity. Use with the `i` and `m` flags.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_HIDDEN_DECLARATION = /(?:^|[\s;{])(?:display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0(?:\.0+)?\s*(?:!important\s*)?(?:;|$))/;

/**
 * Lib - Regex - Cookie Gate Styles Variable.
 *
 * Matches a public `--cg-*` custom property name, skipping the private
 * `--_cg-*` ones. Use with the `g` flag.
 *
 * @since 0.65.0
 */
export const LIB_REGEX_COOKIE_GATE_STYLES_VARIABLE = /--cg-[a-z-]+/;

/**
 * Lib - Regex - Hex Color.
 *
 * Validates a six-digit hexadecimal color string with a leading hash
 * character. Used by the Color class constructor to reject malformed color
 * inputs.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;

/**
 * Lib - Regex - Wildcard Asterisk.
 *
 * Matches a literal asterisk character. Used by the search indexer
 * to strip wildcard asterisks from ignore patterns before matching route
 * path prefixes.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_WILDCARD_ASTERISK = /\*/;

/**
 * Lib - Regex - Less Than Sign.
 *
 * Matches a less-than sign so the JSON-LD serializer can escape `<` before
 * inlining a stringified payload into a `<script type="application/ld+json">`
 * tag, preventing an embedded `</script>` from closing the script early.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_LESS_THAN_SIGN = /</;

/**
 * Lib - Regex - Declare Module Theme.
 *
 * Matches an ambient module declaration that follows the theme alias
 * convention and captures the full module path after the at-theme
 * prefix.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_DECLARE_MODULE_THEME = /declare module '(@theme\/[^']+)'/;

/**
 * Lib - Regex - Metastring Line Range.
 *
 * Captures the contents between curly braces in a code block metastring for extracting
 * line number ranges like {1,3-5}.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_METASTRING_LINE_RANGE = /\{([^}]+)\}/;

/**
 * Lib - Regex - Metastring Title.
 *
 * Captures the title attribute value from a code block metastring, supporting
 * both double and single quoted forms.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_METASTRING_TITLE = /title=(?:"([^"]*)"|'([^']*)')/;

/**
 * Lib - Regex - Trailing Slash.
 *
 * Matches a trailing forward slash at the end of a string. Used by sidebar
 * components to normalize paths before comparing active page routes
 * against sidebar item hrefs.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_TRAILING_SLASH = /\/$/;

/**
 * Lib - Regex - Special Characters.
 *
 * Matches characters that have special meaning in regular expressions so they
 * can be escaped before being used in a dynamically constructed RegExp
 * pattern string.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_SPECIAL_CHARACTERS = /[.*+?^${}()|[\]\\]/;

/**
 * Lib - Regex - CSS Block Comment.
 *
 * Matches a CSS block comment with non-greedy body capture so the
 * layered-scope drift test can strip comments before parsing rule triples.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CSS_BLOCK_COMMENT = /\/\*[\s\S]*?\*\//;

/**
 * Lib - Regex - Layered Scope Allow Duplicate Comment.
 *
 * Matches the opt-out marker comment that exempts the immediately following
 * CSS rule from the layered-scope DRY check.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_LAYERED_SCOPE_ALLOW_DUPLICATE_COMMENT = /\/\*\s*layered-scope:allow-duplicate\s*\*\//;

/**
 * Lib - Regex - Whitespace Run.
 *
 * Matches one or more consecutive whitespace characters so the layered-scope
 * drift test can collapse selector and value spacing before comparing triples.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_WHITESPACE_RUN = /\s+/;

/**
 * Lib - Regex - JSX Class Name.
 *
 * Captures the inner string of a double-quoted `className=` attribute so the
 * layered-scope membership test can verify the umbrella class co-renders.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_JSX_CLASS_NAME = /className="([^"]+)"/;

/**
 * Lib - Regex - JSX Class Name Merge Fallback.
 *
 * Captures the fallback single-quoted class string from the canonical
 * className passthrough merge pattern, so the layered-scope membership test
 * can read the umbrella + member classes from dynamic className expressions.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_JSX_CLASS_NAME_MERGE_FALLBACK = /className=\{\(props\['className'\] !== undefined\) \? `[^`]+` : '([^']+)'\}/;

/**
 * Lib - Regex - Preset Path Segment.
 *
 * Captures the preset name segment from a path of the form
 * `presets/<preset>/...` so per-preset files can be bucketed by preset.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PRESET_PATH_SEGMENT = /presets\/([^/]+)\//;

/**
 * Lib - Regex - Nova Theme Config Object Type.
 *
 * Captures the type-name and body of every `export type NovaThemeConfig... = { ... }`
 * object-shape declaration. Now unused here; the leaf walk lives in nova-demos.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_NOVA_THEME_CONFIG_OBJECT_TYPE = /export type (NovaThemeConfig\w*)\s*=\s*\{([\s\S]*?)\}/;

/**
 * Lib - Regex - Type Declaration Field.
 *
 * Captures the field-name and right-hand-side type expression of a property
 * inside a type literal body. Excludes index signatures and JSDoc comments
 * via the `^\s+\w` leading-word-character prefix.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_TYPE_DECLARATION_FIELD = /^\s+(\w+)\??:\s*([^;]+);/;

/**
 * Lib - Regex - Nova Preset Overrides Object Type.
 *
 * Captures the type-name and body of every `export type NovaPresetOverrides... = { ... }`
 * object-shape declaration. Used by the config-drift overrides-parity check to
 * derive the public consumer leaf paths.
 *
 * @since 0.19.0
 */
export const LIB_REGEX_NOVA_PRESET_OVERRIDES_OBJECT_TYPE = /export type (NovaPresetOverrides\w*)\s*=\s*\{([\s\S]*?)\}/;

/**
 * Lib - Regex - Nova Preset Overrides Partial Alias.
 *
 * Captures the wrapper and wrapped target type-names of every
 * `export type NovaPresetOverrides... = Partial<NovaPresetOverrides...>` alias
 * so the config-drift overrides-parity walk can resolve Partial wrappers.
 *
 * @since 0.19.0
 */
export const LIB_REGEX_NOVA_PRESET_OVERRIDES_PARTIAL_ALIAS = /export type (NovaPresetOverrides\w*)\s*=\s*Partial<(NovaPresetOverrides\w*)>/;

/**
 * Lib - Regex - Nova Preset Overrides Type Reference.
 *
 * Captures the leading `NovaPresetOverrides...` identifier from a type
 * expression so the config-drift overrides-parity walk can distinguish
 * object-type and Partial-wrapper references from union/primitive aliases.
 *
 * @since 0.19.0
 */
export const LIB_REGEX_NOVA_PRESET_OVERRIDES_TYPE_REFERENCE = /^(NovaPresetOverrides\w*)/;

/**
 * Lib - Regex - Nova Theme Config Type Reference.
 *
 * Captures the leading `NovaThemeConfig...` identifier from a type expression
 * so the parser can distinguish object-type references from alias references
 * to primitives, arrays, and records.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_NOVA_THEME_CONFIG_TYPE_REFERENCE = /^(NovaThemeConfig\w*)/;

/**
 * Lib - Regex - Shared Preset Name Type.
 *
 * Captures the right-hand side of the `Shared_PresetName` type declaration so
 * the preset-list drift test can enumerate the union literals.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_SHARED_PRESET_NAME_TYPE = /export type Shared_PresetName\s*=\s*([^;]+);/;

/**
 * Lib - Regex - Single Quoted String.
 *
 * Captures the contents of a single-quoted string literal. Used by the
 * preset-list test to extract individual union members from the captured
 * `Shared_PresetName` right-hand side.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_SINGLE_QUOTED_STRING = /'([^']+)'/;

/**
 * Lib - Regex - Props Class Name Interpolation.
 *
 * Matches the template-literal interpolation of `props['className']` used by
 * the className passthrough merge pattern. The class-name-style-passthrough
 * meta-test uses this to verify the consumer's className gets appended.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PROPS_CLASS_NAME_INTERPOLATION = /\$\{props\['className'\]\}/;

/**
 * Lib - Regex - Dark Selector Prefix.
 *
 * Matches the leading `[data-theme="dark"]` descendant-combinator prefix on a
 * CSS selector so the cascade-defensive meta-test can pair dark-mode rules
 * with their bare-class counterparts in the same file.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_DARK_SELECTOR_PREFIX = /^\[data-theme="dark"\]\s+/;

/**
 * Lib - Regex - Cascade Defensive Comment.
 *
 * Matches the opt-out marker that exempts the immediately following CSS rule
 * from the cascade-defensive redundancy check. Annotate a dark-mode rule with
 * this comment to defeat an intermediate clobber the meta-test cannot model.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CASCADE_DEFENSIVE_COMMENT = /\/\*\s*cascade-defensive\s*\*\//;

/**
 * Lib - Regex - CSS Selector Bare Class.
 *
 * Matches a CSS selector consisting of a single class identifier with no
 * pseudo-class, attribute, or combinator. Captures the bare class name so the
 * cascade-defensive meta-test can detect declarations on the bare form.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CSS_SELECTOR_BARE_CLASS = /^\.([a-zA-Z][\w-]*)$/;

/**
 * Lib - Regex - CSS Selector Class Hover.
 *
 * Matches a CSS selector consisting of a single class identifier followed by
 * the `:hover` pseudo. Captures the class name so the cascade-defensive
 * meta-test can detect hover guards.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CSS_SELECTOR_CLASS_HOVER = /^\.([a-zA-Z][\w-]*):hover$/;

/**
 * Lib - Regex - CSS Selector Class Focus Visible.
 *
 * Matches a CSS selector consisting of a single class identifier followed by
 * the `:focus-visible` pseudo. Captures the class name so the
 * cascade-defensive meta-test can detect focus-visible guards.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CSS_SELECTOR_CLASS_FOCUS_VISIBLE = /^\.([a-zA-Z][\w-]*):focus-visible$/;

/**
 * Lib - Regex - CSS Selector Class Plus Optional Pseudo.
 *
 * Matches a CSS selector consisting of a single class identifier with an
 * optional `:hover` or `:focus-visible` pseudo. Captures the class name from a
 * stripped dark-mode selector for the cascade-defensive check.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CSS_SELECTOR_CLASS_PLUS_OPTIONAL_PSEUDO = /^\.([a-zA-Z][\w-]*)(?::(?:hover|focus-visible))?$/;

/**
 * Lib - Regex - CSS Selector Ends Class Hover.
 *
 * Matches any CSS selector that ENDS with `.<class>:hover`. Captures the class
 * name so the cascade-defensive color-guard check accepts descendant-scoped
 * forms (`.parent .button:hover`) as valid guards.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CSS_SELECTOR_ENDS_CLASS_HOVER = /(?:^|[\s>+~])\.([a-zA-Z][\w-]*):hover$/;

/**
 * Lib - Regex - CSS Selector Ends Class Focus Visible.
 *
 * Matches any CSS selector that ENDS with `.<class>:focus-visible`. Captures
 * the class name so the cascade-defensive color-guard check accepts
 * descendant-scoped forms (`.parent .button:focus-visible`) as valid guards.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CSS_SELECTOR_ENDS_CLASS_FOCUS_VISIBLE = /(?:^|[\s>+~])\.([a-zA-Z][\w-]*):focus-visible$/;

/**
 * Lib - Regex - JSX Tag Open Name.
 *
 * Matches the start of any JSX opening tag at the current cursor position and
 * captures the tag name so the cascade-defensive meta-test can filter for
 * anchor-rendering tags while scanning content character-by-character.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_JSX_TAG_OPEN_NAME = /<([a-zA-Z][a-zA-Z0-9_]*)\b/;

/**
 * Lib - Regex - Pascal Case.
 *
 * Matches a full PascalCase identifier so the folder-axis meta-test can
 * enforce the theme/ directory naming contract.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PASCAL_CASE = /^[A-Z][a-zA-Z0-9]*$/;

/**
 * Lib - Regex - Kebab Case.
 *
 * Matches a full kebab-case identifier so the folder-axis meta-test can
 * enforce the blocks/ directory naming contract.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_KEBAB_CASE = /^[a-z][a-z0-9-]*$/;

/**
 * Lib - Regex - Blocks Index Export.
 *
 * Captures the exported PascalCase name and the kebab-case folder reference
 * from a single-line re-export in `src/blocks/index.ts` so the folder-axis
 * meta-test can verify the barrel-to-directory bidirectional integrity.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_BLOCKS_INDEX_EXPORT = /^export \{ default as (\w+) \} from '\.\/([a-z][a-z0-9-]*)\/index\.js';$/;

/**
 * Lib - Regex - Icon Candidate.
 *
 * Captures the collection prefix and icon name from an Iconify `prefix:name`
 * identifier so the icon scan plugin can discover every icon a site
 * references in its content and theme configuration.
 *
 * @since 0.19.0
 */
export const LIB_REGEX_ICON_CANDIDATE = /([a-z][a-z0-9-]*):([a-z0-9][a-z0-9-]*)/;

/**
 * Lib - Regex - Pattern JSDoc Tag Scan.
 *
 * Matches a JSDoc `@since` or `@deprecated` tag and captures the first
 * non-whitespace token on the same line (the [ \t]+ gap stops the capture from
 * crossing a newline). Used by the since-version meta-test; apply `g` at the call site.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_TAG_SCAN = /(?:\/\*+\s*|\n\s*\*\s*)@(?:since|deprecated)[ \t]+(\S+)/;

/**
 * Lib - Regex - Pattern Regex Special Chars.
 *
 * Matches a single RegExp metacharacter so a search term can be escaped before being
 * interpolated into a dynamically built pattern.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_REGEX_SPECIAL_CHARS = /[.*+?^${}()|[\]\\]/;

/**
 * Lib - Regex - Pattern Export Empty.
 *
 * Matches a standalone ES module `export {};` statement on its own line so the
 * search worker deploy step can strip the artifact TypeScript emits for files
 * that contain only `import type` declarations.
 *
 * @since 0.22.0
 */
export const LIB_REGEX_PATTERN_EXPORT_EMPTY = /^export\s*\{\s*\}\s*;?\s*$/;

/**
 * Lib - Regex - Pattern Import Statement.
 *
 * Matches a line that starts with an ES module `import` keyword followed by
 * whitespace, distinguishing runtime imports from `importScripts` calls so the
 * search worker regression test can assert the compiled output is module-free.
 *
 * @since 0.22.0
 */
export const LIB_REGEX_PATTERN_IMPORT_STATEMENT = /^import\s/;

/**
 * Lib - Regex - Pattern Semver Leading.
 *
 * Matches a leading `major.minor.patch` semver triple at the start of a string.
 * Used by the since-version meta-test to validate tag values.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_SEMVER_LEADING = /^(\d+\.\d+\.\d+)(?:\s|$)/;

/**
 * Lib - Regex - Prose Article Type Selector.
 *
 * Matches `article` used as a type selector inside a CSS selector. The prose
 * shield uses it to find doc and blog prose rules scoped under `<article>`.
 *
 * @since 0.50.0
 */
export const LIB_REGEX_PROSE_ARTICLE_TYPE_SELECTOR = /(?:^|[\s>+~(,])article(?![\w-])/;

/**
 * Lib - Regex - Generated State Color Declaration.
 *
 * Matches a declaration of a generated warning, danger, or success token
 * (`-500`, `-400`, or `-bg`). The token-map test uses it to keep preset.css
 * files from replacing the colors a site sets through `overrides.colors`.
 *
 * @since 0.54.0
 */
export const LIB_REGEX_GENERATED_STATE_COLOR_DECLARATION = /--nova-color-(?:warning|danger|success)-(?:500|400|bg)\s*:/;

/**
 * Lib - Regex - Iso Date.
 *
 * Matches a strict YYYY-MM-DD date string without time or timezone suffixes.
 * Used to validate CookieGate privacy policy last-updated dates.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Lib - Regex - Iso Date Prefix.
 *
 * Captures a leading YYYY-MM-DD date from an ISO date or ISO datetime value
 * in frontmatter or policy metadata.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_ISO_DATE_PREFIX = /^(\d{4}-\d{2}-\d{2})(?:$|T)/;

/**
 * Lib - Regex - Utf8 Bom.
 *
 * Matches a leading UTF-8 byte order mark at the start of a text file so the
 * policy loader can strip it before frontmatter detection.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_UTF8_BOM = /^\uFEFF/;

/**
 * Lib - Regex - Windows Drive Prefix.
 *
 * Matches a Windows drive-letter prefix such as `C:` so relative policy path
 * validation rejects absolute Windows paths on every platform.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_WINDOWS_DRIVE_PREFIX = /^[A-Za-z]:/;

/**
 * Lib - Regex - Leading Dot Slash.
 *
 * Matches one or more leading `./` path prefixes so relative policy paths
 * normalize consistently before locale lookup.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_LEADING_DOT_SLASH = /^(?:\.\/)+/;

/**
 * Lib - Regex - Frontmatter Open.
 *
 * Matches the opening `---` delimiter line of a YAML frontmatter block at
 * the start of a Markdown or MDX document.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_FRONTMATTER_OPEN = /^---[ \t]*\n/;

/**
 * Lib - Regex - Frontmatter Close.
 *
 * Matches the closing `---` or `...` delimiter line of a YAML frontmatter
 * block.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_FRONTMATTER_CLOSE = /^(?:---|\.\.\.)[ \t]*$/;

/**
 * Lib - Regex - Frontmatter Key Value.
 *
 * Captures a top-level YAML key and its raw scalar value from a frontmatter
 * line.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_FRONTMATTER_KEY_VALUE = /^([A-Za-z_][A-Za-z0-9_-]*)[ \t]*:[ \t]*(.*)$/;

/**
 * Lib - Regex - Frontmatter Nested Date.
 *
 * Captures an indented `date:` field inside a Docusaurus `last_update:` YAML
 * frontmatter mapping.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_FRONTMATTER_NESTED_DATE = /^[ \t]+date[ \t]*:[ \t]*(.+)$/;

/**
 * Lib - Regex - Fence Marker.
 *
 * Matches the opening or closing fence of a fenced code block (three or more
 * backticks or tildes) and captures the fence characters.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_FENCE_MARKER = /^[ \t]*(`{3,}|~{3,})/;

/**
 * Lib - Regex - MDX Import Start.
 *
 * Matches the start of a top-level ES module `import` statement in MDX while
 * avoiding prose sentences beginning with the word "Import".
 *
 * @since 0.66.0
 */
export const LIB_REGEX_MDX_IMPORT_START = /^import(?:\s+(?:type\s+)?(?:[\w*$]|\{)|\s*['"])/;

/**
 * Lib - Regex - MDX Import End.
 *
 * Matches the terminating `from '...'` or side-effect `import '...'` clause
 * of a single-line or multi-line MDX import statement.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_MDX_IMPORT_END = /(?:from\s*['"][^'"]+['"]|^import\s*['"][^'"]+['"])(?:[ \t]*;)?$/;

/**
 * Lib - Regex - MDX Export Start.
 *
 * Matches the start of a top-level ES module `export` statement in MDX while
 * avoiding prose sentences beginning with the word "Export".
 *
 * @since 0.66.0
 */
export const LIB_REGEX_MDX_EXPORT_START = /^export\s+(?:default\b|const\b|let\b|var\b|function\b|async\s+function\b|class\b|type\b|interface\b|\{|\*)/;

/**
 * Lib - Regex - Leading H1.
 *
 * Matches a level-1 ATX Markdown heading and captures its text without
 * trailing hash characters.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_LEADING_H1 = /^#[ \t]+(.+)$/;

/**
 * Lib - Regex - Policy Body Date Label.
 *
 * Matches a "Last Updated" or "Effective Date" line near the top of a privacy
 * policy body, with optional Markdown emphasis, and captures the date text.
 * Use with the `i` flag.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_POLICY_BODY_DATE_LABEL = /^(?:\*{1,2}|_)?(?:last\s+updated|effective\s+date)(?:\*{1,2}|_)?\s*:\s*(?:(?:\*{1,2}|_)\s*)?(.+)$/;

/**
 * Lib - Regex - English Month Day Year.
 *
 * Captures English month-first dates such as `October 16, 2026` or
 * `Oct 16, 2026`. Use with the `i` flag.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_ENGLISH_MONTH_DAY_YEAR = /^(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2}),?\s+(\d{4})\b/;

/**
 * Lib - Regex - English Day Month Year.
 *
 * Captures English day-first dates such as `16 October 2026` or
 * `16 Oct 2026`. Use with the `i` flag.
 *
 * @since 0.66.0
 */
export const LIB_REGEX_ENGLISH_DAY_MONTH_YEAR = /^(\d{1,2})\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{4})\b/;
