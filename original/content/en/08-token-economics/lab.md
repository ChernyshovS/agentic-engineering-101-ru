---
title: "Lab 8 — What one week bought"
module: 8
kind: lab
minutes: 60
level: advanced
last_reviewed: 2026-12-14
---

# Lab 8 — What one week bought

## Goal

The Shelf team's AI bill went up by almost a third in a month. On Friday Lena has to say whether the team is wasting money. You measure the team's week of 2 to 8 November 2026 in the units from [the lesson](README.md): **cost per merged PR**, **rework rate** and **human minutes per merged PR**. You compare it with the week Lena measured in October, find **three token sinks** you can show with a number, and tell her what to change and what to leave alone.

The team's systems give you part of the week. The rest isn't in any file. Then you run the same method on your own week, in private.

## Before you start

- Your [Shelf](../../../practice/shelf/) repository, with `gh` signed in (`gh auth status`). You don't need the earlier labs merged.
- The data for this lab: copy the contents of [`practice/lab-08/`](../../../practice/lab-08/) from the course repository into `kb/metrics/` of your Shelf repository, so you have `kb/metrics/week-2026-11-02/` and `kb/metrics/economics-2026-10-05.md`. Commit and push it on `main` before you start, so your pull request holds only your results.
- One coding agent.

### Lena

Lena leads the Shelf team, as in earlier labs. She is in **Ask Lena**, on this lab's page in the Academy, just above the hand-in.

- She has what the team's systems don't show. She answers only what you ask, briefly.
- Ask one question per message, in a few words.
- Your agent can't talk to her. When the measurement needs something only she has, you ask her and you tell the agent. Don't let an agent use the chat for you.
- The Academy keeps your conversation with her and sends it with your hand-in.

If you're following the course without the Academy, ask a colleague to play Lena. Before you start, they privately decide the facts about the week that no file shows, starting with what the team paid and how long five reviews took. They answer only what you ask.

### What goes in the pull request

| File | What it holds |
| --- | --- |
| `kb/metrics/economics-2026-11-02.md` | Sources, unit numbers and the comparison with October, in the format of October's file. Under 2,500 characters. |
| `kb/metrics/sinks-2026-11-02.md` | The three token sinks and your answer to Lena. Under 2,500 characters. |

These are the team's invented numbers, so they can be public. Your own spend never goes in a pull request.

**On your own repo:** step 9 runs the same method on your own week. Keep that file out of any public repository.

## Steps

### 1. Read October and the pack (5 minutes)

Read `kb/metrics/economics-2026-10-05.md`: it is the week Lena measured, and the format you'll use. Then look at what `kb/metrics/week-2026-11-02/` holds. The window is 2 to 8 November 2026, both days included, in UTC. It ended more than a week ago, so every PR merged in it has had its 7 days to need rework.

**Checkpoint:** you can say which of October's sources are in the pack for November and which aren't.

### 2. Count merged PRs (N) and thrown-away work (U) (5 minutes)

From `merged.json`, count the PRs merged inside the window. From `closed-unmerged.json`, count the PRs closed without merging inside it. Have your agent count with a command, not by eye, and keep the command.

**Checkpoint:** N and U, each with the command that produced it.

### 3. Classify rework (R) (10 minutes)

A PR counts as reworked if it was merged in the window and needed a follow-up fix or revert within 7 days of its merge. Give the list to a fresh session and ask for every reworked PR with its follow-up as evidence. Read PR bodies when a title is ambiguous. Check at least two classifications yourself: a follow-up isn't always a fix, and 7 days means 7 days.

**Checkpoint:** R, with the evidence for every reworked PR.

### 4. Collect AI spend (S) (10 minutes)

AI spend is everything for the window: subscriptions prorated to the week (monthly fee × 12 ÷ 52), extra usage beyond the plans, API keys used by bots and CI, and per-review services. Note the plan headroom too: a flat fee hides whether you hit a limit.

**Checkpoint:** a table of spend lines, each with its source, and the total S.

### 5. Get the human minutes (M) (5 minutes)

M is the average of a timed sample of the minutes a person spent reading, deciding and unblocking, per merged PR. The lesson says where estimates go wrong.

**Checkpoint:** M, with the sample it comes from.

### 6. Compute the unit numbers and compare with October (10 minutes)

Write `kb/metrics/economics-2026-11-02.md` in the format of October's file: the sources table, the plan headroom line and the unit numbers table with each formula filled in. Add a section **Against October** with both weeks side by side for spend, cost per merged PR, rework rate, cost per net merged PR, minutes per PR, minutes for the week and U.

**Checkpoint:** every value is filled in, with its formula, and the file is under 2,500 characters.

### 7. Find three sinks and answer Lena (10 minutes)

From `reviews.json`, `machines.md` and your numbers, pick three token sinks you can show with a number. The lesson's table lists the usual ones. Write `kb/metrics/sinks-2026-11-02.md`:

- A table with one row per sink: the sink, the number that shows it, one change, and the metric that will show next week whether the change worked.
- A section **For Lena**, under 600 characters: was the week better or worse than October in cost per merged PR and rework rate, what got worse, what you'd change first, and what you'd leave alone. Give the number for each.

Reject any sink whose only evidence is an adjective. Reject any change that moves work from agents to people, or that downgrades a model without a comparison on real issues.

**Checkpoint:** three sinks, each with a number, a change and a metric, and your answer to Lena.

### 8. Hand in (5 minutes)

Open a pull request against your own `main` with your two results files. In Academy, submit its URL and write the reflection. Your conversation with Lena goes with it.

**Checkpoint:** the pull request shows only your results, and nothing in it is your own spend.

### 9. Your own week, in private (optional, 20 minutes)

Run the same method on seven days of your own agent work that ended at least a week ago. Keep the file outside any public repository.

```bash
gh pr list --state merged --author @me --search "merged:START..END" --limit 200 \
  --json number,title,additions,deletions,mergedAt
gh pr list --state closed --author @me --search "is:unmerged closed:START..END" --limit 200 --json number,title
```

Write `START` and `END` as dates, like `2026-11-02`. `gh pr list` returns only 30 results by default, so `--limit` matters. Take spend from your plan usage screens, invoices and API console. In Claude Code, `/usage` shows plan usage and a breakdown by skills, subagents, plugins and MCP servers, and `/context` shows what a new session uses before your first message ([costs documentation](https://code.claude.com/docs/en/costs)). Time your minutes on five PRs.

**Checkpoint:** your own cost per merged PR, rework rate and minutes, in a file nobody else can read.

## Done when

- [ ] N, R, U, S and M are in my results file, each with its source: a command, a file or Lena.
- [ ] Cost per merged PR, rework rate, cost per net merged PR and human minutes are computed, with the formulas filled in.
- [ ] Both weeks are side by side in **Against October**.
- [ ] Three token sinks are listed, each with a number, one change and a metric to check next week.
- [ ] My answer to Lena says with numbers whether the week was better or worse, what to change first and what to leave alone.
- [ ] My pull request holds my two results files, each under 2,500 characters, and none of my own spend.

## Reflect

In the Academy, under 600 characters: which number changed your reading of the week the most, and what would you have told Lena from the bill alone?

## Stretch

The first two each add a section to `kb/metrics/sinks-2026-11-02.md` and earn merit. The file still has to stay under 2,500 characters.

- **Price one change.** For your first sink, estimate what the change saves in a week, in dollars and in minutes, from the team's numbers. Show the arithmetic and say at what value of the metric you would undo the change.
- **Fix a sink in your own Shelf and measure it.** Wrap the test command so a passing run prints one line and a failing run prints the reason ([module 3](../03-close-the-loop/README.md)). Commit the wrapper in the same pull request and record the lines printed before and after.
- **Model A/B.** No merit: the Academy can't check a run it doesn't see. Implement one open issue from the [issue catalog](../../../practice/issues/en.md) twice, in two worktrees, with the same prompt: once with the strongest model and once with a cheaper one. Compare whether tests pass, how many corrections each needed, whether tests were edited or output hardcoded, and wall time. Decide which role, if any, you would give the cheaper model.
