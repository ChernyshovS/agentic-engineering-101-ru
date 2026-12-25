---
title: "Run sessions in parallel · Reading"
kind: reading
last_reviewed: 2026-12-01
---

# Module 06 · Run sessions in parallel

<!-- Written version of the module for Agentic Engineer Academy. Its parts come from the lesson and its lab, not from the videos. Format: docs/reading-format.md. -->

## Part 1 · Attention is the limit

<!-- minutes: 3 -->

> Running many agents is an attention problem before it is a tooling problem.

### Too fast and too slow

You give an agent a well-specified issue. It reads code, asks a question, runs the tests. By the time the pull request (PR) is ready, you've spent 40 minutes half-watching one session, and you feel less productive than when you wrote the code yourself.

DHH, the creator of Ruby on Rails, describes exactly this: agents "are at once both too fast and too slow". Too slow to keep you in flow while you wait. Too fast to write the code alongside them.

The way out isn't a faster agent. It's having another decision ready when one session goes quiet. With several sessions running, DHH says, you can feel in flow "because you're constantly doing programming work in the sense that you're making decisions".

### What to run in parallel

Parallel sessions don't make you review faster. Simon Willison, a developer who writes about coding agents, can "only focus on reviewing and landing one significant change at a time". So give that focus to one track, and run beside it only work that doesn't compete for it:

- **One focus track:** the change you'll review carefully today. It gets your attention first.
- **Satellite tracks:** well specified, verifiable, with a small blast radius (module 05). Each needs a few minutes of decisions.
- **Background work:** research, explaining parts of the code, knowledge-base upkeep, reviews of other PRs. No merge at the end, so it doesn't add to your review queue.

### The ceiling

How many sessions you can run depends on how many decisions per hour you can make well, not on your machine or your subscription. Beyond that number, extra sessions only build a pile of PRs waiting for you. That's not throughput.

Parallel sessions multiply your decomposition, verification and review. If those are weak, one agent is the right number.

### Key points

- One focus track, plus satellites and background work that don't compete for your review.
- Add sessions only as fast as you can make decisions.

## Part 2 · Isolate the files

<!-- minutes: 4 -->

> Every parallel setup has to answer one question: what stops session A from breaking session B?

### Three ways to isolate tracks

There are three common answers:

- **One worktree per track.** A worktree is an extra working directory of the same repository, with its own branch and its own files. Each session gets one. Edits can't collide, and conflicts appear only when branches merge.
- **One folder, atomic commits.** All sessions share one folder, and each agent commits only the files it changed as soon as a unit of work is done. Peter Steinberger, an engineer who runs several agents on a project he mostly builds alone, works this way, partly to keep one dev server where he tries several changes at once. He says himself it won't work in a bigger team.
- **Cloud or background agents.** Each task runs on its own remote machine, which clones the repository and ends with a diff or a PR. Nothing runs on your laptop.

| | Worktree per track | One folder | Cloud agents |
|---|---|---|---|
| | For code you'll review and merge. | For solo work and documents. | For well-specified tasks. |
| Conflicts show up | At merge time | All the time, as surprises | At merge time |
| Dev servers and data | One per worktree | One for everyone | Inside each environment |
| Trying changes together | After merging or switching branches | Natural | After merging |
| Disk and memory | Multiplied | One copy | Not on your machine |
| Team fit | Good | Poor beyond one person | Good |

At The Agile Monkeys, the company behind this course, we use all three for different kinds of work. We work in teams and review every PR, so code goes in worktrees. The knowledge base works differently: planning sessions share one folder because each writes its own documents (module 04). Cloud agents take tasks that are fully specified and don't need our local stack.

### A worktree recipe that doesn't bite

The commands are simple. The traps are in the details:

- **Start from a freshly fetched main.** Fetch first, and create the worktree on a new branch from origin/main. A worktree made from a stale local main starts with old code and guarantees conflicts later.
- **Create the branch with no upstream.** The upstream is the remote branch your branch compares with and pushes to. Without that, git makes origin/main the upstream. git status then says "up to date with origin/main", which confuses people and agents, and a plain push refuses. With no upstream, the first push sets the real one.
- **Prepare each worktree.** A new worktree has only the files committed to git. Install dependencies and copy local settings such as .env on purpose.

### Clean up when the PR merges

Confirm the PR merged, then remove the worktree, delete its branch and prune the records of worktrees deleted by hand. Two refusals you'll meet:

- **Git won't remove a worktree with changes.** Don't force it by reflex. That refusal may be protecting the only copy of some work.
- **Git usually won't delete the branch after a squash merge.** The squash put the whole PR on main as one new commit, so the branch's own commits aren't there. Once the PR shows as merged, forcing the delete is safe.

At The Agile Monkeys we have found dozens of stale worktrees in a single repository, left by sessions that ended before their PRs merged. Sweep once a week.

### Key points

- Code goes in worktrees. One shared folder only where tasks truly don't collide.
- Create worktrees from a freshly fetched origin/main with no upstream, prepare them, and remove them when the PR merges.

## Part 3 · Isolate the rest of the machine

<!-- minutes: 3 -->

> Worktrees isolate files, but your tracks still share one machine. Most "flaky" failures in parallel work are two tracks fighting over the same port, database or memory.

### Four shared resources

- **Ports.** Two dev servers can't both listen on port 3000. Give each worktree a port derived from its branch name, so the same track always gets the same port. Two branches can still land on the same one, so print the port and let the server fail loudly if it's taken.
- **Databases and data files.** Two branches with different migrations can't share a database, and one track's leftover rows make another track's tests fail. Use one database per branch, named after it, and let tests create their own. In Shelf, the practice project, the database is a JSON file, and setting the SHELF_PATH variable to a different file in each worktree keeps their data apart.
- **Callbacks.** Login providers and webhooks call back to URLs you register in advance, and most won't let you register one per branch. One option: a shared dev server for the flows that need them.
- **Memory.** Each full local stack (database, app server, workers) costs memory. On our laptops it runs out at around five or six full stacks, an indicative number that depends heavily on the stack.

### Stop only what you started

An agent that "cleans up" containers, or kills whatever holds a port, can take down another track's database in the middle of its test run. Whatever your stack, tell every session: stop only what you started.

```prompt-weak
The tests fail because port 5432 is busy. Fix it.
```

```prompt-strong
The tests fail because port 5432 is busy. Don't stop or kill anything: other tracks run their own databases on this machine. Find out which process holds the port and whether this worktree started it. If it didn't, configure this worktree's stack to use its own port and database name, then rerun the tests.
```

The better prompt keeps the agent inside its own track:

- **It rules out the shortcut:** nothing gets stopped or killed.
- **It says why:** other tracks share the machine.
- **It points to the fix:** this worktree's own port and database.

### A failure under load isn't a regression

When a test times out while five stacks are running, rerun it on its own first. If it passes alone, the machine was overloaded: not a regression, and not a reason to raise the timeout. If it fails alone, it's a real failure.

### Key points

- Give each track its own ports and data.
- Never let a session stop what it didn't start.
- Rerun a failure alone before you call it a regression.

## Part 4 · Run many sessions

<!-- minutes: 4 -->

> With several sessions, your job is to take their decisions in the right order.

### Principles that have held

Tools change every few months. These principles haven't:

- **One session, one track.**
- **Name every session after its track:** "c1-tags", not "claude (3)".
- **Order sessions by priority,** grouped by track, with the focus track at the top.
- **Handle notifications round-robin, top of the list first.** When a session finishes or needs a decision, it tells you. Finish the decision you're making, then go to the highest-priority session that's waiting, not to whichever one pinged last.
- **Keep a plain shell next to each agent,** to run the tests yourself, check git status and read a diff. It also keeps you from typing into the wrong window: Steinberger once prompted the wrong project, and the agent spent about 20 minutes trying to work out what he meant.
- **Keep session IDs.** Agents save sessions and can resume them. Write each ID next to its track: after a restart, it's how you recover which session was doing what.

### Notifications as a queue

Practitioners disagree on notifications. DHH uses a terminal that rings when an agent is ready for a decision. Mitchell Hashimoto, an engineer who deliberately runs one agent, says to turn them off: "Context switching is very expensive."

With one or two agents, notifications mostly interrupt. With five or more and no notifications, you end up checking every window, which is worse. What we do: notifications on, treated as a queue, not an interrupt. When we need deep focus, such as reading a data model line by line, we silence them and let the queue wait.

### Subagent or separate window

Some parallel work doesn't need a window of its own. A subagent is a worker that a session starts for a side task.

| | Subagent | Separate window |
|---|---|---|
| | Works in its own context, returns a summary. | A session of its own, on your screen. |
| Your main context | Stays small | Untouched, but you connect the sessions in your head |
| What you see | The result | Every step |
| Steering mid-task | Hard | Easy |
| Good for | Bounded, verifiable work | Work you may steer, reviews you want to watch |

We use both on purpose. The session where we plan launches the implementation as a subagent in a worktree. The review happens in a fresh, separate window, because that's the one we want to watch, and because a reviewer that carries the implementation's reasoning tends to agree with it (module 07).

### An orchestrator for each plan

When a plan has many pieces, give the plan its own session. Call it an orchestrator, a director or a planner: its job is the plan, not the code. It holds the goal, the decisions and the state of every piece, and starts one focused session per piece, with a kickoff prompt that carries only what that piece needs (module 05). You talk mostly to the orchestrator, and open a piece's session when you want to steer it. If you work on several epics or projects, run one orchestrator for each.

It isn't a swarm. Some tools run many agents for you, under a lead agent or from a script. Those fit bulk work with a clear check, such as a migration across hundreds of files. The orchestrator is for when you want to control each piece yourself.

Conventions that make it work:

- **Roll over instead of overflowing.** When a session's context fills up, the orchestrator writes a handoff pack (module 05), starts a new version of the session from it, such as landing-builder-v3 replacing landing-builder-v2, and retires the old one.
- **Sessions coordinate through files, not through you.** Plans, decisions and states go into the knowledge base, so each session can read what the others did.

### Key points

- One session per track, named and ordered by priority.
- Notifications are a queue, handled from the top of the list.
- Subagents for bounded work, windows for work you'll steer or watch.
- An orchestrator holds a big plan and opens one session per piece, which you can steer. Leave swarms for bulk work with a clear check.

## Part 5 · Grow without burning out

<!-- minutes: 5 -->

> Add sessions in steps, only when the signals say you're ready. Keep every session clean, and keep a pace you can sustain.

### Scale in steps

Don't jump from one agent to twenty. Each stage depends on the previous one having become routine.

#### 2 sessions · A focus track and one satellite

Move on when you're rarely idle waiting and the satellite finishes without being rescued, with its tests as its feedback loop (module 03). Step back when you keep watching one session's output instead of switching.

#### 5 sessions · Planned tracks

Kickoff prompts work cold, and worktrees, ports and data are scripted. Move on when conflicts are rare and predicted, the review queue doesn't grow from one day to the next, and ACTIVE.md, the knowledge-base file with one row per track (module 04), tells you what every session is doing in ten seconds. Step back when PRs wait more than a day for you, or you type into the wrong window.

#### 10 sessions · Agents review agents

Agents review first (module 07), notifications are handled round-robin, every branch has its own stack, and cleanup is a habit. Move on when your minutes per merged PR go down while rework stays flat. Step back when you approve plans without reading them, or rework goes up.

#### 20+ sessions · Most don't write code

Reviews, triage, research and knowledge-base upkeep, with cloud agents taking specified work. Usage limits become a budget question (module 08). There's no next stage, and most engineers don't need this one.

### Session hygiene

With several sessions on one repository, hygiene is about correctness, not tidiness. A stale line in the knowledge base is read as current truth by the next session. A dirty shared folder makes the next session's diff lie.

- **At the start:** fetch and check git status, list the worktrees, check which track this session is for, enter that track's worktree, and name the session.
- **At the end:** the tests pass, or the handoff pack says exactly what doesn't. Everything is committed and pushed, with a PR open or a handoff pack written. The track's row in ACTIVE.md is rewritten. git status is clean.

Ask the agent to run the end-of-session checklist. Better still, make the important checks a hook, such as one that won't let a session end with uncommitted knowledge-base changes (module 03).

### A pace you can keep

Running many agents is more tiring than writing code, not less. Willison finds it "surprisingly effective, if mentally exhausting". Asked whether he could keep up his pace, DHH answered: "This is not sustainable at all."

There's also a temptation. Every prompt is a small bet with a fast, unpredictable payoff, and there's always one more session you could start. Steinberger wrote openly about his "slot machine addiction". It's built into the work, so plan for it:

- **A stop time, and silence after it.** Queue tomorrow's work as issues and kickoff prompts, and turn off agent notifications outside working hours.
- **No long runs just to "use the night".** Unattended work should be work that won't need you when it finishes: research, reviews, specified low-risk tasks.
- **Protect your sleep.** Your judgment is the scarce resource here, and tired review is how bad code gets merged.
- **Watch your hours, not only your PRs.** If your sessions and your hours grow together, you haven't scaled. You've just worked more.

### What lab 6 asks

Lab 6 runs the three tracks you planned in lab 5 at the same time: Track A (S4 and S5, one after the other), C1 and C2. Each track gets its own worktree, data file and preview, and a check before its pull request. Both write to a shared run log, which you hand in with a short record of how the tracks ran. Lena, who leads Shelf this week, is in a chat on the lab page: what the issues and kickoffs leave open, you settle with her, because your sessions can't.

- **Write the merge order at the top of your notes,** and put the sessions on screen in that order, the track that merges first at the top. Part 4.
- **Create three worktrees** from a freshly fetched origin/main, with no upstream. Part 2.
- **Start each track's data and preview,** and get all three checks passing while all three previews run. A check that fails before you change any code is about what the tracks share, not about the code. Part 3.
- **Launch three named sessions** with their kickoff prompts. Each first says what it will do and which files it will touch, and waits for your OK. Part 4.
- **Run the round-robin.** Don't watch the sessions work. When a session needs something the issue doesn't settle, ask Lena, tell the session and write the answer in that track's kickoff file. Part 4.
- **Merge in the planned order,** after asking Lena whether the plan still holds. When the first of C1 and C2 merges, tell the other session and watch whether it adapts on its own. Module 05 explains the conflict.
- **Check main, stop your previews and clean up** the worktrees whose PRs merged. Part 2.
- **Hand in a record PR:** the run log as written, a "how it ran" section and your kickoff changes.

It's done when the tracks have merged in the planned order, the tests and the compatibility check pass on main, the run log shows the three previews running together, each on its own branch, port and data, and every answer a session needed is in its kickoff file.

### Key points

- Step back when the signals warn you.
- Start and end every session clean.
- Protect your judgment with a stop time and sleep.
