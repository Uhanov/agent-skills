# Calculate recall@k and reciprocal rank for labeled queries

Run `node skills/rag-engineering/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "k": 2,
  "queries": [
    {
      "relevant": [
        "a",
        "b"
      ],
      "retrieved": [
        "c",
        "a"
      ]
    }
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
