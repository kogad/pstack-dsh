### Session pickup

**You own the resume point. Read the prior trail, don't redo it.**

1. Locate the prior trail: a workspace-scoped transcript path the runtime supplies, a DSH session id or session log found through the runtime's session-query tools, or a pushed branch. Read the metadata overview and last messages first, then scan back for the decision points. Parse a long transcript in a `pstack_spawn` child (`role: poteto-agent`, overlay or inherit, no `model`, instruct no writes in the prompt; follow [`../../setup-pstack/references/spawn.md`](../../setup-pstack/references/spawn.md)) per the **principle-guard-the-context-window** skill, and keep the reduced timeline in the main thread. If no transcript is available, report that limit and reconstruct from git state and the pushed branch.
2. Reconstruct operational state. The branch and worktree, what already landed (`git log`, `git diff` against the base), the open todos, the decisions made. If the user asks to continue an existing goal, read `get_goal` and resume its exact id and revision with `update_goal`. The prior trail is authoritative input. Resist the bias to re-derive it.
3. Diff done vs pending. Compare what shipped against what was planned, name the resume point, do not re-run the prior repro or redo completed work. A "let me verify from scratch" pass means you're treating the trail as untrustworthy when it's authoritative.
4. Route the remaining work to the matching playbook and pick the verdict: continue the execution, ship a finished recommendation, ratify or override a prior conclusion, or postmortem a failed run. The pickup playbook ends here. The routed playbook owns the rest.
5. Verify the inherited claims against the original goal on the real artifact (the **principle-prove-it-works** skill). A passing prior self-report is not the proof.

**Reply:** where the prior agent stopped, what you inherited vs redid (ideally nothing redone), the resume point, and the outcome.
