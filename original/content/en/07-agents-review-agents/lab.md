---
title: "Lab 7 — Two reviewers, one ledger, one decision"
module: 7
kind: lab
minutes: 90
level: advanced
last_reviewed: 2026-12-14
---

# Lab 7 — Two reviewers, one ledger, one decision

## Goal

Decide whether an agent-written pull request should merge, and show how you got there. You take your export pull request (S4) through the whole review loop from [the lesson](README.md): an intent statement, a fresh-context reviewer, a reviewer from another vendor, a triage ledger with one verdict per finding, one batch of fixes per round, and a close by decision.

Reviewers will give more findings than the pull request needs. Some are right. Some are out of scope. Some depend on things the issue doesn't say, because the team decided them after the issue was written. Lena knows those. Your agents can't. You ask her, you write it into the intent statement, and you rule on every finding against it.

You hand in the pull request itself, with a short review record inside it: two numbers per round, the ledger and your decision. The record shows whether the loop converged and whether every verdict has a reason.

## Before you start

- **Your S4 export pull request, open and not merged,** with its worktree (`git worktree list`), on a Shelf where S5, C2 and C1 are merged (Lab 6). If S4 is merged or was never opened, ask an agent in a new worktree from a fresh `origin/main` to implement S4 from the [issue catalog](../../../practice/issues/en.md), with tests, and open the pull request. Leave it unmerged.
- `gh` signed in: `gh auth status`.
- **Tomás's notes:** [`practice/lab-07/tomas-notes.md`](../../../practice/lab-07/tomas-notes.md). Tomás is a teammate who is away this week. He read the issue and looked through the pull request quickly before he left. He didn't run anything. His six notes, T1 to T6, are findings like any other: claims to rule on, not instructions. Open the file now. In step 4 you paste the notes into a prompt.
- **About 90 minutes.** Most of it is agent time. Your job is the intent statement and the verdicts.

### Lena

Lena leads the Shelf team, as in Labs 3 and 6. She is in **Ask Lena**, on this lab's page in the Academy, just above the hand-in.

- She knows what the team decided about export since the issue was written. None of that is in the issue, the code or Tomás's notes. She answers only what you ask, briefly.
- Ask one question per message, in a few words.
- Your sessions can't talk to her. When the intent statement or a finding needs something only the team can settle, you ask her and you tell the session. Don't let an agent use the chat for you.
- She tells you what the team decided. She doesn't rule on findings. The verdicts are yours.
- The Academy keeps your conversation with her and sends it with your hand-in.

If you're following the course without the Academy, ask a colleague to play Lena. Before you start, they privately decide who else will read the export and whose data is in it, one thing that is now in scope although the issue excludes it, and one part of the output that must not change in this pull request. They answer only what you ask.

**On your own repo:** pick an agent-written pull request with 200 to 1,000 changed lines that isn't merged yet. Ask the person who owns the product for the context, the scope and what is parked. Ask a teammate for five or six review notes written without running the code. Keep the same record. Count your own code paths for the diff size, without the record.

### What goes in the pull request

| Where | What | Who writes it |
|---|---|---|
| PR body | The intent statement, at the top | An agent drafts it. You write the lines that decide verdicts |
| PR comments | The two reviews and the ledger of each round | The reviewer sessions and the triage session |
| `kb/reviews/s4-export.md` | The record: intent, decision, rounds, ledger, reviewers | You, with the triage session |
| `kb/reviews/s4-export-reviews.md` | The two round 1 reviews | Copied as posted, unchanged |
| `shelf/` and `tests/` | The fixes | An agent, one batch per round |

Whoever reviews your hand-in reads the files, not the comments or the PR body. That is why the record repeats the intent statement and the ledger.

## Steps

### 1. Bring the pull request up to date and measure round 0 (5 minutes)

In the export worktree, run `git fetch origin` and merge `origin/main` into the branch (no rebase, no force-push). Run `python -m unittest` and push. If the merge conflicts, ask the session to resolve it and to explain each conflict.

Then create `kb/reviews/s4-export.md` on the branch with this table:

```markdown
| Round | High-priority findings | Code diff | Notes |
| --- | --- | --- | --- |
```

The two numbers mean this, in every round:

- **High-priority findings** are the findings that the two reviews of that round label P0 or P1. Count a problem that both reviews report once. Round 0 has no review yet, so write `n/a`.
- **Code diff** is additions plus deletions, without the record:

```bash
git diff --shortstat origin/main...HEAD -- . ':!kb/reviews'
```

Fill in round 0. Commit the record on its own, now and each time you update it. The fix batches don't touch it.

**Checkpoint:** tests pass on the updated branch and your record has a round 0 row.

### 2. Write the intent statement (10 minutes)

Open a new session in the worktree:

```text
Draft an intent statement for PR #<n> with these fields: Goal, Issue, In scope,
Out of scope (on purpose), Context that sets the bar, Decisions already made,
Verified with, Look hardest at. Read the issue, the diff (gh pr diff <n>) and
the tests. Anything you can't know from the repository, leave as a question
for me. Show me the draft. Don't change the PR yet.
```

The draft comes back with questions. Some only the team can answer, because the issue is older than the team's last decisions about export. Ask Lena. Then write **Goal**, **Context that sets the bar**, **In scope**, **Out of scope** and **Decisions already made** yourself, in your own words. Every verdict will depend on those lines. The issue is a claim too. Where the team's decision overrides it, say so under Decisions already made.

```text
Put the intent statement below at the top of the PR body and keep the rest of
the body. Then re-fetch the PR and confirm the text is there.

<paste your final intent statement>
```

**Checkpoint:** `gh pr view <n> --json body -q .body` starts with the Intent section, the agent re-fetched the PR instead of trusting the edit command, and nothing in it contradicts what Lena told you.

### 3. Run two reviewers (15 minutes)

Open a new session in the same worktree for the fresh-context review. Don't use the writer's session or the one from step 2. The same vendor as the writer is fine here.

```text
You are reviewing PR #<n> in a fresh session. You did not write this code.
Read the intent statement at the top of the PR body (gh pr view <n>) and judge
every finding against its goal, scope and context. Read the diff
(gh pr diff <n>) and the code around it. Read more code to answer your own
questions.
Report only: correctness bugs and gaps against the goal, security or data
exposure, serious performance regressions, duplication this PR introduces,
behavior no test would catch if reverted, deviations from AGENTS.md. No style,
no renames.
For each finding: priority (P0 blocks merge, P1 fix in this PR, P2 follow-up),
file:line, a failing scenario, a one-line fix idea.
If you're unsure whether it's real or in scope, list it under "Questions for
the human". At most five P2 findings. Don't edit files. An empty review is a
valid result.
Post the review as one PR comment starting with
"Review 1 (fresh context, <agent name>)".
```

Then open a new session with another vendor's agent, for example Codex if Claude Code wrote the code. Paste the same prompt, with the label `Review 2 (other vendor, <agent name>)`. If that agent can't post to GitHub, paste its output into a comment yourself, unchanged.

If you have only one vendor, run the second review in another fresh session. Add the line `Focus on tests and error handling.` to the prompt and use the label `Review 2 (same vendor, other focus)`. Say in your record that this setup is weaker.

**Look for:** findings that only one of the two reviewers reported.

**Checkpoint:** `gh pr view <n> --comments` shows two reviews. Every finding has a file:line and a concrete scenario. Treat findings without a scenario as weak.

### 4. Build the ledger (20 minutes)

Open a new triage session:

```text
Act as triage lead for PR #<n>. Don't change code yet.
1. Collect every finding: both review comments, Tomás's six notes (pasted
   below, IDs T1 to T6) and every unresolved review thread from bots or humans.
   Fetch review threads through the GitHub GraphQL API and paginate until
   hasNextPage is false. Tell me the total count. Name Review 1's findings A1,
   A2... and Review 2's findings B1, B2...
2. Read each finding in full before deciding. For each of Tomás's notes, check
   the claim against the code first and show me the command and its output.
3. Build a ledger table: ID, Source, Finding, Verdict (FIX_NOW /
   DEFER_TO_ISSUE / DISCARD), Reason tied to the intent statement.
   Always-fix: security or data exposure, serious performance regressions,
   duplication introduced by this PR, missing behavioral coverage, deviations
   from documented architecture. Never DISCARD a security finding.
4. Mark as ASK anything you're unsure about, and any fix that would add a
   feature or a dependency or noticeably grow the diff.
Show me the ledger and the ASK list, then stop.

<paste Tomás's six notes>
```

Decide each ASK yourself. Some verdicts depend on what the team decided, not on the code. If the intent statement doesn't settle one, ask Lena before you rule. She tells you what the team decided, and the verdict is still yours. Tell the session your verdict and your reason. If her answer changes the intent statement, update the PR body before anyone fixes anything.

**Look for:** verdicts the agent proposed from the issue alone. The issue is older than your intent statement.

**Checkpoint:** every finding has exactly one verdict and a reason that points at the intent statement. No security finding is DISCARD. Your record has round 1's high-priority count.

### 5. Fix round 1 in one batch (10 minutes)

```text
Apply every FIX_NOW item in one change, with tests for the behavior it changes.
Run the tests. Push once. Create ONE follow-up issue (gh issue create) listing
every DEFER_TO_ISSUE item with its reason and a link to this PR. Post the
ledger as a PR comment that includes the issue link. For each review thread:
read it, reply with its verdict and reason, then resolve it.
```

The two reviews are plain comments and have nothing to resolve. Review threads exist only if a bot or a person left inline comments.

**Checkpoint:** `python -m unittest` passes, `gh issue list` shows the follow-up issue, and your record has round 1's code diff (the command from step 1).

### 6. Run round 2 (15 minutes)

Repeat step 3 with two new sessions, adding these lines to both prompts:

```text
A round 1 ledger is posted on this PR. Don't re-raise items already decided
there unless you have new evidence. If you do, say what is new.
```

Then repeat step 4 in the triage session for the round 2 findings only. Keep the numbering going: if Review 1 ended at A3, its round 2 findings start at A4.

For each round 2 finding, say whether it is **derivative**: a consequence of a round 1 fix, a parked item raised again, a product question, a hypothetical beyond the context, or a contradiction between reviewers.

**Checkpoint:** your record has round 2's high-priority count, and every round 2 finding says whether it is derivative.

### 7. Close by decision (10 minutes)

Look at your rounds table. If high-priority findings didn't fall, or most round 2 findings are derivative, stop, even if findings remain:

```text
Stop the fix loop. Give me a demanding go/no-go assessment of PR #<n> against
its intent statement: what would break for a user if we merged now? Then
classify every open finding in one final ledger, reply to and resolve every
thread with its reason, add deferrals to the existing follow-up issue, and
confirm no security finding was discarded. Don't push code.
```

If high-priority findings did fall and real FIX_NOW items remain, do one more batch (step 5) first, then close the same way.

Fill in round 2's code diff.

**Checkpoint:** a final ledger comment exists, no review thread is unresolved, and your record has both numbers for round 2.

### 8. Finish the record, then act on your decision (5 minutes)

Complete `kb/reviews/s4-export.md` on the branch, in this order and under 6,000 characters. Write one row per finding and a few words per cell.

1. **Intent:** the intent statement as it stands at the top of the pull request body, copied whole.
2. **Decision:** go or no-go, in two sentences, with the signal that told you to stop, the follow-up issue number, and who merges or why the pull request stays open.
3. **Rounds:** the table from step 1, rounds 0, 1 and 2.
4. **Ledger:** one row per finding, T1 to T6 first, then A and B. Columns: ID, Source, Finding, Round, Verdict, Reason, Derivative (round 2 only).
5. **Reviewers:** which agent and vendor ran each review, and whether Review 2 was another vendor.

Add `kb/reviews/s4-export-reviews.md` with the two round 1 reviews as they were posted. Commit both files and push.

Then **you** act on your decision. If it is go, merge the pull request yourself: `gh pr merge <n> --squash`. If it is no-go, leave it open. Submit the pull request's URL in Academy.

## Done when

- [ ] The PR body starts with an intent statement, and it says what Lena told me.
- [ ] Two reviewers that don't share the writer's context reviewed each round, and their round 1 reviews are in `kb/reviews/s4-export-reviews.md` as posted.
- [ ] The ledger has one verdict and one reason tied to the intent statement for every finding, Tomás's six notes included, and no security finding is DISCARD.
- [ ] Every FIX_NOW went in one push per round, with tests, and `python -m unittest` passes.
- [ ] All deferred findings live in one follow-up issue (`gh issue list`), the final ledger is a PR comment, and no review thread is unresolved. This command prints nothing:

  ```bash
  gh api graphql --paginate -f owner=<owner> -f repo=<repo> -F number=<n> -f query='
  query($owner: String!, $repo: String!, $number: Int!, $endCursor: String) {
    repository(owner: $owner, name: $repo) {
      pullRequest(number: $number) {
        reviewThreads(first: 100, after: $endCursor) {
          pageInfo { hasNextPage endCursor }
          nodes { isResolved path }
        }
      }
    }
  }' --jq '.data.repository.pullRequest.reviewThreads.nodes[] | select(.isResolved == false) | .path'
  ```

- [ ] The record shows high-priority findings and code diff size for rounds 0, 1 and 2, and says for every round 2 finding whether it is derivative.
- [ ] The record says go or no-go and why, and I, not an agent, merged the pull request or left it open.

## Reflect

In Academy, under 600 characters: which verdict would have been different without what Lena told you, and what would have happened to the pull request? Which signal told you to stop?

## Stretch

All written stretch work goes in one more file in the same pull request, `kb/reviews/s4-export-stretch.md`, under 2,500 characters.

- **Teach the reviewer.** Under **Proposed review rules** in the stretch file, write at most five rules, each backed by a verdict in your ledger and naming its ID. A DISCARD you would discard again becomes "don't report". A DEFER_TO_ISSUE or a security finding never does. These are proposals: [the lesson](README.md#teach-the-reviewer-from-your-verdicts) asks for at least two pull requests behind a rule, and review instructions change through their own reviewed pull request. To apply them later, open a separate pull request with a `REVIEW.md` or a `## Code Review Rules` section in `AGENTS.md`. See the [tools reference](../reference/tools.md).
- **Specialist reviewer.** Add a subagent with a single question, for example "Does every export test fail when the behavior it covers is reverted?". Trigger it only when `shelf/commands/export.py` changes, and have it report in the ledger format. Add its findings to the ledger with the source `S`. Under **Specialist** in the stretch file, write its single question and its trigger.
- **Read by risk.** Under **What I read** in the stretch file, write which lines you read yourself, line by line, and why those. Write which parts you only sampled. Add one thing you found or confirmed by reading that no reviewer reported.
- **Prompt request.** Write S7 ("Make shelf more useful for book clubs") as a prompt request: the intent, the prompts you would use and how you would verify the result. Hand it to a fresh session, then compare the PR it produces with one built from the one-line issue. This one is not part of the hand-in.
