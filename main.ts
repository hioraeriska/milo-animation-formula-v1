// Milo Animation Formula — writes the scene-locked prompt formula to
// MAKEFUN_OUTPUT_DIR/entry.txt (975 chars, UTF-8, inside the 1-1000 gate).
// The cat, sound and look locks repeat verbatim in every scene line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO FORMULA: Milo the Orange Cat and the Rain Lantern. Each scene = CAT + SOUND + LOOK + action.
WORKFLOW: model sheet + turnaround; Kling 2.1, seed 7, 5s clips, motion 5, camera locked; DaVinci, amber/blue grade, bed -18dB; QC vs locks.
1 Rainy street: Milo, orange tabby, round face, amber eyes, white chest; piano Am 60bpm, rain, lantern hum; amber vs blue, 35mm, 24fps; shelters under an awning, a glow appears ahead.
2 Alley puddle: Milo, orange tabby, round face, amber eyes, white chest; piano Am 60bpm, rain, lantern hum; amber vs blue, 35mm, 24fps; steps through reflections, the hum rises.
3 Lantern shop: Milo, orange tabby, round face, amber eyes, white chest; piano Am 60bpm, rain, lantern hum; amber vs blue, 35mm, 24fps; noses a paper lantern, amber floods the frame.
4 Home: Milo, orange tabby, round face, amber eyes, white chest; piano Am 60bpm, rain, lantern hum; amber vs blue, 35mm, 24fps; curls beside the lit lantern, rain softens, hum fades to piano.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
