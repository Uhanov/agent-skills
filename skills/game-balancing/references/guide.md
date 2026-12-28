# Balance protocol
## Measurement
Define win, loss, timeout and invalid outcome before collecting data. Count all attempts; report timeouts separately. Segment by level and policy rather than pooling unlike populations. For duration or resource use report median and tail percentiles; for rates report numerator and denominator. For independent Bernoulli samples a Wilson interval can quantify sampling uncertainty; correlated seeds or repeated players require appropriate clustered analysis.
## Experiment
Freeze baseline revision, seeds, policy versions and budgets. Compare paired outcomes and report win-to-loss and loss-to-win transitions. Avoid tuning on held-out seeds. If many variants are explored, label exploratory results. Use exact search or invariant proofs where feasible for solvability; random simulations cannot prove absence of impossible states.
## Economy
Track sources, sinks, starting balances, caps and net flow over representative sessions. Check repeat rewards, rounding, overflow, negative balances and zero-cost loops. Preserve player entitlements and avoid introducing monetization changes without approval.
## Sources
- https://www.routledge.com/Game-Balance/Schreiber-Romero/p/book/9781315156422
- https://doctor-g.github.io/game-design-concepts/level_16/
