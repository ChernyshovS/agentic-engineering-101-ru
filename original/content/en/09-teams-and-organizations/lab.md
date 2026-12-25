---
title: "Lab 9 — One page the team works by"
module: 9
kind: lab
minutes: 75
level: advanced
last_reviewed: 2026-12-15
---

# Lab 9 — One page the team works by

## Goal

Until now, how the Shelf team uses agents has lived in Lena's and Tomás's habits. In January two new people join. Lena wants one page that people and agents both read: the team's **working agreement**, as in [the lesson](README.md). You write it: who acts in each column of the board, how a pull request gets reviewed and merged, the security rules, and what enforces each rule.

First you find out how the team runs agents today, and you map the **lethal trifecta** for every agent it runs. The team's repository shows part of it. The rest isn't in any file. Then, if you want, you run the same inventory on your own team, in private.

## Before you start

- Your [Shelf](../../../practice/shelf/) repository, with `gh` signed in (`gh auth status`). You don't need the earlier labs merged.
- The data for this lab: copy the contents of [`practice/lab-09/`](../../../practice/lab-09/) from the course repository into `kb/team/` of your Shelf repository, so you have `kb/team/workflows/`, `kb/team/board.md` and `kb/team/rules-today.md`. Commit and push it on `main` before you start, so your pull request holds only your results.
- One coding agent.

### Lena

Lena leads the Shelf team, as in earlier labs. Tomás and Priya are the other two people on it. She is in **Ask Lena**, on this lab's page in the Academy, just above the hand-in.

- She knows how the team is really set up. She answers only what you ask, briefly.
- Ask one question per message, in a few words.
- Your agent can't talk to her. When the inventory needs something only she knows, you ask her and you tell the agent. Don't let an agent use the chat for you.
- The Academy keeps your conversation with her and sends it with your hand-in.

If you're following the course without the Academy, ask a colleague to play Lena. Before you start, they privately decide the facts about the team that no file shows, starting with whose token each automation uses and where each person runs agents. They answer only what you ask.

### What goes in the pull request

| File | What it holds |
| --- | --- |
| `docs/agent-inventory.md` | Every agent and automation the team runs, the lethal trifecta for each, and the change for any row with three "yes". Under 2,500 characters. |
| `docs/agentic-working-agreement.md` | The agreement: board and gates, review and merge, security, disclosure. Every rule says what enforces it. Under 2,500 characters. |
| `docs/asks.md` | One decision you need from Lena, asked well. Under 1,000 characters. |

`wc -m docs/*.md` counts the characters.

This is an invented team, so it can be public. What you find out about a real team never goes in a public pull request.

**On your own repo:** step 9 runs the same inventory on your own team. Keep that file out of any public repository.

## Steps

### 1. Read what the repository shows (5 minutes)

Read `kb/team/`: the two workflow files, the board and the rules the team has written down.

**Checkpoint:** you can name each automation in the repository, what it reads and what it can post or change.

### 2. Inventory from the files (10 minutes)

Open a session at the root of your repository and type:

```text
Let's discuss before writing anything. I'm going to write a one-page working
agreement for how the Shelf team uses coding agents. The team's data is in kb/team/.
First, inventory how the team runs agents today, as facts with evidence (file
path and line). Cover: every agent and automation, what each one reads, which
credentials it uses, what it can post or change, who moves cards on the board,
and which rules are written down. Mark anything the files don't show as "unknown".
Do not propose changes yet.
```

**Checkpoint:** every item has a path or says "unknown". If the agent states something without evidence, reply "Show me where you found that" before moving on.

### 3. Find out what the files don't show (10 minutes)

The unknowns are Lena's. Ask her, one at a time, and tell your agent what she says. Number your questions in the order you ask them: your files cite them, for example "(Lena, q2)".

The inventory covers the people too. An agent session that a person runs is an agent the team runs.

**Checkpoint:** nothing you need for the table in step 4 is still "unknown".

### 4. Map the lethal trifecta (10 minutes)

Have your agent write `docs/agent-inventory.md`: one table with a row for every agent and automation the team runs, people's own sessions included.

```markdown
| Agent | Identity and credential | Private data | Untrusted content | External communication | Change | Source |
```

Each of the three middle cells is "yes" or "no", with the reason in a few words. For every row with three "yes", write the smallest change that removes one leg. Telling an agent to be careful doesn't remove a leg: the change has to be a token, a permission or where the thing runs.

**Checkpoint:** no row has three "yes" without a change, every cell has its source (a file or Lena, with the number of your question), and the file is under 2,500 characters.

### 5. Choose the board and the gates (10 minutes)

Ask for options, not a document:

```text
Give me two or three options for the team's board columns and gates. Start
from kb/team/board.md. Constraints: agents act only in a planning column and
an implementation column; a named human is assigned before an agent starts;
humans move cards, accept plans and merge. For each option list the columns,
who acts in each, what a card needs to leave it, and how we tell "PR still in
CI" apart from "PR ready for a human". Recommend one. Don't write the agreement yet.
```

The team's board has four columns today. Yours can add columns or rename them.

**Checkpoint:** you picked an option and can say why in one sentence. Check it against the six cards in `kb/team/board.md`: which of them would it have stopped, and where?

### 6. Write the agreement (15 minutes)

Paste this skeleton into the session:

```markdown
# Working agreement: agents on Shelf
Last reviewed: YYYY-MM-DD

## 1. Board and gates
| Column | Who acts | Leaves when |
- A human is assigned before an agent starts.
- "Ready for a human" means:

## 2. Review and merge

## 3. Security

## 4. Disclosure
```

Then type:

```text
Write docs/agentic-working-agreement.md with this skeleton, from the decisions
in this conversation and what Lena told me. Under 2,500 characters. After every
rule in sections 2 to 4, say what enforces it: (setting: ...), (check: ...) or
(person: ...). Do not invent rules we didn't discuss.
```

Read the whole file. For each rule, ask what stops it from being broken tomorrow. A rule that only a person enforces is a habit: decide which rules can stay habits, and change what enforces the others. Correct in short sentences. Don't edit the file by hand.

**Checkpoint:** every rule is something you decided, every rule in sections 2 to 4 names what enforces it, and nothing in the file is contradicted by how the team is set up today.

### 7. Ask Lena for one decision (5 minutes)

Some of what the agreement needs isn't yours to decide. Pick the decision that blocks the agreement most and write it in `docs/asks.md` the way [the lesson](README.md#asking-well) asks:

```markdown
# Asks

## 1. <the decision, in one line>
- Need: <the question, your options as (a), (b), (c), and the one you recommend>
- Why now: <what it blocks>
- Meanwhile: <what the team does until she answers>
- Status: open, asked on YYYY-MM-DD
```

You don't send this in the chat. It stays in the file, for Lena to answer after the lab.

**Checkpoint:** someone who reads only this file can answer with one letter.

### 8. Hand in (5 minutes)

Open a pull request against your own `main` with your three files. In Academy, submit its URL and write the reflection. Your conversation with Lena goes with it.

**Checkpoint:** the pull request shows only your three files, plus the Stretch files if you did them.

### 9. Your own team, in private (optional, 20 minutes)

Run steps 2 to 4 on a repository your team really uses. Check the unknowns with a teammate. Take what you find to your team lead before you write any rule. Keep the file outside any public repository: it lists where your team can be attacked.

**Checkpoint:** your own inventory, with no row left at three "yes", in a file nobody outside your team can read.

## Done when

- [ ] `docs/agent-inventory.md` has a row for every agent and automation the team runs, people's own sessions included, and every cell has its source: a file or Lena.
- [ ] No row has three "yes" without a change that removes one leg, and no change is only an instruction to an agent.
- [ ] In the agreement's board, agents act in two columns only, a human is assigned before an agent starts, and humans accept plans and merge.
- [ ] Every rule in sections 2 to 4 of the agreement says what enforces it, and none is contradicted by how the team is set up today.
- [ ] `docs/asks.md` asks Lena for one decision, with options, a recommendation, why now and what happens meanwhile.
- [ ] My pull request holds my three files, inside their limits, plus the Stretch files if I did them, and nothing about a real team.

## Reflect

In the Academy, under 600 characters: which answer from Lena changed the agreement the most, and what would the page have said without it? Which rule did you leave to a person, and why?

## Stretch

The first two each add a section to `docs/agreement-stretch.md` and earn merit. Merit counts only when the agreement stands on what Lena told you. Keep that file under 2,500 characters.

- **Turn one rule into a guard.** Pick the rule that is most likely to be forgotten and that a program can check. Write the smallest deterministic check for it, with a test, and commit both in the same pull request. In the section **Guard**, give the command and paste what it printed when it failed on a bad example and when it passed on a good one.
- **Attack it from a fresh session.** A session that didn't write the agreement reads it as a skeptical senior engineer who just joined: the three rules most likely to be ignored, any contradiction between rules, and one gap an attacker could use. In the section **Attack**, give each finding a verdict, `FIX_NOW`, `DEFER_TO_ISSUE` or `DISCARD`, with one line of reasoning, and apply the `FIX_NOW` items. Security gaps are never discarded.
- **Walk your team through it.** No merit: the Academy can't check a meeting it doesn't see. Run 30 minutes with your own team on your own agreement, ask each person to name one rule they disagree with, and record each decision.
