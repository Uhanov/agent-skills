# Deterministic analyzer

Run with Node 22+: `node skills/frontend-design/scripts/analyze.mjs input.json` from the library root. Input is local JSON; output is bounded JSON. No network or project mutation. Example input:

```json
{
  "foreground": "#000000",
  "background": "#ffffff"
}
```

This is a focused diagnostic, not complete acceptance. Collect real inputs using project tooling.
