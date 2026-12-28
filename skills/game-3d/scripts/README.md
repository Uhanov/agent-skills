# Estimate uncompressed texture memory including mipmaps

Run `node skills/game-3d/scripts/analyze.mjs input.json` from library root. Local JSON only, no network or project mutation. Example:

```json
{
  "textures": [
    {
      "width": 4,
      "height": 4,
      "bytesPerPixel": 4,
      "mipmaps": true
    }
  ]
}
```

This evaluates supplied data only; it does not collect evidence or establish complete acceptance.
