# PROJECT_RULES.md

<!--
PROJECT_RULES.md records the repository's current, enforceable operating contract. Describe what
exists and how contributors work with it today. Product aspirations, future capabilities, and
unresolved product decisions belong in VISION.md.

Keep the top-level sections below in this order. If an enforceable repository rule does not fit a
canonical section, add a descriptive third-level heading under "Additional Project Rules" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to the authoritative manifest or configuration instead.

Follow the "Vision and Project Rules" section of conventions/nova.md: describe the present only,
write no counts, do not restate rules owned by CLAUDE.md, AGENTS.md, GEMINI.md, or conventions/*.md, and
keep this guide comment under any section that has no content yet instead of writing filler.
-->

## Project Identity

### Name and Description

- **Project name:** Nova
- **Description:** Strict presets, guided tooling, and project scaffolds for JavaScript and TypeScript developers (`project.description.short` in `nova.config.json`).
- **Primary languages:** TypeScript, JavaScript (repository scripts), CSS (Docusaurus preset styles)
- **Frameworks / runtimes:** Node.js, Docusaurus, React

### Repository URL

- **URL:** https://github.com/cbnventures/nova

## Repository Structure

### Repository Layout

```text
./                                  — role: project, policy: freezable (nova-project)
├── .changelog/                     — Pending changelog fragments recorded by `nova utility changelog`
├── .github/                        — Nova-generated funding, issue templates, and workflows
├── apps/
│   └── docs/                       — role: docs, policy: freezable (nova-docs, Docusaurus site)
├── assets/                         — Project-owned supporting assets outside workspace source
├── conventions/                    — Nova-generated agent conventions
├── packages/
│   ├── docusaurus-preset-nova/     — role: package, policy: distributable (@cbnventures/docusaurus-preset-nova)
│   └── nova/                       — role: package, policy: distributable (@cbnventures/nova)
├── scripts/                        — Repository-only bootstraps, scaffold checks, their helpers, and their tests
├── tests/                          — Root Vitest suites for repository contracts
├── nova.config.json                — Nova project, workspace, workflow, and environment configuration
└── package.json                    — Root workspace manifest (owns lockfile and workspaces)
```

### Source Structure

#### @cbnventures/nova (`packages/nova/`)

- `bin/` — `nova` executable entry.
- `src/api/` — Clients for external services (registries, release schedules, license lists, developer platforms).
- `src/cli/` — Commander entry plus one folder per command group: `generate/`, `integration/`, `recipe/`, `scaffold/`, `utility/`. Each recipe category has its own folder under `recipe/`.
- `src/lib/` — Shared libraries: config loading and ordering, constants, schemas, regex, workspace orchestration and caching, scaffolding, environment management, release and version logic, and platform tooling helpers.
- `src/presets/eslint/` and `src/presets/tsconfig/` — ESLint and TSConfig preset layers.
- `src/rules/eslint/` — Custom ESLint rules, grouped by category folder, with a registry entry point.
- `src/toolkit/` — Importable batteries.
- `src/types/` — Type declarations mirroring the source tree.
- `src/tests/` — Package test suites and fixtures.
- `templates/` — Generator templates (`generators/`), scaffold templates (`scaffold/`), and scaffold option overlays (`scaffold-options/`).

#### @cbnventures/docusaurus-preset-nova (`packages/docusaurus-preset-nova/`)

- `bin/` — `theme-nova` executable entry.
- `src/api/` — Clients for external services (Google Fonts downloads at build time).
- `src/blocks/` — Public preset-native content blocks.
- `src/cli/` — `theme-nova` CLI commands.
- `src/lib/` — Color pipeline, CSS generator, search, Shiki rehype, i18n, and shared hooks.
- `src/plugins/` — Docusaurus plugin integrations.
- `src/presets/` — Visual identity presets (the folder defines the current set).
- `src/scripts/` — Client-side init scripts.
- `src/styles/` — Layered CSS (base, component, preset).
- `src/theme/` — Docusaurus theme component overrides.
- `src/tests/` and `src/types/` — Tests and type declarations.
- `translations/` — Theme translation strings.

#### nova-docs (`apps/docs/`)

See Documentation Structure.

### Key Files

| File                                                        | Purpose                                                                     | When to modify                                                                                       |
|-------------------------------------------------------------|-----------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------|
| `nova.config.json`                                          | Project metadata, workspaces, workflows, environment prefixes, and settings | Changing project identity, workspaces, workflows, or Nova settings (prefer `nova utility configure`) |
| `package.json`                                              | Root workspace manifest and public scripts                                  | Adding dependencies or changing root scripts                                                         |
| `packages/nova/src/cli/index.ts`                            | CLI entry point (Commander setup)                                           | Adding or changing CLI commands                                                                      |
| `packages/nova/src/cli/recipe/index.ts`                     | Recipe entry point                                                          | Adding recipe commands                                                                               |
| `packages/nova/src/lib/item.ts`                             | Shared constants (roles, policies, `package.json` key order, and more)      | Adding roles, policies, or category constants                                                        |
| `packages/nova/src/lib/nova-config.ts`                      | NovaConfig loader and validator                                             | Changing how `nova.config.json` is read or validated                                                 |
| `packages/nova/src/lib/regex.ts`                            | Shared regex patterns                                                       | Adding or modifying regex patterns used across modules                                               |
| `packages/nova/src/lib/run-workspaces.ts`                   | Native workspace task orchestration                                         | Changing task graphs, prerequisites, or workspace execution                                          |
| `packages/nova/src/rules/eslint/index.ts`                   | ESLint rule registry                                                        | Registering custom ESLint rules                                                                      |
| `packages/nova/src/types/shared.d.ts`                       | Shared type aliases                                                         | Adding types used across multiple `.d.ts` files                                                      |
| `packages/nova/scaffold-versions.json`                      | Bundled scaffold dependency and platform snapshot                           | Updated through `npm run scaffold-versions`                                                          |
| `packages/docusaurus-preset-nova/src/index.ts`              | Theme plugin entry point                                                    | Changing plugin lifecycle, client modules, or CSS injection                                          |
| `packages/docusaurus-preset-nova/src/preset.ts`             | Preset entry point                                                          | Changing how presets compose Docusaurus plugins                                                      |
| `packages/docusaurus-preset-nova/src/options.ts`            | Option schemas and defaults                                                 | Adding or changing preset/plugin configuration options                                               |
| `packages/docusaurus-preset-nova/src/get-swizzle-config.ts` | Swizzle safety config                                                       | Marking theme components as safe/unsafe for ejection                                                 |
| `scripts/nova-run-workspaces.mjs`                           | Source-first workspace runner bootstrap                                     | Changing how root scripts load the unbuilt runner                                                    |
| `apps/docs/sidebars.ts`                                     | Docusaurus sidebar navigation                                               | Adding or reorganizing documentation pages                                                           |
| `apps/docs/docusaurus.config.ts`                            | Docusaurus site configuration                                               | Changing site metadata, plugins, or theme settings                                                   |

## Build and Tooling

### Prerequisites

| Tool    | Version source                                     | Purpose         |
|---------|----------------------------------------------------|-----------------|
| Node.js | `engines` in `package.json` (all active LTS lines) | Runtime         |
| npm     | `packageManager` in `package.json`                 | Package manager |

### Commands

All commands run from the repository root. The `changelog` and `recipes` scripts call the `nova` CLI binary, so they fail until Nova is built or linked. `postinstall` runs `scripts/link-nova.mjs`, which links any globally `npm link`-ed `@cbnventures` packages.

The root `check` script runs every `check:*` script in `package.json` order through Nova's workspace runner, which reads the configured workspaces and npm package relationships and builds internal dependencies before checking or building their consumers. Concurrency and caching come from `settings.runWorkspaces` in `nova.config.json`. Workspaces check their own TypeScript source directly; the Docusaurus worker compatibility test transpiles current source in memory instead of requiring preset build output.

The repository-only `scripts/nova-run-scripts.mjs`, `scripts/nova-type-check.mjs`, and `scripts/nova-transpile.mjs` bootstraps load the canonical TypeScript implementations from `packages/nova/src/lib` with Jiti filesystem and module caches disabled, so build and check tasks use current source before the compiled CLI exists.

| Command                                                                    | What it does                                                               |
|----------------------------------------------------------------------------|----------------------------------------------------------------------------|
| `npm install`                                                              | Install all dependencies and run `link-nova`                               |
| `npm run dev`                                                              | Start development servers through Nova's workspace runner                  |
| `npm run prod`                                                             | Check, build, and start production workspace servers                       |
| `npm run build`                                                            | Build every workspace in dependency order                                  |
| `npm run check`                                                            | Run every nested `check:*` script                                          |
| `npm run check:lint`                                                       | Lint the repository root with zero warnings allowed                        |
| `npm run check:types-config` / `check:types-scripts` / `check:types-tests` | Type-check root config, scripts, and tests                                 |
| `npm run check:coverage`                                                   | Build Nova, then run every root Vitest suite with coverage                 |
| `npm run check:scaffolds`                                                  | Pack, install, check, and build every generated scaffold consumer          |
| `npm run scaffold-versions`                                                | Audit or update `packages/nova/scaffold-versions.json`                     |
| `npm run deploy`                                                           | Check, build, and run workspace deployment scripts                         |
| `npm run clean`                                                            | Remove build artifacts                                                     |
| `npm run changelog`                                                        | Record or release changelog entries from `.changelog/`                     |
| `npm run recipes`                                                          | Run every enabled Nova recipe                                              |

### Environment Variables

`.env.sample` is generated by `nova generate must-haves dotenv`. Prefixes for project, workspace, and workflow variables are declared under `environment` in `nova.config.json`.

| Variable                                                                        | Required | Sensitive | Purpose                                                                           |
|---------------------------------------------------------------------------------|----------|-----------|-----------------------------------------------------------------------------------|
| `NODE_ENV`                                                                      | No       | No        | `development`, `production`, or `test`; root scripts pass it through `--node-env` |
| `LOG_LEVEL`                                                                     | No       | No        | Logger level (`auto` derives it from `NODE_ENV`)                                  |
| `LOG_TIME`                                                                      | No       | No        | Adds timestamps to Logger output                                                  |
| `NOVA_ENV_PROFILE`                                                              | No       | No        | Overrides the environment profile Nova uses when loading `.env` files             |
| `CLOUDFLARE_ENV`                                                                | No       | No        | Cloudflare environment passed to workspace scripts by `run-scripts`               |
| `API_PRIVATE_KEYS_DIR`                                                          | No       | No        | Custom directory for App Store Connect private keys (`nova integration`)          |
| `DOCKER_CONFIG`                                                                 | No       | No        | Docker credentials directory used by the Docker Hub client                        |
| `GRADLE_USER_HOME`                                                              | No       | No        | Gradle home used by the Google Play Console integration                           |
| `GITHUB_TOKEN`                                                                  | No       | Yes       | GitHub API token used by `npm run scaffold-versions`                              |
| `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, `XDG_CACHE_HOME`, `APPDATA`, `LOCALAPPDATA` | No       | No        | Platform directories used by the bootstrap battery                                |
| `NOVA_WORKSPACE_RUNNER`                                                         | No       | No        | Set internally by the workspace runner to mark nested runs                        |

## Workspace Rules

### Workspace Inventory

| Workspace                           | Name                                  | Role    | Policy        | Responsibility                                              |
|-------------------------------------|---------------------------------------|---------|---------------|-------------------------------------------------------------|
| `./`                                | `nova-project`                        | project | freezable     | Monorepo root, lockfile, repository scripts, and root tests |
| `./apps/docs`                       | `nova-docs`                           | docs    | freezable     | Documentation site and blog                                 |
| `./packages/nova`                   | `@cbnventures/nova`                   | package | distributable | CLI, presets, ESLint rules, batteries, and templates        |
| `./packages/docusaurus-preset-nova` | `@cbnventures/docusaurus-preset-nova` | package | distributable | Docusaurus preset and theme                                 |

### Versioning and Release Model

`settings.versionStrategy` (SemVer) and `settings.lockStepVersioning` in `nova.config.json` keep both distributable packages on the same version. Freezable workspaces keep the `0.0.0` sentinel. `settings.changelog.workspaceOrder` sets the order of workspaces in release notes.

### Manifest and Configuration Rules

These are the manifest rules Nova's recipes enforce in every consumer, including this repository. The key lists live in `packages/nova/src/lib/item.ts`.

#### package.json Key Ordering

When recipes write or reorder a `package.json`, keys follow this canonical order:

1. **Identity & Discovery:** `name`, `version`, `description`, `keywords`, `license`
2. **Ownership & Support:** `homepage`, `bugs`, `author`, `contributors`, `funding`, `repository`
3. **Runtime Entry Points:** `exports`, `main`, `type`, `browser`, `imports`
4. **Executables & Artifacts:** `files`, `bin`, `man`, `directories`
5. **Publishing Controls:** `private`, `publishConfig`
6. **Workspace & Tooling:** `scripts`, `gypfile`, `config`, `workspaces`
7. **Corepack:** `packageManager`
8. **Environment Constraints:** `engines`, `os`, `cpu`, `libc`, `devEngines`
9. **Dependency Specs:** `dependencies`, `devDependencies`, `peerDependencies`, `peerDependenciesMeta`, `bundleDependencies`, `optionalDependencies`, `overrides`
10. **Bundler (unofficial, by vendor):** `types` (TypeScript/Microsoft), `module` (Rollup), `sideEffects` (webpack), `esnext` (community)

Keys not in the npm official spec or bundler list are flagged or removed by recipes unless `--ignore-unknown` is passed.

- `engines` is required for all roles. The `node` constraint comes from the Node.js release schedule (all LTS majors whose LTS date has started and whose end-of-life date has not passed).
- `bundledDependencies` is merged into `bundleDependencies` and deleted; `typings` is merged into `types` and deleted.

#### package.json Key Classification

Every `package.json` key falls into one bucket based on the workspace's role and policy:

| Bucket          | Behavior                                                            |
|-----------------|---------------------------------------------------------------------|
| **Required**    | Always present. Recipes add it if missing.                          |
| **Conditional** | Kept if meaningful, stripped if empty.                              |
| **Forbidden**   | Removed with warning. Not allowed for this role/policy combination. |

### Naming Conventions

Workspace names by role (`libItemSyncRoles` in `packages/nova/src/lib/item.ts` lists the roles that carry the project slug; `nova utility configure` renames them when the slug changes):

| Role     | Naming rule                  |
|----------|------------------------------|
| project  | `{slug}-project`             |
| docs     | `{slug}-docs`                |
| config   | `{slug}-config-{descriptor}` |
| app      | `{slug}-app-{descriptor}`    |
| tool     | `{slug}-tool-{descriptor}`   |
| package  | simple slug or `@scope/name` |
| template | simple slug or `@scope/name` |

Toolkit utilities are called "batteries" in code and documentation (for example "the Logger battery").

### Do / Don't

**Do:**
- Keep the monorepo root (`project` role) as the only workspace with `packageManager` and `workspaces` keys.
- Give `files` only to **distributable** workspaces.
- Keep **trackable** and **distributable** versions on `settings.versionStrategy`; with lock-step versioning they start each release at the same version.
- Use `npm publish --access public` for the first publish of a scoped package.

**Don't:**
- Make a **distributable** workspace depend on a **freezable** or **trackable** workspace.
- Set `publishConfig.registry` in `package.json`; it overrides the CI runner's `registry-url` and breaks the dual npm/GitHub Packages publish.

## Architecture and Data

### Architecture

Nova exposes three surfaces:

1. **CLI pipeline** — `nova generate`, `nova recipe`, `nova scaffold`, `nova integration`, and `nova utility`. Commander in `src/cli/index.ts` parses arguments and routes to a command class; the command class's static `run()` orchestrates the operation; `src/lib/` handles config loading, constants, file I/O, and regex; `src/api/` makes external calls; toolkit batteries render output.
2. **Preset composition** — Consumers spread ESLint preset arrays or chain TSConfig presets in a defined order (ignores → code style → language → runtime → framework → tool). Custom ESLint rules from `src/rules/eslint/` are bundled into the presets.
3. **Toolkit (batteries)** — Standalone utilities exported from `@cbnventures/nova`, independent of the CLI.

`@cbnventures/docusaurus-preset-nova` depends on `@cbnventures/nova` and publishes after it.

### Data Flow and Ownership

- **Generators** read `nova.config.json` and templates under `packages/nova/templates/generators/`, then write project-level files.
- **Recipes** read workspace definitions from `nova.config.json`, load each workspace's target files (`package.json`, `tsconfig.json`, READMEs, and others), apply transforms (sync fields, normalize keys, pin versions, reorder), and write them back.
- **Scaffolds** copy templates from `packages/nova/templates/scaffold/` and `scaffold-options/`, register the workspace in `nova.config.json`, and install dependencies.
- **Utilities** take CLI flags or prompts and write files, print to stdout, or set the exit code. They run as CLI commands only and are not importable.
- **Presets** are consumed at lint or type-check time by the consumer's ESLint or TSConfig file.
- `nova.config.json` is the single source of project metadata; generated files are derived from it.

### Error Strategy

| Layer           | Strategy                                                                                                                          |
|-----------------|-----------------------------------------------------------------------------------------------------------------------------------|
| CLI entry point | Catch all. Log the error via Logger. Set `process.exitCode = 1`. Return.                                                          |
| Command classes | Throw on unrecoverable failure. The CLI layer catches.                                                                            |
| Lib helpers     | Return `undefined` on failure. The caller checks before proceeding.                                                               |
| API clients     | Validate responses (Zod where a schema exists), catch network errors, and return `undefined` on failure (static caching pattern). |
| Toolkit         | Batteries log instead of throwing.                                                                                                |

## Project Guardrails

### Security, Privacy, and Secrets

<!-- Record authentication, authorization, secret-storage, privacy, and sensitive-data rules that contributors must preserve. -->

### Platform and Domain Rules

<!-- Record rules imposed by the project's platforms or domain. Use fourth-level subsections here when different platforms need separate rules. -->

### Compatibility

- Node.js: `engines` in each `package.json`.
- Docusaurus and React: peer dependency ranges in `packages/docusaurus-preset-nova/package.json`.

## Testing and Verification

### Test Strategy

- `packages/nova/src/tests/` — API clients, CLI commands, libraries, presets, ESLint rules, and scaffold output and template-source contracts.
- `packages/docusaurus-preset-nova/src/tests/` — Preset, theme, block, and bundle tests.
- `apps/docs/src/tests/` — Documentation site tests.
- `tests/` — Root repository contracts.
- `scripts/tests/` — One test file per top-level `scripts/*.mjs` entry point (for example, `scripts/tests/scaffold-versions.test.mjs` for `scripts/scaffold-versions.mjs`), run against fixtures under the system temporary directory.
- `scripts/tests/lib/` — One test file per `scripts/lib/` helper (for example, `scripts/tests/lib/scaffold-versions.test.mjs` for `scripts/lib/scaffold-versions.mjs`); shared test fixtures live in `scripts/tests/lib/fixtures/`.
- `scripts/tests/cli/` — CLI integration suite that runs the built `nova` binary (`npm run check:coverage` builds Nova first).
- `npm run check:scaffolds` — End-to-end scaffold consumers.

Coverage minimum: `settings.coverage.minimum` in `nova.config.json`.

### Required Verification

- Root `npm run check` for every change; root `npm run build` when emitted artifacts, templates, packages, or the docs site change.
- `npm run check:scaffolds` when a template, generator, scaffold option, or `scaffold-versions.json` changes.

## Documentation and Ownership

### Documentation Structure

- **Framework:** Docusaurus, themed by `@cbnventures/docusaurus-preset-nova` from this repository.
- **Source directory:** `apps/docs/` (build output in `apps/docs/build/`).
- `docs/` — `.mdx` pages grouped by area: CLI commands, facades, presets, quickstart, ESLint rules, and toolkit batteries.
- `blog/` — Release and feature articles.
- `src/` — Site code: `lib/`, `pages/`, `tests/`, `types/`.
- `static/` — Static images and logos.
- Local servers run under [portless](https://portless.sh) as `dev-nova-docs` (`npm run dev`) and `prod-nova-docs` (`npm run prod`).

### Ownership and Maintenance

- Nova-generated (regenerate, never hand-edit): root and package `README.md` (`nova generate must-haves read-me`), `.env.sample` (`dotenv`), `.editorconfig`, `.gitignore` and other ignore files, `.github/` funding, issue templates, and workflows (`nova generate github …`), `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, and `conventions/` (`agent-conventions`).
- `conventions/` in the repository root is generated from `packages/nova/templates/generators/must-haves/agent-conventions/conventions/`; edit the template, then regenerate.
- `CHANGELOG.md` files are written by `nova utility changelog`; record fragments in `.changelog/`.
- Edited directly: source, templates, `nova.config.json` (prefer `nova utility configure`), `VISION.md`, and `PROJECT_RULES.md`.

## Publishing and Deployment

### Release Process

- Publish order is set in the `publish` workflow in `nova.config.json`: `@cbnventures/docusaurus-preset-nova` publishes after `@cbnventures/nova` on both npm and GitHub Packages.
- GitHub Release notes are one combined block copied from the released workspace changelog files, with version/date headings removed and workspace names retained.

### CI/CD Workflows

| Workflow file                                                         | Trigger                                                 | What it does                                                            |
|-----------------------------------------------------------------------|---------------------------------------------------------|-------------------------------------------------------------------------|
| `.github/workflows/nova-check-sponsor-gated-issues-sponsor-check.yml` | Issue opened or closed; issue comment created or edited | Gate issues behind a sponsorship check (exemptions in `SPONSOR_EXEMPT`) |
| `.github/workflows/nova-lock-inactive-issues-lock-inactive.yml`       | Weekly cron; manual dispatch                            | Lock inactive issues                                                    |
| `.github/workflows/nova-publish-project.yml`                          | `v*` tag push; manual dispatch                          | Build and publish the configured workspaces                             |

All three are generated from the `workflows` entries in `nova.config.json`.

### Environments

| Environment      | URL / Identifier                                                    | Purpose                                               |
|------------------|---------------------------------------------------------------------|-------------------------------------------------------|
| npm              | `https://www.npmjs.com/package/@cbnventures/nova`                   | `@cbnventures/nova` public registry                   |
| npm              | `https://www.npmjs.com/package/@cbnventures/docusaurus-preset-nova` | `@cbnventures/docusaurus-preset-nova` public registry |
| GitHub Packages  | `@cbnventures/nova`, `@cbnventures/docusaurus-preset-nova`          | Mirror registry for both packages                     |
| Cloudflare Pages | `https://nova.cbnventures.io/`                                      | Documentation site                                    |

## Additional Project Rules

<!--
Place genuinely repository-specific enforceable rules here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one fits,
move future intentions to VISION.md, and leave historical context to git and the changelog.
-->
