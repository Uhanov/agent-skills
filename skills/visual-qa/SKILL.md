---
name: visual-qa
description: Review rendered web or game interfaces for visual regressions, responsive defects and interaction problems. Use for screenshot or browser-based acceptance.
---

# visual-qa

## Workflow

1. Identify changed routes, states, target devices and expected behavior. Capture baseline when possible.
2. Use existing browser tooling; do not install dependencies or start external services without permission. Capture deterministic screenshots with stable data and viewport.
3. Check document overflow, clipped controls, overlap, console errors, focus, touch interactions and relevant loading/error states.
4. Inspect screenshots directly if supported. Separate measured geometry from subjective visual judgment; do not infer appearance from DOM alone.
5. Report reproducible findings with severity, route, viewport, expected/actual and evidence. Avoid code changes unless authorized.

## Supporting material

Read [the reference guide](references/guide.md) when detailed checks are needed. Use [the evaluation case](evals/case.md) for skill assessment, not as a mandatory production task.

Respect project rules, user scope and tool permissions. Report blocked verification explicitly.
