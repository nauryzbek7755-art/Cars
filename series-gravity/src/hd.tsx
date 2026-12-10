// HD-набор: всё с тёмным контуром, тень вторым плоским тоном, много мелких деталей.
// Единицы — пиксели мира при z=1. y растёт вниз, у предметов (x,y) — середина низа, если не сказано иначе.
import React from "react";
import { useCurrentFrame } from "remotion";
import { hash, fontFamily } from "./lib";
import { mono } from "./rkit";

export const O = "#1c1a22";                       // контур
export const SW = 4;                              // базовая толщина контура
// короткая запись #fff раскрывается в #ffffff: без этого parseInt("fff") давал синий оттенок у белых и серых предметов
const sh = (hex: string, k: number) => { const h = hex.slice(1), n = parseInt(h.length === 3 ? h.split("").map((d) => d + d).join("") : h.slice(0, 6), 16); const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k))));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`; };
export const dark = (c: string, k = 0.78) => sh(c, k);
export const light = (c: string, k = 1.18) => sh(c, k);
const cl01 = (k: number) => Math.max(0, Math.min(1, k));

// ---------------------------------------------------------------- примитивы
// прямоугольник с контуром, тенью справа/снизу и бликом сверху
export const Bx: React.FC<{ x: number; y: number; w: number; h: number; c: string; r?: number; shade?: "r" | "b" | "none"; sw?: number; hl?: boolean; o?: number }> = ({ x, y, w, h, c, r = 4, shade = "r", sw = SW, hl = true, o = 1 }) => {
  const id = `bx${Math.round(x)}_${Math.round(y)}_${Math.round(w)}_${Math.round(h)}`;
  return <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />
    {shade !== "none" ? <><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath>
      <g clipPath={`url(#${id})`}>{shade === "r" ? <rect x={x + w * 0.72} y={y} width={w} height={h} fill={dark(c)} /> : <rect x={x} y={y + h * 0.74} width={w} height={h} fill={dark(c)} />}
        {hl ? <rect x={x} y={y} width={w} height={Math.min(6, h * 0.12)} fill={light(c, 1.25)} opacity={0.7} /> : null}</g></> : null}
    <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke={O} strokeWidth={sw} />
  </g>;
};
export const Ln: React.FC<{ d: string; w?: number; c?: string; o?: number }> = ({ d, w = SW, c = O, o = 1 }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
export const Pth: React.FC<{ d: string; c: string; sw?: number; o?: number }> = ({ d, c, sw = SW, o = 1 }) => <path d={d} fill={c} stroke={O} strokeWidth={sw} strokeLinejoin="round" opacity={o} />;
export const Ci: React.FC<{ x: number; y: number; r: number; c: string; sw?: number }> = ({ x, y, r, c, sw = SW }) => <circle cx={x} cy={y} r={r} fill={c} stroke={O} strokeWidth={sw} />;
export const Soft: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => {
  const id = `sf${Math.round(x)}_${Math.round(y)}_${Math.round(r)}_${c.slice(1)}`;
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};
// текстура: панельные швы, кирпич, плитка, обои
export const Seams: React.FC<{ x: number; y: number; w: number; h: number; dx: number; dy: number; c?: string; o?: number }> = ({ x, y, w, h, dx, dy, c = O, o = 0.18 }) => (
  <g opacity={o} stroke={c} strokeWidth={3}>{Array.from({ length: Math.floor(w / dx) }, (_, i) => <line key={i} x1={x + (i + 1) * dx} y1={y} x2={x + (i + 1) * dx} y2={y + h} />)}
    {Array.from({ length: Math.floor(h / dy) }, (_, i) => <line key={`h${i}`} x1={x} y1={y + (i + 1) * dy} x2={x + w} y2={y + (i + 1) * dy} />)}</g>
);
export const Bricks: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => {
  const rows = Math.floor(h / 26), id = `br${Math.round(x)}_${Math.round(y)}`;
  return <g><rect x={x} y={y} width={w} height={h} fill={c} /><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>{Array.from({ length: rows }, (_, r) => Array.from({ length: Math.ceil(w / 64) + 1 }, (_, i) => { const bx = x + i * 64 - (r % 2) * 32, v = hash(r * 97 + i * 13);
      return <rect key={`${r}_${i}`} x={bx + 2} y={y + r * 26 + 2} width={60} height={22} rx={2} fill={v < 0.3 ? dark(c, 0.88) : v > 0.85 ? light(c, 1.08) : c} stroke={dark(c, 0.62)} strokeWidth={2} />; }))}</g></g>;
};
export const Wallpaper: React.FC<{ x: number; y: number; w: number; h: number; c: string; p?: string }> = ({ x, y, w, h, c, p }) => {
  const id = `wp${Math.round(x)}_${Math.round(y)}`, pc = p ?? dark(c, 0.9);
  return <g><rect x={x} y={y} width={w} height={h} fill={c} /><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>{Array.from({ length: Math.ceil(w / 70) + 1 }, (_, i) => <g key={i}><rect x={x + i * 70} y={y} width={22} height={h} fill={pc} opacity={0.45} />
      {Array.from({ length: Math.ceil(h / 70) }, (_, j) => <path key={j} d={`M${x + i * 70 + 46} ${y + j * 70 + 20} l8 12 l-8 12 l-8 -12Z`} fill={pc} opacity={0.7} />)}</g>)}</g></g>;
};
export const TilesW: React.FC<{ x: number; y: number; w: number; h: number; c: string; s?: number }> = ({ x, y, w, h, c, s = 44 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} />{Array.from({ length: Math.ceil(h / s) }, (_, r) => Array.from({ length: Math.ceil(w / s) }, (_, i) => hash(r * 31 + i * 7) > 0.86 ? <rect key={`${r}${i}`} x={x + i * s} y={y + r * s} width={s} height={s} fill={light(c, 1.06)} /> : null))}
    <Seams x={x} y={y} w={w} h={h} dx={s} dy={s} c={dark(c, 0.6)} o={0.6} /></g>
);
// паркет / ламинат
export const Floor: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} />{Array.from({ length: Math.ceil(h / 22) }, (_, r) => <g key={r}><line x1={x} x2={x + w} y1={y + r * 22} y2={y + r * 22} stroke={dark(c, 0.7)} strokeWidth={2} />
    {Array.from({ length: Math.ceil(w / 160) + 1 }, (_, i) => <line key={i} x1={x + i * 160 - (r % 3) * 50} x2={x + i * 160 - (r % 3) * 50} y1={y + r * 22} y2={y + r * 22 + 22} stroke={dark(c, 0.7)} strokeWidth={2} />)}</g>)}
    <rect x={x} y={y} width={w} height={6} fill={O} opacity={0.5} /></g>
);
export const Plinth: React.FC<{ x: number; y: number; w: number; c?: string }> = ({ x, y, w, c = "#e9e2d2" }) => <Bx x={x} y={y - 16} w={w} h={16} c={c} r={0} sw={3} shade="b" />;

// ---------------------------------------------------------------- окна и двери
// окно с рамой, форточкой, подоконником; inside — что видно снаружи/изнутри (небо, город), lit — свет в комнате вечером
export const Win: React.FC<{ x: number; y: number; w: number; h: number; frame?: string; glass?: string; sill?: boolean; curtains?: string; lit?: number; inside?: React.ReactNode; blind?: number; cross?: boolean; reflect?: boolean }> = ({ x, y, w, h, frame = "#eef0f2", glass = "#9fc0d8", sill = true, curtains, lit = 0, inside, blind = 0, cross = true, reflect = true }) => {
  const id = `wn${Math.round(x)}_${Math.round(y)}_${Math.round(w)}`, f = 12;
  return <g>
    <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill={O} rx={4} />
    <rect x={x} y={y} width={w} height={h} fill={frame} />
    <clipPath id={id}><rect x={x + f} y={y + f} width={w - 2 * f} height={h - 2 * f} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={x} y={y} width={w} height={h} fill={lit > 0 ? "#ffd98a" : glass} />
      {lit > 0 ? <rect x={x} y={y} width={w} height={h} fill={glass} opacity={1 - lit} /> : null}
      {inside}
      {blind > 0 ? <g>{Array.from({ length: Math.ceil((h * blind) / 14) }, (_, i) => <rect key={i} x={x} y={y + i * 14} width={w} height={11} fill="#e6dcc6" stroke={O} strokeWidth={1.5} />)}</g> : null}
      {reflect ? <path d={`M${x + w * 0.18} ${y + h} L${x + w * 0.52} ${y} L${x + w * 0.66} ${y} L${x + w * 0.32} ${y + h}Z`} fill="#fff" opacity={0.16} /> : null}
    </g>
    {cross ? <><rect x={x + w / 2 - 5} y={y} width={10} height={h} fill={frame} stroke={O} strokeWidth={2} /><rect x={x} y={y + h * 0.34 - 5} width={w / 2} height={10} fill={frame} stroke={O} strokeWidth={2} /></> : null}
    <rect x={x + f} y={y + f} width={w - 2 * f} height={h - 2 * f} fill="none" stroke={O} strokeWidth={2.5} />
    <rect x={x + w / 2 + 12} y={y + h / 2 - 14} width={7} height={26} rx={3} fill="#cfd3d8" stroke={O} strokeWidth={2} />
    {sill ? <Bx x={x - 22} y={y + h + 4} w={w + 44} h={16} c="#f2f2ee" r={3} sw={3} shade="b" /> : null}
    {curtains ? <g>{[0, 1].map((s) => { const cx = s ? x + w + 8 : x - 8, dir = s ? 1 : -1;
      return <g key={s}><path d={`M${cx - dir * 46} ${y - 30} L${cx + dir * 8} ${y - 30} Q${cx + dir * 20} ${y + h * 0.5} ${cx + dir * 4} ${y + h + 60} L${cx - dir * 58} ${y + h + 60} Q${cx - dir * 40} ${y + h * 0.5} ${cx - dir * 46} ${y - 30}Z`} fill={curtains} stroke={O} strokeWidth={3} />
        {[0.3, 0.6].map((k) => <Ln key={k} d={`M${cx - dir * 46 * k - dir * 6} ${y - 20} Q${cx - dir * 46 * k + dir * 4} ${y + h * 0.5} ${cx - dir * 46 * k - dir * 8} ${y + h + 50}`} w={2.5} c={dark(curtains, 0.7)} />)}</g>; })}
      <rect x={x - 70} y={y - 40} width={w + 140} height={10} rx={5} fill="#8a7a66" stroke={O} strokeWidth={3} /></g> : null}
  </g>;
};
// дверь: филёнки, ручка, глазок, номер; open 0..1 — приоткрыта (тёмная щель + полотно поворачивается)
export const Door: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; n?: string; open?: number; glow?: string; hinge?: "l" | "r"; frame?: string; hole?: boolean }> = ({ x, y, w = 190, h = 400, c = "#7a5236", n, open = 0, glow, hinge = "l", frame = "#5a4a3e", hole }) => {
  const dir = hinge === "l" ? 1 : -1, hx = hinge === "l" ? x - w / 2 : x + w / 2, ww = w * (1 - 0.55 * open);
  return <g>
    {hole ? <path d={`M${x - w / 2 - 18} ${y} V${y - h - 18} H${x + w / 2 + 18} V${y} H${x + w / 2} V${y - h} H${x - w / 2} V${y}Z`} fill={frame} stroke={O} strokeWidth={SW} />
      : <><rect x={x - w / 2 - 18} y={y - h - 18} width={w + 36} height={h + 18} fill={frame} stroke={O} strokeWidth={SW} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={glow ? "#0c1410" : "#120f0e"} />
      {glow && open > 0 ? <rect x={x - w / 2} y={y - h} width={w} height={h} fill={glow} opacity={0.35 * open} /> : null}</>}
    <g transform={`translate(${hx} 0)`}>
      <path d={`M0 ${y - h} L${dir * ww} ${y - h - 10 * open} L${dir * ww} ${y + 6 * open} L0 ${y}Z`} fill={c} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
      {[0.08, 0.55].map((k, i) => <path key={i} d={`M${dir * ww * 0.16} ${y - h + h * k + 10} L${dir * ww * 0.84} ${y - h + h * k + 10 - 2 * open} L${dir * ww * 0.84} ${y - h + h * (k + (i ? 0.37 : 0.38))} L${dir * ww * 0.16} ${y - h + h * (k + (i ? 0.37 : 0.38))}Z`} fill={dark(c, 0.86)} stroke={O} strokeWidth={2.5} />)}
      <rect x={dir > 0 ? ww * 0.8 - 6 : -ww * 0.8 - 22} y={y - h * 0.52} width={28} height={10} rx={5} fill="#d9c38a" stroke={O} strokeWidth={2.5} />
      <circle cx={dir * ww * 0.82} cy={y - h * 0.47} r={6} fill="#2a2420" stroke="#d9c38a" strokeWidth={2} />
      <circle cx={dir * ww * 0.5} cy={y - h * 0.78} r={7} fill="#c9ccd2" stroke={O} strokeWidth={2.5} />
      {n ? <g transform={`translate(${dir * ww * 0.5} ${y - h * 0.68})`}><rect x={-30} y={-16} width={60} height={30} rx={5} fill="#d9c38a" stroke={O} strokeWidth={2.5} /><text y={8} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={20} fill={O}>{n}</text></g> : null}
    </g>
    {glow && open > 0 ? <path d={`M${x - dir * w / 2 + dir * ww} ${y - h} L${x - dir * w / 2 + dir * ww + dir * 220 * open} ${y - h + 40} L${x - dir * w / 2 + dir * ww + dir * 300 * open} ${y + 40} L${x - dir * w / 2 + dir * ww} ${y}Z`} fill={glow} opacity={0.12 * open} /> : null}
    <rect x={x - w / 2 - 40} y={y} width={w + 80} height={10} fill="#3a3430" stroke={O} strokeWidth={3} />
  </g>;
};

// ---------------------------------------------------------------- мебель и предметы
export const Fridge: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Bx x={-75} y={-420} w={150} h={420} c="#e9ecef" r={14} />
    <Ln d="M-75 -270 H75" w={3} /><Bx x={48} y={-400} w={10} h={90} c="#b9bfc6" r={4} sw={2.5} /><Bx x={48} y={-250} w={10} h={110} c="#b9bfc6" r={4} sw={2.5} />
    {[[-40, -360, "#e45b4b"], [-10, -330, "#f2b13b"], [-46, -220, "#4a8fd6"], [10, -200, "#5bb36a"]].map(([mx, my, mc], i) => <Bx key={i} x={mx as number} y={my as number} w={22} h={22} c={mc as string} r={5} sw={2} shade="none" />)}
    <g transform="rotate(-4 -10 -170)"><Bx x={-48} y={-180} w={70} h={86} c="#fbf7ea" r={2} sw={2} shade="none" />{[0, 1, 2, 3].map((i) => <Ln key={i} d={`M-40 ${-164 + i * 16} h${40 + (i % 2) * 12}`} w={2.5} c="#5a6a8a" />)}</g>
    <rect x={-70} y={-12} width={140} height={10} fill={O} opacity={0.6} />
  </g>
);
export const Table: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string }> = ({ x, y, w = 320, h = 200, c = "#a0714a" }) => (
  <g>
    <Bx x={x - w / 2 + 16} y={y - h + 18} w={16} h={h - 18} c={dark(c, 0.85)} r={2} sw={3} />
    <Bx x={x + w / 2 - 32} y={y - h + 18} w={16} h={h - 18} c={dark(c, 0.85)} r={2} sw={3} />
    <Bx x={x - w / 2} y={y - h} w={w} h={20} c={c} r={4} shade="b" />
    <Bx x={x - w / 2 + 34} y={y - h + 20} w={w - 68} h={26} c={dark(c, 0.9)} r={2} sw={3} shade="none" />
    <Ci x={x} y={y - h + 33} r={4} c="#d9c38a" sw={2} />
  </g>
);
export const Chair: React.FC<{ x: number; y: number; flip?: boolean; c?: string }> = ({ x, y, flip, c = "#8a5a3a" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <Bx x={-50} y={-280} w={14} h={280} c={dark(c)} r={3} sw={3} /><Bx x={36} y={-130} w={14} h={130} c={dark(c)} r={3} sw={3} />
    <Bx x={-56} y={-140} w={112} h={18} c={c} r={4} shade="b" />
    {[0, 1, 2].map((i) => <Bx key={i} x={-50} y={-270 + i * 40} w={14} h={24} c={c} r={3} sw={2.5} shade="none" />)}
  </g>
);
export const Shelf: React.FC<{ x: number; y: number; w: number; c?: string; children?: React.ReactNode }> = ({ x, y, w, c = "#9a6e48", children }) => (
  <g>{children}<Bx x={x} y={y} w={w} h={14} c={c} r={2} sw={3} shade="b" />
    <Pth d={`M${x + 16} ${y + 14} l0 26 l26 -26Z`} c={dark(c)} sw={2.5} /><Pth d={`M${x + w - 16} ${y + 14} l0 26 l-26 -26Z`} c={dark(c)} sw={2.5} /></g>
);
export const Books: React.FC<{ x: number; y: number; n?: number; seed?: number }> = ({ x, y, n = 7, seed = 1 }) => {
  let cx = x; const cs = ["#b5483e", "#3f6fa8", "#e0b04a", "#4f8a5a", "#7a4f8a", "#d8d2c4", "#2f4f6f"];
  return <g>{Array.from({ length: n }, (_, i) => { const w = 16 + hash(i + seed) * 14, h = 62 + hash(i * 3 + seed) * 34, lean = i === n - 1 ? 14 : 0; const bx = cx; cx += w + 2;
    return <g key={i} transform={lean ? `rotate(${lean} ${bx} ${y})` : undefined}><Bx x={bx} y={y - h} w={w} h={h} c={cs[(i + seed) % cs.length]} r={2} sw={2.5} hl={false} /><Ln d={`M${bx + 3} ${y - h + 14} h${w - 6} M${bx + 3} ${y - 16} h${w - 6}`} w={2} c="#f3e6c0" o={0.8} /></g>; })}</g>;
};
export const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({ x, y, s = 1, pot = "#c9663f" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-60, -30, 0, 28, 55].map((a, i) => <Pth key={i} d={`M0 -60 Q${a * 0.9} ${-120 - (i % 2) * 30} ${a * 1.5} ${-150 - (i % 2) * 40} Q${a * 0.4} ${-110} 0 -60Z`} c={i % 2 ? "#4f8a4a" : "#5fa05a"} sw={3} />)}
    <Pth d="M-40 -64 L40 -64 L30 0 L-30 0Z" c={pot} sw={3} /><Bx x={-46} y={-72} w={92} h={14} c={light(pot, 1.1)} r={3} sw={3} shade="none" />
  </g>
);
export const Radiator: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 8 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Bx key={i} x={x + i * 22} y={y - 120} w={20} h={120} c="#e7e4dc" r={8} sw={2.5} hl={false} />)}<Ln d={`M${x - 20} ${y - 100} H${x} M${x + n * 22} ${y - 20} h30`} w={8} c="#cfcac0" /></g>
);
export const Clock: React.FC<{ x: number; y: number; r?: number; hh?: number; mm?: number }> = ({ x, y, r = 34, hh = 9, mm = 0 }) => {
  const a1 = ((hh % 12) + mm / 60) / 12 * Math.PI * 2 - Math.PI / 2, a2 = mm / 60 * Math.PI * 2 - Math.PI / 2;
  return <g><Ci x={x} y={y} r={r} c="#f6f2e6" sw={SW} />{Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return <line key={i} x1={x + Math.cos(a) * r * 0.78} y1={y + Math.sin(a) * r * 0.78} x2={x + Math.cos(a) * r * 0.9} y2={y + Math.sin(a) * r * 0.9} stroke={O} strokeWidth={2.5} />; })}
    <Ln d={`M${x} ${y} L${x + Math.cos(a1) * r * 0.5} ${y + Math.sin(a1) * r * 0.5}`} w={4} /><Ln d={`M${x} ${y} L${x + Math.cos(a2) * r * 0.75} ${y + Math.sin(a2) * r * 0.75}`} w={3} /><circle cx={x} cy={y} r={3} fill={O} /></g>;
};
export const Picture: React.FC<{ x: number; y: number; w: number; h: number; rot?: number }> = ({ x, y, w, h, rot = 0 }) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}><Bx x={x} y={y} w={w} h={h} c="#8a6a4a" r={2} shade="none" /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="#bcd3dc" stroke={O} strokeWidth={2} />
    <Pth d={`M${x + 10} ${y + h - 10} L${x + w * 0.35} ${y + h * 0.45} L${x + w * 0.55} ${y + h * 0.65} L${x + w * 0.72} ${y + h * 0.4} L${x + w - 10} ${y + h - 10}Z`} c="#6a8f6a" sw={2} /><Ci x={x + w * 0.75} y={y + h * 0.28} r={8} c="#f2d06a" sw={2} /></g>
);
export const Mug: React.FC<{ x: number; y: number; c?: string; steam?: boolean }> = ({ x, y, c = "#e45b4b", steam }) => {
  const f = useCurrentFrame();
  return <g><Ln d={`M${x + 14} ${y - 28} q16 0 16 12 q0 12 -16 12`} w={5} /><Bx x={x - 16} y={y - 36} w={32} h={36} c={c} r={5} sw={3} />
    {steam ? [0, 1].map((i) => <Ln key={i} d={`M${x - 6 + i * 12} ${y - 44} q${-8 + Math.sin(f / 9 + i) * 6} -14 0 -28 q8 -12 0 -24`} w={3} c="#ffffff" o={0.45} />) : null}</g>;
};
export const Kettle: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><Pth d={`M${x - 40} ${y} L${x - 34} ${y - 80} Q${x} ${y - 100} ${x + 34} ${y - 80} L${x + 40} ${y}Z`} c="#d8dde3" /><Ln d={`M${x - 30} ${y - 90} Q${x} ${y - 130} ${x + 30} ${y - 90}`} w={7} /><Pth d={`M${x - 36} ${y - 60} L${x - 64} ${y - 76} L${x - 60} ${y - 66} L${x - 38} ${y - 40}Z`} c="#c9ced5" sw={3} /><circle cx={x + 18} cy={y - 18} r={5} fill="#ff5a4a" /></g>
);
export const Laptop: React.FC<{ x: number; y: number; s?: number; screen?: React.ReactNode; glow?: string }> = ({ x, y, s = 1, screen, glow = "#9fc6ff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Soft x={0} y={-90} r={220} c={glow} o={0.22} />
    <Pth d="M-120 -8 L-108 -170 L108 -170 L120 -8Z" c="#3a3f4c" />
    <clipPath id={`lp${Math.round(x)}`}><path d="M-100 -20 L-92 -160 L92 -160 L100 -20Z" /></clipPath>
    <g clipPath={`url(#lp${Math.round(x)})`}><rect x={-110} y={-170} width={220} height={160} fill="#dfe9f7" />{screen}</g>
    <Pth d="M-150 0 L150 0 L132 -12 L-132 -12Z" c="#c9ced6" sw={3} /><rect x={-24} y={-8} width={48} height={5} rx={2} fill={O} opacity={0.5} />
  </g>
);
export const Router: React.FC<{ x: number; y: number; s?: number; net?: number; t?: number }> = ({ x, y, s = 1, net = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ln d="M-52 -40 L-66 -120" w={9} /><Ln d="M-52 -40 L-66 -120" w={4} c="#3a3f4c" /><Ln d="M52 -40 L66 -120" w={9} /><Ln d="M52 -40 L66 -120" w={4} c="#3a3f4c" />
    <Bx x={-90} y={-46} w={180} h={46} c="#f1f2f4" r={10} />
    {[-58, -34, -10, 14].map((lx, i) => <g key={i}><circle cx={lx} cy={-23} r={6} fill={i === 3 ? (net ? "#38e07a" : "#ff4d57") : (Math.floor(t * (3 + i)) % 2 ? "#38e07a" : "#1f7a44")} stroke={O} strokeWidth={1.5} />
      {i === 3 && net ? <Soft x={lx} y={-23} r={60} c="#38e07a" o={0.85} /> : null}</g>)}
    <text x={48} y={-17} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={14} fill="#556">{net ? "WAN" : "WAN"}</text>
    <path d="M24 -36 a8 8 0 0 1 8 -8" fill="none" stroke={net ? "#38e07a" : "#9aa"} strokeWidth={2.5} />
  </g>
);
export const Radio: React.FC<{ x: number; y: number; s?: number; on?: number; t?: number }> = ({ x, y, s = 1, on = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ln d="M70 -110 L150 -230" w={5} c="#b9bfc6" /><circle cx={150} cy={-230} r={5} fill={O} />
    <Bx x={-120} y={-120} w={240} h={120} c="#8a5634" r={16} />
    <rect x={-104} y={-104} width={110} height={88} rx={10} fill="#3a2416" stroke={O} strokeWidth={3} />
    {Array.from({ length: 6 }, (_, i) => <Ln key={i} d={`M-98 ${-94 + i * 14} h98`} w={4} c="#6a442a" />)}
    <rect x={20} y={-104} width={86} height={34} rx={4} fill={on ? "#ffd27a" : "#cbbd9e"} stroke={O} strokeWidth={3} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={28 + i * 10} y1={-100} x2={28 + i * 10} y2={-92} stroke={O} strokeWidth={1.5} />)}
    <line x1={40 + (on ? 30 + Math.sin(t * 2) * 6 : 0)} y1={-104} x2={40 + (on ? 30 + Math.sin(t * 2) * 6 : 0)} y2={-70} stroke="#d32" strokeWidth={3} />
    <Ci x={42} y={-38} r={16} c="#2a1a10" sw={3} /><Ci x={86} y={-38} r={16} c="#2a1a10" sw={3} /><Ln d="M42 -50 v10 M86 -50 v10" w={3} c="#d9c38a" />
    {on ? <g>{[0, 1, 2].map((i) => { const k = ((t + i * 0.4) % 1.2) / 1.2; return <path key={i} d={`M${150 + k * 50} ${-270 - k * 30} a${24 + k * 44} ${24 + k * 44} 0 0 1 0 ${70 + k * 60}`} fill="none" stroke="#ffd27a" strokeWidth={5} opacity={1 - k} />; })}<Soft x={60} y={-88} r={110} c="#ffd27a" o={0.45} /></g> : null}
  </g>
);
export const Notebook: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; lines?: { t: string; k: number; c?: string }[]; title?: string }> = ({ x, y, w = 520, h = 360, rot = -3, lines = [], title }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={8} fill="#000" opacity={0.3} />
    <Bx x={-w / 2} y={-h / 2} w={w} h={h} c="#fbf8ee" r={8} shade="none" />
    {Array.from({ length: Math.floor(h / 36) - 1 }, (_, i) => <line key={i} x1={-w / 2 + 6} x2={w / 2 - 6} y1={-h / 2 + 60 + i * 36} y2={-h / 2 + 60 + i * 36} stroke="#8fb4d6" strokeWidth={2} opacity={0.7} />)}
    <line x1={-w / 2 + 70} x2={-w / 2 + 70} y1={-h / 2} y2={h / 2} stroke="#e06a6a" strokeWidth={2.5} opacity={0.8} />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><circle cx={-w / 2 + 30 + i * ((w - 60) / 8)} cy={-h / 2} r={9} fill="none" stroke="#7a7f8a" strokeWidth={4} /></g>)}
    {title ? <text x={-w / 2 + 84} y={-h / 2 + 50} fontFamily={fontFamily} fontWeight={900} fontSize={28} fill="#2a3a6a">{title}</text> : null}
    {lines.map((l, i) => { const cid = `nb${Math.round(x)}_${i}`; return l.k <= 0 ? null : <g key={i}><clipPath id={cid}><rect x={-w / 2 + 80} y={-h / 2 + 62 + i * 36} width={(w - 100) * cl01(l.k)} height={36} /></clipPath>
      <text clipPath={`url(#${cid})`} x={-w / 2 + 84} y={-h / 2 + 90 + i * 36} fontFamily="'Comic Sans MS', 'Segoe Print', cursive" fontWeight={700} fontSize={28} fill={l.c ?? "#1d3a8a"}>{l.t}</text></g>; })}
  </g>
);
export const Pen: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = -40 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><Bx x={-6} y={-110} w={12} h={96} c="#2f5fb0" r={4} sw={2.5} /><Pth d="M-6 -14 L6 -14 L0 0Z" c="#e8e0d0" sw={2.5} /><rect x={-7} y={-116} width={14} height={14} rx={3} fill="#1a2a4a" stroke={O} strokeWidth={2} /></g>
);
// купюры пачкой
export const Cash: React.FC<{ x: number; y: number; n?: number; rot?: number; c?: string }> = ({ x, y, n = 4, rot = 0, c = "#9cc48a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i * 4 - n * 2} ${-i * 5}) rotate(${(hash(i + 3) - 0.5) * 10})`}>
    <Bx x={-60} y={-28} w={120} h={56} c={i % 2 ? c : light(c, 1.08)} r={3} sw={2.5} shade="none" /><rect x={-50} y={-20} width={100} height={40} rx={2} fill="none" stroke={dark(c, 0.7)} strokeWidth={2} /><Ci x={0} y={0} r={12} c={dark(c, 0.88)} sw={2} /></g>)}</g>
);
export const Powerbank: React.FC<{ x: number; y: number; k?: number; t?: number }> = ({ x, y, k = 0.7, t = 0 }) => (
  <g transform={`translate(${x} ${y})`}><Bx x={-60} y={-32} w={120} h={32} c="#33363f" r={8} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-40 + i * 16} y={-20} width={10} height={8} rx={2} fill={i < Math.ceil(k * 4) ? (Math.floor(t * 2) % 2 && i === Math.ceil(k * 4) - 1 ? "#1f7a44" : "#38e07a") : "#555"} />)}</g>
);

// ---------------------------------------------------------------- телефон в руке (экран — дочерние элементы, 0..sw × 0..shh)
export const Smartphone: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode; glow?: string }> = ({ x, y, s = 1, rot = 0, children, glow = "#9fc6ff" }) => {
  const id = `sp${Math.round(x)}_${Math.round(y)}`;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Soft x={0} y={0} r={420} c={glow} o={0.18} />
    <rect x={-170} y={-330} width={340} height={660} rx={46} fill="#111318" stroke={O} strokeWidth={6} />
    <rect x={-162} y={-322} width={324} height={644} rx={40} fill="none" stroke="#4a4f5c" strokeWidth={3} />
    <clipPath id={id}><rect x={-152} y={-312} width={304} height={624} rx={34} /></clipPath>
    <g clipPath={`url(#${id})`}><rect x={-152} y={-312} width={304} height={624} fill="#f4f6fa" /><g transform="translate(-152 -312)">{children}</g></g>
    <rect x={-44} y={-302} width={88} height={22} rx={11} fill="#05070f" />
    <rect x={172} y={-200} width={6} height={70} rx={3} fill="#2a2d36" /><rect x={-178} y={-220} width={6} height={50} rx={3} fill="#2a2d36" /><rect x={-178} y={-150} width={6} height={50} rx={3} fill="#2a2d36" />
  </g>;
};
// строка состояния телефона: время, «нет сети», батарея
export const StatusBar: React.FC<{ time: string; bars: number; batt: number; plane?: boolean }> = ({ time, bars, batt, plane }) => (
  <g><text x={30} y={46} fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#111">{time}</text>
    {plane ? <text x={186} y={46} fontFamily={fontFamily} fontWeight={900} fontSize={22} fill="#111">✈</text> : [0, 1, 2, 3].map((i) => <rect key={i} x={186 + i * 9} y={40 - i * 5} width={6} height={6 + i * 5} rx={1} fill={i < bars ? "#111" : "#c8ccd4"} />)}
    {!plane && bars === 0 ? <text x={226} y={46} fontFamily={fontFamily} fontWeight={800} fontSize={16} fill="#d33">SOS</text> : null}
    <rect x={250} y={30} width={34} height={18} rx={4} fill="none" stroke="#111" strokeWidth={2.5} /><rect x={253} y={33} width={28 * batt} height={12} rx={2} fill={batt < 0.2 ? "#e33" : "#111"} /><rect x={285} y={35} width={3} height={8} fill="#111" /></g>
);

// ---------------------------------------------------------------- улица
export const Tree: React.FC<{ x: number; y: number; s?: number; c?: string; autumn?: boolean }> = ({ x, y, s = 1, c = "#5f8f4a", autumn }) => {
  const f = useCurrentFrame(), sw = Math.sin(f / 40 + x) * 2;
  const cs = autumn ? ["#d99a3a", "#c4682e", "#e8b84a"] : [c, dark(c, 0.88), light(c, 1.1)];
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Pth d="M-16 0 L-10 -200 Q-40 -260 -70 -270 M-10 -200 L10 -200 L16 0Z" c="#6a4a32" />
    <Pth d="M-14 0 L-10 -210 L10 -210 L14 0Z" c="#6a4a32" sw={3} /><Ln d="M0 -170 L60 -250 M-4 -140 L-60 -210" w={10} c="#6a4a32" /><Ln d="M0 -170 L60 -250 M-4 -140 L-60 -210" w={3} />
    <g transform={`rotate(${sw} 0 -200)`}>{[[-80, -260, 90], [70, -270, 95], [0, -340, 110], [-40, -400, 80], [50, -390, 80]].map(([cx, cy, r], i) => <Ci key={i} x={cx} y={cy} r={r} c={cs[i % 3]} />)}
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-90 + hash(i) * 180} ${-420 + hash(i + 5) * 200} q8 -6 14 0`} fill="none" stroke={dark(cs[0], 0.7)} strokeWidth={3} />)}</g>
  </g>;
};
export const Bench: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>{[-90, 70].map((lx) => <Bx key={lx} x={x + lx} y={y - 70} w={18} h={70} c="#3a3f4c" r={2} sw={3} />)}
    {[0, 1].map((i) => <Bx key={i} x={x - 120} y={y - 84 - i * 24} w={240} h={16} c="#9a6a42" r={3} sw={3} shade="b" />)}{[0, 1].map((i) => <Bx key={`b${i}`} x={x - 120} y={y - 160 - i * 24} w={240} h={16} c="#9a6a42" r={3} sw={3} shade="b" />)}
    <Bx x={x - 100} y={y - 170} w={12} h={90} c="#3a3f4c" r={2} sw={2.5} /><Bx x={x + 88} y={y - 170} w={12} h={90} c="#3a3f4c" r={2} sw={2.5} /></g>
);
export const Bin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><Pth d={`M${x - 36} ${y} L${x - 42} ${y - 110} L${x + 42} ${y - 110} L${x + 36} ${y}Z`} c="#4a6a5a" />{[0, 1, 2].map((i) => <Ln key={i} d={`M${x - 24 + i * 24} ${y - 96} v80`} w={3} c={dark("#4a6a5a", 0.7)} />)}<Bx x={x - 48} y={y - 122} w={96} h={14} c="#5a7a6a" r={4} sw={3} /></g>
);
export const StreetLamp: React.FC<{ x: number; y: number; h?: number; on?: number }> = ({ x, y, h = 560, on = 0 }) => (
  <g><Bx x={x - 9} y={y - h} w={18} h={h} c="#4a4f5c" r={4} sw={3} /><Bx x={x - 18} y={y - 40} w={36} h={40} c="#3a3f4c" r={4} sw={3} />
    <Ln d={`M${x} ${y - h + 10} q50 -30 100 0`} w={12} /><Ln d={`M${x} ${y - h + 10} q50 -30 100 0`} w={6} c="#4a4f5c" />
    <Pth d={`M${x + 70} ${y - h + 6} L${x + 130} ${y - h + 6} L${x + 120} ${y - h + 26} L${x + 80} ${y - h + 26}Z`} c={on ? "#fff2c0" : "#c9ccd2"} sw={3} />
    {on ? <Soft x={x + 100} y={y - h + 30} r={200} c="#ffe7a0" o={0.5 * on} /> : null}</g>
);
export const Car: React.FC<{ x: number; y: number; c?: string; s?: number; flip?: boolean }> = ({ x, y, c = "#4a6a9a", s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={230} ry={12} fill="#000" opacity={0.3} />
    <Pth d="M-220 -40 L-210 -90 L-130 -100 L-80 -160 L90 -160 L150 -100 L215 -88 L224 -40 Q224 -20 200 -20 L-200 -20 Q-224 -20 -220 -40Z" c={c} />
    <Pth d="M-66 -150 L-110 -100 L-10 -100 L-10 -150Z" c="#a9c6dc" sw={3} /><Pth d="M4 -150 L4 -100 L128 -100 L84 -150Z" c="#a9c6dc" sw={3} />
    <Ln d="M-10 -100 L-10 -30 M-210 -64 H214" w={3} c={dark(c, 0.6)} /><Bx x={-40} y={-80} w={26} h={8} c="#c9ccd2" r={3} sw={2} /><Bx x={40} y={-80} w={26} h={8} c="#c9ccd2" r={3} sw={2} />
    <Bx x={198} y={-84} w={22} h={18} c="#fff2c0" r={4} sw={2.5} /><Bx x={-222} y={-84} w={16} h={18} c="#d83a3a" r={4} sw={2.5} />
    {[-130, 130].map((wx) => <g key={wx}><Ci x={wx} y={-22} r={38} c="#1e2028" /><Ci x={wx} y={-22} r={18} c="#b9bfc6" sw={3} /></g>)}
  </g>
);
// урбан-мелочи: объявления на столбе/стене
export const Flyers: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 4 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const fx = x + (i % 2) * 64 + hash(i) * 10, fy = y + Math.floor(i / 2) * 76, r = (hash(i * 7) - 0.5) * 10;
    return <g key={i} transform={`rotate(${r} ${fx + 28} ${fy + 34})`}><Bx x={fx} y={fy} w={56} h={68} c={["#f6f1e2", "#fbe9a8", "#e8f0f6", "#f6dede"][i % 4]} r={1} sw={2} shade="none" />
      {[0, 1, 2].map((j) => <rect key={j} x={fx + 8} y={fy + 12 + j * 12} width={40 - j * 8} height={5} fill="#4a4f5c" opacity={0.7} />)}
      {Array.from({ length: 6 }, (_, j) => <line key={`t${j}`} x1={fx + 6 + j * 8} y1={fy + 52} x2={fx + 6 + j * 8} y2={fy + 68} stroke="#4a4f5c" strokeWidth={1.5} />)}</g>; })}</g>
);
export const Cracks: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.5}><Ln d="M0 0 l18 22 l-6 20 l22 18 M18 22 l20 -8" w={2.5} /></g>;
export const AC: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Bx x={-70} y={-50} w={140} h={90} c="#e3e6ea" r={6} /><Ci x={-14} y={-5} r={30} c="#c9ced5" sw={3} />
    <g transform={`rotate(${f * 18} -14 -5)`}>{[0, 1, 2].map((i) => <path key={i} d={`M-14 -5 L${-14 + Math.cos(i * 2.1) * 24} ${-5 + Math.sin(i * 2.1) * 24}`} stroke={O} strokeWidth={4} />)}</g>
    {[0, 1, 2, 3].map((i) => <Ln key={i} d={`M28 ${-30 + i * 14} h30`} w={3} />)}<Ln d="M-60 40 v24 M60 40 v24" w={5} /></g>;
};
export const Dish: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Ln d="M0 0 L-30 -30" w={6} /><Pth d="M-70 -60 Q-40 -10 10 -20 Q-10 -70 -70 -60Z" c="#eef0f2" sw={3} /><Ln d="M-30 -40 L4 -56" w={3} /><Ci x={6} y={-57} r={5} c="#3a3f4c" sw={2} /></g>
);
export const Pipe: React.FC<{ x: number; y1: number; y2: number; c?: string; w?: number }> = ({ x, y1, y2, c = "#9aa3ad", w = 22 }) => (
  <g><Bx x={x - w / 2} y={y1} w={w} h={y2 - y1} c={c} r={w / 2} sw={3} />{Array.from({ length: Math.floor((y2 - y1) / 260) }, (_, i) => <Bx key={i} x={x - w / 2 - 5} y={y1 + 120 + i * 260} w={w + 10} h={16} c={dark(c, 0.85)} r={3} sw={3} shade="none" />)}</g>
);
