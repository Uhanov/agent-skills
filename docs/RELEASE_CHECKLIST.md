# Standalone release acceptance

Baseline: main c302981, GitHub Actions run 52378797534 succeeded. Ten recent Linux/Node 22 runs succeeded. New cross-platform matrix is pending.

## Technical gates
- [ ] All six OS/Node matrix jobs pass (Linux, macOS, Windows; Node 22/24).
- [ ] Install all 20 skills and subsets into fresh projects; repeat without changes; preserve conflicting owner files.
- [ ] Verify registry, links, analyzer invalid inputs and bounded discovery.
- [ ] Confirm no orchestrator, paid API, network or global installation dependency.
- [ ] Review licensing, source attribution and release archive contents.

## Client and practical gates
- [ ] Verify actual Codex, Claude Code and Cursor versions and native discovery paths; positive and negative activation cases.
- [ ] Run matched tasks with and without skills, record acceptance, regressions, interventions and reported tokens using EVALUATION.md.
- [ ] Verify actual presentation behavior; distinguish supplied instructions from observed activation.
- [ ] Record unsupported clients or missing metrics explicitly.

## Publication
Only publish stable v1.0.0 after reviewing the evidence and owner approval. Do not promise token savings without measurements. Keep the optional orchestrator integration independent of standalone release.
