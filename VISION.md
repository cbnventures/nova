# VISION.md

<!--
VISION.md records the durable product intent behind the repository. Describe why the project
exists, what it should become, and the boundaries that should continue to guide it. Current
repository mechanics, commands, and implementation rules belong in PROJECT_RULES.md.

Keep the top-level sections below in this order. If important vision material does not fit any
canonical section, add a descriptive third-level heading under "Additional Vision Notes" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to their authoritative manifests or configuration when relevant.

Follow the "Vision and Project Rules" section of conventions/nova.md: write no counts, leave
history and shipped roadmap items to git and the changelog, and keep this guide comment under any
section that has no content yet instead of writing filler.
-->

## Purpose

### Origin

Every new repository started with the same hour of setup: copy the ESLint config from the last project, update deprecated rules, rewire TypeScript, scaffold the folder structure from memory, and fill in `package.json` by hand. In a monorepo that cost repeats for every workspace. Nova exists so that hour is zero.

### Problem Statement

Hand-wired ESLint rules, TSConfig options, project scaffolds, workflows, and release metadata drift apart across workspaces and repositories. Each project re-solves the same setup, and the solutions slowly diverge.

### Target Audience

- **Audience** — Developers who want clear rules with override control when needed, teams that prefer strict code with Airbnb-style familiarity, and projects that need predictable builds with low setup overhead.
- **Non-audience** — Teams that want maximum flexibility and lenient defaults; a mix-and-match toolchain serves them better.

### Value Proposition

Nova closes the gap between starting a project and having it production-ready. Instead of spending days wiring ESLint, TypeScript, CI, and release tooling, developers get one opinionated package that handles setup, maintenance, and diagnostics from a single `nova.config.json`.

The trade-off is intentional: Nova is strict by default. Teams that want guardrails that prevent mistakes while still allowing overrides avoid an entire class of configuration debt.

## Product Direction

### Principles

- **Automatic** — Project essentials are provisioned with minimal DevOps effort. The defaults handle the basics.
- **Explicit** — Every configuration detail is visible and precise. If a nuance matters (for example `"."` vs `"./"`, or pairing `module` with `moduleResolution`), it is written out, not implied.
- **Independent** — Configurations stand on their own. No hidden base presets or cross-dependencies fill in values behind the scenes.
- **Predictable** — The same inputs always produce the same outputs. Features that introduce non-determinism (for example `incremental`, artifact caches, or lockfile drift) are disallowed.
- **Modern but stable** — Use forward-looking features that are officially supported and reliable.
- **Freedom with guardrails** — Overrides stay possible; sensible restrictions prevent risky patterns.
- Every monorepo created with Nova should include a Docusaurus documentation workspace.

### Scope

- **Node.js LTS first** — Nova tracks every active Node.js LTS line (see `engines` in `package.json`).
- **Modern modules** — ESM-based builds only.
- Composable ESLint and TSConfig presets, custom ESLint rules, the `nova` CLI (generators, recipes, scaffolds, integrations, utilities), importable toolkit batteries, and the Docusaurus preset used by Nova documentation sites.

### Explicit Non-Goals

- **Legacy "script" pipelines** — Nova builds and presets target ESM only.
- **Experimental options** — Only officially supported, stable features are allowed.
- **Lenient defaults** — Nova does not ship loose defaults that teams must tighten by hand.

## Product Design

### Core Capabilities

- **Presets** — ESLint and TSConfig layers stacked in a defined order, with Nova's custom ESLint rules bundled in.
- **Generators** (`nova generate`) — Create and synchronize project-level files (README, LICENSE, `.env.sample`, EditorConfig, ignore and attribute files, agent conventions, GitHub funding, issue templates, and workflows) from `nova.config.json`.
- **Recipes** (`nova recipe`) — Scripted maintenance that keeps manifests, TSConfig references, READMEs, licenses, GitHub and Docker Hub settings, and platform metadata in line with `nova.config.json`.
- **Scaffolds** (`nova scaffold`) — Create a Nova monorepo or add app, docs, package, and tool workspaces from maintained templates.
- **Integrations** (`nova integration`) — Guided setup for third-party developer platforms such as App Store Connect, Google Play Console, and the Discord Developer Portal.
- **Utilities** (`nova utility`) — Configuration, changelog and release, workspace orchestration, transpile, type-check, version, and cross-platform environment helpers.
- **Toolkit batteries** — Importable utilities such as the Logger, CLI header, Markdown table, bootstrap, and Vitest helpers.
- **Docusaurus preset** (`@cbnventures/docusaurus-preset-nova`) — A Docusaurus preset and theme with visual identity presets, content blocks, and local search.

### User Experience

<!-- Describe the intended user journey, important interaction expectations, and the experience the project should create. -->

### Domain Model

Nova classifies every workspace along two axes: **role** (what it is) and **policy** (how it ships). The authoritative lists and the role-to-policy matrix live in `packages/nova/src/lib/item.ts`.

| Role         | Definition                                                        |
|--------------|-------------------------------------------------------------------|
| **project**  | Monorepo root workspace. Single owner of lockfile and workspaces. |
| **docs**     | Documentation site workspace.                                     |
| **config**   | Shareable static configuration packages.                          |
| **app**      | Deployable runtime (web, mobile, workers, API, bots).             |
| **package**  | Reusable code intended to be installed as a dependency.           |
| **tool**     | Internal CLI, codegen, or build utilities.                        |
| **template** | Ready-to-copy scaffold bundles.                                   |

| Policy            | Version   | Private | Behavior                                                                           |
|-------------------|-----------|---------|------------------------------------------------------------------------------------|
| **freezable**     | `0.0.0`   | `true`  | Not version-bumped or package-published; deployment is allowed independently.      |
| **trackable**     | `> 0.0.0` | `true`  | Versioned and private; may be deployed but is not published to a package registry. |
| **distributable** | `> 0.0.0` | `false` | Versioned, package-publishable, and installable by others.                         |

| Role     | Allowed policies                    |
|----------|-------------------------------------|
| project  | freezable                           |
| docs     | freezable, trackable                |
| config   | freezable, trackable                |
| app      | trackable                           |
| package  | trackable, distributable            |
| tool     | freezable, trackable, distributable |
| template | freezable, trackable                |

## Positioning

### Alternatives

<!-- Identify realistic alternatives, including doing nothing or using a manual workflow. State what each alternative does well. -->

### Differentiators

| Nova                                                                           | Alternatives                                                                                  |
|--------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------|
| Single package covers presets, CLI tooling, batteries, and project maintenance | Separate tools for linting, config, scaffolding, maintenance (mix-and-match, drift over time) |
| Recipes enforce consistency across workspaces automatically                    | Manual updates across workspaces or reliance on Renovate/Dependabot                           |
| Strict-by-default with explicit override control                               | Lenient defaults that teams must tighten manually                                             |
| No magic — every config detail is visible and independent                      | Shared configs hide base presets and cross-dependencies                                       |

## Risks and Future

### Risks

<!-- Record assumptions, technical constraints, adoption risks, or product risks that could materially affect success. -->

### Open Questions

<!-- Record unresolved product decisions. Remove an entry after its answer is incorporated into the appropriate canonical section. -->

### Roadmap

<!-- Describe the sequence of outcomes the project should pursue without hard-coding release numbers or dates. Remove an outcome once it ships and describe it in the canonical section that now owns it. -->

### Success Criteria

<!-- Describe the observable outcomes that would indicate the project is succeeding or failing. -->

## Marketing Copy

### Tagline

Strict presets, guided tooling, and project scaffolds for JavaScript and TypeScript developers.

### Elevator Pitch

Nova gives you strict presets and guided tooling so you skip the busywork of wiring up ESLint, TypeScript, and project scaffolds by hand. Linting, typing, workflows, and project metadata all flow from one config, so nothing quietly drifts. Strong defaults lower setup overhead, strict linting and typing catch defects early, and guided generators scaffold and maintain project files. Freedom with guardrails lets you override when needed while sensible restrictions prevent risky patterns.

### Key Features

- **Composable presets** — ESLint and TSConfig layers that stack without hidden base configs.
- **Guided generators and scaffolds** — Project files and new workspaces come from maintained templates filled in from `nova.config.json`.
- **Recipes** — Routine maintenance runs across every workspace instead of by hand.
- **Batteries** — Importable utilities you use only when you need them.
- **Docusaurus preset** — Documentation sites that share one look and toolchain.

### Voice

<!-- Record words, phrases, claims, or tones that product and documentation copy should use or avoid. -->

## Glossary

| Term            | Definition                                                                                                                                   |
|-----------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| **Battery**     | A modular, importable toolkit utility (for example the Logger, CLIHeader, or MarkdownTable). Import only what you need.                      |
| **Preset**      | A composable ESLint or TSConfig configuration layer. Presets are spread (ESLint) or chained (TSConfig) into a single export.                 |
| **Layer**       | A single preset within a composition. Layers stack in a defined order: ignores, code style, language, runtime, framework, tool.              |
| **Generator**   | A CLI command (`nova generate`) that creates semi-tailored files populated with values from `nova.config.json`.                              |
| **Recipe**      | A CLI command (`nova recipe`) that applies scripted edits to automate routine maintenance across workspaces.                                 |
| **Scaffold**    | A CLI command (`nova scaffold`) that creates a Nova monorepo root or adds app, documentation, package, and tool workspaces from templates.   |
| **Integration** | A CLI command (`nova integration`) that guides setup with a third-party developer platform.                                                  |
| **Utility**     | A CLI command (`nova utility`) for configuration, releases, workspace orchestration, diagnostics, and development helpers.                   |
| **Rule**        | A custom ESLint rule shipped with Nova (for example `no-logger-dev` or `switch-case-blocks`).                                                |
| **Nova Config** | The `nova.config.json` file at the monorepo root. Source of truth for project metadata, entities, URLs, workspaces, workflows, and settings. |
| **Role**        | What a workspace is. See Domain Model.                                                                                                       |
| **Policy**      | How a workspace ships. See Domain Model.                                                                                                     |

## Additional Vision Notes

<!--
Place genuinely project-specific vision material here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one
fits, and do not use this section as a duplicate backlog or implementation log.
-->
