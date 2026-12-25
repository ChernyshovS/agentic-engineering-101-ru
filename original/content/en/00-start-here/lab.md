---
title: "Lab 0 — The whole game"
module: 0
kind: lab
minutes: 15
level: foundation
last_reviewed: 2026-12-01
---

# Lab 0 — The whole game

## Goal

Add a filter to Shelf, a small reading-list app. You’ll give one agent the task, try the filter on two books, and open a pull request in your own repository. Allow about 15 minutes for the exercise once your tools and project are ready.

## Before you start

You’ll need a terminal, Git, a GitHub account with the GitHub CLI signed in, Python 3.10 or newer, and one coding agent such as Claude Code or Codex. These commands assume a Bash-compatible shell (Git Bash or WSL on Windows). If your Python 3 executable is called `python`, use that throughout.

```sh
git --version
gh auth status
python3 --version
```

Open your usual coding agent once to check you can sign in. Keep command approvals on. If GitHub CLI needs a login, run [`gh auth login`](https://cli.github.com/manual/gh_auth_login).

### Make your practice repository

You’ll use this copy of Shelf again in later labs. If you already created your copy on GitHub, start at step 2. If you also cloned it, open its folder and go straight to **Check your setup**.

1. [Create my copy of Shelf](https://github.com/theam/shelf-starter/generate). Sign in to GitHub, choose your personal account as the owner and name the repository `shelf`. For an Academy hand-in, choose **Public** so the team can open your pull request. Click **Create repository**. You’ll land in your copy with the starter code and tests already in place.
2. [Clone your copy](https://cli.github.com/manual/gh_repo_clone) onto your computer. If you chose a different repository name, replace the first `shelf` in the clone command with that name. Keep the local folder `~/code/shelf` for the next labs.

   ```sh
   mkdir -p ~/code
   gh repo clone shelf ~/code/shelf
   cd ~/code/shelf
   ```

### Check your setup

Run these in your Shelf folder:

```sh
gh repo view --json nameWithOwner --jq .nameWithOwner
python3 -m shelf --help
python3 -m unittest
```

**Ready to start:** the first command prints your GitHub account and repository name, Shelf lists its commands, and the test run ends in `OK`. You can stop here and come back to this folder later. [GitHub CLI repository details](https://cli.github.com/manual/gh_repo_view)

## Steps

### 1. Give one agent a small change

Open your coding agent in the **Shelf** folder. Imagine you’ve added ten books and want to see just the ones you’re reading. Paste this task from the [S1 issue catalog](../../../practice/issues/en.md):

```text
Read README.md, AGENTS.md and the tests. In my Shelf repository, open an
issue titled "S1: Filter shelf list by status". Work on a new branch.
Add --status to shelf list. Keep the existing format and order. Accept
to-read, reading and done. For an invalid status, exit with code 2 and
list the valid values on stderr. If nothing matches, print
"No books with status reading." (use the requested status) and exit 0.
Keep shelf list without a filter working as before.
Add tests and run the full suite. Use temporary data for manual checks.
Show me your changes and test results before committing.
```

### 2. Try the change yourself

In another terminal, open the **same Shelf folder**, on the agent’s branch. Run `python3 -m shelf list` first. Add whichever of the two books below are missing. If Kindred is already on your shelf, use `python3 -m shelf start ID` with its displayed ID to mark it as reading. Your books stay in the local `books.json` in the project root for later labs. Git ignores that file.

```sh
python3 -m shelf add "Dune" "Frank Herbert"
python3 -m shelf add "Kindred" "Octavia E. Butler" --status reading
python3 -m shelf list
python3 -m shelf list --status reading
python3 -m unittest
```

The full list shows both books. The filtered list should include Kindred and any other books marked as reading, and the tests should end in `OK`. If a check fails, give the agent the output and try again after its fix.

If your copy predates project-local storage, keep using its existing library. The next lab works with either location.

### 3. Open your pull request

Read the diff. Once the result matches what you expected, ask the agent to commit, push its branch and open a pull request against `main` **in your Shelf repository**. Ask it to include the test result and link the issue it opened. Open the URL and check the owner, the changed files and the test result.

## Done when

- [ ] The filter shows only books marked as reading, and all tests pass.
- [ ] You can open the pull request for S1 in your own Shelf repository.

**That completes Lab 00.** If you’re in Academy, paste the pull request URL into **Link to your work** and submit it. Once you’ve reviewed the diff and the tests pass, you can merge your PR and start the next lab from your updated `main`. The same PR URL still shows what you handed in.

## Reflect

Save three lines for [Lab 1](../01-from-chatbot-to-system/lab.md): what you asked the agent to do, what you checked yourself, and where you spent time waiting.
