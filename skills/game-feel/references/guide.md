# Interaction tuning guide

For each action identify trigger, acceptance, visible response, sound/haptic cue and recovery. Immediate acknowledgment can precede a longer cosmetic animation. Avoid stacked effects that obscure the next action. Ensure canceled animations cannot mutate gameplay state. Use frame-time distributions rather than average FPS alone when available.

Example: improve a football kick. Inspect swipe acceptance, animation synchronization and ball launch. Compare identical shots before/after; verify repeated swipes do not trigger duplicate kicks. Keep physics unchanged unless explicitly requested.
