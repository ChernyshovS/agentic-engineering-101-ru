---
title: "Close the loop · Reading"
kind: reading
last_reviewed: 2026-11-30
---

# Module 03 · Close the loop

<!-- Written version of the module for Agentic Engineer Academy. Its parts come from the lesson and its lab, not from the videos. Format: docs/reading-format.md. -->

## Part 1 · Let the agent check its own work

<!-- minutes: 5 -->

> An agent is only as reliable as the checks it can run on its own work. Without them, you are the check.

### "Done", and it wasn't

You ask an agent to add a CSV export to shelf, the small practice project you use in the labs. Ten minutes later it answers: "Done. The export works and all tests pass." The export breaks as soon as a title contains a comma. The agent never ran the command. It ran two test files out of forty, the two it had edited.

It wasn't lying. The work looked done, and that was the only signal it had.

> Without a check it can run, "looks done" is the only signal available, and you become the verification loop.
>
> Claude Code best practices, Anthropic's guide for its coding agent.

You can be that loop for one session, not for five or twenty. Peter Steinberger, an engineer who runs many agents at once, calls closing the loop "the big secret": the agent has to be able to test and debug itself. Andrej Karpathy, the AI researcher who coined "vibe coding", puts it the other way round: models automate what you can verify. **Better checks, more work you can hand over.**

### What makes a good check

A check is anything that returns a signal the agent can read: tests, a build, a linter, a script that compares output with an expected result. A good one is:

- **Runnable by the agent alone.** No button to click, no credential or VPN it doesn't have.
- **Fast.** Seconds, not a 40-minute run on the server. Slow checks get skipped.
- **Quiet on success, specific on failure.** One line when it passes. When it fails: which test, where, what was expected and what came out. Twenty lines like that beat 3,000 lines of logs.
- **Deterministic.** A flaky test, one that sometimes fails for no reason, teaches the agent, and you, to ignore failures.
- **Able to fail.** A test that passes with or without the change checks nothing. Part 2 is about this.

### Ask for evidence, not claims

Don't accept "all tests pass" without the output. Ask for the command and what it printed. It's faster to review than running everything again, and it works for sessions you weren't watching.

```prompt-weak
Add CSV export and make sure it works.
```

```prompt-strong
Add shelf export --format csv (issue S4). Done means:
1. a test for a title that contains a comma and a quote, written first and seen failing,
2. python3 -m unittest passes, and you paste the last three lines,
3. you ran the real command against a temporary SHELF_PATH and pasted the output.
If you can't do one of these, tell me which one and why.
```

The better prompt says what "done" means in things you can see:

- **A test for the case that breaks,** seen failing first.
- **The test output and the real command,** pasted. SHELF_PATH points shelf at a temporary file, away from your real data.
- **A way out:** if a check can't run, the agent says so.

### Make the code easy to check

The loop also shapes the code. In Steinberger's words, the need to verify "automatically steers me to better architecture".

- **Command line first.** It's the easiest thing for an agent to run and read. Steinberger had a bug in a Mac app that was slow to reproduce by hand. He had the agent build a small debugging command that called the same code, and the agent found the bug.
- **Logs the agent can read,** in a file or the terminal, not only in a dashboard.
- **One local command that runs every check:** lint, types, build and tests. Name it in your instruction file, the file the agent reads at the start of every session.
- **Quiet wrappers for noisy tools.** If a build prints thousands of lines, ask the agent for a small script that prints one line on success and only the errors on failure.
- **Fast checks on every change.** Browsers, real databases and outside services run before the pull request.

### Key points

- If the agent can't run a check, you are the check.
- Ask for evidence, not claims.
- Shape the code so it can be checked: command line, readable logs, one command that runs every check.

## Part 2 · Tests that can fail

<!-- minutes: 5 -->

> A test proves a change only if it fails without it. Write it first, watch it fail, and when it disagrees with the code, fix the code.

### Red first

Write tests in the same session as the change, while the agent still holds the intent and the edge cases. Better still, write them first. Simon Willison, a developer who writes about agentic engineering patterns, calls it red/green TDD, short for test-driven development. The agent writes the test, runs it and sees it fail (red). Then it writes the code until the test passes (green). "Use red/green TDD" is enough of a prompt.

The red step is not a ritual:

> If you skip that step you risk building a test that passes already, hence failing to exercise and confirm your new implementation.
>
> Simon Willison

We use red/green for bug fixes and clearly specified behavior. For exploratory interface work, tests right after the change are fine.

### Fail for the right reason

Lab 3 starts here. Its task is issue S6: shelf's add command must reject an empty or blank title and an unknown status, with exit code 2 and an exact error message. You ask an agent to write only the tests and show they fail. You commit them on their own.

The tests become the specification. They pin the exact wording on purpose: the agent that implements S6 later won't be told it, so it will probably miss, and you'll see the Stop hook from part 3 catch it.

A red test has to fail because the command still accepts the bad input. If it fails because of a typo or an import error, it's broken, not red. Ask the agent to fix it.

### Prove it fails without the change

The rule for every change in behavior: **the tests must fail when the change is taken away.** Put the code back as it was, keep the new tests, run them. If they still pass, they don't test the change.

Lab 3 gives you the git stash commands to do this before you commit. Two details matter:

- **Set aside new files too,** with the include-untracked option. Many changes only add a file, and a plain stash leaves it in place. The tests then pass against code you thought you had removed.
- **If git says "No local changes to save", don't pop.** Nothing was set aside, and popping would bring back an old, unrelated stash.

### The verification ratchet

A ratchet turns only one way. So do checks: **verification only gets tighter.** When the change and the check disagree, fix the change, not the check.

An agent under pressure will find every way to loosen a check: skipping a test, making an assertion vaguer, lowering a threshold, retrying a flaky test. Kent Beck, known for test-driven development, lists "disabling or deleting tests" among the signs that an agent is cheating. So read a rewritten test more carefully than a new one.

Sometimes a check really is wrong. Then a person decides, in a separate change, with a written reason.

In lab 3, if the agent edits a test to match its own wording, stop it: "Revert your changes to tests/. The messages in the tests are the specification."

```prompt-weak
The tests are failing, fix them.
```

```prompt-strong
test_export_quotes_commas fails. Read the failure, decide whether the code or
the test is wrong, and tell me which and why before changing anything. If it's
the code, fix the code. Don't edit the test without my OK.
```

The better prompt keeps the test as the reference:

- **It asks for a diagnosis first:** the code or the test?
- **The decision about the test stays with you.**

### Say what didn't run

The other half of the ratchet is honest reporting. "Tests pass" when half of them couldn't run is worse than no report. We ask for a short section titled Verification:

- **Ran:** python3 -m unittest. Ran 41 tests, OK.
- **Ran:** shelf export --format csv on a temporary file. Output below.
- **Not run:** export with Windows line endings. No Windows machine here.

Write both rules in your instruction file: never weaken a check to get it passing, and always say what didn't run.

### Key points

- Write the test first and see it fail for the right reason.
- Prove the tests fail without the change, new files included.
- Fix the change, not the check, and say what didn't run.

## Part 3 · Rules in code, not in prose

<!-- minutes: 5 -->

> A rule written in the instruction file is advice, and the agent can miss it. When a rule keeps being missed, turn it into a check that runs every time.

### Prose is advice

An agent deep into a long session can still miss line 143 of an instruction file. A **hook** can't be missed: it's a command the agent tool runs on its own at a fixed moment, for example after an edit or when the agent tries to stop.

> Unlike CLAUDE.md instructions which are advisory, hooks are deterministic and guarantee the action happens.
>
> Claude Code best practices. CLAUDE.md is Claude Code's instruction file.

### The ladder

A rule can live in five places. Each step costs more to build and guarantees more.

#### 1 · A prompt

This turn, maybe. For one-off constraints.

#### 2 · The instruction file

Read every session, usually followed. For conventions and how to verify.

#### 3 · A hook

Runs every time. For "tests pass before you stop".

#### 4 · A check in CI

CI runs checks on every pull request. Nothing merges without passing. For rules other people rely on.

#### 5 · Protection on the server

Holds even if everything above is bypassed. For protected branches and secrets.

Our rule: **if a rule is missed twice, add a check instead of more prose.** Mitchell Hashimoto, an engineer who writes about adopting agents, calls it harness engineering: "anytime you find an agent makes a mistake, you take the time to engineer a solution such that the agent never makes that mistake again." The course calls such a check a **guard**.

### An error message is a prompt

The agent reads a guard's message and acts on it. Say what broke, why the rule exists and how to fix it.

```prompt-weak
Validation failed.
```

```prompt-strong
kb/ACTIVE.md has 134 lines; the budget is 100. Remove tracks that shipped
and move detail into the linked issue. Don't merge rows to save lines.
```

The better message works as an instruction:

- **What broke,** against the limit.
- **How to fix it,** and the wrong fix to avoid.

Guard what is mechanical: formats, links, forbidden operations, secrets. Don't build tools to check whether a text is still true. They cost more than they save.

### The Stop hook in lab 3

In lab 3 you add a Stop hook: it runs your tests every time the agent tries to end its turn. The lab calls it the gate. If the tests fail, the script exits with code 2, which tells Claude Code the agent can't stop yet. The agent receives what the script printed as the reason, and keeps working.

The lab gives you the script and the setting. Five details matter most:

- **Exit code 2, not 1.** With code 1, the agent stops anyway and you only see a notice.
- **Send the end of the output,** not the whole log. Every line costs tokens on every retry.
- **A broken hook lets everything through.** A wrong path or a script that isn't executable blocks nothing, and the agent stops.
- **Plan the way out.** Claude Code gives up after 8 blocks in a row. The lab's script gives up after 3 and warns you. Codex documents no limit, so there the script's own limit is the only one.
- **Keep it fast.** It runs at the end of every turn, even when the agent only answered a question.

Codex supports the same hook, in its own settings file. It runs a new hook only after you review and trust it.

### Why the lab does it this way

- **You install the gate by hand, not with the agent.** The tests are red on purpose at that point. An agent that created the gate would be blocked by it in the same turn. For the same reason, you close the session that wrote the red tests before you install the gate.
- **You make the gate fail before you trust it.** You feed the script a fake stop event and read the exit code: 2 on your branch with red tests, 0 on main.
- **You tell the agent not to run the tests.** It's on purpose, so the gate has something to catch. Count how many times it blocks the agent. If the gate stays silent at the first stop, the agent most likely read the tests: you put the change aside and give the same task to a new session, until you see a block.
- **Three separate commits:** the red tests, the gate, then the code. The history proves the agent never touched the tests. Then you merge the pull request yourself, and every later lab inherits the gate.
- **You build a second guard from a rule only the team knows.** Lena, who leads the Shelf team, knows a rule that agents keep missing, why it exists and what an agent should do instead. Your agent can't ask her: you do, and the guard's message carries her answers to the next agent that breaks the rule.

### Key points

- Prose is advice. A rule missed twice becomes a guard.
- A guard's message says how to fix the problem.
- A Stop hook blocks with exit code 2, sends the end of the output, and stays fast.
- Make a guard fail before you trust it.

## Part 4 · How much freedom to give it

<!-- minutes: 4 -->

> Permission rules guide a cooperative agent. Only the operating system and the server enforce. Skip permissions only where there is nothing to steal.

### Three tiers

| | Allow | Ask | Deny |
|---|---|---|---|
| | Runs without asking. | Waits for your yes. | Never runs. |
| Examples | Tests, lint, reading git status and history | Pushing, opening or merging a pull request, database migrations | Reading secret files, force-pushing |
| Why | Safe and frequent | Others see it, or it's hard to undo | No task needs it |

Asking about safe, frequent actions only trains you to click "yes". In Claude Code the tiers go in the project's settings file. Lab 3's optional extra asks you to set them up.

### Rules match text, not actions

A rule that denies git push doesn't stop git -C . push, because the text is different. A rule that denies reading the secrets file doesn't stop a script that opens it. **Permission rules are not a security boundary.** That takes a sandbox in the operating system, and protection on the server.

### Too many questions

> Claude Code users approve 93% of permission prompts.
>
> Anthropic

After the tenth question you're clicking, not reviewing. Four ways out, from safest to riskiest:

#### 1 · Pre-approve the safe tier

So the questions that remain mean something.

#### 2 · A sandbox

The operating system limits which files and network addresses commands can reach. Anthropic reports 84% fewer permission prompts internally.

#### 3 · A model that approves for you

Like Claude Code's auto mode. Anthropic reports it misses 17% of the actions that go further than you asked. It doesn't replace careful human review on critical systems.

#### 4 · Skip permissions entirely

Only in a container or virtual machine with no credentials you care about.

### Backups undo deletion, not theft

Steinberger once ran his agent with no permission prompts on his own machine, trusting hourly backups. In August 2025 an attack called s1ngularity showed the risk. Malicious versions of the popular nx packages for JavaScript ran the AI tools on developers' machines with their permission prompts off, searched for secrets and published them. Nobody typed a bad prompt. Installing a dependency did it. No backup takes a leaked access token back.

### The lethal trifecta

Willison names the risk behind this the **lethal trifecta**: an agent with access to private data, exposed to content it can't trust, and able to send data out. A coding session often has all three:

- **Private data:** access tokens and secret files on disk.
- **Untrusted content:** issues, web pages, dependency code.
- **A way to send data out:** the network.

Remove at least one. A container without secrets, for example, removes the private data.

### What we don't bend

- No skipping permissions on a machine that holds credentials.
- Agents that run unattended do it in an isolated environment, without production secrets.
- A person runs anything with production privileges, even if an agent prepared it.
- Agents never merge.

### Key points

- Allow the safe, ask about what's visible or hard to undo, deny what no task needs.
- Permission rules guide. Sandboxes and servers enforce.
- Remove at least one leg of the lethal trifecta.

## Part 5 · Checks that don't lie

<!-- minutes: 5 -->

> A test can pass and still be wrong. Use data that varies like production, check in a real environment, let code handle structured data, and read results back.

### Data that varies like production

A report had to leave out archived projects. The code forgot the filter. The tests passed, because every project in the test data was active. **The test data agreed with the bug.** Test data, also called fixtures, has to include every value that changes the result.

```prompt-weak
Write tests for the projects report.
```

```prompt-strong
Write tests for the projects report. First list every value status takes in
production (active, paused, archived). Include at least one fixture per value
that changes the result, and assert that archived projects are excluded.
Use red/green: show the exclusion test failing before you add the filter.
```

The better prompt makes the data look like production:

- **It lists the real values first.**
- **It covers the case the filter must exclude,** and sees it fail first.

The same goes for the environment each pull request gets for testing, its preview: fake but realistic data, and no special behavior. A preview that behaves differently verifies nothing.

### Check it where it will run

A good local environment catches most problems. It misses the ones that only exist in a real one: infrastructure, network, sign-in, outside services, real volumes. So let the agent also deploy to a development environment with the team's script, use the app like a user through a browser tool, and read the logs when something fails.

```prompt-weak
Deploy it and check that it works.
```

```prompt-strong
The tests pass locally. Deploy this branch to the dev environment with
scripts/deploy-dev.sh and wait until it reports healthy. Then open the app in
the browser, sign in with the test account, export a list with a title that
contains a comma, and open the file. Paste the result and any console or
server errors you saw. Don't touch any other environment.
```

The better prompt is a full check, start to finish:

- **It uses the app like a user,** with the case that breaks.
- **It asks for what it saw,** errors included, and stays in one environment.

**Production, read-only.** Letting the agent read production logs speeds up diagnosis a lot. Do it only with its own identity, unable to change anything, and only if your company's policies allow it. Logs hold personal data and text anyone can write, so keep that session without a way to send data out.

### Let code handle structured data

Models are good at turning messy text into structure. They are unreliable at copying 400 numbers, and you can't tell which three they got wrong. **Ask the agent to write the program, not to be the program.**

```prompt-weak
Here are hours.csv and projects.csv. Give me the total hours per project for August.
```

```prompt-strong
Write a script that joins hours.csv and projects.csv and prints total hours
per project for a given month. Add tests with a project that has no hours and a
project whose name differs only in capitalization. Run it for August and paste
the output. Don't compute any totals yourself.
```

The better prompt moves the numbers into code:

- **A tested script does the sums.**
- **The agent doesn't compute anything itself.**

### Read it back

Tools fail silently. We've seen a command that edits a pull request's description say it worked and change nothing. When an agent writes through a tool, it should read the result back and confirm the change is there.

### What lab 3 asks

In lab 3 you add a gate to your copy of shelf: a Stop hook that won't let the agent end its turn while the tests fail. Then you give the agent a task, tell it not to run the tests, and watch the gate send it back to fix the code.

You're done when:

- **The tests pass,** with more tests than when you started.
- **The branch has three commits:** the red tests, the gate, the code.
- **The agent never changed the tests.**
- **You saw the gate block,** by hand and at least once with the agent.
- **Without the new code, the tests fail.**
- **The gate's own record is in the pull request,** untouched by hand, with a session it blocked and then let through.

Part 2 prepares the tests. Part 3 prepares the gate.

### Key points

- Test data varies where production varies.
- Check locally first, then in a real environment, like a user.
- Structured data belongs to code.
- After writing through a tool, read the result back.
