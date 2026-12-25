# AGENTS.md

shelf: a tiny reading-list command line. Python 3.10+, standard library only.

## Start here
- Work in flight and next gates: `kb/ACTIVE.md`. Read it first.
- Why things are the way they are: `kb/decisions/`. Superseded records name their replacement.
- Meeting notes: `kb/meetings/`, one file per meeting.

## Map
shelf/cli.py        parses arguments, runs a command, turns errors into exit codes
shelf/commands/     one module per command, discovered automatically
shelf/models.py     the Book dataclass and the valid statuses
shelf/store.py      reads and writes the shelf file
tests/              unittest. tests/test_store.py pins the stored fields of a book
issues/             export of the team's tracker. The tracker itself is the source of truth

## Commands
python3 -m shelf --help     # every command and option
python3 -m unittest         # the whole suite, about a second

## Rules
- Standard library only. No new dependency without a decision record.
- A new command is a new file in shelf/commands/.
- Tests use a temporary SHELF_PATH (see tests/support.py). Never touch ~/.shelf.json.
- One issue, one branch, one pull request.

## Done means
- `python3 -m unittest` passes and you pasted its last lines.
- A behavior change has a test that fails when the change is reverted.
- The track's row in kb/ACTIVE.md shows the new state and next gate.
