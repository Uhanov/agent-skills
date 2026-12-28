# Installation

Clone this repository or add it as a Git submodule. Copy the desired complete skill directory into the skill discovery location documented by your AI client, or explicitly ask the agent to read its SKILL.md. Client-specific discovery paths vary. Review instructions and scripts before enabling them. No automatic installation or external calls are required.

## Setup through AI chat
Use the README prompt. Inspect the client's documented discovery path; copy or link complete skill directories only with permission, preserve existing files, and verify discovery in that client. If native discovery is unavailable, add a short project instruction pointing to the registry and relevant SKILL.md files. Optional English keyword fallback: `node tools/agent-skills/scripts/discover.mjs "responsive dashboard"`. Results are suggestions, not actual activation; multilingual and semantic selection should use the host agent. Pin the submodule revision for reproducibility. No automatic global configuration changes.
