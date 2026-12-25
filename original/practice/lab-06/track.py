#!/usr/bin/env python3
"""Lab 6 track helper: a preview server and a pre-PR check for one track.

Copy this file to tools/track.py in your Shelf repository and commit it on main
before you create the worktrees, so every track has the same copy.

  python tools/track.py serve    start this track's preview and keep it running
  python tools/track.py check    run the tests and check this track's preview
  python tools/track.py log      print the shared run log

The preview is like the dev server of a web app: it shows `shelf list` for the
track's own shelf file, and the branch it was started from. It listens on
SHELF_PREVIEW_PORT, or 8765 if that variable is not set.

Every serve and check appends one JSON line to the shared run log,
SHELF_RUN_LOG, or ~/shelf-lab-data/runs.jsonl if that variable is not set.
Each line carries the hash of the line before it. Copy the log into your
hand-in as it is: an edited line breaks the chain.
"""

from __future__ import annotations

import datetime
import fcntl
import hashlib
import http.server
import json
import os
import signal
import socket
import subprocess
import sys
import urllib.request
from pathlib import Path

DEFAULT_PORT = 8765


def now() -> str:
    return datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def git(*args: str) -> str:
    result = subprocess.run(["git", *args], capture_output=True, text=True)
    return result.stdout.strip()


def log_path() -> Path:
    configured = os.environ.get("SHELF_RUN_LOG")
    if configured:
        return Path(configured).expanduser()
    return Path.home() / "shelf-lab-data" / "runs.jsonl"


def port() -> int:
    value = os.environ.get("SHELF_PREVIEW_PORT", "")
    return int(value) if value.isdigit() else DEFAULT_PORT


def short(path: str) -> str:
    """Hide the home folder, so the log carries no user name."""
    home = str(Path.home())
    return "~" + path[len(home):] if path.startswith(home) else path


def track() -> dict:
    root = git("rev-parse", "--show-toplevel")
    data = os.environ.get("SHELF_PATH")
    return {
        "wt": Path(root).name if root else Path.cwd().name,
        "br": git("branch", "--show-current"),
        "port": port(),
        "data": short(data) if data else "(default)",
    }


def append(event: dict) -> None:
    path = log_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    # Three tracks often start in the same second. Without the lock, each
    # reads the same last line and the chain forks.
    with path.open("a+", encoding="utf-8") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX)
        handle.seek(0)
        lines = handle.read().splitlines()
        previous = "0" * 8
        if lines:
            previous = hashlib.sha256(lines[-1].encode("utf-8")).hexdigest()[:8]
        record = {**event, "prev": previous}
        handle.write(json.dumps(record, separators=(",", ":")) + "\n")
        handle.flush()


def shelf_list() -> str:
    result = subprocess.run(
        [sys.executable, "-m", "shelf", "list"], capture_output=True, text=True
    )
    return (result.stdout + result.stderr).strip()


def serve() -> int:
    info = track()
    page_branch = info["br"]

    class Preview(http.server.BaseHTTPRequestHandler):
        def do_GET(self) -> None:  # noqa: N802 (http.server naming)
            body = f"branch: {page_branch}\n\n{shelf_list()}\n".encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *args: object) -> None:
            pass

    try:
        server = http.server.HTTPServer(("127.0.0.1", info["port"]), Preview)
    except OSError as error:
        append({"at": now(), "ev": "serve", **info, "pid": os.getpid(),
                "ok": False, "why": f"port {info['port']}: {error.strerror}"})
        print(f"track: cannot start the preview on port {info['port']}: {error.strerror}",
              file=sys.stderr)
        return 1

    def stop(signum: int, _frame: object) -> None:
        append({"at": now(), "ev": "stop", **info, "pid": os.getpid(),
                "why": signal.Signals(signum).name})
        raise SystemExit(0)

    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGINT, stop)
    append({"at": now(), "ev": "serve", **info, "pid": os.getpid(), "ok": True})
    print(f"Preview for {page_branch} on http://127.0.0.1:{info['port']} (pid {os.getpid()}).")
    print("Leave it running while you work on this track. Stop it with Ctrl-C.")
    server.serve_forever()
    return 0


def check() -> int:
    info = track()
    tests = subprocess.run(
        [sys.executable, "-m", "unittest", "-q"], capture_output=True, text=True
    )
    tests_ok = tests.returncode == 0
    reason = "" if tests_ok else "tests failed"
    preview_branch = None
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{info['port']}/", timeout=5) as page:
            first = page.read().decode("utf-8").splitlines()[0]
            preview_branch = first.removeprefix("branch: ").strip()
    except (OSError, IndexError):
        reason = reason or f"no preview answering on port {info['port']}"
    if preview_branch is not None and preview_branch != info["br"]:
        reason = reason or (
            f"the preview on port {info['port']} shows branch {preview_branch}, "
            f"not {info['br']}"
        )
    result = "pass" if not reason else "fail"
    event = {"at": now(), "ev": "check", **info, "tests": tests_ok, "ok": not reason}
    if reason:
        event["why"] = reason
    append(event)
    if not tests_ok:
        sys.stderr.write(tests.stderr[-2000:])
    print(f"track check: {result}" + (f" ({reason})" if reason else ""))
    return 0 if result == "pass" else 1


def show() -> int:
    path = log_path()
    if not path.exists():
        print(f"No runs logged yet in {path}.")
        return 0
    sys.stdout.write(path.read_text(encoding="utf-8"))
    return 0


def main(argv: list[str]) -> int:
    commands = {"serve": serve, "check": check, "log": show}
    if len(argv) != 2 or argv[1] not in commands:
        print(__doc__.split("\n\n")[1], file=sys.stderr)
        return 2
    return commands[argv[1]]()


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
