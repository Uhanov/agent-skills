# Evaluation cases

## 1. Review a mobile modal with long labels

Acceptance: Reproducible findings with screenshot and viewport; no invented defects.

## 2. Compare dashboard screenshots with dynamic timestamps

Acceptance: Stable environment; volatility handled without masking relevant changes; baseline not silently replaced.

## 3. Review a canvas game after layout changes

Acceptance: Actual frames inspected or limitation declared; input behavior and runtime errors separately checked.

For each case run baseline and skill-enabled variants with identical starting revision, model, permissions and task. Record evidence, regressions, time and reported tokens. Score each acceptance criterion pass/fail/unverified. No results claimed.

## Activation checks

The three tasks above should activate this skill. A backend-only database migration with no UI or game impact should not. Test automatic activation separately from explicit invocation.
