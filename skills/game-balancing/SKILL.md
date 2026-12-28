---
name: game-balancing
description: Evaluate and tune game difficulty, progression, scoring and economy with reproducible simulations. Use for balancing, not cosmetic-only changes.
---

# game-balancing

## Workflow

1. Read rules, invariants, target audience and progression constraints. Define measurable outcomes before tuning.
2. Establish baseline using fixed seeds and representative player policies. Include edge cases and exploit attempts.
3. Inspect win rates, completion time, resource consumption and distribution tails by level and policy. Do not optimize averages alone.
4. Change one parameter group at a time; compare paired seeds. Preserve deterministic rules and regression tests.
5. Report sample sizes, seed selection, policy assumptions, uncertainty, tradeoffs and human playtest needs.

## Supporting material

Read [the reference guide](references/guide.md) when detailed checks are needed. Use [the evaluation case](evals/case.md) for skill assessment, not as a mandatory production task.

Respect project rules, user scope and tool permissions. Report blocked verification explicitly.
