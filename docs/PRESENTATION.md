# Skill Presentation Layer 2.0

The host should show compact skill indicators on meaningful lifecycle changes, not on every tool call. Use native indicators if available, otherwise plain Markdown. A selected skill is only a candidate; running means its instructions were actually loaded and used. Completed means the skill workflow finished, not that the whole task passed. Failed and skipped require a brief evidence-based reason. Never invent activation, percentages, tokens or elapsed time. Do not expose secrets in reasons.

Example (illustrative):

- ▶ **Frontend Design** · running — responsive layout
- ○ **Visual QA** · selected — browser verification

`presentation/session.mjs` provides a per-task state reducer, registry display metadata, deduplication, sequence numbers and Markdown snapshots. Hosts call `createSession().record({skillId,status,reason})` only on observed events. A fresh session is required for a new task or explicit retry. The module does not alter the AI client's native interface or automatically observe activation. No model calls are needed for rendering. Existing v1 event API remains compatible.

For standalone AI chat, follow the same status convention manually if native integration is unavailable. For orchestrator integration, map observed lifecycle events into the reducer; render only on changes. Use registry icon/color only when the host supports them.
