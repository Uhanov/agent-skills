---
name: frontend-design
description: Design or improve responsive web and mobile UI, dashboards, forms, navigation, typography and interaction states. Use for UI implementation or redesign, not backend-only tasks.
---

# frontend-design

## Procedure
1. Inspect the existing UI, tokens, component library and user flow. Identify the primary action, content hierarchy and constraints. For a redesign, capture the current state if possible.
2. Choose a coherent layout and visual direction appropriate to the product. Preserve brand and established components; do not impose a universal aesthetic.
3. Implement the smallest complete flow, including relevant empty, loading, error, success, disabled and focus states. Keep semantic HTML and logical DOM order.
4. Check representative narrow and wide layouts, text expansion, keyboard navigation, contrast and zoom. Read [design checks](references/guide.md) for detailed criteria.
5. Inspect actual renders when tools permit. Fix confirmed defects within scope and rerun targeted checks. Report unverified items; never claim accessibility compliance from automated checks alone.
## Decision rules
- Prefer content-driven breakpoints over device-specific layouts.
- Use native controls or existing accessible primitives before custom widgets.
- Preserve behavior, API contracts and user-selected styling unless change is requested.
- For visual acceptance, use visual-qa if available; otherwise perform the relevant checks yourself.

Respect project rules, permissions and verification budgets. Evaluation scenarios are in [evals/case.md](evals/case.md); do not run them automatically during unrelated tasks.

## Selective reference loading
Read only the topic matching the diagnosed problem; do not load this entire directory. Existing guide is the general fallback.

- layout: [method](references/layout.md)
- typography color: [method](references/typography-color.md)
- interaction: [method](references/interaction.md)
- data display: [method](references/data-display.md)

## Execution and presentation
For a worked example read [workflow](examples/workflow.md) only if useful. For deterministic calculations use [tool instructions](scripts/README.md) when applicable. When actually activated, announce **Frontend Design — Running** with a short reason; on completion report Completed, Failed or Skipped and one evidence/limitation line. Do not claim checks not performed. Prefer native client indicators when available; avoid duplicate announcements.
