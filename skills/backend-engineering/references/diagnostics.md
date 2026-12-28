# Diagnostic decision guide

## Decision 1

Encode uniqueness and balance invariants in database constraints; use transactions and explicit locking or optimistic versions as appropriate.

## Decision 2

Expand schema, deploy compatible readers/writers, backfill in bounded batches, verify, then contract only after approval.

Record the observed trigger, evidence, decision, verification and remaining uncertainty. Stop when acceptance is supported.
