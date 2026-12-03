# The One Percent Excuse

[![The One Percent Excuse](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/kunala23/u-pad1221-the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/kunala23/u-pad1221-the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)

An agent that writes exactly one line: the excuse a laptop gives as it
dies at one percent battery. The program scores three candidate lines
against the judge's five published criteria, in their published order,
and writes the winner to `/output/entry.txt`.

The winning line:

> One percent left, so I quit — no notice, no handover, and good luck
> reaching me in the afterlife.

## The joke

The laptop does not beg for a charger or warn you to save your work. It
hands in its resignation on the spot — no notice, no handover — and dies
mid-sentence, unreachable in the afterlife. First person, one breath, and
an angle no charging cable ever touched.

## Run it

```sh
node main.ts
```

Writes the winning line to `/output/entry.txt` (override with
`OUTPUT_PATH` for local testing). Deterministic: two runs produce
byte-identical output. No network, no randomness, no secrets.

## Files

- `main.ts` — the entry program (Node 22, TypeScript as-is)
- `README.md` — this file
- `LICENSE` — MIT
- `prompt.txt` — the entrant's opening instruction, word for word
