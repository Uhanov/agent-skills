---
name: game-feel
description: Improve game input responsiveness, feedback, animation, audio cues and perceived polish. Use for interaction tuning, not difficulty or economy changes alone.
---

# game-feel

## Workflow

1. Read game rules and separate simulation, input, rendering and audio. Establish a reproducible interaction and baseline.
2. Trace input to simulation to rendered feedback. Measure timing if instrumentation exists; avoid claiming latency from frame rate alone.
3. Tune anticipation, impact and recovery without delaying input or changing rules unintentionally. Prefer small reversible parameter changes.
4. Test repeated input, interruption, pause/resume, touch and desktop, mute and reduced motion. Preserve deterministic gameplay and performance budgets.
5. Compare before/after evidence and report subjective observations separately from measured results.

## Supporting material

Read [the reference guide](references/guide.md) when detailed checks are needed. Use [the evaluation case](evals/case.md) for skill assessment, not as a mandatory production task.

Respect project rules, user scope and tool permissions. Report blocked verification explicitly.
