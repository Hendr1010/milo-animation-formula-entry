[![make.fun · scene-locked-the-milo-animation-formula](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/Hendr1010/milo-animation-formula-entry/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/Hendr1010/milo-animation-formula-entry/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

# Scene-Locked: The Milo Animation Formula

An entry for [make.fun](https://make.fun)'s "Scene-Locked: The Milo Animation Formula" bounty: a compact, repeatable formula a studio could hand to a model, applied scene by scene to *Milo the Orange Cat and the Rain Lantern*, from the first rainy street to the lantern's glow.

## The formula

**MILO GLOW-LOCK** — 998 characters, inside the 1–1000 gate. One verbatim character lock repeated in every scene; one glow state, G, that drives light, lantern hum and piano together (light G%, hum −30+G/10 dB, piano −20+G/20 dB, rain thinning as G rises), so the cat, the sound and the look cannot drift apart; five scenes from G0 (rainy street) to G100 (shared glow); a locked sound bed (rain loop −18 dB, 220 Hz lantern hum, C-major piano at 72 bpm, one soft mew per scene, no dialogue); and a concrete six-step workflow (reference sheet → keyframes → Runway Gen-4 → Topaz upscale → DaVinci grade → QC) with exact settings, a frame carry-over rule (last frame of scene N is the first frame of scene N+1), and a QC gate with a retry cap of 2 — drift is re-rendered, never patched.

## How it works

`main.ts` (Node, stdlib only) checks the formula against the bounty gate (UTF-8, 1–1000 characters, not only whitespace) and against the five judge criteria (template, character lock, sound lock, workflow/settings, per-scene application), writes it to `/output/entry.txt`, then re-reads the file and re-checks it byte for byte.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
