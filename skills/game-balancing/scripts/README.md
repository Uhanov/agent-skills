# Deterministic analyzer

Run with Node 22+: `node skills/game-balancing/scripts/analyze.mjs input.json` from the library root. Input is local JSON; output is bounded JSON. No network or project mutation. Example input:

```json
{
  "pairs": [
    {
      "seed": "1",
      "baseline": "loss",
      "candidate": "win"
    }
  ]
}
```

This is a focused diagnostic, not complete acceptance. Collect real inputs using project tooling.
