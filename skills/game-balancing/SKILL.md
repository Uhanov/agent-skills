---
name: game-balancing
description: Evaluate and tune game difficulty, progression, scoring and economy using reproducible simulations.
---

# game-balancing

## Workflow and verification

Read game rules and invariants before changing parameters. Define target player experience and measurable outcomes. Run seeded simulations across representative skill levels and edge cases; document bot assumptions. Inspect distributions, failure modes, impossible states and exploit loops rather than averages alone. Change one parameter group at a time and compare identical seeds. Preserve deterministic behavior and regression tests. Report sample size, seeds, uncertainty and tradeoffs; simulation is not a substitute for human playtesting.
