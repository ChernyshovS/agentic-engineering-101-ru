---
title: "Agents review agents · Reading"
kind: reading
last_reviewed: 2026-12-01
---

# Module 07 · Agents review agents

<!-- Written version of the module for Agentic Engineer Academy. Its parts come from the lesson and its lab, not from the videos. Format: docs/reading-format.md. -->

## Part 1 · Reviewers that don't share the writer's blind spots

<!-- minutes: 3 -->

> The agent that wrote the code shouldn't be its only reviewer. Reviewers that don't share its assumptions find what it can't.

### Two ways review fails

After module 06 you have five sessions running and, by the afternoon, five pull requests (PRs). Each agent says it's done. You can't read thousands of lines one by one, and you shouldn't merge them unread.

Automated review helps, but it fails in two opposite ways:

- **Nobody independent looks.** The agent that wrote the code also grades it, so it doesn't question its own choices.
- **Review never ends.** An agent told to "address the comments" accepts them all. Each fix adds code, the new code gets reviewed, and the PR grows every round.

This module is the system we built against both: independent reviewers, a ruler for what belongs in the PR, a ledger for decisions, and a clear point where a human stops the loop.

### A fresh context and another vendor

A reviewer can be independent of the writer in two ways. They catch different problems, so use both.

- **A fresh context.** A new session with no memory of the implementation. It sees only the diff, the code around it and your criteria. In the words of Claude Code's best practices: "A fresh context improves code review since Claude won't be biased toward code it just wrote."
- **A model from another vendor.** Models trained differently have different blind spots. DHH, the creator of Ruby on Rails, has one vendor's model do the work, a second vendor's model review it, and a bot review the PR on GitHub. His reasoning is the one behind human code review: "if you finish a job and you ask your also very good peer to review it, you're gonna end up with better code."

Addy Osmani, an engineer who writes about agentic code review, says the same: two reviewers that work differently catch different kinds of bugs, and that variety matters more than picking the "best" one. So when your two reviewers report completely different findings on the same PR, that alone doesn't mean something is wrong. Both sets go into one ledger (Part 3).

### Specialists for risky areas

A general reviewer spreads its attention thin. Where mistakes are expensive, such as security or privacy, add a narrow specialist. It needs one question ("can any user read or change data they shouldn't?"), runs only when the diff touches its area, reports in the ledger's format, and runs as a subagent (module 06), with its own context.

### Key points

- Review in a fresh session and, where you can, with another vendor's model. They find different problems.
- Add specialists where mistakes are expensive, each with one question.

## Part 2 · A ruler for every finding

<!-- minutes: 4 -->

> Every finding raises a question: does this belong in this PR? Write the answer down before the first review, and give it to every reviewer.

### Reviewers without a ruler

The first version of our agent for sorting review comments was an optimist. For each comment from a review bot it could apply it, file it or discard it, and in practice it applied almost everything. It worked all night, and phones buzzed with GitHub notifications until morning.

A PR of about 5,000 changed lines grew to between 20,000 and 40,000. The reviewer kept raising things like "if a user types some unusual character, it could be SQL injection". That had nothing to do with the PR's goal, and the product was an internal tool reachable only from inside the company.

Every comment looked plausible on its own. What was missing was a ruler. If nothing written says what belongs in the PR, the most confident reviewer wins. The fix:

- **Reviewers and the agent that sorts their comments always get the PR's goal and the project context:** internal or internet-facing, who uses it, what data it touches.
- **When unsure whether to implement something, the agent asks a human,** instead of defaulting to yes.

### The intent statement

The ruler is the PR intent statement. Write it before the first review, put it at the top of the PR body, and give it to every reviewer. It has eight fields:

- **Goal:** one sentence, the behavior this PR delivers.
- **Issue:** a link to it.
- **In scope:** what this PR changes.
- **Out of scope (on purpose):** what it doesn't change, and where that lives.
- **Context that sets the bar:** internal or internet-facing, who uses it, what data, how reversible.
- **Decisions already made (don't re-open):** choices a reviewer might question.
- **Verified with:** the commands run and their results.
- **Look hardest at:** the risky files or functions.

In Shelf, the practice project, issue S5 is "Remove a book, with confirmation". Its goal is that "shelf remove ID --yes" removes exactly one book, and without --yes nothing is removed. Out of scope, among others: id reuse after removing the newest book. The context: a local single-user CLI, where the data file belongs to the person running it, with no network. A decision already made: no "Are you sure?" prompt.

People skip the context line. For us, it was the line that stopped the PR from growing. The project context lowers the bar for some threats, not all: internal tools still leak data and still have authorization bugs.

### A reviewer prompt that keeps the goal in mind

```prompt-weak
Review this PR and fix everything you find.
```

```prompt-strong
You are reviewing PR #<n> in a fresh session. You did not write this code. Read the intent statement at the top of the PR body (gh pr view <n>): it is the ruler, so judge every finding against its goal, scope and context. Read the diff (gh pr diff <n>) and the code around it, and read more code to answer your own questions before reporting. Project context: <internal tool used only inside the company | internet-facing product | library other teams depend on>. Data: <none | personal | money>. Calibrate threats to this context. Report only: correctness bugs and gaps against the goal; security or data exposure; serious performance regressions; duplication this PR introduces; behavior no test would catch if reverted; deviations from documented architecture (AGENTS.md, docs/). Do not report formatting, anything CI enforces, renames or preferences. Label problems that predate this PR as PRE-EXISTING. For each finding: priority (P0 blocks merge, P1 fix in this PR, P2 follow-up), file:line, a concrete failing scenario, a one-line fix idea. If you are unsure whether a finding is real or in scope, don't decide: list it under "Questions for the human". At most five P2 findings. Do not edit files. If nothing reaches P0 or P1, say so. An empty review is a valid result.
```

The weak prompt has no goal, no context and no bar, and it lets the reviewer edit code. The better one:

- **Makes the intent statement the ruler,** with the context to calibrate threats.
- **Lists what to report,** and what not to.
- **Asks for evidence:** a priority, a place in the code and a scenario that fails.
- **Leaves doubts to a human,** and doesn't let the reviewer edit files.
- **Allows an empty review.** A reviewer asked to find gaps "will usually report some, even when the work is sound, because that is what it was asked to do", in the words of Claude Code's best practices. Allowing "nothing at P0 or P1" removes the pressure to invent findings.

### Key points

- Write the intent statement before the first review. Its context line sets the bar for threats, never removes it.
- Give the reviewer the ruler, a short list of what to report, and permission to find nothing.

## Part 3 · One verdict per finding

<!-- minutes: 4 -->

> Treat findings as claims to rule on, not instructions. Each one gets a verdict tied to the intent statement, and every thread gets a reply.

### The triage loop

Every round follows the same loop. Findings arrive as review comments and as review threads, the conversations that start on a line of the PR.

- **Collect** every finding: the review comments and every unresolved thread.
- **Read** each one in full before deciding. Bulk-resolving hides what you didn't read: we found a hidden high-priority finding only because the agent read every thread first.
- **Record one verdict per finding** in a ledger, a table with the finding, its verdict and the reason.
- **Batch** the fixes into one push per round.
- **Reply to and resolve every thread,** including discarded ones, with the verdict and the reason. Months later, it's how anyone knows why a finding was dropped.

### Three verdicts, and ASK

Each finding gets exactly one of three verdicts.

- **FIX_NOW:** it breaks the stated goal, or it belongs to an always-fix category.
- **DEFER_TO_ISSUE:** real, but outside this PR's intent. It goes into a follow-up issue that makes sense on its own.
- **DISCARD:** a nitpick, a preference, or wrong. Don't turn nitpicks into issues nobody will pick up.

When the agent can't tell which verdict applies, it marks the finding ASK and waits. ASK isn't a fourth verdict. It means a human decides.

### The S5 ledger after round 1

This is the ledger of the S5 PR after its first round.

- **F1 · FIX_NOW.** Another vendor's reviewer: "remove 42 --yes" with an unknown id exits with code 0 and prints nothing. It breaks the goal: the user thinks a book was removed.
- **F2 · FIX_NOW.** The fresh-context reviewer: no test fails if the --yes check is deleted. Always-fix: missing behavioral coverage.
- **F3 · FIX_NOW.** The PR bot: the new remove method copies the find-by-id loop instead of reusing it. Always-fix: duplication this PR introduces.
- **F4 · DEFER_TO_ISSUE.** Another vendor's reviewer: after removing the newest book, the next add reuses its id. Real, but the issue puts it out of scope.
- **F5 · DEFER_TO_ISSUE, after ASK.** The fresh-context reviewer: a title with terminal escape sequences could fake what list prints. Security is never discarded, but on a local single-user tool the attacker already controls the file. A human decided, and it went into the same follow-up issue.
- **F6 · DISCARD.** The PR bot: rename --yes to --force. A decision already made in the issue.

Six threads, six replies, one follow-up issue, and every verdict ties back to the intent.

### Always-fix categories

These get fixed in the PR however the intent is worded, because they cost little now and a lot later:

- **Security or data exposure.** Never discarded: fix it, defer it with a written reason, or ask a human.
- **Serious performance regressions.**
- **Duplication introduced by this PR.** Agents copy code readily, and every copy is a future inconsistency.
- **Missing behavioral coverage.** The tests must be able to fail if this PR's behavior is reverted.
- **Deviations from documented architecture,** such as the rules in AGENTS.md.

Also read rewritten tests closely. Osmani warns that agents sometimes change a test's checks to match newly broken behavior.

### Tooling traps

Our loop broke on tooling more often than on judgment:

- **Pagination.** GitHub returns at most 100 review threads per request. One of our PRs had more than 100, and an agent that read only the first page said everything was resolved. Loop until there are no more pages.
- **Silent failures.** A command to edit a PR description once failed with no error. After an agent writes to GitHub, have it fetch the result again and check.
- **Cost per push.** A review bot that runs on every push multiplies review cost by the number of pushes. One more reason to batch fixes per round (module 08).

### Key points

- One verdict per finding, tied to the intent, and ASK when the agent can't tell.
- Always-fix categories get fixed whatever the intent says.
- One push per round, and a reply on every thread.

## Part 4 · Close by decision

<!-- minutes: 3 -->

> Review rounds should converge. When high-priority findings stop falling, more rounds won't help: stop and decide.

### Count high-priority findings per round

Watch one number: high-priority findings (P0 and P1) per round.

We learned this the expensive way. One large PR went through about 20 automated review rounds and more than 200 threads. Its high-priority findings went 8, 5, 3 and 0 in the first four rounds, then back up to 3 and 4. These numbers are indicative, not a benchmark.

After round 4 the loop was generating its own findings. Each cycle of CI and review took about 40 minutes, so twenty rounds cost more than a working day of waiting, plus our attention every time a round ended.

### What derivative findings look like

Derivative findings come from the review loop itself, not from the original change. When most findings in a round are of these kinds, stop pushing fixes:

- **Consequences of last round's fixes.** "The helper you extracted should also handle X." If your fix broke something, fix it. If the reviewer wants to extend the new code, that's the PR growing.
- **Deferred items raised again in new words.** "Ids get reused after removal" comes back as "ids aren't stable across remove and add". Reply with the link to the existing issue.
- **Product questions dressed up as bugs.** "Should remove support undo?" is a product decision.
- **Hypotheticals beyond the stated context.** If they're about security, defer them with a reason. Never drop them silently.
- **Reviewers contradicting each other.** One round asks for exceptions, the next for return codes. Decide once and add the choice to "Decisions already made".

### How to close

Stop the fix loop. Ask for a demanding go/no-go assessment against the intent statement: what would break for a user if you merged now? Then:

- **One final ledger** that classifies every open thread.
- **A reply with the decision on every thread,** then resolve it.
- **One follow-up issue** for all the deferrals.
- **A check that no security finding was discarded.**

A human decides on the merge.

A rule of thumb to start with: if high-priority findings didn't fall over the last two rounds, stop and decide. Adjust it to your risk.

### Key points

- Count high-priority findings per round. When they stop falling, or most new ones are derivative, stop.
- Close with a go/no-go assessment, one final ledger and one follow-up issue.

## Part 5 · What the human keeps

<!-- minutes: 5 -->

> Agents find problems. Humans decide what matters, push back on complexity and own the merge.

### Read by risk

Osmani sorts review by risk, not by who wrote the code: "A model cannot be paged and cannot be held responsible for what it shipped, so whoever clicks merge owns it."

What we do is read in tiers:

- **Every PR, always, in a few minutes:** the intent statement, the ledger and the PR's shape: files, size, new dependencies, deleted or rewritten tests.
- **Critical code, line by line:** data model and migrations, authentication and permissions, money, deletion and other irreversible operations, and contributions from outside the team, which can always hide something malicious.
- **Ordinary logic:** the tests and the risky functions. Sample the rest.
- **Plumbing,** such as parsing, mapping, wiring and generated code: it may go unread, but only because tests, types, CI checks and previews exist (module 03).

### Push back on complexity

Reading the shape includes asking whether the change is proportional to the problem. For DHH, this is the best review move. Agents that already passed another agent's review cut the code in half once he calls it too complicated: "you actually do have to tell them, 'Make it simpler.'"

A prompt for it: "This looks too complicated for what it does. Make it simpler: same behavior, the same tests pass, fewer moving parts. Show me what you removed and why it was safe."

### Teach the reviewer from your verdicts

Every DISCARD in the ledger carries a reason. Without a way back to the reviewer, the same false positive returns on the next PR, and the one after, and costs tokens, rounds and attention. The fix is the promotion path from module 04, applied to the reviewer: turn verdicts that repeat into review instructions.

Automated reviewers can read those instructions from the repository. Claude Code's code review reads a REVIEW.md file at the root, with sections such as what to always check and what not to report. Codex's reviewer on GitHub follows a "Code Review Rules" section in AGENTS.md. A reviewer you built yourself reads any file you point it to.

Some of our repositories use our own agent as the PR reviewer. Once a week a job collects our replies to its comments into a file in the repository, and the reviewer reads that file before each review.

Three cautions:

- **"Out of scope for this PR" isn't "never report this".** DEFER_TO_ISSUE verdicts don't become rules to stop reporting something, and security findings never do.
- **The instructions are a team rule.** They change through a reviewed PR (module 09).
- **Prune them.** Remove a rule once the reviewer stops making that mistake, as you would with AGENTS.md.

### What lab 7 asks

Lab 7 takes one PR that isn't merged yet through the whole loop: your export PR, S4, still open from lab 6. On your own repo, it's an agent-written PR of 200 to 1,000 changed lines. A teammate, Tomás, left six notes on it, and they go into the ledger like any other finding. In a short record inside the PR you write down two numbers per round, high-priority findings and code diff size, starting with round 0, before any review. They show whether the loop converges.

- **Write the intent statement.** An agent drafts it and leaves as questions what it can't know from the repository. Some answers only the team has, because the issue is older than the team's last decisions about export. You ask Lena, in the Academy, and you write the goal, the context, the scope and the decisions already made yourself. The agent puts it at the top of the PR body, then fetches the PR again to confirm it's there. Parts 2 and 3.
- **Run two reviewers,** each in a new session in the PR's worktree, never the writer's session or the one that drafted the intent statement. The first has a fresh context, and the same vendor as the writer is fine. The second is the other vendor's agent, with the same prompt. Each posts its review as one PR comment. With only one vendor, the second is another fresh session focused on tests and error handling, a weaker setup you note in your record. Parts 1 and 2.
- **Build the ledger** in a new triage session, with every finding from both reviews, Tomás's six notes and every unresolved thread. The agent checks each of Tomás's claims against the code, and marks as ASK anything it's unsure about and any fix that would add a feature or a dependency or noticeably grow the diff. You decide each ASK yourself. When the intent statement doesn't settle one, you ask Lena first. She tells you what the team decided, and the verdict is still yours. Part 3.
- **Fix round 1 in one batch:** one push, one follow-up issue with every deferral, the ledger posted on the PR, and a reply on every thread before resolving it. Part 3.
- **Run round 2:** both reviews and the new findings added to the ledger. The reviewers don't raise again what the ledger decided, unless they have new evidence, and the ledger says whether each round 2 finding is derivative. Part 4.
- **Close by decision.** If high-priority findings didn't fall, or most round 2 findings are derivative, stop even if findings remain. If they fell and real FIX_NOW items remain, do one more batch first. Part 4.
- **Finish the record and act on your decision yourself:** the intent statement, your decision, the rounds table, the ledger and the reviewers, in one file in the PR, with the two round 1 reviews in a second file. The decision says who merges, or why the PR stays open. Then you merge the PR or leave it open. Parts 4 and 5.

It's done when the PR shows the intent statement with what Lena told you, the two reviews, one verdict and one reason for every finding, Tomás's notes included, and your decision, the deferrals live in one follow-up issue, the tests pass, no security finding is DISCARD, and the record has both numbers for every round. The reflection asks which verdict would have been different without what Lena told you, and which signal told you to stop.

### Key points

- Read by risk: always the shape, line by line for critical code, and plumbing unread only where checks cover it.
- Push back on complexity: ask for the same behavior with less code.
- Feed repeated verdicts back to the reviewer, through a reviewed PR.
