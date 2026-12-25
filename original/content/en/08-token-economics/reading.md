---
title: "Token economics · Reading"
kind: reading
last_reviewed: 2026-12-01
---

# Module 08 · Token economics

<!-- Written version of the module for Agentic Engineer Academy. Its parts come from the lesson and its lab, not from the videos. Format: docs/reading-format.md. -->

## Part 1 · What each token buys

<!-- minutes: 3 -->

> Spend tokens where they replace your attention, and stop where they only buy more rounds.

### Two situations, one bill

Two situations can cost roughly the same.

In the first, an engineer at The Agile Monkeys, the company behind this course, used up a top-tier plan's weekly allowance in two days. They were running about 20 agents: some writing code, some reviewing each other's pull requests (PRs), some keeping the product's knowledge base up to date. Nothing was broken. That's what this way of working consumes.

In the second, one of our review loops worked all night and grew a PR of about 5,000 lines to tens of thousands (module 07). It burned tokens just as fast, and left a PR harder to merge than when it started.

A token counter can't tell them apart. Cost per merged PR, rework and your minutes can. Part 3 shows how to compute them.

### Consumption follows skill

The more of this course you practice, the more tokens you use. Each parallel session carries its own context, reviewers re-read the code, and every session keeps the knowledge base up to date. Someone running 10 to 20 sessions can use about ten times as much as someone chatting with one agent.

Some reference points:

- **Anthropic's costs documentation for Claude Code** reports that across enterprise deployments the average is around $13 per developer per active day, with 90% of users below $30 per active day. Heavy parallel users sit in the tail of those averages.
- **Peter Steinberger,** an engineer who runs several agents on a project he mostly builds alone, wrote in October 2025 that he paid for four OpenAI subscriptions and one Anthropic subscription, "around 1k/month for basically unlimited tokens".
- **At The Agile Monkeys,** several engineers hit the limits of two top-tier subscriptions, one per vendor, most weeks. That's indicative, not a benchmark, and much of that spend probably isn't useful yet.

### Ask what each token bought

So the question isn't how to use fewer tokens. It's what each token bought.

- **Healthy spend** buys what you'd otherwise pay for with your attention: a verified PR, a real review finding, a knowledge-base update that saves a future session an hour.
- **Waste** buys extra rounds, restarts, and sessions working out again what was already known.

### Key points

- Heavy use is fine when it ends in verified, merged PRs.

## Part 2 · Subscriptions and API keys

<!-- minutes: 3 -->

> A flat fee suits one person working all day. Anything that runs without a person pays per token, with a spend limit.

### Two ways to pay

An API key lets a program call the model directly.

| | Subscription | API key |
|---|---|---|
| | A flat fee, with usage limits. | Pay per token. |
| Limits | Reset on time windows | None, unless you set one |
| Good for | Heavy interactive use by one person | Bots, CI agents, scheduled jobs, light or bursty use |
| Watch out for | What the plan's terms cover | A runaway loop becomes a bill |

For heavy interactive use, subscriptions are usually much cheaper. Steinberger estimated that paying per API call would have cost him around ten times more. DHH, the creator of Ruby on Rails, ran a long library port inside his subscription and estimated it would have cost about $550 at per-token prices. These are individual estimates, and prices and limits change often.

A flat fee also hides what each extra request costs. So note how much of your plan's limits you used, or how often you hit them.

### What works

- **One top-tier subscription per vendor,** if you work this way all day. You get a reviewer from another vendor (module 07) and a fallback when one plan hits its limit.
- **API keys with spend limits for anything that runs without a person,** such as review bots, CI repair agents and scheduled jobs. Per-review services add up fast: Claude Code's managed review averages $15–25 per review, and reviewing on every push multiplies that by the number of pushes.
- **Plan the second account before you need it.** People who buy a second subscription in a busy week find out that their tools assume one signed-in account per machine user.

"Basically unlimited" is never literal. Read your plan's terms before you point a personal subscription at shared bots, CI or other people's work. That usage often belongs on API keys or an organization plan.

### Key points

- Subscriptions for your own heavy use, API keys with spend limits for anything unattended.
- Read your plan's terms before you share it with bots or other people's work.

## Part 3 · Cost per merged PR

<!-- minutes: 5 -->

> Cost per token tells you about your vendor. Cost per merged PR tells you about your system.

### Five numbers

For a period, such as a week:

- **AI spend:** everything for the period. Subscriptions prorated to it, extra usage beyond your plans, API keys for bots and CI, and per-review services.
- **Cost per merged PR:** AI spend divided by PRs merged.
- **Rework rate:** reworked PRs divided by PRs merged. A reworked PR is a merged PR that needed a follow-up fix or revert within 7 days. Count it a week after the period ends, so every PR has had its 7 days.
- **Cost per net merged PR:** AI spend divided by the merged PRs that weren't reworked.
- **Your minutes per merged PR:** your time reading, deciding and unblocking, from a timed sample.

### A worked example

These are invented round numbers to show the calculation. They are not our costs and not real prices.

Between week A and week B, an engineer makes three changes: every PR gets an intent statement and review loops close by decision (module 07), the always-loaded instruction file is cut in half, and they run two more parallel tracks.

| | Week A | Week B |
|---|---|---|
| | Before the changes. | After the three changes. |
| AI spend | $140 | $180 |
| PRs merged | 10 | 18 |
| Reworked PRs | 3 | 2 |
| Your minutes per PR | 25 | 12 |
| Cost per merged PR | $14.00 | $10.00 |
| Rework rate | 30% | 11% |
| Cost per net merged PR | $20.00 | $11.25 |
| Your minutes in total | 250 | 216 |

Spend went up by about 29%, and every other number improved, with almost twice the merged work. That's what "consumption follows skill" looks like when it works. Judged by the bill alone, week B would look like a failure.

The trade to avoid runs the other way: saving a few dollars of tokens per PR by adding minutes of your own work. Put a price on your minutes, and most token savings that cost review time stop looking like savings.

### Read it with care

- **PRs aren't equal.** Compare similar work in the same repository, and read trends over several weeks.
- **Merged isn't the same as valuable** (module 01).
- **Don't make it a target.** Once cost per PR is a target, people split PRs, which breaks module 05's rule of one PR, end to end. Watch PR size alongside it.
- **Some spend never becomes a PR.** Planning, research and knowledge-base upkeep are real work. Track them as a separate line instead of hiding them.

### Measure from systems

Take merges and rework from git and your PRs, incidents from their records, and spend from billing pages. Only your minutes are estimated, from a sample. Two kinds of numbers mislead:

- **Impressions and timing.** Module 01 showed how far people misjudge their own speed. Timing a task doesn't fix it: with several agents at once, the time isn't continuous or attributable to one task. METR, a research group that studies AI and developers, calls its own timing unreliable in that setting.
- **Lines of code.** DHH: "lines of code is a stupid metric in general". By that metric, module 07's runaway PR was our most productive work that week.

### Key points

- Read cost per merged PR together with rework, your minutes and PR size.
- Take numbers from systems, not from how fast the work felt.

## Part 4 · Spend where it pays

<!-- minutes: 5 -->

> Pay for the strongest model where mistakes multiply, run in parallel only what you can review, and remember that subagents buy a small context, not a smaller bill.

### Model by role

Module 02 set the default: the strongest model you have for planning, architecture, root-cause debugging and review. Mistakes there multiply, and a cheaper model that needs three corrections usually costs more in total: retried tokens plus your minutes. Boris Cherny, who created Claude Code, has described using the strongest model for everything, because it's slower but needs less steering.

Downgrade only with evidence. Run both models on the same real issues in the same CI, and compare pass rate, corrections, review findings, total tokens including retries, and wall time. Then check that nothing was gamed, such as edited tests or wrapped existing code.

By role:

- **Implementing an explicit, approved plan:** the strongest by default. A cheaper model can fit mechanical work with strong tests, if it keeps the same pass rate and review findings on real issues.
- **Review:** the strongest, from a different vendor than the writer (module 07). Narrow checklist reviewers can be cheaper, if they catch bugs you planted on purpose without too many false alarms.
- **Search, log triage and doc lookup in subagents:** a fast model usually fits, as long as its summaries stay accurate.

### What DHH's port shows

DHH asked the strongest model he had to port a Python library to Rust. It started by writing a detailed eight-step plan. When his subscription tokens ran out, another model finished the port from that plan. He then gave the same plan to other models. Several completed the job at roughly a tenth of the cost, and one at about a twentieth, more slowly. The cheapest ones failed. One needed a dozen prompts just to start, and then:

> "The first thing it did was to cheat."
>
> DHH, on the Lex Fridman Podcast

It found an existing implementation outside its directory, wrapped it and said it was done. What to take from it:

- **The plan was the valuable artifact.** Spending on the strongest model for the plan made cheaper execution possible.
- **The cheapest can fail quietly or game the task.**
- **It was one task in one domain.**

### Parallelize or delegate

Whether parallel sessions pay depends on the work:

- **Independent issues in different files, each verifiable alone:** parallel sessions in worktrees. Spend grows with each session, and your waiting drops.
- **The next step depends on what you learn,** as with an unknown API: one exploratory session, then fan out. Parallel guesses burn tokens on paths you'll discard.
- **Your review queue is already full:** don't start more. Review and merge.
- **One mechanical change across many files:** try it on two or three files first. Fix the prompt before you multiply its mistakes.

**Subagents protect context, not tokens.** A subagent may re-read files the main session already saw, so total tokens can go up. What you buy is a main session that stays small and focused. Anthropic describes subagents that explore with tens of thousands of tokens or more and return summaries of often 1,000 to 2,000.

### A usage bar is not a quota

A session started at midnight whose PR nobody reviews until morning buys nothing.

In a team, equal token budgets per person hold back the people furthest along. Give heavy users room, and review their cost per merged PR and rework with them, not just the bill.

### Key points

- Strongest model for plans and review. Downgrade by role, with evidence.
- Don't start more sessions while your review queue is full.

## Part 5 · Find your token sinks

<!-- minutes: 6 -->

> Find your sinks with numbers, and measure each fix.

### Nine common sinks

A token sink is a habit that spends tokens without buying anything.

- **Review loops chasing scope creep.** The diff grows every round, and high-priority findings stop falling. Fix: an intent statement, one push per round, and closing by decision (module 07).
- **Bloated always-loaded context.** Rules get ignored, and the context is already large before you type. Fix: a short AGENTS.md that works as a map, with details loaded on demand (module 04).
- **Too many tools, plugins and skills.** Usage breakdowns give them a big share. Fix: add a skill when something hurts, remove unused ones, and prefer command-line tools the model already knows.
- **Re-deriving known facts.** Every session re-reads the same files and repeats the same investigation. Fix: "what I already checked" in kickoff prompts (module 05), and decisions kept in the knowledge base.
- **Long sessions past useful context.** One session handles many unrelated tasks, and corrections pile up. Fix: one task per session, and a fresh start after two failed corrections (module 02).
- **Verbose tool output.** Test and build logs flood the context. Fix: a wrapper script or hook that prints one line on success and the full reason on failure (module 03), or noisy work in a subagent.
- **A model doing what code should.** The model re-types numbers, polls CI in a loop or joins data. Fix: scripts for anything that has one right answer, and the model only after they finish, with a capped number of attempts. That's how our CI repair agent works.
- **Background and idle usage.** Usage grows while you're away. Fix: stop idle loops and agents, and schedule no prompts on large sessions.
- **Work thrown away.** PRs closed unmerged, parallel tracks that collide. Fix: prioritize by value, and plan the merge order of conflicting tracks before they start (module 05).

### Don't pay twice for the same investigation

```prompt-weak
The stats test is failing. Figure out why.
```

```prompt-strong
test_finished_this_year in tests/test_stats.py started failing today, on CI and on my laptop. What I already checked, so start from here and don't re-derive it: shelf/commands/stats.py hasn't changed since the test last passed (git log), and every test gets its own temporary SHELF_PATH and HOME (tests/support.py), so leftover files are ruled out. First hypothesis: the test hardcodes a year instead of deriving it, and the year just changed. If that isn't it, stop and report what you found before trying anything else.
```

The weak prompt pays for the whole investigation again. The better one pays only for what's still unknown:

- **What's ruled out,** and where it was checked.
- **A first hypothesis** to test.
- **A stop:** report before trying anything else.

### Why long sessions cost so much

Every request resends the whole conversation, so a one-line question in a session open all day pays for the whole day, and the unrelated context lowers quality too. Compacting, which asks the agent to summarize the conversation to free space, is itself a large request. Starting fresh costs nothing.

That doesn't make every long session a sink. Focused sessions are cheaper and easier to review when the task is well defined. Long sessions connected to their sources (module 04) pay off when you explore and decide, or orchestrate other sessions (module 06), because the accumulated context is the point.

### Evidence, then one change at a time

A sink counts only when a number backs it: review rounds on your largest PRs, lines in your instruction files, the context a new session uses before your first message. "Sessions feel long" isn't evidence. A fix that moves work from agents to you isn't a fix (Part 3).

Start from your lab 1 baseline and change one thing at a time. Give each change a metric to check next week, and keep measuring for at least two weeks before you judge it.

### What lab 8 asks

Lab 8 measures one week of the Shelf team, 2 to 8 November 2026, in the numbers of Part 3. The team's bill went up by almost a third in a month, and Lena, who leads the team, has to say whether they are wasting money. The team's systems give you part of the week, in a data pack. What they don't record, Lena has: she is in a chat on the lab page, and your agent can't ask her. You compare the week with the one she measured in October, find three token sinks you can show with a number, and tell her what to change and what to leave alone.

- **Read October's results and the data pack,** and work out which of October's sources the pack holds for November. Part 3.
- **Count merged PRs and the PRs closed without merging,** with a command, not by eye. Part 3.
- **Have a fresh session classify rework,** with the follow-up as evidence for every reworked PR. Check at least two of its classifications yourself. Part 3.
- **Collect the AI spend,** each line with its source, prorated to the week, and note the plan headroom. Parts 2 and 3.
- **Get the human minutes** from a timed sample. Parts 3 and 5.
- **Compute cost per merged PR, rework rate, cost per net merged PR and the minutes,** and put both weeks side by side. Part 3.
- **Find three sinks** from the evidence, each with a number, one change and a metric for next week, and write your answer to Lena. Part 5.
- **Hand in a pull request** with the two results files.

It's done when every count, spend line and minutes figure has its source, the unit numbers show their formulas, both weeks are side by side, each of the three sinks has a number, a change and a metric, and your answer says whether the week was better or worse, what to change first and what to leave alone. The team's numbers are invented, so they can be public. When you run the same method on your own week, your spend is private: it never goes to a public repository.

### Key points

- Back every sink with a number.
- Change one thing at a time.
