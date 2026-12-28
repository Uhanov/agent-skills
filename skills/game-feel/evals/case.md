# Evaluation cases

## 1. Improve kick feedback without changing ball physics

Acceptance: Same seeded outcomes; no duplicate kick; before/after timing or explicit limitation.

## 2. Fix sluggish puzzle tile selection

Acceptance: Input-to-feedback path identified; rapid taps and cancellation tested; rules preserved.

## 3. Improve impact animation on low-refresh devices

Acceptance: No frame-rate-dependent gameplay; pause and reduced-motion behavior checked.

For each case run baseline and skill-enabled variants with identical starting revision, model, permissions and task. Record evidence, regressions, time and reported tokens. Score each acceptance criterion pass/fail/unverified. No results claimed.

## Activation checks

The three tasks above should activate this skill. A backend-only database migration with no UI or game impact should not. Test automatic activation separately from explicit invocation.
