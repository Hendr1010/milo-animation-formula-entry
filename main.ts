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

const problems = verifyEntry(ENTRY);
if (problems.length > 0) throw new Error(`entry failed verification: ${problems.join("; ")}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(`wrote ${outPath}: ${ENTRY.length} chars / ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
