# Interaction guide
## Timing
Instrument input receipt, state acceptance, first visible response and impact using one monotonic clock where possible. Software timestamps are not physical input-to-photon measurements. Report sample count and median/tail latency; do not infer latency from FPS alone.
## Control and motion
Inspect dead zones, gesture thresholds, coordinate transforms, input buffering and cancellation. Avoid changing thresholds without testing intended and accidental inputs. For existing fixed-step simulations preserve step size and determinism; interpolate rendering where appropriate, bound catch-up work, and test variable render rates. Do not rewrite an engine merely to adopt a pattern.
## Feedback
Use anticipation, impact and recovery to communicate state. Align sound, animation and haptics with the authoritative event; avoid duplicate triggers. Keep screen shake, particles and flashes subordinate to readability; respect mute and reduced-motion preferences. Clean up timers and animation callbacks on interruption.
## Sources
- https://shop.elsevier.com/books/game-feel/swink/978-0-12-374328-2
- https://gafferongames.com/post/fix_your_timestep/
