# @cbnventures/nova

## 0.71.2 - 2027-01-02

### UPDATED
- The `vite` scaffold pin is now `8.4.6`.

### FIXED
- The pfSense scaffold `FileLock.php` and `UpdateManager.php` templates now guard against symlink races and permissive umasks during private file creation.

## 0.71.1 - 2026-12-31

### FIXED
- Generated Publish workflows now validate the manual container tag in each `build-container-<platform>` job instead of the shared `build` job, so non-container targets (such as docs sites) are no longer blocked by a blank `tag` input on manual `workflow_dispatch` runs.

## 0.71.0 - 2026-12-29

No changes.

## 0.70.2 - 2026-12-26

No changes.

## 0.70.1 - 2026-12-24

### FIXED
- The `nova utility run-recipes` command now skips every recipe that is not enabled in `nova.config.json`, including the remote `github/*` sync recipes, and prints an info line naming each skipped recipe. Disabled recipes no longer start, so a dry run no longer looks like it ran them. The `github/*` sync recipes also check their toggle before printing the "Dry run enabled" notice, matching the Docker Hub recipes.
- The `miscellaneous/sync-versions` recipe now keeps a native test build version that is ahead of `package.json` (set by `nova utility changelog --test-build`) instead of moving the Android `versionName` or Apple `MARKETING_VERSION` back to the `package.json` version, and prints an info line saying so. A native version that is behind `package.json`, or ahead of it but not a valid version for the project strategy, is still rewritten.
- The agent conventions generator now documents the `NOVA_SKIP_LINK=1` opt-out for `link-nova`, so maintainers can install the published `@cbnventures/nova` packages (for example, `NOVA_SKIP_LINK=1 npm ci`) instead of the globally linked checkout. When it is set, `link-nova` prints one line saying linking was skipped and leaves the installed packages in place.

## 0.70.0 - 2026-12-22

### UPDATED
- Scaffolds no longer create a duplicate `check:test` script. The generated monorepo root and the Docusaurus docs scaffold now use `check:coverage` (`vitest run --coverage`) instead of `check:test`, pin `@vitest/coverage-v8` to their Vitest version, and read coverage options from `VitestCoverage.options()`. The Express, Vite, Next.js, Astro, and Discord bot apps, the GitHub Action and Homebridge packages, and both serverless targets keep only `check:coverage`, which already runs every test, so `npm run check` no longer runs the suite twice. Apple and Rust scaffolds keep their own `check:test` runners.
- Coverage from `VitestCoverage.options()` now always leaves out workspaces from `nova.config.json` that are nested inside the current one, so a monorepo root no longer counts linked or imported package code as its own.

### FIXED
- Running `npm run check --dry-run` now only prints the plan when `check` calls `nova utility run-workspaces` or `run-scripts`. npm keeps `--dry-run` for itself and sets `npm_config_dry_run=true`, which Nova now treats like its own `--dry-run` flag.
- Generated GitHub workflows now pass actionlint. Summary lines read `inputs.tag` only in publish workflows that define a `tag` input (pfSense, Synology, and container targets); every other workflow falls back from the release tag straight to the branch or ref, as before. The pfSense publish scripts also stop piping into `grep -q` (shellcheck SC2337); this is cleanup only, because those steps run with `set -eu` and no `pipefail`.
- The placeholder check step in generated workflows now also fails, naming the variable, when a required variable or secret is empty or unset. Values Nova treats as optional, such as the npm token with its OIDC fallback, can still stay empty.

### ADDED
- The `nova utility run-scripts` command now has a `-d, --dry-run` flag that lists the scripts it matches without running them.
- New opt-in `include` and `exclude` options in `VitestCoverage.options()` set exactly which files count toward coverage. By default only files the tests load are counted; setting `include` also counts source files no test loads, at 0% until a test covers them.
- Docs identity with built-in fallbacks through `NovaIdentity.forDocsWithDefaults(defaults)`, which fills missing fields from the site's own values so a Docusaurus config needs no `??` fallbacks and has no untested branches. New docs scaffolds use it and keep their example defaults.

## 0.69.0 - 2026-12-21

No changes.

## 0.68.0 - 2026-12-19

### REMOVED
- The "antigravity" agent target option from "nova.config.json", "nova utility configure", and "nova generate must-haves agent-conventions". Use "gemini" to generate "GEMINI.md" instead.

## 0.67.0 - 2026-12-19

### ADDED
- Support for "antigravity" and "gemini" agent targets in "nova.config.json", "nova utility configure", "nova generate must-haves agent-conventions" (emitting deduplicated "GEMINI.md"), and "fix-markdown-tables" directory exclusions.

## 0.66.0 - 2026-12-17

No changes.

## 0.65.1 - 2026-12-16

### FIXED
- The pfSense package scaffold's About tab now rechecks GitHub when the saved update check is more than an hour old, so **Update to** no longer names an older release until the next scheduled check. The recheck waits about 10 seconds, files no notice, and does not mark the version as seen, so the next scheduled check still raises the bell notice and any remote notification. If the check is stopped after about 10 seconds, or another check or install is already running, the tab waits 15 minutes before checking again. If the request to GitHub fails, that error is saved as the latest check, so the tab waits an hour. The recheck runs only when the browser reports that the tab was opened from pfSense itself or from a typed address or bookmark, so a link or image on another site can't start it. Browsers that don't send this report skip the recheck; **Check Now** and the scheduled check still work there. The page still opens without an error, a saved failure shows on the next load, and an old update result no longer stays on the page next to a newer release. The recheck is skipped while a self-update is running or finished less than an hour ago, and when update checks are set to Never. Every GitHub release lookup, including the scheduled check, now gives up after 6 seconds instead of 20, so a slow GitHub answer is saved as a failed check before the About tab stops its recheck. Package downloads still allow 20 seconds.
- The pfSense package scaffold's update checks no longer delete the status of a self-update that is still running, so the About tab keeps showing its progress. A self-update that stopped partway, for example after a reboot, no longer hides **Check Now**, even when update checks are set to Never. Clicking **Check Now**, the next scheduled check, or the check when the About tab opens clears the stopped update. It counts as succeeded when pfSense already reports the new version, and as failed otherwise. After a failure, **Update to** is offered again so you can retry.
- The pfSense package scaffold now removes update temp files that an interrupted save left behind for more than an hour.
- The pfSense package scaffold's About tab now shows a self-update that stopped partway, including one that stops while the tab is open, as "The update stopped before it finished." instead of a spinner and its last progress message, and stops checking for progress. Before, the stopped state showed only after a check had run.
- The pfSense package scaffold's About tab no longer turns the update bar green or red while a self-update is still running. It turned green when a newer release was offered and red when an earlier update check had failed. A finished self-update now shows green even when an earlier update check failed.

## 0.65.0 - 2026-12-15

### FIXED
- Cloudflare Workers serverless scaffold deploys now work on workers.dev when `base_domain` is empty. Deploy finds the Cloudflare account through the API (it uses `CLOUDFLARE_ACCOUNT_ID` from the worker `.env` or the shell when set, otherwise the only account the token reaches, or asks in interactive mode), checks that the token can read Workers Scripts, and stops before uploading with a link to register a workers.dev subdomain when the account has none. It then writes `workers_dev = true` to `wrangler.toml`, passes the account ID to Wrangler, and prints the `https://<worker_name>.<subdomain>.workers.dev` address. Tools with a custom domain now set `workers_dev = false` in `wrangler.toml`, which matches Wrangler's default, so they still answer only on their custom domain.
- Cloudflare Workers serverless scaffold deploys now accept account API tokens. Previously, the CLI checked tokens only at Cloudflare's user token endpoint, so a valid account token was rejected as invalid. When that check fails, the CLI now checks the token against each account it can reach and accepts it if any account confirms it. The token messages now say that account API tokens, created under Manage account > Account API tokens, also work.

## 0.64.1 - 2026-12-15

### FIXED
- Cloudflare Workers serverless scaffold commands now read secrets only from the `.env` next to the active `config.json` (falling back to the shell), so a worker without a saved token can no longer use one from the folder the command runs in or from another worker. Deploys run Wrangler inside the worker folder so it can't pick up a `.env` from the folder the command runs in, and pass the Cloudflare API token only to the Wrangler process. Switching worker folders clears the previous folder's `.env` values (even after a failed load), the CLI skips `NODE_OPTIONS` and other `NODE_*` keys when it loads a worker `.env` (Wrangler still reads that file on its own), `.env` values are read the same way `Bootstrap.loadEnv` loads them, and a token left only in the shared root `.env` triggers a one-time warning instead of being used. Saved tokens and `config.json` (including the first-run copy from the sample) are written atomically, readable only by the current user (`0600`), with stale temp files from interrupted writes cleaned up, and `Bootstrap` and the scaffold now create config and worker folders readable only by the current user (`0700`). `worker migrate` keeps `config.json` and its `.env` paired by moving nothing when the target folder already has either file, and `worker delete` warns in both the CLI and the menu that the folder's `.env` secrets go too.
- The docs link and terminology checks now compute heading anchors the same way Docusaurus does when a heading has text in angle brackets inside inline code (for example ``### `worker <command>` ``), so valid links to those sections are no longer reported as broken.
- Docker images for npm projects no longer ship test tooling such as `vitest` and `happy-dom`. `npm prune --omit=dev` keeps a dev-only package when a production package lists it as an optional peer, so the generated `Dockerfile` now removes every package that production code can't reach through its dependencies, optional dependencies, or required peers. Optional dependencies (such as platform-specific binaries) stay. Run `nova recipe docker sync-image` to pick up the new `Dockerfile`.

## 0.64.0 - 2026-12-14

### UPDATED
- Cloudflare Workers serverless scaffold now includes `worker migrate`, `worker rename`, and `worker delete` CLI commands and an interactive Manage Worker Folders menu for migrating legacy root config files and renaming or deleting named XDG worker folders.

### ADDED
- Toolkit `Bootstrap` helpers (`getConfigSubdirPath`, `migrateRootConfigToSubdir`, `renameConfigSubdir`, and `deleteConfigSubdir`) for resolving, migrating legacy root config files into, renaming, and deleting named configuration subdirectories.

## 0.63.0 - 2026-12-13

### UPDATED
- Updated the Astro Cloudflare scaffold to serve static Astro output behind a Hono Cloudflare Worker with `wrangler.jsonc`, split app and worker TypeScript configs, and deploy scripts instead of `@astrojs/cloudflare` and a static `.assetsignore` template.
- Updated scaffold templates and version pins across Apple (`PrivacyInfo.xcprivacy`), Vite (Vite 8, React plugin 6, and split config/test tsconfigs), Homebridge (`vitest.setup.ts`, `tsconfig.json`, and `--plugin-path .`), GitHub Action (`author` and `branding`), and Express (`@types/node` 24 and unified `tsx`), standardized `check:test` and parallel `clean` scripts, and made `runScaffold` apply template layers sequentially.
- Updated the Cloudflare Workers serverless scaffold to a self-contained CLI and adapter layout with root `config.sample.json`, automatic Cloudflare `.gitignore` entries, and on-demand `worker-configuration.d.ts` generation (including in CI without a local `wrangler.toml`), removing the legacy `wrangler.toml`, `wrangler.build.toml`, and committed `worker-configuration.d.ts` templates.

### ADDED
- Added `Bootstrap.isValidConfigSubdirName`, `Bootstrap.getConfigSubdir`, `Bootstrap.listConfigSubdirs`, and the `config-subdirs` search order keyword in `Bootstrap.resolveFileDir` and `Bootstrap.resolveFileDirs` for validating, creating, and discovering configuration subdirectories.

## 0.62.2 - 2026-12-12

### UPDATED
- The agent-conventions conventions/docker.md template now documents the 15-minute HEALTHCHECK startup budget (--interval=30s --timeout=10s --start-period=810s --retries=3) and recommends keeping /health lightweight and binding the HTTP listener before slow startup work.
- Generated Dockerfiles now configure a 15-minute startup healthcheck budget (--interval=30s --timeout=10s --start-period=810s --retries=3), and the generated Nova Docker healthcheck helper now uses a 9-second curl timeout (--max-time 9), with Docker and Express docs updated to recommend lightweight /health endpoints that bind before slow startup work.

## 0.62.1 - 2026-12-12

### UPDATED
- Runtime dependencies `glob` (`15.0.3`), `minimatch` (`11.0.12`), and `zod` (`4.6.7`), along with the Docusaurus scaffold `glob` pin (`15.0.3`), now use patched versions that resolve Dependabot vulnerability alerts.

## 0.62.0 - 2026-12-11

### FIXED
- Workspace parsing in `nova.config.json` now rejects absolute paths, Windows drive prefixes, and parent-directory (`..`) escapes outside the repository root.
- Authenticated App Store Connect API requests now verify that full request URLs match the expected `api.appstoreconnect.apple.com` origin before sending bearer tokens.
- Generated GitHub Actions publish workflows triggered by `workflow_run` now restrict execution to runs from the same repository (`head_repository.full_name == github.repository`) and non-`pull_request` events.
- GitHub CLI invocations in `github` API commands, GitHub recipes, and `env-github` now execute `gh` directly via `execFile` with argument arrays instead of shell strings, preventing shell metacharacter interpretation.
- Scaffold smoke checks now register `SIGINT` and `SIGTERM` teardown handlers so interrupted runs still clean up temporary directories and stop any agent-started Colima or Docker engine.
- External API fetch calls across Discord, Docker Hub, GitHub runner images, Google Play Console, Node.js releases, and SPDX licenses now enforce a 30-second timeout via `AbortSignal.timeout`.

### REMOVED
- The `nova utility version` command has been removed along with its OS/runtime inspection helpers and documentation.

## 0.61.2 - 2026-12-09

### UPDATED
- The agent-conventions `conventions/documentation.md` template now adds anti-slop writing quality rules and clarifies that audience tiers are chosen per page rather than per repository.

### FIXED
- GitHub Pages publish workflows now split artifact preparation (`prepare-github-pages-<slug>`) and deployment (`publish-github-pages-<slug>`) into separate jobs so `actions/deploy-pages@v5` no longer races GitHub's artifact metadata index right after `actions/upload-pages-artifact@v5`, and failed deploy reruns no longer collide with an existing `github-pages` artifact.

## 0.61.1 - 2026-12-09

### UPDATED
- The conventions/docker.md non-root rule now matches Nova's s6 packaging: s6 images start as root, then run every service as the PUID/PGID user (default 1000), while other images still switch to a non-root USER.
- The agent-conventions VISION.md and PROJECT_RULES.md templates and conventions/nova.md now spell out how to keep both files current: describe the present only, list folders instead of individual files, write no counts, do not restate Nova conventions, label user-approved exceptions, keep guide comments instead of filler, and list only repository-specific release steps.

## 0.61.0 - 2026-12-08

### FIXED
- The Android scaffold now signs release builds only when all four upload-signing values are set. When only some are set, release packaging and signing stop with an error that names the missing keys, while debug builds, unit tests, lint, and IDE sync keep working.

### ADDED
- Raise Android and Apple build numbers for a TestFlight or Google Play internal testing upload without cutting a release, using "nova utility changelog --test-build".

## 0.60.0 - 2026-12-07

### UPDATED
- The built-in `.gitignore` Rust section now ignores `Cargo.lock`, matching how `package-lock.json` is ignored.
- Switching between SemVer and CalVer now also migrates Cargo versions and local `Cargo.lock` entries.

### ADDED
- Recipe `nova recipe miscellaneous sync-versions` sets each workspace's Cargo version and local `Cargo.lock` entries, Android `versionName`, and Apple `MARKETING_VERSION` to its `package.json` version, leaving build numbers unchanged, with dry-run and backup support.
- Project platforms accept `rust` in `nova.config.json` and the `nova utility configure` platform prompt.
- Releases now move a workspace's `Cargo.toml` version (`[workspace.package]` or `[package]`) and its local `Cargo.lock` entries with `package.json`, refusing before any write when the versions drift, a member crate sets its own version, a `path` dependency also sets `version`, the new version is not valid SemVer, or a `Cargo.lock` entry cannot be proven to belong to a managed crate.
- Scaffold `nova scaffold package rust` creates a Cargo workspace package with a pinned `rust-toolchain.toml`, a starter core crate on `version.workspace`, Cargo check, build, and clean scripts run through a wrapper that explains how to install Rust when `rustup` is missing, and an optional `--bindings` layer with UniFFI crates and scripts for Swift, Kotlin, and Android JNI libraries.

## 0.59.0 - 2026-12-07

### UPDATED
- `.env` discovery is now bounded to the nearest `nova.config.json`.
- Dotenv loading now ignores runner control keys (`NOVA_ENV_PROFILE`, `DEPLOY_ENVIRONMENT`, and `CLOUDFLARE_ENV`) so `.env` files can never set or override them.
- Mismatched `.env` leftovers are now refused when environment profiles are enabled or disabled.
- Generated GitHub Actions publish workflows now enforce staging and production environment isolation and validation.
- Generated GitHub Actions workflow summary jobs are now named `Nova report`, report per-step check and build conclusions, and unset `GITHUB_STEP_SUMMARY` during check runs so Vitest does not duplicate the summary.
- Ignore-file generation now deduplicates patterns while preserving `!` negation order.
- Built-in `.gitignore` and `.dockerignore` templates now include AI-agent ignore paths (`graphify-out`, `.antigravity`, `.kilocode`, `.opencode`, `.playwright-mcp`, `.codex-artifacts`, `.graphifyignore`, and Claude Code worktree/superpowers paths).

### FIXED
- `CLI.executeCommand` now catches expected refusals and prints them as standard Nova error messages instead of stack traces (full stacks appear only at debug log level).
- Scaffold smoke checks now disable the Gradle daemon so background daemons are not left running.
- Scaffold smoke checks stop a local Docker engine only after confirming it was stopped before a successful launch and running afterward.

### ADDED
- App Store Connect `asc build` archives and exports Apple apps and refuses symlinked archive and export targets.
- App Store Connect `asc upload` uploads Apple app builds, validates all selected platforms before uploading, and can export an existing archive.
- App Store Connect `asc submit` validates all selected platforms before submitting and reports each platform’s outcome if submission stops partway.
- Google Play Console `gpc build` builds signed Android App Bundles.
- Google Play Console `gpc upload` validates and uploads Android App Bundles to the selected track.
- The Android native scaffold supports upload signing.

## 0.58.0 - 2026-12-02

### UPDATED
- Cloudflare Pages targets in publish workflows with "environmentSelection", deployed beside Cloudflare Workers targets with staging and production credentials, and staging runs published to the "staging" preview branch.

### FIXED
- The "nova generate must-haves dotenv --dry-run" command now reports, per env file, whether it would be created, updated, or left identical, the declared keys it would add, and the undeclared keys it holds and whether "--prune" would remove them.
- The "Setup" report from "nova generate github workflows" now lists the staging and production names, with their prefixes, for publish workflows that use "environmentSelection".

## 0.57.0 - 2026-12-02

### UPDATED
- Cloudflare Pages and Workers deploy jobs now read the deploy token from the `CLOUDFLARE_DEPLOY_TOKEN` secret (prefixed, for example `PROJECT_STAGING_CLOUDFLARE_DEPLOY_TOKEN`) instead of `CLOUDFLARE_API_TOKEN`, so it is not confused with a runtime Cloudflare token. Wrangler still receives it as `CLOUDFLARE_API_TOKEN`. After regenerating workflows, re-create the secret under the new name, and rename any `reach: "managed"` `CLOUDFLARE_API_TOKEN` key in `nova.config.json`, which now triggers a warning.

## 0.56.1 - 2026-12-01

### FIXED
- `nova recipe docker sync-image` warns and skips projects without a Docker image manifest instead of failing.

## 0.56.0 - 2026-12-01

### UPDATED
- Apple scaffold `project.yml` now excludes AI agent folders from every source folder
- Sponsor-gated support request form now says heavy contributors are listed in the documentation and in the `SPONSOR_EXEMPT` file at the repository root

### ADDED
- New `nova recipe xcodegen exclude-agent-folders` recipe that excludes AI agent folders such as `.claude` and `.cursor` from every XcodeGen source folder, so stray agent folders no longer churn `project.pbxproj`

## 0.55.0 - 2026-11-30

### UPDATED
- With `settings.lockStepVersioning` turned on, `nova utility changelog` keeps every native app workspace on one shared build number. A release advances each Android `versionCode` and Apple `CURRENT_PROJECT_VERSION` by the largest native entry count (at least one), including apps with no entries, and a fold with a build bump advances every native app by one and updates each current heading. Nova stops before writing anything when the native builds start out different. The release summary also shows each native app's resulting build, with or without lock-step versioning.

## 0.54.0 - 2026-11-27

No changes.

## 0.53.0 - 2026-11-27

### ADDED
- Workspace environment values, secrets included, take an optional `sampleValues` object keyed by profile that fills only the matching committed sample file (`.env.sample` uses `development` when profiles are off), so public test keys such as Cloudflare Turnstile's can ship in `.env.development.sample` without reaching `.env`, GitHub, CI, or `configure --status`.

## 0.52.0 - 2026-11-26

### FIXED
- The sponsor-check workflow's `SPONSOR_MINIMUM` variable is now described as an amount in cents, matching what sponsor-gated-support expects, instead of dollars.
- The `check-sponsor-gated-issues` workflow now treats its nine defaulted sponsor-gated-support settings (issue labels, commenter limit, lock on close, both messages, organization flag, active-only, exempt file, and minimum) as optional, so `nova utility configure --status` reports an unset one as optional-absent and "Create missing" no longer stubs it with `NOVA_PLACEHOLDER`. Only the personal access token stays required.

### ADDED
- Generated workflows start every job that reads repository variables or secrets with a "Check for Nova placeholders" step. It fails the job and names each value that still holds the `NOVA_PLACEHOLDER` stub from "Create missing", passes values through `env:` so secrets stay masked, and lets an empty optional value through.

## 0.51.0 - 2026-11-26

### UPDATED
- Generated `.gitignore` files now ignore `*.log` files, so build and check logs written at a project root are no longer committed by accident.
- Agent convention templates and documentation now allow one `since` tag per declaration. New declarations get the `UNRELEASED` sentinel, and existing declarations keep their original released version instead of stacking a second tag or being reset to `UNRELEASED`.

### FIXED
- Swift agent conventions now wrap each `switch` case body in `do { … }`. The previous bare `{ … }` blocks are unused closures that Swift refuses to compile.

## 0.50.1 - 2026-11-22

No changes.

## 0.50.0 - 2026-11-22

### UPDATED
- Tests now report coverage through a `check:coverage` script, which fails when line, function, branch or statement coverage drops below the project minimum, and the README badges now include that coverage.
- Apple scaffold now starts with separate iOS, macOS, macOS 12, tvOS, and visionOS source folders, each with sample UI built on a shared feature, and builds for tvOS.

### FIXED
- The Vercel Functions tool's landing page now says "Your function is running. Edit api/index.ts to make it yours." instead of pointing at the Cloudflare Worker's `src/worker/index.ts`.
- `frontmatter-closed` Vitest check now requires the closing `---` at the start of a line, so a stray `---` inside a value or the page body no longer counts as closed frontmatter.
- Scaffolds that have a `check:coverage` script (Express, Discord bot, Vite, Next.js, Astro, Homebridge, GitHub Action, and both serverless tools) no longer also ship `check:test`, so `npm run check` runs their Vitest suite once instead of twice. A failing test still fails `check:coverage`.

### ADDED
- Generated workflows suppress third-party run summaries and write one combined Nova summary for each run, while scaffolded Vitest keeps inline annotations without writing its own summary.
- The new `nova utility changelog --notes` mode prints a pipe-safe GitHub release body for one version from every workspace changelog, preserves multi-line bullets, and supports `settings.changelog.workspaceOrder`.
- GitHub profile README support through `readme.profile`, with a custom heading, paragraph-array introduction, ordered shields badge groups with Simple Icons or custom SVG logos, link groups rendered as tables or lists, a customizable support section, and region-safe recipe updates. Workspace copies keep the project README.
- Synology DSM 7 package scaffolding builds and validates noarch SPK archives and publishes them to GitHub Releases.

## 0.49.0 - 2026-11-21

### UPDATED
- New projects from `nova scaffold starter base` get a reference-only `tsconfig.json` that lists the config, scripts and tests projects, a `tsconfig.scripts.json` for `scripts/**/*.mjs`, and a `check:types-scripts` script. Every scaffold's Vitest config now sets `globals: false` and a 30-second `testTimeout`, no tests TSConfig lists `vitest/globals`, the Docusaurus config drops its `sequence` block, and root tests also run `scripts/**/*.test.mjs`. The Cloudflare Workers tool types its Worker from `wrangler types`: `tsconfig.worker.json` sets `types` to an empty list and includes a committed `worker-configuration.d.ts`, which `check:generate-types` and `build:generate-types` regenerate. Both serverless tools ship a reference-only `tsconfig.json`, the serverless tools and the GitHub Action register a `vitest.setup.ts` that mutes Logger output and resets `process.exitCode`, and the GitHub Action's tests use ESNext and Bundler resolution like its source.
- `nova integration app-store-connect metadata` sends only the fields that differ from App Store Connect, skips locales that already match, fails when Apple stores an updated field differently, and reads each version's state from Apple's `appVersionState` before the older `appStoreState`.
- The package's internal file layout changed: compiled files now sit directly under `build/` instead of `build/src/`, and `scaffold-versions.json` ships at the package root. Every `exports` entry point, the `nova` command, and every subcommand stay the same, so imports such as `@cbnventures/nova/presets/eslint` and `@cbnventures/nova/toolkit` keep working without changes.
- README introduction, which now uses the project's new long description.
- `nova recipe package-json normalize-tooling` brings a project root's generated tooling scripts up to date: an exact `eslint . --max-warnings=0` becomes `eslint ./ --max-warnings=0`, and an exact `nova utility type-check --project tsconfig.scripts.json` gains `--pass-with-no-inputs`. A root with a `tsconfig.scripts.json` and no `check:types-scripts` script gets one. Customized commands stay as written.
- `nova utility type-check` now refuses any TSConfig that turns on `skipLibCheck`, directly or through a config it extends, and exits with code 1 and a message naming the config. The `dx-essentials` and `dx-strict` presets no longer set `skipLibCheck`, so TypeScript keeps its default of `false`.
- GitHub recipes, the pfSense scaffold's update URLs, and `nova integration discord-developer-portal validate-token`, which now reach GitHub and Discord through project-owned adapters that hold every endpoint path, method, and request field. The `gh` commands each recipe runs are unchanged.

### FIXED
- `require-kebab-case-filename` strips every test extension before it checks the stem, so `.test.mjs`, `.test.cjs`, `.test.js`, `.test.jsx`, `.test.mts`, `.test.cts` and `.test.tsx` files with kebab-case names pass.
- The GitHub Action, pfSense, and serverless tool (Cloudflare Workers and Vercel Functions) scaffolds register their workspaces as `trackable` instead of `distributable`, since only npm packages are distributable. Like a new `package.json` that starts with `"private": true`, a serverless tool starts out trackable and becomes distributable only when its workspace is deliberately published to npm. Loading `nova.config.json` now warns about a `distributable` workspace that a publish workflow sends somewhere other than npm, and `nova utility configure` no longer offers `distributable` for one.
- `@cbnventures/nova/require-jsdoc-private` no longer asks for a `@private` tag on `#` members in JavaScript files (`.js`, `.mjs`, `.cjs`, `.jsx`). TypeScript's `checkJs` rejects that tag on `#` members (TS18010), so the rule now reports the tag there and says to remove it. TypeScript files and other private members work as before.
- `nova recipe github sync-rulesets` no longer fails on a private repository whose GitHub plan cannot use rulesets. It prints a warning, skips that repository, and exits successfully, so `nova utility run-recipes` keeps going.
- Error stack traces logged to a non-interactive stream, such as Cloudflare Workers logs or CI, now stay on one line too.
- The `runtime-node` ESLint preset no longer reports "This file needs no shebang." on `.js`, `.cjs` and `.mjs` files under `scripts/`. A script there may start with `#!/usr/bin/env node` or leave it out, so repos no longer need their own `n/hashbang` exception for scripts they run directly.
- The Swift conventions file from `nova generate must-haves agent-conventions` now shows `case .x: do { … }` in its `switch` example. The old `case .x: { … }` form did not compile, because Swift reads the braces as a closure that is never called.

### ADDED
- `nova integration app-store-connect creative-assets` checks each image against Apple's creative asset sizes and rejects alpha before signing in, with `--skip-image-checks` to opt out, and `metadata` checks Apple's field limits first: 4000 characters for `description` and `whatsNew`, 170 for `promotionalText`, 100 bytes of non-empty, non-repeated `keywords`, and full `http` or `https` addresses for `marketingUrl` and `supportUrl`.
- `nova integration app-store-connect metadata`, `screenshots`, and `creative-assets` take `--plan`, which signs in, reads App Store Connect, and prints the remote diff without any write request: each differing metadata field as current versus new, and for every screenshot or creative asset target how many images would be deleted, uploaded, or kept in their final order. It can't be combined with `--dry-run`.
- `nova integration app-store-connect screenshots` and `creative-assets` take `--targets` to replace only the named target folders, such as `iphone-duo` or `search-results`, and every plan heading totals its targets and locales, plus files and bytes for screenshots and creative assets.
- `nova generate github issue-template` ships built-in global questions for every form: steps to reproduce, expected and actual behavior, affected version or date, and frequency in the bug report; problem, requested outcome, and alternatives in the feature request; help needed, troubleshooting tried, desired outcome, and affected version in the support request; plus optional relevant logs and additional context. Six new repo-type sets join `github.issueTemplate.bugReportFields` (`cloudflare-worker`, `pfsense-package`, `github-action`, `native-app`, `docs-site`, and `notifications`), the existing sets gain support-request coverage and Title Case labels, and the `nodejs`, `docker`, `pfsense`, `homebridge`, `web`, and `screenshots` sets ask the revised questions. Questions about logs, configuration, or commands remind reporters to remove secrets, and the bug report and feature request fold their pre-check and post-check into one confirmation.
- `nova recipe docker sync-image` re-renders the Dockerfile, compose.yml, and Nova-owned packages/docker files from the image manifest with the same renderer the `--docker-image` scaffolds use. Manifest schema version 2 adds project stage fragments, a packages/docker/project/ overlay, pinned base images, runtime packages, arguments, environment, labels, and copies, an outputs-only runtime layout, per-workspace build scripts and sources, multi-port services, oneshot down commands, and Compose names, devices, capabilities, volumes, and networks. Nova now deletes only the rootfs files it recorded, so project files under packages/docker survive every regeneration. Generated Docker files that allow comments now open with Nova's generated-file header, the OCI source label drops the `git+` prefix and `.git` suffix, and .dockerignore and packages/docker/package.json are only created by the scaffold, never rewritten by the recipe.
- `settings.coverage.minimum` in `nova.config.json` sets a test coverage percentage from 0 to 100, and `nova utility configure` asks for it. Scaffolded Vitest configs read it through the new `VitestCoverage` toolkit battery, which turns on the v8 provider with the minimum as every threshold, and a new `check:coverage` script with a pinned `@vitest/coverage-v8` writes `coverage/coverage-summary.json` and fails below it. With a minimum set, each publish workflow writes a shields.io endpoint file, `badges/coverage.json`, into the docs site's build output, or pushes it to an orphan `badges` branch when there is no docs site, and the new `coverage` README badge points at it. `nova recipe nova-config normalize-order` now also orders the recipe groups and the settings. Configs without `settings.coverage` generate the same workflows and READMEs as before.
- A `tag-push` trigger on a publish workflow now also publishes the `github-action`, `pfsense`, `docker-hub`, and `ghcr` targets. A pushed tag stands in for the release: the pfSense job creates the missing GitHub Release before uploading packages, the GitHub Action job reads the tag and skips the floating major for pre-release tags, and container jobs move `latest` for stable tags. Workflows without `tag-push` generate the same files as before.
- `nova generate must-haves attribute-files` writes every `.gitattributes` file listed under the new `attributeFiles` key in nova.config.json. Each entry picks Nova bundles and adds project patterns, and the file is written in full with the generated-file header. The `docker-scripts` bundle keeps `rootfs/`, `project/`, and `stages/` on LF line endings. Repeated lines are dropped, and a pattern that gives a bundle path different attributes stops the command. `nova utility configure` gains an Attribute Files category, and its GitHub category now keeps `github.issueTemplate.customQuestions` when it saves. The Docker scaffold now registers `./packages/docker/.gitattributes` with the `docker-scripts` bundle instead of writing the file.
- `nova utility cross-env` (shorthand `xenv`) runs the cross-env command line that ships with Nova, so a script like `nova utility cross-env PORTLESS_PORT=3000 portless …` sets its variables the same way on macOS, Linux, and Windows. Every argument passes through unchanged, the command ends with the wrapped command's exit code, and `SIGINT`, `SIGTERM`, `SIGHUP`, and `SIGBREAK` reach the wrapped command.
- `nova utility type-check --pass-with-no-inputs` passes, with an info line, a project whose only config error is TypeScript's TS18003 ("No inputs were found in config file"), such as a new root's `tsconfig.scripts.json` before it has a `scripts` folder. Any other config error still fails the run.
- `nova recipe github-action sync-identity` and `nova recipe pfsense sync-identity` keep GitHub Action manifests and pfSense package ports in step with nova.config.json, and the GitHub Action and pfSense scaffolds now write the same values. Docker Hub, the GitHub Marketplace, and the pfSense port COMMENT each take an optional description override, and the short description must fit the smallest limit among the active destinations without one. Keywords follow the same rule: without a "github.topics" override, "project.keywords" must be valid GitHub topics (at most 20, each at most 50 lowercase letters, numbers, and hyphens), and a Homebridge plugin whose npm keywords sync from them must keep "homebridge-plugin". `nova recipe github sync-identity` stops with an error instead of rewriting or dropping keywords that GitHub would reject.
- `nova recipe tsconfig sync-references` sets the `references` of each reference-only `tsconfig.json` in the project root and every workspace to its sorted sibling `tsconfig.*.json` files. A `tsconfig.json` that compiles files, or one with comments, is never edited. New scaffolds turn the recipe on, `nova utility run-recipes` runs it, and `nova utility configure` lists it under a TSConfig recipe category.
- `nova generate github issue-template` builds each form from three question tiers: global questions, the repo-type sets in `github.issueTemplate.bugReportFields`, and custom questions per form in the new `github.issueTemplate.customQuestions`, written in GitHub's issue-form schema and checked when `nova.config.json` loads. The bug report's README check now links the documentation (`urls.documentation`, or the README on GitHub) and is left out when neither exists, and the support form keeps its sponsor notice and sponsor check only when a `check-sponsor-gated-issues` workflow runs and `urls.fundSources` lists a GitHub Sponsors page.
- `registerToolingCoverageSuite` from `@cbnventures/nova/rules/vitest` fails when a `scripts/**/*.mjs` file is ignored by ESLint or missing from the `tsconfig.scripts.json` file list, or when any `tsconfig*.json` turns on `skipLibCheck`. The base starter calls it from `tests/project.test.ts`, the Android and pfSense scaffolds from `tests/tooling.test.ts`, and the Apple scaffold from `scripts/tests/tooling.test.ts`, since Xcode owns its `Tests` folder.

## 0.48.1 - 2026-11-19

### FIXED
- Logger output to a non-interactive stream, such as Cloudflare Workers logs or CI, keeps each entry on one line instead of splitting object details across several lines.

## 0.48.0 - 2026-11-19

### ADDED
- Generating the sponsor-gated issues workflow creates an empty SPONSOR_EXEMPT file at the project root when it's missing, ready for exempt logins, and never changes an existing one.

## 0.47.2 - 2026-11-19

### FIXED
- The pfSense package scaffold's update check offers a new version only once its package and checksum, and its signature when release signing is set up, are attached to the release, so Update never fails while a release is still being built.

## 0.47.1 - 2026-11-18

### UPDATED
- A manual update check on the pfSense package scaffold's About tab files no notice, since the About tab already shows the result, and later scheduled checks don't announce that version again.

### FIXED
- The pfSense package scaffold's About tab update check works while the package's task runs instead of failing with "Another package operation is already running", and an install from the About tab waits for the task to finish.
- The pfSense package scaffold removes its configuration-restore recovery job on every deliberate uninstall, keeps a checksum-verified copy of the package for offline reinstalls, and never starts a second recovery run while one is still working.

## 0.47.0 - 2026-11-18

### ADDED
- The pfSense package scaffold survives a full configuration restore: it replaces pfSense's false "has been removed" notice with a notice that the package and its settings are unchanged, and on a new firewall it reinstalls itself within 15 minutes from its checksum-verified release.

## 0.46.0 - 2026-11-17

### FIXED
- Generated Docker images put s6's /command folder on PATH, so scripts run with docker exec find s6's tools instead of failing with "unable to exec".
- Generated Docker appliances add a nova-<id> user and group entry when PUID or PGID has none, so tools that look up their own user, such as PostgreSQL's initdb, start instead of failing.
- Generated Docker appliances write the resolved NOVA_* state paths into s6's container environment too, so service scripts that start with with-contenv no longer lose them and stop the container at startup.
- Regenerating a Docker appliance removes the halting finish script from a service that is no longer marked critical, so a crash restarts it in place instead of stopping the container.

### ADDED
- A finishCommand setting for each Docker appliance service, which runs the app's own cleanup with the exit code and signal whenever the service stops, before a critical service halts the container.

## 0.45.0 - 2026-11-17

### UPDATED
- Generated Docker appliances use fixed container ports instead of WEB_PORT and *_PORT variables; another port is set by mapping a different host port, and existing ports or portEnvironment keys in manifest.json are ignored with a notice.

### FIXED
- Publish workflows with a github-action target check out the triggering commit in every other job, so a GitHub Pages or other deploy job no longer fails when the action release moves the tag first.
- Generated pfSense packages mark an About tab update as installed once pfSense reports the new version, instead of spinning on "Installing version" when pkg add -f replaced the package before the update could finish.

## 0.44.0 - 2026-11-17

### UPDATED
- Generated Docker appliances keep their state in `/config` and move it over from `/data` when both are mounted, own every file as PUID:PGID on each start, write TZ into the container's clock, log plain `time LEVEL component: message` lines, and share one health check, start-failure, critical-service and stop policy, with `WEB_PORT` and named `*_PORT` variables for their ports.

### FIXED
- Generated publish workflows pass the GitHub token to the Check project step and to container builds as the github_token build secret, so Dockerfile calls to the GitHub API aren't rate limited.

## 0.43.0 - 2026-11-16

### FIXED
- The CURRENTLY RUNNING banner shows secret options such as --token as [REDACTED], in both the --token value and --token=value forms, so tokens stay out of terminals and CI logs.
- The Next.js scaffold starts on Next.js 16.4.6, since `next build` now stops on the 16.4.3 security advisory.

## 0.42.0 - 2026-11-13

### FIXED
- Generated publish workflows with environment selection label tag-push runs `staging` or `production` in the run name, matching the "Select Cloudflare deployment environment" step, instead of "from tag", and a digit-hyphen inside the configured tag prefix, such as `app2-v*`, is never read as a pre-release.
- Nova's CLI and `Bootstrap.loadEnv` load the active profile's `.env.<profile>` file when environment profiles are enabled, choosing an explicit profile argument first, then `NODE_ENV` when it names a profile, then `development`, and fall back to `.env` when that file is missing.
- The dotenv Vitest suite checks `.env.development`, `.env.staging`, `.env.production`, and their `.sample` files by default when environment profiles are enabled, instead of the plain `.env` and `.env.sample`; explicit `envPaths` still win.
- Enabling environment profiles moves the plain `.env.sample` into `.env.development.sample` instead of leaving a copy nothing maintains, disabling them restores it, and `nova utility configure --status` flags a plain `.env.sample` left beside the profile files.
- The App Store Connect integration tests wait up to 20 seconds of real time for a fake operation to settle, instead of giving up after 500 timer ticks, so slow file reads on a busy CI runner no longer fail the publish check.

### ADDED
- `Bootstrap.isEnvProfilesEnabled()` and `Bootstrap.getEnvProfile()` report whether environment profiles are on and which profile is active, and `Bootstrap.loadEnv()` accepts an optional `profile` argument.

## 0.41.2 - 2026-11-12

No changes.

## 0.41.1 - 2026-11-12

### FIXED
- The generated publish workflow's check step covered exactly what the workflow ships: its built and deployed workspaces, a `docker-hub` or `ghcr` image's workspaces and `packages/docker`, and every workspace they depend on, keeping the root's own checks only for an image built from the repository root.

## 0.41.0 - 2026-11-12

### FIXED
- Generated runtime sync steps for Cloudflare Workers and Vercel fall back to a plaintext value's `defaultValue` when its GitHub Variable is unset, instead of deploying an empty value, matching the build `.env` step.

### ADDED
- A `["build", "runtime"]` list for an environment value's `reach`, which writes one value into the build `.env` and syncs it to the deploy target from the same GitHub name, with a "build and runtime" choice in `nova utility configure`.

## 0.40.1 - 2026-11-10

### FIXED
- The Docker Hub recipes read a repository whose overview or short description has never been set, which Docker Hub returns without an overview and with a null description, instead of stopping with a response parse error.

## 0.40.0 - 2026-11-10

### UPDATED
- The generated Nova agent convention explains that environment keys are declared without their namespace and that the environment manager adds the project, workspace, or workflow prefix when it syncs them to GitHub.
- The Docker Hub publish target reads the image namespace and repository from the `dockerHub` section and rejects `with.IMAGE_NAMESPACE` and `with.IMAGE_REPOSITORY`, and `nova utility configure` keeps the short description within Docker Hub's 100-character limit when that section exists.

### FIXED
- The pfSense package scaffold stages its port without `fs/promises` `cp` and uses the normal Node.js LTS engine range, so its scripts pass the `n/no-unsupported-features/node-builtins` lint check after `sync-environment` syncs `engines.node` to the active LTS versions.

### ADDED
- A `dockerHub` section in `nova.config.json` with `nova recipe docker-hub sync-identity` and `sync-policies`, which sync a Docker Hub repository's short description, README overview, categories, visibility, and immutable tags using the stored `docker login` credentials, and a Docker Hub section in `nova utility configure` with Docker Hub's live category list.
- An optional `scripts/check-freebsd.sh` hook in pfSense package workspaces, which the generated `build-package.sh` runs inside the FreeBSD build VM before `make package`, so checks that need FreeBSD's own `sh` and userland run during publish and a failure stops the build.

### REMOVED
- Generated Docker Hub publish jobs no longer sync the repository description and overview during a release, and the target rejects `with.README_PATH` and `with.SYNC_DESCRIPTION`; `nova recipe docker-hub sync-identity` sends `README.md` instead.

## 0.39.0 - 2026-11-10

### UPDATED
- Generated Apple and Android app icons place the Nova mark on white, matching Nova's brand artwork, and the Android 7 launcher icons match the adaptive icon.
- Changelog recording and folding reject an entry that doesn't start with a capital letter or whose first word repeats its category, such as "Updated …" or "Update …" under updated, since the category heading already says it.
- Environment prefixes require one uppercase word followed by an underscore, and scaffolds ask for a one-word prefix when a folder name contains several words.
- Generated Docker publish workflows build each container platform in its own job on a GitHub-hosted runner of that CPU type instead of under QEMU, reuse a per-platform Buildx cache between runs, and merge the images into one multi-platform index before any registry job publishes tags.
- Workflow `runsOn` is required and takes an exact, pinned GitHub-hosted runner label, which Nova checks against GitHub's runner-images list on every `nova utility configure` and `nova generate github workflows` run; `-latest`, preview, and deprecated labels are rejected.
- The `nova utility configure` runner menu lists the labels from GitHub's runner-images list and marks paid larger runners.

### FIXED
- Generated Cloudflare Workers publish jobs no longer fail with "Unknown argument: force" when they remove a secret that `nova.config.json` no longer declares.
- Hardened App Store Connect screenshot and creative-asset replacement with complete image preflight, completed-upload deletion bounds, resumable checksum matching, transport-safe create reconciliation, shared rate-limit cooldowns, and fresh-state ordering and failure reporting.
- The pfSense scaffold's maintainer field uses the project author’s email.

### ADDED
- Changelog folding corrects, merges, and categorizes legacy release sections.
- Generated serverless tools have unified service homepages and structured JSON errors.
- The pfSense package scaffold has an About tab with cross-version icons, localization-ready support details, and project homepage metadata for generated ports; the scaffold also checks GitHub releases, raises a pfSense notice, and installs verified updates from its About tab.
- The Docker Hub publish target syncs the overview and short description, and the Docker image scaffold sets OCI image labels.
- The pfSense publish target registers scaffolded packages with Nova’s generated publish workflow. Release packages install on every supported pfSense release, stay installed through pfSense upgrades, uninstall with `pkg delete -f`, and can be signed with an Ed25519 key that the workflow adds to each package.
- A pfSense agent convention, generated as conventions/pfsense.md, describes how pfSense package WebGUI pages follow pfSense's own page skeleton, Form API, panel spacing, tables, buttons, icons, and help text.
- Generated GitHub Actions workflows have per-job and per-step timeout controls; long-running steps inherit their job timeout, and quick steps use shorter clamped defaults.

## 0.38.0 - 2026-11-01

### FIXED
- Generated Docker-only package manifests no longer omit approved allowScripts policy or retain stale release metadata.

### ADDED
- Configurable named artifact assemblies that build dependency-aware workspace closures, preserve deliberate final layouts, and route generated publish workflows to explicit products.

## 0.37.2 - 2026-10-31

### FIXED
- Generated cleanup commands no longer race overlapping output removal; cleanup steps are serialized across every scaffold.

## 0.37.1 - 2026-10-31

### FIXED
- Expanded generated ignore coverage for framework caches, native platform state, deployment tooling, and container contexts while consolidating scaffold Git ignores at repository roots.

## 0.37.0 - 2026-10-30

### UPDATED
- Generated Android applications compile against API 37 so current AndroidX and Compose releases remain compatible.
- Made the Docusaurus scaffold name its build folder explicitly, building with docusaurus build --out-dir build and serving with docusaurus serve --dir build.
- Refreshed generated scaffold dependencies, platform tooling, container bases, and GitHub Actions to their current stable releases.

### FIXED
- Apple app scaffolds no longer omit the generated iOS launch screen declaration.
- Scaffold version updates no longer fail to regenerate Android's Gradle wrapper while application identifiers are still templated.

### REMOVED
- The Docker packaging build directory option is gone, so generated Dockerfiles always copy each workspace's build folder and existing assembly manifests drop their retired buildDirectory field when Nova next rewrites them.

## 0.36.0 - 2026-10-29

### UPDATED
- Refreshed universal agent conventions with explicit Claude Code and Codex workflows, authorization boundaries, scoped output caching, and project-native release guidance.
- Renamed the Cloudflare Pages and GitHub Pages publish targets to framework-neutral identifiers for static build output.
- Added Node.js 26 support with bundled Corepack execution and pinned pnpm or Yarn bootstrapping in generated workflows and Docker builds.

### FIXED
- Generated publish workflows no longer drop hidden files such as .well-known/ and .assetsignore, and reject missing, empty, sensitive, or unsafe-symlink artifact handoffs before upload.
- Aligned Vite output with Nova's build directory convention and seeded Apple, Android, and pfSense scaffolds with releasable documentation sentinels.

### ADDED
- Optional development, staging, and production environment profiles with isolated Cloudflare Workers deployment selection, profile-specific dotenv files, preflight validation, and implicit development mode when profiles are not configured.
- Idiomatic Go and Rust conventions, Nova-specific agent guidance, and changelog sentinel stamping for C#, Go, Python, and Rust documentation.
- Expanded changelog sentinel stamping to recursively cover workspace-owned source, Swift DocC, one-line documentation, and extensionless scripts while preserving nested workspaces, templates, caches, generated output, and embedded repositories.

## 0.35.0 - 2026-10-27

### ADDED
- Made Docusaurus, Astro, Next.js, Apple, and Android scaffolds translation-ready with their native localization systems and English defaults.

## 0.34.1 - 2026-10-27

### FIXED
- Made generated Docker assembly workspaces validate their Dockerfiles and build their images during project checks and builds.
- Included the root Nova configuration in generated Docker build stages so workspace builds can resolve shared project identity and settings.

## 0.34.0 - 2026-10-26

### UPDATED
- Made the project root a node in run-workspaces, so each root lifecycle script runs the root's own steps first and then every workspace in one command.
- Rebuilt Docker scaffolding and publishing around one s6-overlay image per repository, with root build and Compose entry points, private `packages/docker` assembly internals, declarative runtime assets, reserved internal service-name validation, and recursive build-context exclusions for single-service and multi-service appliances. Container workspaces now compile their selected dependency closure with npm, pnpm, Yarn Classic, or Yarn Berry inside the multi-stage build, preserving the matching production runtime layout. Buildx exports one immutable OCI artifact for the selected amd64 and arm64 platforms, and registry-specific jobs publish that artifact unchanged to Docker Hub and GHCR; image coordinates are configured independently from authentication, documentation remains opt-in, and the root project is no longer accepted as a workspace build selection.
- The normalize-tooling recipe moves generated root scripts onto run-workspaces and removes the *:workspaces scripts it used to add, leaving customized scripts untouched.
- Simplified the generated publish workflow to one check step and one build step for the selected workspaces.
- Changelog releases validate and synchronize Android `versionName` and `versionCode` plus Apple `MARKETING_VERSION` and `CURRENT_PROJECT_VERSION`, using `project.yml` as the authoritative Apple source when present, advancing native build numbers for each released entry, and including the resulting build in native changelog headings.
- Expanded generated `VISION.md` and `PROJECT_RULES.md` structures with dedicated product-direction, architecture, guardrail, verification, documentation, deployment, and extension sections so repository-specific guidance has a stable home without creating top-level structural drift.
- Generated publishing validation rejects CalVer for GitHub Action targets whose release branches require SemVer-compatible floating major aliases.
- Pre-release SemVer and CalVer strategy changes migrate workspace versions, exact internal dependency pins, and native version mirrors together, while blocking changes after release history or with pending changelog entries.

### FIXED
- Built root workspace dependencies before root checks and builds, preventing clean environments from loading unbuilt local packages while preserving root-first ordering for unrelated workspaces.
- Corrected generated agent documentation conventions to import Nova rules from the public ESLint preset entry point.
- Clarified generated documentation conventions so standalone Docusaurus pages place their visible H1 title before the opening paragraph while documentation pages continue using synthesized titles.
- Corrected CalVer releases to keep `.0` for the first release in a UTC month, increment MICRO for later releases in that month, reset MICRO when the month changes, and reject unsafe numeric overflow.
- Corrected new trackable and distributable scaffolds to start at `0.0.1` with SemVer or the current UTC `YYYY.M.0` period with CalVer, while reserving `0.0.0` for freezable workspaces and inheriting the shared version in lock-step projects.
- Ensured the installed Nova package includes its Docker ignore bundle so configured `.dockerignore` files can be generated outside the Nova repository.
- Preserved explicit empty required-status-check lists when Nova reads and saves repository rulesets through the configuration editor.
- Corrected scaffolded root `allowScripts` policies to compose only the reviewed lifecycle scripts required by each generated capability, including file watching, while preserving consumer decisions when a workspace is added to an existing monorepo.
- Kept project-owned files beneath the root assets folder out of ESLint reports while continuing to lint the folder's README and similarly named source directories.
- Limited changelog releases without pending entries to stamping unreleased annotations in freezable workspaces, preventing versioned workspaces from being silently restamped without a release.
- Made the package identity recipe repair invalid workspace versions from their policy and configured strategy before release history exists, while rejecting established version drift before writing any manifests.
- Made Nova's CLI, generated launchers, workspace execution, diagnostics, file discovery, Docker checks, and scaffold verification portable on Windows, while rejecting reserved Windows device names before scaffold files are written.

### ADDED
- Interactive and scriptable App Store Connect, Google Play Console, and Discord Developer Portal integrations for local metadata, screenshots, vendor assets, and credential validation, with every scaffold seeding a documented project-owned asset folder and Apple and Android scaffolds extending it with their store-specific layouts.

## 0.33.0 - 2026-10-18

### UPDATED
- Enabled every package.json recipe with Nova's reviewed defaults for generated monorepo roots and newly scaffolded workspaces.
- Kept project platform metadata synchronized by merging every scaffold's required runtimes, ecosystems, and deployment targets into `project.platforms`, with first-class Discord, iOS, and visionOS selections.
- Seeded Docusaurus scaffolds with explicit `https://www.example.com` homepage and documentation URLs, then derived both the deployment origin and path-aware base URL through Nova identity.

### FIXED
- Restored recipe category commands as alphabetized subcommand menus, aligned the CLI reference and generated documentation navigation, and kept batch execution behind `nova utility run-recipes`, with individual configuration toggles for every registered recipe.
- Equipped Apple application scaffolds with linting, strict type checks, and empty-suite-safe Vitest coverage for their generated Node.js lifecycle helpers.
- Corrected the README generator reference to document every consumer-facing workspace copy it produces.
- Preserved project-owned root package scripts when normalize-tooling adds missing canonical commands, preventing recipe runs from replacing custom build planners.
- Stamped unreleased API annotations across every source layout Nova scaffolds, including Astro, Kotlin, Java, Swift, PHP, Vue, Svelte, Android, Apple, serverless, CLI, and pfSense trees, while continuing to exclude nested workspaces, templates, and documentation examples.
- Kept managed GitHub ruleset discovery compatible with current GitHub CLI pagination instead of combining mutually exclusive query flags.

### ADDED
- Generated GitHub Actions have per-workflow runner and timeout controls, with `ubuntu-latest` as the sole runner selection and validated timeout ceilings from 1 through 360 minutes.
- Centrally configured per-script workspace concurrency with explicit CLI overrides and a reusable default of 10.
- A `nova-config normalize-order` recipe that applies Nova's canonical top-level configuration order without changing nested or unrecognized values.

## 0.32.0 - 2026-10-16

### UPDATED
- Replaced Turborepo with Nova's native dependency-aware workspace runner across root scripts, generated publish workflows, scaffolds, and tooling normalization, with scoped execution, concurrency controls, dry runs, failure continuation, buffered logs, lifecycle prerequisites, exact package-script argument forwarding, and a configurable verified local cache that safely reruns tasks whenever their inputs or outputs drift.
- Reclassified `novaRules` as an ESLint preset while keeping individual Nova rule implementations in the rules entry point, and isolated private Vitest suite state and toggle helpers under an internal runtime boundary.
- Expanded `nova utility configure` to edit the complete Nova configuration contract, including recipes, all physical ignore files, workflow filters and settings, GitHub Actions, ordered labels, policies, rulesets, security, workflow environment prefixes, lock-step versioning, and every registered workspace role.
- Standardized package scripts into Nova's canonical command families, project-specific groups, and npm lifecycle tail, with nested hooks kept beside their target and shared Vitest coverage for generated repositories.
- The `normalize-tooling` utility repairs root orchestration scripts while preserving authored child execution order.
- Rejected ambiguous top-level package scripts such as `start`, `generate`, `lint`, and `test`, with recommendations for their intended Nova families.
- Moved generated Homebridge production execution from `start` to `prod:homebridge` so it runs compiled output.
- Simplified the public scaffold catalog by removing standalone Cloudflare Worker, Docker image, and Node.js CLI entries plus the mistakenly exposed Docker generator. Docker remains a scaffold-only packaging option.

### FIXED
- Prevented Cloudflare Worker scaffold validation from leaking Wrangler child processes and hanging CI by using Wrangler's managed test harness.
- Reduced TypeScript check time by collecting diagnostics only for project-owned files while retaining dependency resolution, strict project diagnostics, and declaration validation.
- Reused verified workspace builds and one fully validated generated project in scaffold checks, removing redundant installs and builds without reducing scaffold coverage.
- Corrected generated GitHub Action validation by running the local simulator against the exported TypeScript `run()` module, removing an unused GitHub API dependency, upgrading the simulator, smoke-testing the isolated NCC bundle without `node_modules`, and removing obsolete workflow fragments superseded by the programmatic generator.
- Accepted Apple application changelog headings that include a parenthesized build number during release-history validation.
- Made `require-jsdoc-returns` report documented functions that omit `@returns`, while preserving constructor and setter exemptions and existing type-only validation.
- Kept declaration-order validation tied to executable type use instead of JSDoc references, so documentation changes no longer force unrelated declaration reordering.
- Enforced object-property alias ordering across declaration contracts and allowed named recursive array aliases to reference their owning object without permitting inline recursive property types.
- Kept the checked-in Cloudflare Astro `.assetsignore` aligned with Nova's canonical renderer, labeled its deployment-control group, and stopped malformed ignore-file configuration before any output is written.
- Forwarded `--force` through the source-first workspace runner.
- Rejected invalid derived Apple bundle identifiers before writing scaffold files.
- Stopped the native workspace runner from scheduling pending tasks after Ctrl+C or termination.
- Closed TypeScript declaration-inspection gaps for arrow-function returns, optional and readonly object properties, and multiple typed declarations on one line while preserving the full Vitest convention suite.
- Kept generated Vitest infrastructure ready for consumer-owned tests without shipping brittle package-name or starter-copy assertions that fail after normal scaffold customization.
- Made Windows checks, scaffold installs, type-declaration validation, and package builds portable by normalizing wildcard quoting and file paths, launching npm and Corepack through Node instead of Windows command shims, and allowing repository-wide declaration checks enough time on slower hosts.
- Stamped unreleased API annotations across every workspace during no-entry release repairs, using `0.0.0` for freezable roots and each versioned workspace's current package version.

### ADDED
- The Apple application scaffold has first-class Apple bundle identifiers, including interactive and non-interactive validation with exact XcodeGen rendering.
- A centrally managed, tested version snapshot for scaffold dependencies, generated GitHub workflow action references, and platform toolchains, with offline version resolution plus stable update audits and weekly review pull requests.
- Centralized physical ignore-file bundles for Git, Docker, and Cloudflare Astro outputs are new, the Gitignore generator is renamed to `nova generate must-haves ignore-files`, exact internal scaffold discovery exclusions replace the proprietary `.novaignore` marker, and the former `gitignore.projectExcludes` configuration shape is removed.
- Generated Homebridge plugins include built REPL and config-aware API-test starters, with installed executables and shared Nova CLI presentation.
- A provider-neutral `nova scaffold tool serverless` workspace that composes one shared Node.js CLI with either a Cloudflare Workers or Vercel Functions service layer, including isolated runtime contracts, development, production builds, deployment, management, live logs, and Vitest coverage.
- The configurable `remove-operating-system-files` recipe with reviewed macOS and Windows file toggles, dry-run support, Git-tracked-file protection, scaffold defaults, and `nova utility configure` integration, plus the `remove-os-files` and `fix-md-tables` recipe shorthands.

## 0.31.1 - 2026-10-15

### FIXED
- Prevented GitHub CodeQL from treating raw scaffold templates as repository implementation languages while preserving analysis of Nova's actual source.

## 0.31.0 - 2026-10-15

### UPDATED
- Moved Android scaffolding entirely into Nova with pinned Kotlin, Jetpack Compose, Gradle, resources, and native-test templates
- Preserved executable and binary Android assets during generation
- Taught generated Gradle commands to discover locally installed SDKs without machine-specific project files
- Changed every scaffold command to collect all decisions before writing and create new projects in their own directories
- Generated a canonical `.gitignore` for every new project and repaired it when adding workspaces to older Nova monorepos
- Generated Nova-managed `.env` and `.env.sample` files for every root and workspace
- Installed dependencies by default with an explicit `--no-install` opt-out
- Added resolved-plan confirmation and precise existing-destination guidance to scaffold runs
- Added stable staged progress, consistent success markers, and exact next commands to scaffold runs
- Guided Discord bot users through installing the bot into a server with the `bot` scope
- Replaced placeholder pages across generated web and native applications with polished framework-native launchpads
- Added consistent Nova favicons and safely padded native app icons to generated applications
- Standardized verified documentation links, aligned native launch sequences, and flush rounded social-link controls
- Expanded the Docusaurus starter with preset-native sample content and local search enabled by default
- Applied shared example legal identity defaults across generated projects
- Added a working Android build-and-launch development flow with matching scaffold regression coverage
- Restored framed parallel run-scripts output while preserving buffered logs, child colors, stream fidelity, and consolidated failure reporting
- Expanded generated Express and Discord workspaces with testable starter behavior and grouped runtime feedback
- Added a Nova-style command and help lifecycle to generated Node.js CLIs
- Added bundled-action local testing to generated GitHub Actions
- Expanded generated Homebridge plugins with a native tabbed settings and control gallery plus a separate native configuration mode
- Expanded the pfSense starter WebGUI with saved schedules down to one minute and visible system-log output
- Standardized Dockerfile section banners across generated container templates
- Added guided Discord token setup to generated bot projects

### FIXED
- Updated the Cloudflare Workers and Astro Cloudflare scaffolds to Wrangler 4.151.0 and Workers Types 5.20261015.1
- Made Worker runtime smoke checks use each workspace's own toolchain
- Added pre-release detection for compatibility-date drift and cross-workspace binary collisions
- Aligned generated workspace manifests with Nova's scaffold contracts
- Applied framework-specific ESLint layers to the correct generated projects
- Aligned generated Docker ignore files and publishing workflows with Nova's scaffold contracts
- Restored Next.js public assets and Homebridge script grouping to their scaffold contracts
- Treated Ctrl+C as an intentional stop for parallel run-scripts sessions
- Suppressed expected child shutdown noise without leaving npm lifecycle failures or child processes running

## 0.30.1 - 2026-10-12

### FIXED
- GitHub issue-template generation works when invoked through the CLI.

## 0.30.0 - 2026-10-11

### UPDATED
- Separated application, configuration, script, source, and test emission policy into composable role TSConfig presets, and migrated Nova and every JavaScript or TypeScript scaffold to select the appropriate role layer.
- Unified one-shot and watch-mode TypeScript builds behind a pre-build-safe transpiler that consistently reports project-owned diagnostics while filtering errors originating inside dependencies.
- Renamed `nova utility initialize` to `nova utility configure` with the `config` alias, and updated its guidance, documentation, and generated references.
- Standardized generated monorepo roots on a shared tests layout with private-coordinator and dotenv conformance coverage backed by Nova's shared Vitest setup.
- Clarified the boundaries between OIDC trusted publishing, registry authentication, npm provenance, and GitHub artifact attestation in the generated workflow documentation.

### FIXED
- Made Nova's scaffold test suite start an installed local Docker engine before container smoke builds, preventing stopped engines from silently skipping Docker validation.
- Made generated GitHub Action releases create an explicit empty release commit when a new version contains no runtime code difference, preserving release and tag parity.
- Routed Cloudflare Pages repository values through step environment variables before shell use, removing unsafe direct expression interpolation from generated deployment commands.
- Corrected JSDoc hierarchy, optional and unused parameter descriptions, generic type references, and type-guard return conventions across Nova's source, tests, and generated scaffold templates.
- Capitalized generated issue-template pronouns at sentence boundaries while preserving lowercase replacements within sentences.
- Normalized quoted blog slugs in the shared link test suite so valid cross-post links resolve against conventional YAML frontmatter.

## 0.29.0 - 2026-10-07

### UPDATED
- Replaces filename-based GitHub bug-report fields with an explicit ordered semantic configuration, including platform validation, initializer guidance, tests, and documentation.
- Replaces inferred README badges with an explicit ordered `readme.badges` configuration, including source validation, Homebridge and Docker badge support, initializer guidance, tests, and documentation.
- Expands Docusaurus scaffolding with docs-only or docs-and-blog content choices, optional local search, and compatible Docker packaging.
- Updates the MDX linting, React Hooks linting, globals, YAML, and resolver maintenance dependencies.
- Installs Nova as a regular dependency in generated roots and workspaces so the CLI, presets, and runtime toolkit remain available.
- Renames the Cloudflare Workers scaffold command from `nova scaffold app workers` to `nova scaffold app cloudflare-workers`; callers must update scripts and automation to the new command.
- Expands Vite scaffolding with Vanilla TypeScript, React, Vue, and Svelte variants plus optional PWA support.
- Equips generated monorepo roots and every applicable workspace with lint, type-check, and Vitest coverage, then verifies generated consumers from the packed Nova npm artifact through checks and production builds.

### FIXED
- Ships the Discord bot token template as the tracked `.env.sample`, rejects Git-ignored template inputs before clean CI, and aligns generated Docker exclusions and documentation with Nova's environment-file convention.
- Makes scaffold smoke validation detect a reachable Docker engine instead of only an installed CLI, preserves npm pack diagnostics, and waits for every template contract before cleaning its shared test sandbox.
- Stamps unreleased JSDoc sentinels in supported code files directly inside each workspace root without crossing into nested workspaces, covering Docusaurus and other root-level configurations.
- Registers generated app, documentation, and package workspaces with their intended trackable, freezable, and distributable policies.
- Removes disabled Docker placeholder indentation from the default Next.js scaffold so a newly generated project passes its own trailing-whitespace lint check.
- Fixes the package-json `normalize-modules` recipe to preserve an explicit `module` type on project roots so root configuration, scripts, and tests keep their intended ESM semantics.

### ADDED
- Adds an Android app scaffold that delegates native Kotlin and Jetpack Compose generation to Google’s Android CLI while providing Nova-managed lifecycle scripts and helper checks.
- Adds the `novaRules` flat-config collection, enables every Nova custom ESLint rule by default in generated JavaScript and TypeScript projects, and verifies that every rule supports `ignoreFiles` and runs safely against `.mjs` files.
- Adds container-native and workload-specific Docker image generation for compatible scaffolds, with optional multi-architecture publishing to GitHub Container Registry or Docker Hub.
- Adds a GitHub Action package scaffold with action metadata, bundled output, tests, and release-ready publishing.
- Adds ordered ESLint and TSConfig composition for generated projects, including Nova-compatible Astro, React, Vue, and Svelte framework presets.
- Adds a Homebridge plugin package scaffold with platform registration, configuration schema, tests, and an optional custom Config UI.
- Adds a Node.js CLI package scaffold with Commander, executable packaging, type declarations, tests, and Nova-managed builds.
- Adds a universal SwiftUI app scaffold for iOS and macOS with XcodeGen project generation, Swift Testing, and Nova-managed scripts.
- Adds an Astro app scaffold with static or server rendering, Node.js and Cloudflare adapters, and compatible Docker packaging.
- Adds a Discord bot scaffold with discord.js, typed environment handling, Nova-managed builds, and optional background-service Docker packaging.
- Adds a pfSense package scaffold with WebGUI-managed settings, a cron-oriented PHP task, versioned FreeBSD port staging, GitHub Release packaging, documentation, and regression coverage.

## 0.28.0 - 2026-10-02

### ADDED
- An explicit `-n, --node-env <environment>` option in `nova utility run-scripts` for setting child scripts to development, production, or test without inferring intent from script names or mutating the parent process

## 0.27.4 - 2026-10-01

### FIXED
- Made Vitest an optional peer dependency so runtime-only consumers avoid resolving its Vite toolchain and npm Arborist no longer crashes while installing Nova.

## 0.27.3 - 2026-09-23

### FIXED
- Granted generated inactive-thread locking workflows write access to both issues and pull requests so every configured thread type can be commented on and locked.

## 0.27.2 - 2026-09-17

### FIXED
- Corrected normalize-modules to preserve independent main and browser entries and keep explicit export conditions reachable, preventing recipes from recreating inferred require branches.
- Anchor generated .NET bin and obj ignores to the repository root so nested package launchers remain visible to Git.
- Normalize generated licenses to one final newline while keeping update-copyright compatible with older files that have a trailing blank line.
- Moved Nova to runtime dependencies in the Docusaurus scaffold so generated Nova commands remain available after production-only installs.

## 0.27.1 - 2026-09-16

### FIXED
- Updated generated GitHub Action and container publish workflows to use Node 24-ready `actions/attest@v4`, avoiding Node 20 deprecation warnings, and granted container jobs `artifact-metadata: write` for registry storage records.
- Stamped `@since` and `@deprecated` tags in freezable workspaces at `0.0.0` during release, even with no pending entries, without creating their changelogs or changing their versions; source and script scans stay within each workspace.

## 0.27.0 - 2026-09-11

### UPDATED
- The Cloudflare Worker scaffold is now on Wrangler 4.131.1 and Workers Types 5.20260911.1.
- Standardized package scripts as development-first parent/child groups with checks before builds, including Docusaurus i18n maintenance, taught `normalize-tooling` to preserve the lifecycle structure, and gave scaffolded monorepo roots the same Nova-dispatched Turbo commands and `turbo.json` contract.
- Reused npm's integrity-verified package cache for scaffold smoke installs and preferred cached packages, keeping every generated project clean while avoiding redundant framework downloads.

### FIXED
- Nova's type checker preserves the resolved TSConfig path, allowing valid `incremental` projects, and the Next.js scaffold generates framework types before its clean TypeScript check.

### ADDED
- The `nova recipe miscellaneous fix-markdown-tables` command formats project-root Markdown and MDX tables, with batch `run-recipes` integration, `--dry-run` previews, and a `--check` mode suitable for CI.

## 0.26.0 - 2026-09-10

### UPDATED
- The `@cbnventures/nova` runtime dependencies `globals` and `zod` are now 17.11.0 and 4.4.3, and its ESLint and Vitest development dependencies are 9.39.5 and 4.1.11.
- Generated Vite projects move to 6.4.3 and Cloudflare Workers projects to Wrangler 4.130.0 with Workers Types 5.20260908.1, clearing both direct advisories, removing Wrangler's vulnerable Undici and ws chain, and keeping the generated Worker toolchain's peer contract valid.
- The base starter pins the current npm and Node.js toolchain and declares install-script policy for built-in scaffold dependencies.
- Made package-manager handling Corepack-only: publish workflows now validate and honor exact npm, pnpm, or Yarn descriptors, package environment sync removes the field from non-project workspaces and repairs missing or unsupported project descriptors to the detected exact npm version, and version diagnostics no longer detect unsupported clients.
- Completed scaffold preflight and workspace registration so base-first and direct framework starts share canonical package names, safe outputs, and repeatable non-interactive behavior.
- Disabled Turbo caching for build and check tasks so repository commands no longer accumulate persistent Turbo cache artifacts.
- Documented and guarded Nova's explicit dependency install-script trust boundary while adopting reviewed root install-script denials.
- Nova documentation matches the public config, environment reach, initializer, recipe registry, TSConfig, Vitest, and toolkit contracts, with source-backed drift tests.
- Required TypeScript 6 across Nova presets, compiler-backed utilities, documentation, and scaffold templates.

### FIXED
- Generated Docusaurus projects use an explicit ESM vitest.config.mts file, preventing Vite native-loader module-format warnings.
- Hardened release history and lock-step releases by rejecting configured SemVer or CalVer strategies that conflict with existing changelog history and requiring every non-freezable workspace to start from the same valid version.
- Generated Docusaurus and Next.js workspaces install and build cleanly after upgrading Docusaurus 3.7.0 to 3.10.2, Next.js 15.3.2 to 16.3.4, and React 19.1.0 to 19.2.8, then aligning their MDX, Nova preset, dependency, and TypeScript configuration contracts.
- Unified the public type-check command and repository self-check behind one pre-build-safe diagnostic pipeline, preventing configuration and compiler reporting drift.
- The ESLint no-shared-type-import rule validates non-empty sharedFiles paths while preserving empty arrays.
- The ESLint `no-regex-literals` rule rejects non-empty `regexFile` paths that do not resolve to existing files while preserving an empty string as the valid no-destination setting.
- Invalid TypeScript configuration syntax and compiler options are now reported by the type-check and transpile utilities instead of being silently filtered.
- Unified the public and repository run-scripts paths behind one pre-build-safe TypeScript implementation to prevent bootstrap behavior drift.
- Release-history validation recognizes valid SemVer prerelease and build metadata headings.
- The Vitest peer dependency of `@cbnventures/nova` accepts compatible Vitest 4 releases through `^4` instead of pinning version 4.1.3.
- The Docusaurus scaffold's Vitest configuration resolves Docusaurus @site imports from the generated site root.
- Nested recipe commands preserve parent-level `--dry-run` and `--replace-file` options before invoking GitHub, license, and README handlers, with a clarification that GitHub dry runs still perform read-only checks.
- Release recovery retains pending entries when source stamping fails, prerequisite GitHub security settings are enforced before mutations, scaffold-owned Nova dependencies are pinned to the running version, and partial stdout and stderr buffers stay independent while signal listeners are removed after parallel runs.
- Workflow-run trigger objects now let config loading and initialize preserve upstream workflow references, with chaining behavior documented accurately.

### ADDED
- The `fw-homebridge` TSConfig framework preset with `lib: ["DOM", "ESNext"]`, `isolatedModules: false`, and `verbatimModuleSyntax: false` for Homebridge plugins that consume ambient HAP const enums.
- A shared Vitest setup battery that synchronizes console and process-output suppression, exit-code cleanup, and mock restoration across consumer suites.
- Declarative GitHub Actions, labels, rulesets, security, sponsorship, and repository policy synchronization.
- Inventory-wide TSConfig preset contract coverage that keeps source presets, public exports, build targets, and TypeScript compiler options aligned.
- Reusable scaffold-specific questions and deterministic non-interactive commands, including validated Docusaurus preset selection.

## 0.25.2 - 2026-08-20

### UPDATED
- GitHub Action publish workflow now prefers workspace-level community files (README.md, LICENSE, SECURITY.md, NOTICE, CHANGELOG.md) over monorepo root copies, so the releases branch carries the package's own documentation instead of the project-level files.

### ADDED
- GitHub Action publish workflow now detects when a version was already published to the releases branch and exits with a clear error instead of failing silently at the git commit step.

## 0.25.1 - 2026-08-20

### UPDATED
- The check-sponsor-gated-issues workflow template moves from the exact semver pin @v1.0.1 to the floating major tag @v2 to match the lock-inactive-issues convention.

## 0.25.0 - 2026-08-18

### ADDED
- The allowScripts setting is now a recognized npm package.json field. The cleanup recipe no longer strips the field, and the normalize-tooling recipe removes it when empty.

## 0.24.0 - 2026-08-16

### UPDATED
- Copyright notice wording was changed from "Licensed under the X License" to "Released under X" for a cleaner, more standard phrasing across all SPDX identifiers.

### FIXED
- Anchor links match headings containing punctuation adjacent to spaces

### ADDED
- The .wrangler/** pattern is now in the dxIgnore ESLint preset

## 0.23.0 - 2026-08-11

### UPDATED
- The documentation convention template now differentiates frontmatter rules for documentation pages and blog posts. Documentation page titles accept 1-5 words (was 2-5), description minimum raised to 120 characters (was 50) to ensure mobile-readable search snippets, keywords reduced to 3-8 terms (was 5-15) reflecting that Google has not used meta keywords for ranking since 2009, and tags adjusted to 1-5 terms (was 3-7). Blog posts get their own section with no word limit on titles (targeting under 60 characters for search display) and the same description and keyword ranges.
- Extracted isEmpty helper from 4 package-json recipes into a shared lib/utility function, and extracted the 143-line GitHub precheck sequence from sync-features, sync-identity, and sync-policies into a shared gh-precheck module.

### ADDED
- CalVer (YYYY.MM.MICRO) version strategy as an alternative to semver, configured per-repo via settings.versionStrategy in nova.config.json. In CalVer mode the changelog record step omits the bump field and prompt, the release step computes the next version from today's date (incrementing micro within the same month, resetting to 0 on a new month), and changelog headings omit the redundant date suffix. Entries are validated at both record and release time — CalVer entries that include a bump field hard-error, and semver entries that omit it hard-error. The template workspace role now accepts the trackable policy alongside freezable, allowing template repos to opt into changelog tracking. The initialize wizard gains a Settings pane where users can select their version strategy; once CHANGELOG.md contains a released heading, the strategy is locked and the pane shows the current value as read-only.

## 0.22.6 - 2026-08-09

### FIXED
- Standalone-file rule S2 no longer rejects types whose prefix matches a bare classPrefix like Index, fixing a false conflict between variable-type-symmetry and standalone-file-rules for index.ts files in non-src typeRoots

## 0.22.5 - 2026-08-09

### FIXED
- Lock-step versioning now includes trackable workspaces, not just distributable ones, so all non-freezable workspaces bump together during a release

## 0.22.4 - 2026-08-09

### FIXED
- Workflow sync step now invokes npx wrangler instead of bare wrangler, fixing command-not-found errors when wrangler is installed as a workspace devDependency

## 0.22.3 - 2026-08-09

### FIXED
- Cloudflare Workers deploy step no longer passes --var flags through npm run deploy, which broke when the deploy script wraps nova utility run-scripts. Non-secret runtime vars now route through the sync step where wrangler deploy --var is called directly.

## 0.22.2 - 2026-08-08

### FIXED
- Workflow generator now escapes inner double quotes in Runner.quote() and double-quotes .env values in the Write environment file step, fixing invalid YAML syntax for --var flags and unquoted dotenv values in CI

## 0.22.1 - 2026-08-08

### FIXED
- The Cloudflare Pages deploy step in the publish workflow now uses `npx -y wrangler@3` instead of `cloudflare/wrangler-action@v3`. The action's fallback `npm install wrangler` crashes npm's arborist in workspace monorepos with `Cannot read properties of null (reading 'edgesOut')`, a known npm CLI bug. The direct `npx` invocation installs to a temporary directory and bypasses the workspace dependency graph entirely.

## 0.22.0 - 2026-08-08

### UPDATED
- The `@since UNRELEASED` release stamper and the since-version meta-tests now walk .css files in addition to .ts and .tsx, so CSS source files in published packages are stamped with the release version and validated by CI.
- Each `environment` value now declares a required `reach` (`local`, `managed`, `build`, or `runtime`) in place of the `buildOnly` flag. `reach` states where the value travels: `build` and `runtime` replace `buildOnly: true` and `buildOnly: false` (baked into the build vs synced to the running server); `managed` is tracked on GitHub and appears in the app's local `.env`/`.env.sample`, but Nova delivers it to no build or server (formerly expressed by declaring it under `global`); and the new `local` value is written to the app's `.env`/`.env.sample` for local development but is never provisioned on GitHub, baked into a build, or synced to a server. A `local` value carries no `secret` and needs no prefix, while `secret` stays required for `managed`, `build`, and `runtime`. This lets a GitHub Action repository generate a `.env.sample` for local testing — its `INPUT_*` inputs and `ACTIONS_*` runner flags — without those keys leaking into GitHub Variables or Secrets. Existing configs migrate by replacing `buildOnly: true` with `reach: "build"` and `buildOnly: false` with `reach: "runtime"`.
- The top-level `environment` block renames its two group keys to mirror the config's own top-level sections: `environment.global` becomes `environment.project` and `environment.apps` becomes `environment.workspaces` (`environment.workflows` is unchanged), so the block now reads `project` / `workspaces` / `workflows`. The repo root is a first-class workspace — declare `environment.workspaces["./"]` (for example `{ "prefix": "ROOT_" }` with no variables) to have `nova generate must-haves dotenv` write the root `.env` and `.env.sample`; an undeclared root, like any undeclared workspace, is skipped. Every declared `project`, `workspaces.<path>`, and `workflows.<name>` entry now requires a `prefix`, with `NODE_ENV`, `LOG_LEVEL`, and `LOG_TIME` remaining the only unprefixed, template-managed keys. Existing configs migrate by renaming `global` → `project` and `apps` → `workspaces`, adding a `"./"` workspace with a prefix wherever a root `.env` is wanted, and giving every group a prefix.
- The six demo applications (`demo-envoy`, `demo-foundry`, `demo-lantern`, `demo-marshal`, `demo-sentinel`, `demo-signal`) have been extracted to the standalone `cbnventures/nova-demos` repository. The `demos` root script and all `apps/demo-*` directories are removed from this repo.

### FIXED
- The composed copyright line of `NovaIdentity` now reflects `project.license`: a real SPDX identifier (such as `MIT`) reads `Licensed under the <id> License.` while `Proprietary` or an absent license keeps `All Rights Reserved.`. Previously the notice was hardcoded to `All Rights Reserved.`, contradicting the `LICENSE` file the must-haves `license` generator produces for an OSS project — the Nova docs footer itself rendered `All Rights Reserved.` despite `project.license` being `MIT`. `composeCopyright` gains an optional third `license` argument.
- The publish workflow generator now includes the root workspace in the CI check step. Turbo projects get `--filter=//` prepended to the check command so root-level ESLint, type-check, and vitest run alongside app-workspace checks. Non-turbo projects get a separate "Check root" step. Previously only the scoped app workspaces were checked, leaving root-level checks uncovered in CI.
- Sequential mode in nova utility run-scripts and the root nova-run-scripts.mjs now catches spawn-level errors with try/catch, matching the parallel-mode error handling pattern. Previously a spawn failure caused an unhandled promise rejection instead of a clean exit.
- The `normalize-dependencies` recipe no longer flags wildcard (`*`) and `latest` dependency versions as errors. These version specifiers, commonly used for workspace cross-references, are now silently skipped by the version pinner instead of logging an error and setting a failing exit code.
- The nova.config.json parser now reads and writes the current workflow field names. It previously read `name` but wrote `suffix`, and looked for `scopes`, `targets`, and `settings` where the file holds `build`, `deploy`, and `with`. Because saving re-parses its own output, `nova utility initialize` deleted the entire `workflows` key on Save & Exit, and every `build`, `deploy`, and `with` value was discarded. Deploy targets now round-trip their `to`, `path`, `after`, and `with` fields, and the environment reconciler reads deploy targets that it had been skipping entirely.
- The `NovaIdentity().forDocs()` method now derives the Docusaurus `url` from `urls.documentation` instead of `urls.homepage` and adds a `baseUrl` field, so a docs site served under a subpath (such as a GitHub Pages project site at `https://<user>.github.io/<repo>/`) resolves the correct origin and path prefix. Previously `url` carried the project homepage, which for a subpath deployment produced the wrong host and a doubled path in canonical tags, `sitemap.xml`, `og:url`, and RSS URLs. The origin and path are split by the new `docsUrl` and `docsBaseUrl` static transforms, and both `url` and `baseUrl` are `undefined` when `urls.documentation` is absent.
- The `utility type-check` and `utility transpile` commands now exit with code 1 when the tsconfig cannot be resolved. Previously they printed an error and exited 0, so a mistyped `--project` path silently passed CI without checking anything.
- The Cloudflare Workers deploy job no longer deploys the worker twice when runtime variables are declared. Non-secret runtime vars now ride the initial deploy command via `--var` flags instead of triggering a separate `wrangler deploy` in the sync step. The sync step also gains `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in its env so `wrangler secret` commands authenticate independently from the deploy step.

### ADDED
- The env-status classifier now detects GitHub variables that still hold the NOVA_PLACEHOLDER stub value set during reconciliation, reporting them as stub-unreplaced so the initialize flow can surface variables that were created but never filled in with real values.
- A new bin-git-tracked meta-test verifies that every package.json bin entry is tracked by git, preventing publish failures caused by gitignored CLI wrappers that exist on disk but are absent from CI checkouts.
- The package-json sync-identity recipe now manages the `displayName` field. Opt in per workspace with `settings.displayName: true`; the value comes from `project.name.title` and applies to distributable workspaces only. Where the setting is absent, an existing `displayName` is removed. The unused `workspaces[].displayName` config field has been removed.
- The `changelog --release` command gains lock-step versioning. When `settings.lockStepVersioning` is `true` in `nova.config.json`, every distributable workspace is bumped to the same version on release, even if some had no recorded changes. Packages without changes receive a "No changes." entry in their `CHANGELOG.md`. The version is the highest computed from the packages that do have entries.
- Every workspace now type-checks its config tsconfig (`tsconfig.config.json`) as a standalone `check:types-config` step, catching type errors in `eslint.config.mts`, `vitest.config.ts`, and `vitest.setup.ts` that were previously only covered by broader source or test projects.

## 0.21.0 - 2026-07-24

### UPDATED
- The type-declaration meta-test's variable-type-symmetry rule now resolves a body var's twin alias against the declaration file's import block instead of pattern-matching the aliased type's name. Aliases to foreign `.d.ts` types are flagged no matter how they are spelled, aliases to types imported from a `standaloneTypeFiles` entry (such as `shared.d.ts`) are recognized as the sanctioned conduit and allowed, and aliases to runtime-module and external-package types remain untouched.
- The `sync-environment` recipe now adds a `packageManager` field to project-role workspace manifests when the field is missing, pinned to the npm version detected on the machine (for example `npm@11.13.0`). Turborepo 2.x refuses to resolve a workspace without a `packageManager` or `devEngines.packageManager` field, so monorepo roots managed by the recipe now work with `turbo run` out of the box. Detection failures are logged as warnings and the manifest is left untouched.
- The scaffolded agent-conventions now document that Claude-in-Chrome MCP screenshots are returned inline and cannot be written to disk, so `agent-browser` should be used to capture any screenshot that must be saved to a file (for a commit, artifact, or report) even when the MCP is available. Re-run `nova generate must-haves agent-conventions` to receive the updated `conventions/universal.md`.
- The `sync-identity` recipe now treats `nova.config.json` `project.license` as the authoritative source for each workspace's `package.json` `license` field, instead of only checking that the existing value is a valid SPDX identifier. A real SPDX identifier (for example `MIT`) is written directly; `Proprietary` maps to a `SEE LICENSE IN` reference to the nearest `LICENSE` file, or `UNLICENSED` when none exists. Previously a valid-but-wrong value such as `MIT` on a `Proprietary` project was silently kept because it passed SPDX validation. When `project.license` is unset, the prior behavior (correct only non-SPDX values) is preserved.
- Rebuilt the GitHub Actions workflow generator and reshaped the `workflows` config for readability. Renamed `suffix` to `name`, `scopes` to `build`, `targets` to `deploy`, and `settings` to `with`; within each deploy entry, renamed `type` to `to`, `workingDir` to `path`, and `needs` to `after`; and moved the workflow-run upstream reference from a top-level `depends-on` onto the trigger itself as `workflows`. A config that uses the old field names now fails with a migration hint naming the rename. `ROOT_WORKING_DIR` defaults to `./` and no longer needs to be set.
- The vitest conformance kit's `register*Suite` functions (`registerFrontmatterSuite`, `registerLinkSuite`, `registerMarkdownTableSuite`, `registerTerminologySuite`, `registerTypeDeclarationSuite`, `registerDotenvSuite`) now require a `vitest` field holding the caller's imported `vitest` namespace, and invoke `describe`/`it` through it instead of importing them directly. This makes the suites run on the same test-runner instance the worker drives, fixing the `Cannot read properties of undefined (reading 'config')` crash that broke `check:test` in every consumer where Nova and the consuming app resolved different `@vitest/runner` copies. Existing test files must add `import * as vitest from 'vitest'` and pass `vitest` into each `register*Suite` call; `nova scaffold docs` emits the updated form. Every `register*Suite` call within a single test file must share the same `vitest` namespace; passing a conflicting one now throws.
- The `dxCodeStyle` ESLint preset now enforces `@stylistic/object-property-newline`, so a multi-property object literal that spans multiple lines places each property on its own line, mirroring the existing `array-element-newline` treatment for arrays. Previously the preset only broke the braces onto their own lines and left the properties packed onto a single line. The rule is autofixable; run ESLint with `--fix` to reformat existing object literals.
- ESLint rules that cannot apply to extracted `<script>` virtual files now skip them for files that hold `<script>` tags (`astro`, `md`, `markdown`, `html`, `htm`, `vue`, `svelte`). The `require-jsdoc-hierarchy` rule skips because the extracted virtual filenames are non-deterministic and can never satisfy the expected hierarchy; each skip emits a `Logger.warn` notice, silenceable via the new `warnSkippedScripts` option (default `true`). The `require-kebab-case-filename` and `no-inline-type-annotation` rules skip silently, because the virtual basename is machine-generated (no user-authored file name to validate) and plain `<script>` blocks extract as JavaScript where type annotations cannot parse.
- The generated README now wraps each section — header, badges, introduction, documentation, and credits — in `<!-- nova-region: X -->` anchor comments (invisible in the rendered README). These anchors let the README refresh recipes update a single section in place instead of regenerating the whole file.
- Environment variables and secrets now live in one top-level `environment` block classified by a required `secret` flag, with per-namespace prefixes, GitHub provision/reconcile/status, and delivery by kind. Replaces per-workspace `dotenv`.
- The scaffolded Docusaurus docs site now ships `i18n`, `i18n:check`, and `i18n:coverage` scripts wired to the `theme-nova` bin, so a freshly scaffolded site gets the translation-reconciliation workflow (`theme-nova i18n sync` / `check`) and the per-locale coverage report (`theme-nova i18n coverage`) out of the box instead of leaning on `docusaurus write-translations`.
- The scaffolded Docusaurus config now reads its identity through the `NovaIdentity` toolkit class instead of carrying hardcoded placeholder values. A freshly scaffolded site resolves its title, tagline, URL, organization, and project name from the nearest `nova.config.json`, each falling back to a sensible literal, so identity stays config-driven from the first build.
- The `require-jsdoc-body` ESLint rule gains a `diamond` option (default `false`) that, when enabled, requires a 3-line JSDoc body to have its second line be the longest — the "diamond" shape.

### FIXED
- The `github-action` publish target now repoints the released `action.yml` at the bundled entry script. While staging the orphan release tree, the workflow rewrites `runs.main` to `action/<ACTION_ENTRY_POINT>` — the flattened path the built bundle is copied to — so a consumer referencing `owner/repo@vN` resolves the entry file. Previously the staged `action.yml` kept its source-layout `runs.main`, a path that does not exist in the release tree, so the published action could not start.
- The GitHub workflow generator no longer rejects a valid acyclic configuration as circular. Its circular depends-on detection previously used a single shared visited set as both the seen-marker and the cycle signal, so any fan-in or diamond graph of `workflow-run` dependencies, where two workflows point at a common third, was flagged as a cycle, which aborted validation and emitted zero workflow files. The check now signals a cycle only when the walk returns to its own start node and treats a node merely re-seen along a second path as benign, so valid acyclic dependency graphs generate their workflow files as configured.
- The `no-bracket-method-call` ESLint rule no longer rewrites a bracketed method call whose static string key is not a valid identifier, such as `obj['foo-bar']()`, into invalid dot notation like `obj.foo-bar()` under `--fix`. The autofix now confirms the key matches an identifier pattern before offering the dot-notation replacement; keys that are not valid identifiers are still reported as violations but are left untouched, so running `--fix` can no longer produce syntactically invalid or semantically different code.
- Releases from `nova utility changelog` no longer write a corrupt version such as `1.0.NaN` to a package's `package.json`. When the current version was not a clean numeric `x.y.z`, for example a prerelease like `1.0.0-rc.1`, a patch bump split it into a `NaN` part that the fallback could not recover and wrote the broken value back. The release now validates that the current version is exactly three finite integer parts and fails with a clear error naming the offending version instead of writing an invalid one.
- The `no-raw-text-in-code` ESLint rule no longer flags whitespace-only text inside a `<code>` element, so a `{}`-wrapped expression split across multiple lines lints cleanly. The rule previously reported every JSXText child of a `<code>` element, including the line breaks and indentation that surround a correctly wrapped expression, producing false errors on already-compliant markup. It now ignores JSXText nodes whose trimmed value is empty and reports only genuine unwrapped text.
- The `require-padding-lines` ESLint rule's before-line-comment autofix now inserts the required blank line at the very start of the comment's line, so an indented `//` comment keeps its indentation and the inserted line is genuinely blank. The fix previously inserted the newline after the comment's leading whitespace, which de-indented the comment to column 0 and left the new blank line filled with the moved indentation; running `--fix` now preserves the comment's column and produces a truly empty separating line.
- Generated publish workflows now check out the full git history. The build job's `actions/checkout` step in the publish workflow template sets `fetch-depth: 0` instead of the default shallow depth of 1, so Docusaurus features that derive metadata from git, such as `showLastUpdateTime` and `showLastUpdateAuthor`, resolve each page's real last-modified commit. Previously, every page on a published docs site reported the release commit's date and author because the shallow clone contained only that single commit.
- The Vitest frontmatter conformance rule no longer reports false missing-field failures when a frontmatter value itself contains a `---` sequence. The `splitFrontmatter` helper that feeds every frontmatter check now locates the closing fence as a `---` at the start of a line rather than the first `---` substring anywhere in the block, so a value that embeds `---` no longer truncates the frontmatter early and makes every field defined after it appear absent. Content files whose frontmatter legitimately carries `---` inside a value now pass the required-field, id, description, keywords, and tags checks instead of failing the meta-test.
- Nova commands now work inside git worktrees. The backward filesystem walk that powers project-root detection stops at the repository boundary (a `.git` directory in regular checkouts, a `.git` file in worktrees), so a worktree checked out under the main repository, such as `.worktrees/my-feature`, no longer fails with `Multiple "package.json" files were found` because the parent checkout sits above it. The same boundary also keeps stray `package.json` files above a repository from affecting root detection, workspace path checks, and monorepo context detection.
- The `nova scaffold docs` command now emits a `type-declarations.test.ts` suite wrapper and wires the placeholder-page frontmatter convention (`placeholderSentinel` and `placeholderBodyPrefix`) into the generated `frontmatter.test.ts`, so a freshly scaffolded docs site self-checks its type declarations and treats coming-soon stub pages as warnings instead of failures, matching Nova's own docs site and demos.
- The `no-implicit-boolean` ESLint rule now reports an implicit-boolean negation that appears in a conditional's body rather than only in its condition test. The rule previously exempted any negation nested under a condition-bearing statement whenever that statement had a test, so a negation such as `!value` written inside an `if` body escaped detection entirely. It now suppresses only negations that are actually part of the condition test, so body-level negations are caught while test-level negations remain handled once by the condition visitors.
- The `no-await-in-loop` ESLint rule no longer crashes on a top-level `await` that is not inside a loop. Its enclosing-loop search now stops when the parent walk reaches the `Program` node (whose parent is `null`) instead of dereferencing `null` and throwing `Cannot read properties of null (reading 'type')`. Files that use top-level `await` outside a loop, common in `.mjs` bootstrap scripts, now lint cleanly instead of failing with a fatal rule crash.
- The `require-jsdoc-param-name` ESLint rule now rewrites each mismatched `@param` description at its own line position, so a JSDoc block whose `@param` descriptions are swapped or cyclically shifted is corrected accurately under `--fix`. The autofix previously built the corrected comment through sequential first-occurrence string replacement on a single accumulating value, which could revert to a no-op fix or assign a description to the wrong parameter when two params shared or exchanged text; each `@param` is now fixed independently of the others.
- The `normalize-dependencies` recipe no longer writes a still-ranged value when pinning a multi-comparator version. Stripping the leading operator from a range such as `>=5.0.0 <6.0.0` previously left `5.0.0 <6.0.0`, which was written back and logged as pinned even though it was not an exact version. Such multi-comparator ranges are now treated as unpinnable and left untouched, and the recipe reports them and sets a failing exit code rather than producing a non-exact pin.
- Saving `nova.config.json` when the file does not exist yet (for example the first run of `nova utility initialize` on a fresh project) no longer attempts to compare against or back up the missing file, which previously emitted `Unable to read existing file` and `Failed to rename` errors before the write. The config is now written directly, and backups are only created when an existing file is actually being replaced.
- The Vitest terminology conformance rule now inspects attribute-less component usages such as `<Terminology>API</Terminology>`. Its component-matching pattern previously required whitespace after the tag name, so a usage written without attributes matched nothing and slipped past every check, leaving its missing `title` and `to` attributes and empty children unreported. The pattern now recognizes the opening tag through a boundary that accepts either whitespace or the closing `>`, so attribute-less usages are captured and correctly flagged by the title, to, and non-empty-children checks.
- The `require-ternary-parens` ESLint rule now determines whether a ternary condition is already parenthesized from the surrounding tokens rather than a single preceding character. This clears two mistakes: an already-parenthesized condition written with inner spacing, such as `( a === b ) ? 1 : 0`, is no longer flagged nor auto-fixed with redundant parentheses, and a ternary passed as the first argument of a call, such as `foo(a ? 1 : 0)`, is now correctly flagged as needing parentheses instead of being silently skipped.
- An `environment` app in `nova.config.json` whose path matches no configured workspace is now excluded from the parsed config instead of being kept. The `nova-config` environment parser previously logged such an app as skipped but still added it to the parsed `environment` block, so the contradictory entry flowed on into downstream credential and workflow validation. The unmatched app is now dropped as its message states, keeping the parsed environment consistent with what was reported.
- The `require-bracket-property-access` ESLint rule now parenthesizes any low-precedence object when its autofix converts dot access to bracket access, so expressions like `(value as Foo).bar`, `(cond ? a : b).prop`, and `(a || b).prop` become `(value as Foo)['bar']` rather than losing their parentheses and silently changing runtime or type semantics under `--fix`. The fix previously added parentheses only for `await` expressions, leaving `as`, `satisfies`, ternary, logical, binary, sequence, and arrow-function objects to bind the brackets to just their tail; all of these object shapes now keep their wrapping parentheses.

### ADDED
- A new `recipe read-me update-badges` command refreshes the badges region of a project's root `README.md` and every consumer-workspace `README.md` copy (app, package, tool, and config roles) in place from `nova.config.json`, mirroring the fan-out the `generate must-haves read-me` command writes. It regenerates the badges with the same builder that generator uses and splices them between the `<!-- nova-region: badges -->` markers, leaving everything outside the region byte-identical. The recipe runs only when `recipes.read-me.update-badges.enabled` is `true`, skips a `README.md` that lacks the region markers, and makes no write when the badges are already up to date.
- A new `recipe read-me update-credits` command refreshes the credits region of a project's root `README.md` in place from `nova.config.json`. It regenerates the credits with the same builder the `generate must-haves read-me` command uses and splices them between the `<!-- nova-region: credits -->` markers, leaving everything outside the region byte-identical. The recipe runs only when `recipes.read-me.update-credits.enabled` is `true`, skips a `README.md` that lacks the region markers, and makes no write when the credits are already up to date.
- A new `recipe read-me update-documentation` command refreshes the documentation region of a project's root `README.md` in place from `nova.config.json`. It regenerates the documentation with the same builder the `generate must-haves read-me` command uses and splices it between the `<!-- nova-region: documentation -->` markers, leaving everything outside the region byte-identical. The recipe runs only when `recipes.read-me.update-documentation.enabled` is `true`, skips a `README.md` that lacks the region markers, and makes no write when the documentation is already up to date.
- The `generate must-haves dotenv` command gains a `--prune` flag that removes orphaned keys from a project's local `.env` files. By default, keys present in a `.env` but no longer declared in the environment config are preserved; with `--prune`, each orphan is stripped after an interactive confirmation. When a variable is removed from the config, `nova utility initialize` points to `generate must-haves dotenv --prune` to clean up the stale keys.
- The `fwAstro` presets on the framework axis, in both flavors. The ESLint preset (from `@cbnventures/nova/presets/eslint`) wires the TypeScript parser into `.astro` frontmatter so typed Astro component scripts lint without `Unexpected token` parse errors; spread it after `eslint-plugin-astro`'s flat config. The TypeScript preset (`@cbnventures/nova/presets/tsconfig/fw-astro.json`) provides the Astro framework compiler layer — bundler resolution, DOM libraries, and preserved JSX — to combine with Astro's own base.
- The GitHub workflows generator has two publish triggers: `tag-push`, which publishes on a version tag so npm provenance signing stays valid, and `push`, for branch-based continuous deployment.
- A new `recipe read-me update-header` command refreshes the header region of a project's root `README.md` in place from `nova.config.json`. It regenerates the header with the same builder the `generate must-haves read-me` command uses and splices it between the `<!-- nova-region: header -->` markers, leaving everything outside the region byte-identical. The recipe runs only when `recipes.read-me.update-header.enabled` is `true`, skips a `README.md` that lacks the region markers, and makes no write when the header is already up to date.
- A new `recipe read-me update-introduction` command refreshes the introduction region of a project's root `README.md` in place from `nova.config.json`. It regenerates the introduction with the same builder the `generate must-haves read-me` command uses and splices it between the `<!-- nova-region: introduction -->` markers, leaving everything outside the region byte-identical. The recipe runs only when `recipes.read-me.update-introduction.enabled` is `true`, skips a `README.md` that lacks the region markers, and makes no write when the introduction is already up to date.
- The `recipe license update-copyright` recipe refreshes the copyright holder and year range in a `LICENSE` from `project.legalName` and `project.startingYear`. A fingerprint gate compares the on-disk file against the bundled template for the configured license, so a hand-edited, custom, or non-nova `LICENSE` is never rewritten. It runs alongside the other recipes via `recipe license` and `run-recipes`, and self-skips unless `recipes.license.update-copyright.enabled` is set in `nova.config.json`.
- Adds the `require-jsdoc-presence` ESLint rule, which requires a leading JSDoc block on every documentable symbol: classes, functions (top-level and nested), class methods and properties, module-level constants, local function-valued constants such as `const helper = () => {}`, and type aliases, interfaces, and enums. Local value constants, inline callbacks, ambient `declare` declarations, overload signatures, re-export lists, and `.d.ts` declaration files are exempt. Configurable via `ignoreFiles` and `skipDirectories`.
- The type-declaration meta-test gained an `inspector-no-inline-import-types` inspector that forbids inline `import('...')` type references inside declaration files. Every cross-file type must be pulled in through a top-of-file named type import instead, which keeps imports visible to the naming and alias inspectors rather than hidden inside type expressions. The inspector runs automatically wherever `registerTypeDeclarationSuite` is used with `enable: 'all'`.
- A new `require-node-protocol` ESLint rule is available from `@cbnventures/nova/rules/eslint` as `RequireNodeProtocol`. It requires the `node:` protocol on every static import, `export ... from`, and dynamic `import()` of a Node.js built-in module — so `import fs from 'fs'` must be written as `import fs from 'node:fs'`, and subpaths like `fs/promises` are matched by their base module. Built-ins become explicit and can never be confused with a userland package of the same name. The rule is auto-fixable, preserves the original quote style, and accepts the standard `ignoreFiles` escape hatch.
- The toolkit gained a `NovaIdentity` class (`@cbnventures/nova/toolkit`) that resolves project identity from the nearest `nova.config.json` and exposes it as typed projections. Constructing it walks up from the working directory to find the config, then reads the identity subset it declares; every field is optional, so absent values come back as `undefined` (or an empty array) for a consumer to coalesce, while a missing file, unreadable/invalid JSON, or a present-but-wrong-typed field throws a clear error. Its `forDocs()` method projects the identity into the shape a Docusaurus config consumes, and the pure transforms it uses (`composeCopyright`, `copyrightYearRange`, `normalizeRepoUrl`, `githubUserUrl`, `stripTrailingSlash`) are exposed as static methods so recipes and generators can share one definition of project identity.
- Adds the `require-jsdoc-returns` ESLint rule, which requires every `@returns` tag to contain only a type in braces (`@returns {SomeType}`) with no trailing description, keeping the semantic meaning in the named type alias.
- The GitHub workflows generator gains a cloudflare-workers publish target that deploys a Worker with static assets to Cloudflare Workers by running the workspace's own deploy script. Consumers set a CLOUDFLARE_API_TOKEN secret and a CLOUDFLARE_ACCOUNT_ID variable, and the deploy consumes the workspace's build directory as its artifact.
- Adds the `require-jsdoc-tag-order` ESLint rule, which enforces the canonical JSDoc tag order (`@param`, `@private`, `@returns`, `@since`, `@deprecated`) and requires exactly one blank line between tag groups, with no blank line between consecutive `@param` lines. Provides an autofix that reorders the tags and normalizes the spacing while preserving the block's indentation.
- The type-declaration meta-test gained an `inspector-dts-import-verbatim` inspector that requires types imported from a `.d.ts` file to be used verbatim, with no `as` alias. Declared types are already canonically named, so relabeling one on import adds no information and is now flagged. Imports from runtime modules (for example a `Runner` re-exported under a domain name) are unaffected. The inspector runs automatically wherever `registerTypeDeclarationSuite` is used with `enable: 'all'`.

### REMOVED
- The `aws-amplify-nextjs` publish target is gone. A workflow that declares it now fails with an unsupported-target error.
- The old scattered recipe configuration is gone in favor of the unified top-level `recipes` block. The `github.recipes` object and the per-workspace `recipes` tuple map (`workspaces.<path>.recipes`) are no longer read or written. Recipe enablement and settings now live under a single `recipes` block split into `github`, `license`, `read-me`, and `package-json` categories, where each entry is a `{ enabled, settings? }` object instead of a `[enabled, settings?]` tuple. Configs that still declare recipes on the old shape lose those settings and must migrate to the `recipes` block.

## 0.20.0 - 2026-07-01

### UPDATED
- The `nova generate must-haves agent-conventions` command now emits only the AI-tool files a repository selects: `claude-code` writes `CLAUDE.md`, `codex` writes `AGENTS.md`, and the shared `VISION.md`, `PROJECT_RULES.md`, and `conventions/*.md` files are written whenever at least one tool is selected. When no tool is selected, the generator writes nothing and warns.
- Tightens `nova.config.json` parsing so silent drops become visible. A `dotenv` variable that reuses a template-managed key (`NODE_ENV`, `LOG_LEVEL`, `LOG_TIME`) is now rejected with a warning naming the key. Each workspace dropped during parsing now logs a warning naming its path and the reason, instead of disappearing without notice.
- The `require-jsdoc-since` ESLint rule now validates `@since` and `@deprecated` version values and enforces `@since` on exported declarations (previously only non-exported declarations were checked).
- Makes `nova generate must-haves dotenv` uniform across every workspace. The `dotenv` block moves off the top-level config onto each `workspaces[path]` entry (the root workspace uses the `./` path), and a workspace receives `.env` and `.env.sample` files only when it declares a `dotenv` block, listing its variables under `dotenv.variables`. The top-level `dotenv` config and the `nova utility initialize` Environment category are removed, so an existing config must move its `dotenv` block under the appropriate workspace.
- The `generate` commands for `.gitignore`, `.env`, and GitHub issue templates are now non-interactive and read their customization from `nova.config.json`. Manage ignores and issue-template fields through `nova utility initialize`, which imports existing `.gitignore` entries on first open. Regenerating `.env` preserves values you have already filled in (only new keys start blank); `.env.sample` is rebuilt from the configured defaults.
- The generated `.gitignore` template now includes a Tooling - Claude Code section that ignores `.worktrees/` and `docs/superpowers/`, keeping git worktrees and Superpowers planning docs out of version control by default.
- Pins every dependency in the scaffold templates (`nova scaffold`) to an exact version, so generated projects no longer install caret ranges. A new test keeps the scaffolded Docusaurus project's `@cbnventures/nova` and `@cbnventures/docusaurus-preset-nova` dependencies matched to the current Nova version, catching the kind of drift that previously left the preset pinned to an outdated `^0.1.0`.
- The `nova generate must-haves dotenv` command now seeds sensible defaults for the reserved `NODE_ENV`, `LOG_LEVEL`, and `LOG_TIME` keys (previously `LOG_LEVEL` and `LOG_TIME` shipped blank) and documents each key's valid values as an inline comment in `.env` and `.env.sample`. Regenerating never overwrites a value you have already set.
- Bumps the GitHub Actions in the generated publish and CI workflows to `actions/checkout@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, and `actions/deploy-pages@v5`.
- The `nova utility changelog --release` command now bumps every exact-pinned dependency on a co-released package to the new version across workspace and template `package.json` files, so a release no longer leaves stale internal pins behind for the drift tests to catch afterward.

### FIXED
- The `no-regex-literals` ESLint rule now also flags regular expressions built with the `RegExp` constructor from a string or static template literal (e.g. `new RegExp('foo')`), closing a gap where the constructor form bypassed the rule. Patterns built from a `.source` reference, an identifier, or an interpolated or concatenated string remain allowed.
- Fixes the `nova recipe github` sync recipes, which previously failed to apply. `sync-identity` now shell-quotes the `gh api` topics field and clears all topics when the configured list is empty. `sync-policies` now passes `--accept-visibility-change-consequences` alongside `--visibility`, and skips `--default-branch` when that branch does not yet exist on the remote.

### ADDED
- Adds a `registerDotenvSuite` Vitest conformance suite, exported from `@cbnventures/nova/rules/vitest`, that fails the run when any value in a `.env` or `.env.sample` file is not wrapped in double quotes.
- Adds the `@cbnventures/nova/rules/vitest` conformance kit: importable `registerTypeDeclarationSuite`, `registerFrontmatterSuite`, `registerLinkSuite`, `registerMarkdownTableSuite`, and `registerTerminologySuite` functions that replace the previously copy-pasted vitest meta-tests. Each consumer test becomes a thin wrapper that calls the matching `register*Suite(config)`, so docs and type-declaration conventions upgrade by version bump instead of re-copying. `nova scaffold docs` emits these wrapper tests for new sites.
- Adds the `@since UNRELEASED` sentinel convention for tagging new or changed API: authors write `UNRELEASED`, and `nova utility changelog --release` stamps the real version at release. The convention is scaffolded into the generated agent-conventions templates for TypeScript, Java, Kotlin, and PHP.
- Adds an `auto` value for `LOG_LEVEL` (the new default) that derives the level from `NODE_ENV`, recognized by the Nova logger.
- Adds a top-level `agents` field to `nova.config.json` for selecting AI-tool conventions (`claude-code`, `codex`), chosen through a new **AI Tools** category in `nova utility initialize` that requires at least one tool.

### REMOVED
- Removes Cursor support from the agent-conventions generator, including the `.cursorrules` output file and its template.

## 0.19.0 - 2026-06-21

### UPDATED
- Clarifies the `--dry-run` option help text across all commands

## 0.18.0 - 2026-06-19

### UPDATED
- Migrates the TypeScript type-naming convention from glued PascalCase (`CliUtilityChangelogReleasePackageName`) to underscore-separated PascalCase chunks following `{PathPrefix}_{ClassName}_{MethodName}_{VariableName}` (e.g. `Cli_Utility_Changelog_Runner_Release_PackageName`). Every path segment becomes a chunk verbatim (no segments stripped, `index` no longer elided), the class name is now its own chunk, and slots are conditional — `{ClassName}` only when a class is declared, `{MethodName}` only for methods or functions, `{VariableName}` only when the type names a specific identifier. About 14,000 identifiers were renamed across nova, the preset, and the in-repo demo and docs apps; CLI command names, the package exports map, and runtime behavior are unchanged. The format is machine-enforced by the `require-type-naming` rule and the type-declarations meta-test, so run ESLint and rename your named types plus their `@param` / `@returns` JSDoc tags to the new form.
- Renames the internal class in every `@cbnventures/nova` module to the literal identifier `Runner` (the file path already carries the meaning — e.g. `markdown-table.ts` and `logger.ts` now declare `class Runner`). Consumer class imports are unaffected: the classes on nova's public surface are re-exported from `@cbnventures/nova/toolkit` as `Bootstrap`, `CLIHeader`, `Logger`, and `MarkdownTable` (each file's default export), so `import { MarkdownTable } from '@cbnventures/nova/toolkit'` is unchanged, as is a deep default import like `import MarkdownTable from '@cbnventures/nova/toolkit/markdown-table'`. The renamed identifiers do surface in the exported `./types/*` declarations.
- Rewrites the type-naming section of the scaffolded `conventions/typescript.md`: documents the literal `Runner` class slot, makes the four pattern slots explicitly conditional, broadens the forward-reference exemption to all return-position aliases (`Returns`, `TypeGuard`, and the singular `Return`), extends chunk derivation to any call whose first argument is a string literal and a later argument is a function expression (e.g. `app.get('/users', handler)`, not just `describe` / `it` / `test`), closes the alias loophole so a typed body variable must be a concrete local shape rather than a direct alias to a foreign type, and restates the standalone-type-file rules so files like `shared.d.ts` keep their path prefix and object property types compose as `Parent_Property`. Consumers running `nova generate` receive the updated file.
- Refreshes the rest of the scaffolded agent-conventions templates: adds File Writes, Web Research, and Honest Acknowledgment sections (plus Claude-in-Chrome-first browser-debugging guidance) to `conventions/universal.md`, links the existing `conventions/documentation.md` from the `AGENTS.md` / `CLAUDE.md` / `.cursorrules` index, and changes the `PROJECT_RULES.md` release step to a thematic commit subject (3-5 themes in imperative form) since the version pointer lives in the tag. Re-run `nova generate` to receive the updates.
- Changes README.md fan-out to target consumer-facing workspace roles (app, package, tool, config) instead of workspaces flagged with the `distributable` policy, matching the LICENSE generator.
- Bumps the GitHub Actions in generated publish workflows to `actions/upload-artifact@v7` and `actions/download-artifact@v8` across all publish targets.

### FIXED
- Normalizes framework routing syntax in path segments when deriving type prefixes and JSDoc hierarchy text, so the `require-type-naming` and `require-jsdoc-hierarchy` rules unwrap Next.js-style `[id]`, `[...name]`, `[[...name]]`, `(group)`, and `@slot` segments (and replace other non-identifier characters with hyphens) instead of producing mangled identifiers like `App[..Layout`.
- Stops truncating path segments that contain dots when `require-jsdoc-hierarchy` computes the expected hierarchy text, so directory names with dots are no longer cut short; only a trailing file extension is stripped from the final segment.
- Resolves the bundled templates for the `agent-conventions`, `dotenv`, `editorconfig`, and `gitignore` generators by their dotless internal filenames (`cursorrules`, `env`, `env.sample`, `editorconfig`, `gitignore`), stripping the leading dot at lookup time while still writing the correct dotfile target, so the generators reliably find their templates in the published package.
- Fixes `nova generate dotenv` manage flow crashing with ENOENT when seeding reserved keys: the dotenv generator now reads a real bundled `env` template (with `NODE_ENV`, `LOG_LEVEL`, `LOG_TIME` keys) instead of a non-existent `.env` template.
- Rejects empty and whitespace-only input for required literal-format settings in `nova utility initialize`, so a missing required setting surfaces at prompt time instead of being silently dropped and failing later during workflow generation.
- Validates target-level literal settings (not just template-level) at workflow generation time, so a workflow missing a required per-target literal (e.g. `github-action`'s `ACTION_YML_PATH`) is skipped with a clear error instead of generating an incomplete workflow.
- Preserves `$` sequences verbatim when substituting literal-format variable values into generated workflow YAML, so values containing `$&`, `$1`, or `$$` are no longer mis-interpreted as regex replacement patterns.

### ADDED
- Adds a `UnderscorePascalCase` casing value to the `require-naming-convention` ESLint rule for identifiers shaped as one or more PascalCase chunks joined by single underscores (e.g. `Foo`, `Tests_TypeDeclarations_Foo_Bar`). The `typeAlias` default flips from `PascalCase` to `UnderscorePascalCase`, so existing glued type names now fail the rule and must be renamed.
- Adds convention rules enforced by `require-type-naming` and the type-declarations meta-test: top-level class, function, and function-typed-`const` names must differ from the file name (use a barrel re-export to preserve the file-name import); path segments must match `[a-z][a-z0-9-]*` after stripping `.d.ts` / `.tsx` / `.ts` / `.test`; and standalone type files use PascalCase identifiers without brand casing, keep their path prefix, name object property types in `Parent_Property` form, and define array element types before the arrays. The meta-test substrate is fanned to the consumer docs sites, so downstream repos inherit the checks on their next sync.
- Reports a dedicated `invalidIdentifierPrefix` error from the `require-type-naming` and `require-jsdoc-hierarchy` rules when the first path segment starts with a digit (e.g. a `2fa/` directory), since such a segment can never yield a valid TypeScript identifier prefix; the message names the offending segment and asks to rename the directory to start with a letter.
- Adds a `github` recipe category exposed as `nova recipe github` (alias `gh`) with `sync-identity`, `sync-features`, and `sync-policies` subcommands that push repository description, homepage, topics, collaboration features (issues / wiki / projects / discussions), and policies (visibility, default branch, merge methods, auto-delete head branch) from `nova.config.json` to GitHub via the `gh` CLI, each supporting `--dry-run`.
- Adds a structured `github` block to `nova.config.json` (`github.owner`, `github.repo`, `github.recipes`, `github.topics`, `github.features`, `github.policies`), parsed, validated, and prompted for during `nova init`.
- Adds the `github-action` publish target for distributing JavaScript GitHub Actions via an orphan release branch, with semver and floating-major tag force-retagging (prefix-aware, e.g. `primary-v1.2.3` retags `primary-v1`), prerelease-aware major skipping, and SLSA build-provenance attestation on the bundled entry script.
- Validates publish-target destination uniqueness across the entire `workflows[]` array: targets declaring a uniqueness key (github-action's release branch, cloudflare-pages-docusaurus's project, aws-amplify-nextjs's app+branch, vercel-nextjs's org+project, and the singleton github-pages-docusaurus) are checked in a pre-pass, and two targets resolving to the same destination anywhere in the config fail the generator with a clear error that rejects both colliding workflows.
- Adds `displayName` to the package.json cleanup recipe's allow-list and canonical sort order (between `name` and `version`) so the cleanup recipe preserves and sorts it for Homebridge plugins and VS Code extensions instead of flagging it as unknown.
- Adds an optional `workspaces[path].displayName` field in `nova.config.json`, with a matching prompt in `nova utility initialize`, for configuring each workspace's display label centrally.
- Fans LICENSE out to consumer-facing roles (app, package, tool, config) so every consumer-facing workspace ships its own LICENSE file.

### REMOVED
- Removes `urls.github`. Repository identity now lives under structured `github.owner` and `github.repo` fields, which the README and issue-template generators read directly.

## 0.17.0 - 2026-04-23

### UPDATED
- ESLint dx-ignore preset now ignores Next.js .next/ build output
- License generator errors out instead of falling back to an interactive picker when project.license is missing from nova.config.json — set the license declaratively in the config.

### FIXED
- Generated publish workflow uses per-target named artifacts (build-${targetType}-${targetId}) instead of one shared build-output; multi-target projects (like an npm package plus a docs site) previously bundled every target's output into one artifact, so Cloudflare Pages and GitHub Pages publish jobs deployed everything — npm package files AND docs — instead of just the docs. npm and github-packages download steps also gained the missing path: [__WORKING_DIR__]/build line needed for single-target consumers.
- Next.js publish workflows upload from build/ instead of .next/, matching the nova build/-folder convention that Docusaurus follows by default; the Next.js scaffold's next.config.mjs now sets distDir: 'build' so new apps match the convention without manual edits.
- The dx-ignore ESLint preset now ignores next-env.d.ts — Next.js regenerates this type shim on every build, so linting it is pointless.

### ADDED
- Generators now prepend a 'do not edit manually' header to .editorconfig, .gitignore, .env, .env.sample, README.md, and all .github/*.yml outputs — .env gets a fillable variant since nova owns the keys (managed via nova.config.json) but consumers fill in the values.

## 0.16.2 - 2026-04-21

### FIXED
- Setup instructions from nova generate github workflows now list every required GitHub secret and variable across publish targets (NPM_TOKEN, CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_PROJECT_NAME, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AMPLIFY_APP_ID, VERCEL_TOKEN, DOCKERHUB_TOKEN, etc.) — previously only template-level variables were listed and per-target publish credentials were silently omitted
- Cloudflare Pages and GitHub Pages docusaurus deployments failed because the generated workflows downloaded the build artifact to the workspace root instead of the working directory; download-artifact now specifies the correct path in both publish target templates so wrangler and the Pages upload action find the build output.
- Generated README.md no longer emits broken HTML or empty sections when fields are missing from nova.config.json. Each section now renders only when its source value exists: the centered header block omits the `<picture>` when `urls.logo` is missing, drops the `<a href>` wrapping when `urls.homepage` is missing, and skips entirely when `project.name.title` is missing; the `## Introduction` section is omitted when `project.description.long` is missing; the `## Documentation` section is omitted when `urls.documentation` is missing (previously left a broken `[]()` markdown link).

## 0.16.1 - 2026-04-21

### FIXED
- Generator's publish workflow no longer fails with npm EUSAGE when publishing scoped packages — npm targets now pass --access public alongside --provenance (required when both are used), and GitHub Packages targets omit --provenance (unsupported by the registry)

## 0.16.0 - 2026-04-20

### UPDATED
- Publish workflows only check and build the specific packages being released, not the entire monorepo — the generator auto-detects turbo.json and uses --filter, or falls back to npm workspace -w flags
- Init TUI no longer asks about workspaces already covered by your publish targets in the scopes prompt — only optional extra workspaces appear
- Init TUI skips re-prompting for the same secret or variable when multiple publish targets share it (for example GITHUB_TOKEN used by both GitHub Packages and ghcr)
- Sponsor gate workflow now lets you pick which issue events to listen to (issues opened/closed, comments created/edited) from the init TUI, matching the pattern used by every other workflow template
- One unified publish workflow builds your project once and publishes to multiple destinations (npm, GitHub Packages, Cloudflare Pages, etc.) in parallel, instead of each destination running its own full build pipeline from scratch
- Generated workflows declare the minimum required GitHub token permissions explicitly at both workflow and job level, with contents: read as the restrictive baseline instead of inheriting repo defaults
- Inactive issue lock workflow schedule now offers daily, weekly, and monthly presets in the init TUI instead of a single hardcoded cron expression
- Shell scripts in generated workflows render as clean multi-line run: | blocks instead of collapsed double-quoted strings with escape sequences

### FIXED
- Scheduled workflow runs no longer show "manually" appended to the run name in the GitHub Actions UI when no manual dispatch occurred
- Init TUI target Edit action now actually edits the target in place — prompts are prefilled with the current type, workingDir, and needs, and the entry is replaced at the same index; previously the action silently removed the target and required the user to re-add it from scratch
- SharedNovaConfig type key order now matches serialized nova.config.json output (project, entities, emails, workflows, urls, workspaces) — previously workflows sat at the end of the type definition even though the JSON layout placed it between emails and urls

### ADDED
- The nova.config.json workflow entries gained a targets array (each with type and workingDir) and a scopes array (workspace paths to check and build)
- Publish targets gained an optional needs array (list of same-type target workingDirs) so dependent packages wait for their prerequisites — the generator emits needs: ["build", "publish-<type>-<id>", ...] on the dependent job, serializing publishes that would otherwise race (for example, a preset that depends on a core package publishing first to the registry)
- Init TUI prompts for target needs via a multiselect of other same-type targets when adding or editing a publish target, pre-selecting existing needs on edit
- Published npm packages and Docker images now ship with signed build provenance attestations by default (via --provenance on npm publish and actions/attest-build-provenance@v2 for Docker images)
- Eight publish target types: npm, GitHub Packages, Docker Hub, GitHub Container Registry, Cloudflare Pages (Docusaurus), GitHub Pages (Docusaurus), AWS Amplify (Next.js), and Vercel (Next.js) — combine any of them in a single workflow
- Init TUI rejects selecting multiple schedule variants (like daily plus weekly) on the same workflow to prevent overlapping cron runs
- Init TUI target menu with Add, Edit, Remove, and Done options for composing multi-destination publish workflows

### REMOVED
- Legacy per-target publish templates replaced by the unified publish template: publish-to-npm, publish-to-github-packages, publish-to-docker-hub, publish-to-cloudflare-pages-docusaurus, publish-to-github-pages-docusaurus, publish-to-aws-amplify-nextjs — existing workflow config entries using these must be rebuilt via nova util init

## 0.15.4 - 2026-04-19

No changes.

## 0.15.3 - 2026-04-19

### UPDATED
- Workflow templates now run check before build in all publish workflows
- Cloudflare Pages workflow template deploys to default branch instead of detached HEAD
- Workflow templates scope secrets to step-level env instead of top-level for least-privilege access

## 0.15.2 - 2026-04-19

### FIXED
- GitHub Packages workflow template setting registry before npm install, causing cross-repo scoped dependencies to fail with 401

## 0.15.1 - 2026-04-19

### UPDATED
- Consolidate publishing workflows (Cloudflare Pages, GitHub Packages, npm) out of the generator-managed workflow configuration — these workflows are too complex for the generator to handle and are maintained manually for the nova project only

### FIXED
- Generators no longer write files before user confirms — gitignore and dotenv manage menus now buffer changes in memory and only persist to disk on Save & Exit; all generators return completed/cancelled status; scaffold post-scaffold loop stops when a generator is cancelled
- The CLI bin entry point changed from build artifact to source wrapper for reliable PATH resolution in CI environments

## 0.15.0 - 2026-04-18

### UPDATED
- ESLint presets and config migrated from .mjs/.mts to TypeScript
- Documentation URLs migrated to nova.cbnventures.io
- Build process split into source transpilation, type copying, template bundling, and tsconfig preset copying
- TSConfig fan-out with dedicated source, tests, and config tsconfigs
- Four ESLint rules reorganized into better-fitting categories
- Toolkit classes renamed to PascalCase convention (ToolkitCliHeader, ToolkitLogger, ToolkitMarkdownTable)
- ESLint runtime presets renamed from env-* to runtime-*
- Test runner migrated from Node.js native tests to Vitest
- Parallel script runner now streams output in real-time with color-coded prefixes and configurable buffer interval

### FIXED
- The runtime-cloudflare-workers TSConfig preset lib array corrected from WebWorker to ESNext

### ADDED
- Thirty new ESLint rules across conventions, formatting, jsdoc, patterns, safety, syntax, and typescript categories
- Workflow dependency chains via depends-on for ordered publishing across packages
- Modular trigger system for workflow generator with per-template trigger files
- GitHub generators for FUNDING.yml, issue templates, and workflow files
- Agent convention generator producing CLAUDE.md, AGENTS.md, PROJECT_RULES.md, VISION.md, and language-specific coding guides
- Scaffold starter template for bootstrapping new monorepos
- Interactive workflow setup in init TUI with template, suffix, trigger, depends-on, and variable description prompts
- Auto-loading of .env from project root or config directory at CLI startup
- Scaffold commands for Next.js, Vite, Express.js, Cloudflare Workers, and Docusaurus workspaces
- Nova config URL fields with init TUI prompts for Docker Hub, privacy policy, and terms of use
- Public type exports via ./types/* paths
- A .novaignore marker file to exclude directories from workspace discovery
- Must-have generators for .env.sample, .editorconfig, .gitignore, LICENSE, and README
- Nova config project identity fields with init TUI prompts for legal name, pronouns, platforms, starting year, and license

### REMOVED
- The platform-cloudflare-workers ESLint preset (merged into runtime-cloudflare-workers)

## 0.14.0 - 2026-03-07

### UPDATED
- Renamed CLI aliases from 2-letter initials to readable word fragments (e.g., `pv` to `pkg`, `cl` to `log`, `tc` to `type-chk`).
- Renamed ESLint config files from `eslint.config.ts` to `eslint.config.mjs`.
- The `nova.config.json` workspace schema replaces `pinVersions`, `syncLtsEngines`, and `syncProperties` with a unified `recipes` object.
- Reorganized ESLint rules into subcategories: `formatting/`, `nova/`, `patterns/`, `regex/`, and `typescript/`.
- The `initialize` utility configures recipes instead of legacy `pinVersions`, `syncLtsEngines`, and `syncProperties` flags.

### FIXED
- Renamed mismatched TSConfig preset doc filenames from `dx-code-style.mdx` to `dx-essentials.mdx` and `dx-ignore.mdx` to `dx-strict.mdx`.
- Import paths in setup and presets docs are corrected from `@cbnventures/nova/eslint` and `@cbnventures/nova/tsconfig/` to `@cbnventures/nova/presets/eslint` and `@cbnventures/nova/presets/tsconfig/`.
- The local install command in setup docs is now `npm i` instead of `npm i -D` since Nova's toolkit exports are used at runtime.

### ADDED
- A `no-destructuring` ESLint rule to ban destructuring in callbacks, loops, functions, declarations, and assignments.
- A `no-implicit-boolean` ESLint rule to require explicit comparisons instead of truthy/falsy coercion.
- A `no-shared-type-import` ESLint rule to prevent code files from importing shared type files directly.
- Nine granular `package-json` recipes: `cleanup`, `normalize-artifacts`, `normalize-bundler`, `normalize-dependencies`, `normalize-modules`, `normalize-tooling`, `sync-environment`, `sync-identity`, and `sync-ownership`.
- A `require-padding-lines` ESLint rule to enforce blank lines between specific statement patterns.
- A `no-assign-then-return` ESLint rule to flag assign-then-return patterns.
- A `run-scripts` utility command to run package.json scripts by pattern in sequential or parallel mode.
- A `no-bracket-assignment` ESLint rule to enforce `Reflect.set()` over bracket notation assignment.
- A `no-inline-type-annotation` ESLint rule to enforce named type aliases over inline type annotations.
- A `transpile` CLI utility to compile TypeScript projects using the TypeScript compiler API.
- A `no-catch-unknown-annotation` ESLint rule to flag redundant `: unknown` annotations on catch clause variables.
- A `no-ternary-in-template-literal` ESLint rule to disallow ternary expressions inside template literals.
- A `run-recipes` CLI utility to orchestrate all enabled package-json recipes in sequence.
- A `betweenSwitchCases` option in the `require-padding-lines` ESLint rule, enforcing blank lines between non-empty switch cases while allowing grouped empty fallthrough cases.

### REMOVED
- The `jiti` devDependency is gone from root `package.json`.
- The `tsc-alias` devDependency is gone, replaced by built-in `fix-aliases.mjs` script.
- The `npm-run-all` dependency is gone, replaced by built-in `run-scripts` utility.
- The `pin-versions`, `sync-lts-engines`, and `sync-packages` recipes are gone. Their functionality has been split into 8 granular `package-json` recipes.

## 0.13.1 - 2026-02-28

### FIXED
- Removed the unnecessary `./` prefix from the `bin` path in `package.json`.
- Toolkit export paths now point to ./build/src/toolkit/ instead of ./build/src/presets/toolkit/

## 0.13.0 - 2026-02-27

### UPDATED
- Broadened `engines.node` from `^22` to `^20 || ^22 || ^24` to support all active Node.js LTS versions.
- The `skipLibCheck` option will now be set to `false` for `dx-strict.json` TSConfig presets. To suppress type checks outside of project files, use the `nova utility type-check` command instead.
- Enabled `allowSyntheticDefaultImports` in the `dx-strict.json` TSConfig preset.
- Renamed item pretty name exports for consistency (e.g. `itemBrandPrettyNames` to `itemPrettyNamesBrand`).
- Renamed `HttpUrlField` to `UrlProtocol` to better distinguish repository and generic URLs.
- Replaced validation in favor for normalization in the "nova utility initialize" command.
- Changed the CLI command `sync-metadata` to `sync-packages` to represent a broader view of `package.json` syncing.
- Project scaffolding files, GitHub issue templates, and CI/CD workflows are refreshed.
- Removed padding from logs that aren't directly related to UI (e.g., limit padding for prompts only).
- Replaced inline `no-restricted-syntax` configs in `dx-code-style` and `lang-mdx` presets with dedicated ESLint rules.
- Stricter `ImportDeclaration` formatting in `dx-code-style` preset.

### FIXED
- The `nova utility initialize` command no longer crashes when the existing workspace does not exist in the `nova.config.json` file.
- Made types clearer for `ItemAllowedPoliciesByRole` because it was using `Exclude` instead of `Extract`.
- Documentation typos, grammar, and voice consistency are corrected across CLI, toolkit, and quickstart pages.

### ADDED
- Version range regex patterns (`PATTERN_DIGITS`, `PATTERN_RANGE_GREATER_EQUAL_MAJOR`, `PATTERN_RANGE_MAJOR`) for engine constraint parsing.
- A `nova utility changelog` command with `record` and `release` subcommands for managing release notes.
- A `nova utility type-check` command. Widened `CLIExecuteCommandOptions` to `Partial<Options>`.
- A `nova recipe sync-lts-engines` command for syncing `engines.node` to the current Node.js LTS constraint.
- The `no-regex-literals`, `no-regex-literal-flags`, and `no-raw-text-in-code` ESLint rules.
- The CLIHeader battery has an `interactive` option for plain-text output in non-TTY environments.
- A `nova recipe pin-versions` command for stripping range prefixes from dependency versions.
- A "switch-case-blocks" ESLint rule for enforcing blocks inside switch cases.
- Nova configuration has an "emails" section (support for additional canonical contact methods).
- Runtime API modules for SPDX license validation and Node.js LTS version detection.
- A `--replace-file` option for the CLI `nova utility initialize` command.
- The `pinVersions` and `syncLtsEngines` workspace options in the Nova configuration.
- A `template` role with `freezable` policy for those who would like to create templates/examples in their monorepo.
- A "syncProperties" option for each workspace in the Nova configuration.
- Shared utilities `isPlainObject`, `isProjectRoot`, `loadWorkspaceManifests`, and `saveWorkspaceManifest` for recipe commands.
- A shared utility `isFileIdentical` for checking identical files before editing them.
- A shared utility `renameFileWithDate` for commands that make file modifications.

### REMOVED
- The `sync-versions` CLI command is gone. Its `packageManager` validation is now part of `sync-packages`.

## 0.12.0 - 2025-11-02

### UPDATED
- The `Logger.customize` function now has the ability for developer to declare the type and purpose of logging (in addition to the function name).
- Running ESLint during builds will now treat warnings as errors (for `@cbnventures/nova` package).

### ADDED
- A `Logger.dev` feature where a developer can use that in replacement of `console.log`.
- Custom ESLint rules to be exported for usage (starting with the `no-logger-dev` rule).
- Tests (to test for the `discoverPathsWithFile`).

## 0.11.0 - 2025-10-30

### UPDATED
- Renamed "Foundation Nova" to "Nova".
- Removed `freeze-deps` and `sync-pkg-mgr` recipe subcommands in favor of `sync-metadata` and `sync-versions` recipe subcommands.
- Made a minor change to prefer shorthand properties (where key value pairs are the same visually).
- Made a minor change to prefer template literals (instead of "string + concatenation").
- Grouped type declaration files to its "types" respective folders.
- Refactored code that used CRLF to now use LF for modern reasons.
- Changed "DiscoverPackageJsons" to a more versatile "DiscoverPathsWithFile" internal utility function.
- Refactored the "initialize" command to remove garbage code generated by AI.
- Changed "HttpUrlField" type to accept "generic" instead of "fundSources" (because too vague).

### FIXED
- The `engines.node` field is consistent with `^22` (The latest LTS version for Node.js).
- The logo SVG includes a newline at end of the file.

### ADDED
- Support for `workspaces` in Nova config to better manage apps/packages inside the monorepo.

## 0.10.0 - 2025-10-26

### UPDATED
- The CLI "CURRENTLY RUNNING:" text also includes the base command used (`nova`) for better debugging purposes.
- Renamed `CLIInitialize` and `CLIVersion` to their sub-folder `CLIUtility*` variants.
- Separated toolkit types into their own directory to prevent prefix collision.
- Renamed `sync-pkg-manager` to `sync-pkg-mgr` to shorten already long commands, in addition to adding a "one-letter per word" alias.

### REMOVED
- The `inspect` CLI command is gone now that we decided not to wrap ESLint/TypeScript print-config.

## 0.9.0 - 2025-10-24

### UPDATED
- Prevent usage of `console` completely. Either use the `Logger` toolkit battery or write to the process directly. This is to prevent over-reliance of `console.log`.
- Align multi-line log payloads with prefix-aware indentation.
- Default production-browser logs to warn/error while keeping backend defaults.
- Refreshed docs and tooling stacks by bumping Docusaurus, React, TypeScript, ESLint, and related plugins/libs to their latest releases.

### ADDED
- A single-character ellipsis when CLI header text is truncated to fit the specified width.
- The toolkit barrel export now includes `CLIHeader` so consumers can import it via `@cbnventures/nova/toolkit`.
