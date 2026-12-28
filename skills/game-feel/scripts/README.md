# Deterministic analyzer

Run with Node 22+: `node skills/game-feel/scripts/analyze.mjs input.json` from the library root. Input is local JSON; output is bounded JSON. No network or project mutation. Example input:

```json
{
  "samples": [
    10,
    16,
    30
  ],
  "budgetMs": 16.67
}
```

This is a focused diagnostic, not complete acceptance. Collect real inputs using project tooling.
