// Общая сборка для 20 серий (Гравитация, Океаны, Без сна, 2652): эпизод из списка битов, карточка правила, карточка выбора, без эндкарда.
import React from "react";
import { finTime } from "./RFin";
import { ease, fontFamily, FPS } from "./lib";
import { makeH } from "./HShell";
import { Sfx, Acc } from "./SShell";
import { O } from "./hd";
import { useTs, cl01, wordFinder, RealSfx, RSfx, R } from "./nser";
import { fixP } from "./gser";

export type Beat = [number, React.FC, string, number, number, number, number, number?, number?];
export type EpCfg = {
  words: unknown; paras: unknown; voice: string; part: number; series: string; music?: string; fix?: [string, string][]; acc?: Acc;
  build: (h: { w: (s: string, n?: number) => number; p: (i: number) => number; end: number; P: { s: number; e: number }[] }) => {
    beats: Beat[]; hud: (t: number) => string; rules?: [number, number, string][]; choice?: [string, string, number][]; hits?: Sfx[]; real?: RSfx[];
  };
};
// шрифт строки карточки: 54 px, но строка всегда влезает в 880 px ширины (Montserrat Black ≈ 0,66 em на знак)
const fit = (s: string) => Math.min(s.length > 22 ? 46 : 54, Math.floor(880 / (s.length * 0.66)));
export const mkEp = (c: EpCfg) => {
  const F = finTime(c.paras, c.fix ? fixP(c.words, c.fix) : c.words), P = F.P, wf = wordFinder(F);
  const w = (s: string, n = 0) => { const r = wf(new RegExp("^" + s), n); if (r === 0) throw new Error("нет слова: " + c.voice + " " + s + " " + n); return r; }, p = (i: number) => P[i].s - 0.15, end = P[P.length - 1].e + 0.6;
  const b = c.build({ w, p, end, P });
  const beats = b.beats.slice().sort((x, y) => x[0] - y[0]);
  // Камера: второй ключ сразу после начала бита — camAt ведёт из первого во второй за move = длина бита (ключ в конце бита оставлял кадр неподвижным).
  const scenes = beats.map(([a, El, bg, x, y, z0, z1, x1, y1], i) => { const e = i + 1 < beats.length ? beats[i + 1][0] : end + 0.5; return { a, b: e, El, bg, keys: [[a, x, y, z0], [a + 0.001, x1 ?? x, y1 ?? y, z1]] as [number, number, number, number][], move: Math.max(1.2, e - a), whip: 0.08 }; });
  const Cards: React.FC = () => { const t = useTs();
    return <g>{(b.rules ?? []).map(([a, e, txt], i) => { if (t < a || t > e + 0.3) return null; const k = ease((t - a) / 0.3) * cl01((e + 0.3 - t) / 0.3), [l1, l2] = txt.split("|"); return <g key={i} transform="translate(540 1690)" opacity={k}><rect x={-470} y={-100} width={940} height={200} rx={20} fill="#14161d" stroke="#ffc933" strokeWidth={5} /><text y={l2 ? -14 : 18} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={fit(l1)} fill="#f4f6fb">{l1}</text>{l2 ? <text y={56} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={fit(l2)} fill="#ffc933">{l2}</text> : null}</g>; })}
      {b.choice && t > b.choice[0][2] - 0.2 ? <g transform="translate(540 1690)" opacity={cl01((t - b.choice[0][2] + 0.2) / 0.3)}>{b.choice.map(([n, col, at], i) => { const W = 960 / b.choice!.length; return <g key={n} transform={`translate(${(i - (b.choice!.length - 1) / 2) * W} 0)`} opacity={t > at - 0.1 ? 1 : 0.25}><rect x={-W / 2 + 8} y={-78} width={W - 16} height={156} rx={16} fill="#14161d" stroke={col} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={n.length > 9 ? 32 : 38} fill={col}>{n}</text></g>; })}</g> : null}</g>;
  };
  const real = b.real ?? [];
  const Extra: React.FC = () => <RealSfx list={real} />;
  const Comp = makeH({ fin: F, voice: c.voice, music: c.music ?? "rmusic.wav", part: c.part, series: c.series, scenes, cards: Cards, acc: c.acc ?? [[/^(нет|смерть|умрут|убить|кровь|страшное)$/, R.red]], sfx: [[0, "boom2", 0.45], ...(b.hits ?? [])], extra: Extra, hud: b.hud, rules: [] });
  return { Comp, total: Math.round((P[P.length - 1].e + 0.35) * FPS) };
};
// парящий предмет/человек
export const Fl: React.FC<{ x: number; y: number; r?: number; s?: number; children: React.ReactNode; t: number; sp?: number; ph?: number }> = ({ x, y, r = 0, s = 1, children, t, sp = 1, ph = 0 }) => <g transform={`translate(${x + Math.sin(t * 0.6 * sp + ph) * 14} ${y + Math.cos(t * 0.5 * sp + ph) * 12}) rotate(${r + Math.sin(t * 0.4 * sp + ph) * 7}) scale(${s})`}>{children}</g>;
export const Bg: React.FC<{ c: string }> = ({ c }) => <rect x={-3000} y={-3000} width={6000} height={6000} fill={c} />;
export const Big: React.FC<{ txt: string; y?: number; c?: string; size?: number }> = ({ txt, y = 0, c = "#f4f6fb", size = 110 }) => <text x={0} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={c} stroke={O} strokeWidth={7} paintOrder="stroke">{txt}</text>;
