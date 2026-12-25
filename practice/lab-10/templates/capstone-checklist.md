# The capstone checklist

Mark an item done only when you can show the evidence. Drop an item only with a reason.

## Week 1 — Context

- [ ] `AGENTS.md` exists. If you use Claude Code, `grep -n "@AGENTS.md" CLAUDE.md` finds the import.
- [ ] `wc -l kb/ACTIVE.md` prints 100 or less, with one row per live track.
- [ ] At least three decision records exist for decisions made this week.
- [ ] A fresh session answered "what are we working on, and why?" correctly, and its answer is saved in the check-in.
- [ ] `git status` in the knowledge base is clean at the end of each session.

## Week 2 — Verification and guards

- [ ] One gate command is documented in `AGENTS.md` and passes on the default branch.
- [ ] A guard blocked a session: you broke a test on purpose, the session couldn't finish, and you saved the output.
- [ ] Permission tiers are configured, and reading secrets and force-pushing are denied.
- [ ] At least one test fixture varies the way production data varies.

## Week 3 — Parallel tracks

- [ ] 5+ sessions ran in parallel on at least two days, with session IDs recorded in the check-in. Or you stopped at a lower level because module 06's signals didn't hold, and the check-in says which signal and what you fixed.
- [ ] Every live track has a row in `ACTIVE.md` with its state and next gate, and shipped tracks were removed.
- [ ] `git worktree list` at the end of the week shows only live tracks.
- [ ] A kickoff prompt template is saved where the next session can find it.
- [ ] Module 09's security baseline holds: no permission-bypass mode outside a sandbox, and no team automation on a personal token.

## Week 4 — Review and economics

- [ ] At least three PRs have an intent statement, a fresh-context review and a triage ledger. `gh pr view <number> --comments` shows a reply on every review thread.
- [ ] Cost per merged PR is computed, with the formula and data sources written down.
- [ ] Each of your top three token sinks has one change applied.
