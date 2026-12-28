# Professional skill development plan

This is a planned scope and research bibliography, not a claim that all materials have been reviewed or implemented. Write original guidance; respect source licenses. Apply TOKEN_EFFICIENCY.md throughout.

## Common architecture
Use standard SKILL.md metadata and concise decision workflows; references grouped by task, examples for difficult decisions, optional deterministic scripts, and evals. Add resources only when they provide actionable value. Use progressive disclosure, precise positive and negative activation, composability, portability, risk-dependent degrees of freedom, feedback loops, and comparative evaluation. Test different clients/models before claiming compatibility. Prefer native discovery; keep registry, versioning, installation and presentation lightweight.
Sources: https://agentskills.io/specification ; https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices

## Frontend Design
- Hierarchy, typography, layout, spacing, color, semantic tokens, responsive/container layouts, reusable components.
- Interaction states, accessibility, usability heuristics, motion, dark mode, forms, data visualization, critique and anti-patterns.
- Candidate tools: contrast calculation, token consistency checks, typography scale. Examples: dashboard, settings, responsive forms.
Sources: https://www.w3.org/TR/WCAG22/ ; https://www.nngroup.com/articles/ten-usability-heuristics/ ; https://web.dev/learn/design/ ; https://m3.material.io/ ; https://developer.apple.com/design/human-interface-guidelines/ ; https://www.refactoringui.com/ ; https://ui.shadcn.com/ ; https://github.com/anthropics/skills/tree/main/skills/frontend-design

## Visual QA
- Deterministic screenshots, pixel comparison, responsive and cross-browser coverage, overflow/clipping/overlap, accessibility, keyboard/touch, state and animation coverage.
- Performance metrics, baseline review, runtime/network errors, severity and independent visual acceptance.
- Candidate tools: bounded browser diagnostics and screenshot comparison using existing project tooling; never claim unseen visual acceptance.
Sources: https://playwright.dev/docs/best-practices ; https://playwright.dev/docs/test-snapshots ; https://storybook.js.org/docs/writing-tests/visual-testing ; https://github.com/dequelabs/axe-core ; https://developer.chrome.com/docs/lighthouse/overview/ ; https://github.com/mapbox/pixelmatch

## Game Feel
- Input latency/buffering, gesture thresholds, movement and inertia, interpolation/fixed timestep, easing, anticipation, squash/stretch, follow-through, overshoot.
- Hitstop, camera shake/dynamics, particles/trails, audio/haptics, game juice, mobile controls, frame pacing, interruption and reduced motion.
- Candidate tools: frame-time and input-event statistics, easing curves. Examples: arcade, puzzle, platformer. Parameter ranges must be contextual, not universal defaults.
Sources: Steve Swink, Game Feel; https://gafferongames.com/post/fix_your_timestep/ ; https://www.youtube.com/watch?v=Fy0aCDmgnxg ; https://www.youtube.com/watch?v=AJdEqssNZ-U ; https://easings.net/ ; https://gameprogrammingpatterns.com/ ; https://gsap.com/docs/v3/

## Game Balancing
- Difficulty/learning curves, flow, progression, rewards, sources/sinks, feedback loops, risk/reward, probability and expected value.
- Seeded Monte Carlo, sensitivity, solvability, exploit detection, player policies, dynamic difficulty, statistics, playtesting and A/B testing.
- Candidate tools: simulation summaries, economy flow, difficulty curves and paired comparisons. Distinguish sampled evidence from proof.
Sources: Ian Schreiber and Brenda Romero, Game Balance; Jesse Schell, The Art of Game Design; https://gamebalanceconcepts.wordpress.com/ ; https://gamedesignconcepts.wordpress.com/ ; https://machinations.io/docs ; https://www.itl.nist.gov/div898/handbook/

## Delivery gates
1. Research and implement focused resources with examples and decision rules.
2. Implement and test only useful deterministic tools, with input validation and bounded output.
3. Validate metadata, references, security and portability.
4. Implement discovery, installation, versioning and compact presentation.
5. Run quality and token-cost comparisons; refine based on evidence before project integration.
