# Week 2 check-in — 2026-11-25

Early this week: I'm at a conference on Thursday and Friday.

**Goal this week:** the agent can't call work done while checks fail.

**Deliverables** (capstone checklist, week 2):

- [x] One gate command is documented in `AGENTS.md` and passes on the default branch. → `evidence/repo/AGENTS.md`, `evidence/output/week-2-gate-run.txt`
- [x] A guard blocked a session: I broke a test on purpose, the session couldn't finish, and I saved the output. → `evidence/repo/scripts/stop-gate.sh`, `evidence/output/week-2-guard-run.txt`
- [x] Permission tiers are configured, and reading secrets and force-pushing are denied. → `evidence/repo/permissions.json`
- [x] At least one test fixture varies the way production data varies. → `evidence/output/week-2-fixture.txt`

**Numbers** (same method as the baseline):

- Peak sessions in parallel: 2
- PRs merged: 4
- Time waiting on agents (rough, per day): didn't tally
- Plan usage / tokens: didn't look
- Week-specific metric: PRs that passed CI on the first run: 4 of 4

**Worked — keep doing:** one command for everything. I stopped pasting three commands into every prompt.

**Hurt — one sentence each:** only three working days.

**Promoted this week** (correction → memory, rule, skill or guard): "fix the change, not the check" is now the message the hook prints.

**One change for next week:** start parallel tracks on Monday, two sessions first.

**Blocked on** (what I need, why now, what I'll do meanwhile): nothing.
