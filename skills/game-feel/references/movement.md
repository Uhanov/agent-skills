# movement

For existing fixed-step simulation accumulate elapsed time, step at fixed dt and interpolate previous/current render state with alpha=accumulator/dt. Bound catch-up work and define pause/resume behavior; do not silently change authoritative time. For cosmetic smoothing use alpha=1-exp(-k*dt), where k is response rate and dt seconds. Avoid per-frame constant lerp when frame-rate independence matters. Test identical input traces at multiple render rates. Source: https://gafferongames.com/post/fix_your_timestep/
