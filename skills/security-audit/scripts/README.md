# Compare expected and observed authorization decisions

Run `node skills/security-audit/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "cases": [
    {
      "id": "cross-tenant",
      "expected": false,
      "observed": true
    }
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
