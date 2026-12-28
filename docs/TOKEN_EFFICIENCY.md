# Token Efficiency First

Goal: improve accepted task quality per total token consumed, not simply shorten prompts.

## Loading policy
- Discovery reads only name, description and minimal registry metadata. Prefer native client discovery; no extra model call solely for selection when native selection suffices.
- Activate only relevant skills. Read the compact SKILL.md once per task context; use references by explicit decision branch, not recursive bulk reads.
- Keep entrypoints ideally around 300–700 words or less when sufficient; this is a provisional authoring budget, not a measured optimum. Standard format limits still apply.
- References should be self-contained, indexed by problem, nonduplicative and useful beyond generic model knowledge. Avoid loading examples and evaluations unless needed.
- Reuse evidence and compact summaries across roles where the host permits; do not resend entire logs, prompts or repository trees. Invalidate summaries when source revisions change.
- Use deterministic local scripts for calculations and repeated checks. Return bounded JSON or concise summaries, with detailed local artifacts on demand.
- Use targeted verification proportional to risk, respecting mandatory gates and explicit user constraints. Stop when acceptance is supported, not after arbitrary polishing loops.
- Presentation: announce actual activation and meaningful transitions once; concise final status; no repeated banners, fabricated progress or model calls just to render status.

## Measurement and acceptance
Compare no-skill, current-skill and advanced-skill variants with same task, revision, model, tools, permissions and verification constraints. Record input/output/cached tokens separately when reported, total calls, retries, elapsed time, acceptance, defects and interventions. Include selection, reference loading, tool output and retries in end-to-end costs. Unknown usage stays unknown; do not equate characters with tokens or cache hits with zero cost. Repeat representative tasks; report median and tail costs, quality tradeoffs and sample sizes. Prefer lower cost at equivalent accepted quality; do not sacrifice security, correctness or mandatory checks. No universal savings percentage is promised.

## Tool and security constraints
No mandatory paid APIs or dependencies. Scripts must validate inputs, bound output and avoid network or project mutation by default. Respect project and host permissions. Do not include secrets in summaries or telemetry.
