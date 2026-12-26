# AI agent configuration

`AGENTS.md` is the canonical entry point for all coding agents. It provides project context, the task-to-rule routing table, skill routing, and safe contribution requirements.

Tool-specific files deliberately contain only links or pointers to `AGENTS.md`:

- `CLAUDE.md` for Claude;
- `GEMINI.md` for Gemini;
- `.cursor/rules/team.mdc` for Cursor;
- `.github/copilot-instructions.md` for GitHub Copilot.

Task-specific guidance is stored in `.codex/rules/`; reusable review and discovery workflows are stored in `.agents/skills/`. When adding or changing policy, update `AGENTS.md` first and keep the tool-specific entry points thin. Team product, architecture, and Git-flow documents in `docs/` take precedence.
