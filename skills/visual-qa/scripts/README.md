# Deterministic analyzer

Run with Node 22+: `node skills/visual-qa/scripts/analyze.mjs input.json` from the library root. Input is local JSON; output is bounded JSON. No network or project mutation. Example input:

```json
{
  "viewportWidth": 360,
  "elements": [
    {
      "id": "panel",
      "left": 0,
      "right": 380
    }
  ]
}
```

This is a focused diagnostic, not complete acceptance. Collect real inputs using project tooling.
