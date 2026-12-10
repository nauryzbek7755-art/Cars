// Каркас серии «Иваныч. 20 дней»: мир-город с камерой, шапка (день, долг, заработано), субтитры по одному слову, эндкард.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, ease, fontFamily, TCtx, makeTime } from "./lib";
import { safeAt } from "./kit2";
import { RW, RH, GY, R, RCam, CitySky, Ground, Lamp, Mall, Room, Metro, PickupPoint, Warehouse, RHud, CamKey } from "./rkit";
import { hash } from "./lib";
import { makeSubs2 } from "./Subs2";
const Vignette: React.FC<{ o?: number }> = ({ o = 0.5 }) => (<g pointerEvents="none"><defs><radialGradient id="rvg" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={o} /></radialGradient></defs><rect width={1080} height={1920} fill="url(#rvg)" /></g>);
const Grain: React.FC = () => { const f = useCurrentFrame(); return <g pointerEvents="none" opacity={0.05}>{Array.from({ length: 160 }, (_, i) => <rect key={i} x={hash(i + f * 13) * 1080} y={hash(i * 3 + f * 7) * 1920} width={2} height={2} fill="#fff" />)}</g>; };

type Tw = { t: string; s: number; e: number };
export type Fin = { P: { s: number; e: number }[]; WD: Tw[]; total: number; at: (i: number, re: RegExp, frac?: number, n?: number) => number; ps: (i: number) => number; pe: (i: number) => number; cl: (t: string) => string };
export const finTime = (paras: unknown, words: unknown): Fin => {
  const P = paras as { s: number; e: number }[], WD = words as Tw[];
  const total = Math.round((P[P.length - 1].e + 4.2) * FPS);
  const tm = makeTime(P, WD, total);
  return { P, WD, total, at: safeAt(tm.at, P), ps: (i) => (i === 0 ? 0 : P[i].s - 0.25), pe: (i) => P[i].e, cl: tm.cl };
};

// ---------------------------------------------------------------- субтитры: одно слово, числительные → цифры
const NUM: Record<string, number> = {
  ноль: 0, один: 1, одна: 1, одно: 1, два: 2, две: 2, двух: 2, три: 3, трёх: 3, трех: 3, четыре: 4, четырёх: 4, четырех: 4, пять: 5, пяти: 5, шесть: 6, шести: 6, семь: 7, семи: 7, восемь: 8, восьми: 8, девять: 9, девяти: 9,
  десять: 10, десяти: 10, одиннадцать: 11, одиннадцати: 11, двенадцать: 12, двенадцати: 12, тринадцать: 13, четырнадцать: 14, четырнадцати: 14, пятнадцать: 15, шестнадцать: 16, семнадцать: 17, восемнадцать: 18, восемнадцати: 18, девятнадцать: 19,
  двадцать: 20, двадцати: 20, тридцать: 30, тридцати: 30, сорок: 40, сорока: 40, пятьдесят: 50, пятидесяти: 50, шестьдесят: 60, семьдесят: 70, восемьдесят: 80, девяносто: 90,
  сто: 100, ста: 100, двести: 200, триста: 300, четыреста: 400, пятьсот: 500, шестьсот: 600, семьсот: 700, восемьсот: 800, девятьсот: 900,
};
const isThou = (w: string) => /^тысяч/.test(w);
const fmtN = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const SPELL: [RegExp, string][] = [[/^и-?пэ$/i, "ИП"], [/^бэ$/i, "Б"], [/^гэ$/i, "Г"], [/^эл$/i, "Л"], [/^джи-?пи-?эс$/i, "GPS"], [/^си-?пи-?эй$/i, "CPA"], [/^кью-?ар$/i, "QR"], [/^ай-?пи$/i, "IP"]];
type Tok = { t: string; s: number; e: number; raw: string };
export const buildToks = (WD: Tw[], cl: (t: string) => string) => {
  const out: Tok[] = [];
  const c = WD.map((w) => cl(w.t));
  for (let i = 0; i < WD.length;) {
    if (NUM[c[i]] !== undefined) {
      let j = i, acc = 0, total = 0, any = 0, half = false, thou = false;
      while (j < WD.length) {
        const w = c[j];
        if (NUM[w] !== undefined) { acc += NUM[w]; any++; j++; }
        else if (w === "с" && c[j + 1] === "половиной" && any) { half = true; j += 2; }
        else if (isThou(w) && any && !thou) { total += (acc + (half ? 0.5 : 0)) * 1000; acc = 0; half = false; thou = true; j++; }
        else break;
        if (/[.!?:;,—»]$/.test(WD[j - 1].t.trim())) break;
      }
      // одиночные единицы («одним словом», «три часа») оставляем словами
      if (any === 1 && !thou && !half && NUM[c[i]] < 10 && j === i + 1) { out.push({ t: WD[i].t, s: WD[i].s, e: WD[i].e, raw: WD[i].t }); i++; continue; }
      let v = total + acc + (half ? 0.5 : 0);
      if (half && !thou) v *= 1000;
      out.push({ t: fmtN(v), s: WD[i].s, e: WD[j - 1].e, raw: WD[j - 1].t }); i = j; continue;
    }
    let t = WD[i].t; for (const [re, d] of SPELL) if (re.test(t.replace(/[^\p{L}-]/gu, ""))) t = t.replace(/[\p{L}-]+/u, d);
    out.push({ t, s: WD[i].s, e: WD[i].e, raw: WD[i].t }); i++;
  }
  return out;
};
const ACC: [RegExp, string][] = [
  [/^(порше|рустам|рустама|рустаму|долг|холд|фрод|бан|банят|нельзя|подставных|подставное|уголовная|жалоба|фейков|назад)$/, R.red],
  [/^(ип|cpa|оффер|офферов|партнёрка|партнёрку|партнёрки|ссылке|ссылка|ссылку|выплата|выплаты|склад|склада)$/, R.gold],
  [/^(можно|чистые|живой|честность|нет)$/, R.green],
];
export const makeFinSubs = (fin: Fin, endAt: number) => {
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
    for (const [re, cc] of ACC) if (re.test(c)) { col = cc; break; }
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

// ---------------------------------------------------------------- мир-город
export const LOC = { mall: 700, room: 2300, metro: 3700, pvz: 5050, ware: 6700 };
export const City: React.FC<{ children?: React.ReactNode; roomScreen?: number }> = ({ children, roomScreen = 1 }) => (
  <g>
    <CitySky w={7600} />
    <Ground x={-1000} w={9800} />
    <Mall x={0} />
    {[100, 1350, 3000, 4400, 5800, 7600].map((x) => <Lamp key={x} x={x} />)}
    <Room x={1700} screen={roomScreen} />
    <Metro x={3100} />
    <PickupPoint x={4500} />
    <Warehouse x={5900} />
    {children}
  </g>
);

// ---------------------------------------------------------------- эндкард
const EndCard: React.FC<{ from: number; next: number; title: string; q: string }> = ({ from, next, title, q }) => {
  const t = useCurrentFrame() / FPS;
  if (t < from) return null;
  const k = ease((t - from) / 0.5);
  return (
    <g opacity={k}>
      <rect width={RW} height={RH} fill="#05070f" />
      <text x={540} y={640} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={R.grey} letterSpacing={8}>ДЕНЬ {next} ИЗ 20</text>
      {title.split("|").map((ln, i) => <text key={i} x={540} y={800 + i * 120} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={104} fill={i === title.split("|").length - 1 ? R.red : R.white}>{ln}</text>)}
      {q.split("|").map((ln, i) => <text key={i} x={540} y={1120 + i * 60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={R.gold}>{ln}</text>)}
      <g transform="translate(540 1360)"><rect x={-360} y={-56} width={720} height={112} rx={56} fill={R.red} /><text y={18} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill={R.white}>ПОДПИШИСЬ · НЕ ПРОПУСТИ</text></g>
    </g>
  );
};

// ---------------------------------------------------------------- сборка серии
export const makeFin = (cfg: { fin: Fin; voice: string; day: number; earned: (pi: number) => string; hold?: (pi: number) => boolean; keys: CamKey[]; World: React.FC; Overlays: React.FC; title: string; q: string; roomScreen?: number }) => {
  const { fin } = cfg;
  const endAt = fin.P[fin.P.length - 1].e + 0.5;
  const Subs = makeSubs2(fin, endAt, ACC);
  const Ep: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    let pi = 0; while (pi + 1 < fin.P.length && t >= fin.P[pi + 1].s - 0.25) pi++;
    const W = cfg.World, O = cfg.Overlays;
    return (
      <AbsoluteFill style={{ backgroundColor: R.night }}>
        <svg width={RW} height={RH} viewBox={`0 0 ${RW} ${RH}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <TCtx.Provider value={{ t, lt: t }}>
            <RCam keys={cfg.keys}><City roomScreen={cfg.roomScreen}><W /></City></RCam>
            <rect x={0} y={1380} width={RW} height={540} fill="url(#rfade)" />
            <defs><linearGradient id="rfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></linearGradient></defs>
            <O />
            {t < endAt ? <RHud day={cfg.day} earned={cfg.earned(pi)} hold={cfg.hold ? cfg.hold(pi) : false} /> : null}
          </TCtx.Provider>
          <Vignette o={0.5} />
          <Grain />
          <EndCard from={endAt} next={cfg.day + 1} title={cfg.title} q={cfg.q} />
        </svg>
        <Subs />
        <Audio src={staticFile(cfg.voice)} />
        <Audio src={staticFile("rmusic.wav")} volume={0.08} loop />
      </AbsoluteFill>
    );
  };
  return Ep;
};
export { GY, R, LOC as L };
