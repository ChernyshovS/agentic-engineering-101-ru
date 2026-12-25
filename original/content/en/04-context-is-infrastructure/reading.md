---
title: "Context is infrastructure · Reading"
kind: reading
last_reviewed: 2026-12-01
---

# Module 04 · Context is infrastructure

<!-- Written version of the module for Agentic Engineer Academy. Its parts come from the lesson and its lab, not from the videos. Format: docs/reading-format.md. -->

## Part 1 · Every session starts from zero

<!-- minutes: 3 -->

> Every session starts knowing nothing about your project. Longer prompts don't fix that. Context built like infrastructure does: written down, kept in git, shared and maintained.

### Monday morning

Three pieces of work are in flight. You open a new session and type "continue with the export work". The agent reads the code, finds a half-finished branch and proposes the design you rejected on Thursday. The rejection lived in a chat window you closed. You spend twenty minutes explaining it again.

With one agent, that is annoying. With ten sessions in parallel, which module 06 teaches, it is the limit on how far you can go. You fix it the way you fix any repeated manual work: you build infrastructure.

### Small, not everything

The goal isn't to give the agent everything. Context costs tokens, and it costs the model's attention.

> The smallest possible set of high-signal tokens that maximize the likelihood of some desired outcome.
>
> Anthropic, the company behind Claude, describing the target of context engineering.

So the job is to make a new session with full context cheap, in tokens and in your minutes.

### Four layers

What a project knows lives in four places. Each answers a different question.

| | Instruction files | Knowledge base | Backlog | Live systems |
|---|---|---|---|---|
| | How do we work here? | Why is it like this? | What, when, who? | What is true right now? |
| Where | AGENTS.md and CLAUDE.md | A kb folder in git | The issue tracker | Code, CI, issue states, production |
| Loaded | Every session | Its index (part 3) always, the rest on demand | On demand | When needed |
| Written by | The agent drafts, you curate | Agents, corrected by you | Agents, steered by you | Nobody: they are the truth |

### Three rules

- **Split why from what.** The knowledge base keeps reasons, decisions and evidence. The tracker keeps tasks, owners and dates. Copy one into the other and you maintain two truths that drift apart. Link them instead.
- **Live systems win over snapshots.** Anything written in the knowledge base is a snapshot with a date. When it disagrees with what a command prints, the command wins.
- **Check claims against the code.** An issue is dated the day it was written. The code is dated today. An agent that implements a three-week-old issue without reading the current code builds on things that no longer exist.

### Key points

- Every session starts from zero. Fix it with files, not longer prompts.
- Keep what the agent loads small.
- Four layers, four questions. When a snapshot and a live system disagree, the live system wins.

## Part 2 · One contract for every agent

<!-- minutes: 3 -->

> One instruction file holds the rules of the project, and every agent reads it. Keep it short: only what the agent can't work out from the code.

### One file, thin adapters

AGENTS.md is an open standard for agent instruction files. Codex, OpenAI's coding agent, reads it, and so do many others. Claude Code reads its own file, CLAUDE.md, and its documentation recommends a CLAUDE.md that imports the shared one.

So the rules live in one place, and each tool gets a thin adapter. CLAUDE.md starts with a single line, @AGENTS.md, which loads the shared file. Below it go only the things that apply to Claude Code alone, such as its hooks.

### What goes in

A good AGENTS.md holds what the agent can't work out from the code, and points to everything else. A realistic example, for a small web service, has six sections:

- **Start here:** the file with the work in flight, to read first, and the folder of decisions.
- **A map:** where things live, one line per folder.
- **Commands:** install, run every check, run one test.
- **Rules that fail the build.**
- **Working agreements,** such as "fix the change, not the check".
- **What done means:** the checks pass and their output is pasted, a change in behavior has a test that fails when the change is reverted, and the index of work in flight shows the new state.

### What stays out

- **File-by-file descriptions.** The map is enough.
- **Style rules a linter already enforces.**
- **Anything that changes weekly.** That goes in the index of part 3.
- **Long reasons.** Those go in a decision record, part 4.

For each line, the Claude Code best practices suggest one test: "Would removing this cause Claude to make mistakes?" If not, cut it.

### Imports don't make it cheaper

In Claude Code, a file imported with @ loads into context at launch. Split a 600-line CLAUDE.md into five imported files and every session still loads the same 600 lines. Claude Code's documentation suggests keeping each CLAUDE.md under about 200 lines.

Codex stops loading AGENTS.md files once they total 32 KiB, by default. The rest isn't loaded at all.

What we do: keep the always-loaded part small, an AGENTS.md that works as a map plus the index of part 3. Everything else loads on demand, one link away.

### Key points

- One AGENTS.md for every agent. CLAUDE.md imports it.
- Imports don't make it cheaper. Keep the always-loaded part a map.

## Part 3 · What we are doing now

<!-- minutes: 3 -->

> ACTIVE.md answers "what are we doing on X?" in ten seconds. It is an index, not a log: one row per piece of work, rewritten, never appended.

### An index, not a log

ACTIVE.md is the one knowledge base file that every session loads. It has a hard budget of 100 lines. It holds:

- **The current objective.**
- **The next step.**
- **Active tracks:** a table with one row per track, the course's word for an independent piece of work in flight. Each row has its issue, its pull request, its state and its next gate, the point where the work waits for a check or a decision, such as a human review.
- **Blockers.**
- **Links** to everything else: decisions, evidence, issues.

### Rewrite the row

A row says the state and the next gate, not the story. Not "Mon: started. Tue: CI red (3 failures), fixed 2. Wed: reviewer found 14 threads, 9 fixed…", but "Fixing review findings", with "Re-review after push" as the next gate.

Delete the row when the work ships. CI counts, commit hashes and review threads belong in the pull request, never here.

A line budget doesn't stop one row from growing. Even with a check enforcing the budget, our own rows slowly collected CI counts and review details, because a rule written in prose wears down under pressure. Every week or two, reread ACTIVE.md and ask the agent to rewrite the rows that turned into logs.

### Load it every time

Lab 4's starting repository has a pointer in AGENTS.md: read ACTIVE.md first. To make sure it loads, import it from CLAUDE.md with @kb/ACTIVE.md, or add a SessionStart hook, which works in Claude Code and Codex. The hook prints the file when a session starts, and again after compaction, when the conversation is summarized to free space.

### Starting cold

When a session starts cold, for example after a restart, it needs the context back before any work.

```prompt-weak
continue with the export work
```

```prompt-strong
Read kb/ACTIVE.md and everything linked from the CSV export row. In five lines, tell me the objective, the next step, the blocker and the open decision. Flag anything where the knowledge base and the current code disagree. Then wait.
```

The better prompt is a short routine for that:

- **It reads the index,** and only what one row links to.
- **It asks for disagreements with the code** before any work.
- **It waits,** so the next step is your decision.

### Key points

- ACTIVE.md is an index under 100 lines that every session loads.
- Rewrite rows, never append. Delete them when the work ships.
- Point to it from AGENTS.md. To make sure it loads, import it or use a hook.

## Part 4 · Why it is like this

<!-- minutes: 4 -->

> The knowledge base keeps what the code can't tell: what was decided, why, and what was learned. Agents write it, you correct it, and everything gets committed.

### Written by agents, for agents

At The Agile Monkeys, the company behind this course, we don't write the knowledge base by hand, and we don't read most of it. Agents write it while they work: decisions, lessons, research, handoffs. It contains errors. When we see one, we say "this is wrong, fix it", and many others remain. We accept that, because a session that starts with months of context is worth far more than the errors cost.

This works because of the rules in part 1: live systems win, and agents check claims against the code. The knowledge base gives a session direction and reasons. It isn't treated as the truth. It remembers for you. It doesn't understand for you.

Keep its files small and on one topic each, so a session loads only what it needs, when it needs it. Anthropic calls this "just in time" retrieval.

### Supersede, don't delete

A decision record is a short file in the knowledge base: what was decided, why, the options considered and its status.

Decisions change. When one does, don't edit or delete its record. Mark it superseded, with the date and a link to the record that replaces it, and keep it. A note under its title says why it stays.

Why keep dead decisions?

- **The old code, data and exports still reflect them.**
- **A deleted decision comes back.** Six months later, an agent that sees only the current code proposes it again.

When you hand a task to an agent, list the decisions already made and tell it not to reopen them.

### Commit it

A change to the knowledge base that isn't committed didn't happen. The next session in another folder can't see it, a teammate can't pull it, and a broken disk erases it.

We learned this the hard way. Weeks into our work, one repository had thousands of uncommitted knowledge base changes. Now every session ends with commit and push.

### Where it lives

What matters is that the knowledge base exists. Where it lives depends on your situation:

- **One self-contained repository,** such as a mobile app: inside it, committed with the code. One clone gives a session everything.
- **Many services in many repositories:** a separate repository that knows how they relate and which one is responsible for what. We call it a mission repository: its purpose is a mission, not a product, and the product repositories are linked into it.
- **Your own work across projects:** a personal workspace, with a file for what's current and a folder per project.

### Key points

- Agents write the knowledge base, and you correct it.
- Supersede decisions, never delete them.
- If it isn't committed, the next session doesn't have it.

## Part 5 · Keep it fed

<!-- minutes: 7 -->

> New context arrives every day: your corrections, meetings, the messages where work gets asked for. Each one has a place, and the agent should reach it without you retelling it.

### Corrections that stick

Corrections are the most valuable context you produce, and the easiest to lose. When you correct an agent, or something fails often, say "remember this".

Each memory entry has three parts:

- **The rule.**
- **Why it exists.** Without it, a future session can't tell when the rule doesn't apply.
- **How to apply it.**

### The promotion path

Entries don't stay memories forever. As they prove themselves, they move up.

#### 1 · Memory entry

Where every correction starts.

#### 2 · Lesson

A small topic file, when the entry applies across several tasks.

#### 3 · AGENTS.md rule

When every session in the repository needs it.

#### 4 · Guard

A check that runs every time, as in module 03, for a rule that can be checked mechanically and still gets missed. A rule that needs judgment stays a rule.

### A retro at the end of each session

Don't depend on remembering to say "remember this". End each session with a short retro: ask the agent to list every correction you had to give it, and to propose where each one belongs, as a memory entry, an AGENTS.md line, a check, or a change to a skill. A skill is a packaged workflow the agent loads when it's relevant. You decide what stays.

### Meetings feed the knowledge base, then the backlog

Plans change in meetings, and the backlog doesn't hear about it. Our loop takes a transcript in two steps:

- **First, the knowledge base:** each decision as a new record, superseding the one it replaces, and open questions added to ACTIVE.md. People are named by role, and nothing personal goes in. The backlog isn't touched yet.
- **Then, the backlog:** three lists, issues to close, to update and to create, each with a one-line reason and a link to its decision. Nothing changes until you say go.

You read three lists instead of five hundred issues. Transcripts are sensitive: get consent to record, and don't commit raw transcripts to a shared repository.

### Point, don't retell

Much of what a task needs lives outside your repositories: the chat thread where someone asked for it, the email with the deadline, the document with the spec, the logs where it fails. When the agent can't reach those, you become the bridge. You read, summarize and retype, and the agent gets your summary instead of the source.

So connect the agent to where the work lives, through a command-line tool or an MCP server. MCP is a standard way to plug tools and data into an agent. Prefer a command-line tool when a good one exists: the agent usually knows it already, and it adds no tool descriptions to the context. Then give the agent the link, not the story.

```prompt-weak
The product lead wants the export to include tags because customers keep asking for it. Add tags to the CSV export.
```

```prompt-strong
Read this thread: [link to the chat message]. Find the related issue and any decision in the knowledge base. Tell me what is actually being asked, what already exists in the code, and what is unclear. Then wait.
```

The better prompt:

- **The agent reads the thread** and what it links to.
- **It checks the issue, the knowledge base and the code,** and ends up with more context than you would have typed.
- **It waits** before building anything.

**Within your organization's rules.** Every connection hands the agent new text, and some of it can't be trusted: anyone can write in a chat channel or send you an email. Connect only what your company allows, through the accounts it provides, and read-only by default. Remember the lethal trifecta from module 03: no setup should combine private data, untrusted text and a way to send data out.

### What lab 4 asks

Lab 4 runs part 5's meeting loop on a knowledge base that already exists. You start from a copy of Shelf kept by a small team, with its AGENTS.md, ACTIVE.md and decision D-0001, and C2 in progress on its own branch. The team met to settle how C1 and C2 land. You were off, and the recording stopped before anything was decided. Each step has a reason:

- **Find out what you have.** With the agent, you list what the recording settles, what it leaves open, and what the knowledge base says today. No file changes yet.
- **Ask someone who was there.** Priya stayed until the end, and she answers only what you ask. The agent can't talk to her, so what only she knows reaches the knowledge base through you.
- **The knowledge base first.** Each decision goes in a record, superseding the one it replaces, and the ACTIVE.md rows are rewritten (parts 3 and 4). A meeting note says where you heard each decision. Every statement about the state of C1 or C2 says where it comes from: the recording, Priya or a command you ran. That is part 1's rule: live systems win. People are named by role, and nothing personal goes in.
- **Then the backlog.** Three lists, issues to close, to update and to create, each with a one-line reason and its decision. Nothing changes in the tracker until the team says go.
- **A fresh session checks it.** The knowledge base is for tomorrow's sessions, so a new one answers what comes next for C1 and C2, and where it got each answer. If it answers wrong, the knowledge base is what is wrong.

It's done when every decision is in a record and none was deleted, ACTIVE.md is under 100 lines with the C1 and C2 rows up to date, the meeting note has its decisions, backlog proposal and open questions in under 2,500 characters, the tracker is untouched, and only files under kb/ are in the pull request. The transcript stays out of the repository. The lab's reflection asks what the knowledge base said before the meeting that it no longer says, and which fact took longest to settle.

### Key points

- Say "remember this", and end each session with a retro.
- Corrections move up: memory entry, lesson, AGENTS.md rule, guard.
- Meetings update the knowledge base first, then the backlog, with your go.
- Give the agent links, not summaries, within your company's rules.
