# Lab 6 track helper

Files for [Lab 6](../../content/en/06-run-sessions-in-parallel/lab.md), "Three tracks at once".

- `track.py` gives each track a small preview, like the dev server of a web app, and a check to run before its pull request. Learners copy it to `tools/track.py` in their Shelf repository and commit it on `main` before they create the worktrees. It needs Python 3.9 or later and nothing outside the standard library.

  ```bash
  python tools/track.py serve &   # this track's preview, in the background
  python tools/track.py check     # tests, plus this track's own preview
  python tools/track.py log       # the shared run log
  ```

- The preview listens on `SHELF_PREVIEW_PORT`, or 8765 when it isn't set. Every track starts with the same default on purpose: the second track's check fails before any code changes, and the learner has to find what the tracks share.
- Every `serve`, `stop` and `check` appends one JSON line to `SHELF_RUN_LOG`, or `~/shelf-lab-data/runs.jsonl`. Each line carries the first 8 characters of the SHA-256 of the line before it, so an edited or removed line breaks the chain. Writes are locked, so three tracks starting in the same second keep the chain whole.

To check a log's chain:

```bash
python3 - kb/runs/lab-06.jsonl <<'PY'
import hashlib, json, sys
lines = open(sys.argv[1]).read().splitlines()
bad = [i + 1 for i in range(1, len(lines))
       if json.loads(lines[i])["prev"] != hashlib.sha256(lines[i - 1].encode()).hexdigest()[:8]]
print("chain ok" if not bad else f"broken at lines {bad}")
PY
```
