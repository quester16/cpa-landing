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

Read the existing team specification, architecture, and Git workflow before a meaningful change. Team documents take priority over this guide. If a document is absent or unavailable, report that limitation and do not invent its contents.

The team-approved direction is Next.js App Router, React, TypeScript strict, folder by type, `src/shared/ui` for small reusable UI, mobile-first CSS Modules, Turbopack, and documentation in `docs/`. Planned project libraries and details remain subject to the team documents when they are added.

CPA is an interactive Figma-based landing page: English lives at `/`, Russian at `/ru`, and mobile behavior may differ from desktop. Verify the Figma **Components** and **Animations** tabs; do not infer design details. Content comes from an external CPA API. `CPA_API_KEY` is server-only: never put it in `NEXT_PUBLIC_*`, client code, Git, output, or reports.

## Rule routing

Before every change, read `.agents/rules/architecture.md` and `.agents/rules/quality.md`, then add the rules for the task below. All filenames in the table are relative to `.agents/rules/`.

| Task | Required additional rules |
| --- | --- |
| Any code or configuration change | `workflow.md` |
| App Router, routes, server handlers | `architecture.md`, `security-and-api.md` |
| UI, translations, forms, accessibility or animation | `frontend.md` |
| Fetch, SWR, API, external services or secrets | `security-and-api.md` |
| Tests and change verification | `testing.md`, `workflow.md` |

Read the team architecture and design documentation when available before changing those areas. If a required document is missing, report it and seek the relevant requirements rather than assuming them.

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

## Agent configuration

See `docs/ai-agents.md` for the layout and maintenance rules.
