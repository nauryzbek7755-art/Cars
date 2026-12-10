// Проверка озвучки серии, сделанной одним запросом: режет готовый voice.wav по абзацам и сверяет с текстом.
//   node tools/qa_one.mjs a1 [порог=0.86] → последней строкой BAD=...
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { transcribe } from "@remotion/install-whisper-cpp";

const [id, thr = "0.86"] = process.argv.slice(2);
const WDIR = path.join(os.homedir(), ".doodle-shorts", "whisper");
// модель: QA_MODEL из окружения, иначе medium, если скачана, иначе small (node tools/whisper_setup.mjs)
const QA_MODEL = process.env.QA_MODEL || (fs.existsSync(path.join(WDIR, "ggml-medium.bin")) ? "medium" : "small");
const NUMW = /^(ноль|нол|один|одн|два|две|двух|три|трое|четыр|пят|шест|сем|восем|девя|десят|двадцат|тридцат|сорок|сто|тысяч|сотн|втор|трет|седьм|четвёрт|четверт)/;
const norm = (s) => s.toLowerCase().replace(/ё/g, "е").replace(/\[[^\]]*\]/g, " ").replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/-/g, " ").split(/\s+/).filter(Boolean);
const strip = (ws) => ws.filter((w) => !/\d/.test(w) && !NUMW.test(w));
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] || (a[i - 1].length > 4 && a[i - 1].slice(0, -2) === b[j - 1].slice(0, -2)) ? 0 : 1));
  return d[a.length][b.length]; };
const paras = fs.readFileSync(`script/ep${id}.txt`, "utf8").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const P = JSON.parse(fs.readFileSync(`src/ep${id}/paras.json`, "utf8"));
const bad = [];
for (const [i, p] of P.entries()) {
  const wav = path.join(os.tmpdir(), `qa1_${i}.wav`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(Math.max(0, p.s - 0.1)), "-to", String(p.e + 0.25), "-i", `public/ep${id}/voice.wav`, "-af", "adelay=700,apad=pad_dur=0.4", "-ar", "16000", "-ac", "1", wav]);
  const { transcription } = await transcribe({ inputPath: wav, whisperPath: WDIR, model: QA_MODEL, language: process.env.QA_LANG || "ru", printOutput: false });
  const heard = transcription.map((x) => x.text).join("").trim();
  const A = strip(norm(paras[i])), B = strip(norm(heard));
  // whisper на тишине в конце фрагмента дописывает несуществующие фразы («С вами был…»): лишний хвост распознавания не штрафуем
  let score = 1 - lev(A, B) / Math.max(A.length, 1), cut = 0;
  for (let L = Math.max(1, A.length - 2); L < B.length; L++) { const s = 1 - lev(A, B.slice(0, L)) / Math.max(A.length, 1); if (s > score) { score = s; cut = B.length - L; } }
  const ok = score >= +thr; if (!ok) bad.push(i);
  console.log(`${ok ? "ok " : "BAD"} p${i} ${score.toFixed(2)}${cut ? `  (хвост распознавания отброшен: ${cut} сл.)` : ""}`); if (score < 1 || cut) console.log("    слышно:", heard);
}
console.log("BAD=" + bad.join(","));
