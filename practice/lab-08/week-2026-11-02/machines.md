# What the team's machines show, 2 to 8 November 2026

Collected by Tomás on 9 November from his machine and Lena's. Nothing here is a bill.

## Instruction files

```console
$ wc -l AGENTS.md CLAUDE.md
     640 AGENTS.md
     210 CLAUDE.md
     850 total
```

## Context before the first message

A new session, before anyone types (`/context`): 41k of 200k tokens.

| Loaded | Tokens |
| --- | --- |
| Instruction files | 29k |
| MCP tool definitions | 6k |
| Skills | 4k |
| System | 2k |

## Usage breakdown for the week

From `/usage`, both plans together. The review bot runs on its own API key and is not in this breakdown.

| Share | Where |
| --- | --- |
| 61% | Main sessions |
| 22% | Subagents |
| 9% | Skills |
| 5% | MCP servers |
| 3% | Plugins |

## Sessions

- 34 sessions, median length 40 minutes.
- One orchestrator session stayed open on Tuesday from 09:05 to 18:40, handled 7 unrelated tasks and compacted 3 times.
- A full test run prints 1,400 lines when it passes.
- The review bot reviews on every push.
