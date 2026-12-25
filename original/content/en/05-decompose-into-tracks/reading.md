---
title: "Decompose into tracks · Reading"
kind: reading
last_reviewed: 2026-12-01
---

# Module 05 · Decompose into tracks

<!-- Written version of the module for Agentic Engineer Academy. Its parts come from the lesson and its lab, not from the videos. Format: docs/reading-format.md. -->

## Part 1 · A bad split, multiplied

<!-- minutes: 2 -->

> Parallel agents are only as good as the split you give them. Running more of them doesn't fix a bad split. It multiplies it.

### Tuesday morning

You have nine issues and a new habit: one session per issue. You open five terminals, type "implement #12" into each one, and go make coffee.

Forty minutes later:

- **Two sessions** have changed the storage format in two incompatible ways.
- **One** has re-opened a decision you made last week.
- **One** stopped to ask a question the code already answers.
- **The fifth** did what its issue said. But the issue was written after a conversation that session never saw, so it built the wrong thing.

### Not the agents' fault

With one agent on one task, you catch a misunderstanding while it happens. With five, you catch five of them at review time, all at once.

When agents write the code, the scarce resources are your review attention and the coherence of the system. How you split the work decides how both get spent. Addy Osmani, who writes about coding agents, puts it simply: "Don't run more agents than you can meaningfully review."

This module is about the split. The unit of the split is the track: work that one session can do without editing files another track owns, while other tracks run alongside it. Usually a track is one issue, one branch and one pull request (PR). Module 06 covers running the sessions.

### Key points

- Parallel sessions multiply your split, good or bad.

## Part 2 · An issue is a prompt

<!-- minutes: 3 -->

> A fresh session knows nothing except the repository and what you give it. Often that is only the issue, so the issue has to work on its own, as a prompt.

### Plan in conversation, let the agent write

At The Agile Monkeys, the company behind this course, we rarely write issues by hand anymore. We plan in conversation, in a session that already has the project's context (module 04). When the plan is settled, the agent writes it into the tracker.

```prompt-weak
Create issues for this.
```

```prompt-strong
Put the plan we just agreed into GitHub issues. One issue per change that can merge on its own. Every body must stand alone: problem, evidence with file:line, fix sketch, acceptance criteria, out of scope, and which other issues it conflicts with or must merge after. If the plan needs more than five issues, also create an epic that links them. Don't create anything yet: first show me the titles, a size for each, and the conflicts you see.
```

The better prompt gets issues a fresh session can run, and keeps you in control:

- **Every body stands alone,** with the sections below.
- **Conflicts are named** in each issue.
- **Nothing is created before you see the shape:** titles, sizes and conflicts. Creating issues is cheap for the agent and expensive for your attention later.

### Six sections

A stand-alone issue body has six sections:

- **Problem:** the outcome, in user terms, so the agent can make the small calls you didn't anticipate.
- **Evidence:** file:line references, commands and their output, so the session doesn't re-derive what you know.
- **Fix sketch:** the intended approach, just enough that the agent doesn't pick a different architecture.
- **Acceptance criteria:** observable and testable. They become the "done when" of the kickoff prompt, in part 5.
- **Out of scope:** what not to do. Agents are eager, and this is where scope creep stops.
- **Coordination:** which issues touch the same files or the same contract (what other code relies on, such as a data format or a function's behavior), the merge order, and any decision with its date and reason, so no session re-opens it.

The labs use nine practice issues for Shelf, the practice project: S1 to S7, C1 and C2. Their catalog is written for people starting out, with four sections: problem, acceptance criteria, likely files and out of scope.

### Two habits

- **Don't read every issue. Ask for the plan.** Before a session starts a task, ask it: "Explain what you're going to do and what you'll leave out." Its answer takes a minute to read. A detailed issue body takes ten.
- **Issues age. Code doesn't.** Tell sessions to check an issue's claims against the code before building on them.

### Not a track yet

S7 asks to "make shelf more useful for book clubs". No session can run that. It's a conversation that hasn't happened yet. Vague requests invite rounds of questions, and each round costs a day and produces a longer document, not a better product.

What we do instead: one focused discussion, where the agent proposes two or three options and you pick one. Then we record the decision in the knowledge base and build the next slice.

This isn't an excuse to skip thinking. Irreversible or expensive decisions still deserve the discussion: a public API, a production data model, anything involving money or personal data.

### Key points

- Plan in conversation. The agent writes the issues, and you review their shape first.
- An issue is a prompt: problem, evidence, fix sketch, acceptance criteria, out of scope, coordination.
- A vague request isn't a track. Discuss once, record the decision, build a slice.

## Part 3 · Size by blast radius

<!-- minutes: 4 -->

> Before you split, check what each change touches. Two tracks are independent only if they share no files and no contract. Otherwise they need a planned merge order.

### Blast radius

Peter Steinberger, an engineer who runs five to ten agents on one project, thinks about the blast radius of every change: how long it will take and how many files it will touch. Many small bombs can go off in parallel. A few big ones can't: they overlap, and when one goes wrong it is hard to untangle.

### Two kinds of overlap

Two tracks can overlap in two ways.

| | Textual | Semantic |
|---|---|---|
| | Two tracks edit the same lines. | Two tracks share a contract. |
| What git does | Stops at merge time | Merges cleanly, and the result is wrong |
| Who catches it | Git | Only tests, or a reviewer who knows both changes |

People usually check only the first kind.

The practice project has a clean example. C1 adds tags to books. C2 adds a version number to the shelf file. Both change what a stored book looks like. When we built both on separate branches and merged them, git merged the model and storage files without complaint and stopped only on one test file. Whichever side of that test you keep, a test fails, until someone decides whether version 2 of the file contains tags. The real conflict is a design decision.

S4, the export command, is the quieter case. It shares no lines with C1, but export code written before tags existed leaves them out, and nothing fails. That is no reason to tie the two tracks together. It's a reason for a one-line follow-up issue, "export includes tags", that waits for both.

### Hotspot files

Some files, such as a router or a changelog, are touched by nearly every change. These hotspots cause small, frequent textual conflicts. Either accept them, or split them into separate files with one short change before the parallel tracks start.

Shelf was built the second way. Each command is its own file, found automatically, so S2, S3 and S4 only add files and can't collide with anything. What's left are small textual overlaps: S1 and C1 both change the list command, and S6 and C1 both change the add command. No shared contract, fixed in a minute at merge time.

### One decision per pair

For every pair of issues, we make this decision:

| | Small blast radius | Large blast radius |
|---|---|---|
| | Few files, quick. | Many files, or long. |
| No overlap | Parallel, merge in any order | Parallel, but stagger the reviews |
| Overlap | Parallel, with a planned merge order | Sequence them, or make them one track |

Ask the agent for the first pass, because it reads code faster than you do. Then apply one test: if you can't say which files a track owns, it isn't a track yet.

### One issue, one PR

When a piece of work is big, the old reflex is to phase it into several PRs: PR1 adds the model, PR2 the storage, PR3 the command. With agents, writing the code is no longer the expensive step. Human review and validation are. Every extra pull request adds one more review, one more CI run and one more intermediate state that has to work on its own.

Phasing instructions are also fragile. We once told an agent to implement phase 1 of a four-phase issue, and it shipped all four.

So our default is one issue, one PR, end to end: model, storage, command, tests and docs in the same change. When that is too big to review, make the issue smaller: a thinner slice of behavior that still works end to end. Two exceptions:

- **An irreversible step,** such as a data migration that must run and be checked in production before the code that depends on it ships.
- **A half that must be deployed first,** such as a backwards-compatible API that has to be live before its clients switch to it.

### Key points

- Check both kinds of overlap. Git catches textual ones, not semantic ones.
- One issue, one PR. If it's too big, make the issue smaller.

## Part 4 · Sequence the merges, not the work

<!-- minutes: 3 -->

> Tracks that depend on each other can still run at the same time. Start every track at once. Only the merges need an order.

### Start every track at once

Once you've decided that C1 merges before C2, the tempting conclusion is that C2 waits. It doesn't have to.

C2's session can build file versioning today, against the current format. When C1 merges, C2 merges origin/main into its branch and adapts: its version 2 now includes tags. The conflict is known in advance, written in both issues and both kickoff prompts, and small. Waiting would turn two 40-minute tracks into an 80-minute queue to save a ten-minute adaptation.

One exception: if C1's design is still uncertain, C2's small adaptation can turn into a rewrite. Then start C2 once C1's plan is approved, not after it merges.

### Choosing the order

- **The change that is harder to adapt merges first.** Usually the small one before the large one: S1 and S6 merge before C1, because re-applying a few lines inside C1's branch is easy, and the reverse is not.
- **A provider merges before its consumers.** A track that changes a contract goes first, and the tracks that use it adapt.
- **When two tracks change the same contract, the order is a design decision.** No rule settles it. C1 and C2 are that case.

| | C1 first | C2 first |
|---|---|---|
| | Version 2 includes tags. | C1 bumps the file to version 3. |
| Who adapts | C2 | C1, with a migration from version 2 |
| Code | Less | More |

C2 first is what a real project does once version 2 has shipped. Neither is wrong. Decide before either session starts, and write the decision into both issues.

### The practice backlog as tracks

By merge order:

- **S2, S3, S4 and S5 merge any time.** They add files. S5 also adds a method to the storage code, away from the lines C1 and C2 change.
- **S1 and S6 merge before C1.**
- **C1 merges before C2,** if that is the decision you record in lab 5.
- **S7 waits for its discussion.**

### Order by value

When one engineer can run five or ten tracks, the problem is no longer too many issues. It's the wrong ones at the top. A session will happily work on whatever you give it. It won't tell you that the most valuable issue is number 40 on the list.

So order tracks by value. When we want a number, we use a variant of Weighted Shortest Job First (WSJF), a prioritization formula from the Scaled Agile Framework:

**priority = (business value + time criticality + risk reduction) / effort**

The agent proposes the scores, with one sentence justifying each. You correct the two or three that are wrong. A two-minute decision instead of a meeting.

### Key points

- When two tracks change the same contract, the merge order is a design decision. Make it before they start.
- Order tracks by value, not by how many you can run.

## Part 5 · Start and hand off a track

<!-- minutes: 5 -->

> The issue says what. The kickoff prompt tells one session how to work on it now. A handoff pack lets the next session continue.

### The kickoff prompt

The kickoff prompt is the first message of a track's session. It's the difference between a session that finishes and one that stops to ask you three things you already knew. It starts with the goal: the outcome, not the steps. Then each section prevents a failure:

- **What I already checked, start from here.** Otherwise the session spends twenty minutes re-deriving facts you have.
- **Do this first: prove the premise.** The cheapest check the plan depends on, so nothing gets built on a false assumption.
- **Decisions already made, don't re-open them.** Otherwise a session "improves" last week's decision.
- **Scope, and "report, don't fix".** Findings outside the scope go into the report, not into the pull request.
- **Repo rules that will fail the build.** The agent can't guess them.
- **Environment notes that will cost you an hour.** Ports, data files, slow tests, variables that must be set.
- **Coordination.** Who merges first, and which files belong to another track.
- **If you find yourself making design decisions, stop and report.** A design decision is anything the prompt and the issue don't settle that another engineer could reasonably decide differently, such as a data format, a public name or a new dependency. Otherwise you get silent architecture.
- **Done when.** Otherwise "done" means "I wrote some code".
- **Report back.** The pull request link, what was run, and the decisions the session made.

Not every task needs every section: a one-line fix needs a goal and a "done when". But a section you skip should be empty because there is nothing to say, not because you didn't think about it.

### A kickoff that settles things

```prompt-weak
Implement #14 (tags). Be careful, the storage stuff is tricky.
```

```prompt-strong
Implement #14 (C1: Tag books) in the worktree at ../shelf-c1, branch c1-tags. Already checked: Book has no tags field, and from_dict passes every stored key to the constructor, so the new field needs a default. Decisions made, don't re-open them: tags are lowercase, trimmed and deduplicated; list shows them in parentheses; C1 merges before C2, and C2 adapts, not you. First, write a failing test that loads a shelf file without tags. If S1 and S6 are still open, they merge before you: when I tell you, merge origin/main and keep their changes. If you need to decide something the issue doesn't settle, stop and ask. Done when every acceptance criterion has a test and python -m unittest passes. Report the PR URL and any decision you made.
```

The weak prompt warns without settling anything. The better one leaves the session little to guess:

- **Where to work:** its own worktree, a separate folder of the same repository, and its own branch.
- **Which decisions are closed,** including who adapts.
- **When to merge, when to stop, and what done means.**

### Handoff packs

Tracks outlive sessions. A context window fills up, you go on holiday, a track moves to a teammate.

A handoff pack is a short file that lets a fresh session, or you, continue without the original conversation. Its core rule: a number survives a week away, an adjective does not. "16 tests, 2 failing", with the names of the two, is a handoff. "Almost done" is not. Its sections:

- **Verified:** true, with how you know it, such as a command and its output or a commit.
- **Believed:** probably true, but not checked. The next session treats everything it reads as true, so this tells it what to check first.
- **Open:** undecided or unfinished, with a recommendation when you have one.
- **Traps:** what cost time and will cost time again. Usually the most valuable section.
- **Continue here:** the next steps. The first one must be something you can do today, with its command.
- **Bootstrap prompt:** a self-contained prompt to paste into a new session.

The agent writes the pack, because it has the context. You read two sections: Open, to see if you can decide anything now in one sentence, and Traps, to see if what wasted your afternoon is there.

### What lab 5 asks

You will plan three Shelf tracks. Find the connection between tags and file versions, choose a merge order and follow one book saved between merges. Show what the second change has to preserve and how a fresh session could check it.

Shelf also has a user the code doesn't show: Nadia, who runs the book club that filed S7. Ask her what the code can't tell you, and let her answers shape the plan. Put the plan, decision and three kickoff prompts in a planning PR. Submit the PR and explain what reversing the order would cost. Merge the reviewed plan before Lab 6.

### Key points

- The kickoff prompt closes decisions and defines done.
- Handoff packs use numbers, not adjectives, and separate Verified from Believed.
