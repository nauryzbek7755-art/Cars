// Временные тайминги по тексту сценария, пока нет озвучки: node tools/fakewords.mjs mt1 [mt2 ...]
// Пишет src/ep<id>/words.json, paras.json и тихий public/ep<id>/voice.wav, ставит метку src/ep<id>/FAKE.
// Настоящая озвучка (voicebatch) перезаписывает всё, кроме метки — её удаляет сама.
import fs from "node:fs";
import { execFileSync } from "node:child_process";

for (const id of process.argv.slice(2)) {
  const paras = fs.readFileSync(`script/ep${id}.txt`, "utf8").split(/\n\s*\n/).map((p) => p.replace(/\[[^\]]*\]/g, "").trim()).filter(Boolean);
  const words = [], P = []; let t = 0.2;
  paras.forEach((p) => {
    const s0 = t;
    for (const tok of p.split(/\s+/)) {
      if (!/[\p{L}\p{N}]/u.test(tok)) continue;
      const d = 0.08 + tok.replace(/[^\p{L}\p{N}]/gu, "").length * 0.055;
      words.push({ t: tok, s: +t.toFixed(2), e: +(t + d).toFixed(2) });
      t += d + (/[.!?»]$/.test(tok) ? 0.32 : /[,—:]$/.test(tok) ? 0.12 : 0.03);
    }
    P.push({ s: +s0.toFixed(2), e: +words.at(-1).e.toFixed(2) }); t += 0.5;
  });
  fs.mkdirSync(`src/ep${id}`, { recursive: true }); fs.mkdirSync(`public/ep${id}`, { recursive: true });
  fs.writeFileSync(`src/ep${id}/words.json`, JSON.stringify(words, null, 1));
  fs.writeFileSync(`src/ep${id}/paras.json`, JSON.stringify(P));
  fs.writeFileSync(`src/ep${id}/FAKE`, "временные тайминги");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", String((t + 0.6).toFixed(2)), `public/ep${id}/voice.wav`]);
  console.log(id, "слов", words.length, "длина", t.toFixed(1));
}
