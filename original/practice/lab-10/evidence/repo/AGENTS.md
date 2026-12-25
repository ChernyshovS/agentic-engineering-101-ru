# Shelf

A reading-list command line in Python 3.10+, standard library only. Book clubs use it to track what they read.

This file is a map. Detail lives in `kb/`.

## Commands

- Run: `python -m shelf --help`
- One test file while you iterate: `python -m unittest tests.test_store`
- Lint: `python -m pyflakes shelf tests`
- Gate, before you call anything done: `scripts/gate.sh`

`scripts/gate.sh` runs lint and the whole suite and prints only failures. It exits 0 only when both pass.

## Where things are

- `shelf/cli.py`: argument parsing and dispatch.
- `shelf/commands/`: one file per command.
- `shelf/store.py`: reads and writes the JSON store. Almost every change touches it.
- `shelf/models.py`: `Book`, `Club`, `Shelf`.
- `tests/`: `unittest`, one file per module.
- `tests/fixtures/`: Goodreads exports as clubs really send them.
- `kb/ACTIVE.md`: what is in flight.
- `kb/decisions/`: one file per decision, dated.
- `kb/kickoffs/`: prompts that start a track.
- `kb/reviews/`: review ledgers.

## Start of a session

1. Read `kb/ACTIVE.md`.
2. Read the decision records the active row links to.
3. Say what you are about to do before you edit.

## While you work

- Run one test file, not the suite, while you iterate.
- Never paste a full test run into the conversation. The gate prints failures only.
- `shelf/store.py` is shared. If your track needs to change its public functions, stop and say so.
- New command: new file in `shelf/commands/`, registered in `shelf/cli.py`, with tests.
- Dates are ISO 8601 with no time zone. See `kb/decisions/D-0008-dates-are-iso.md`.
- One JSON file per shelf, written whole. See `kb/decisions/D-0007-store-stays-json.md`.
- No dependencies. See `kb/decisions/D-0009-standard-library-only.md`.

## Done means

- `scripts/gate.sh` exits 0.
- The pull request says what changed, why, and how you checked it.
- The diff has no commented-out code and no debug prints.

## End of a session

- Update `kb/ACTIVE.md`: state and next gate for your track.
- A decision made today gets a record in `kb/decisions/`.
- Commit the knowledge base. `git status` must be clean.

## Permissions

- You may run tests, lint and read-only git commands without asking.
- Ask before `git push` and before opening a pull request.
- Never read `.env` or anything under `secrets/`.
- Never force-push.

## Pull requests

- One track, one branch, one pull request.
- Branch names: `<area>-<what>`, for example `stats-csv`.
- Title: area, colon, what changed. `Stats: export as CSV`.
- A fix for an earlier pull request names it in the body: `Fixes a bug from #NNN.`
- A revert says `Reverts #NNN.` and why.

## Review

- Every pull request gets a fresh-context review before a person looks.
- Findings go in a ledger in `kb/reviews/pr-NNN.md`: fix, decline with a reason, or follow-up.
- One batch of fixes per review round.

## People

- Lena Ortiz: lead. Reviews and merges.
- Tomás Ferrer: developer.

## What not to do

- Don't refactor outside your track.
- Don't weaken a test to make the gate pass. Fix the change, not the check.
- Don't add a dependency.
- Don't edit `kb/decisions/` records after the day they were written. Write a new one.

## Glossary

- Shelf: one club's list of books.
- Club: a group of readers with one shelf.
- Store: the JSON file a shelf is saved in.
- Track: one piece of work with its own branch, worktree and session.
- Gate: `scripts/gate.sh`.
