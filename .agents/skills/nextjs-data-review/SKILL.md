---
name: nextjs-data-review
description: Review Next.js data boundaries and CPA API safety.
---

# Next.js data review

Read `AGENTS.md`, `nextjs.md`, `data-fetching.md`, and `security-and-api.md`. Trace data from the external API to UI. Confirm secrets stay server-only, request and response data are validated, cache and revalidation semantics are intentional, and loading/error/empty states are handled. Do not log secret values or issue mutating external requests during review.
