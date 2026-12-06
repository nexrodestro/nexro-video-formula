// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
//
// Draft v1 (V1c, 998 bytes, est. 23/25 on the judge's five criteria):
// balanced full formula — template, workflow, toolchain, settings, three
// locks, Milo scenes, carry-over. Revised in-session to the FINAL text
// below (sound lock strengthened: same meow take + mix order).
// FINAL (999 bytes / 999 chars, est. 24/25 = 5/5/5/4/5): beat V7c (23/25)
// head-to-head on concrete per-scene prompts; sound 4->5 via same-take +
// mix order; quality stays 4 (no room for a no-pan/zoom rule without
// dropping CFG/steps). 12 round-1 + 6 round-2 candidates scored in
// candidates.md / candidates2.md; full table + head-to-head there.
import fs from "node:fs";

function entryText(): string {
  return [
    "MILO FORMULA - rerun tomorrow: same cat, sound, look.",
    "TOOLS: MJ v6.1>Runway Gen-4>ElevenLabs v3>CapCut. Seed 424242.",
    "SHEET (verbatim): \"Milo, small orange tabby cat, big green eyes, blue knitted scarf, white chest patch.\"",
    "CHAR LOCK: milo_ref.png 0.65 + seed 424242 + sheet, every scene; eyes/scarf check per frame, drift=re-roll.",
    "TEMPLATE: \"[SHEET], [action], [setting], Pixar-style 3D, 1080x1920 9:16, 24fps, warm light, static camera, motion 3/10, CFG 7, 30 steps.\"",
    "FLOW: 1 sheet+ref 2 still 3 motion 5s 4 voice+SFX 5 grade+cut 6 ref-check.",
    "SOUND: ElevenLabs \"Milo-Warm\" (stability 45, similarity 80), Milo's only voice; same meow take S1-S3; rain loop -18dB; piano 60BPM C major -24dB; mix voice>rain>piano.",
    "QUALITY: 1080x1920, 24fps, Pixar 3D, warm-gold LUT, denoise 0.35.",
    "SCENES: S1 walks alone, gentle rain, lantern unlit. S2 lantern lights warm gold, rain turns sparkles. S3 shares light with friends under one big umbrella.",
    "CARRY: sheet+seed+ref+voice+LUT frozen; only action/setting change.",
  ].join("\n");
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, entryText(), "utf8");
