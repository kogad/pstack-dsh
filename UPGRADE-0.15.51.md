# pstack 0.15.51 text sync

## Provenance

This candidate ports the Markdown skills from upstream `cursor/plugins`,
`pstack/`, at commit `aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb`
(2026-12-04, version 0.15.51). The previous port, v0.2.6, pinned upstream
0.15.0 at `71ed0d1076fec562c1b74ee353121a8d00f75382`; see
[UPGRADE-0.15.md](./UPGRADE-0.15.md).

Playbooks and principles are poteto's. Only the DSH call layer, paths, and a
few harness-specific references are rewritten here.

## Included

- All 46 bundled skills updated from 0.15.0 to 0.15.51.
- Ten new playbooks: `in-your-own-words`, `sharpen`, `reframe`, `ketchup`,
  `benchmark-checklist`, `correct`, `no-prose`, `poteto-help`,
  `create-formal-verification-skill`, `maintain-formal-verification-skill`.
- The new `principle-explain-the-number`, model-invocable like the other 23.
- 57 skills total: 24 principles and 33 playbooks.
- `poteto-mode/worker.md` from upstream, and the upstream playbook edits. The
  retired Orchestrate playbook and its `scripts/orch` helper are deleted, as
  upstream deleted them.
- `how`, `why`, `architect`, `interrogate`, and `reflect` now use their
  upstream single-file shape; the old `references/` files are deleted.

## DSH choices preserved

- `pstack_spawn` still receives role keys, not Cursor model slugs. The overlay
  in `$DSH_HOME/pstack-dsh.json` selects logged-in routes and reasoning effort;
  a role with no route inherits the parent.
- Model-routing paragraphs from upstream are replaced by overlay wording. No
  skill names a Cursor or Grok model slug.
- `Task`, `subagent_type`, `readonly`, `environment: "cloud"`, and
  `cloud_base_branch` are gone. Skills call `pstack_spawn` with a role and, for
  panels, a `route_index` when the overlay lists routes.
- Cursor transcript paths become the DSH session log or runtime session-query
  tools. Cursor `/loop` becomes `create_goal` / `update_goal` or a scheduled
  task.
- Cursor worktree/cloud isolation becomes a parent-created `git worktree` path
  in the child's brief.
- `cursor-team-kit` commands are not shipped. `/unslop` and `/no-comments`
  remain, and UI/CLI work drives the real app.
- `setup-pstack` remains the DSH Settings → pstack pointer; the upstream Cursor
  model-rule writer is not ported.
- `make-bot-ui` is excluded (Cursor Routines and webhooks).
- `statechart` is excluded until its TLC/Lean toolchain is exercised on DSH.
- `ketchup-video` is excluded until a video toolchain is available.

## Verification boundary

Static checks cover skill counts, frontmatter names, the model-invocable
principle set, forbidden Cursor/Grok call sites, retired roles, and the Arena
DSH handoff contract. `pnpm test` runs those checks. Live skill behavior,
`pstack_spawn` routing, and the Settings page require a running Host; passing
the text checks does not prove those.

## Updating again

The sync is a text port, not a merge. For a later upstream release:

1. Pin the new upstream commit and replace `skills/` with its tree.
2. Re-apply the DSH substitutions listed above, using the previous port's
   diff as the reference for harness wording.
3. Add or remove skills to match the upstream set, except the explicit
   exclusions.
4. Run `pnpm test` and the static scan.
