# Skill evaluation

Compare skill-enabled and baseline runs on identical starting revisions, task wording, model and tool permissions. Use isolated worktrees and independent review. Repeat on multiple representative tasks; randomize review order where practical. Record acceptance criteria passed, regressions, unsupported claims, owner interventions, time and reported tokens. Keep raw evidence private if it contains secrets. A structural validator is not evidence of effectiveness. Publish results with limitations; do not claim client compatibility until tested.

## Result record
For each real run record task ID, revision, client/model, variant (none/current/advanced), accepted criteria, regressions, input/output/cached tokens if reported, calls, retries, elapsed time, interventions and evidence paths. Compare only matched tasks and constraints. Missing metrics are null, not zero. Run activation tests separately. No real-client results are included yet.
