# Measure sample peak and RMS from normalized PCM

Run `node skills/game-audio/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "samples": [
    0,
    0.5,
    -1
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
