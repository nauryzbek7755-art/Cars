// Перепроверка одного абзаца готового голоса с другими полями: node tools/qa_seg.mjs pz1 8 [до=0.4] [после=0.5] [модель]
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { transcribe } from "@remotion/install-whisper-cpp";
const [id, pi, pre = "0.4", post = "0.5", model = "medium"] = process.argv.slice(2);
const P = JSON.parse(fs.readFileSync(`src/ep${id}/paras.json`, "utf8"))[+pi];
const wav = path.join(os.tmpdir(), `qaseg_${pi}.wav`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(Math.max(0, P.s - +pre)), "-to", String(P.e + +post), "-i", `public/ep${id}/voice.wav`, "-af", "adelay=500,apad=pad_dur=0.5", "-ar", "16000", "-ac", "1", wav]);
const { transcription } = await transcribe({ inputPath: wav, whisperPath: path.join(os.homedir(), ".doodle-shorts", "whisper"), model, language: "ru", printOutput: false });
console.log(`p${pi} [${pre}/${post} ${model}]:`, transcription.map((x) => x.text).join("").trim());
