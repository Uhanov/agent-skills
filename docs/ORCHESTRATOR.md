# Agent Orchestrator integration

Skills are standalone. Planned integration: discover metadata, select relevant skills by task and role, load only selected instructions, record provenance and version, respect project rules and permissions, and evaluate effectiveness. No automatic integration is implemented yet.

## Integration contract v1
Read registry/skills.json metadata, select relevant skills using the host planner, load only selected entrypoints and needed references. Record pinned revision and skill IDs. presentation/events.mjs provides lifecycle event construction and Markdown rendering; emit only from observed execution. Do not treat keyword suggestions as activation. Integration in the orchestrator repository is not yet implemented.
