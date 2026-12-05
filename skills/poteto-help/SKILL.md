---
name: poteto-help
description: "Guides users through pstack on DeepSeek Harness: setup, /poteto-mode, role routing, and picking the skill or playbook for a task. Type /poteto-help with a question."
disable-model-invocation: true
---

# Poteto help

Answer the user's question about this pstack installation on DeepSeek Harness (DSH), give them a prompt they can send, and name the file the answer came from. For a help question, don't start the work. A pstack run spends real tokens, so let the user send the prompt.

A message that asks for work, such as "use pstack to fix this bug", is not a help question. Read the **poteto-mode** skill, do the work under it, and mention that starting each task with `/poteto-mode` keeps the discipline on.

This file maps questions to the skills that hold the answers. Those skills own the details: read the one you route to before quoting it, and trust it when it disagrees with this map.

## What this installation is

- `pstack-dsh` v0.3.0, the DSH port of [official pstack](https://github.com/cursor/plugins/tree/main/pstack). The bundled skills track official pstack 0.15.51: 57 skills, 24 principles and 33 playbooks.
- The port leaves out `statechart`, `ketchup-video`, and `make-bot-ui`; they need TLC/Lean, a video toolchain, or Cursor Routines.
- Not installed: `statechart` (needs TLC/Lean), `ketchup-video` (needs a video toolchain), and `make-bot-ui` (Cursor Routines and webhooks).
- Skill roots, first match wins: project `.dsh/skills`, project `.agents/skills`, the preset's bundled skills, the plugin's bundled skills, `~/.dsh/skills`, then `~/.agents/skills`. A user skill with the same name shadows the plugin's copy.

Most pstack skills are slash-only: they carry `disable-model-invocation`, so they are not in the model's skill catalog and load only when the user types `/name`. The pstack exceptions in this installation are the 24 elements of the `principle-*` family, `how`, `why`, `unslop`, `typescript-best-practices`, and `setup-pstack`, which the model may load on its own.

## Get set up

1. Install is already done. The plugin is in this profile and its skills ship with the package.
2. Open **Settings → pstack** to route roles. Every role inherits the conversation's route until the user picks a logged-in route for it. The page writes `$DSH_HOME/pstack-dsh.json`. `/setup-pstack` is only a pointer to that page; the two are equivalent.
3. Start a real task with `/poteto-mode`, a goal, and a check that can pass or fail.

Roles split into scalar roles such as `feature`, `bug-fix`, `how-explainer`, and `poteto-agent`, and panel roles such as `arena-runners` and `interrogate-reviewers`. A panel role needs enough logged-in routes to fill its panel.

## Start a task with `/poteto-mode`

`/poteto-mode` matches the task to a playbook, copies the playbook's steps into the todo list, and runs the other skills as the steps need them. A good prompt states the goal and how to tell it's done. It doesn't list skills: a hand-written sequence tends to drop or reorder steps the playbook keeps.

There are no Custom Modes here. Start each task with `/poteto-mode`; it applies to the turn and its subagents, not to later casual turns.

`/poteto-mode` spawns its helpers through `pstack_spawn` with a role. The DSH `subagent` tool has no model or `subagent_type` field, so to reuse the style for a subagent of your own, call `pstack_spawn` with `role: poteto-agent`. Children inherit the parent route unless the role has a route in the pstack overlay.

## Pick a skill

The default answer is `/poteto-mode`, which runs most of the others when its steps need them. Name a skill directly when the user wants more or less than the playbook gives. Read the skill before recommending it, and give one example prompt.

| The user wants to | Skill |
|---|---|
| Do any non-trivial task with rigor | `/poteto-mode` |
| Check that the agent understood their goal and the problem before it starts | `/in-your-own-words` |
| Get a prompt rewritten deeper, not bigger, before sending it | `/sharpen` |
| Learn the expert words for what they're building, and get their description rewritten with them | `/reframe` |
| Know how code works now, or where new code should live | `/how` |
| Know why code is shaped this way, or where a number came from | `/why` |
| Catch up on their own recent work on a topic | `/recall` |
| Catch up on this chat since their last message, in plain words and small visuals | `/ketchup` |
| Know what a small diff could break outside itself | `/blast-radius` |
| Settle types and module shape before code that crosses a function boundary | `/architect` |
| Get several attempts at one brief, merged into the best one | `/arena` |
| Fan out parallel workers over slices, or race them | `/swarm` |
| Have several routes review a diff and try to break it | `/interrogate` |
| Apply TypeScript rules to `.ts` or `.tsx` work | `/typescript-best-practices` |
| Strip comments before review, using a reviewer that didn't write them | `/no-comments` |
| Clean AI tells out of prose | `/unslop` |
| Write docs, an RFC, a README, a PR description, or a commit message to a standard | `/technical-writing` |
| Hear the last reply again in plain words | `/bro` |
| Give agents a scripted way to drive the app and prove behavior | `/create-verification-skill` |
| Bring a verification skill and its feature map back in line with the app | `/maintain-verification-skill` |
| Formally verify a race, invariant, or other property that tests rarely reach | `/create-formal-verification-skill` |
| Bring a formal verification back in line after the code it covers changed | `/maintain-formal-verification-skill` |
| Vet a performance number before reporting or acting on it | `/benchmark-checklist` |
| Run a large or cross-cutting change, or one to review after stepping away | `/figure-it-out` |
| Keep a decision log during a run, and review it afterward | `/show-me-your-work` |
| Route roles and reasoning budgets | `/setup-pstack` or Settings → pstack |
| Turn their own working habits into a personal mode skill | `/automate-me` |
| Turn what a finished task taught into skill edits | `/reflect` |
| Stop agents from repeating the same mistakes in this repo | `/correct` |
| Audit agent-facing prose, replace enforceable rules with code and checks, and prune the rest | `/no-prose` |
| Find their way around pstack | `/poteto-help` |

Close calls:

- `/how` explains what the code does. `/why` explains the reasons.
- `/arena` gives every worker the same brief and merges the best parts. `/swarm` splits work into slices or a race and returns one report.
- `/interrogate` reviews the diff. `/blast-radius` looks for breakage outside the diff and proves the one fact that makes the change safe.
- `/recall` rebuilds context across recent chats. `/ketchup` covers only this chat since the user's last message.
- `/figure-it-out` designs one rigorous run. The Autonomous run playbook drives one task to a finish condition.
- `/correct` starts from recurring agent mistakes and encodes fixes. `/no-prose` audits existing docs, rules, and skills top-down and deletes prose that fails blinded ablation.

Not in pstack:

- The Cursor team kit's slop-strip and UI/CLI drivers are not available here. `/unslop` and `/no-comments` are the local equivalents.
- `/loop` and `/create-skill` are Cursor built-ins. In DSH, long-running work uses `create_goal` / `update_goal` or a scheduled task.
- `statechart`, `ketchup-video`, and `make-bot-ui` are not installed.
- `/tdd` and `/teach` are shadowed by the shared `~/.agents/skills` copies in this profile: those names run the shared skills, not pstack's. pstack's versions are still in the plugin but unreachable by name while the shared copies exist.

## Playbooks and principles

Playbooks are step lists inside `/poteto-mode`, not skills, so they have no slash command. Inside `/poteto-mode`, describing the task picks one, and these phrases name one directly:

- "babysit this pr" or "check on pr 123" runs Babysit. It drives the PR to merge-ready and stops there unless the user asks to merge, land, or ship.
- "land the stack" runs Shipping.
- "take over this branch" runs Session pickup.
- "pause safely" runs Pause safely.
- "full autopilot on this queue" runs Autopilot-full. "autopilot, don't merge" runs Autopilot-stack.
- "run the eval playbook" runs Eval.

For work that spans phases or stacked PRs, asking `/poteto-mode` for a plan runs the Multi-phase plan playbook, which writes the plan and doesn't implement it.

Principles are one-rule skills that `/poteto-mode` reads and cites in its replies. There are 24 here, including `principle-explain-the-number`. The user rarely invokes one; they steer with the names, as in "apply prove it works. show me the real output." Typing `/principle-<name>` still loads one on demand.

## Fix a run that went wrong

| Symptom | Fix |
|---|---|
| A skill didn't load on its own | It is slash-only. Type `/name`; of the pstack skills, only the principles, `how`, `why`, `unslop`, `typescript-best-practices`, and `setup-pstack` are in the model's catalog. |
| A role route had no effect | Check that the route is logged in and present in Settings → pstack. The overlay applies to newly spawned children, not to one already running. |
| `pstack_spawn` fails | Check the DSH version against the plugin's peer range (`>=0.2.2-rc.5 <0.2.3-0`). Children inherit the parent route by default; an empty route list is valid. |
| A new skill in `~/.dsh/skills` is missing | Check the directory name and the `name:` frontmatter are the same kebab-case token. Body edits need no restart; the provider watches the root. |
| Parallel agents overwrote each other | Give each its own `git worktree` and put the path in its prompt. DSH `subagent` has no isolation or cloud field. |
| An overnight run moved but finished nothing | `/loop` does not exist here. Use a goal with `create_goal` / `update_goal`, or a scheduled task, with a check that can pass or fail. |
| The reply claims success from a green build | Ask for the real command, flow, stored value, or profile. That's the prove-it-works principle. |
| A skill body disagrees with the plugin docs | A user skill in `.dsh/skills` or `~/.dsh/skills` wins over the plugin's bundled copy. Edit that copy, or the plugin source if no copy exists. |

## Make pstack my own

- `/automate-me` drafts a personal mode skill from the user's own history, to use alongside `/poteto-mode`.
- `/reflect` after a session turns its lessons into skill edits the user approves.
- `/poteto-mode write a skill for <workflow>` runs the authoring playbook. The eval playbook tests a skill change blind.
- Fix a misbehaving skill in its own change, not inside the feature work where it went wrong.
- The port's provenance and deviations are recorded in `UPGRADE-0.15.51.md`.

## Reply

Lead with the answer. Give at most one example prompt in a code block, then the skill or file the answer came from. Keep it short unless the user asked for the whole map.
