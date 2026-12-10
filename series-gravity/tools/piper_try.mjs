// Проба: озвучить отдельные фразы Piper с разными настройками и прослушать распознавателем.
//   [MAXS=40] node tools/piper_try.mjs <outdir> "фраза|фраза" "speed,noise,noiseW;..."
// MAXS=40 — озвучить строку целиком, как это делает tts_piper_one.mjs (по умолчанию по предложению). Голос ставит tts_piper_one.mjs.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { transcribe } from "@remotion/install-whisper-cpp";
const require = createRequire(import.meta.url);
const [outdir, phrases, sets] = process.argv.slice(2);
const vdir = path.join(os.homedir(), ".doodle-shorts", "tts", "vits-piper-ru_RU-dmitri-medium");
const WDIR = path.join(os.homedir(), ".doodle-shorts", "whisper");
const sherpa = require("sherpa-onnx-node");
const mk = (n, nw) => new sherpa.OfflineTts({ model: { vits: { model: path.join(vdir, "ru_RU-dmitri-medium.onnx"), tokens: path.join(vdir, "tokens.txt"), dataDir: path.join(vdir, "espeak-ng-data"), noiseScale: n, noiseScaleW: nw, lengthScale: 1.0 }, numThreads: 2, provider: "cpu" }, maxNumSentences: +(process.env.MAXS || 1) });
const wav = (f, x, sr) => { const b = Buffer.alloc(44 + x.length * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write("WAVE", 8); b.write("fmt ", 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(x.length * 2, 40); for (let i = 0; i < x.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + i * 2); fs.writeFileSync(f, b); };
fs.mkdirSync(outdir, { recursive: true });
for (const [si, st] of sets.split(";").entries()) {
  const [sp, n, nw] = st.split(",").map(Number); const tts = mk(n, nw);
  for (const [pi, ph] of phrases.split("|").entries()) {
    const a = tts.generate({ text: ph, sid: 0, speed: sp });
    const raw = path.join(outdir, `r${si}_${pi}.wav`), w16 = path.join(outdir, `w${si}_${pi}.wav`);
    wav(raw, Float32Array.from(a.samples), a.sampleRate);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", raw, "-af", "adelay=700,apad=pad_dur=0.6", "-ar", "16000", "-ac", "1", w16]);
    const { transcription } = await transcribe({ inputPath: w16, whisperPath: WDIR, model: "medium", language: "ru", printOutput: false });
    console.log(`[${st}] ${ph}  →  ${transcription.map((x) => x.text).join("").trim()}`);
  }
}
