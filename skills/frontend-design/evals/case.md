# Evaluation cases

## 1. Redesign a crowded dashboard without changing its API

Acceptance: Primary action clear; dense and empty states work; narrow and wide evidence; API unchanged.

## 2. Build a responsive settings form with long translations

Acceptance: Labels and errors accessible; no unintended clipping; keyboard flow and zoom checked.

## 3. Improve an existing dark-mode modal

Acceptance: Existing tokens retained; focus and contrast checked; close and submit behavior preserved.

For each case run baseline and skill-enabled variants with identical starting revision, model, permissions and task. Record evidence, regressions, time and reported tokens. Score each acceptance criterion pass/fail/unverified. No results claimed.

## Activation checks

The three tasks above should activate this skill. A backend-only database migration with no UI or game impact should not. Test automatic activation separately from explicit invocation.
