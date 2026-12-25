---
title: "Lab 4 — The meeting that was cut short"
module: 4
kind: lab
minutes: 55
level: intermediate
last_reviewed: 2026-12-11
---

# Lab 4 — The meeting that was cut short

## Goal

On Wednesday the team met to settle how Shelf's two storage changes land: C1 (tags) and C2 (a version in the shelf file). You were off. The recording stopped at minute 18, before anything was decided. This week you keep the knowledge base, so from tomorrow every session, yours or anyone's, will learn from it what the meeting decided and what happens next.

You will:

1. find out what the recording settles and what it leaves open,
2. ask Priya, who stayed until the end, what you need,
3. update the knowledge base so it says what is true after the meeting,
4. propose the backlog changes for the team to approve, without touching the tracker.

## Before you start

- This lab's starting repository. It is Shelf as a team that keeps a knowledge base would have it: `AGENTS.md`, `kb/ACTIVE.md` and the decision `D-0001`. C2 is in progress on the branch `c2-file-version`. `issues/` is an export of the team's tracker. A [script in the course repository](../../../practice/lab-04/make_start_repo.py) creates it with both branches. Push it to a new GitHub repository of your own:

  ```bash
  gh repo clone theam/agentic-engineering-101 ~/code/agentic-engineering-101 -- --depth=1
  python3 ~/code/agentic-engineering-101/practice/lab-04/make_start_repo.py ~/code/shelf-lab-4
  cd ~/code/shelf-lab-4
  gh repo create shelf-lab-4 --public --source . --remote origin
  git push -u origin --all
  git branch -r   # shows origin/c2-file-version and origin/main
  ```

  If you already have the course repository, run `git pull` in it instead of cloning it again. The repository is public, as in [Lab 0](../00-start-here/lab.md), so whoever reviews your hand-in can open your pull request. [gh repo create](https://cli.github.com/manual/gh_repo_create)
- The transcript of what was recorded, [storage-sync-2026-12-09.md](../../../practice/lab-04/storage-sync-2026-12-09.md). Keep it **outside** the repository:

  ```bash
  mkdir -p ~/notes
  cp ~/code/agentic-engineering-101/practice/lab-04/storage-sync-2026-12-09.md ~/notes/
  ```

- A notes file outside the repository, for example `~/notes/lab-4.md`.
- Claude Code or Codex, and the GitHub CLI signed in.
- About 55 minutes, 5 of them to set this up.

### Priya

Priya is in **Ask Priya**, on this lab's page in the Academy, just above the hand-in.

- She was in the meeting from start to end. She answers only what you ask, briefly.
- Ask one question per message, in a few words.
- Your agent can't talk to her. If you need something from her, you ask, and you tell the agent. Don't let an agent use the chat for you.
- The Academy keeps your conversation with her and sends it with your hand-in.

If you're following the course without the Academy, ask a colleague to play Priya. Before you start, they read the transcript, privately decide how the meeting ended and pick one thing they remember wrong, and they answer only what you ask.

**On your own repo:** take a real meeting of your team that you missed or that left things half decided, and someone who was there. Use it only if everyone in the meeting agreed to be recorded, and keep side comments about people out of the knowledge base. Everything below applies with your names instead of Shelf's.

## Steps

There are no prompts to copy in this lab. The lesson has the prompts for a meeting. Adapting them to what you find is the exercise.

### 1. Find out what you have (7 minutes)

```bash
git switch main && git pull
git switch -c <a-branch-for-this-meeting>
```

Start a session. With the agent, find out what the recording settles, what is still open when it stops, and what the knowledge base says today about C1 and C2. No file changes in this step.

**Checkpoint:** your notes list what was said and what is open when the recording stops. `git status` is clean.

### 2. Ask Priya (10 minutes)

Ask her what you need. Write her answers in your notes, in her words, with the number of your question: q1 is the first one you sent her, q2 the second.

**Checkpoint:** every open point in your notes has her answer, or a note that she doesn't know.

### 3. Update the knowledge base (15 minutes)

The knowledge base is what the next session will believe. Have the agent update it so that it says what is true after the meeting:

- the decision records in `kb/decisions/`, one per decision or one for all of them,
- the rows of `kb/ACTIVE.md`,
- a meeting note, `kb/meetings/2026-12-09-storage-sync.md`, starting with a `## Decisions` section.

Correct the agent in one sentence each time. Don't edit the files by hand. Refer to people by role and leave out anything personal: only what was decided, which role owns it and by when.

**Checkpoint:** each decision in the meeting note says where you heard it, and points to its record. If you heard it from Priya, the note gives the number of your question, for example "(Priya, q3)". Every statement about the state of C1 or C2 says where it comes from: the recording, Priya with the number of your question, or a command you ran.

### 4. Propose the backlog (10 minutes)

In the same meeting note, add two sections:

- `## Backlog proposal`, with three lists: **Close**, **Update** and **Create**. One line of why for each item, with the decision behind it. An empty list says "None" and why.
- `## Open questions`: what someone still has to answer, and who. If one blocks C1 or C2, say it in that row of `kb/ACTIVE.md` too.

The proposal is pending until the team approves it. Once it is approved, the tracker is the truth, not this note.

Don't create, edit or close anything in the tracker, on GitHub or in `issues/`: the team approves the list first.

```bash
wc -m kb/meetings/2026-12-09-storage-sync.md   # under 2500
```

**Checkpoint:** the note has its three sections and is under 2,500 characters.

### 5. Check it with a fresh session (3 minutes)

The knowledge base is for tomorrow's sessions, so test it on one. Start a new session with no history. Ask it what comes next for C1 and C2, and where it got each answer. No file changes in that session.

If it answers something wrong, the knowledge base is what is wrong. Go back to your first session and have the agent correct it.

**Checkpoint:** the new session gets the order of C1 and C2, what C1 does about the file version and the state of C2 from the knowledge base, and says where each one comes from.

### 6. Commit and open the pull request (5 minutes)

```bash
git diff --name-only main   # only files under kb/
git add kb
git commit -m "<what you recorded>"
git push -u origin <a-branch-for-this-meeting>
gh pr create --fill
```

**Checkpoint:** `git status --short` prints nothing, and `gh pr view` shows your pull request.

## Done when

- [ ] `git diff --name-only main` lists only files under `kb/`.
- [ ] Every decision the meeting took is in a record in `kb/decisions/`, and no record was deleted.
- [ ] `kb/ACTIVE.md` is under 100 lines, and its rows for C1 and C2 give the state and next gate after the meeting.
- [ ] `kb/meetings/2026-12-09-storage-sync.md` has the sections Decisions, Backlog proposal (Close, Update, Create) and Open questions, and `wc -m` prints a number under 2,500.
- [ ] Nothing changed in the tracker: no issue created, edited or closed, and `issues/` is untouched.
- [ ] The transcript is not in the repository, `git status --short` prints nothing, and `gh pr view` shows your pull request.

## What goes in the pull request

Only files under `kb/`: the decision records you added or changed, `kb/ACTIVE.md` and the meeting note. Nothing under `shelf/`, `tests/` or `issues/`, and no transcript. Leave the pull request open until your hand-in has been reviewed.

## Reflect

**What did you learn?** In the hand-in, at most 600 characters: what did the knowledge base say before the meeting that it no longer says, and which fact took you longest to settle, and how did you settle it?

## Stretch

- **Try it on your own repository.** Run the same loop with a real meeting: transcript or notes, the people who were there, then the knowledge base, then a backlog proposal for approval. To include it, add one sentence to **What did you learn?**: what changed in your knowledge base or backlog, and where it came from.
