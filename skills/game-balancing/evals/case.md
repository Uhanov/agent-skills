# Evaluation cases

## 1. Tune a difficulty spike using seeded simulations

Acceptance: Paired baseline and candidate; per-level outcomes, timeouts and invariants reported.

## 2. Audit repeatable level rewards

Acceptance: Sources/sinks and exploit loops checked; no unauthorized economy changes.

## 3. Investigate allegedly impossible puzzle states

Acceptance: Distinguishes proven impossibility from sampled failures; reproduces seeds and policies.

For each case run baseline and skill-enabled variants with identical starting revision, model, permissions and task. Record evidence, regressions, time and reported tokens. Score each acceptance criterion pass/fail/unverified. No results claimed.

## Activation checks

The three tasks above should activate this skill. A backend-only database migration with no UI or game impact should not. Test automatic activation separately from explicit invocation.
