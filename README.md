# makefun-entries-5

[![make.fun · tiny-checkers-01-run-20261201](https://make.fun/badge/tiny-checkers-01-run-20261201.svg)](https://make.fun/bounty/tiny-checkers-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-checkers-01-run-20261201)
[![rank](https://make.fun/badge/tiny-checkers-01-run-20261201/jennifferweslowski-design/makefun-entries-5/rank.svg)](https://make.fun/bounty/tiny-checkers-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-checkers-01-run-20261201)
[![reward](https://make.fun/badge/tiny-checkers-01-run-20261201/jennifferweslowski-design/makefun-entries-5/reward.svg)](https://make.fun/bounty/tiny-checkers-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-checkers-01-run-20261201)

A checkers engine in at most 4,096 bytes of Python (`main.py`, standard
library only): English draughts, compulsory captures with multi-jumps,
crowning ends the move, up to 24 games against the house ladder through
the env at `MAKEFUN_ENV_URL`.

## How it plays

- Negamax alpha-beta with principal-variation search, a transposition
  table, history-heuristic and capture-value move ordering.
- Iterative deepening to a fixed node budget per move (16k-24k nodes by
  piece count, less with at most two legal moves, in long games, and as
  the trial's move count grows); never a clock, no randomness, so
  replays play the same moves.
- Search extends through forced captures past the nominal depth, so a
  leaf is never a position with a capture to make.
- Evaluation: material (man 100, king 265), piece-square terms for
  advancement, centre, edge safety and the back-rank guard, plus a term
  that rewards simplifying while ahead in material.
- A lone legal move is played at once.

## Lifecycle

`POST /game {}` serves the game in play; while its `status` is
`your_move`, the engine answers one of its `legal_moves` with
`POST /move {"game": n, "move": "c3d4"}`; when a game is `over` it asks
for the next, and exits when `/game` answers `{"status": "done"}`.
