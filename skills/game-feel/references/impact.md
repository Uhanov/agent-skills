# impact

Anchor sound, particles, camera and haptics to a single authoritative event ID. Deduplicate feedback; cap particle counts and lifetime. Screen shake should offset presentation camera only, decay to zero, and respect reduced motion. Hitstop can alter game timing: use cosmetic freeze unless simulation changes are authorized, and test timers/input during freeze. Use restrained effects for frequent events and stronger cues for rare milestones. Avoid masking gameplay information.
