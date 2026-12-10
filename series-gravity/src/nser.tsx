// «Ниша» — общее для серий: цвета субтитров, поиск времени слова, настоящие звуки (CC0 mp3), камера-ключи.
import React from "react";
import { Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, ease } from "./lib";
import { R } from "./rkit";
import { Fin } from "./RFin";
import { Acc } from "./SShell";

export const NACC: Acc = [
  [/^(хромой|хромого|бандит|глухо|шарк|шрам|пусто|грач|грача|сзади|вторая|кожей|четырнадцать|плечом|где)$/, R.red],
  [/^(пачки|пачек|пачками|деньги|денег|деньгами|ниша|нишу|нише|ниши|ключ|ключе|тетрадь|тетрадку|газету|газета|газеты|сумку|сумка|сумкой|телевизор|рассрочку|рассрочка|сорок|ячейка|ячейке|ячеек|ячейку)$/, R.gold],
  [/^(правду|выдыхает)$/, R.green],
];
export const useTs = () => useCurrentFrame() / FPS;
export const k01 = (t: number, a: number, d = 0.4) => ease((t - a) / d);
export const cl01 = (k: number) => Math.max(0, Math.min(1, k));
// время n-го вхождения слова (по регулярке), с опорой на «не раньше from»
export const wordFinder = (F: Fin) => (re: RegExp, n = 0, from = 0) => {
  let k = 0; for (const w of F.WD) { if (w.s < from) continue; if (re.test(F.cl(w.t).toLowerCase().replace(/ё/g, "е"))) { if (k === n) return w.s; k++; } }
  console.warn("нет слова", re); return from;
};
export type CK = [number, number, number, number][];
// настоящие записи из public/sfx_real (mp3)
export type RSfx = [number, string, number];
export const RealSfx: React.FC<{ list: RSfx[] }> = ({ list }) => <>{list.map(([s, n, v], i) =>
  <Sequence key={i} from={Math.max(0, Math.round(s * FPS))} durationInFrames={Math.round(6 * FPS)} layout="none"><Audio src={staticFile(`sfx_real/${n}.mp3`)} volume={v} /></Sequence>)}</>;
export { R };
// склейка «девяносто восьмого» → «1998» для субтитров (тайминг — от первого слова до конца второго)
type Wd = { t: string; s: number; e: number };
export const fixW = (words: unknown, rules: [RegExp, RegExp, string][]) => {
  const w = (words as Wd[]).map((x) => ({ ...x })), out: Wd[] = [];
  for (let i = 0; i < w.length; i++) {
    const r = rules.find(([a, b]) => w[i + 1] && a.test(w[i].t.toLowerCase()) && b.test(w[i + 1].t.toLowerCase()));
    if (r) { const tail = (w[i + 1].t.match(/[^\p{L}\p{N}]+$/u) || [""])[0]; out.push({ t: r[2] + tail, s: w[i].s, e: w[i + 1].e }); i++; } else out.push(w[i]);
  }
  return out;
};
export const YEARS: [RegExp, RegExp, string][] = [[/^девяносто/, /^первого/, "1991"], [/^девяносто/, /^восьмого/, "1998"], [/^девяносто/, /^девятом/, "1999"]];
// плавная смена жеста: pose действует на отрезке [a,b], вход и выход сглажены; пересечения дают переход поза→поза
type XY = [number, number];
export const RL: XY = [-84, -234], RR: XY = [84, -234], HL: XY = [-104, -234], HR: XY = [104, -234];
export const arm = (t: number, rest: XY, ...segs: [number, number, XY][]): XY => { let x = rest[0], y = rest[1];
  for (const [a, b, p] of segs) { const k = ease((t - a) / 0.3) * (1 - ease((t - b) / 0.3)); x += (p[0] - rest[0]) * k; y += (p[1] - rest[1]) * k; }
  return [x, y]; };
export const pulse = (t: number, a: number, b: number) => ease((t - a) / 0.3) * (1 - ease((t - b) / 0.3));
