# Agent Orchestrator integration

Skills are standalone. Planned integration: discover metadata, select relevant skills by task and role, load only selected instructions, record provenance and version, respect project rules and permissions, and evaluate effectiveness. No automatic integration is implemented yet.

## Integration contract v1
Read registry/skills.json metadata, select relevant skills using the host planner, load only selected entrypoints and needed references. Record pinned revision and skill IDs. presentation/events.mjs provides lifecycle event construction and Markdown rendering; emit only from observed execution. Do not treat keyword suggestions as activation. Integration in the orchestrator repository is not yet implemented.

## Implemented optional integration
Agent Orchestrator commit [8e039eb](https://github.com/Uhanov/agent-orchestrator/commit/8e039eb11a5839a32a7ef68309decdfa2b792750) adds opt-in local entrypoint selection. Install reviewed library at `tools/agent-skills` in the original project and explicitly enable `skills` in owner configuration. See [integration instructions](https://github.com/Uhanov/agent-orchestrator/blob/main/docs/AGENT_SKILLS.md). Supplied skill IDs and hashes are recorded per call; actual activation is not inferred. Reference access, pinned revision enforcement, presentation wiring and real-provider evaluation remain pending.
