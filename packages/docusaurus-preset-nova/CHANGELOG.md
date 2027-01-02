# @cbnventures/docusaurus-preset-nova

## 0.71.2 - 2027-01-02

### FIXED
- The `AnnouncementBar` component now scopes dismissal keys properly, supports `siteStorage.type`, respects `isCloseable: false`, and avoids an SSR hydration flash.
- The Search Indexer now falls back to flat HTML (`trailingSlash: false`), skips trailing-slash-less non-content routes, resolves consumer-installed `@node-rs/jieba`, and registers bilingual `lunr.multi` pipelines.

## 0.71.1 - 2026-12-31

No changes.

## 0.71.0 - 2026-12-29

### ADDED
- The `defaultLocaleOnlyPaths` preset option keeps selected routes (such as legal pages) in the default locale on multi-locale sites. On non-default locales, matching routes are excluded from the sitemap, emit a canonical URL and `og:url` pointing to the default locale with only the default-locale `hreflang` link and `<meta name="robots" content="noindex">`, and rewrite matching footer section links to the default locale across all four footer variants. On any matching route, selecting another locale in the navbar locale dropdown navigates to that locale's home `baseUrl` instead of a localized copy of the route.

## 0.70.2 - 2026-12-26

### FIXED
- The Foundry Commons footer now uses the primary text color for section links and legal text in both light and dark themes, underlines section links on hover and keyboard focus, and adds horizontal padding to the legal bar on narrow screens so centered text stays clear of the back-to-top button.

## 0.70.1 - 2026-12-24

No changes.

## 0.70.0 - 2026-12-22

### UPDATED
- CookieGate embeds a privacy policy only when `cookieGate.privacyPolicy` points to a file. The preset no longer picks up `src/pages/privacy-policy.{mdx,md}` or `src/pages/privacy.{mdx,md}` on its own, so a site that relied on that must set `privacyPolicy` to its policy's path (for example `'src/pages/privacy-policy.mdx'`) to keep the policy in the banner. Leaving the option out now works the same as `false`.
- Fonts are now always self-hosted, so pages make no requests to Google at runtime. During `docusaurus build` and `docusaurus start`, the preset downloads the display, body, and code fonts (including any family set in `overrides.fonts`) from Google Fonts, keeps the WOFF2 files for every character set Google offers (such as Latin Extended, Cyrillic, and Vietnamese) in the weights it uses, and serves them from the site with local `@font-face` rules that keep each `unicode-range`, so browsers download only what a page needs. Pages no longer link to `fonts.googleapis.com` or `fonts.gstatic.com`, so visitors never send their IP address to Google before cookie consent. Downloaded files are cached in `.docusaurus/docusaurus-theme-nova/fonts/`, so later builds work offline; `docusaurus clear` removes them. When a font cannot be downloaded (for example, a first build without internet or a family name that is not on Google Fonts), the build stops with an error that names the family and weights and explains the fix, instead of falling back to Google.

### FIXED
- The CookieGate privacy policy popup no longer shows its title twice. A leading `#` heading in the policy file is now always dropped from the body, including when the title comes from `privacyPolicy.title` or the file's frontmatter.

## 0.69.0 - 2026-12-21

### ADDED
- Added centered-screen modal (`position: 'center'`) support and preset styling for CookieGate across all Nova presets (`envoy`, `foundry`, `lantern`, `marshal`, `sentinel`, `signal`, and `sample`), including `36rem` modal width, dimmed blurred backdrop without double-dimming across dismissible and mandatory modes, light/dark modal elevation, responsive mobile padding, and demo banner `position: 'center'` validation and Escape/backdrop dismiss support.

## 0.68.0 - 2026-12-19

### FIXED
- TerminalFrame horizontal wrapping on narrow screens so terminal lines stay unwrapped (white-space: pre) and scroll horizontally without breaking Unicode box borders or CLI help columns.

## 0.67.0 - 2026-12-19

No changes.

## 0.66.0 - 2026-12-17

### ADDED
- Automatic embedded privacy policy pass-through from `@cbnventures/docusaurus-preset-nova` into `cbnventures/cookiegate` v2.0.0+ via `<script id="cookiegate-policy" type="application/json">` and `data-policy-element="cookiegate-policy"`, with auto-detection of `src/pages/privacy-policy.{mdx,md}` and `src/pages/privacy.{mdx,md}`, explicit `cookieGate.privacyPolicy` (`false`, relative path string, or `{ path, title, lastUpdated }`), multi-locale resolution, and optional deterministic `lastUpdated` extraction.

## 0.65.1 - 2026-12-16

No changes.

## 0.65.0 - 2026-12-15

### UPDATED
- With `cookieGate` set, the preset's Google Analytics, Meta Pixel, and Microsoft Clarity now run after CookieGate consent instead of staying off. Nothing is added to the page head before consent. Each tracker loads only after the visitor allows its CookieGate tag (`google_analytics`, `meta_pixel`, or `microsoft_clarity` by default, changeable with `cookieGate.tags`) and stops, with its cookies deleted, when the visitor takes that back. Google Analytics counts page changes through its own history tracking, as it does without CookieGate.

### ADDED
- Set `cookieGate: { demo: true }` to show a demo CookieGate banner without a CookieGate server. It looks like the default CookieGate banner, uses the preset styling, lists two sample analytics categories instead of real vendors, and says it is a demo powered by CookieGate. Its buttons, preferences panel, and footer **Your Privacy Choices** button work, but choices stay in the open page: nothing is saved or sent, no CookieGate script loads, and no analytics run.
- CookieGate banners now match the active preset automatically. When `cookieGate` is set, Nova loads a small stylesheet for that preset that maps its colors, fonts, corners, and shadows to the CookieGate `--cg-*` style variables and restyles the banner title, buttons, and preference rows, in light and dark mode. Each preset has its own look for every CookieGate design (`docs-native`, `minimal-bar`, `floating-card`, and `frosted-glass`), and the design you pick in CookieGate decides which one shows. Real banners need CookieGate v1.1.0 or later for these looks; older versions show the default look. Accept and reject keep one shared button style, and sites without `cookieGate` load nothing extra.
- The CookieGate demo banner can show any CookieGate design and position. Set `design` (`docs-native`, `minimal-bar`, `floating-card`, or `frosted-glass`) and `position` (`bottom-right`, `bottom-left`, or `bottom-bar`) next to `demo: true`. Any other value stops the build with an error that lists the allowed values. Without them, the demo shows the `docs-native` banner in the bottom-right corner.

## 0.64.1 - 2026-12-15

No changes.

## 0.64.0 - 2026-12-14

No changes.

## 0.63.0 - 2026-12-13

### ADDED
- Added the `cookieGate` preset option (`endpoint` and `bannerId`), which injects the deferred CookieGate `/v1/banner.js` script, renders a localized "Your Privacy Choices" button with retry handling across all four footer variants, and leaves direct preset analytics off while `cookieGate` is enabled.

### REMOVED
- Removed `@docusaurus/plugin-google-tag-manager` and the `analytics.gtm` preset option.

## 0.62.2 - 2026-12-12

No changes.

## 0.62.1 - 2026-12-12

No changes.

## 0.62.0 - 2026-12-11

No changes.

## 0.61.2 - 2026-12-09

No changes.

## 0.61.1 - 2026-12-09

No changes.

## 0.61.0 - 2026-12-08

No changes.

## 0.60.0 - 2026-12-07

No changes.

## 0.59.0 - 2026-12-07

No changes.

## 0.58.0 - 2026-12-02

No changes.

## 0.57.0 - 2026-12-02

No changes.

## 0.56.1 - 2026-12-01

No changes.

## 0.56.0 - 2026-12-01

No changes.

## 0.55.0 - 2026-11-30

No changes.

## 0.54.0 - 2026-11-27

### FIXED
- Site `warning` and `danger` color overrides now apply in the Envoy, Foundry, Marshal and Sentinel presets, which had been replacing them with their own values, and in Lantern's warning and danger callouts.

### ADDED
- TerminalFrame line classes (`info`, `prompt`, `muted`, `heading`, `body`) color captured CLI output without site CSS.
- A `success` color, set per site like `warning` and `danger`, gives sites a themed green for OK and passed states in every preset.

## 0.53.0 - 2026-11-27

### FIXED
- Long inline code, such as a URL or a method name, wraps inside its box instead of making docs pages scroll sideways on phones.

## 0.52.0 - 2026-11-26

No changes.

## 0.51.0 - 2026-11-26

### ADDED
- Google Analytics, Meta Pixel, and Microsoft Clarity options under `analytics` (`googleAnalytics.measurementId`, `metaPixel.pixelId`, `clarity.projectId`), which load each tag directly on every page without Google Tag Manager. `analytics.gtm` keeps working alongside them.

## 0.50.1 - 2026-11-22

### FIXED
- Navbar dropdown, docs version, locale, and More menus open just below the navbar instead of overlapping its bottom edge.

## 0.50.0 - 2026-11-22

### UPDATED
- Terminology block, which now explains a term in its own tooltip that opens on hover, keyboard focus, or tap, stays inside the screen, follows the preset's colors in light and dark, and, for linked terms, opens the page on a second tap.
- Tests now report coverage through a `check:coverage` script, which fails when line, function, branch or statement coverage drops below the project minimum, and the README badges now include that coverage.
- Typewriter block, whose cycling words now take the preset's primary color and are followed by a blinking caret, which stays still when the reader prefers reduced motion.
- BrowserFrame and TerminalFrame blocks, which now size their window chrome and terminal text to the frame's width within readable limits instead of scaling it like an image, so the tab, address bar and title stay legible on phones and stop growing on wide pages, and narrow terminal frames wrap long lines.

### FIXED
- Showcase block, whose view now keeps a gap below the heading, description, and link instead of sitting flush against them when the content has no top margin of its own.
- Navbar items in the marshal preset's Compass bar move into the More menu when the bar runs out of room, instead of pushing search and the color toggle off the screen.
- The mobile docs navigation button keeps the arrows between path sections when the path is long, and shortens each section name with an ellipsis instead of squeezing the arrows away.
- Envoy's navbar links, dropdowns, and mobile menu rows show envoy's own keyboard focus ring instead of the browser's default outline.
- Lantern navbar titles keep room after the last letter, so the italic display face no longer has its final glyph cut off, as with the closing "f" in "Shelf".
- Compass navbar actions stay on the right edge on narrow screens, where Lantern hides the nav links and the menu and color mode buttons used to sit right next to the logo.
- Mobile docs navigation panel, which now expands and collapses a section when its name is tapped instead of opening the section's page and closing the panel, with the section's own page moved to an Overview entry at the top of the expanded section.
- Each preset's own More menu styles now load, so the overflow menu shows the preset's spacing, separators, and focus ring instead of only the shared base look.
- Navbar dropdowns that overflow into the More menu now list their links as a group set off by a single line instead of a clipped nested menu, Escape returns focus to the menu trigger, which shows the preset's own focus ring, and the menu lines up with the trigger's inline-end edge at the same offset as other navbar dropdowns.

### ADDED
- BlockPlayground theme component, imported from `@theme/BlockPlayground`, shows an editable live example of the preset's blocks. The code runs inside the docs page with every block and React in scope, so examples need no imports and keep links, translations, and base URLs. The preview lays blocks out at desktop width and zooms them out to fit the docs column, an "Open preview" button shows the current code at full size in a dialog, and the error shows under the editor while the preview keeps the last good render.
- Expandable dropdown rows in the mobile menu show an arrow at the end of the row, on the left in right-to-left languages.

## 0.49.0 - 2026-11-21

### UPDATED
- The package's internal file layout changed: compiled files and styles now sit directly under `build/` instead of `build/src/`. The preset, `./theme`, `./blocks`, `./icons` and type entry points, and the `theme-nova` command stay the same, so site configs need no changes.
- README introduction, which now uses the project's new long description.
- Content footer share buttons, which now build their X, Facebook, LinkedIn, and Reddit links from one share-targets module.

## 0.48.1 - 2026-11-19

No changes.

## 0.48.0 - 2026-11-19

No changes.

## 0.47.2 - 2026-11-19

No changes.

## 0.47.1 - 2026-11-18

No changes.

## 0.47.0 - 2026-11-18

No changes.

## 0.46.0 - 2026-11-17

No changes.

## 0.45.0 - 2026-11-17

No changes.

## 0.44.0 - 2026-11-17

No changes.

## 0.43.0 - 2026-11-16

### ADDED
- BrowserFrame block shows a web app screenshot inside an unbranded Chrome-on-macOS window, measured from the real window and scaled with the frame so the chrome stays in proportion at any width.
- TerminalFrame block shows command-line output as text inside a macOS Terminal window, measured from the real window and scaled with the frame so the chrome stays in proportion at any width.
- Showcase block shows several framed views in one section, with a tab pill to switch between them.
- ScreenGallery block shows app screens side by side, each with a heading, description, and link.
- WorkflowRunFrame block lays out a GitHub Actions run like its job page, with the workflow link and run title, the jobs sidebar, and the steps and an open step's numbered log drawn as text in GitHub's light or dark colors.

## 0.42.0 - 2026-11-13

No changes.

## 0.41.2 - 2026-11-12

### FIXED
- Theme CSS paths on Windows switched to forward slashes, so Windows builds kept only the active navbar and footer variant styles and ordered the CSS the same way as macOS and Linux.

## 0.41.1 - 2026-11-12

No changes.

## 0.41.0 - 2026-11-12

No changes.

## 0.40.1 - 2026-11-10

No changes.

## 0.40.0 - 2026-11-10

No changes.

## 0.39.0 - 2026-11-10

No changes.

## 0.38.0 - 2026-11-01

No changes.

## 0.37.2 - 2026-10-31

No changes.

## 0.37.1 - 2026-10-31

No changes.

## 0.37.0 - 2026-10-30

### FIXED
- Prevented linked Docusaurus consumers from mixing Joi schema versions by keeping Nova's schemas and normalizers together and loading core plugins from the consuming site's dependency tree.

## 0.36.0 - 2026-10-29

No changes.

## 0.35.0 - 2026-10-27

No changes.

## 0.34.1 - 2026-10-27

### FIXED
- Gave pages without page-specific summaries a site-wide Open Graph description fallback and replaced the blog archive's generic metadata with a descriptive default.

## 0.34.0 - 2026-10-26

### FIXED
- The blog list page and tag pages no longer leave out their meta description; the list page now uses the blog's `blogDescription` and a tag page uses its tag description, as Docusaurus does.
- Docusaurus preset validation loads across native Node 22 and Node 24 plus Docusaurus Jiti by resolving both supported @docusaurus/utils-validation module shapes, with behavioral loader regression coverage.
- Translated sites no longer leave out the `hreflang` alternate links and `og:locale` that Docusaurus emits; every page now links each locale's version, plus an `x-default` pointing at the default locale.
- Navbar links such as `/blog/` now show as active on sites served under a base path or in a non-default locale; plain links now resolve through the site's base URL before matching, with regression coverage.
- The Stats block no longer keys each stat by its value, which made stats with the same number clash; each stat is now keyed by its label.

## 0.33.0 - 2026-10-18

### FIXED
- Measured desktop navbar links against the live space between the brand and action controls, recalculated overflow as the browser resizes, and reserved the More control only when the complete navigation row cannot fit.

### ADDED
- A fullscreen Mermaid view that fits the diagram on entry, preserves zoom and pan controls, supports Escape, and falls back to an in-page fullscreen surface when the browser Fullscreen API is unavailable.

## 0.32.0 - 2026-10-16

### FIXED
- Aligned published declaration aliases with Nova's property-order and naming contracts, including missing property, return, and runtime aliases, and replaced inline recursive HAST and table-of-contents children with named recursive aliases.

## 0.31.1 - 2026-10-15

No changes.

## 0.31.0 - 2026-10-15

### FIXED
- Expanded standalone MDX pages without a table of contents across the full content grid instead of reserving an empty right rail

## 0.30.1 - 2026-10-12

No changes.

## 0.30.0 - 2026-10-11

### ADDED
- Accessible Mermaid diagram controls with zoom buttons, view reset, pointer dragging, keyboard panning, and responsive viewport styling.

## 0.29.0 - 2026-10-07

### UPDATED
- Updates Iconify metadata, multilingual Lunr support, and Shiki syntax highlighting to their latest compatible releases.

### FIXED
- Keeps announcement bar, blog sidebar, and footer hooks in a stable order when their optional configuration or content is absent, preventing conditional React hook execution.

## 0.28.0 - 2026-10-02

No changes.

## 0.27.4 - 2026-10-01

No changes.

## 0.27.3 - 2026-09-23

No changes.

## 0.27.2 - 2026-09-17

No changes.

## 0.27.1 - 2026-09-16

No changes.

## 0.27.0 - 2026-09-11

### FIXED
- Hebrew and Indonesian localized builds no longer show excess plural-form warnings, since Docusaurus's blog post messages are overridden with the correct number of forms.
- The mobile docs sidebar closes after route navigation and the mobile table of contents closes after route or heading selection.

## 0.26.0 - 2026-09-10

### UPDATED
- The Docusaurus preset reference covers every Nova option, forwarded content-plugin setting, bundled integration, runtime dependency, and peer dependency, plus a manifest-to-documentation drift check.
- The Docusaurus preset's nine `@docusaurus/*` runtime packages move from 3.10.0 to 3.10.2, and its Docusaurus types, React types, ESLint, and Vitest development dependencies are aligned.
- Mermaid moves to 11.16.1 to consume its official security fixes.
- Migrated the preset, theme plugin, browser exports, and CLI to one explicit ESM package boundary while preserving CommonJS dependency interoperability.
- The Docusaurus preset documentation covers all i18n commands, navbar fields, and inline Iconify footer icons, with source-backed drift tests.

### FIXED
- Production CSS minimization keeps the mobile search mount transition warning-free while preserving its opening behavior.
- Allowed the documented minimal preset configuration by safely handling omitted optional plugin and analytics groups.
- The Docusaurus route progress bar runs through the client navigation lifecycle and applies the complete validated configuration surface with stable Nova defaults.
- Made live code blocks safe during static generation and prevented quoted title text from being mistaken for standalone code-fence flags.
- Classic search-worker validation transpiles current source in memory and reuses the production normalization path. Clean checks no longer require a prebuilt preset or package-level Turbo override, while incompatible worker syntax now fails during both tests and site builds.

### ADDED
- A configurable Docusaurus webpack cache policy that uses memory-only caching during development and disables production cache persistence by default, preventing multilingual sites from exhausting disk space.

## 0.25.2 - 2026-08-20

No changes.

## 0.25.1 - 2026-08-20

No changes.

## 0.25.0 - 2026-08-18

No changes.

## 0.24.0 - 2026-08-16

### FIXED
- The navbar brand title ellipsis no longer truncates against action buttons with no gap
- The mobile menu brand title truncates with an ellipsis
- Blog post dates no longer roll back one day for users in negative-UTC timezones
- Mobile menu items no longer clip during slide-up animation
- Navbar brand title no longer overflows or wraps at narrow viewport widths; long site titles now truncate with an ellipsis
- InstallStrip copy button threw an uncaught TypeError when the Clipboard API was unavailable (e.g. non-HTTPS contexts); now shows an alert explaining that clipboard requires a secure context and to copy the command manually.

### ADDED
- A Canvas freeform container block for custom homepage sections
- Locale dropdown menu has a max-height scroll

## 0.23.0 - 2026-08-11

### UPDATED
- Extracted shared overlay panel behavior into a useOverlayPanel hook (TOCCollapsible, DocSidebarMobile, BlogSidebarMobile), extracted color-mode MutationObserver into a useColorModeObserver hook (ThemedImage, Mermaid), de-duplicated hero block inner JSX via const extraction, merged the identical Navbar default/bridge switch cases via fallthrough, extracted shared mobile menu base component from the 4 navbar variants (Bridge, Canopy, Compass, Monolith), and extracted shared container registry target builder from the DockerHub and GHCR workflow blueprint methods.

## 0.22.6 - 2026-08-09

No changes.

## 0.22.5 - 2026-08-09

No changes.

## 0.22.4 - 2026-08-09

No changes.

## 0.22.3 - 2026-08-09

No changes.

## 0.22.2 - 2026-08-08

No changes.

## 0.22.1 - 2026-08-08

No changes.

## 0.22.0 - 2026-08-08

### UPDATED
- The footer call-to-action (`themeConfig.footer.cta`) now accepts an object with `label` and `href` fields in addition to a plain string, so the CTA can render as a linked button instead of static text.

### FIXED
- The search worker is now deployed as a clean classic script. A runtime import from the shared regex module and an ES module export statement emitted by TypeScript caused a SyntaxError when the browser loaded the worker, breaking full-text search in production builds.
- Navbar translation keys now use label content (item.label.Docs) instead of positional indices (item.0.label), matching the Docusaurus upstream convention. Inserting, removing, or reordering navbar items no longer causes stale translation files to apply wrong labels. Existing navbar.json files with positional keys become inert and are regenerated on the next i18n sync.
- The blog archive page now displays posts in reverse chronological order within each year group. Previously, posts were prepended instead of appended, causing each year to render oldest-first.

### ADDED
- A new `./types/sidebars` export re-exports Docusaurus's `SidebarsConfig` type so consumers can import sidebar types from the preset package instead of depending on `@docusaurus/plugin-content-docs` directly.
- The dropdown navbar item (`type: 'dropdown'`) is now fully styled across all 6 presets and all 4 navbar variants (24 combinations). Desktop renders a `<details>/<summary>` trigger with a chevron indicator, click-outside dismiss, and active-state highlighting driven by the coordinator's specificity contest. Mobile renders a collapsible accordion inside the hamburger menu with per-preset spacing and stagger animations. The active-item coordinator now walks dropdown children so the trigger highlights when a child page is current, with no double-highlight against sibling items.
- A new bin-git-tracked meta-test verifies that every package.json bin entry is tracked by git, preventing publish failures caused by gitignored CLI wrappers that exist on disk but are absent from CI checkouts.

## 0.21.0 - 2026-07-24

### UPDATED
- The mobile docs sidebar overlay and the table-of-contents overlay no longer close themselves when a link inside them is tapped or when the page navigates. They now stay open until you dismiss them explicitly with the close button, the Escape key, or a tap on the backdrop, so you can move between several entries without the overlay collapsing after each tap.
- Blog post reading time is now pluralized through Docusaurus's plural-form selection. An English one-minute post reads `One min read` instead of `1 min read`, and every locale renders the reading-time label with its own plural rules rather than a single fixed form.

### FIXED
- Icon rendering no longer requires the consuming site to declare "@iconify/react" itself. The preset now supplies the Iconify runtime it renders with through its own package export, so the generated icon-registration module resolves the runtime from the preset instead of from the site's own dependencies. A fresh install renders icons without the site depending on its own copy, and sites that added "@iconify/react" solely to satisfy the generated module can remove it.
- The live code-block editor now shows the author's own code for every supported language, not just TSX (React). It previously wrote the snippet into a hardcoded `/App.tsx`, which is the entry file only for the `react-ts` template, so JavaScript, TypeScript, JSX, Vue, Svelte, and Angular blocks rendered their template's default output instead of the authored code. The editor now writes the code into the entry file that Sandpack reports for the resolved template, so each language's live preview reflects the snippet on the page.
- The navbar now highlights the doc navbar item that matches the current page instead of always highlighting the first one. When several doc-type items came from the same docs plugin, each scored its active state against the shared plugin base path, so the first item won the tie and received `aria-current` no matter which doc was open. Each item now scores against its own resolved doc path, so the item whose path best matches the current URL is marked active.
- Doc pages whose git metadata is unavailable (untracked files, shallow CI checkouts) no longer render an empty `<footer class="nova-doc-footer">` element. Docusaurus emits `null` rather than `undefined` for missing last-updated data, and the footer's display check treated `null` as present while the render guards treated it as absent; both the doc footer and the standalone MDX page edit-meta row now treat `null` as absent consistently.
- Client-side documentation search no longer breaks when a query contains lunr query-syntax characters. Queries such as a time (`9:00`), a field expression (`key:value`), or a pasted URL previously reached lunr's parser unguarded and threw an uncaught parse error, silently killing search with no feedback. The search worker now runs its exact, wildcard, and fuzzy passes inside a guard and returns no results for such queries instead of throwing.
- The content-footer share button's copy-link control no longer throws in insecure contexts. Its click handler called `navigator.clipboard.writeText` unconditionally, so on plain HTTP or a LAN IP address, where `navigator.clipboard` is undefined, clicking the copy-link button raised an uncaught error. The handler now guards the Clipboard API the same way the code-block copy control does, doing nothing when it is unavailable and showing the copied confirmation only when the write succeeds.
- A standalone MDX page that sets `hide_table_of_contents: true` in its frontmatter now actually hides the table of contents. The flag was compared against the string `'true'` while its value is a boolean, so the check was always true and the table of contents rendered regardless of the setting. The comparison now reads the boolean, so the documented flag takes effect.
- A navbar that includes a `{ type: 'docsVersionDropdown' }` item now renders instead of crashing the production build. The `NavbarItem` component registry omitted the standard `docsVersionDropdown` type, so Docusaurus threw `No NavbarItem component found` for that item and failed the static build on every page where the navbar appeared. The registry now maps `docsVersionDropdown` to its dropdown component alongside the other supported navbar item types.

### ADDED
- Any docs or MDX page can now be embedded without the site chrome by appending `?docusaurus-data-bare=true` to its URL, with no frontmatter or configuration required. An inline pre-paint script maps `docusaurus-data-*` query parameters to `data-*` attributes on the document element before hydration, and a new shared embed stylesheet keyed off `html[data-bare="true"]` hides the navbar, footer, announcement bar, back-to-top button, skip-to-content link, docs sidebar, breadcrumbs, paginator, table of contents, tags, share buttons, and edit link, while keeping the page title, content, and last-updated date and stretching the content column to a centered full-width reading column. Pages always render with the full chrome by default, and removing the parameter restores it.
- Adds the `theme-nova i18n coverage` command, which reports per-locale translation coverage over both `code.json` strings and Markdown content (docs, blog, and pages). Coverage scores each locale against the union of keys any locale translates, so brand and technical tokens left English in every locale surface as `English-only` rather than counting as gaps; the actionable `To translate` bucket is strings translated in another locale but English here, plus content files with no translated copy. `--min-coverage <percent>` exits 1 when any locale falls below the threshold for continuous integration, `--gaps` lists the exact missing strings and files per locale, and `--locale` narrows the report while still scoring against every configured locale.
- The theme-nova translation registry now ships bundles for all 33 remaining Docusaurus-supported locales — Bulgarian, Bengali, Czech, Danish, German, Spanish, Estonian, Persian, Filipino, French, Hebrew, Hindi, Hungarian, Indonesian, Icelandic, Italian, Japanese, Korean, Norwegian Bokmål, Dutch, Polish, Brazilian Portuguese, European Portuguese, Russian, Slovenian, Serbian, Swedish, Turkmen, Turkish, Ukrainian, Urdu, and Vietnamese, plus Traditional Chinese — bringing full coverage to 35 locales alongside the existing Arabic and Simplified Chinese. Every bundle mirrors the English key registry one-to-one, preserves message placeholders, and carries the exact plural form count each locale's plural rules require, so sites configured for any Docusaurus locale get a fully translated Nova theme out of the box.
- A `theme-nova` binary that reconciles the Docusaurus translation tree. `theme-nova i18n sync` regenerates and reconciles `code.json` and the `docusaurus-theme-nova/<area>.json` bundles: it seeds new source keys, drops the redundant `theme.*` and area copies whose message equals the extracted source default or the localized theme-translations default, and preserves every real translation or override verbatim. `theme-nova i18n check` computes the same plan without writing and exits non-zero on drift so CI can enforce a reconciled tree. Orphaned keys whose source string was removed are never dropped silently: an interactive run prompts per file, a non-interactive run blocks and writes nothing, and `--delete-defunct` opts into removing them. It replaces `docusaurus write-translations` for Nova sites by folding extraction, pruning, and orphan gating into one command, so no separate post-prune wrapper is needed.

## 0.20.0 - 2026-07-01

### ADDED
- Adds `@since` version enforcement to the preset's source via the `require-jsdoc-since` ESLint rule and the since-version meta-test. New or changed API is tagged `@since UNRELEASED` and stamped with the real version at release.

## 0.19.0 - 2026-06-21

### UPDATED
- Replaces the six bundled `@iconify-json/*` collections with a build-time scan that resolves every `prefix:name` identifier a site references against the complete Iconify dataset and bundles only the icons actually used. Any Iconify icon still works by name with no per-collection install — the difference is that the client now carries the used subset instead of every icon of every collection.
- The navbar brand text now comes from the top-level `docusaurus.config.title`. Removes the redundant `themeConfig.site.title` (which was never read), `themeConfig.site.logo.title`, and the never-read `themeConfig.navbar.title`. Migration: delete those three keys from your config; for a brand that differs from the site title, use a wordmark image (`site.logo.wordmark`).

### FIXED
- Corrects the published `./types/config` declaration for `overrides.colors`, which had drifted from the validated schema: it now exposes the six light/dark categories (`primary`, `secondary`, `text`, `border`, `warning`, `danger`) the schema actually accepts, replacing the stale `primary`/`accent`/`neutral` string shape, and drops the `shape`/`depth`/`motion` override keys that were never part of the schema. Consumers typing their config against `NovaPresetOverrides` now get accurate completions and errors.
- Fixes a horizontal-scroll / blank-space-on-the-right bug on viewports narrower than the navbar item row (e.g. mobile) for the Bridge, Compass, and Canopy variants. The hidden item-measurement clone is now wrapped in a zero-size clipped container so it can no longer stretch the document width, while still measuring correctly for the `More` overflow collapse.
- Honors four search options that were validated but previously ignored: `searchResultLimits`, `fuzzyMatchingDistance`, `searchBarShortcutKeymap`, and `highlightSearchTermsOnTargetPage` now take effect. Defaults are unchanged, so existing sites behave identically unless they set these values.
- Stops embedding entire Iconify collections (~22,900 icons) in the client entry, which had grown `main.js` past Cloudflare Pages' 25 MiB per-file limit and broke the docs deploy in 0.18.0. The generated registry now holds only referenced icons, so the icon payload is a small fraction of its former size.

### ADDED
- Adds the `iconSafelist` preset option for icon identifiers built dynamically at runtime that the build-time scan cannot discover in source — listed names are always bundled.
- Adds a build-time bundle size guard — a production build now fails if any emitted JavaScript file exceeds the `maxBundleFileSize` preset option (default 3 MiB, or `false` to disable), catching bundle-size regressions before they ship rather than at deploy time.

## 0.18.0 - 2026-06-19

### UPDATED
- Renames the `./components` subpath export to `./blocks` to make the consumption-mode axis explicit: `theme/` holds Docusaurus swizzle targets (`@theme/X`) and `blocks/` holds Nova-owned direct-import surfaces (Hero, Frame, Stats, etc.). Consumer imports change from `@cbnventures/docusaurus-preset-nova/components` to `.../blocks`.
- Renames the preset's four internal classes (the theme entry, `Color`, `CssGenerator`, and the lib utility) to the literal `Runner`, matching nova 0.18.0's convention, and migrates type aliases to the underscore form (e.g. `LibColorConstructorHsl` becomes `Lib_Color_Runner_Constructor_Hsl`). These classes are internal — Docusaurus consumes the preset through its default export by package name (plus the `./theme` and `./blocks` subpaths), so the rename is invisible to consumers; the renamed identifiers do surface in the published `./types/theme` and `./types/config` declarations.
- Reworks the bundled Iconify collections: removes `@iconify-json/ic` and adds `@iconify-json/logos`, `@iconify-json/openmoji`, and `@iconify-json/simple-icons`. Consumers referencing `ic:*` icons should migrate to `ri:*` / `lucide:*` or one of the new collections (brand marks via `logos:*` / `simple-icons:*`, expressive glyphs via `openmoji:*`).
- Gives Mermaid diagrams per-preset identity through five `preset.css` tokens (`node-radius`, `edge-stroke`, `cluster-fill`, `cluster-stroke`, `cluster-radius`, with dark-mode overrides on the color tokens): Marshal and Signal render sharp corners, the other presets rounded, and the tooltip radius tracks `--nova-mermaid-node-radius`. Diagram typography is pinned to a 14px system-sans stack (decoupled from `--nova-font-body`), and renders gate on `document.fonts.ready` so font loading can't push measurement out of sync.
- Wires the `.nova-mdx-content` class onto MDX content wrappers so the per-preset typography rhythm now applies to blog posts and standalone MDX pages, not just docs.
- Reworks `@theme/ContentVisibility/Draft` and `@theme/ContentVisibility/Unlisted` to render as caution-styled admonitions, gaining full per-preset Admonition identity (previously a bare `<div>` whose banner CSS was unreachable).
- Adds a `nova-loading-spinner` element to the `<Loading>` timeout and loading states for a visible spinner during route loads, plus `className` / `style` passthrough props for consumer customization.

### FIXED
- Pins the `@cbnventures/nova` dependency to the neighboring package version so consumers install the matching CLI release.
- Reworks search to share one provider between SearchBar (navbar dropdown) and SearchPage, so dropdown and full-page results render the same hits with identical highlighting and counts. Also fixes four long-standing bugs: SearchBar losing input focus on every keystroke, a stray foundry SearchPage background, a premature no-results flash (with mobile menu items vanishing while the worker was still running), and a missing reverse animation on dropdown close.
- Strips `baseUrl` from each route when resolving search-index HTML paths, so non-default locales (e.g. `/ja/`) no longer double-prefix the locale and miss every HTML file while indexing.
- Pre-loads the `lunr-languages/tinyseg` module for Japanese (`ja` / `jp`) before the language loader runs, fixing the `TypeError: lunr.TinySegmenter is not a constructor` crash when building a Japanese search index.
- Resolves the lunr multi-language and per-language plugins from `lunr` instead of the Builder instance, fixing the `Cannot read properties of undefined (reading 'apply')` crash when indexing non-English locales.
- Closes the navbar More, locale, and docs-version dropdowns on `Esc` while open; previously only an outside click dismissed them, leaving keyboard-only users without the standard dismiss gesture.
- Registers `@theme/BlogSidebarMobile` in the swizzle config so consumers can `eject` or `wrap` the mobile blog sidebar — the implementation, types, and styles already shipped, but only the parent `@theme/BlogSidebar` was registered, leaving the mobile variant unreachable via `npm run swizzle`.
- Maps `<a>` inside MDX bodies to `@docusaurus/Link` so internal links use SPA navigation and prefetching instead of full page reloads.
- Changes the footer copyright `translate()` call to a static `'{copyright}'` placeholder so `docusaurus write-translations` extracts the `theme.footer.copyright` key into each consumer's `code.json`. Runtime is unchanged: the placeholder interpolates the consumer's `themeConfig.footer.copyright` as the source-locale fallback, and locale overrides still render verbatim.
- Fixes anchor-link scroll position so the target heading lands flush below the navbar on every preset. `--nova-layout-sticky-top` is now defined per-preset (aliased from `--nova-{preset}-layout-sticky-top`) so the offset is correct at first paint; previously it was resolved only at runtime, so SSR / first-paint hash navigation under- or over-shot.

### ADDED
- Adds the `lantern` and `marshal` presets — Lantern is a warm-perimeter design system for Homebridge plugin docs (Bridge navbar with an amber underline glow, Commons footer), and Marshal is a documentary design system for GitHub Action docs (Canopy navbar as a centered serif letterhead, Ledger footer as a colophon). Extends the `NovaPresetName` union with both.
- Adds typed blog-authoring and SEO swizzles: `@theme/Blog/Components/Author` and `.../Author/Socials` (author byline and per-author social row from `authors.yml`); `@theme/BlogPostPage/Metadata` (canonical tags plus one Open Graph `<meta>` per author URL and per tag, rather than a single comma-joined value); and `@theme/BlogPostPage/StructuredData` + `@theme/BlogListPage/StructuredData` (per-post `BlogPosting` and index/tag/author `Blog` JSON-LD). All StructuredData payloads unicode-escape `<` so an embedded `</script>` in any value can't close the script tag early.
- Adds the `@theme/DocBreadcrumbs/StructuredData` swizzle, emitting a JSON-LD `BreadcrumbList` derived from the sidebar trail so Google can render breadcrumb chips in search results (consumers can override the schema shape).
- Adds the `@theme/Logo` swizzle consolidating wordmark, square src, and text-title rendering for the navbar and footer brand. Defaults to wordmark-first; pass `iconFirst` to flip the priority. Honors `srcDark` / `wordmarkDark` for dark-mode swaps via the standard `nova-brand-light` / `nova-brand-dark` classes.
- Adds the `@theme/Showcase` component for block showcase pages: `<Showcase layoutDescription description>` with `<Showcase.Item title>` children renders a responsive intro card plus a controlled-disclosure list whose Expand / Collapse All button reflects the actual open state of every item, including manual toggles.
- Adds the `Frame` block at `@cbnventures/docusaurus-preset-nova/blocks` for wrapping figures with a caption: renders `<figure>` + `<figcaption>` with per-preset framing identity (radius, border, shadow, caption typography) and `className` / `style` passthrough.
- Splits `@theme/ContentFooter` into per-section swizzle targets so consumers can override individual rows: `@theme/ContentFooter/Edit` (last-updated stamp plus edit-this-page link), `.../Tags`, `.../Share`, and `.../ShareButton`.
- Adds `themeConfig.blog.share.platforms` to render a share-buttons row under each blog post, accepting any subset of `x`, `facebook`, `linkedin`, `reddit`, and `copy`.
- Adds `showHeader` and `header` props to `<BlogLayout>` so blog pages can declare a global header (replacing the prior TOC-detection heuristic for the blog banner).
- Adds a Mermaid tooltip handler and click-jump guard to the bundled runtime: hovering a `click X "<href>" "<tooltip>"` node surfaces a styled `div.mermaidTooltip` instead of the native browser tooltip, and clicking a placeholder anchor (`xlink:href="#"`) no longer jumps to the top; real URLs still navigate. Auto-registered by the preset. Renames the SVG wrapper class from `.docusaurus-mermaid-container` to `.nova-mermaid-container` — update any custom CSS that targeted the old class.
- Collapses inline navbar items that no longer fit into a trailing "More" dropdown on the Bridge, Canopy, and Compass variants, mirroring the locale-dropdown chrome (outside-click close, open-state parity).
- Appends a screen-reader-only "(opens in new tab)" label to external anchors that open in a new tab; visual appearance is unchanged. Exposed as the `@theme/IconExternalLink` swizzle.
- Adds an optional `onToggle(isOpen)` callback to `@theme/Details` that fires when the user clicks the disclosure summary, and corrects an inverted initial-state bug that briefly flashed the wrong open state on first render.
- Adds `themeConfig.errorPages.{notFound, errorPageContent, error}` so consumers can customize the 404 / route-error / error-boundary copy (each accepts optional `title`, `description`, and retry/back-home labels).
- Adds `themeConfig.backToTopButton: boolean` (default `true`) to disable the back-to-top button site-wide.
- Adds Arabic and Simplified Chinese translations for all 168 `theme.*` keys the preset emits (admonition labels, code-block buttons, content-visibility banners, sidebar and breadcrumb aria labels, last-updated formatters, and the rest), bringing both locales to full coverage of preset-owned keys.

### REMOVED
- Removes the `@theme/DocVersionBadge` swizzle and its inline non-latest-version badge; the same "you are viewing an older version" cue is already shown by `@theme/DocVersionBanner` at the top of older-version docs, so consumers that swizzled `DocVersionBadge` should drop it and rely on the banner.

## 0.17.0 - 2026-04-23

No changes.

## 0.16.2 - 2026-04-21

### FIXED
- Code segments inside mermaid node and edge labels (written with backticks in the diagram source) now render in the site's `fonts.code` family; previously they used the body font
- Mermaid node and cluster corner radius now follows the site's `shape.radius` preset config (`sharp`, `rounded`, `pill`); previously the radius was hardcoded to 8px on nodes and 12px on clusters regardless of the active preset or user overrides
- Mermaid flowchart spacing — padding between node borders and labels, horizontal node spacing, and rank spacing — now scales with the site's `shape.density` preset config; previously every density rendered at the comfortable default
- Mermaid cluster titles (subgraph headers) now render in the site's `fonts.display` family; previously they fell back to the body font, ignoring any display font override

### ADDED
- Mermaid diagrams now center horizontally within their container when narrower than the content column; wider diagrams still scroll horizontally as before
- Mermaid diagrams now render with consistent vertical spacing above and below so they no longer butt up against adjacent paragraphs or headings

## 0.16.1 - 2026-04-21

No changes.

## 0.16.0 - 2026-04-20

### FIXED
- Mermaid labels containing list markers (lines starting with `-`, `*`, or `+`) no longer render as the literal text "Unsupported markdown: list"; upgrading mermaid from 11.0.0 to 11.14.0 adopts the upstream fallback that shows the original label text instead
- Mermaid hover tooltips (used by diagrams with `click` callbacks) now render in Nova's design language with light and dark variants, and no longer add a stray invisible element to the bottom of the page that inflated scroll height
- Clickable mermaid nodes (declared via `click` directives) no longer render with a hyperlink underline and primary color; they now inherit their node styling so the diagram reads consistently, with the cursor and tooltip signaling interactivity
- Mobile table of contents now nests sub-headings under their parent headings and respects `toc_min_heading_level` / `toc_max_heading_level` front matter, matching the desktop TOC behavior shipped in 0.15.4
- Table of contents (desktop and mobile) now renders JSX and HTML inside heading values as HTML instead of literal text, so headings with inline components show the component's inner text in the TOC instead of the raw `<Component>` tags
- Details summary icon and text now render on the same row when the summary mixes an SVG with text; previously an SVG's default block display forced the text onto the next line

### ADDED
- Headings now show a `#` hash-link on hover or keyboard focus; clicking it copies a direct URL to the section, matching the familiar Docusaurus convention

## 0.15.4 - 2026-04-19

### FIXED
- Mermaid flowchart node labels were blank because the default strict security level let DOMPurify strip HTML inside foreignObject; the render config now sets securityLevel to loose, matching @docusaurus/theme-mermaid
- Table of contents rendered every heading at the top level because the flat MDX headings were never treeified; the component now builds a heading tree and filters by minHeadingLevel / maxHeadingLevel before rendering
- BlogPreview on the homepage was empty after a cold production build because the preset read docs and blog data from .docusaurus/ before those plugins had finished writing it; data is now sourced in allContentLoaded

## 0.15.3 - 2026-04-19

No changes.

## 0.15.2 - 2026-04-19

### FIXED
- Preset logo assets missing from published npm package

## 0.15.1 - 2026-04-19

No changes.

## 0.15.0 - 2026-04-18

### ADDED
- Mermaid diagram rendering
- RTL language support via rtlcss
- Reusable components including Hero, Features, Blog Preview, Install Strip, App Market Download, Spotlight, Stats, Terminology, and Typewriter
- Motion speed levels (none/subtle/normal/expressive) with staggered reveal animations
- SEO-optimized sitemap and Google Tag Manager plugin integration
- Layout variants for navbar (bridge/canopy/monolith/compass) and footer (commons/embassy/ledger/launchpad)
- Shape radius (sharp/rounded/pill) and density (compact/comfortable/spacious) customization
- CSS generation from design tokens
- Depth styling for cards (flat/elevated/glass) and code blocks (flat/bordered/elevated)
- Progress bar for page transitions
- Client-side full-text search with lunr indexing, Web Worker processing, and CJK support
- Internationalization support with English locale
- Shiki syntax highlighting with theme support
- Sandpack code playground for interactive examples
- Theme color schemes for Envoy, Foundry, Sentinel, and Signal

## 0.14.0 - 2026-03-07

No changes.

## 0.13.1 - 2026-02-28

No changes.

## 0.13.0 - 2026-02-27

No changes.

## 0.12.0 - 2025-11-02

No changes.

## 0.11.0 - 2025-10-30

No changes.
