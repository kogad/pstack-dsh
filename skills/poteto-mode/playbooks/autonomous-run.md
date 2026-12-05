### Autonomous run

**You own the exit condition. Define done, then drive to it without stopping.**

1. State the exit condition as a checkable predicate before the first iteration (tests green, repro fixed, all N PRs merged, pixel-diff zero).
2. Pick the wake mechanism. Drive the run with the DSH goal tools: read `get_goal` before changing an existing goal, use `create_goal` when none exists, and `update_goal` to continue the exact revision on the human's request. Follow the tools' lifecycle gates. An event to watch (CI, a merge, a ref advancing) gets a background `pstack_spawn` watcher (`role: poteto-agent`, overlay or inherit, no `model`) whose settlement notice wakes you, with a long time-based check as fallback only when the runtime offers a scheduled task. No event gets a fixed-interval heartbeat, and do not promise timed wakeups or unattended polling. If the goal tools are absent, keep working in this conversation and leave a checkpoint when you stop. Follow [`../../setup-pstack/references/spawn.md`](../../setup-pstack/references/spawn.md).
3. Each iteration makes the smallest change the evidence justifies, verifies it against the predicate, commits if it advanced, discards changes that didn't help. Belt-and-suspenders that "might help" gets reverted, not left to ride.
   Sequence the work via the **sequence-verifiable-units** principle skill, verifying each unit before the next instead of batching checks at the end.
4. Mid-run discoveries that support the goal are yours. Address broken skills, related bugs, flaky verifiers, review noise, tooling failures, orphaned follow-ups, and fixable drift yourself via poteto-mode. Put out-of-band fixes in their own PR. Do not park reversible work for the human or use `ask_user_question`. Surface only irreversible actions, genuine product or preference calls no experiment can settle, or a real dead end. Keep the predicate as the main drive, and return to it after each side fix.
5. Checkpoint every iteration via the **show-me-your-work** skill, a row for what changed and whether the predicate moved.
6. Stop when the predicate is met and mark the goal complete only after verification. A plateau is not a stop, so keep going and pivot your approach to push past it. Surface a genuine dead end rather than spinning, and never relax the predicate to declare victory.

**Reply:** the exit condition, iterations run, what landed, what was discarded, final predicate state.
