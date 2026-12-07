/**
 * Lib - Regex - Character Backslash.
 *
 * Used by shellQuote to escape backslashes before other metacharacter escapes,
 * preventing double-escaping in double-quoted shell strings.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CHARACTER_BACKSLASH = /\\/;

/**
 * Lib - Regex - Character Backtick.
 *
 * Used by shellQuote to escape backticks in values passed to gh commands,
 * preventing command substitution inside double-quoted shell strings.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CHARACTER_BACKTICK = /`/;

/**
 * Lib - Regex - Character Dollar.
 *
 * Used by shellQuote to escape dollar signs in values passed to gh commands,
 * preventing variable expansion inside double-quoted shell strings.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_CHARACTER_DOLLAR = /\$/;

/**
 * Lib - Regex - Character Double Quote.
 *
 * Used by shell quoting on Windows to escape double quotes in command arguments
 * passed to the execute utility.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_CHARACTER_DOUBLE_QUOTE = /"/;

/**
 * Lib - Regex - Character Forward Slash.
 *
 * Used by the workflow generator to replace path separators with dashes
 * when slugifying a working directory into an artifact name.
 *
 * @since 0.21.0
 */
export const LIB_REGEX_CHARACTER_FORWARD_SLASH = /\//;

/**
 * Lib - Regex - Character Pipe.
 *
 * Used by the markdown table toolkit to escape pipe characters inside cell content
 * so they do not break the table column structure.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_CHARACTER_PIPE = /\|/;

/**
 * Lib - Regex - Character Single Quote.
 *
 * Used by shell quoting on POSIX to escape single quotes in command arguments
 * passed to the execute utility.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_CHARACTER_SINGLE_QUOTE = /'/;

/**
 * Lib - Regex - Character Space.
 *
 * Matches a single literal space character. Used by slugifyHeading to replace
 * each space with a hyphen without collapsing consecutive spaces.
 *
 * @since 0.24.0
 */
export const LIB_REGEX_CHARACTER_SPACE = / /;

/**
 * Lib - Regex - Linebreak CRLF Or LF.
 *
 * Splits text into lines across platforms. Used by the logger, markdown table,
 * and utility parsers for OS release and registry output.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_LINEBREAK_CRLF_OR_LF = /\r?\n/;

/**
 * Lib - Regex - Pattern Angle Bracket Generic.
 *
 * Matches an angle-bracketed generic-argument block so it can be stripped from a
 * type right-hand side; distinct from the HTML-tags pattern which requires one or
 * more inner characters.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ANGLE_BRACKET_GENERIC = /<[^>]*>/;

/**
 * Lib - Regex - Pattern ANSI.
 *
 * Matches ANSI escape sequences anywhere in a string. Used by cli-header, logger,
 * markdown table, and CLI error handling to strip colors.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_ANSI = /\x1B\[[0-?]*[ -/]*[@-~]/;

/**
 * Lib - Regex - Pattern ANSI Start.
 *
 * Anchored variant that captures a leading ANSI escape at position zero. Used by
 * cli-header truncation to preserve color codes at edges.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_ANSI_START = /^(\x1B\[[0-?]*[ -/]*[@-~])/;

/**
 * Lib - Regex - Pattern Blog Date Prefix.
 *
 * Strips the leading "YYYY-MM-DD-" date prefix from blog filenames so the link
 * conformance suite can derive a slug when no explicit slug is set in frontmatter.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_BLOG_DATE_PREFIX = /^\d{4}-\d{2}-\d{2}-/;

/**
 * Lib - Regex - Pattern Bracketed Timestamp.
 *
 * Validates the full bracketed `[YYYY-MM-DD HH:mm:ss.SSS +HHmm]` log timestamp
 * emitted by currentTimestamp, used by the utility test suite to assert formatting.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_BRACKETED_TIMESTAMP = /^\[\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3} [+-]\d{2}\d{2}]$/;

/**
 * Lib - Regex - Pattern Calver Strict.
 *
 * Validates Nova's YYYY.MM.MICRO calendar-version format with a four-digit year,
 * a month from 1 through 12, and a non-negative micro number.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PATTERN_CALVER_STRICT = /^(?:[1-9]\d{3})\.(?:[1-9]|1[0-2])\.(?:0|[1-9]\d*)$/;

/**
 * Lib - Regex - Pattern Camel Case Boundary.
 *
 * Used by require-jsdoc-param-name to split camelCase into readable words. Captures each
 * uppercase letter to insert a space before it.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_CAMEL_CASE_BOUNDARY = /([A-Z])/;

/**
 * Lib - Regex - Pattern Camel Case Words.
 *
 * Tokenizes PascalCase or camelCase identifiers into individual words. Used by
 * require-jsdoc-hierarchy and require-type-naming rules.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_CAMEL_CASE_WORDS = /[a-z0-9]+|[A-Z]{2,}(?=[A-Z][a-z]|\b|$)|[A-Z][a-z0-9]*/;

/**
 * Lib - Regex - Pattern Casing Camel Case.
 *
 * Validates that an identifier follows camelCase, optionally prefixed with an
 * underscore. Used by require-naming-convention for variables.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_CASING_CAMEL_CASE = /^_?[a-z][a-zA-Z0-9]*$/;

/**
 * Lib - Regex - Pattern Casing Pascal Case.
 *
 * Validates that an identifier follows PascalCase starting with an uppercase letter.
 * Used by require-naming-convention for classes and types.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_CASING_PASCAL_CASE = /^[A-Z][a-zA-Z0-9]*$/;

/**
 * Lib - Regex - Pattern Casing Underscore Pascal Case.
 *
 * Validates identifiers shaped as one or more PascalCase chunks joined by single
 * underscores (e.g. `Tests_TypeDeclarations_Foo_Bar`). Used by require-naming-convention
 * for type aliases that follow the `{Path}_{Class}_{Method}_{Var}` form.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_CASING_UNDERSCORE_PASCAL_CASE = /^[A-Z][A-Za-z0-9]*(?:_[A-Z][A-Za-z0-9]*)*$/;

/**
 * Lib - Regex - Pattern Casing Upper Snake Case.
 *
 * Validates UPPER_SNAKE_CASE identifiers. Used by require-naming-convention to
 * enforce casing on module-level constants.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_CASING_UPPER_SNAKE_CASE = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/;

/**
 * Lib - Regex - Pattern Changelog Calver Heading.
 *
 * Matches the complete release heading Nova writes for calendar-versioned
 * changelogs.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PATTERN_CHANGELOG_CALVER_HEADING = /^## (?:[1-9]\d{3})\.(?:[1-9]|1[0-2])\.(?:0|[1-9]\d*)(?: \((?:0|[1-9]\d*)\))?$/;

/**
 * Lib - Regex - Pattern Changelog Capital Start.
 *
 * Matches a changelog entry whose first character is an uppercase letter. The
 * changelog utility rejects entries that start any other way.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PATTERN_CHANGELOG_CAPITAL_START = /^[A-Z]/;

/**
 * Lib - Regex - Pattern Changelog First Word.
 *
 * Captures the first run of letters in a changelog entry, skipping leading
 * punctuation such as markdown emphasis. The changelog utility compares it with
 * the entry's category so entries don't repeat their heading's verb.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PATTERN_CHANGELOG_FIRST_WORD = /^[^A-Za-z]*([A-Za-z]+)/;

/**
 * Lib - Regex - Pattern Changelog Numeric Heading.
 *
 * Identifies numeric H2 headings that look like release history but do not match
 * either supported Nova release-heading format.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PATTERN_CHANGELOG_NUMERIC_HEADING = /^## \d/;

/**
 * Lib - Regex - Pattern Changelog Semver Heading.
 *
 * Matches Nova SemVer release headings with prerelease, build metadata, optional
 * Apple build numbers, and current or legacy ISO date delimiters.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PATTERN_CHANGELOG_SEMVER_HEADING = /^## (?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?: \((?:0|[1-9]\d*)\))? (?:- \d{4}-\d{2}-\d{2}|\(\d{4}-\d{2}-\d{2}\))$/;

/**
 * Lib - Regex - Pattern Code Block.
 *
 * Captures content between triple-backtick fences so the import conformance suite
 * can extract code examples and validate their import specifiers.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_CODE_BLOCK = /```[^\n]*\n([\s\S]*?)```/;

/**
 * Lib - Regex - Pattern Csharp Since Unreleased.
 *
 * Matches C# XML documentation remarks shaped as `Since: UNRELEASED` and
 * captures the complete prefix while leaving ordinary strings untouched.
 *
 * @since 0.36.0
 */
export const LIB_REGEX_PATTERN_CSHARP_SINCE_UNRELEASED = /((?:^|\n)[ \t]*\/\/\/[ \t]*<remarks>[ \t]*Since:[ \t]+)UNRELEASED\b(?=[ \t]*<\/remarks>)/;

/**
 * Lib - Regex - Pattern Complex Type Rhs Chars.
 *
 * Matches any character that signals a composite type (union, intersection, object,
 * tuple, or list), used to reject complex right-hand sides during alias resolution.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_COMPLEX_TYPE_RHS_CHARS = /[|&{}();,]/;

/**
 * Lib - Regex - Pattern Deprecated Unreleased.
 *
 * Matches a JSDoc `@deprecated UNRELEASED` sentinel on a comment
 * star line and captures the leading "\n * " prefix. Anchoring to the star keeps
 * stampUnreleased from rewriting the token inside strings or prose.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_DEPRECATED_UNRELEASED = /(\n\s*\*\s*)@deprecated\s+UNRELEASED\b/;

/**
 * Lib - Regex - Pattern Inline Deprecated Unreleased.
 *
 * Matches an inline `@deprecated UNRELEASED` documentation sentinel.
 * The complete block must start and end on one physical line so strings remain untouched.
 * This keeps replacement limited to documentation.
 *
 * @since 0.36.0
 */
export const LIB_REGEX_PATTERN_INLINE_DEPRECATED_UNRELEASED = /((?:^|\n)[ \t]*\/\*\*(?=[^\r\n]*\*\/)[^\r\n]*?@deprecated[ \t]+)UNRELEASED\b/;

/**
 * Lib - Regex - Pattern Inline Since Unreleased.
 *
 * Matches an `@since UNRELEASED` sentinel inside a single-line documentation
 * block whose opening delimiter begins the physical line. Requiring the complete
 * block on that line prevents stampUnreleased from rewriting strings and prose.
 *
 * @since 0.36.0
 */
export const LIB_REGEX_PATTERN_INLINE_SINCE_UNRELEASED = /((?:^|\n)[ \t]*\/\*\*(?=[^\r\n]*\*\/)[^\r\n]*?@since[ \t]+)UNRELEASED\b/;

/**
 * Lib - Regex - Pattern Description Line.
 *
 * Extracts the description value from MDX frontmatter so the frontmatter conformance
 * suite can verify every page has a description.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_DESCRIPTION_LINE = /^description:\s*"?([^"]+?)"?\s*$/;

/**
 * Lib - Regex - Pattern Digits.
 *
 * Extracts consecutive digit sequences from a string. Used by sync-environment
 * to parse each version number from LTS constraints.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_DIGITS = /\d+/;

/**
 * Lib - Regex - Pattern Double Quoted String Capture.
 *
 * Strips surrounding double quotes and captures the inner value. Used by dotenv
 * parsing, OS release parsing, and version exe path cleanup.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_DOUBLE_QUOTED_STRING_CAPTURE = /^"(.*)"$/;

/**
 * Lib - Regex - Pattern Go Since Unreleased.
 *
 * Matches Go declaration documentation shaped as `// Since: UNRELEASED` at
 * the start of a physical line and captures the prefix for version replacement.
 *
 * @since 0.36.0
 */
export const LIB_REGEX_PATTERN_GO_SINCE_UNRELEASED = /((?:^|\n)[ \t]*\/\/[ \t]*Since:[ \t]+)UNRELEASED\b/;

/**
 * Lib - Regex - Pattern Dts Array Alias.
 *
 * Captures the alias name and element type from an `export type Name = Element[];`
 * array-alias declaration in a generated .d.ts file.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_DTS_ARRAY_ALIAS = /^export type (\w+) = (\w+)\[\];?$/;

/**
 * Lib - Regex - Pattern Dts Property Line.
 *
 * Captures the name and type of a single property line, including optional and
 * readonly modifiers, in a generated .d.ts interface body.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_DTS_PROPERTY_LINE = /^(?:readonly\s+)?(\w+)\??:\s+(.+);$/;

/**
 * Lib - Regex - Pattern Email Simple.
 *
 * Basic email format check without full RFC validation. Used by nova-config and
 * the configure command to validate author emails.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_EMAIL_SIMPLE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Lib - Regex - Pattern Empty Array Brackets.
 *
 * Matches an empty `[]` array-suffix pair so it can be stripped from a type
 * right-hand side during alias resolution in the type-declaration engine.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EMPTY_ARRAY_BRACKETS = /\[\]/;

/**
 * Lib - Regex - Pattern Env Line.
 *
 * Splits a KEY=value line from a .env file into the key and the raw value, keeping
 * Unicode line separators. The bootstrap toolkit then unquotes the raw value.
 *
 * @since 0.14.0
 */
export const LIB_REGEX_PATTERN_ENV_LINE = /^([A-Z_][A-Z0-9_]*)=([\s\S]*)$/;

/**
 * Lib - Regex - Pattern Environment Prefix.
 *
 * Validates one uppercase environment namespace word followed by a trailing
 * underscore. Prefix consumers use it before composing GitHub names.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PATTERN_ENVIRONMENT_PREFIX = /^[A-Z][A-Z0-9]*_$/;

/**
 * Lib - Regex - Pattern Env Var Key.
 *
 * Captures the variable name from a KEY=value line. Used by the dotenv generator
 * to parse, update, and delete entries in .env files.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_ENV_VAR_KEY = /^([A-Za-z_][A-Za-z0-9_]*)=/;

/**
 * Lib - Regex - Pattern Env Var Key Screaming Snake.
 *
 * Validates that an environment variable name is SCREAMING_SNAKE_CASE. Used by the dotenv
 * generator to enforce naming during user input.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_ENV_VAR_KEY_SCREAMING_SNAKE = /^[A-Z][A-Z0-9_]*$/;

/**
 * Lib - Regex - Pattern Env Var Key Screaming Snake Inline.
 *
 * Matches SCREAMING_SNAKE tokens within a larger string. Used by the workflows
 * generator to highlight environment variable names in output.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_ENV_VAR_KEY_SCREAMING_SNAKE_INLINE = /\b[A-Z][A-Z0-9_]+\b/;

/**
 * Lib - Regex - Pattern Error Prefix.
 *
 * Strips the "error:" prefix from error messages before displaying them. Used by
 * the CLI error handler to normalize text for user output.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_ERROR_PREFIX = /^error:\s*/;

/**
 * Lib - Regex - Pattern Exact Semver.
 *
 * Matches an exact three-part version pin (`1.2.3`)
 * with no range operator or suffix. Used by Runner.syncPackageReferences to
 * rewrite only exact-pinned dependencies at release time.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXACT_SEMVER = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/;

/**
 * Lib - Regex - Pattern Example Value Inline.
 *
 * Captures a quoted example value from template setup comments. Used by the workflows
 * generator to highlight example values in preview output.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_EXAMPLE_VALUE_INLINE = /example: ("[^"]*")/;

/**
 * Lib - Regex - Pattern Export Dot Slash.
 *
 * Strips the leading "./" from package.json export keys so the import conformance
 * suite can normalize paths before comparing specifiers.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXPORT_DOT_SLASH = /^\.\//;

/**
 * Lib - Regex - Pattern Export Type Name.
 *
 * Captures the type name from an `export type Name` declaration line so the
 * type-declaration engine and its rules can locate exported type aliases.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXPORT_TYPE_NAME = /^export type (\w+)/;

/**
 * Lib - Regex - Pattern Extension.
 *
 * Matches the last file extension segment. Used by require-jsdoc-hierarchy to
 * strip compound extensions like ".test.ts" from file paths.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_EXTENSION = /\.[^.]+$/;

/**
 * Lib - Regex - Pattern Extension Test Suffix.
 *
 * Detects a ".test" suffix on a file stem after the file extension has been stripped.
 * Reserved for rules that need to skip test files.
 *
 * @since 0.15.0
 */
export const LIB_REGEX_PATTERN_EXTENSION_TEST_SUFFIX = /\.test$/;

/**
 * Lib - Regex - Pattern Ext Cjs Suffix.
 *
 * Matches a trailing `.cjs` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_CJS_SUFFIX = /\.cjs$/;

/**
 * Lib - Regex - Pattern Ext Cts Suffix.
 *
 * Matches a trailing `.cts` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_CTS_SUFFIX = /\.cts$/;

/**
 * Lib - Regex - Pattern Ext D Cts Suffix.
 *
 * Matches a trailing `.d.cts` declaration-file extension so the type-declaration
 * rules can strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_D_CTS_SUFFIX = /\.d\.cts$/;

/**
 * Lib - Regex - Pattern Ext D Mts Suffix.
 *
 * Matches a trailing `.d.mts` declaration-file extension so the type-declaration
 * rules can strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_D_MTS_SUFFIX = /\.d\.mts$/;

/**
 * Lib - Regex - Pattern Ext D Ts Suffix.
 *
 * Matches a trailing `.d.ts` declaration-file extension so the type-declaration
 * rules can strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_D_TS_SUFFIX = /\.d\.ts$/;

/**
 * Lib - Regex - Pattern Ext JSX Suffix.
 *
 * Matches a trailing `.jsx` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_JSX_SUFFIX = /\.jsx$/;

/**
 * Lib - Regex - Pattern Ext Js Suffix.
 *
 * Matches a trailing `.js` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_JS_SUFFIX = /\.js$/;

/**
 * Lib - Regex - Pattern Ext Mjs Suffix.
 *
 * Matches a trailing `.mjs` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_MJS_SUFFIX = /\.mjs$/;

/**
 * Lib - Regex - Pattern Ext Mts Suffix.
 *
 * Matches a trailing `.mts` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_MTS_SUFFIX = /\.mts$/;

/**
 * Lib - Regex - Pattern Ext TSX Suffix.
 *
 * Matches a trailing `.tsx` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_TSX_SUFFIX = /\.tsx$/;

/**
 * Lib - Regex - Pattern Ext Ts Suffix.
 *
 * Matches a trailing `.ts` file extension so the type-declaration rules can
 * strip it from a file stem before deriving a kebab-case name.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_EXT_TS_SUFFIX = /\.ts$/;

/**
 * Lib - Regex - Pattern File Extension Md.
 *
 * Matches .md and .mdx file extensions so the link conformance suite can filter
 * directory listings down to only markdown documentation files.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_FILE_EXTENSION_MD = /\.(md|mdx)$/;

/**
 * Lib - Regex - Pattern Hash Border Line.
 *
 * Matches lines containing only three or more hash characters. Used by the gitignore
 * generator to skip section border decorations.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_HASH_BORDER_LINE = /^#{3,}$/;

/**
 * Lib - Regex - Pattern Heading H2 Line.
 *
 * Captures H2 heading text from the terminology page so the terminology conformance
 * suite can build a lookup of valid anchor targets for validation.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_HEADING_H2_LINE = /^## (.+)$/;

/**
 * Lib - Regex - Pattern Heading Line.
 *
 * Captures any markdown heading (H1 through H6) so the link conformance suite can
 * build a map of heading anchors and verify fragment links.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_HEADING_LINE = /^#{1,6}\s+(.+)$/;

/**
 * Lib - Regex - Pattern HTML Tags.
 *
 * Strips HTML and JSX tags from heading text so the link and terminology conformance
 * suites can generate clean slug anchors matching IDs.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_HTML_TAGS = /<[^>]+>/;

/**
 * Lib - Regex - Pattern ID Line.
 *
 * Extracts the id value from MDX frontmatter so the frontmatter and link conformance
 * suites can map each page to its custom slug.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ID_LINE = /^id:\s*"?([^"]+?)"?\s*$/;

/**
 * Lib - Regex - Pattern Import Specifier.
 *
 * Captures Nova package import paths from code examples so the import conformance
 * suite can verify every specifier maps to an export.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_IMPORT_SPECIFIER = /(?:from\s+['"]|require\s*\(\s*['"])(@cbnventures\/nova(?:\/[^'"]+)?)['"]/;

/**
 * Lib - Regex - Pattern Import Type Block.
 *
 * Captures the specifier list from an `import type { ... } from` line so the
 * type-declaration engine and its rules can parse inline type imports.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_IMPORT_TYPE_BLOCK = /^import type \{ (.+) \} from/;

/**
 * Lib - Regex - Pattern Index Suffix.
 *
 * Strips trailing "/index" from resolved doc paths so the link conformance suite
 * can normalize category index pages for link validation.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_INDEX_SUFFIX = /\/index$/;

/**
 * Lib - Regex - Pattern Java Version Line.
 *
 * Parses "java -version" output to extract the version, distribution, and build
 * metadata. Used by the version utility for Java detection.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_JAVA_VERSION_LINE = /^(?:openjdk|java)\s+(?<javaVersion>\d+(?:\.\d+){0,2})(?:\s+\d{4}-\d{2}-\d{2})?(?:\s+LTS)?[\s\S]*?(?:(?:Runtime Environment|SE Runtime Environment)\s+)?(?:(?<distro>Oracle GraalVM|GraalVM CE|GraalVM|Corretto|Temurin|Zulu|SapMachine|Microsoft|JBR|IBM Semeru Runtime Open Edition|Eclipse OpenJ9(?: VM)?|TencentKonaJDK|KonaJDK)(?:[-\s]?(?<distroVersion>[0-9][A-Za-z0-9.+-]*))?)?\s*\(build\s+(?<build>[^)]+)\)/;

/**
 * Lib - Regex - Pattern JSDoc Content Star Prefix.
 *
 * Captures the leading whitespace and star of a content line (real text
 * after the star), so require-jsdoc-tag-order can derive a blank separator matching the
 * block's indent when rebuilding the tag section.
 *
 * @since 0.21.0
 */
export const LIB_REGEX_PATTERN_JSDOC_CONTENT_STAR_PREFIX = /^(\s*\*)\s+\S/;

/**
 * Lib - Regex - Pattern JSDoc Deprecated Tag Capture.
 *
 * Matches a JSDoc `@deprecated` tag line and captures the value that follows it.
 * Used by require-jsdoc-since to extract and validate @deprecated version values.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_DEPRECATED_TAG_CAPTURE = /^@deprecated\s+(.+)$/;

/**
 * Lib - Regex - Pattern JSDoc Deprecated Tag Line.
 *
 * Detects a real JSDoc `@deprecated` tag at the start of a line
 * (after the leading star), not a prose mention elsewhere in the block. Used
 * by require-jsdoc-since to gate validation so prose is not seen as a tag.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_DEPRECATED_TAG_LINE = /(?:^|\n)\s*\*?\s*@deprecated\b/;

/**
 * Lib - Regex - Pattern JSDoc Line Prefix.
 *
 * Strips the leading " * " prefix from a JSDoc comment line. Used by require-jsdoc-hierarchy
 * and require-jsdoc-body to extract raw text.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_JSDOC_LINE_PREFIX = /^\s*\*\s?/;

/**
 * Lib - Regex - Pattern JSDoc Param Alignment Fix.
 *
 * Captures the prefix, type, name, and description parts of a JSDoc @param line so
 * require-jsdoc-param-alignment can rewrite it with aligned spacing.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_PARAM_ALIGNMENT_FIX = /^(\s*\*\s*@param\s+)\{([^}]+)\}\s+(\[?\w+\]?)\s+(- .+)$/;

/**
 * Lib - Regex - Pattern JSDoc Param Alignment Param.
 *
 * Captures the type, name, and leading dash of a JSDoc @param line so
 * require-jsdoc-param-alignment can detect alignment violations.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_PARAM_ALIGNMENT_PARAM = /@param\s+(\{[^}]*\})\s+(\[?\w+\]?)\s+(-)/;

/**
 * Lib - Regex - Pattern JSDoc Param Tag Line.
 *
 * Captures the name and description of a JSDoc @param line with an optional type
 * block, used by require-jsdoc-param-name to validate parameter names.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_PARAM_TAG_LINE = /@param\s+(?:\{[^}]*\}\s+)?(\[?\w+\]?)\s+-\s+(.+)/;

/**
 * Lib - Regex - Pattern JSDoc Returns Type Only.
 *
 * Matches a JSDoc `@returns` line that contains only a type in braces with no
 * trailing description. Used by require-jsdoc-returns to flag described returns.
 *
 * @since 0.21.0
 */
export const LIB_REGEX_PATTERN_JSDOC_RETURNS_TYPE_ONLY = /^@returns\s+\{[^}]+\}\s*$/;

/**
 * Lib - Regex - Pattern JSDoc Since Tag Capture.
 *
 * Matches a JSDoc `@since` tag line and captures the value that follows it.
 * Used by require-jsdoc-since to extract and validate @since version values.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_SINCE_TAG_CAPTURE = /^@since\s+(.+)$/;

/**
 * Lib - Regex - Pattern JSDoc Tag Name Capture.
 *
 * Matches a JSDoc tag at the start of a stripped line and captures the tag name.
 * Used by require-jsdoc-tag-order to rank each tag line by its canonical order.
 *
 * @since 0.21.0
 */
export const LIB_REGEX_PATTERN_JSDOC_TAG_NAME_CAPTURE = /^@(\w+)/;

/**
 * Lib - Regex - Pattern JSDoc Tag Scan.
 *
 * Matches a JSDoc `@since` or `@deprecated` tag and captures the
 * first non-whitespace token on the same line (the [ \t]+ gap stops the capture
 * from crossing a newline). Used by the since-version meta-test.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_JSDOC_TAG_SCAN = /(?:\/\*+\s*|\n\s*\*\s*)@(?:since|deprecated)[ \t]+(\S+)/;

/**
 * Lib - Regex - Pattern Js Identifier.
 *
 * Validates that a string is a legal JavaScript identifier so no-bracket-method-call
 * can withhold its dot-notation autofix for keys that would produce invalid code.
 *
 * @since 0.21.0
 */
export const LIB_REGEX_PATTERN_JS_IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/**
 * Lib - Regex - Pattern Kebab Case Filename.
 *
 * Validates that a filename stem uses kebab-case with lowercase letters and hyphens
 * only. Used by the require-kebab-case-filename ESLint rule.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_KEBAB_CASE_FILENAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

/**
 * Lib - Regex - Pattern Kebab Case Segment.
 *
 * Validates a kebab-case path segment of lowercase letters,
 * digits, and hyphens starting with a letter; deliberately distinct from the
 * stricter kebab-case filename pattern.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_KEBAB_CASE_SEGMENT = /^[a-z][a-z0-9-]*$/;

/**
 * Lib - Regex - Pattern Leading Digit.
 *
 * Matches a leading digit at the start of a string, used to detect path segments
 * or identifiers that begin with a number.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_LEADING_DIGIT = /^[0-9]/;

/**
 * Lib - Regex - Pattern Leading Dot.
 *
 * Strips a leading dot from a string. Used by the rename-file-with-date utility
 * to separate the extension from dotfiles and regular files.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_LEADING_DOT = /^\./;

/**
 * Lib - Regex - Pattern Leading Dot Slash.
 *
 * Matches a leading `./` path prefix. Used by the workflow generator's
 * slugifyWorkingDir helper to strip the prefix before slug conversion.
 *
 * @since 0.16.0
 */
export const LIB_REGEX_PATTERN_LEADING_DOT_SLASH = /^\.\//;

/**
 * Lib - Regex - Pattern Leading Newlines.
 *
 * Strips one or more newlines from the start of a string. Used by the changelog
 * utility to normalize spacing after a heading marker.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_LEADING_NEWLINES = /^\n+/;

/**
 * Lib - Regex - Pattern Leading Non Digits.
 *
 * Strips all leading non-digit characters from a string. Used by the version utility
 * to extract a version number from CLI tool output.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_LEADING_NON_DIGITS = /^\D*/;

/**
 * Lib - Regex - Pattern Leading V.
 *
 * Strips a leading "v" prefix from version strings. Used by the node-releases
 * API to normalize Node.js LTS version keys like "v20".
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_LEADING_V = /^v/;

/**
 * Lib - Regex - Pattern Markdown Link.
 *
 * Captures the display text and href from markdown links so the link conformance
 * suite can validate every internal link resolves.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_MARKDOWN_LINK = /\[([^\]]*)\]\(([^)]+)\)/;

/**
 * Lib - Regex - Pattern Name At Version.
 *
 * Captures an unscoped package-manager name and exact semantic version from a
 * Corepack descriptor. Ranges and partial versions are intentionally rejected.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PATTERN_NAME_AT_VERSION = /^([a-z]+)@((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$/;

/**
 * Lib - Regex - Pattern Non Alphanumeric Run.
 *
 * Matches one or more consecutive non-alphanumeric characters, used to split an
 * identifier source string into word tokens.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_NON_ALPHANUMERIC_RUN = /[^A-Za-z0-9]+/;

/**
 * Lib - Regex - Pattern Non Route Segment Character.
 *
 * Matches any character not allowed in a normalized route segment slug, used to
 * replace invalid characters with a hyphen.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_NON_ROUTE_SEGMENT_CHARACTER = /[^A-Za-z0-9_-]/;

/**
 * Lib - Regex - Pattern Non Word Chars.
 *
 * Removes punctuation and special characters from heading text so the link and
 * terminology conformance suites can produce valid slug anchors.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_NON_WORD_CHARS = /[^\w\s-]/;

/**
 * Lib - Regex - Pattern Nova Backup Filename.
 *
 * Validates the dated `rename-test.YYYY-MM-DD_HHmm.nova-backup.txt` filename
 * produced by the rename-file-with-date backup test.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_NOVA_BACKUP_FILENAME = /^rename-test\.\d{4}-\d{2}-\d{2}_\d{4}\.nova-backup\.txt$/;

/**
 * Lib - Regex - Pattern Nova Prefix.
 *
 * Extracts the "nova..." portion from the full process argv string. Used by the
 * CLI entry point to determine the invoked command name.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_NOVA_PREFIX = /nova.*/;

/**
 * Lib - Regex - Pattern Pascal Case Segment.
 *
 * Validates a single PascalCase path segment starting with an uppercase letter;
 * distinct from the casing PascalCase pattern which uses a different char class.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_PASCAL_CASE_SEGMENT = /^[A-Z][A-Za-z0-9]*$/;

/**
 * Lib - Regex - Pattern Pascal Case Underscore Type Name.
 *
 * Validates an underscore-joined PascalCase type-name path (e.g. Foo_Bar_Baz) using
 * a capturing group; distinct from the non-capturing underscore PascalCase pattern.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_PASCAL_CASE_UNDERSCORE_TYPE_NAME = /^[A-Z][A-Za-z0-9]*(_[A-Z][A-Za-z0-9]*)*$/;

/**
 * Lib - Regex - Pattern Python Since Unreleased.
 *
 * Matches a Google-style `Since:` section inside one Python docstring.
 * The matching triple-quote delimiter keeps the scan within that documentation
 * block instead of crossing into neighboring source text.
 *
 * @since 0.36.0
 */
export const LIB_REGEX_PATTERN_PYTHON_SINCE_UNRELEASED = /((?:^|\n)[ \t]*(["']{3})(?:(?!\2)[\s\S])*?(?:^|\n)[ \t]*Since:[ \t]*\r?\n[ \t]+)UNRELEASED\b(?=(?:(?!\2)[\s\S])*?\2)/;

/**
 * Lib - Regex - Pattern Range Capture Remainder.
 *
 * Strips a version range operator such as ^, ~, >=, or similar and captures the
 * remainder. Used by normalize-dependencies to extract versions.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_RANGE_CAPTURE_REMAINDER = /^(?:\^|~|>=|>|<=|<)\s*(.+)/;

/**
 * Lib - Regex - Pattern Range Greater Equal Major.
 *
 * Captures the major version from a ">=" range specifier. Used by sync-environment
 * to resolve minimum Node.js LTS versions from constraints.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_RANGE_GREATER_EQUAL_MAJOR = /^>=\s*(\d+)/;

/**
 * Lib - Regex - Pattern Range Major.
 *
 * Captures the major version from ^, ~, or bare version ranges. Used by sync-environment
 * as a fallback when ">=" matching does not apply.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_RANGE_MAJOR = /^[\^~]?\s*(\d+)/;

/**
 * Lib - Regex - Pattern Regex Special Chars.
 *
 * Matches a single RegExp metacharacter so an identifier can be escaped before being
 * interpolated into a dynamically built pattern.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_REGEX_SPECIAL_CHARS = /[.*+?^${}()|[\]\\]/;

/**
 * Lib - Regex - Pattern Registry Query Line.
 *
 * Parses a Windows "reg query" output line into name, type, and value groups.
 * Used by the utility to read Windows registry entries.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_REGISTRY_QUERY_LINE = /^\s*(\S+)\s+(REG_\S+)\s+(.*)$/;

/**
 * Lib - Regex - Pattern Route Catch All Segment.
 *
 * Matches and captures the parameter name of a catch-all route segment shaped
 * like [...param].
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ROUTE_CATCH_ALL_SEGMENT = /^\[\.\.\.(.+)\]$/;

/**
 * Lib - Regex - Pattern Route Dynamic Segment.
 *
 * Matches and captures the parameter name of a dynamic route segment shaped
 * like [param].
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ROUTE_DYNAMIC_SEGMENT = /^\[(.+)\]$/;

/**
 * Lib - Regex - Pattern Route Group Segment.
 *
 * Matches and captures the inner name of a route-group segment shaped like
 * (group).
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ROUTE_GROUP_SEGMENT = /^\((.+)\)$/;

/**
 * Lib - Regex - Pattern Route Optional Catch All Segment.
 *
 * Matches and captures the parameter name of an optional catch-all route segment
 * shaped like [[...param]].
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ROUTE_OPTIONAL_CATCH_ALL_SEGMENT = /^\[\[\.\.\.(.+)\]\]$/;

/**
 * Lib - Regex - Pattern Route Parallel Segment.
 *
 * Matches and captures the slot name of a parallel-route segment written with
 * a leading at-sign.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ROUTE_PARALLEL_SEGMENT = /^@(.+)$/;

/**
 * Lib - Regex - Pattern Route Segment Word Character.
 *
 * Matches a single word character, used to confirm a scrubbed route segment still
 * contains at least one meaningful character.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_ROUTE_SEGMENT_WORD_CHARACTER = /[A-Za-z0-9_]/;

/**
 * Lib - Regex - Pattern Rustc Version Line.
 *
 * Parses "rustc --version" output to extract the version, commit hash, and date.
 * Used by the version utility for Rust toolchain detection.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_RUSTC_VERSION_LINE = /^rustc\s+(\d+\.\d+\.\d+)\s+\((\w+)\s+([\d-]+)\)(?:\s+\(([^)]+)\))?$/;

/**
 * Lib - Regex - Pattern Rust Since Unreleased.
 *
 * Matches Rustdoc declaration documentation shaped as
 * `/// Since: UNRELEASED` and captures the prefix for version replacement.
 *
 * @since 0.36.0
 */
export const LIB_REGEX_PATTERN_RUST_SINCE_UNRELEASED = /((?:^|\n)[ \t]*\/\/\/[ \t]*Since:[ \t]+)UNRELEASED\b/;

/**
 * Lib - Regex - Pattern Semver.
 *
 * Captures a semver version from within a larger string. Used by the version utility
 * to extract it from Node.js, npm, Yarn, and pnpm output.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_SEMVER = /(?<semver>(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)/;

/**
 * Lib - Regex - Pattern Semver Leading.
 *
 * Matches a leading "MAJOR.MINOR.PATCH" version at the start of a string, with an
 * optional whitespace or end-of-string anchor after. Used by require-jsdoc-since to
 * extract the version from @since and @deprecated tag values with trailing prose.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_SEMVER_LEADING = /^(\d+\.\d+\.\d+)(?:\s|$)/;

/**
 * Lib - Regex - Pattern Semver Strict.
 *
 * Anchored variant that requires the entire string to be a valid semver. Used by
 * sync-identity to validate the package version field.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_SEMVER_STRICT = /^(?<semver>(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$/;

/**
 * Lib - Regex - Pattern Setup Bullet Line Capture.
 *
 * Captures the prefix and text of a bulleted line in template setup instructions.
 * Used by the workflows generator to colorize bullet text.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_SETUP_BULLET_LINE_CAPTURE = /^(\s*- )(.+)$/;

/**
 * Lib - Regex - Pattern Setup Header Line.
 *
 * Matches section headers like "Variables:" in template setup blocks. Used by
 * the workflows generator to detect and style header lines.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_SETUP_HEADER_LINE = /^[A-Z][A-Za-z ]+:$/;

/**
 * Lib - Regex - Pattern Setup Instructions Block.
 *
 * Matches the entire setup instructions header up to and including the border
 * line. Used by the funding and issue-template generators to strip it.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_SETUP_INSTRUCTIONS_BLOCK = /^[\s\S]*# ={3,}\n/;

/**
 * Lib - Regex - Pattern Since Unreleased.
 *
 * Matches a JSDoc `@since UNRELEASED` sentinel on a comment
 * star line and captures the leading "\n * " prefix. Anchoring to the star keeps
 * stampUnreleased from rewriting the token inside strings or prose.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_SINCE_UNRELEASED = /(\n\s*\*\s*)@since\s+UNRELEASED\b/;

/**
 * Lib - Regex - Pattern Swift Since Unreleased.
 *
 * Matches Swift DocC `/// - Since: UNRELEASED` fields at the start of a physical
 * line and captures the complete field prefix for version replacement.
 *
 * @since 0.36.0
 */
export const LIB_REGEX_PATTERN_SWIFT_SINCE_UNRELEASED = /((?:^|\n)[ \t]*\/\/\/[ \t]*-[ \t]+Since:[ \t]+)UNRELEASED\b/;

/**
 * Lib - Regex - Pattern Single Pascal Type.
 *
 * Validates and captures a single PascalCase type identifier (allowing underscores)
 * as an entire string, used to confirm an alias points to one plain named type.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_SINGLE_PASCAL_TYPE = /^([A-Z][A-Za-z0-9_]*)$/;

/**
 * Lib - Regex - Pattern Slug Line.
 *
 * Extracts the slug value from blog frontmatter so the link conformance suite can
 * build a lookup of valid blog paths for validation.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_SLUG_LINE = /^slug:\s*["']?([^"']+?)["']?\s*$/;

/**
 * Lib - Regex - Pattern Slug Scoped.
 *
 * Validates npm scoped package names like the "@scope/name" format. Used by nova-config
 * and the configure command for package name validation.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_SLUG_SCOPED = /^@[a-z0-9]+(?:[a-z0-9-_]*[a-z0-9])?\/[a-z0-9]+(?:[a-z0-9-_]*[a-z0-9])?$/;

/**
 * Lib - Regex - Pattern Slug Simple.
 *
 * Validates unscoped package or project names like "nova". Used by nova-config
 * and the configure command alongside the scoped variant.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_SLUG_SIMPLE = /^[a-z0-9]+(?:[a-z0-9-_]*[a-z0-9])?$/;

/**
 * Lib - Regex - Pattern Svg Data URI.
 *
 * Validates a base64-encoded SVG data URI used as a custom profile badge logo
 * when a brand is missing from Simple Icons. Used by nova-config.
 *
 * @since 0.50.0
 */
export const LIB_REGEX_PATTERN_SVG_DATA_URI = /^data:image\/svg\+xml;base64,[A-Za-z0-9+/]+={0,2}$/;

/**
 * Lib - Regex - Pattern Terminology Component.
 *
 * Captures the attributes and children of Terminology JSX elements so the terminology
 * conformance suite can validate every usage links to an anchor.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_TERMINOLOGY_COMPONENT = /<Terminology\s+([^>]*)>([^<]*)<\/Terminology>/;

/**
 * Lib - Regex - Pattern Terminology Title Attr.
 *
 * Extracts the title attribute value from a Terminology component so the terminology
 * conformance suite can verify it matches the terminology heading.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_TERMINOLOGY_TITLE_ATTR = /title="([^"]*)"/;

/**
 * Lib - Regex - Pattern Terminology To Attr.
 *
 * Extracts the to attribute value from a Terminology component so the terminology
 * conformance suite can verify the link target resolves correctly.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_TERMINOLOGY_TO_ATTR = /to="([^"]*)"/;

/**
 * Lib - Regex - Pattern Test Literal.
 *
 * Matches the literal substring "test", used as a sample RegExp instance in the
 * isPlainObject test fixture.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_TEST_LITERAL = /test/;

/**
 * Lib - Regex - Pattern Three Consecutive Caps.
 *
 * Matches a run of three or more consecutive uppercase letters, used to detect
 * brand-style acronyms inside type names.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_THREE_CONSECUTIVE_CAPS = /[A-Z]{3,}/;

/**
 * Lib - Regex - Pattern Trailing Extension.
 *
 * Matches a trailing dot-extension of alphanumeric characters, used by
 * require-jsdoc-hierarchy to detect a file extension on a path segment; distinct
 * from the extension pattern which allows any non-dot characters.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_TRAILING_EXTENSION = /\.[a-zA-Z0-9]+$/;

/**
 * Lib - Regex - Pattern Trailing Slash.
 *
 * Matches a trailing `/` path suffix. Used by the workflow generator's
 * slugifyWorkingDir helper to strip the suffix before slug conversion.
 *
 * @since 0.16.0
 */
export const LIB_REGEX_PATTERN_TRAILING_SLASH = /\/$/;

/**
 * Lib - Regex - Pattern Trailing Newlines.
 *
 * Matches one or more newline characters at the end of a string. Used by
 * the workflow generator to strip trailing newlines from indented trigger
 * YAML before placeholder substitution.
 *
 * @since 0.16.0
 */
export const LIB_REGEX_PATTERN_TRAILING_NEWLINES = /\n+$/;

/**
 * Lib - Regex - Pattern Trailing Newlines Or None.
 *
 * Matches zero or more newline characters at the end of a string. Used by
 * the workflows generator to strip trailing newlines before appending target
 * fragment blocks to base template content.
 *
 * @since 0.16.0
 */
export const LIB_REGEX_PATTERN_TRAILING_NEWLINES_OR_NONE = /\n*$/;

/**
 * Lib - Regex - Pattern Unreleased Leading.
 *
 * Matches the literal "UNRELEASED" sentinel at the start of a string, with an
 * optional whitespace or end-of-string anchor after. Used by require-jsdoc-since
 * to accept the UNRELEASED sentinel even when followed by trailing prose.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_UNRELEASED_LEADING = /^UNRELEASED(?:\s|$)/;

/**
 * Lib - Regex - Pattern Whitespace.
 *
 * Matches one or more whitespace characters. Used by the CLI error handler to
 * collapse multiple spaces and normalize error message formatting.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PATTERN_WHITESPACE = /\s+/;

/**
 * Lib - Regex - Pattern Wildcard Suffix.
 *
 * Strips wildcard suffixes from package.json export keys so the import conformance
 * suite can match directory exports against specifiers.
 *
 * @since 0.20.0
 */
export const LIB_REGEX_PATTERN_WILDCARD_SUFFIX = /\*.*$/;

/**
 * Lib - Regex - Placeholder Current Date.
 *
 * Matches the "[__CURRENT_DATE__]" token in template files. Reserved for generators
 * that stamp the current date into output files.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_CURRENT_DATE = /\[__CURRENT_DATE__\]/;

/**
 * Lib - Regex - Placeholder Current Year.
 *
 * Matches the "[__CURRENT_YEAR__]" token in template files. Reserved for generators
 * that stamp the current year into output files.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_CURRENT_YEAR = /\[__CURRENT_YEAR__\]/;

/**
 * Lib - Regex - Placeholder Android Application ID.
 *
 * Replaces the Android package declaration in Nova-owned native launchpad
 * files after Google's project generator has established the workspace.
 *
 * @since 0.31.0
 */
export const LIB_REGEX_PLACEHOLDER_ANDROID_APPLICATION_ID = /\[__ANDROID_APPLICATION_ID__\]/;

/**
 * Lib - Regex - Android Application ID Segment.
 *
 * Validates one Android application ID segment before Nova also uses that
 * value as an unescaped Java or Kotlin package segment.
 *
 * @since 0.31.0
 */
export const LIB_REGEX_ANDROID_APPLICATION_ID_SEGMENT = /^[A-Za-z][A-Za-z0-9_]*$/;

/**
 * Lib - Regex - Placeholder Android Package Path.
 *
 * Replaces the directory path for Nova-owned Android source overlays so their
 * location remains aligned with a consumer's selected application identifier.
 *
 * @since 0.31.0
 */
export const LIB_REGEX_PLACEHOLDER_ANDROID_PACKAGE_PATH = /\[__ANDROID_PACKAGE_PATH__\]/;

/**
 * Lib - Regex - Placeholder Apple Bundle Identifier.
 *
 * Replaces the application bundle identifier in Nova-owned XcodeGen project
 * definitions without altering Apple-supported hyphens or letter casing.
 *
 * @since 0.32.0
 */
export const LIB_REGEX_PLACEHOLDER_APPLE_BUNDLE_IDENTIFIER = /\[__APPLE_BUNDLE_IDENTIFIER__\]/;

/**
 * Lib - Regex - Apple Bundle Identifier Segment.
 *
 * Validates one non-empty dot-separated Apple bundle identifier component
 * against the character set documented for CFBundleIdentifier values.
 *
 * @since 0.32.0
 */
export const LIB_REGEX_APPLE_BUNDLE_IDENTIFIER_SEGMENT = /^[A-Za-z0-9-]+$/;

/**
 * Lib - Regex - Android Gradle Version Code.
 *
 * Captures a numeric Android versionCode assignment in Kotlin or Groovy Gradle
 * files while preserving surrounding whitespace and comments.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_ANDROID_GRADLE_VERSION_CODE = /^(\s*versionCode\s*(?:=\s*)?)(\d+)(\s*(?:\/\/.*)?)$/;

/**
 * Lib - Regex - Android Gradle Version Name.
 *
 * Captures an Android versionName assignment in Kotlin or Groovy Gradle files
 * while preserving quote style, whitespace, and comments.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_ANDROID_GRADLE_VERSION_NAME = /^(\s*versionName\s*(?:=\s*)?)(["'])([^"']+)(["'])(\s*(?:\/\/.*)?)$/;

/**
 * Lib - Regex - Jarsigner Verbose Entry.
 *
 * Captures the marker letters (such as "sm") and the entry name from one
 * "jarsigner -verify -verbose" entry line. Unsigned entries have no "s".
 *
 * @since 0.59.0
 */
export const LIB_REGEX_JARSIGNER_VERBOSE_ENTRY = /^\s*([A-Za-z?]*)\s*\d+\s+[A-Z][a-z]{2}\s+[A-Z][a-z]{2}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2}\s+\S+\s+\d{4}\s+(\S.*)$/;

/**
 * Lib - Regex - Jarsigner Jar Input Stream Warning.
 *
 * Matches one whole jarsigner line saying an entry
 * "is signed in JarFile but is not signed in JarInputStream", which Gradle
 * prints for every entry. Lines with other text still get checked.
 *
 * @since 0.59.0
 */
export const LIB_REGEX_JARSIGNER_JAR_INPUT_STREAM_WARNING = /^\s*-?\s*Entry \S+ is signed in JarFile but is not signed in JarInputStream\.?\s*$/;

/**
 * Lib - Regex - Jarsigner Signature File.
 *
 * Matches the manifest and signature block entries under META-INF, which
 * jarsigner lists without the "s" marker even in a fully signed archive.
 *
 * @since 0.59.0
 */
export const LIB_REGEX_JARSIGNER_SIGNATURE_FILE = /^META-INF\/(?:MANIFEST\.MF|[^/]+\.(?:SF|RSA|DSA|EC)|SIG-[^/]+)$/;

/**
 * Lib - Regex - Jarsigner Unsigned Warning.
 *
 * Matches jarsigner warnings that some entries are unsigned, not signed, not
 * covered by the signature, or not integrity-checked.
 *
 * @since 0.59.0
 */
export const LIB_REGEX_JARSIGNER_UNSIGNED_WARNING = /\bunsigned entr(?:y|ies)\b|\b(?:aren't|are not|isn't|is not) signed\b|\bnot covered\b|\bnot (?:been )?integrity-checked\b/;

/**
 * Lib - Regex - Apple Pbxproj Current Project Version.
 *
 * Captures every Xcode build-number assignment in a checked-in project file so
 * Apple app releases can keep all targets on one monotonically increasing build.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_APPLE_PBXPROJ_CURRENT_PROJECT_VERSION = /(\bCURRENT_PROJECT_VERSION = )(\d+)(;)/;

/**
 * Lib - Regex - Apple Pbxproj Marketing Version.
 *
 * Captures every Xcode marketing-version assignment in a checked-in project file
 * so Nova can synchronize it with the workspace package version during release.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_APPLE_PBXPROJ_MARKETING_VERSION = /(\bMARKETING_VERSION = )([^;]+)(;)/;

/**
 * Lib - Regex - Apple Xcodegen Current Project Version.
 *
 * Captures a CURRENT_PROJECT_VERSION scalar while retaining indentation, quote
 * style, and trailing comments in Nova-owned XcodeGen project definitions.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_APPLE_XCODEGEN_CURRENT_PROJECT_VERSION = /^(\s*CURRENT_PROJECT_VERSION:\s*)(["']?)(\d+)(["']?)(\s*(?:#.*)?)$/;

/**
 * Lib - Regex - Apple Xcodegen Marketing Version.
 *
 * Captures a MARKETING_VERSION scalar while retaining indentation, quote style,
 * and trailing comments in Nova-owned XcodeGen project definitions.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_APPLE_XCODEGEN_MARKETING_VERSION = /^(\s*MARKETING_VERSION:\s*)(["']?)([^"'\s#]+)(["']?)(\s*(?:#.*)?)$/;

/**
 * Lib - Regex - Cargo Bare Key Character.
 *
 * Matches one character that may appear in a TOML bare key, which is a letter, a digit,
 * a dash, or an underscore, so the Cargo scanner can read keys one character at a time.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_CARGO_BARE_KEY_CHARACTER = /^[A-Za-z0-9_-]$/;

/**
 * Lib - Regex - Cargo Glob.
 *
 * Matches any glob character in a Cargo workspace "members" or "exclude" path, so
 * Nova can refuse patterns it cannot expand the same way Cargo does.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_CARGO_GLOB = /[*?[\]{}]/;

/**
 * Lib - Regex - Cargo Lock Reference.
 *
 * Captures the name and version of a "name version" reference in a Cargo.lock
 * dependencies array. References that also name a source never match.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_CARGO_LOCK_REFERENCE = /^(\S+) ([^\s()]+)$/;

/**
 * Lib - Regex - Native Plain Version.
 *
 * Matches a literal Android versionName or Apple MARKETING_VERSION value such as "1.2.3",
 * so build variables and string templates are never rewritten as if they were versions.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_PLAIN_VERSION = /^[0-9A-Za-z][0-9A-Za-z.+-]*$/;

/**
 * Lib - Regex - Native Identifier Character.
 *
 * Matches one character of a Gradle or build-setting identifier, so the strict
 * version scanner can find whole names such as versionName and MARKETING_VERSION.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_IDENTIFIER_CHARACTER = /^[A-Za-z0-9_]$/;

/**
 * Lib - Regex - Native Gradle Version Name Line.
 *
 * Captures a whole-line versionName assignment to a quoted literal, with comments already
 * blanked, so string templates, expressions, and one-line blocks never match.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_GRADLE_VERSION_NAME_LINE = /^(\s*versionName\s*(?:=\s*)?)(["'])([^"'\\$]*)(["'])\s*$/;

/**
 * Lib - Regex - Native Xcodegen Marketing Version Line.
 *
 * Captures a block-style MARKETING_VERSION mapping on its own line, with comments already
 * blanked, so flow mappings and multi-key lines never match.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_XCODEGEN_MARKETING_VERSION_LINE = /^(\s*MARKETING_VERSION:[ \t]*)(["']?)([^"'\s]*)(["']?)\s*$/;

/**
 * Lib - Regex - Native Pbxproj Marketing Version Assignment.
 *
 * Captures a MARKETING_VERSION build setting with a bare or double-quoted value,
 * read from the start of the setting with comments already blanked.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_PBXPROJ_MARKETING_VERSION_ASSIGNMENT = /^(MARKETING_VERSION[ \t]*=[ \t]*)("?)([^";\s]*)("?)[ \t]*;/;

/**
 * Lib - Regex - Native Pbxproj Bare Value.
 *
 * Matches a value an Xcode project file may hold without quotes, so a version with
 * other characters, such as build metadata after a plus sign, is written quoted.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_PBXPROJ_BARE_VALUE = /^[A-Za-z0-9._/-]+$/;

/**
 * Lib - Regex - Native Yaml Number Like.
 *
 * Matches a value YAML would read as a number when unquoted, such as "2.0",
 * so an unquoted XcodeGen version that would lose its text is written quoted.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_YAML_NUMBER_LIKE = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/;

/**
 * Lib - Regex - Native Yaml Block Scalar Header.
 *
 * Matches a YAML line ending in a "|" or ">" block scalar indicator, with optional
 * indentation and chomping indicators, so the lines that follow are read as text.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_YAML_BLOCK_SCALAR_HEADER = /(?:^|[ \t])[|>](?:[1-9][+-]?|[+-][1-9]?)?$/;

/**
 * Lib - Regex - Native Yaml Sequence Prefix.
 *
 * Matches the indentation and any "- " sequence markers at the start of a YAML line,
 * so the column of the key that owns a block scalar can be measured.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_NATIVE_YAML_SEQUENCE_PREFIX = /^(?:[ \t]*-(?=[ \t]|$))*[ \t]*/;

/**
 * Lib - Regex - Placeholder Astro Adapter.
 *
 * Matches the adapter selection token used by the Astro scaffold. The shared
 * resolver replaces it only after validating the selected server mode.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_ASTRO_ADAPTER = /\[__ASTRO_ADAPTER__\]/;

/**
 * Lib - Regex - Placeholder Astro Rendering.
 *
 * Matches the rendering-mode token used by the Astro scaffold. It remains
 * distinct from the universal output-directory option.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_ASTRO_RENDERING = /\[__ASTRO_RENDERING__\]/;

/**
 * Lib - Regex - Placeholder Serverless Target.
 *
 * Matches the deployment-target token used by the serverless tool scaffold.
 * The scaffold resolver uses the validated answer to select one target layer.
 *
 * @since 0.32.0
 */
export const LIB_REGEX_PLACEHOLDER_SERVERLESS_TARGET = /\[__SERVERLESS_TARGET__\]/;

/**
 * Lib - Regex - Placeholder Custom Donation.
 *
 * Matches the "[__CUSTOM_DONATION__]" token in the FUNDING.yml template. Used by
 * the funding generator to insert custom donation URLs.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_CUSTOM_DONATION = /\[__CUSTOM_DONATION__\]/;

/**
 * Lib - Regex - Placeholder Docker Runtime Directives.
 *
 * Matches the "[__DOCKER_RUNTIME_DIRECTIVES__]" token in the shared Node.js
 * Dockerfile template so each Docker profile can add only its runtime contract.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCKER_RUNTIME_DIRECTIVES = /\[__DOCKER_RUNTIME_DIRECTIVES__\]/;

/**
 * Lib - Regex - Placeholder Docker Architectures.
 *
 * Matches the architecture list used by generated container publishing
 * workflows after Nova normalizes the selected platform names.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCKER_ARCHITECTURES = /\[__DOCKER_ARCHITECTURES__\]/;

/**
 * Lib - Regex - Placeholder Docker Image.
 *
 * Matches the shared yes-or-no Docker scaffold selection token. Framework
 * scaffolds use it to coordinate config output and packaging.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCKER_IMAGE = /\[__DOCKER_IMAGE__\]/;

/**
 * Lib - Regex - Placeholder Docker Publish.
 *
 * Matches the registry selection token used by Docker image scaffolding. The
 * selected registry determines which root workflow layer is emitted.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCKER_PUBLISH = /\[__DOCKER_PUBLISH__\]/;

/**
 * Lib - Regex - Pattern Docker Hub Category Slug.
 *
 * Accepts lowercase words separated by single dashes, matching Docker Hub's
 * public category slugs.
 *
 * @since 0.40.0
 */
export const LIB_REGEX_PATTERN_DOCKER_HUB_CATEGORY_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Lib - Regex - Pattern Docker Image Component.
 *
 * Accepts one lowercase Docker coordinate component with single separators.
 * Registry hosts, paths, tags, and digests are excluded.
 *
 * @since 0.40.0
 */
export const LIB_REGEX_PATTERN_DOCKER_IMAGE_COMPONENT = /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/;

/**
 * Lib - Regex - Pattern Docker Health Path.
 *
 * Accepts an absolute HTTP path without whitespace, query parameters, fragments,
 * or shell metacharacters for generated local appliance health requests.
 *
 * @since 0.43.1
 */
export const LIB_REGEX_PATTERN_DOCKER_HEALTH_PATH = /^\/[A-Za-z0-9._~/-]*$/;

/**
 * Lib - Regex - Pattern Docker Runtime Path.
 *
 * Accepts literal workspace-relative path characters for runtime assets while
 * excluding whitespace, shell syntax, and Docker COPY glob syntax.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_PATTERN_DOCKER_RUNTIME_PATH = /^[A-Za-z0-9._/-]+$/;

/**
 * Lib - Regex - Pattern Docker Argument Name.
 *
 * Accepts one Dockerfile ARG or ENV variable name. Rendered build arguments and
 * runtime environment keys must match it before they reach the Dockerfile.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_ARGUMENT_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;

/**
 * Lib - Regex - Pattern Docker Copy Path.
 *
 * Accepts one literal COPY source or destination path. Whitespace, quotes, and
 * shell syntax are excluded so the path can be written without quoting.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_COPY_PATH = /^[A-Za-z0-9._@+/-]+$/;

/**
 * Lib - Regex - Pattern Docker Image Reference.
 *
 * Accepts a pinned base image reference such as "node:24-trixie-slim" with an
 * optional "@sha256:" digest. Whitespace and shell syntax are excluded.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_IMAGE_REFERENCE = /^[A-Za-z0-9][A-Za-z0-9._/:-]*(?:@sha256:[a-f0-9]{64})?$/;

/**
 * Lib - Regex - Pattern Docker Label Key.
 *
 * Accepts one lowercase OCI-style label key such as "com.example.role". The
 * runtime image appends project labels after Nova's OCI annotations.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_LABEL_KEY = /^[a-z0-9][a-z0-9._-]*$/;

/**
 * Lib - Regex - Pattern Docker Package Name.
 *
 * Accepts one Debian package name for the runtime apt-get install list. The
 * optional version is validated separately because it may name a build argument.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_PACKAGE_NAME = /^[a-z0-9][a-z0-9+.-]*$/;

/**
 * Lib - Regex - Pattern Docker Plain Value.
 *
 * Accepts a single-line value without whitespace or quotes, such as a package
 * version, a Compose port mapping, a device path, or a volume source.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_PLAIN_VALUE = /^[^\s"'#]+$/;

/**
 * Lib - Regex - Pattern Docker Script Name.
 *
 * Accepts one package.json script name such as "build" or "build:web" for the
 * workspace build step of the generated build stage.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_SCRIPT_NAME = /^[A-Za-z0-9:._-]+$/;

/**
 * Lib - Regex - Pattern Docker Single Line.
 *
 * Accepts text that stays on one line. Comments, commands, and environment
 * values copied into generated files must not inject extra lines.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_SINGLE_LINE = /^[^\r\n]*$/;

/**
 * Lib - Regex - Pattern Docker Stage From.
 *
 * Captures the base and the stage name of one "FROM <base> AS <name>" line,
 * including an optional "--platform" flag, in a project stage fragment.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_STAGE_FROM = /^FROM\s+(?:--platform=\S+\s+)?(\S+)\s+AS\s+(\S+)\s*$/;

/**
 * Lib - Regex - Pattern Docker Stage Name.
 *
 * Accepts one lowercase Dockerfile stage, Compose project, Compose service, or
 * network name with single separators between words.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_STAGE_NAME = /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/;

/**
 * Lib - Regex - Pattern Docker Find Name.
 *
 * Accepts one "find -name" glob such as "*.sh" for project executables that
 * need the same line-ending and permission fix as the Nova rootfs.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_FIND_NAME = /^[A-Za-z0-9*?._-]+$/;

/**
 * Lib - Regex - Pattern Docker File Mode.
 *
 * Accepts one octal file mode such as "0755" for the COPY "--chmod" flag of a
 * declared runtime copy.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_FILE_MODE = /^[0-7]{3,4}$/;

/**
 * Lib - Regex - Pattern Docker Identity.
 *
 * Accepts one user or "user:group" pair, by name or number, for the COPY
 * "--chown" flag and the Compose "user" field.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_IDENTITY = /^[A-Za-z0-9._-]+(?::[A-Za-z0-9._-]+)?$/;

/**
 * Lib - Regex - Pattern Docker Capability.
 *
 * Accepts one Linux capability name such as "NET_ADMIN" for the Compose
 * "cap_add" list.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_DOCKER_CAPABILITY = /^[A-Z][A-Z0-9_]*$/;

/**
 * Lib - Regex - Placeholder Docusaurus Content.
 *
 * Matches the docs-only or docs-and-blog content selection token. It controls
 * both preset configuration and optional blog starter content.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCUSAURUS_CONTENT = /\[__DOCUSAURUS_CONTENT__\]/;

/**
 * Lib - Regex - Placeholder Docusaurus Preset.
 *
 * Matches the "[__DOCUSAURUS_PRESET__]" token in the Docusaurus scaffold
 * template. Used by the scaffold library to insert the selected Nova preset.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCUSAURUS_PRESET = /\[__DOCUSAURUS_PRESET__\]/;

/**
 * Lib - Regex - Placeholder Homebridge Custom UI.
 *
 * Matches the custom Config UI selection token used by the Homebridge scaffold.
 * Its replacement is a JSON boolean rather than the internal answer label.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_HOMEBRIDGE_CUSTOM_UI = /\[__HOMEBRIDGE_CUSTOM_UI__\]/;

/**
 * Lib - Regex - Placeholder Entity Name.
 *
 * Matches the "[__ENTITY_NAME__]" token in license templates. Used by the license
 * generator to insert the copyright holder name.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_ENTITY_NAME = /\[__ENTITY_NAME__\]/;

/**
 * Lib - Regex - Placeholder First Commit Year.
 *
 * Matches the "[__FIRST_COMMIT_YEAR__]" token in template files. Reserved for
 * generators that insert the year of the first git commit.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_FIRST_COMMIT_YEAR = /\[__FIRST_COMMIT_YEAR__\]/;

/**
 * Lib - Regex - Placeholder GitHub Org.
 *
 * Matches the "[__GITHUB_ORG__]" token in template files. Reserved for generators
 * that insert the GitHub organization name.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_GITHUB_ORG = /\[__GITHUB_ORG__\]/;

/**
 * Lib - Regex - Placeholder GitHub Repo.
 *
 * Matches the "[__GITHUB_REPO__]" token in issue templates. Used by the issue-template
 * generator to insert the repository slug.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_GITHUB_REPO = /\[__GITHUB_REPO__\]/;

/**
 * Lib - Regex - Placeholder GitHub Sponsor.
 *
 * Matches the "[__GITHUB_SPONSOR__]" token in templates. Used by the funding and
 * issue-template generators for sponsor usernames.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_GITHUB_SPONSOR = /\[__GITHUB_SPONSOR__\]/;

/**
 * Lib - Regex - Placeholder GitHub URL.
 *
 * Matches the "[__GITHUB_URL__]" token in template files. Reserved for generators
 * that insert the full GitHub repository URL.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_GITHUB_URL = /\[__GITHUB_URL__\]/;

/**
 * Lib - Regex - Placeholder Legal Agreements.
 *
 * Matches the "[__LEGAL_AGREEMENTS__]" token in issue templates. Used by the issue-template
 * generator to insert legal agreement checkboxes.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_LEGAL_AGREEMENTS = /\[__LEGAL_AGREEMENTS__\]/;

/**
 * Lib - Regex - Placeholder Legal Label.
 *
 * Matches the "[__LEGAL_LABEL__]" token in issue templates. Used by the issue-template
 * generator to insert the legal checkbox label.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_LEGAL_LABEL = /\[__LEGAL_LABEL__\]/;

/**
 * Lib - Regex - Placeholder Legal Links.
 *
 * Matches the "[__LEGAL_LINKS__]" token in issue templates. Used by the issue-template
 * generator to insert legal document hyperlinks.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_LEGAL_LINKS = /\[__LEGAL_LINKS__\]/;

/**
 * Lib - Regex - Placeholder npm Package.
 *
 * Matches the "[__NPM_PACKAGE__]" token in template files. Reserved for generators
 * that insert the npm package name.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_NPM_PACKAGE = /\[__NPM_PACKAGE__\]/;

/**
 * Lib - Regex - Placeholder Our.
 *
 * Matches the "[__OUR__]" pronoun token in issue templates. Used by the issue-template
 * generator to insert the organization possessive pronoun.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_OUR = /\[__OUR__\]/;

/**
 * Lib - Regex - Placeholder Platform Badges.
 *
 * Matches the "[__PLATFORM_BADGES__]" token in the README template. Used by the
 * read-me generator to insert platform badge images.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PLATFORM_BADGES = /\[__PLATFORM_BADGES__\]/;

/**
 * Lib - Regex - Placeholder Question Fields.
 *
 * Matches the "[__QUESTION_FIELDS__]" token in issue templates. The issue-template
 * generator replaces it with the global, repo-type, and custom questions of that form.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PLACEHOLDER_QUESTION_FIELDS = /\[__QUESTION_FIELDS__\]/;

/**
 * Lib - Regex - Placeholder Documentation Check.
 *
 * Matches the "[__DOCUMENTATION_CHECK__]" token in the bug report template. It becomes
 * the linked documentation checkbox, or nothing when no documentation link exists.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCUMENTATION_CHECK = /\[__DOCUMENTATION_CHECK__\]/;

/**
 * Lib - Regex - Placeholder Documentation URL.
 *
 * Matches the "[__DOCUMENTATION_URL__]" token in issue-template fragments. It holds
 * urls.documentation, or the repository README on GitHub when that is not set.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PLACEHOLDER_DOCUMENTATION_URL = /\[__DOCUMENTATION_URL__\]/;

/**
 * Lib - Regex - Placeholder Sponsor Notice.
 *
 * Matches the "[__SPONSOR_NOTICE__]" token in the support request template. It becomes
 * the sponsor-gated notice only when support is sponsor-gated.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PLACEHOLDER_SPONSOR_NOTICE = /\[__SPONSOR_NOTICE__\]/;

/**
 * Lib - Regex - Placeholder Sponsor Check.
 *
 * Matches the "[__SPONSOR_CHECK__]" token in the support request template. It becomes
 * the sponsor checkbox only when support is sponsor-gated.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PLACEHOLDER_SPONSOR_CHECK = /\[__SPONSOR_CHECK__\]/;

/**
 * Lib - Regex - Placeholder Contributors Note.
 *
 * Matches the "[__CONTRIBUTORS_NOTE__]" token in the sponsor notice. It becomes a note
 * pointing at the documentation, when linked, and the "SPONSOR_EXEMPT" file.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PLACEHOLDER_CONTRIBUTORS_NOTE = /\[__CONTRIBUTORS_NOTE__\]/;

/**
 * Lib - Regex - Placeholder Pfsense Config Name.
 *
 * Matches the "[__PFSENSE_CONFIG_NAME__]" token.
 * The pfSense package system removes slug separators from configuration keys.
 * Generated PHP uses the normalized result when reading settings.
 *
 * @since 0.31.0
 */
export const LIB_REGEX_PLACEHOLDER_PFSENSE_CONFIG_NAME = /\[__PFSENSE_CONFIG_NAME__\]/;

/**
 * Lib - Regex - Placeholder Pfsense Port Comment.
 *
 * Matches the "[__PFSENSE_PORT_COMMENT__]" token in the pfSense port Makefile.
 * The pfSense scaffold fills it with the same COMMENT the sync-identity recipe writes.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PLACEHOLDER_PFSENSE_PORT_COMMENT = /\[__PFSENSE_PORT_COMMENT__\]/;

/**
 * Lib - Regex - Placeholder Pfsense Update API URL.
 *
 * Matches the "[__PFSENSE_UPDATE_API_URL__]" token in pfSense scaffold files.
 * GitHub repositories receive their latest-release API endpoint.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PFSENSE_UPDATE_API_URL = /\[__PFSENSE_UPDATE_API_URL__\]/;

/**
 * Lib - Regex - Placeholder Pfsense Update Default Frequency.
 *
 * Matches the "[__PFSENSE_UPDATE_DEFAULT_FREQUENCY__]" token in the pfSense
 * settings schema. Unsupported repositories default update checks to Never.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PFSENSE_UPDATE_DEFAULT_FREQUENCY = /\[__PFSENSE_UPDATE_DEFAULT_FREQUENCY__\]/;

/**
 * Lib - Regex - Placeholder Pfsense Update Download Prefix.
 *
 * Matches the "[__PFSENSE_UPDATE_DOWNLOAD_PREFIX__]" token in pfSense scaffold
 * files. Release assets must remain beneath this generated GitHub URL.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PFSENSE_UPDATE_DOWNLOAD_PREFIX = /\[__PFSENSE_UPDATE_DOWNLOAD_PREFIX__\]/;

/**
 * Lib - Regex - Placeholder Pfsense Update Settings Description.
 *
 * Matches the "[__PFSENSE_UPDATE_SETTINGS_DESCRIPTION__]" token in the pfSense
 * settings schema. The generated text explains update availability.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PFSENSE_UPDATE_SETTINGS_DESCRIPTION = /\[__PFSENSE_UPDATE_SETTINGS_DESCRIPTION__\]/;

/**
 * Lib - Regex - Placeholder Privacy Policy.
 *
 * Matches the "[__PRIVACY_POLICY__]" token in issue templates. Used by the issue-template
 * generator to insert the privacy policy URL.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PRIVACY_POLICY = /\[__PRIVACY_POLICY__\]/;

/**
 * Lib - Regex - Placeholder Project Author Email.
 *
 * Matches the "[__PROJECT_AUTHOR_EMAIL__]" token in scaffold templates.
 * Generated package metadata uses the value as its maintainer address.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_AUTHOR_EMAIL = /\[__PROJECT_AUTHOR_EMAIL__\]/;

/**
 * Lib - Regex - Placeholder Project Bugs.
 *
 * Matches the "[__PROJECT_BUGS__]" token in scaffold templates.
 * Generated package metadata uses the value for its issue tracker.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_BUGS = /\[__PROJECT_BUGS__\]/;

/**
 * Lib - Regex - Placeholder Project Description.
 *
 * Matches the "[__PROJECT_DESCRIPTION__]" token in the README template. Used by
 * the read-me generator to insert the project tagline.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_DESCRIPTION = /\[__PROJECT_DESCRIPTION__\]/;

/**
 * Lib - Regex - Placeholder Project Documentation.
 *
 * Matches the "[__PROJECT_DOCUMENTATION__]" token in scaffold templates.
 * Generated package pages use the value for their documentation link.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_DOCUMENTATION = /\[__PROJECT_DOCUMENTATION__\]/;

/**
 * Lib - Regex - Placeholder Project Fund Sources.
 *
 * Matches the "[__PROJECT_FUND_SOURCES__]" token in scaffold templates.
 * Generated package pages use the value for their funding links.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_FUND_SOURCES = /\[__PROJECT_FUND_SOURCES__\]/;

/**
 * Lib - Regex - Placeholder Project Homepage.
 *
 * Matches the "[__PROJECT_HOMEPAGE__]" token in template files. Reserved for generators
 * that insert the project homepage URL.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_HOMEPAGE = /\[__PROJECT_HOMEPAGE__\]/;

/**
 * Lib - Regex - Placeholder Project License.
 *
 * Matches the "[__PROJECT_LICENSE__]" token in scaffold templates.
 * Generated package pages use the value for their license link.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_LICENSE = /\[__PROJECT_LICENSE__\]/;

/**
 * Lib - Regex - Placeholder Project Link.
 *
 * Matches the "[__PROJECT_LINK__]" token in the README template. Used by the read-me
 * generator to insert the homepage hyperlink.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_LINK = /\[__PROJECT_LINK__\]/;

/**
 * Lib - Regex - Placeholder Project Logo URL.
 *
 * Matches the "[__PROJECT_LOGO_URL__]" token in the README template. Used by the read-me
 * generator to insert the project logo image.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_LOGO_URL = /\[__PROJECT_LOGO_URL__\]/;

/**
 * Lib - Regex - Placeholder Project Name.
 *
 * Matches the "[__PROJECT_NAME__]" token in the README template. Used by the read-me
 * generator to insert the display project name.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_NAME = /\[__PROJECT_NAME__\]/;

/**
 * Lib - Regex - Placeholder Project Repository.
 *
 * Matches the "[__PROJECT_REPOSITORY__]" token in scaffold templates.
 * Generated package pages use the value for their repository link.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_REPOSITORY = /\[__PROJECT_REPOSITORY__\]/;

/**
 * Lib - Regex - Placeholder Project Slug.
 *
 * Matches the "[__PROJECT_SLUG__]" token in scaffold templates. Used by the scaffold
 * library to insert the config project name.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_PROJECT_SLUG = /\[__PROJECT_SLUG__\]/;

/**
 * Lib - Regex - Placeholder Workspace Package Name.
 *
 * Matches the "[__WORKSPACE_PACKAGE_NAME__]" token in scaffold templates. The
 * scaffold pipeline replaces it with the canonical Nova workspace identity so
 * package manifests and nova.config.json registrations stay aligned.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PLACEHOLDER_WORKSPACE_PACKAGE_NAME = /\[__WORKSPACE_PACKAGE_NAME__\]/;

/**
 * Lib - Regex - Placeholder Workspace Relative Path.
 *
 * Matches the "[__WORKSPACE_RELATIVE_PATH__]" token in scaffold templates.
 * The scaffold pipeline replaces it with the workspace path from the root.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_WORKSPACE_RELATIVE_PATH = /\[__WORKSPACE_RELATIVE_PATH__\]/;

/**
 * Lib - Regex - Placeholder Workspace Identifier.
 *
 * Matches the "[__WORKSPACE_IDENTIFIER__]" token in scaffold templates. The
 * scaffold pipeline replaces it with a PascalCase source-code identifier.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_WORKSPACE_IDENTIFIER = /\[__WORKSPACE_IDENTIFIER__\]/;

/**
 * Lib - Regex - Placeholder Workspace Name.
 *
 * Matches the "[__WORKSPACE_NAME__]" token in scaffold templates. The scaffold
 * pipeline replaces it with the user-selected workspace slug.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_WORKSPACE_NAME = /\[__WORKSPACE_NAME__\]/;

/**
 * Lib - Regex - Placeholder Workspace Title.
 *
 * Matches the "[__WORKSPACE_TITLE__]" token in scaffold templates. The scaffold
 * pipeline replaces it with a title-cased workspace name for human-facing text.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_WORKSPACE_TITLE = /\[__WORKSPACE_TITLE__\]/;

/**
 * Lib - Regex - Placeholder Workspace Version.
 *
 * Matches the "[__WORKSPACE_VERSION__]" token in scaffold templates. The
 * scaffold pipeline resolves it from the workspace policy and the project's
 * configured SemVer or CalVer strategy.
 *
 * @since 0.34.0
 */
export const LIB_REGEX_PLACEHOLDER_WORKSPACE_VERSION = /\[__WORKSPACE_VERSION__\]/;

/**
 * Lib - Regex - Placeholder Synology Usr Local Link.
 *
 * Matches the optional /usr/local linker selection used by the Synology
 * package scaffold to decide whether conf/resource is generated.
 *
 * @since 0.50.0
 */
export const LIB_REGEX_PLACEHOLDER_SYNOLOGY_USR_LOCAL_LINK = /\[__SYNOLOGY_USR_LOCAL_LINK__\]/;

/**
 * Lib - Regex - Placeholder Rust Bindings.
 *
 * Matches the optional UniFFI bindings selection used by the Rust package
 * scaffold to decide whether the FFI and bindgen crates are generated.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_PLACEHOLDER_RUST_BINDINGS = /\[__RUST_BINDINGS__\]/;

/**
 * Lib - Regex - Placeholder Rust Crate Identifier.
 *
 * Matches the snake_case crate identifier that the Rust package scaffold
 * derives from the workspace name for `use` paths and library file names.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_PLACEHOLDER_RUST_CRATE_IDENTIFIER = /\[__RUST_CRATE_IDENTIFIER__\]/;

/**
 * Lib - Regex - Pattern Rust Crate Leading Digit.
 *
 * Matches a workspace name that begins with a digit. Cargo rejects package
 * names that start with a digit, so the Rust package scaffold stops early.
 *
 * @since 0.60.0
 */
export const LIB_REGEX_PATTERN_RUST_CRATE_LEADING_DIGIT = /^[0-9]/;

/**
 * Lib - Regex - Placeholder Terms Of Use.
 *
 * Matches the "[__TERMS_OF_USE__]" token in issue templates. Used by the issue-template
 * generator to insert the terms of use URL.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_TERMS_OF_USE = /\[__TERMS_OF_USE__\]/;

/**
 * Lib - Regex - Placeholder Vite Framework.
 *
 * Matches the framework selection token used by the Vite scaffold. The answer
 * selects a complete source, ESLint, and TypeScript template layer.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_VITE_FRAMEWORK = /\[__VITE_FRAMEWORK__\]/;

/**
 * Lib - Regex - Placeholder Vite Pwa.
 *
 * Matches the progressive-web-app selection token used by the Vite scaffold.
 * It selects either the empty or service-worker plugin layer.
 *
 * @since 0.29.0
 */
export const LIB_REGEX_PLACEHOLDER_VITE_PWA = /\[__VITE_PWA__\]/;

/**
 * Lib - Regex - Placeholder Us.
 *
 * Matches the "[__US__]" pronoun token in issue templates. Used by the issue-template
 * generator to insert the organization object pronoun.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_US = /\[__US__\]/;

/**
 * Lib - Regex - Placeholder We.
 *
 * Matches the "[__WE__]" pronoun token in issue templates. Used by the issue-template
 * generator to insert the organization subject pronoun.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_WE = /\[__WE__\]/;

/**
 * Lib - Regex - Placeholder Year Range.
 *
 * Matches the "[__YEAR_RANGE__]" token in license templates. Used by the license
 * generator to insert the copyright year or year range.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_PLACEHOLDER_YEAR_RANGE = /\[__YEAR_RANGE__\]/;

/**
 * Lib - Regex - URL Prefix Buy Me A Coffee.
 *
 * Tests whether a URL points to Buy Me a Coffee. Used by the read-me generator to
 * identify and render the correct donation badge.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_BUY_ME_A_COFFEE = /^https?:\/\/(?:www\.)?buymeacoffee\.com\//;

/**
 * Lib - Regex - URL Prefix Docker Hub.
 *
 * Tests and strips a Docker Hub repository URL prefix. Used by the read-me generator
 * to extract the Docker image name for badges.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_DOCKER_HUB = /^https?:\/\/hub\.docker\.com\/r\//;

/**
 * Lib - Regex - URL Prefix GitHub Sponsors.
 *
 * Tests and strips a GitHub Sponsors URL prefix. Used by funding, issue-template,
 * and read-me generators to extract sponsor usernames.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_GITHUB_SPONSORS = /^https?:\/\/github\.com\/sponsors\//;

/**
 * Lib - Regex - URL Prefix Ko-fi.
 *
 * Tests whether a URL points to Ko-fi. Used by the read-me generator to identify
 * and render the correct donation badge.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_KOFI = /^https?:\/\/(?:www\.)?ko-fi\.com\//;

/**
 * Lib - Regex - URL Prefix Liberapay.
 *
 * Tests whether a URL points to Liberapay. Used by the read-me generator to identify
 * and render the correct donation badge.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_LIBERAPAY = /^https?:\/\/(?:www\.)?liberapay\.com\//;

/**
 * Lib - Regex - URL Prefix npm Package.
 *
 * Tests and strips an npmjs.com package URL prefix. Used by the read-me generator to
 * extract the package name for badges.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_NPM_PACKAGE = /^https?:\/\/www\.npmjs\.com\/package\//;

/**
 * Lib - Regex - URL Prefix Open Collective.
 *
 * Tests whether a URL points to Open Collective. Used by the read-me generator to
 * identify and render the correct donation badge.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_OPEN_COLLECTIVE = /^https?:\/\/(?:www\.)?opencollective\.com\//;

/**
 * Lib - Regex - URL Prefix Patreon.
 *
 * Tests whether a URL points to Patreon. Used by the read-me generator to identify
 * and render the correct donation badge.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_PATREON = /^https?:\/\/(?:www\.)?patreon\.com\//;

/**
 * Lib - Regex - URL Prefix PayPal.
 *
 * Tests whether a URL points to PayPal, covering both paypal.com and paypal.me
 * domains. Used by the read-me generator to render donation badges.
 *
 * @since 0.11.0
 */
export const LIB_REGEX_URL_PREFIX_PAYPAL = /^https?:\/\/(?:www\.)?paypal\.(?:com|me)\//;

/**
 * Lib - Regex - Pattern Workflow Context Expression.
 *
 * Captures the inner expression from a GitHub Actions `${{ ... }}` context
 * reference. Used by the workflows generator to extract context expressions
 * from run-name strings.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_CONTEXT_EXPRESSION = /\$\{\{\s*(.+?)\s*\}\}/;

/**
 * Lib - Regex - Pattern Workflow Context Store Reference.
 *
 * Captures the context and name of each `vars.NAME` or `secrets.NAME` read
 * inside a GitHub Actions expression. Used by the workflows generator to list
 * the values a job's placeholder check covers.
 *
 * @since 0.52.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_CONTEXT_STORE_REFERENCE = /(?<![\w.])(secrets|vars)\.(\w+)/;

/**
 * Lib - Regex - Pattern Workflow Context Separator.
 *
 * Splits a GitHub Actions expression on top-level `||` operators.
 * Used by the workflows generator to separate fallback branches in publish
 * and jobs conditions.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_CONTEXT_SEPARATOR = /\s*\|\|\s*/;

/**
 * Lib - Regex - Pattern Workflow Context Wrapper End.
 *
 * Strips the trailing `}}` wrapper (with optional whitespace)
 * from a GitHub Actions expression. Used by the workflows generator for the
 * publish and jobs condition parsing.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_CONTEXT_WRAPPER_END = /\s*\}\}$/;

/**
 * Lib - Regex - Pattern Workflow Context Wrapper Start.
 *
 * Strips the leading `${{` wrapper (with optional whitespace)
 * from a GitHub Actions expression. Used by the workflows generator for the
 * publish and jobs condition parsing.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_CONTEXT_WRAPPER_START = /^\$\{\{\s*/;

/**
 * Lib - Regex - Pattern Workflow Name.
 *
 * Captures the workflow display name from a `name: "..."` line in a YAML
 * base file. Used by the workflows generator to resolve depends-on names.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_NAME = /^name:\s*"(.+)"/;

/**
 * Lib - Regex - Pattern Workflow On Block.
 *
 * Matches a top-level `on:` line at the start of any line
 * in a GitHub Actions YAML document. Used by the workflows test to assert
 * coexisting target jobs share a single trigger block.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_ON_BLOCK = /^on:/;

/**
 * Lib - Regex - Pattern Workflow Placeholder.
 *
 * Matches any `[__NAME__]` placeholder token in generated workflow YAML. Used
 * by the workflows test to assert that no unsubstituted template placeholders
 * leak into the emitted output.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_PLACEHOLDER = /\[__\w+__\]/;

/**
 * Lib - Regex - Pattern Workflow Run Name Capture.
 *
 * Captures the prefix and suffix surrounding a `${{ ... }}`
 * expression in a run-name string. Used by the workflows generator to rebuild
 * the merged run-name.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_RUN_NAME_CAPTURE = /^(.*?)\$\{\{.*?\}\}(.*)$/;

/**
 * Lib - Regex - Pattern Yml Extension.
 *
 * Matches a trailing `.yml` file extension. Used by the configure command
 * to strip the extension from trigger file names.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_YML_EXTENSION = /\.yml$/;

/**
 * Lib - Regex - Pattern Workflow Secret Reference.
 *
 * Captures the secret name from a GitHub Actions `${{ secrets.NAME }}` expression.
 * Used by the workflow-templates test to verify reverse coverage of metadata.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_SECRET_REFERENCE = /\$\{\{\s*secrets\.(\w+)\s*\}\}/;

/**
 * Lib - Regex - Pattern Workflow Var Reference.
 *
 * Captures the variable name from a GitHub Actions `${{ vars.NAME }}` expression.
 * Used by the workflow-templates test to verify reverse coverage of metadata.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_WORKFLOW_VAR_REFERENCE = /\$\{\{\s*vars\.(\w+)\s*\}\}/;

/**
 * Lib - Regex - Pattern Gh Version.
 *
 * Captures the version string from `gh --version` output. Used by sync-identity
 * to verify the installed gh CLI meets the minimum required version.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_GH_VERSION = /^gh version (\d+\.\d+\.\d+)/;

/**
 * Lib - Regex - Pattern GitHub Issue Form ID.
 *
 * Validates the "id" of an issue-form question. GitHub accepts letters, numbers,
 * hyphens, and underscores, and the custom-question schema checks each id with it.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_GITHUB_ISSUE_FORM_ID = /^[A-Za-z0-9_-]+$/;

/**
 * Lib - Regex - Pattern GitHub Label Color.
 *
 * Matches the six hexadecimal characters accepted by GitHub label settings.
 * The sync-labels recipe uses it before sending configuration to GitHub.
 *
 * @since 0.26.0
 */
export const LIB_REGEX_PATTERN_GITHUB_LABEL_COLOR = /^[0-9A-Fa-f]{6}$/;

/**
 * Lib - Regex - Pattern GitHub Owner.
 *
 * Validates a GitHub owner (user or organization) name. Used by parseGithub
 * to reject values containing shell metacharacters before interpolating into
 * gh command strings.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_GITHUB_OWNER = /^[A-Za-z0-9-]+$/;

/**
 * Lib - Regex - Pattern GitHub Repo.
 *
 * Validates a GitHub repository name. Used by parseGithub to reject values
 * containing shell metacharacters before interpolating into gh command strings.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_GITHUB_REPO = /^[A-Za-z0-9._-]+$/;

/**
 * Lib - Regex - Pattern GitHub Runner Label.
 *
 * Validates exact GitHub-hosted runner labels read from the runner-images list.
 * Labels contain lowercase letters, digits, dots, and dashes.
 *
 * @since 0.39.0
 */
export const LIB_REGEX_PATTERN_GITHUB_RUNNER_LABEL = /^[a-z0-9.-]+$/;

/**
 * Lib - Regex - Pattern GitHub Topic.
 *
 * Validates one GitHub repository topic: lowercase letters, numbers, and hyphens,
 * starting with a letter or number. The keyword limits check every topic with it.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_GITHUB_TOPIC = /^[a-z0-9][a-z0-9-]*$/;

/**
 * Lib - Regex - Pattern Homebridge Plugin Name.
 *
 * Matches a Homebridge plugin package name, "homebridge-" with an optional npm
 * scope. The Homebridge scaffold enforces this prefix on every plugin it creates.
 *
 * @since 0.49.0
 */
export const LIB_REGEX_PATTERN_HOMEBRIDGE_PLUGIN_NAME = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?homebridge-/;

/**
 * Lib - Regex - Pattern Rate Limit Reset.
 *
 * Captures the Unix epoch timestamp from an `X-RateLimit-Reset` header in GitHub
 * API error output. Used by sync-identity to report when the rate limit resets.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_RATE_LIMIT_RESET = /X-RateLimit-Reset:\s*(\d+)/;

/**
 * Lib - Regex - Pattern Topic TypeScript.
 *
 * Matches the literal word "typescript" anywhere in a string. Used by
 * sync-identity tests to verify duplicate keywords are sent once.
 *
 * @since 0.18.0
 */
export const LIB_REGEX_PATTERN_TOPIC_TYPESCRIPT = /typescript/;

/**
 * Lib - Regex - Pattern Double Quote.
 *
 * Matches a double-quote character for escaping inside YAML
 * double-quoted scalars.
 *
 * @since 0.22.2
 */
export const LIB_REGEX_PATTERN_DOUBLE_QUOTE = /"/;
