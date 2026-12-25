---
title: "Lab 10 — Did the 30 days work?"
module: 10
kind: lab
minutes: 65
level: advanced
last_reviewed: 2026-12-15
---

# Lab 10 — Did the 30 days work?

## Goal

Tomás ran the 30-day plan from [the lesson](README.md) on Shelf, from 16 November to 13 December 2026. Tomorrow he shows Lena his retrospective and asks to go from six parallel sessions to eight. You are his buddy for the plan, and he asked you to read it first.

You check his **deliverables** against the evidence, redo his **before and after** with the lesson's rule (same metrics, same method, same window), rule on the **five things he'll tell Lena**, and tell him what to **keep, change and drop**.

His files give you part of the month. The rest isn't in any file. Then you start your own 30 days, in private.

## Before you start

- Your [Shelf](../../../practice/shelf/) repository, with `gh` signed in (`gh auth status`). You don't need the earlier labs merged.
- The data for this lab: copy the contents of [`practice/lab-10/`](../../../practice/lab-10/) from the course repository into `kb/buddy/` of your Shelf repository, so you have `kb/buddy/retrospective.md`, `kb/buddy/checkins/` and the rest. Paths inside those files start from `kb/buddy/`. Commit and push it on `main` before you start, so your pull request holds only your review.
- One coding agent.

### Tomás

Tomás is on the Shelf team, as in earlier labs. He is in **Ask Tomás**, on this lab's page in the Academy, just above the hand-in.

- He knows what he did during the month and how he got each number. He answers only what you ask, briefly.
- Ask one question per message, in a few words, about one thing.
- Your agent can't talk to him. When the review needs something only he knows, you ask him and you tell the agent. Don't let an agent use the chat for you.
- The Academy keeps your conversation with him and sends it with your hand-in.

If you're following the course without the Academy, ask a colleague to play Tomás. Before you start, they privately decide three facts about the month that no file shows. They answer only what you ask, and no more than you ask.

### What goes in the pull request

| File | What it holds |
| --- | --- |
| `kb/buddy/review/checklist.md` | Your verdict on the capstone checklist. Under 2,500 characters. |
| `kb/buddy/review/before-after.md` | The before and after, redone. Under 2,500 characters. |
| `kb/buddy/review/for-tomas.md` | Your ruling on his five claims, and keep, change and drop. Under 2,500 characters. |

These are the team's invented numbers, so they can be public. Your own plan and your own numbers never go in this pull request.

**On your own repo:** step 8 starts your own 30 days. Keep those files where your employer allows.

## Steps

### 1. Read what Tomás will tell Lena (5 minutes)

Read `kb/buddy/retrospective.md`, then `kb/buddy/30-day-plan.md`. The retrospective opens with the five claims he'll make. His files are as he left them on 14 December, the day he wrote the draft. `merged.json` was exported later: it runs to 20 December.

**Checkpoint:** for each of the five claims, you can name the number it rests on and where that number comes from.

### 2. Check the deliverables (15 minutes)

The four check-ins hold the 17 items of the capstone checklist, each with Tomás's mark: ticked, not ticked or dropped. A ticked box is a claim. For every item, open the evidence it points to and decide: **done** (the evidence shows it), **not shown** (ticked, but the evidence doesn't show it), **not done**, or **dropped with a reason**.

Give the first pass to your agent. Then check it yourself: where the evidence is command output, read the output to the end, and where a check-in gives a list, compare it with the evidence.

Write `kb/buddy/review/checklist.md`: one line with the four counts, then a table with a row for every item that isn't a plain **done**: the item, Tomás's mark, your verdict and the evidence in a few words.

**Checkpoint:** the four counts add up to 17, and every row names the file that shows it.

### 3. Redo the before and after (15 minutes)

The lesson's rule is the same metrics, the same method and the same window. For each row of Tomás's table, decide whether his two numbers can be compared. From `merged.json`, have your agent compute with a command, for Tomás's own PRs:

- PRs merged and median cycle time over the 28 days of his plan, a window as long as the baseline's.
- Rework for week 4: PRs merged in the week that needed a follow-up fix or revert within 7 days of their merge. Read PR bodies when a title is ambiguous. A follow-up isn't always a fix, and 7 days means 7 days.

Write `kb/buddy/review/before-after.md`: a table with one row per metric of his table that has two numbers, plus rework: baseline, the comparable number after, the change, your source, and whether window and method match. Where the files can't tell you, write what you'd need to know.

**Checkpoint:** every number has the command or file it comes from, and you checked two rework classifications yourself.

### 4. Ask Tomás (10 minutes)

The files don't say how every number was taken, what else happened that month, or what the work was. Decide what you need to know to rule on each claim, and ask Tomás. Read each answer before you ask the next one: an answer can open a question you didn't have. Everything your review takes from him cites the number of your question, counting from your first one, for example "(Tomás, q2)".

**Checkpoint:** no claim is left resting on something you assumed.

### 5. Rule on the five claims (10 minutes)

Write `kb/buddy/review/for-tomas.md`. Start with a table, one row per claim: **holds**, **doesn't hold** or **can't tell**, with the number and the reason in one line. If something else could explain a change, don't credit the plan with it. A number that got worse is a finding, not a failure.

**Checkpoint:** each ruling cites a file, a command or an answer from Tomás.

### 6. Keep, change and drop (5 minutes)

In the same file, add:

- **Keep**, **Change**, **Drop**: at least one item each, with the evidence for it.
- **Eight sessions?** Your answer to what he wants to ask Lena, and what it depends on.
- **Next 30 days:** one commitment to replace his three, with a deliverable someone else can verify and a metric with its method.

**Checkpoint:** nothing in Keep is something your checklist marked not shown or not done.

### 7. Hand in (5 minutes)

Open a pull request against your own `main` with your three files. In Academy, submit its URL and write the reflection. Your conversation with Tomás goes with it.

**Checkpoint:** the pull request shows only your three files.

### 8. Your own 30 days, in private (optional, 30 minutes to start)

`kb/buddy/templates/` has the four blank files Tomás started from. Copy them into your own knowledge base.

1. **Take your baseline.** Run the [Lab 1 stretch](../01-from-chatbot-to-system/lab.md) command for the 28 days before your plan. Save the repository, the dates, the merged PR count and the median cycle time. Write down how you measured every other number you want to compare.
2. **Draft the plan.** In a session where your knowledge base lives, type:

   ```text
   Read my baseline notes at <path>. Then read this repository and draft
   kb/30-day-plan.md from kb/buddy/templates/30-day-plan.md. The four weeks
   are: context, verification and guards, parallel tracks, review and economics.
   For each week, list deliverables that can be verified with a command or a
   file, and the risks specific to this repository. Ask me about anything you
   can't find out from the code. Don't invent baseline numbers.
   ```

3. **Set up the check-ins.** Put a recurring 15-minute block in your calendar and find a buddy. At the end of each week, have your agent verify that week's items of the capstone checklist and show you the evidence, without fixing anything.
4. **Close the month** the way you just closed Tomás's: the same window and method as your baseline, rework counted one week after week 4 ends, and a fresh session that reads your retrospective as a skeptical reviewer before anyone else does.
5. **Share one practice back** through the "Share your practice" form described in [CONTRIBUTING](../../../CONTRIBUTING.md).

**Checkpoint:** every deliverable in your plan says how to verify it, and every baseline row says how it was measured.

## Done when

- [ ] My checklist verdict counts the 17 items in four groups, and every item that isn't done names its evidence.
- [ ] My before and after uses the same window and method as the baseline, and rework for week 4 is counted with its evidence.
- [ ] What I took from Tomás cites the number of my question.
- [ ] Each of his five claims has a ruling with a number and a reason.
- [ ] Keep, Change and Drop each have an item with evidence, and I answer whether he should go to eight sessions.
- [ ] My pull request holds my three files, each under 2,500 characters.

## Reflect

In the Academy, under 600 characters: which of Tomás's claims would you have believed from the retrospective alone, and what changed your mind?

## Stretch

The first two each add a section to a fourth file, `kb/buddy/review/extra.md`, and earn merit. Keep it under 2,500 characters too.

- **Make one deliverable true.** Pick one item you marked not shown and do it in your own Shelf, in the same pull request: the change, and the saved output that shows it now holds ([module 3](../03-close-the-loop/README.md)). In `extra.md`, name both files.
- **One practice to share.** From Tomás's month, write the practice you'd share back in the lesson's four parts: context, what he did verbatim, evidence marked as indicative, and what didn't work.
- **Run it again in 30 days.** No merit: the Academy can't check a month it doesn't see. Measure your own numbers again a month after your plan ends, when you're no longer following it. Did they hold?
