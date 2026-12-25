#!/usr/bin/env python3
"""Create the starting repository for Lab 4, "The meeting that was cut short".

The repository is Shelf as a small team keeps it: an agent contract, a
knowledge base, an export of the tracker, and C2 in progress on its own branch.

    python3 make_start_repo.py ~/code/shelf-lab-4

It builds the history from the files next to this script, always the same way:

    main             Start from the shelf practice project       (start/, with history/1-base/AGENTS.md)
                     Add the agent contract and a knowledge base (start/AGENTS.md, CLAUDE.md, kb/)
                     Export the storage issues ...               (start/issues/)
    c2-file-version  three C2 commits on top of main             (history/4-*, 5-*, 6-*)

Names, emails and dates are fixed, so every run gives the same commit hashes.
It leaves the new repository on main. Standard library and git only.
"""

from __future__ import annotations

import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
START = HERE / "start"
HISTORY = HERE / "history"

LENA = ("Lena Ortiz", "lena.ortiz")
TOMAS = ("Tomás Ferrer", "tomas.ferrer")

# Message, author, date, and what the commit adds or changes.
MAIN = [
    ("Start from the shelf practice project", LENA, "2026-11-02T10:14:00+01:00", "base"),
    ("Add the agent contract and a knowledge base", LENA, "2026-11-25T17:40:00+01:00", ["AGENTS.md", "CLAUDE.md", "kb"]),
    ("Export the storage issues for sessions without tracker access", LENA, "2026-12-01T09:05:00+01:00", ["issues"]),
]
C2_BRANCH = "c2-file-version"
C2 = [
    ("C2: add SCHEMA_VERSION and save the shelf as version 2", TOMAS, "2026-12-03T16:22:00+01:00", "4-c2-schema-version"),
    ("C2: refuse shelf files with a version this program doesn't know", TOMAS, "2026-12-05T11:48:00+01:00", "5-c2-refuse-unknown"),
    ("C2: add a version 1 fixture and its test", TOMAS, "2026-12-08T18:05:00+01:00", "6-c2-version-1-fixture"),
]
# Only in later commits of main, so they stay out of the first one.
LATER = {"CLAUDE.md", "kb", "issues"}
SKIP = shutil.ignore_patterns("__pycache__", "*.py[cod]", ".venv", "*.egg-info", ".DS_Store")


def git(repo: Path, *args: str, env: dict[str, str] | None = None) -> None:
    # Keep the user's signing and hooks out of it, so the hashes don't change.
    subprocess.run(
        ["git", "-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", *args],
        cwd=repo, env=env, check=True, stdout=subprocess.DEVNULL,
    )


def commit(repo: Path, message: str, who: tuple[str, str], when: str) -> None:
    name, email = who
    env = dict(os.environ)
    env.update(
        GIT_AUTHOR_NAME=name, GIT_AUTHOR_EMAIL=email, GIT_AUTHOR_DATE=when,
        GIT_COMMITTER_NAME=name, GIT_COMMITTER_EMAIL=email, GIT_COMMITTER_DATE=when,
    )
    git(repo, "add", "--all")
    git(repo, "commit", "--quiet", "--no-verify", "-m", message, env=env)


def copy(source: Path, target: Path) -> None:
    if source.is_dir():
        shutil.copytree(source, target, dirs_exist_ok=True, ignore=SKIP)
    else:
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python3 make_start_repo.py <new folder>", file=sys.stderr)
        return 2
    repo = Path(sys.argv[1]).expanduser().resolve()
    if repo.exists() and any(repo.iterdir()):
        print(f"{repo} already exists and is not empty. Choose a new folder.", file=sys.stderr)
        return 1
    repo.mkdir(parents=True, exist_ok=True)

    git(repo, "init", "--quiet")
    git(repo, "symbolic-ref", "HEAD", "refs/heads/main")

    for message, who, when, what in MAIN:
        if what == "base":
            for item in START.iterdir():
                if item.name not in LATER:
                    copy(item, repo / item.name)
            copy(HISTORY / "1-base" / "AGENTS.md", repo / "AGENTS.md")
        else:
            for name in what:
                copy(START / name, repo / name)
        commit(repo, message, who, when)

    git(repo, "switch", "--quiet", "-c", C2_BRANCH)
    for message, who, when, folder in C2:
        copy(HISTORY / folder, repo)
        commit(repo, message, who, when)
    git(repo, "switch", "--quiet", "main")

    print(f"Created {repo} with the branches main and {C2_BRANCH}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
