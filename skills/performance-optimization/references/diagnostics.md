# Diagnostic decision guide

## Decision 1

Profile identical workload and cache state; separate scripting, layout, paint and network; report p50/p95 and sample size.

## Decision 2

Compare heap snapshots after repeated mount/unmount; inspect retaining paths and cleanup listeners, timers and subscriptions.

Record the observed trigger, evidence, decision, verification and remaining uncertainty. Stop when acceptance is supported.
