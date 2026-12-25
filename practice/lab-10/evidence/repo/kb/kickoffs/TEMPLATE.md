# Kickoff prompt

Copy, fill the five lines, paste as the first message of a new session in its own worktree.

```text
Track: <name>            Branch and worktree: <name>
Goal: <one sentence, what a user can do when this is merged>
Read first: kb/ACTIVE.md, <decision records>, <the files you will touch>
Out of scope: <what this track must not change>
Done when: scripts/gate.sh exits 0, the pull request says what changed, why and how you checked it, and kb/ACTIVE.md has this track's state.

Work in small steps. Run one test file while you iterate. One batch of fixes per review round. If you need to change shelf/store.py's public functions, stop and tell me.
```
