// Озвучка серии ОДНИМ запросом ElevenLabs v3: голос не плавает между абзацами.
//   TTS_CACHE=vcache/epX [REDO=1] node tools/tts_one.mjs script/epX.txt out.wav voice_id
// Тайминги слов из with-timestamps; абзацы — по пустым строкам в тексте. Паузы длиннее MAXGAP укорачиваются
// вырезанием тишины (речь внутри фраз не режется), затем лёгкое ускорение TEMPO.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const [txt, out, voice0] = process.argv.slice(2);
let voice = voice0;
const ENVT = fs.readFileSync(".env", "utf8");
let KEY = process.env.ELEVEN_API_KEY || (ENVT.match(/^ELEVEN_API_KEY=(\S+)/m) || [])[1];
const KEY2 = (ENVT.match(/^ELEVEN_API_KEY_2=(\S+)/m) || [])[1];
const TEMPO = +(process.env.TEMPO || 1.05), MAXGAP = 0.32, PARAGAP = 0.5, SR = 44100;
const paras = fs.readFileSync(txt, "utf8").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const text = paras.join("\n\n");
if (text.length > 3000) throw new Error(`текст ${text.length} символов, у v3 предел 3000`);
if (KEY2 && !process.env.ELEVEN_API_KEY) {
  const sub = await (await fetch("https://api.elevenlabs.io/v1/user/subscription", { headers: { "xi-api-key": KEY } })).json();
  if (sub.character_limit - sub.character_count < text.length * 0.6) { KEY = KEY2; voice = JSON.parse(fs.readFileSync("tools/voices2.json", "utf8"))[voice0] || voice0; console.log("запасной ключ ElevenLabs"); }
}
const ff = (...a) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...a]);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "el1-"));

const CACHE = process.env.TTS_CACHE; if (CACHE) fs.mkdirSync(CACHE, { recursive: true });
const cj = CACHE && path.join(CACHE, "full.json");
let j;
if (cj && fs.existsSync(cj) && !process.env.REDO) { const c = JSON.parse(fs.readFileSync(cj, "utf8")); if (c.text === text) j = c.j; }
if (!j) {
  if (cj && fs.existsSync(cj)) { let n = 1; while (fs.existsSync(cj.replace(".json", `.bad${n}.json`))) n++; fs.copyFileSync(cj, cj.replace(".json", `.bad${n}.json`)); }
  const body = { text, model_id: "eleven_v3", seed: 7, voice_settings: { stability: 0.5, similarity_boost: 0.85, use_speaker_boost: true } };
  for (let a = 0; a < 4 && !j; a++) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`,
      { method: "POST", headers: { "xi-api-key": KEY, "content-type": "application/json" }, body: JSON.stringify(body) });
    if (r.ok) { j = await r.json(); break; }
    const e = await r.text();
    if (r.status < 500 && r.status !== 429) throw new Error(`ElevenLabs ${r.status}: ${e.slice(0, 300)}`);
    await new Promise((s) => setTimeout(s, 4000 * (a + 1)));
  }
  if (cj) fs.writeFileSync(cj, JSON.stringify({ text, j }));
}
const mp3 = path.join(tmp, "v.mp3"), raw = path.join(tmp, "v.wav");
fs.writeFileSync(mp3, Buffer.from(j.audio_base64, "base64"));
ff("-i", mp3, "-ar", String(SR), "-ac", "1", raw);

// слова с номером абзаца
const { characters: ch, character_start_times_seconds: cs, character_end_times_seconds: ce } = j.alignment;
const W = []; let w = null, tag = false, para = 0, nl = 0;
ch.forEach((c, k) => {
  if (c === "\n") { nl++; if (w) W.push(w); w = null; if (nl === 2) para++; return; }
  nl = 0;
  if (c === "[") tag = true;
  if (tag) { if (c === "]") tag = false; return; }
  if (/\s/.test(c)) { if (w) W.push(w); w = null; return; }
  if (!w) w = { t: "", s: cs[k], e: ce[k], p: para };
  w.t += c; w.e = ce[k];
});
if (w) W.push(w);
const words0 = W.filter((x) => /[\p{L}\p{N}]/u.test(x.t));

// вырезаем только длинную тишину между словами
const segs = []; let a = Math.max(0, words0[0].s - 0.2);
const map = []; let outT = 0, shift = a;
for (let i = 0; i < words0.length; i++) {
  const cur = words0[i], nxt = words0[i + 1];
  map.push({ t: cur.t, p: cur.p, s: cur.s - shift, e: cur.e - shift });
  if (!nxt) break;
  const gap = nxt.s - cur.e, cap = nxt.p !== cur.p ? PARAGAP : MAXGAP;
  if (gap > cap) { const cut = cur.e + cap / 2; segs.push([a, cut]); a = nxt.s - cap / 2; shift += a - cut; }
}
segs.push([a, words0.at(-1).e + 0.6]);
const filt = segs.map(([s, e], k) => `[0]atrim=${s.toFixed(3)}:${e.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=${Math.max(0, e - s - 0.03).toFixed(3)}:d=0.03[a${k}]`).join(";")
  + ";" + segs.map((_, k) => `[a${k}]`).join("") + `concat=n=${segs.length}:v=0:a=1,atempo=${TEMPO},highpass=f=60,loudnorm=I=-16:TP=-1.5:LRA=11[o]`;
fs.writeFileSync(path.join(tmp, "f.txt"), filt);
ff("-i", raw, "-filter_complex_script", path.join(tmp, "f.txt"), "-map", "[o]", "-ar", String(SR), out);

const words = map.map((x) => ({ t: x.t, s: +(x.s / TEMPO).toFixed(2), e: +(x.e / TEMPO).toFixed(2) }));
const ptimes = paras.map((_, pi) => { const ws = map.map((x, i) => [x, i]).filter(([x]) => x.p === pi).map(([, i]) => words[i]); return { s: ws[0].s, e: ws.at(-1).e }; });
const OUTW = process.env.OUT_WORDS || "audio/words.json", OUTP = process.env.OUT_PARAS || "src/paras.json";
fs.mkdirSync(path.dirname(OUTW), { recursive: true }); fs.mkdirSync(path.dirname(OUTP), { recursive: true });
fs.writeFileSync(OUTW, JSON.stringify(words, null, 1));
fs.writeFileSync(OUTP, JSON.stringify(ptimes));
console.log("абзацы:", ptimes.map((p) => `${p.s}–${p.e}`).join(" | "));
