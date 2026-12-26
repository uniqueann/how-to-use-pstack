# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 + Fumadocs 16 + React 19 + Tailwind CSS v4, pure static export (`output: 'export'`, `trailingSlash: true`, `images.unoptimized`), deployed to Cloudflare Pages at `https://how-to-use-pstack.pages.dev`. Chosen by the requester (ningning ai, 2026-12-26) and modeled on the sibling project `how-to-use-mira`.

## Users

Chinese- and English-speaking developers and vibe coders who use (or want to use) the pstack skill set inside Cursor, Claude Code, Codex, Pi, OpenCode, Antigravity, Hermes Agent, or another Agent Skills harness. They arrive either to install pstack for the first time, to look up which skill/playbook/principle fits a situation, or to configure models and budgets.

## Product Purpose

An unofficial bilingual (Chinese default, `/zh` and `/en`) teaching site for pstack: a landing page that explains why pstack exists and how to start in four steps, a documentation area covering the official 10-chapter guide plus all 60 skills, 22 playbooks, and 24 principles, and interactive quick-reference tools (scenario router, harness install generator, `/setup-pstack` budget simulator, searchable skills catalog, playbook cheatsheet). Success means a visitor can install pstack, run `/setup-pstack`, send a first `/poteto-mode` prompt, and look up any skill or playbook without leaving the site.

## Positioning

Unlike the source repository's English README and guide, this site is bilingual (Chinese-first), organized by situation rather than by file, and turns the static routing table, install matrix, and model-budget rules into interactive, copy-ready tools driven by the same data as the docs.

## Operating Context

Content is compiled from the source repository `backnotprop/pstack` (standalone mirror of `cursor/plugins/pstack`, MIT), synced at commit `8b6f0a1` (2026-12-24): `docs/guide/*` (10 chapters), `docs/harness/*`, `README.md`, 60 `skills/*/SKILL.md` files, and 22 `skills/poteto-mode/playbooks/*.md` files. The site is built statically (`out/`) and deployed to Cloudflare Pages; search is a static Orama index at `/api/search.json`.

## Capabilities and Constraints

- Bilingual routing via Fumadocs i18n (`zh` default, `en`), with `meta.zh.json` / `meta.en.json` sidebars.
- Static export only: no server runtime, no dynamic routes beyond `generateStaticParams`.
- Interactive components are client components: `ScenarioSkillPicker` (36 scenarios + 8 troubleshooting fixes), `HarnessInstallGenerator` (8 harnesses, install methods, invoke syntax, settings path), `SetupBudgetSimulator` (3 budgets × 3 file views, live `pstack-models.md`/`.mdc` preview with copy/download), `SkillsCatalogExplorer` (60 skills, search, family filter, standalone-only), `PlaybookCheatsheet` (22 playbooks, search, group filter, expandable steps).
- Must state "非官方社区教程 / Unofficial community guide", link the source repository and the MIT license.
- No fabricated claims, metrics, or features; all facts trace to the synced source repository.

## Brand Commitments

- Design reference: mira.pro — warm off-white ground `#F8F6F2`, near-black ink `#1B1B1B`, primary blue `#2A58C0`, accents coral `#EC6A52`, yellow `#F4B63F`, purple `#7C5CE0`, green `#35A374`, pink `#EC6FA7`.
- Big short headlines, heavy weights, generous whitespace, alternating color fields, rounded cards, handmade/felt-craft illustration feel (authored with geometric SVG/CSS, no stock photos).
- Docs area keeps the same warm palette but settles into a high-readability layout: left sidebar, right TOC, code copy, colored skill tags.
- Unofficial community guide; not affiliated with the pstack authors or Cursor.

## Evidence on Hand

- Source content: `/tmp/pstack-src` clone of `backnotprop/pstack` at `8b6f0a1`; local mirror under `~/.claude/skills/`.
- Reference implementation: `~/vibecoding/how-to-use-mira` (same stack, bilingual routing, static search, Cloudflare Pages deployment).
- No testimonials, user counts, or performance benchmarks exist; none are shown.

## Product Principles

1. Every claim links back to the source file it came from.
2. Situation first: a visitor picks what they are trying to do, not a skill name.
3. Copy-ready: commands, prompts, and config files are one click from the clipboard.
4. Same data drives docs and interactive tools, so they cannot drift apart.
5. Bilingual parity: Chinese and English carry the same facts and tools.

## Accessibility & Inclusion

- Semantic headings, labeled controls, `aria-pressed` on toggles, keyboard-operable native `<details>` accordions, visible focus rings, and `prefers-reduced-motion` handling.
- Body text meets 4.5:1 contrast in light and dark themes; color is never the only signal (labels accompany tone dots).
