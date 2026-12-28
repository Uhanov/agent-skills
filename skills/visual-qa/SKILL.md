---
name: visual-qa
description: Inspect rendered interfaces and games for responsive defects, screenshot regressions, interaction failures and accessibility issues. Use for visual review or browser acceptance, not unrelated code review.
---

# visual-qa

## Procedure
1. Define routes, states, viewports, expected behavior and allowed tools. Capture baseline from the same environment where available.
2. Use existing browser runner and controlled fixtures. Wait for meaningful readiness, fonts and assets; avoid arbitrary sleeps. Do not install tools without permission.
3. Exercise user-visible behavior with resilient locators and assertions. Capture screenshots and runtime errors. Read [browser protocol](references/guide.md) for comparison and triage.
4. Inspect images directly when supported. Distinguish pixel differences, geometry signals and subjective visual defects. Never approve unseen images.
5. Report each finding with severity, reproduction, expected/actual, environment and evidence. Do not change code unless authorized. Rerun affected checks after fixes; do not silently update baselines.

Respect project rules, permissions and verification budgets. Evaluation scenarios are in [evals/case.md](evals/case.md); do not run them automatically during unrelated tasks.

## Selective reference loading
Read only the topic matching the diagnosed problem; do not load this entire directory. Existing guide is the general fallback.

- capture: [method](references/capture.md)
- geometry: [method](references/geometry.md)
- interaction: [method](references/interaction.md)
- triage: [method](references/triage.md)

## Execution and presentation
For a worked example read [workflow](examples/workflow.md) only if useful. For deterministic calculations use [tool instructions](scripts/README.md) when applicable. When actually activated, announce **Visual QA — Running** with a short reason; on completion report Completed, Failed or Skipped and one evidence/limitation line. Do not claim checks not performed. Prefer native client indicators when available; avoid duplicate announcements.
