# Simulation protocol

Define success, failure and timeout explicitly. Report denominators including timeouts. Separate tuning seeds from held-out evaluation seeds. Compare paired outcomes under unchanged policies; report median and tail percentiles for continuous metrics and counts/rates for discrete outcomes. Detect impossible states, infinite loops, dominant exploits and resource starvation. Never claim solvability from a finite random simulation alone.

Example: tune ten puzzle levels. Compare novice and experienced heuristic policies over identical seeds; verify no illegal moves or resource creation. Report levels with disproportionate failure and recommend human playtests.
