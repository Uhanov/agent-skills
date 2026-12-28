# Agent Skills

An open library of original, portable skills for AI coding agents, designed around **Token Efficiency First**. Independent of [Agent Orchestrator](https://github.com/Uhanov/agent-orchestrator), with optional future integration.

## Token Efficiency First

The goal is better accepted results with fewer total tokens, not longer prompts.

- Compact skill instructions and progressive disclosure of specialized references.
- Load only skills and materials relevant to the current task.
- Prefer native skill discovery and deterministic local tools over unnecessary model calls.
- Reuse evidence, minimize repeated context and avoid unnecessary verification loops without weakening required quality gates.

See the [token efficiency policy](docs/TOKEN_EFFICIENCY.md). Actual token savings are not yet benchmarked.

## Quick start — AI coding chat (recommended)

Open your project in a coding agent with workspace and terminal access, such as Codex, Claude Code or Cursor, and paste:

```text
Set up Agent Skills in this project from https://github.com/Uhanov/agent-skills.
Read docs/INSTALLATION.md from that repository and follow the project's rules.
Add the library as a Git submodule at tools/agent-skills if appropriate,
or use an existing installation. Inspect the skills and configure native
skill discovery for this AI client where supported. Use scripts/install.mjs
with the verified client profile: preview first, then apply with permission.
Otherwise, configure
the project's agent instructions to discover relevant skills and read
only their SKILL.md and necessary references when working on tasks.
Preserve existing instructions and ask before any action requiring approval.
Verify the setup and report what is available and any limitations.
```

Then describe your development tasks normally. No separate skill-selection prompt should be necessary once discovery is configured correctly. Automatic activation depends on the client and configuration; cross-client compatibility is still being evaluated.

## Manual installation

Alternatively, clone the library or add it as a submodule:

```sh
git submodule add https://github.com/Uhanov/agent-skills.git tools/agent-skills
```

Preview the project-local installer (example for Codex):

```sh
node tools/agent-skills/scripts/install.mjs --project . --client codex
```

Review the preview, then repeat with `--apply`. Follow [Installation](docs/INSTALLATION.md) for client-specific discovery and activation verification.

## Skills

- [frontend-design](skills/frontend-design/SKILL.md)
- [visual-qa](skills/visual-qa/SKILL.md)
- [game-feel](skills/game-feel/SKILL.md)
- [game-balancing](skills/game-balancing/SKILL.md)

- [Vue/Nuxt Engineering](skills/vue-nuxt-engineering/SKILL.md)
- [Performance Optimization](skills/performance-optimization/SKILL.md)
- [Game Audio](skills/game-audio/SKILL.md)
- [Game Level Design](skills/game-level-design/SKILL.md)
- [Security Audit](skills/security-audit/SKILL.md)
- [Testing Engineering](skills/testing-engineering/SKILL.md)
- [Mobile App Release](skills/mobile-app-release/SKILL.md)
- [SEO Optimization](skills/seo-optimization/SKILL.md)
- [Backend Engineering](skills/backend-engineering/SKILL.md)
- [DevOps Engineering](skills/devops-engineering/SKILL.md)
- [RAG Engineering](skills/rag-engineering/SKILL.md)
- [SaaS Product](skills/saas-product/SKILL.md)
- [Game 3D](skills/game-3d/SKILL.md)
- [ASO Optimization](skills/aso-optimization/SKILL.md)
- [Code Review](skills/code-review/SKILL.md)
- [Debugging](skills/debugging/SKILL.md)

No mandatory paid APIs or runtime dependencies. Each skill includes a workflow, a reference guide and three evaluation cases. Practical evaluation is pending.

## Release status

Release candidate `1.0.0-rc.1` (version marker, not a published stable release). See [release checklist](docs/RELEASE_CHECKLIST.md) and [changelog](CHANGELOG.md). Agent Orchestrator is optional and is not required for installation or use.

## Development

[Roadmap](docs/ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Evaluation methodology](docs/EVALUATION.md) · [Sources and attribution](docs/SOURCES.md) · [Professional practices](docs/SKILL_DEVELOPMENT.md)

Validate with `node scripts/validate.mjs` (Node.js 22+). See LICENSE.
