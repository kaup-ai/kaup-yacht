# GitHub Project Tracking (Mandatory)

## Rule

Every Trellis task in this repository MUST use GitHub CLI (`gh`) to create tracking Issues and a Draft Pull Request during project initiation (the planning/立项 stage), before implementation begins.

This rule is project-wide and applies to every contributor and AI agent. Do not skip it for small tasks; at minimum, create one Issue and one linked Draft PR per task.

## Required sequence

1. **Confirm repository and auth**
   - `gh auth status`
   - `gh repo view --json nameWithOwner,defaultBranchRef`
   - Inspect existing Issues/PRs and labels so titles, labels, and references stay consistent.
2. **Prepare the plan and branch**
   - Complete the Trellis planning artifacts (`prd.md`, `design.md`, `implement.md`, context manifests).
   - Set the task branch in Trellis: `task.py set-branch <task-dir> <branch>`.
   - Create the branch (for example `feat/<slug>`), commit the planning artifacts, and push it.
3. **Create tracking Issues with `gh`**
   - Use `gh issue create --body-file <file>` for multiline bodies.
   - Create one Issue per coherent workstream or deliverable. Each Issue MUST state context, scope/checklist, acceptance criteria, dependencies, and a link to the Trellis task path.
   - Apply existing repository labels (for example `enhancement`, `documentation`) where applicable.
4. **Open a Draft PR with `gh`**
   - Use `gh pr create --draft --base main --head <branch> --title "<title>" --body-file <file>`.
   - Link every tracking Issue in the PR body (for example `Closes #12`, `Closes #13`).
   - The PR body MUST explain the problem/goal, scope, key decisions, linked Issues, Trellis planning artifacts, validation plan, out-of-scope items, and current status.
5. **Record and maintain tracking**
   - Store the branch and PR URL in Trellis task metadata and planning artifacts.
   - Push implementation commits to the same branch and update the PR checklist/evidence as work progresses.
   - Convert the Draft PR to Ready for review only after quality gates and validation pass.

## Issue body template

```markdown
## Context
<Why this workstream exists and which part of the Trellis plan it implements.>

## Scope
- [ ] <Deliverable 1>
- [ ] <Deliverable 2>

## Acceptance criteria
- [ ] <Observable, testable outcome>
- [ ] <Validation command or evidence>

## Dependencies / references
- Trellis task: `.trellis/tasks/<task-dir>/`
- Depends on: #<issue> (if any)
```

## Draft PR body template

```markdown
## Summary
<Problem and resulting behavior.>

## Scope and key decisions
- <Decision 1>
- <Decision 2>

## Linked issues
Closes #<n>
Closes #<m>

## Planning artifacts
- `.trellis/tasks/<task-dir>/prd.md`
- `.trellis/tasks/<task-dir>/design.md`
- `.trellis/tasks/<task-dir>/implement.md`

## Validation
- [ ] <automated check>
- [ ] <manual/SSR/responsive evidence>

## Out of scope / risks
- <Item>
```

## Non-compliance handling

If a task reaches implementation without tracking Issues or a Draft PR, stop and create the missing GitHub artifacts first. Do not merge or mark the task complete while the mandatory tracking links are absent.

