# Diagnostic decision guide

## Decision 1

Reproduce failure before fix when feasible; assert observable contract and boundary cases; do not accept broken behavior by updating snapshots.

## Decision 2

Record seed, environment and failure trace; isolate shared state and use explicit readiness instead of sleeps.

Record the observed trigger, evidence, decision, verification and remaining uncertainty. Stop when acceptance is supported.
