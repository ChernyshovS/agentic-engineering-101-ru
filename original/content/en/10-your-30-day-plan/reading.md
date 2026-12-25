---
title: "Your 30-day plan · Reading"
kind: reading
last_reviewed: 2026-12-01
---

# Module 10 · Your 30-day plan

<!-- Written version of the module for Agentic Engineer Academy. Its parts come from the lesson and its lab, not from the videos. Format: docs/reading-format.md. -->

## Part 1 · One layer at a time

<!-- minutes: 3 -->

> The practice only sticks on your own code, built one layer a week and measured against where you started.

### Monday after the workshop

Picture day two of a workshop: you run four sessions in parallel on a small practice project, with fast tests, clean issues and nothing at stake. On Monday you open your real repository. The tests take 25 minutes and two of them are flaky. There is no AGENTS.md. The backlog is full of tickets written for people who already knew the context. By Wednesday you are back to one window and one prompt.

That isn't a motivation problem. The practice has layers, and a missing layer undoes the ones built on top of it:

- **Parallel sessions without verification** give you parallel slop, and you review all of it.
- **Verification without context** means every session learns the project again, and you explain it again every time.
- **Review loops without a way to measure cost** can run twenty rounds on one pull request (PR) before anyone asks what it costs (module 07).

So the plan builds the layers in order, on your real code, and measures the effect.

### Four weeks, four layers

Each week builds one layer, and each layer is a module you already know:

- **Week 1 · Context:** module 04.
- **Week 2 · Verification:** modules 02 and 03.
- **Week 3 · Parallel tracks:** modules 05 and 06.
- **Week 4 · Review and economics:** modules 07 and 08.

Module 09 doesn't get a week of its own. Apply its security rules before week 3, when your agents start running with more autonomy: no permission-bypass mode outside a sandbox (module 03), and no team automation on a personal token.

### Why context comes first

The course teaches verification before context, but on your own code the plan starts with context. The two meet in one file: AGENTS.md is where you write down how the agent checks its work, with the commands that build, lint and test the project. Week 1 makes verification something every session can find. Week 2 makes it something no session can skip.

### Key points

- A skipped layer comes back as rework.

## Part 2 · Four weeks on your own code

<!-- minutes: 6 -->

> Each week has one goal, deliverables someone else can check and the numbers to measure.

### Before day 1

Four things to prepare before the first week:

- **Your baseline.** The numbers you logged in lab 1 (module 01), such as PRs merged, cycle time, your minutes per PR, cost per merged PR and rework. If you don't have them, measure one normal working week before you start. Without a baseline, week 4 is an opinion.
- **One repository** you'll work in every day for the month. For the first weeks, pick one where a bad PR is an inconvenience, not an incident.
- **Time.** About 30 minutes a day of deliberate practice on top of your normal work, plus 15 minutes a week for the check-in (Part 3). If you can, find a buddy doing the same plan.
- **A plan file** your agent can read, such as kb/30-day-plan.md in your knowledge base. For each week it holds the goal, deliverables you can verify with a command or a file, the numbers you'll measure and the risks of this repository: slow or flaky tests, missing docs, shared databases, ports.

### Week 1 · Context

By the end of week 1, a fresh session answers "what are we working on, and why?" correctly, without you explaining.

- **Build:** have the agent draft a short AGENTS.md from the code and the README, naming the build, lint and test commands. Start ACTIVE.md and a decision record for each real decision. End every session with "update the knowledge base and commit it", and say "remember this" when you correct the same thing twice (module 04).
- **Deliver:** AGENTS.md, ACTIVE.md, at least three decision records, and a note comparing a fresh session's answer before and after.
- **Measure:** how many times a day you explain context to an agent again. A tally is enough.

### Week 2 · Verification

By the end of week 2, the agent checks its own work on your real code, and it can't finish while the checks fail.

- **Build:** agree with the agent on one gate command that runs lint, type checks and the relevant tests, and write it in AGENTS.md. If the tests are slow or flaky, fix that first: a fast subset for everyday work, and flaky tests rerun alone before anyone calls them failures. Then add one guard, such as a hook that won't let a session end while that command fails, and set permission tiers (module 03). Every rule missed twice becomes a check.
- **Deliver:** the gate command, a guard you have seen block a session, your permissions configuration, and one test fixture that varies the way production data varies.
- **Measure:** the share of agent PRs that pass CI on the first run, and corrections per task, kept in a correction log like the one in lab 2.
- **Watch for:** the agent weakening a test to get green. Fix the change, not the check.

### Week 3 · Parallel tracks

By the end of week 3, you run several real tracks at once and keep their quality. The target is five or more sessions in parallel on at least two days.

- **Ramp up:** two sessions on days 1 and 2, three or four on day 3, five or more on days 4 and 5. Move up only while the signals from module 06 hold. If they don't, stay at the level you reached, fix what the signals show, and write that level down.
- **Build:** decompose first, into tracks with a kickoff prompt each (module 05). Give each track its own worktree, its own row in ACTIVE.md and, if your project needs them, its own ports and database (module 06). End each day clean: commit, push, and remove the worktrees of finished tracks.
- **Deliver:** a worktree recipe in AGENTS.md, a kickoff prompt template, the session IDs from your two busiest days, and git worktree list showing only live tracks.
- **Measure:** peak sessions in parallel, PRs merged in the week, and time spent waiting on an agent.
- **Watch for:** launching more than you can review. When the PRs waiting for your review outnumber the running sessions, you're producing a queue, not output. Stop launching and review.

Five sessions is a practice target, not a quota. Simon Willison, a developer who writes about working with agents, notes a hard limit: "I can only focus on reviewing and landing one significant change at a time." If your review capacity tops out at three sessions, three well-reviewed tracks beat six unreviewed ones.

### Week 4 · Review and economics

By the end of week 4, every PR gets an independent agent review, and you know what a merged PR costs you.

- **Build:** start every PR with an intent statement. Review it in a fresh session, and with a second model or vendor when you have one. Record a verdict for every finding in a triage ledger, and reply to every thread (module 07). Compute your cost per merged PR for the week and find your top three token sinks (module 08).
- **Deliver:** triage ledgers on at least three PRs, your cost per merged PR, and one change for each of your top three sinks.
- **Measure:** cost per merged PR, review rounds per PR and your minutes per PR.

### Key points

- What you can review sets your ceiling, not how many sessions you can open.

## Part 3 · The weekly check-in

<!-- minutes: 2 -->

> Fifteen minutes a week keeps the plan honest.

### Fifteen minutes, same day

Once a week, on the same day, alone or with your buddy, you fill in one file: kb/checkins/week-1.md, then week-2.md, and so on. Use these headings:

- **The week's goal** and its deliverables, each linked to a file, commit or PR.
- **The numbers,** taken the same way as your baseline: peak sessions in parallel, PRs merged, time spent waiting on agents, plan usage or tokens, and the week's own number.
- **What worked and what hurt.**
- **What you promoted:** corrections that became a memory entry, a rule, a skill or a guard (module 04).
- **One change for next week,** and what you're blocked on.

### Who fills what

Let the agent fill in the numbers from sources it can reach, such as your list of merged PRs from the GitHub command line. You write what worked, what hurt and what you'll change. That's the part that builds judgment.

### When the plan slips

Every plan slips. Three common cases:

- **The repository has no usable tests.** Week 2 becomes weeks 2 and 3. Don't skip to parallel work: parallel sessions on code nobody can verify multiply rework.
- **Tools or policies block you at work.** Write down what's blocked, and run that week on the practice project so the skill still grows.
- **You're exhausted.** Keep the stop time from module 06, and protect your sleep.

### Key points

- Write the judgment lines yourself, every week.

## Part 4 · Compare and close

<!-- minutes: 5 -->

> At the end of the month, measure exactly as you did at the start.

### Same metrics, same method, same length

At the end of week 4, take your baseline numbers again: the same metrics, measured the same way, over the same length of time, one working week. Check rework a week later, when every PR has had its 7 days.

Put them in a table with one row per metric and six columns: the metric, the baseline, week 4, the change, the source of the number and the confounders, meaning anything else that could have moved it.

A different length of time or another way of counting can produce a change on its own, and people misjudge their own speed with AI (module 01). A consistent method is the only protection you have.

### Read your own numbers honestly

Four rules:

- **They're indicative, not benchmarks.** Your week-4 work isn't your baseline work. Holidays, on-call duty and the mix of tasks all move the numbers. Write the confounders down.
- **Watch for task substitution.** METR, a research group that studies AI and developers, found that people drift toward the tasks AI made cheap, so speedups per task overstate value. Ask whether the PRs you merged were the ones that mattered.
- **PR counts aren't value.** Next to the table, write one sentence per important PR about what it changed for users or for the team.
- **A worse number is something to learn from, not a failure.** Cost per PR often goes up before it goes down, while you learn where the tokens go.

### Let the agent fill the table, not the conclusions

The difference shows up in a single prompt.

```prompt-weak
How did my month go?
```

```prompt-strong
Read kb/30-day-plan.md, my baseline notes and the four files in kb/checkins/. Fill in the before/after table from the plan. Take every number from a source you can show me (a file, or command output such as gh pr list --state merged --author "@me"). Leave a cell empty if there's no source. Do not estimate. Then list the three biggest confounders you can see. Don't write conclusions: I'll write those.
```

The better prompt keeps the agent on the part it does well:

- **Every number comes with a source** you can check.
- **An empty cell is better than a guess.**

### Share one practice back

At the end of the month, share one thing you learned: a prompt, a hook, a skill, a failure or a before/after number. The course repository has a "Share your practice" issue form for it. A good share includes:

- **Context:** the kind of repository, the team size and which agents.
- **What you did:** the prompt, rule or guard, word for word.
- **Evidence:** before/after numbers, marked as indicative.
- **What didn't work,** or where it stops applying.

Remove client names, secrets, internal URLs and anything your employer wouldn't publish.

### What lab 10 asks

Lab 10 closes someone else's 30 days before you start yours. Tomás, on the Shelf team, ran this plan from 16 November to 13 December 2026. Tomorrow he shows Lena his retrospective and asks to go from six parallel sessions to eight. You are his buddy for the plan, and he asked you to read it first. His plan, his check-ins, his evidence and his retrospective come in a data pack. What he didn't write down, he knows: he is in a chat on the lab page, and your agent can't ask him.

- **Read the retrospective and the plan,** and name the number each of his five claims rests on. Parts 1 and 4.
- **Check the 17 deliverables against their evidence:** done, not shown, not done, or dropped with a reason. Parts 2 and 3.
- **Redo the before and after** with the same metrics, the same method and the same window, and count week 4's rework with a follow-up as evidence. Part 4.
- **Ask Tomás** what the files can't tell you, and cite each answer. Part 4.
- **Rule on the five claims:** holds, doesn't hold or can't tell, each with a number and a reason. Part 4.
- **Tell him what to keep, change and drop,** answer whether he should go to eight sessions, and give him one commitment for the next 30 days, with a deliverable and a metric. Parts 3 and 4.
- **Hand in a pull request** with your three review files.

It's done when your checklist verdict counts the 17 items, your before and after uses the baseline's window and method, what you took from Tomás cites your question, each claim has a ruling, and Keep, Change and Drop each have an item with evidence. Tomás's numbers are invented, so they can be public.

The lab's last step starts your own 30 days on your own code, in private, from the templates Tomás started from: the plan, the weekly check-in, the capstone checklist and the retrospective. If you can't use real code yet, compress the plan into four sittings of one to two hours on the practice project, one per layer: module 4's context layer, lab 3, lab 6, then labs 7 and 8 together. The numbers will be tiny, but the habit is the same.

### Key points

- Compare like with like, and write down whatever else changed.
- Finish by passing one practice on.
