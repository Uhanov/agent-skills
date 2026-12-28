# Diagnostic decision guide

## Decision 1

SSR mismatch: compare server markup with first client render; move browser-only effects to mounted lifecycle; use request-scoped state and stable async-data keys.

## Decision 2

Reactivity: computed values must be pure; cancel stale fetches with AbortController or watcher cleanup; test rapid route changes and unmount.

Record the observed trigger, evidence, decision, verification and remaining uncertainty. Stop when acceptance is supported.
