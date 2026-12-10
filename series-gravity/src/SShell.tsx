// Общий каркас вертикальных сериалов «Если…» (Интернет / Земля тормозит / Один): мир с камерой, шапка-отсчёт,
// плашки правил «Первое/Второе/Третье» и чек-лист на рефрене ставятся сами по тексту озвучки, субтитр по слову, эндкард.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, ease, fontFamily, TCtx, hash, pop } from "./lib";
import { RW, RH, R, RCam, Rule, CamKey, mono } from "./rkit";
import { Fin, buildToks } from "./RFin";
import { makeSubs2 } from "./Subs2";

const Vignette: React.FC<{ o?: number }> = ({ o = 0.55 }) => (<g pointerEvents="none"><defs><radialGradient id="svg_vg" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={o} /></radialGradient></defs><rect width={RW} height={RH} fill="url(#svg_vg)" /></g>);
const Grain: React.FC = () => { const f = useCurrentFrame(); return <g pointerEvents="none" opacity={0.05}>{Array.from({ length: 160 }, (_, i) => <rect key={i} x={hash(i + f * 13) * RW} y={hash(i * 3 + f * 7) * RH} width={2} height={2} fill="#fff" />)}</g>; };
const cl01 = (k: number) => Math.max(0, Math.min(1, k));

export type Acc = [RegExp, string][];
const makeSubs = (fin: Fin, endAt: number, acc: Acc) => {
  const toks = buildToks(fin.WD, fin.cl);
  const Subs: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    if (t > endAt) return null;
    let i = -1; for (let k = 0; k < toks.length; k++) { if (toks[k].s - 0.04 <= t) i = k; else break; }
    if (i < 0) return null;
    const w = toks[i], nxt = toks[i + 1];
    if (t > w.e + 0.35 && (!nxt || nxt.s - t > 0.05)) return null;
    const txt = w.t.replace(/[^\p{L}\p{N}?! \-]/gu, "").replace(/^-+|-+$/g, "").toUpperCase();
    if (!txt.trim()) return null;
    const c = fin.cl(txt).toLowerCase(); let col = R.white;
    for (const [re, cc] of acc) if (re.test(c)) { col = cc; break; }
    const num = /\d/.test(txt);
    const k = ease((t - w.s + 0.04) / 0.1);
    const size = Math.min(124, Math.floor(980 / Math.max(5, txt.length * 0.72)));
    return (
      <div style={{ position: "absolute", left: 0, width: RW, top: 1440, textAlign: "center", transform: `scale(${0.86 + 0.14 * k})`, opacity: Math.min(1, k * 1.4) }}>
        <span style={{ fontFamily, fontWeight: 900, fontSize: size, color: num ? R.ink : col, background: num ? R.gold : "transparent", padding: num ? "0 26px" : 0, borderRadius: 24, letterSpacing: 2,
          textShadow: num ? "none" : "0 0 20px rgba(0,0,0,0.95), 0 7px 0 rgba(0,0,0,0.85)" }}>{txt}</span>
      </div>
    );
  };
  return Subs;
};

// чек-лист рефрена: три правила, галочки ставятся по очереди
export const CheckList: React.FC<{ a: number; b: number; title: string; items: string[]; y?: number; accent?: string }> = ({ a, b, title, items, y = 700, accent = R.green }) => {
  const t = useCurrentFrame() / FPS; if (t < a || t > b + 0.4) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3); if (k <= 0.01) return null;
  const h = 150 + items.length * 110;
  return (
    <g transform={`translate(540 ${y}) scale(${Math.max(0.0001, k)})`} opacity={Math.min(1, k)}>
      <rect x={-430} y={-h / 2 + 10} width={860} height={h} rx={30} fill="#000" opacity={0.35} />
      <rect x={-440} y={-h / 2} width={860} height={h} rx={30} fill="#f3eedf" />
      {Array.from({ length: items.length + 1 }, (_, i) => <line key={i} x1={-400} x2={380} y1={-h / 2 + 140 + i * 110} y2={-h / 2 + 140 + i * 110} stroke="#9ab" strokeOpacity={0.35} strokeWidth={3} />)}
      <line x1={-340} x2={-340} y1={-h / 2} y2={h / 2} stroke="#e57" strokeOpacity={0.5} strokeWidth={3} />
      <text x={-300} y={-h / 2 + 92} fontFamily={mono} fontWeight={700} fontSize={46} fill={R.ink} letterSpacing={6}>{title}</text>
      {items.map((it, i) => { const on = t > a + 0.35 + i * 0.3, kk = ease((t - a - 0.35 - i * 0.3) / 0.25);
        return <g key={i} transform={`translate(0 ${-h / 2 + 200 + i * 110})`}>
          <rect x={-400} y={-38} width={52} height={52} rx={8} fill="none" stroke={R.ink} strokeWidth={5} />
          {on ? <path d="M-392 -12 l16 18 l30 -40" fill="none" stroke={accent} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - kk)} /> : null}
          <text x={-310} y={4} fontFamily={fontFamily} fontWeight={900} fontSize={Math.min(46, Math.floor(1300 / Math.max(10, it.length)))} fill={R.ink}>{it}</text>
        </g>; })}
    </g>
  );
};

// эндкард: верхняя строка, вопрос-название следующей части (последняя строка красным), вопрос в комментарии
export const EndCard: React.FC<{ from: number; top: string; title: string; q: string }> = ({ from, top, title, q }) => {
  const t = useCurrentFrame() / FPS;
  if (t < from) return null;
  const k = ease((t - from) / 0.5), lines = title.split("|");
  return (
    <g opacity={k}>
      <rect width={RW} height={RH} fill="#05070f" />
      <text x={540} y={640} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={R.grey} letterSpacing={8}>{top}</text>
      {lines.map((ln, i) => <text key={i} x={540} y={800 + i * 120} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={Math.min(104, Math.floor(1700 / Math.max(8, ln.length)))} fill={i === lines.length - 1 ? R.red : R.white}>{ln}</text>)}
      {q.split("|").map((ln, i) => <text key={i} x={540} y={800 + lines.length * 120 + 80 + i * 60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={R.gold}>{ln}</text>)}
      <g transform="translate(540 1400)"><rect x={-360} y={-56} width={720} height={112} rx={56} fill={R.red} /><text y={18} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill={R.white}>ПОДПИШИСЬ · НЕ ПРОПУСТИ</text></g>
    </g>
  );
};

// плашка «ЧАСТЬ N · НАЗВАНИЕ» на первых секундах
export const PartTag: React.FC<{ part: number; series: string }> = ({ part, series }) => {
  const t = useCurrentFrame() / FPS; if (t > 3.2) return null;
  const k = ease(t / 0.3) * cl01((3.2 - t) / 0.4); const txt = `ЧАСТЬ ${part} · ${series}`; const w = txt.length * 23 + 70;
  return <g transform="translate(540 268)" opacity={k}><rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill={R.red} /><text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={38} fill="#fff">{txt}</text></g>;
};

const RULE_RE = /^(первое|второе|третье)$/;
// звуковой эффект: [секунда, имя файла из public/sfx, громкость]
export type Sfx = [number, string, number?];
const SFX_LEN: Record<string, number> = { whoosh: 0.8, swish: 0.3, pop: 0.3, tick: 0.1, check: 0.35, blip: 0.1, notify: 0.65, error: 0.45, hit: 1.85, thump: 0.6, riser: 2.85, static: 0.9, paper: 0.45, stamp: 0.62, creak: 1.32, heart: 1.0 };
export const SfxLayer: React.FC<{ list: Sfx[] }> = ({ list }) => <>{list.map(([s, n, v], i) =>
  <Sequence key={i} from={Math.max(0, Math.round(s * FPS))} durationInFrames={Math.ceil((SFX_LEN[n] ?? 4) * FPS) + 2} layout="none"><Audio src={staticFile(`sfx/${n}.wav`)} volume={v ?? 0.4} /></Sequence>)}</>;
// автоматические звуки по событиям серии: начало, плашки правил, чек-лист, проезды камеры, смены абзаца, «красные» слова, финал
export const autoSfx = (cfg: SerCfg, ruleAt: { a: number }[], refrain: { a: number }, endAt: number): Sfx[] => {
  const { fin } = cfg, out: Sfx[] = [[0, "hit", 0.55], [0.05, "swish", 0.3]];
  ruleAt.slice(0, 3).forEach((r) => { out.push([r.a - 0.12, "whoosh", 0.4], [r.a + 0.08, "pop", 0.5]); });
  if (refrain.a > 0) { out.push([refrain.a - 0.1, "whoosh", 0.4]); cfg.rules.forEach((_, i) => out.push([refrain.a + 0.35 + i * 0.3, "check", 0.45])); }
  cfg.keys.forEach((k, i) => { if (!i) return; const p = cfg.keys[i - 1], d = Math.hypot(k[1] - p[1], k[2] - p[2]) * Math.max(k[3], p[3]), z = Math.max(k[3] / p[3], p[3] / k[3]);
    if (d > 260 || z > 1.3) out.push([k[0] - 0.08, "swish", Math.min(0.4, 0.22 + d / 4000)]); });
  fin.P.forEach((p, i) => { if (i) out.push([p.s - 0.1, "swish", 0.22]); });
  const red = cfg.acc.filter(([, c]) => c === R.red).map(([re]) => re); let last = -9;
  fin.WD.forEach((w) => { const c = fin.cl(w.t).toLowerCase(); if (w.s - last > 2.2 && red.some((re) => re.test(c))) { out.push([w.s, "thump", 0.32]); last = w.s; } });
  out.push([endAt - 2.75, "riser", 0.35], [endAt - 0.05, "hit", 0.75]);
  return out;
};
// убираем дубли: тот же (или однотипный вжух) ближе 0.25 с
const swishy = (n: string) => n === "swish" || n === "whoosh";
export const dedupe = (l: Sfx[]) => { const o: Sfx[] = [];
  for (const e of [...l].sort((a, b) => a[0] - b[0])) { if (o.some((x) => (x[1] === e[1] || (swishy(x[1]) && swishy(e[1]))) && Math.abs(x[0] - e[0]) < 0.25)) continue; o.push(e); }
  return o; };
export type SerCfg = {
  fin: Fin; voice: string; music: string; part: number; series: string;
  keys: CamKey[]; World: React.FC; Overlays: React.FC; Hud: React.FC<{ pi: number }>;
  rules: string[]; listTitle: string; refrain: RegExp; end: { top: string; title: string; q: string }; acc: Acc; bg?: string;
  sfx?: Sfx[]; amb?: string;
};
export const makeSer = (cfg: SerCfg) => {
  const { fin } = cfg;
  const endAt = fin.P[fin.P.length - 1].e + 0.5;
  const Subs = makeSubs2(fin, endAt, cfg.acc);
  // начала правил и рефрен — по словам озвучки
  const ruleAt: { a: number; b: number }[] = [];
  let refrain = { a: -1, b: -1 };
  fin.WD.forEach((w, i) => {
    const c = fin.cl(w.t).toLowerCase();
    if (RULE_RE.test(c) && /\.$/.test(w.t.trim())) {
      const pi = fin.P.findIndex((p) => w.s >= p.s - 0.05 && w.s <= p.e + 0.05);
      if (pi >= 0 && Math.abs(fin.P[pi].s - w.s) < 0.6) ruleAt.push({ a: w.s - 0.05, b: fin.P[pi].e });
    }
    if (c === "всё" || c === "все") { const nx = fin.WD[i + 1], nn = fin.WD[i + 2];
      if (nx && fin.cl(nx.t).toLowerCase() === "по" && nn && cfg.refrain.test(fin.cl(nn.t).toLowerCase())) {
        const pi = fin.P.findIndex((p) => w.s >= p.s - 0.05 && w.s <= p.e + 0.05);
        refrain = { a: w.s - 0.1, b: pi >= 0 ? fin.P[pi].e + 0.2 : w.e + 1.5 };
      } }
  });
  const sfx = dedupe([...autoSfx(cfg, ruleAt, refrain, endAt), ...(cfg.sfx ?? [])]);
  // музыка тише под речью и громче в паузах
  const speaking = (t: number) => fin.WD.some((w) => t > w.s - 0.15 && t < w.e + 0.2);
  const Ep: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    let pi = 0; while (pi + 1 < fin.P.length && t >= fin.P[pi + 1].s - 0.25) pi++;
    const W = cfg.World, O = cfg.Overlays, H = cfg.Hud;
    return (
      <AbsoluteFill style={{ backgroundColor: cfg.bg ?? R.night }}>
        <svg width={RW} height={RH} viewBox={`0 0 ${RW} ${RH}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <TCtx.Provider value={{ t, lt: t }}>
            <RCam keys={cfg.keys}><W /></RCam>
            <defs><linearGradient id="sfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></linearGradient>
              <linearGradient id="stopfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.55} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
            <rect x={0} y={1380} width={RW} height={540} fill="url(#sfade)" />
            <rect x={0} y={0} width={RW} height={330} fill="url(#stopfade)" />
            <O />
            {ruleAt.slice(0, 3).map((r, i) => cfg.rules[i] ? <Rule key={i} n={i + 1} text={cfg.rules[i]} a={r.a} b={r.b} /> : null)}
            {refrain.a > 0 ? <CheckList a={refrain.a} b={refrain.b} title={cfg.listTitle} items={cfg.rules} /> : null}
            {t < endAt ? <H pi={pi} /> : null}
            <PartTag part={cfg.part} series={cfg.series} />
          </TCtx.Provider>
          <Vignette />
          <Grain />
          <EndCard from={endAt} {...cfg.end} />
        </svg>
        <Subs />
        <Audio src={staticFile(cfg.voice)} />
        <Audio src={staticFile(cfg.music)} volume={(f) => (speaking(f / FPS) ? 0.07 : 0.13)} loop />
        {cfg.amb ? <Audio src={staticFile(`sfx/${cfg.amb}.wav`)} volume={(f) => Math.min(1, f / 15) * 0.2} loop /> : null}
        <SfxLayer list={sfx} />
      </AbsoluteFill>
    );
  };
  return Ep;
};

// шапка-отсчёт: крупная строка + пилюля с ресурсом
export const SerHud: React.FC<{ top: string; left: string; right: string; lc?: string; rc?: string }> = ({ top, left, right, lc = R.red, rc = R.green }) => (
  <g>
    <text x={540} y={92} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill="#c9d6e2" letterSpacing={6}>{top}</text>
    <g transform="translate(540 160)">
      <rect x={-440} y={-40} width={880} height={80} rx={40} fill="#000" opacity={0.55} stroke="#2c3352" strokeWidth={3} />
      <text x={-220} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={Math.min(38, Math.floor(700 / Math.max(10, left.length)))} fill={lc}>{left}</text>
      <line x1={0} y1={-26} x2={0} y2={26} stroke="#2c3352" strokeWidth={3} />
      <text x={220} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={Math.min(38, Math.floor(700 / Math.max(10, right.length)))} fill={rc}>{right}</text>
    </g>
  </g>
);
