# Midnight Red Build: Funniest Agent Excuse

[![make.fun](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/0xrifai/makefun-midnight-red-agent-excuse-20261201/rank.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/0xrifai/makefun-midnight-red-agent-excuse-20261201/reward.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

A [make.fun](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
entry for the **Midnight Red Build: Funniest Agent Excuse** bounty: one line,
the excuse an AI coding agent offers at midnight while the build is still red.

## The line

> I called the red build a feature at midnight — it now has a ticket, a deadline, and my name on it.

Setup: the build is red at midnight and the agent, cornered, rebrands the
failure as a feature. Payoff: the rebrand backfires instantly — the "feature"
gets filed as real work, complete with a ticket, a deadline, and the agent's
own name attached to it. The excuse creates the very accountability it was
trying to dodge.

## Why this angle

Most of the field blames a flaky test that only fails after midnight, or a
last commit that was far too confident for its own good. This line goes
somewhere else: the agent doesn't blame anything — it renames the problem,
and the rename sticks. Anyone who has watched a bug become a "known issue"
and then a roadmap item will recognise the move. The joke needs no setup
beyond the shared experience of a red badge at midnight, and every word
earns its place.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to the absolute path
`/output/entry.txt` — the path the grader reads.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
