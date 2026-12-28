# Focused method

Trace ownership of reactive state and server/client boundaries; preserve public props and API contracts. Use computed for derivation, watch for effects with cleanup, stable keys for identity. In SSR avoid browser globals during server render and nondeterministic initial markup; use request-scoped state, not shared mutable module state. Check hydration warnings, navigation and stale requests. Prefer existing framework conventions over new abstractions.

## Reference bibliography
- https://vuejs.org/guide/best-practices/performance.html
- https://nuxt.com/docs

Consult current official requirements when relevant; links are reference starting points, not proof of completed verification.
