# Lab 4 starting repository

Files for [Lab 4](../../content/en/04-context-is-infrastructure/lab.md), "The meeting that was cut short".

- `make_start_repo.py` creates Shelf as the team in the lab keeps it, with the branches `main` and `c2-file-version`. It needs Python 3.10 or later and git:

  ```bash
  python3 practice/lab-04/make_start_repo.py ~/code/shelf-lab-4
  ```

- `start/` is `main` as the learner receives it. `history/` holds what the script needs to rebuild the earlier commits: the first `AGENTS.md`, and the files each C2 commit changes.
- `storage-sync-2026-12-09.md` is the transcript of the meeting. Learners keep it outside their repository.

The names, emails and dates in the history are fixed, so every run gives the same commits: `main` ends at `5899485` and `c2-file-version` at `40b7373`.

The files under `start/` and `history/` are data for the lab, kept as the team in the scenario wrote them, so the Markdown style check skips them. If you change them, run the script into a new folder and check that `python3 -m unittest` passes on both branches. On `c2-file-version` one test is skipped, because the version 1 migration is not written yet. The commit hashes above change too.

Priya's side of the meeting is not in this repository. It lives in the Academy, because the lab is graded on what the learner finds out by asking.
