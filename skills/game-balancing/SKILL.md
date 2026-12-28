---
name: game-balancing
description: Analyze and tune game difficulty, level progression, scoring, rewards and resource economies using reproducible simulations and playtesting. Use for balance changes, not cosmetic-only tasks.
---

# game-balancing

## Procedure
1. Read game rules and invariants. Define desired player experience, target cohort, measurable outcomes and constraints before tuning.
2. Establish baseline by level and player policy. Use fixed seeds, representative heuristics, explicit timeout and edge cases. Keep evaluation seeds separate from tuning.
3. Diagnose failure causes, difficulty spikes, dominant strategies, resource starvation and exploit loops. Read [balance protocol](references/guide.md) for metrics and comparisons.
4. Change one coherent parameter group at a time; compare paired scenarios with unchanged policies. Preserve rules, deterministic behavior and regression tests.
5. Report sample sizes, denominators, distributions, uncertainty and tradeoffs. If simulator or telemetry is unavailable, state what remains unverified. Human playtesting is required for claims about enjoyment.

Respect project rules, permissions and verification budgets. Evaluation scenarios are in [evals/case.md](evals/case.md); do not run them automatically during unrelated tasks.

## Selective reference loading
Read only the topic matching the diagnosed problem; do not load this entire directory. Existing guide is the general fallback.

- difficulty: [method](references/difficulty.md)
- simulation: [method](references/simulation.md)
- statistics: [method](references/statistics.md)
- economy: [method](references/economy.md)
- playtesting: [method](references/playtesting.md)

## Execution and presentation
For a worked example read [workflow](examples/workflow.md) only if useful. For deterministic calculations use [tool instructions](scripts/README.md) when applicable. When actually activated, announce **Game Balancing — Running** with a short reason; on completion report Completed, Failed or Skipped and one evidence/limitation line. Do not claim checks not performed. Prefer native client indicators when available; avoid duplicate announcements.
