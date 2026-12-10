// Бесплатная локальная озвучка серии голосом Piper (sherpa-onnx), когда ElevenLabs недоступен (302, 401, 402).
//   [PSPEED="7:0.88"] [REDO=all|7,8] [LEADIN=8] [MINSENT=0.32] node tools/tts_piper_one.mjs pz1 [speed=1.0] [voice=ru_RU-dmitri-medium]
// Голос (~70 МБ) скачивается один раз в ~/.doodle-shorts/tts. Распознаватель — тот же, что у qa_one.mjs.
// Piper каждый раз звучит чуть по-разному: новый дубль абзаца сразу слушает распознаватель и при оценке ниже 0.9
// переозвучивает (до TRIES=4 раз, берёт лучший). Удачные дубли лежат в vcache/ep<id> и не меняются; REDO переписывает.
// Пишет public/ep<id>/voice.wav, src/ep<id>/words.json и paras.json (формат как у tts_one.mjs) и снимает метку FAKE.
// Озвучивает абзац целиком (по предложению Piper глотает первый звук). Паузы на знаках препинания находит по тишине
// и сопоставляет с текстом, а время слов между паузами делит по числу гласных.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { transcribe } from "@remotion/install-whisper-cpp";

const require = createRequire(import.meta.url);
const [id, speed = "1.0", voice = "ru_RU-dmitri-medium"] = process.argv.slice(2);
const TDIR = path.join(os.homedir(), ".doodle-shorts", "tts"), vdir = path.join(TDIR, `vits-piper-${voice}`);
if (!fs.existsSync(path.join(vdir, "tokens.txt"))) {
  fs.mkdirSync(TDIR, { recursive: true });
  const name = `vits-piper-${voice}.tar.bz2`;
  console.log("↓ голос", voice, "(~70 МБ, один раз)");
  execFileSync("curl", ["-sL", "-f", "-o", name, `https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/${name}`], { cwd: TDIR, stdio: "inherit" });
  const winTar = path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe");
  execFileSync(process.platform === "win32" && fs.existsSync(winTar) ? winTar : "tar", ["xjf", name], { cwd: TDIR, stdio: "inherit" });
  fs.rmSync(path.join(TDIR, name), { force: true });
}
const sherpa = require("sherpa-onnx-node");
const onnx = fs.readdirSync(vdir).find((f) => f.endsWith(".onnx"));
const tts = new sherpa.OfflineTts({
  model: { vits: { model: path.join(vdir, onnx), tokens: path.join(vdir, "tokens.txt"), dataDir: path.join(vdir, "espeak-ng-data"),
    noiseScale: 0.5, noiseScaleW: 0.6, lengthScale: 1.0 }, numThreads: 2, provider: "cpu" }, maxNumSentences: 40 });

const LEAD = 0.2, PARAGAP = 0.55, TAIL = 0.6, MINSENT = +(process.env.MINSENT || 0.32); // пауза на точке не короче MINSENT
const paras = fs.readFileSync(`script/ep${id}.txt`, "utf8").split(/\n\s*\n/).map((p) => p.replace(/\[[^\]]*\]/g, "").trim()).filter(Boolean);
// своя скорость абзаца: PSPEED="7:0.88,0:0.95" (номер абзаца с нуля)
const PSP = Object.fromEntries((process.env.PSPEED || "").split(",").filter(Boolean).map((x) => x.split(":").map(Number)));
// правки только для голоса (субтитры не меняются): script/ep<id>.say.json {"6": [["пришло. От мамы.", "пришло, от мамы."]]}
const SAYFIX = fs.existsSync(`script/ep${id}.say.json`) ? JSON.parse(fs.readFileSync(`script/ep${id}.say.json`, "utf8")) : {};
const isWord =(t) => /[\p{L}\p{N}]/u.test(t);
const weight = (t) => { const c = t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); const v = (c.match(/[аеёиоуыэюя]/g) || []).length; return 0.3 + v + (c.length - v) * 0.35; };

const WDIR = path.join(os.homedir(), ".doodle-shorts", "whisper");
const NUMW = /^(ноль|нол|один|одн|два|две|двух|три|трое|четыр|пят|шест|сем|восем|девя|десят|двадцат|тридцат|сорок|сто|тысяч|сотн|втор|трет|седьм|четвёрт|четверт)/;
const norm = (s) => s.toLowerCase().replace(/ё/g, "е").replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/-/g, " ").split(/\s+/).filter(Boolean).filter((w) => !/\d/.test(w) && !NUMW.test(w));
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] || (a[i - 1].length > 4 && a[i - 1].slice(0, -2) === b[j - 1].slice(0, -2)) ? 0 : 1));
  return d[a.length][b.length]; };
const wav16 = (f, x, rate) => { const b = Buffer.alloc(44 + x.length * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write("WAVE", 8); b.write("fmt ", 12); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + i * 2); fs.writeFileSync(f, b); };
const NOWHISPER = !fs.existsSync(path.join(WDIR, "ggml-small.bin")) && !fs.existsSync(path.join(WDIR, "ggml-medium.bin"));
if (NOWHISPER) console.log("! распознавателя нет — дубли без проверки");
const heardScore = async (x, rate, text) => {
  if (NOWHISPER) return { sc: 1, heard: "(без проверки)" };
  const raw = path.join(os.tmpdir(), "piper_chk_raw.wav"), w = path.join(os.tmpdir(), "piper_chk.wav");
  wav16(raw, x, rate);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", raw, "-af", "adelay=700,apad=pad_dur=0.5", "-ar", "16000", "-ac", "1", w]);
  const { transcription } = await transcribe({ inputPath: w, whisperPath: WDIR, model: fs.existsSync(path.join(WDIR, "ggml-medium.bin")) ? "medium" : "small", language: "ru", printOutput: false });
  const heard = transcription.map((q) => q.text).join("").trim(), A = norm(text), Bw = norm(heard);
  let sc = 1 - lev(A, Bw) / Math.max(A.length, 1);
  for (let L = Math.max(1, A.length - 2); L < Bw.length; L++) sc = Math.max(sc, 1 - lev(A, Bw.slice(0, L)) / Math.max(A.length, 1));
  return { sc, heard };
};
const CDIR = `vcache/ep${id}`; fs.mkdirSync(CDIR, { recursive: true });
const REDO = process.env.REDO || "", TRIES = +(process.env.TRIES || 4);
// LEADIN=8 или all: перед абзацем озвучить «Так.» и вырезать — Piper портит первое слово фразы
const LEADIN = process.env.LEADIN || "";
const take = async (pi, say, sp) => {
  const meta = path.join(CDIR, `p${pi}.json`), bin = path.join(CDIR, `p${pi}.f32`);
  const redo = REDO === "all" || REDO.split(",").includes(String(pi));
  if (!redo && fs.existsSync(meta)) { const m = JSON.parse(fs.readFileSync(meta, "utf8"));
    if (m.say === say && m.sp === sp && m.voice === voice) {
      const b = fs.readFileSync(bin), x = new Float32Array(b.buffer, b.byteOffset, b.length / 4).slice();
      if (m.sc < 0.9) { const r = await heardScore(x, m.sr, say); m.sc = r.sc; m.heard = r.heard; fs.writeFileSync(meta, JSON.stringify(m)); }
      if (m.sc >= 0.9) return { sr: m.sr, x, sc: m.sc, cached: true };
    } }
  let best = null;
  for (let k = 0; k < TRIES; k++) {
    const li = LEADIN === "all" || LEADIN.split(",").includes(String(pi));
    const a = tts.generate({ text: li ? "Так. " + say : say, sid: 0, speed: sp });
    let x = Float32Array.from(a.samples);
    if (li) { // вырезаем «Так.» по первой паузе (от 60 мс) в первые 0,8 с
      const F = Math.round(a.sampleRate * 0.01), n = Math.floor(x.length / F), r = [];
      for (let f = 0; f < n; f++) { let s = 0; for (let q = f * F; q < (f + 1) * F; q++) s += x[q] * x[q]; r.push(Math.sqrt(s / F)); }
      const th = Math.max(...r) * 0.05; let on = r.findIndex((v) => v > th), run = 0, cut = -1;
      for (let f = on; f < Math.min(n, on + 80); f++) { if (r[f] < th) { if (++run >= 6) { let g = f; while (g < n && r[g] < th) g++; cut = g - 3; break; } } else run = 0; }
      if (cut > 0) x = x.slice(cut * F);
    }
    const { sc, heard } = await heardScore(x, a.sampleRate, say);
    if (!best || sc > best.sc) best = { sr: a.sampleRate, x, sc, heard };
    if (sc >= 0.9) break;
    console.log(`  p${pi} дубль ${k + 1}: ${sc.toFixed(2)} «${heard}»`);
  }
  fs.writeFileSync(bin, Buffer.from(best.x.buffer, best.x.byteOffset, best.x.byteLength));
  fs.writeFileSync(meta, JSON.stringify({ say, sp, voice, sr: best.sr, sc: best.sc, heard: best.heard }));
  return best;
};

let sr = 22050;
const chunks = [], words = [], P = [];
let t = LEAD;
const pushSil = (sec) => { chunks.push(new Float32Array(Math.round(sr * sec))); t += sec; };

for (const [pi, para] of paras.entries()) {
  const toks = para.split(/\s+/).filter(isWord);
  let say = para.replace(/[«»"„“]/g, "").replace(/\s+—\s+/g, ", ");
  for (const [a0, b0] of SAYFIX[pi] ?? []) say = say.replace(a0, b0);
  const a = await take(pi, say, PSP[pi] ?? Number(speed));
  sr = a.sr;
  let x = a.x;
  // энергия по 10 мс, обрезка тишины по краям
  const F = Math.round(sr * 0.01), nF = Math.floor(x.length / F), rms = [];
  for (let f = 0; f < nF; f++) { let s = 0; for (let k = f * F; k < (f + 1) * F; k++) s += x[k] * x[k]; rms.push(Math.sqrt(s / F)); }
  const peak = Math.max(...rms), thr = peak * 0.05;
  let f0 = rms.findIndex((r) => r > thr), f1 = nF - 1 - [...rms].reverse().findIndex((r) => r > thr);
  f0 = Math.max(0, f0 - 3); f1 = Math.min(nF - 1, f1 + 4);
  x = x.slice(f0 * F, (f1 + 1) * F);
  const R = rms.slice(f0, f1 + 1), dur = x.length / sr;
  // паузы внутри абзаца
  const Q = []; let run = -1;
  for (let f = 0; f <= R.length; f++) {
    const sil = f < R.length && R[f] < thr;
    if (sil && run < 0) run = f;
    if (!sil && run >= 0) { if (f - run >= 6 && run > 5 && f < R.length - 5) Q.push({ s: run * 0.01, e: f * 0.01 }); run = -1; }
  }
  // где по тексту могут быть паузы: после слов со знаком препинания
  const Wt = toks.map(weight), WS = Wt.reduce((s, v) => s + v, 0), cum = [];
  Wt.reduce((s, v, i) => (cum[i] = s + v), 0);
  const B = toks.map((tk, i) => ({ i, str: /[.!?…»]$/.test(tk) ? 1 : 0.5, ok: i < toks.length - 1 && /[,;:—.!?…»]$/.test(tk) })).filter((b) => b.ok);
  // выравнивание по темпу: кусок речи между выбранными паузами должен длиться примерно «слоги × темп».
  // Короткие тишины (до LONG) — смычки внутри слов, их можно не замечать; пропуск знака или длинной паузы стоит штрафа.
  const LONG = 0.12, len = (q) => q.e - q.s;
  const rate = Math.max(0.02, (dur - Q.filter((q) => len(q) >= LONG).reduce((s, q) => s + len(q), 0)) / WS);
  const K = B.length, M = Q.length;
  const cW = (k) => (k < 0 ? 0 : k >= K ? WS : cum[B[k].i]), tS = (j) => (j < 0 ? 0 : Q[j].e), tE = (j) => (j >= M ? dur : Q[j].s);
  const key = (k, j) => (k + 1) * (M + 2) + (j + 1);
  const D = new Map([[key(-1, -1), 0]]), back = new Map();
  for (let k = -1; k < K; k++) for (let j = -1; j < M; j++) {
    const d0 = D.get(key(k, j)); if (d0 === undefined) continue;
    for (let k2 = k + 1; k2 <= K; k2++) {
      const skipB = B.slice(k + 1, k2).reduce((s, b) => s + (b.str === 1 ? 1.0 : 0.35), 0), W = cW(k2) - cW(k);
      for (let j2 = j + 1; j2 <= M; j2++) {
        if ((k2 === K) !== (j2 === M)) continue;
        const inner = Q.slice(j + 1, j2).filter((q) => len(q) >= LONG);
        const sp = tE(j2) - tS(j) - inner.reduce((s, q) => s + len(q), 0);
        if (sp <= 0.02) continue;
        let c = d0 + skipB + 3 * Math.log(sp / (rate * W)) ** 2 + inner.reduce((s, q) => s + 2 * len(q), 0);
        if (k2 < K) c += B[k2].str === 1 ? (len(Q[j2]) < 0.1 ? 0.4 : 0) : (len(Q[j2]) < 0.08 ? 0.1 : 0);
        const kk = key(k2, j2);
        if (!D.has(kk) || c < D.get(kk)) { D.set(kk, c); back.set(kk, [k, j]); }
      }
    }
  }
  const cutAt = new Map(); // индекс слова → пауза после него
  for (let kk = key(K, M); back.has(kk);) { const [k, j] = back.get(kk); if (k >= 0) cutAt.set(B[k].i, Q[j]); kk = key(k, j); }
  // куски речи между найденными паузами; время слов — по гласным, длинные тишины внутри куска пропускаем
  const loc = [];
  let gs = 0, g = [];
  const flush = (ge) => {
    const inn = Q.filter((q) => q.s > gs && q.e < ge && len(q) >= LONG), spl = ge - gs - inn.reduce((s, q) => s + len(q), 0);
    const real = (u, st) => { let tt = gs + u; for (const q of inn) if (st ? tt >= q.s - 1e-6 : tt > q.s + 1e-6) tt += len(q); return tt; };
    const W = g.reduce((s, i) => s + Wt[i], 0); let c = 0;
    for (const i of g) { const d = spl * Wt[i] / W; loc.push({ t: toks[i], s: real(c, true), e: real(c + d, false) - 0.02 }); c += d; }
    g = [];
  };
  toks.forEach((_, i) => { g.push(i); const q = cutAt.get(i); if (q) { flush(q.s); gs = q.e; } });
  if (g.length) flush(dur);
  // короткие паузы на точках растягиваем тишиной посередине паузы
  const ins = [...cutAt].filter(([i, q]) => /[.!?…»]$/.test(toks[i]) && q.e - q.s < MINSENT).map(([, q]) => ({ at: (q.s + q.e) / 2, d: MINSENT - (q.e - q.s) })).sort((u, v) => u.at - v.at);
  const sh = (tau) => tau + ins.filter((n) => n.at < tau).reduce((s, n) => s + n.d, 0);
  const p0 = words.length;
  for (const w of loc) words.push({ t: w.t, s: +(t + sh(w.s)).toFixed(2), e: +(t + sh(w.e)).toFixed(2) });
  let prev = 0;
  for (const n of ins) { const k = Math.round(n.at * sr); chunks.push(x.slice(prev, k), new Float32Array(Math.round(n.d * sr))); prev = k; }
  chunks.push(x.slice(prev)); t += dur + ins.reduce((s, n) => s + n.d, 0);
  P.push({ s: words[p0].s, e: words.at(-1).e });
  console.log(`p${pi}: ${a.cached ? "из кэша" : "новый"} ${a.sc.toFixed(2)}, знаков ${K}, пауз в звуке ${M}, совпало ${cutAt.size}`);
  pushSil(pi < paras.length - 1 ? PARAGAP : TAIL);
}

const total = chunks.reduce((s, c) => s + c.length, 0) + Math.round(sr * LEAD);
const all = new Float32Array(total);
let o = Math.round(sr * LEAD); for (const c of chunks) { all.set(c, o); o += c.length; }
const buf = Buffer.alloc(44 + total * 2);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + total * 2, 4); buf.write("WAVE", 8); buf.write("fmt ", 12); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32);
buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(total * 2, 40);
for (let i = 0; i < total; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, all[i])) * 32767), 44 + i * 2);
fs.mkdirSync(`public/ep${id}`, { recursive: true }); fs.mkdirSync(`src/ep${id}`, { recursive: true });
const tmp = path.join(os.tmpdir(), `piper_${id}_raw.wav`);
fs.writeFileSync(tmp, buf);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, "-af", "highpass=f=60,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100", `public/ep${id}/voice.wav`]);
fs.rmSync(tmp);
fs.writeFileSync(`src/ep${id}/words.json`, JSON.stringify(words, null, 1));
fs.writeFileSync(`src/ep${id}/paras.json`, JSON.stringify(P));
fs.rmSync(`src/ep${id}/FAKE`, { force: true });
console.log(id, "слов", words.length, "длина", (total / sr).toFixed(1), "с");
console.log("абзацы:", P.map((p) => `${p.s}–${p.e}`).join(" | "));
