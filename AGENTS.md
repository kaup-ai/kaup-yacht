<!-- TRELLIS:START -->
# Trellis Instructions

These instructions are for AI assistants working in this project.

This project is managed by Trellis. The working knowledge you need lives under `.trellis/`:

- `.trellis/workflow.md` — development phases, when to create tasks, skill routing
- `.trellis/spec/` — package- and layer-scoped coding guidelines (read before writing code in a given layer)
- `.trellis/workspace/` — per-developer journals and session traces
- `.trellis/tasks/` — active and archived tasks (PRDs, research, jsonl context)

If a Trellis command is available on your platform (e.g. `/trellis:finish-work`, `/trellis:continue`), prefer it over manual steps. Not every platform exposes every command.

If you're using Codex or another agent-capable tool, additional project-scoped helpers may live in:
- `.agents/skills/` — reusable Trellis skills
- `.codex/agents/` — optional custom subagents

Managed by Trellis. Edits outside this block are preserved; edits inside may be overwritten by a future `trellis update`.

<!-- TRELLIS:END -->

## Project-Wide Mandatory Rules

These rules are maintained outside the managed Trellis block so they survive `trellis update` and apply to every task in this repository.

### GitHub tracking at project initiation

Every new project, feature, or Trellis task in this repository MUST use GitHub CLI (`gh`) to create tracking artifacts during project initiation (when the Trellis task is created and planned), before implementation begins:

1. Work on a dedicated feature branch and create one or more GitHub Issues with `gh issue create` covering the task's workstreams, scope, acceptance criteria, and tracking links.
2. Open a Draft Pull Request to `main` with `gh pr create --draft` and link every tracking Issue in the PR description (`Closes #...` / `Refs #...`).
3. Record the branch and PR URL in the Trellis task metadata/artifacts, and keep the PR description, checklist, and validation evidence updated throughout implementation.
4. Do not start implementation until the tracking Issues and Draft PR exist.

See [`.trellis/spec/guides/github-project-tracking.md`](.trellis/spec/guides/github-project-tracking.md) for the required workflow and templates.
