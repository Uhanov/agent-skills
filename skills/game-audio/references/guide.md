# Focused method

Map audio cues to authoritative events; deduplicate repeated triggers. Preload short samples when appropriate, unlock browser audio on gesture, manage voice limits and gain headroom. Separate music/SFX buses, respect mute and background state. Cancel pending playback on scene exit and avoid stale async callbacks. Check licensed asset provenance and real-device playback; do not infer sound quality from code alone.

## Reference bibliography
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- https://www.w3.org/TR/webaudio/

Consult current official requirements when relevant; links are reference starting points, not proof of completed verification.
