# 30-day retrospective — Shelf, 16 November to 13 December 2026

Draft. Tomás Ferrer, 14 December 2026. I show it to Lena after you've read it.

## What I'll tell Lena

1. The plan more than doubled my output: 6 PRs a week before, 14 in week 4.
2. My PRs merge almost four times faster: a median of 26 h before, 7 h in week 4. Parallel tracks did that.
3. I wait much less for agents: 2 h a day before, 35 minutes now.
4. Quality held: no rework in week 4. The gate and the guard do their job.
5. Six sessions in parallel worked. Next month I go to eight and aim for 20 PRs a week.

## Context

- Repository (kind, size, language) and team size: Shelf, a Python CLI. Three of us.
- Agents and plans used: one coding agent on my own plan. The review bot runs on the team's API key.
- What else happened this month that affects the numbers: the conference on 26 and 27 November.

## Before and after

| Metric | Baseline | Week 4 | Change | Source | Confounders |
| --- | --- | --- | --- | --- | --- |
| Peak sessions in parallel | 1 | 6 | +5 | check-ins | none |
| PRs merged in the week | 6 | 14 | +133% | `gh pr list` | none |
| Cycle time, PR opened → merged (median) | 26 h | 7 h | −73% | `gh pr list` | none |
| Time waiting on an agent (per day) | 2 h | 35 min | −71% | my notes | none |
| Plan usage or tokens | | within the plan | | plan page | |
| Cost per merged PR | not measured | $4.60 | | `evidence/output/week-4-cost.md` | |
| Human minutes per PR | | | | | |
| Rework (merged PRs that needed a follow-up fix or revert within 7 days) | not measured | 0 of 14 | | `gh pr list` on 14 December | none |

## What the PRs changed

- #371 Stats: export as CSV. Clubs can share their numbers.
- #379 Shell completion for bash. Faster for anyone at a terminal.
- #373 CLI argument parsing refactor. Adding a flag is now three lines.

## Deliverables

See the four check-ins. Dropped: the three token sinks (week 4), with the reason there.

## Keep

Everything. The four layers work.

## Change

More sessions.

## Drop

Nothing.

## Surprises

How fast week 4 went.

## Promotions

Three: see the check-ins.

## Costs

Money: my plan, nothing extra. Attention: Thursday of week 3 was too much. Sleep: fine.

## Next 30 days

1. Eight sessions in parallel.
2. 20 PRs a week.
3. Show Lena the plan so she can run it too.

## One practice to share

The kickoff prompt template.
