---
title: "Lab 6 — Three tracks at once"
module: 6
kind: lab
minutes: 75
level: intermediate
last_reviewed: 2026-12-14
---

# Lab 6 — Three tracks at once

## Goal

Run the three tracks you planned in Lab 5 at the same time, each in its own worktree with its own data and its own preview, and land them in the order you decided. Agents do the code. You decide what each session needs, in what order, and what to do when one track gets in another's way. Lena, who leads Shelf this week, is in the chat on this page: what the issues and kickoffs leave open, you settle with her.

Each track has a small preview, like the dev server of a web app, and a check to run before its pull request. Both write to a shared run log. At the end you hand in that log with a short record of how the three tracks ran. The log shows what ran where and when, so you can see whether your tracks really ran together and stayed out of each other's way.

## Before you start

- **Lab 5 merged on `main`:** `kb/tracks.md`, `kb/decisions/D-0001-storage-change-order.md` and `kb/kickoffs/` with `a.md`, `c1.md` and `c2.md`.
- **The track helper on `main`.** Copy [`practice/lab-06/track.py`](../../../practice/lab-06/track.py) to `tools/track.py` in your Shelf repository, commit it on `main` and push, before you create any worktree. Every track then has the same copy. Don't change it during the lab.
- **Screen space for six panes:** one agent and one plain shell per track. Split panes in your terminal, tmux, or an agent-aware terminal all work (see [module 06](README.md#managing-many-sessions)).
- **Notifications on** in your agent or terminal, so a session that finishes or needs input tells you.
- **A notes file** outside the repository, for example `~/lab6-notes.md`. You'll copy what matters into the repository at the end.
- **About 75 minutes.** Most of it is agent time. Your job is decisions.

### Lena

Lena leads the Shelf team, as in Lab 3. She is in **Ask Lena**, on this lab's page in the Academy, just above the hand-in.

- She knows what the team decided today that isn't written anywhere yet. She answers only what you ask, briefly.
- Ask one question per message, in a few words.
- Your sessions can't talk to her. When a session needs something only the team can settle, you ask her and you tell the session. Don't let an agent use the chat for you.
- The Academy keeps your conversation with her and sends it with your hand-in.

If you're following the course without the Academy, ask a colleague to play Lena. Before you start, they privately decide one rule an issue leaves open, one change to the plan, and which ports your team's machines use, and they answer only what you ask.

**On your own repo:** pick three tracks from your own decomposition, including at least one pair with a planned merge order. Take open questions to a real teammate and record their answers the same way. Use your own dev server in place of the preview, and keep a run log the same way: one line per start, stop and pre-PR check, with time, worktree, branch, port and data location.

## Steps

### 1. Put the plan on screen (2 minutes)

Write the merge order from `D-0001` at the top of your notes, and this header under it:

```text
time | session | what it needed | my minutes | could the kickoff have avoided it?
```

Arrange the panes in the same order: the track that merges first at the top.

**Checkpoint:** the order in your notes matches `kb/tracks.md` and `D-0001`.

### 2. Create three worktrees (5 minutes)

```bash
cd ~/code/shelf
git fetch origin
git worktree add --no-track -b s5-remove ../shelf-a origin/main
git worktree add --no-track -b c1-tags ../shelf-c1 origin/main
git worktree add --no-track -b c2-file-version ../shelf-c2 origin/main
git worktree list
```

Use the branch names from your kickoffs. Track A uses the branch of its first issue.

**Checkpoint:** `git worktree list` shows four entries, each on its own branch, and `tools/track.py` exists in all three worktrees.

### 3. Start each track's data and preview (10 minutes)

In each track's **plain shell**, from its worktree:

```bash
mkdir -p ~/shelf-lab-data
export SHELF_PATH=~/shelf-lab-data/c1.json     # a.json, c2.json in the others
python tools/track.py serve &
python tools/track.py check
```

The preview keeps running in the background of that shell for the whole track. `jobs` shows it, and `kill %1` stops it. Only that shell started it, so only that shell stops it.

Start all three before you go on.

**Look for:** a check that fails before you have changed any code. That failure isn't about the code. Find out what the tracks are sharing before you change anything, and fix it for this track without stopping anything another track started. The [module](README.md#isolate-resources-not-just-files) shows how. Lena knows which ports your team's machines use. If you change how a track starts, write it into that track's kickoff file too, so the session uses the same setup.

**Checkpoint:** with all three previews running, `python tools/track.py check` passes in all three worktrees, and each preview shows its own branch: `curl -s http://127.0.0.1:<port>/ | head -1`.

### 4. Launch the sessions (10 minutes)

In each track's **agent pane**, start the agent from the worktree with the same environment as its plain shell, and name the session after the track:

```bash
cd ~/code/shelf-c1
export SHELF_PATH=~/shelf-lab-data/c1.json
claude -n c1-tags        # or: codex
```

Paste the track's kickoff prompt and add:

```text
Run python tools/track.py check before you open the pull request, and paste
its output in the PR. Don't stop or restart any process you didn't start:
the other tracks run their own previews on this machine.
Before changing anything, tell me in five bullets what you'll do first and
which files you'll touch. Then wait for my ok.
```

**Look for:** in each five-bullet plan, files that belong to another track. If you aren't sure whose a file is, ask Lena. Correct the plan before you say ok.

**Checkpoint:** three named sessions, each waiting with a plan. Write each session's name or ID in your notes.

### 5. Run the round-robin (25 to 40 minutes)

Say ok to the plans from top to bottom. Then, until every track has an open PR:

1. **Don't watch the streams.** If nothing needs you, prepare the merge checks or do nothing.
2. **When a notification arrives,** finish the decision you're making, then go to the *highest* session that's waiting, not the one that pinged last.
3. **Note every interaction** in one line, with the header from step 1.
4. **Settle it once, and make it stick.** If a session asks something the issue and kickoff don't settle, don't let it guess and don't guess for it: ask Lena. Give the session her answer, then add it to that track's kickoff file in your main checkout.
5. **Keep sessions in their lanes.** No session stops processes it didn't start, edits another track's worktree or pushes to `main`.
6. **A failing check in one track while the others run** may be the change or may be another track. Ask the session to rerun it, and decide which it is before anyone changes the check or the code.

**Checkpoint:** an open PR for each issue in the three tracks, each with a passing `track.py check` in its description.

### 6. Merge in your planned order (15 minutes)

Before the first merge, ask Lena whether the plan still holds for each track. Then, for each PR she still wants merged, in the order of `D-0001`: in that track's plain shell, `gh pr diff <number> --name-only`, then `python tools/track.py check`, then `gh pr merge <number> --squash`.

When the first storage track has merged, tell the other session only this:

```text
<C1 or C2> has merged into main.
```

Its kickoff already says what to do. Watch whether it does. If it doesn't, ask it to merge `origin/main` into its branch (no rebase, no force-push), explain each conflict against your decision before resolving it, and run the compatibility check from its kickoff.

**Checkpoint:** every PR Lena wants merged shows `MERGED`, in your planned order, any PR she asked you to hold is still open, and the second storage track's PR includes the output of the compatibility check from its kickoff.

### 7. Check `main` and clean up (10 minutes)

```bash
cd ~/code/shelf
git pull
python -m unittest
git log --oneline -8
```

Run the compatibility check from the second track's kickoff once more, on `main`. Then, in each track's plain shell, stop its preview with `kill %1`. From your main checkout, remove the worktrees whose PRs have merged and their branches. Keep the worktree of a PR that stays open (`git worktree remove`, `git branch -D`, `git worktree prune`).

**Checkpoint:** the tests pass on `main`, the compatibility check passes on `main`, and `git worktree list` shows only your main checkout and the worktree of any PR that stays open.

### 8. Hand in the record (5 minutes)

On a branch `lab-6-record` from a fresh `main`:

- Copy the run log as it is: `cp ~/shelf-lab-data/runs.jsonl kb/runs/lab-06.jsonl`.
- Add a section **Lab 6: how it ran** to `kb/tracks.md`, in your own words and under 2,500 characters, the table first:
  - each track with its PR numbers, the order they merged, and any PR left open and why;
  - anything that got in a track's way, how you knew it wasn't the change, and what you did;
  - when two sessions needed you at once, which one you took first and why;
  - the compatibility check on `main`, with its output;
  - your notes table from step 1.
- Commit the kickoff changes you made during the lab, with Lena's answers, if they aren't on `main` yet.

Open a pull request against your own `main` and submit its URL in Academy.

## Done when

- [ ] The PRs of all three tracks are merged in the order of `D-0001`, except any Lena asked me to hold.
- [ ] `python -m unittest` and the second track's compatibility check pass on an up-to-date `main`.
- [ ] My run log shows the three previews running at the same time, each on its own branch, port and data.
- [ ] Every interaction with a session is a line in my notes, and every answer a session needed, Lena's included, is in its kickoff file.
- [ ] `git worktree list` shows only my main checkout and any worktree whose PR stays open.
- [ ] My record PR has the run log as written, the "how it ran" section and the kickoff changes.

## Reflect

In Academy, under 600 characters: which session waited longest for you and why, and how many of your interactions a better kickoff would have avoided. Would you run five tracks tomorrow? What would have to be true first?

## Stretch

- **Script the boring parts.** Write `tools/new-track.sh` (or a `setup` command) that creates a worktree from a fresh `origin/main` with `--no-track`, gives the track its own port and data file, and a cleanup that refuses to remove a worktree whose PR hasn't merged. Use it for at least one track, so the run log shows it, and include it in your record PR.
- **Hand off mid-track.** Stop the second storage session halfway, have it write a handoff pack ([module 05](../05-decompose-into-tracks/README.md#handoff-packs)), and finish the track from a fresh session given only the pack. In the record, say what the fresh session recovered and what it missed.
- **A fourth line.** Run Track A as a subagent launched from a planning session, or add a background session that doesn't write code (a review of an open PR, or research for S7). Compare what you could see and steer with the other tracks.
