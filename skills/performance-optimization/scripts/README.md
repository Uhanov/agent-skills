# Compare matched timing samples

Run `node skills/performance-optimization/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "baseline": [
    20,
    30
  ],
  "candidate": [
    10,
    20
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
