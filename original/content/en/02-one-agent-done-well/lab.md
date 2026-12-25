---
title: "Lab 2 — One agent, done well"
module: 2
kind: lab
minutes: 60
level: foundation
last_reviewed: 2026-12-10
---

# Lab 2 — One agent, done well

## Goal

A reader who uses Shelf sends you a four-sentence request and her shelf. You'll turn it into a command, `shelf next`, that she can really use. Writing the code is the easy part: the agent does it in minutes. Your job is to find out what she needs, decide, and lead one agent there through explore → discuss → plan → build → verify → commit. What counts is what the command answers with her shelf, and how you talked to the agent.

The videos and the reading follow [S3](../../../practice/issues/en.md), the stats command. This lab gives you a different request, so the decisions are yours.

While you work, keep a **correction log**: one line every time you have to correct the agent. The pull request is the visible result, but the log is the real output of this lab. Each correction tells you something that was missing: context, a check, a decision or a better question. [Module 4](../04-context-is-infrastructure/README.md#memory-and-the-promotion-path) shows where those lines go next.

## Before you start

- You have your own copy of the practice project from [Lab 0](../00-start-here/lab.md), and `python3 -m unittest` passes on `main`. If Python 3 is called `python` on your machine, use that throughout.
- Start from an up-to-date `main`, in a new worktree, with a folder for this request:

  ```sh
  cd ~/code/shelf
  git fetch origin
  git worktree add --no-track -b next-book ../shelf-next origin/main
  cd ../shelf-next
  mkdir -p issues/next-book
  ```

### The request

A reader who uses Shelf every day, and doesn't program, sends you this:

> When I finish a book, I never know which one is next. Can Shelf tell me what to read now? I guess the one that's been waiting the longest. Here's my shelf.

That is the whole request. Create it as an issue in your Shelf repository with [`gh issue create`](https://cli.github.com/manual/gh_issue_create), so the agent can read it, and note its number:

```sh
gh issue create --title "What do I read next?" --body "When I finish a book, I never know which one is next. Can Shelf tell me what to read now? I guess the one that's been waiting the longest. Here's my shelf."
```

Save her shelf, [reader-shelf.json](../../../practice/fixtures/reader-shelf.json), as `issues/next-book/reader-shelf.json` in the worktree. Don't change it.

### The reader

The reader is in **Ask the reader**, on this lab's page in the Academy, just above the hand-in.

- She answers only what you ask. She won't tell you anything on her own.
- She doesn't program. Ask her about her books and how she reads, not about the code.
- Your agent can't talk to her. If you need something from her, you ask.

Some things only she knows. The agent can't read them in the repository, so it will guess if you don't tell it. Whatever it guesses shows in what the command answers with her shelf.

If you're following the course without the Academy, ask someone to play the reader. Before you start, they read the request and her shelf, and privately decide how she would answer whatever the request leaves open. Then they answer only what you ask.

### What goes in the pull request

| File | Who writes it | Limit |
|---|---|---|
| `issues/next-book/messages.md` | You. Paste, don't rewrite | 2,600 characters |
| `issues/next-book/plan.md` | You, in your own words | 2,600 characters |
| `issues/next-book/reader-shelf.json` | Given. Unchanged | |
| `shelf/commands/next.py` | The agent | |
| `tests/test_next.py` | The agent | |

Whoever reviews your hand-in reads these files, not the pull request description or the commit messages. They read the start of each file first, so the limits keep what matters in view. Measure them with `wc -m`.

Create your two files now, with these headings. `messages.md` holds your messages to the agent at four moments, pasted exactly as you wrote them, without tidying them up. If you sent several at one moment, paste the one that mattered most. Your repository is public, so remove anything private before you paste.

```markdown
# Messages

## 1. Getting started
## 2. Deciding
## 3. Correcting the plan
## 4. The order to build
```

Your questions to the reader and her answers don't go in `messages.md`. The Academy saves that conversation and sends it with your hand-in.

`plan.md` holds your decision and what came out of it:

```markdown
# next-book

## 1. My rule
## 2. The alternative I rejected
## 3. What it should answer (written before building)
## 4. What came out
```

### Your correction log and your session

- Create `corrections.md` in your notes (not in the repository):

  ```markdown
  | # | Stage | What I corrected | What was missing | What would have prevented it |
  |---|---|---|---|---|
  ```

  "What was missing" is one of: **context** (the agent couldn't know), **verification** (it could have checked and didn't), **decision** (a product choice nobody had made), **instruction** (it knew and ignored it) or **model** (a plain mistake).

- Open one session in the worktree (`claude` or `codex`). Use the strongest model you have access to.

**On your own repo:** pick a small feature that someone asked for in a few sentences, where the right behavior depends on things only that person knows. Make sure you can ask them questions, and that the repository has tests the agent can run. Everything below applies with your names instead of Shelf's.

## Steps

There are no messages to copy in this lab. Writing them is part of the challenge: say little to discover, be precise to deliver. Each step says what your message has to achieve and when the agent has to stop.

### 1. Explore (10 minutes)

Look at her shelf first:

```sh
SHELF_PATH=issues/next-book/reader-shelf.json python3 -m shelf list
```

Open the file too. The dates are there, and `list` doesn't show them.

Then send message 1. Tell the agent the problem, not the steps. Your message should get it to read the issue and the code it needs, and to tell you what the request leaves open. It must not build anything yet.

If the agent asks you something the code answers, reply "Read more code to answer your own questions." and log it as a correction. If it asks something only the reader knows, that isn't a correction. Take it to step 2.

**Checkpoint:** you know how many books she has, the status of each one and what Shelf stores for every book. `git status` shows changes only inside `issues/`.

### 2. Discuss (10 minutes)

Whatever depends on her, ask her. You can ask the agent for options and their trade-offs, but the choice is yours.

Then send message 2: tell the agent what you decided. Write your rule and the alternative you rejected in sections 1 and 2 of `plan.md`.

**Checkpoint:** sections 1 and 2 of `plan.md` are written, and `git status` still shows changes only inside `issues/`.

### 3. Plan (10 minutes)

Before you read any plan, work out by hand the three answers `shelf next` should give with her shelf: today, after she finishes the book it answers, and after she finishes the next one. Step 5 runs exactly that. Write the three answers in section 3 of `plan.md`.

Ask the agent for its plan, short, and read it against your rule. Correct it with one-sentence messages, and log each correction. The one that mattered most is message 3.

> [!TIP]
> If your agent has a plan mode (see [permission modes](https://code.claude.com/docs/en/permission-modes) in Claude Code, or plan mode in the [Codex best practices](https://learn.chatgpt.com/guides/best-practices)), try steps 1–3 in it and compare with the conversation approach. Note which one kept *you* reviewing intent instead of code.

**Checkpoint:** the agent's plan does what your rule says and only adds `shelf/commands/next.py` and `tests/test_next.py`.

### 4. Build (10 minutes)

You say when to build. That is message 4. It should get the agent to write the tests first and show you how they fail, then write the code, then run the whole suite with `python3 -m unittest`. Ask for the output as it is, not a summary. For any manual run of the command, the agent sets `SHELF_PATH` to a temporary file.

Let it work, and come back when it reports. Then check the scope yourself:

```sh
git status
git diff --stat
```

New files appear in `git status`, and changes to existing files in `git diff --stat`. Only `issues/` and the two new files from the plan should appear.

If you correct the same problem twice and it's still wrong, go to step 8.

**Checkpoint:** you saw the new tests fail, and `python3 -m unittest` ends with `OK`.

### 5. Verify with her shelf (7 minutes)

Work on a copy. Run `shelf next`. Finish the book it answers, then run `shelf next` again. Do that twice. Replace `ID` with that book's number each time:

```sh
cp issues/next-book/reader-shelf.json /tmp/next-book.json
SHELF_PATH=/tmp/next-book.json python3 -m shelf next
SHELF_PATH=/tmp/next-book.json python3 -m shelf finish ID
SHELF_PATH=/tmp/next-book.json python3 -m shelf next
SHELF_PATH=/tmp/next-book.json python3 -m shelf finish ID
SHELF_PATH=/tmp/next-book.json python3 -m shelf next
```

Compare with section 3 of `plan.md`. If they differ, find out who was wrong: your count, your rule or the code. Paste the commands and their output in section 4. From the tests, the end of each run is enough: the one that failed and the one that passed.

**Checkpoint:** you've seen the command's real output with her shelf, and it matches section 3, or section 4 says why not.

### 6. Ask for hindsight (3 minutes)

```text
Now that you built it, what would you have done differently?
```

Decide for each suggestion: do it now (small and inside the scope), file a follow-up issue with `gh issue create`, or drop it. Don't let hindsight grow the pull request.

**Checkpoint:** each suggestion has a decision.

### 7. Commit and open the pull request (5 minutes)

Check that your two files fit:

```sh
wc -m issues/next-book/messages.md issues/next-book/plan.md
```

Ask the agent to commit the five files, push the branch and open a pull request against `main` in your Shelf repository that closes the issue. Then check:

```sh
git diff --stat origin/main
gh pr view
```

Leave the pull request open until your hand-in has been reviewed. Then merge it. No later lab depends on it.

**Checkpoint:** `gh pr view` shows the pull request, and `git diff --stat origin/main` lists only the five files.

### 8. If two corrections failed: restart (optional, 10 minutes)

If at any point you corrected the agent twice on the same problem and it was still wrong, stop and practice the restart:

```text
Stop. List in at most 10 bullets what we learned: constraints we found,
approaches that failed and why. Don't change any files.
```

Copy the bullets. Discard the work and create a clean worktree. The two `mv` commands keep your `issues/` folder, with her shelf and your two files:

```bash
mv ../shelf-next/issues ../next-book-issues
cd ~/code/shelf
git worktree remove --force ../shelf-next
git branch -D next-book
git worktree add --no-track -b next-book ../shelf-next origin/main
mv ../next-book-issues ../shelf-next/issues
cd ../shelf-next
```

Open a fresh session there. Start it with the bullets, your decisions from step 2, and "plan first, then wait". Log the restart as a correction. It counts as a success.

**Checkpoint:** the new session produced an acceptable plan with fewer corrections than the first one.

### 9. Classify your correction log (5 minutes)

For each row, fill in "What would have prevented it":

- a line in the instruction file (**context** or **instruction**) → [module 04](../04-context-is-infrastructure/README.md),
- a check the agent runs itself (**verification**) → [module 03](../03-close-the-loop/README.md),
- a better question during discussion (**decision**) → this module,
- nothing: it was a genuine judgment call.

**Checkpoint:** every row has a stage, a cause and a prevention.

## Done when

- [ ] I saw the new tests fail, and then `python3 -m unittest` ends with `OK`.
- [ ] `messages.md` has my messages at the four moments, pasted as I wrote them, and is no longer than 2,600 characters.
- [ ] `plan.md` has its four sections, with the real output pasted, and is no longer than 2,600 characters.
- [ ] `git diff --stat origin/main` lists only the five files of the pull request.
- [ ] `corrections.md` has one row per correction, each with stage, cause and prevention.

Paste the pull request URL in **Link to your work**. Your conversation with the reader is saved with your hand-in, so you don't need to paste it. In **What did you learn?**, write two or three sentences: what she told you that changed the command, and what it would have answered if you hadn't asked. You have 600 characters.

## Reflect

- **Where did most corrections happen?** In discussion and plan, or in build and verify? The earlier a correction happens, the cheaper it is.
- **Which cause dominated?** Many "context" rows mean your repository needs better instructions. Many "verification" rows mean the agent needs better checks. Many "decision" rows mean you are delegating choices that are yours.
- **What was your longest message?** Was it making up for context the session should already have had?
- **Did the agent find the open questions, or did you?** If you did, what would it have needed to find them itself?

## Stretch

- **Do S3 with the same cycle.** Create S3 from the [practice issue catalog](../../../practice/issues/en.md): `gh issue create --title "S3: Show reading statistics" --body-file -`, paste its body and finish with Ctrl+D. Take it through the same steps in its own worktree (`git worktree add --no-track -b s3-stats ../shelf-s3 origin/main`), and compare the two correction logs.
- **Draw the system.** Ask for `docs/architecture.md` with a Mermaid flowchart of how a command reaches the file and a sequence diagram for `shelf finish`, citing files and lines. Find one thing that's wrong or unclear and correct it in one sentence. Don't edit the document yourself.
- **Try it on your own repository.** Take a small request from someone who uses something you maintain. Ask them what only they know, keep the same `messages.md` and `plan.md`, and compare what you built with what you would have built without asking.

To include a stretch in your hand-in, add one sentence about it to **What did you learn?**. For S3, say how the two correction logs compare. For your own repository, say what the person told you and how it changed what you built.
