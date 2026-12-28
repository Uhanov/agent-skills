# Installation

Clone this repository or add it as a Git submodule. Copy the desired complete skill directory into the skill discovery location documented by your AI client, or explicitly ask the agent to read its SKILL.md. Client-specific discovery paths vary. Review instructions and scripts before enabling them. No automatic installation or external calls are required.

## Setup through AI chat
Use the README prompt. Inspect the client's documented discovery path; copy or link complete skill directories only with permission, preserve existing files, and verify discovery in that client. If native discovery is unavailable, add a short project instruction pointing to the registry and relevant SKILL.md files. Optional English keyword fallback: `node tools/agent-skills/scripts/discover.mjs "responsive dashboard"`. Results are suggestions, not actual activation; multilingual and semantic selection should use the host agent. Pin the submodule revision for reproducibility. No automatic global configuration changes.

## Smart installer (project-local)

The Node 22+ installer supports explicit client profiles: Codex `.agents/skills`, Claude Code `.claude/skills`, Cursor `.cursor/skills`. These are intended project paths; verify against the installed client before applying. Preview is default:

```sh
node tools/agent-skills/scripts/install.mjs --project . --client codex
```

After reviewing the preview and obtaining any required permission, repeat with `--apply`. Optional `--skills game-feel,visual-qa` installs a subset. Copies complete skill directories, preserves existing content, blocks the entire apply on differing destination files, rejects symlink destinations, and reports identical copies as unchanged. It does not update global settings, install dependencies, or verify native activation. To update a conflicting copy, review differences and obtain explicit approval; no automatic overwrite. The AI chat should perform these steps on behalf of the user and test activation in the actual client.

After setup, configure the agent to follow [skill presentation](PRESENTATION.md): show concise actual activation and outcome by default, using native indicators or Markdown. Do not add a separate model call for rendering.
