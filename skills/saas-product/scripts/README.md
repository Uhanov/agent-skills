# Calculate funnel conversion from nested cohort counts

Run `node skills/saas-product/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "counts": [
    100,
    50,
    20
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
