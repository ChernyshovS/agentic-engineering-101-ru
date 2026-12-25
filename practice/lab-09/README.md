# Lab 9 data: how the Shelf team runs agents today

Used by [Lab 9](../../content/en/09-teams-and-organizations/lab.md). An invented team for practice.

- `workflows/review.yml` and `workflows/triage.yml`: the two automations in the team's repository, copied from its `.github/workflows/` on 1 December 2026. They are data here: in `kb/team/` nothing runs them.
- Both workflows call the model with the team's API key, `REVIEW_BOT_KEY`. It pays for model calls and can't read anything on GitHub.
- `board.md`: the team's board on the same day, with the cards that moved in the last two weeks.
- `rules-today.md`: the rules about agents that the team has written down so far.

Accounts, tokens, machines and repository settings are not in these files.
