# Roadmap

## Implemented
- Expanded catalog to 20 skills: 16 new initial workflows, focused references, examples and evaluation cases. Specialized tools and deeper examples for new skills remain pending.
- Initial worked examples and four deterministic analyzers, registry v1, English keyword discovery fallback, lifecycle event helpers and chat presentation instructions. Unit tests authored; real-client activation, CI and measured savings pending.
- First advanced reference expansion: 19 focused topic guides across four skills, with selective loading indexes. Further examples, tools and practical evaluation remain pending.
- Four usable instruction-based skills with domain references, decision workflows and three evaluation cases each.
- Structural validation and CI configuration.

## Skill Presentation Layer (planned — before project integration)

- Show automatically selected skills in the coding chat by default, without requiring an extra user prompt.
- Define shared display metadata for each skill: stable ID, display name, icon and accent color, with accessible plain-text fallbacks.
- Announce the reason for selection and actual activation; distinguish Selected, Running, Completed, Failed and Skipped.
- Show meaningful phase changes and a concise final outcome with evidence and limitations. Avoid fabricated progress, activation or successful checks.
- Use compact Markdown in ordinary chats and native skill indicators where supported. Do not assume control over the host chat UI or live message updates.
- Define versioned structured skill lifecycle events for optional Agent Orchestrator integration and future VS Code cards; keep standalone use supported.
- Preserve the standard SKILL.md format and avoid extra dependencies or mandatory paid services.
- Test all four skills, multi-skill selection, failures, skipped checks and standalone operation in real coding clients. Verify that unrelated tasks do not announce unused skills.
- Keep rich interactive cards in the future VS Code integration scope.

## Advanced skill development (planned — before project integration)

- Expand all four skills according to [professional practices and scope](SKILL_DEVELOPMENT.md).
- Apply [token efficiency policy](TOKEN_EFFICIENCY.md) to every skill, registry, installer and presentation component.
- Add focused references, practical examples, decision tables and deterministic tools only where they outperform generic instructions.
- Strengthen structural validation, security review, registry, native discovery, installation and versioning.
- Evaluate activation, quality, regressions, total token consumption and retries against no-skill and current-skill baselines.
- Require evidence before claiming token savings or client compatibility.

## Next
- Execute comparative evaluations and activation tests in real coding clients; refine from evidence.
- Add Vue/Nuxt engineering, game audio, mobile release, SEO, RAG and security audit skills.
- Test client-specific discovery and installation.
- Optional Agent Orchestrator selection and provenance.
- Evaluate marketplace distribution including Agensi.

## Diagnostic and composition expansion
- Implemented: twenty-skill registry, bounded English/Russian keyword selection, primary/support roles, composition policy, sixteen focused diagnostic guides.
- Pending: deeper examples, additional deterministic analyzers where useful, native client installation verification, actual orchestrator integration, comparative evaluation and release.

## Deterministic tools expansion
Eight additional local analyzers and unit tests implemented (twelve total). See [tools](TOOLS.md). Real project evidence collection and comparative token evaluation remain pending.

## Smart installation
Implemented project-local preview/apply installer with explicit client profiles, subset selection, collision protection and idempotency tests. Actual client discovery and activation remain unverified.

## Presentation 2.0
Implemented registry-backed lifecycle reducer, duplicate suppression, compact Markdown snapshots, transition validation and tests. Native chat integration and orchestrator event wiring remain pending.

## Smart Discovery 2.0
Implemented Unicode word/phrase matching, phrase ranking, expanded EN/RU/DE vocabulary and explicit exclusions with regression tests. Semantic intent remains host responsibility; real-client evaluation pending.

## Standalone release preparation
Keep Agent Skills and Agent Orchestrator independent. Optional integration is not a standalone release dependency. Candidate version 1.0.0-rc.1, cross-platform CI and [release checklist](RELEASE_CHECKLIST.md). Stable publication requires acceptance evidence and owner approval.
