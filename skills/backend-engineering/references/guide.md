# Focused method

Define API contracts, authorization and invariants. Validate at boundaries; use parameterized SQL, explicit transaction scope and database constraints for concurrency-sensitive rules. Make retries idempotent where needed. Plan migrations for existing data and rollback/forward recovery; inspect query plans for measured bottlenecks. Test race conditions, errors and compatibility.

## Reference bibliography
- https://www.postgresql.org/docs/current/transaction-iso.html
- https://www.rfc-editor.org/rfc/rfc9110

Consult current official requirements when relevant; links are reference starting points, not proof of completed verification.
