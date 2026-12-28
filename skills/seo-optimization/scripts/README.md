# Check supplied page metadata for indexability conflicts

Run `node skills/seo-optimization/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "pages": [
    {
      "url": "https://example.com/a",
      "status": 200,
      "noindex": true,
      "inSitemap": true
    }
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
