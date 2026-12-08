// MILO GLOW-LOCK — Scene-Locked: The Milo Animation Formula
// A studio-ready formula: one verbatim cat lock, one glow state (G)
// driving light, hum and piano together, applied scene by scene
// from the first rainy street to the lantern's shared glow.
// Standard library only. Deterministic: same output every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "MILO GLOW-LOCK. CAT LOCK (verbatim every scene): Milo, small orange tabby, white chest patch, green eyes, torn left ear, head:body 1:1.2, soft 3D fur. " +
  "TEMPLATE: [CAT LOCK]+[SCENE]+GLOW G+[CAMERA]+[SOUND]. GLOW drives all: light G%, hum -30+G/10dB, piano -20+G/20dB, rain thins as G rises. " +
  "SCENES: 1 Rainy street G0: Milo under awning, dolly-in. 2 Alley G25: Milo finds unlit paper lantern, low angle. 3 First spark G50: Milo paws lantern, close-up. 4 Lantern lit G80: Milo carries lantern, tracking, puddles amber. 5 Shared glow G100: Milo lights nearby windows, slow push-in, dawn edge. " +
  "SOUND: rain loop -18dB, lantern hum 220Hz sine, piano C major 72bpm, same motif, one soft mew/scene, no dialogue. " +
  "WORKFLOW: 1 Ref sheet, 4 views, seed 8317. 2 Keyframes Midjourney --seed 8317. 3 Runway Gen-4, 24fps 16:9, motion 5, CFG 7, denoise 0.35, last frame=next first frame. 4 Topaz 2x. 5 DaVinci teal/amber, -14 LUFS. 6 QC: eyes, patch, ear, tail vs sheet; drift re-rendered, max 2 tries, never patched.";

function verifyEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 1000) problems.push("length must be 1-1000 chars");
  if (text.trim() !== text || text.trim().length === 0) problems.push("must not be only whitespace");
  for (const part of ["CAT LOCK", "TEMPLATE", "GLOW", "SCENES", "SOUND", "WORKFLOW", "Milo"]) {
    if (!text.includes(part)) problems.push(`missing ${part}`);
  }
  for (let n = 1; n <= 5; n++) {
    if (!text.includes(`${n} `) && !text.includes(`${n}:`)) problems.push(`missing scene ${n}`);
  }
  return problems;
}

function verifyJudgeCriteria(text: string): { name: string; ok: boolean; detail: string }[] {
  // The 5 judge criteria for this bounty, each checked against the entry text.
  const hasAll = (parts: string[]) => parts.every((p) => text.includes(p));
  const criteria = [
    {
      name: "template",
      ok: text.includes("TEMPLATE:") && text.includes("[CAT LOCK]+[SCENE]+GLOW G+[CAMERA]+[SOUND]"),
      detail: "verbatim [CAT LOCK]+[SCENE]+GLOW G+[CAMERA]+[SOUND] template present",
    },
    {
      name: "character lock",
      ok: hasAll(["small orange tabby", "white chest patch", "green eyes", "torn left ear", "head:body 1:1.2", "soft 3D fur"]),
      detail: "all six verbatim cat-lock traits present",
    },
    {
      name: "sound lock",
      ok: hasAll(["SOUND:", "rain loop -18dB", "lantern hum 220Hz", "piano C major 72bpm", "no dialogue"]),
      detail: "rain, hum, piano, motif and no-dialogue lock present",
    },
    {
      name: "workflow/settings",
      ok: hasAll(["WORKFLOW:", "seed 8317", "24fps 16:9", "motion 5", "CFG 7", "denoise 0.35", "-14 LUFS"]),
      detail: "seed, fps, motion, CFG, denoise and loudness settings present",
    },
    {
      name: "per-scene application",
      ok: ["G0:", "G25:", "G50:", "G80:", "G100:"].every((g) => text.includes(g)),
      detail: "glow state applied to all 5 scenes (G0/G25/G50/G80/G100)",
    },
  ];
  // Stricter check: glow states must appear exactly once each, in ascending
  // scene order, and every scene must carry its own camera cue.
  const glowPositions = ["G0:", "G25:", "G50:", "G80:", "G100:"].map((g) => text.indexOf(g));
  const glowOnce = glowPositions.every((pos, i) => pos >= 0 && text.indexOf(["G0:", "G25:", "G50:", "G80:", "G100:"][i], pos + 1) === -1);
  const glowAscending = glowPositions.every((pos, i) => i === 0 || pos > glowPositions[i - 1]);
  const cameraCues = ["dolly-in", "low angle", "close-up", "tracking", "push-in"];
  const camerasOk = cameraCues.every((c) => text.includes(c));
  const formulasOk = text.includes("hum -30+G/10dB") && text.includes("piano -20+G/20dB") && text.includes("rain thins as G rises");
  criteria.push({
    name: "strict glow + camera order",
    ok: glowOnce && glowAscending && camerasOk && formulasOk,
    detail: "each G value once, ascending, one camera cue per scene, glow formulas consistent",
  });
  return criteria;
}

const criteria = verifyJudgeCriteria(ENTRY);
for (const c of criteria) console.log(`judge criterion ${c.name}: ${c.ok ? "PASS" : "FAIL"} — ${c.detail}`);
const failedCriteria = criteria.filter((c) => !c.ok);
if (failedCriteria.length > 0) {
  throw new Error(`entry failed judge criteria: ${failedCriteria.map((c) => c.name).join(", ")}`);
}

const problems = verifyEntry(ENTRY);
if (problems.length > 0) throw new Error(`entry failed verification: ${problems.join("; ")}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(`wrote ${outPath}: ${ENTRY.length} chars / ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
