# Check reachability in supplied finite directed graph

Run `node skills/game-level-design/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "start": "a",
  "goal": "c",
  "edges": [
    [
      "a",
      "b"
    ],
    [
      "b",
      "c"
    ]
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
