# 30-day plan — Shelf, 16 November to 13 December 2026

Tomás Ferrer. Written on 16 November 2026.

## Baseline (from lab 1)

| Metric | Value | How I measured it |
| --- | --- | --- |
| PRs merged (mine) | 24 in 28 days, 6 a week | Lab 1 stretch command, window `2026-10-19..2026-11-15`, run on 16 November |
| Cycle time, PR opened → merged (median) | 26 h | Same command, same window |
| Peak sessions in parallel | 1 | My notes |
| Time waiting on an agent (per day) | 2 h | My notes |
| Rework | not measured | |
| Cost per merged PR | not measured | |

## Week 1 — Context (16 to 22 November)

Goal: a fresh session answers "what are we working on, and why?" without me explaining.

Deliverables (each with how to verify it):

- `AGENTS.md` is a map with the build, lint and test commands. `wc -l AGENTS.md` prints under 150.
- `CLAUDE.md` imports it. `grep -n "@AGENTS.md" CLAUDE.md` finds the line.
- `kb/ACTIVE.md` has one row per live track. `wc -l kb/ACTIVE.md` prints 100 or less.
- Three decision records in `kb/decisions/`, dated this week.
- A fresh session's answer, saved in the check-in.

Metric: times a day I re-explain context to an agent (tally).

Risks in this repository: `AGENTS.md` is 640 lines today and loads in every session. Two of us commit to the knowledge base.

## Week 2 — Verification and guards (23 to 29 November)

Goal: the agent can't call work done while checks fail.

Deliverables (each with how to verify it):

- One gate command, `scripts/gate.sh`, documented in `AGENTS.md`. It passes on `main`.
- A Stop hook that runs the gate. I break a test on purpose, the session can't finish, and I save the output.
- Permission tiers: tests and read-only commands allowed, push and PR creation ask, secrets and force-push denied.
- One fixture that varies the way real Goodreads exports vary.

Metric: share of my PRs that pass CI on the first run.

Risks in this repository: a passing test run prints 1,400 lines. I'm at a conference on 26 and 27 November.

## Week 3 — Parallel tracks (30 November to 6 December)

Goal: several real tracks at once, in worktrees. Target: 5+ sessions in parallel on at least two days.

Deliverables (each with how to verify it):

- Session IDs from my two busiest days, in the check-in.
- One row per live track in `kb/ACTIVE.md`. Shipped tracks removed.
- `git worktree list` at the end of the week shows only live tracks.
- A kickoff prompt template in `kb/kickoffs/TEMPLATE.md`.
- Module 09's security baseline holds.

Metric: peak sessions in parallel, and PRs merged in the week.

Risks in this repository: `shelf/store.py` is touched by almost everything. Lena reviews and merges my PRs.

## Week 4 — Review and economics (7 to 13 December)

Goal: every PR gets an agent review that I close by decision, and I know what a merged PR costs me.

Deliverables (each with how to verify it):

- Three PRs with an intent statement, a fresh-context review and a triage ledger, in `kb/reviews/`.
- Cost per merged PR, with the formula and the sources.
- One change for each of my top three token sinks.

Metric: cost per merged PR, and PRs merged in the week.

Risks in this repository: the review bot runs on the team's API key, not on my plan.

## Check-ins

Day and time: Fridays, 16:00.
Buddy: you.
