<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# CPA: AI agent guide

`AGENTS.md` is the single entry point for repository guidance. Communicate with users in Russian. Write code, identifiers, filenames, comments, and developer-facing technical documentation in English unless a more specific project document says otherwise.

## Sources of truth

Read existing team documents before making a meaningful change. `docs/technical-specification.md` is the product requirements source of truth; `docs/architecture.md` defines the current folder-by-type boundaries; and `docs/git-flow.md` defines the base branch and contribution flow. These documents take priority over this guide. They are not present in the initial repository yet, so do not invent or replace them.

The team-approved direction is Next.js App Router, React, TypeScript strict, folder by type, `src/shared/ui` for small reusable UI, mobile-first CSS Modules, Turbopack, and documentation in `docs/`. Planned project libraries and details remain subject to the team documents when they are added.

CPA is an interactive Figma-based landing page: English lives at `/`, Russian at `/ru`, and mobile behavior may differ from desktop. Verify the Figma **Components** and **Animations** tabs; do not infer design details. Content comes from an external CPA API. `CPA_API_KEY` is server-only: never put it in `NEXT_PUBLIC_*`, client code, Git, output, or reports. Local database, payments, store, and end-user authentication are out of scope unless the specification changes.

## Rule routing

Before every change, read `.codex/rules/architecture.md` and `.codex/rules/quality.md`, then add the rules for the task below.

| Task | Required additional rules |
| --- | --- |
| Any code or configuration change | `workflow.md`; `typescript.md` when touching TypeScript |
| App Router, routes, layouts, metadata, server handlers | `nextjs.md`, `security-and-api.md` |
| React components or state | `react.md`, `frontend.md` |
| Fetch, SWR, cache, data refresh | `data-fetching.md`, `security-and-api.md` |
| Translations, locale routes, formatting | `i18n.md` |
| Forms and validation | `forms.md`, `frontend.md` |
| CSS Modules, responsive work, accessibility | `frontend.md` |
| GSAP, section transitions, modals | `animation.md`, `frontend.md` |
| API, external services, secrets | `security-and-api.md` |
| Tests and change verification | `testing.md`, `workflow.md` |

Read `docs/architecture.md` before architectural changes and `Design.md` when it exists and visual-language work is involved. Read database or payments documentation before changing those areas and update it in the same task.

## Skills

Read the relevant `SKILL.md` before using a project skill. Use `project-discovery` for an unfamiliar repository or large change, `interface-review` to review a finished interface, `i18n-review` for translation changes, and `nextjs-data-review` for Next.js data-flow reviews. Skills define a workflow; they do not grant permissions beyond the task.

## Working agreement

- Check `docs/git-flow.md` when it exists. Work on a task branch; never commit directly to `main`, `master`, or `dev`, merge, or delete a worktree without explicit owner approval.
- Make atomic commits. Do not edit or delete an existing test after its creation without explicit authorization.
- Before handoff, run available lint, typecheck, test, and build commands. For meaningful UI changes, inspect mobile, desktop, and a 13-inch laptop viewport in a browser. Do not send forms to a real API during manual checks unless necessary.
- Ask for approval before destructive or hard-to-reverse work, material architecture or public API changes, persisted-data changes, or production dependencies.
- Update existing relevant documentation and `docs/progress.md` when it exists. Do not create project documents solely to satisfy this guide.
- Never expose secrets, tokens, personal data, or `.env.local` contents. Do not leave `console.*` calls or implementation comments in final production code when the specification prohibits them.
- Use Context7 for current library or API documentation when available. For browser-facing defects, reproduce, inspect console/network/DOM state, make the smallest appropriate fix, and verify again.

## Agent-specific entry points

`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/team.mdc`, and `.github/copilot-instructions.md` are thin pointers to this file. Their purpose is compatibility with each tool, not a second policy source. See `docs/ai-agents.md` for the layout and maintenance rules.
