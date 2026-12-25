# Economics, 5 to 11 October 2026

Measured by Lena on 19 October, a week after the window closed. First cost measurement for Shelf.

## Sources

| | Value | Source |
| --- | --- | --- |
| N, PRs merged | 12 | `gh pr list --state merged --search "merged:2026-10-05..2026-10-11" --limit 200` |
| R, reworked PRs | 3 | #281 reverted by #286, #284 fixed by #290, #288 fixed by #293 |
| U, closed without merging | 1 | `gh pr list --state closed --search "is:unmerged closed:2026-10-05..2026-10-11"` |
| Subscriptions | $92.31 | 2 plans × $200 a month × 12 ÷ 52, plan page |
| Extra usage | $31.00 | plan usage page, 5 to 11 October |
| Review bot API key | $90.69 | API console, 5 to 11 October |
| S, AI spend | $214.00 | sum of the three lines |
| M, minutes per merged PR | 22 | timed sample of five PRs (Lena): 15, 20, 25, 20, 30 |

Plan headroom: no limit hit.

## Unit numbers

| Metric | Formula | Value |
| --- | --- | --- |
| Cost per merged PR | S ÷ N = 214.00 ÷ 12 | $17.83 |
| Rework rate | R ÷ N = 3 ÷ 12 | 25% |
| Cost per net merged PR | S ÷ (N − R) = 214.00 ÷ 9 | $23.78 |
| Human minutes per merged PR | M | 22 |
| Human minutes for the week | M × N = 22 × 12 | 264 |
| PRs closed without merging | U | 1 |
