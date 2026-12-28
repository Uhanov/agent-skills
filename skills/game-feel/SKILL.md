---
name: game-feel
description: Improve game controls, responsiveness, animation, impact, sound and haptic feedback. Use for action or puzzle interaction polish, not economy tuning alone.
---

# game-feel

## Procedure
1. Identify player intent, accepted input, simulation event, first feedback, impact and recovery. Capture baseline and define the desired feel in observable terms.
2. Trace the interaction across input, simulation, rendering and audio. Determine whether the problem is latency, mapping, motion, feedback or state handling.
3. Tune the smallest relevant layer. Keep cosmetic effects independent of authoritative gameplay. Read [interaction guide](references/guide.md) for timing and interruption checks.
4. Verify repeat input, cancel, pause/resume, low frame rate, touch/desktop, mute and reduced motion where applicable. Preserve gameplay invariants unless explicitly changing rules.
5. Compare identical scenarios before and after; report measured timing separately from perceived feel. If no runtime is available, mark feel unverified.

Respect project rules, permissions and verification budgets. Evaluation scenarios are in [evals/case.md](evals/case.md); do not run them automatically during unrelated tasks.

## Selective reference loading
Read only the topic matching the diagnosed problem; do not load this entire directory. Existing guide is the general fallback.

- input: [method](references/input.md)
- movement: [method](references/movement.md)
- animation: [method](references/animation.md)
- impact: [method](references/impact.md)
- audio mobile: [method](references/audio-mobile.md)
- performance: [method](references/performance.md)

## Execution and presentation
For a worked example read [workflow](examples/workflow.md) only if useful. For deterministic calculations use [tool instructions](scripts/README.md) when applicable. When actually activated, announce **Game Feel — Running** with a short reason; on completion report Completed, Failed or Skipped and one evidence/limitation line. Do not claim checks not performed. Prefer native client indicators when available; avoid duplicate announcements.
