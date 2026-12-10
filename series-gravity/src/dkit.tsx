// Набор для фильма «What If a Frozen Dinosaur Woke Up in 2026?» (16:9, 1920×1080).
// Принцип (память competitor-cinematic-visual): глава — один большой мир, по которому едет камера; склейки только между главами.
// Палитра: ночь в сине-бирюзовых тонах, золото — глаза троодона, оранжевый — Джейк и люди, красный — угроза, зелёный — спасение.
import React, { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";
import { C, FPS, ease, pop, lerp, hash, useT, TCtx, fontFamily } from "./lib";
import { Troodon, Human } from "./dkit_troodon";
export { Troodon, Human };

export const DW = 1920, DH = 1080;
export const D = {
  night: "#08111c", night2: "#0e1c2b", teal: "#123544", teal2: "#1b4a5a", snow: "#c9d8e6", snow2: "#8ea6bb", ice: "#9fd3e6",
  mud: "#2b2420", mud2: "#3b3029", gold: "#ffc24a", orange: "#ff8a1c", red: "#ff4d57", green: "#34d17e", white: "#eef4fa", grey: "#7d8ea0",
  ink: "#060b12", line: "#5fd0c8", dino: "#33454c", dino2: "#1d2a30", belly: "#62747a", rust: "#9a4a2a",
};
export const mono = "'Courier New', ui-monospace, monospace";
const cl01 = (k: number) => Math.max(0, Math.min(1, k));
export const sm = (k: number) => { const x = cl01(k); return x * x * (3 - 2 * x); };
export const win = (t: number, a: number, b: number, f = 0.35) => cl01((t - a) / f) * cl01((b - t) / f);

// ===================================================================== камера по миру
// keys: [секунда, центр x, центр y, зум]; между ключами плавный переезд MOVE секунд, на месте — медленный дрейф
export type CamKey = [number, number, number, number];
export const camAt = (keys: CamKey[], t: number, move = 1.8) => {
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  const k = keys[i], p = i > 0 ? keys[i - 1] : k;
  const q = sm((t - k[0]) / move);
  const drift = (t - k[0]) * 0.006;
  return { x: lerp(p[1], k[1], q), y: lerp(p[2], k[2], q), z: lerp(p[3], k[3], q) * (1 + Math.min(0.06, drift)) };
};
export const CamCtx = createContext({ x: 0, y: 0, z: 1 });
export const Cam: React.FC<{ keys: CamKey[]; move?: number; children: React.ReactNode }> = ({ keys, move, children }) => {
  const t = useCurrentFrame() / FPS;
  const c = camAt(keys, t, move);
  // лёгкое «дыхание» ручной камеры
  const sx = Math.sin(t * 0.7) * 6, sy = Math.cos(t * 0.53) * 4;
  return <g transform={`translate(${DW / 2 + sx} ${DH / 2 + sy}) scale(${c.z}) translate(${-c.x} ${-c.y})`}><CamCtx.Provider value={c}>{children}</CamCtx.Provider></g>;
};
// параллакс: d=1 — слой мира, d<1 — дальний (едет за камерой), d>1 — ближний передний план
export const Par: React.FC<{ d: number; children: React.ReactNode }> = ({ d, children }) => {
  const c = useContext(CamCtx);
  return <g transform={`translate(${c.x * (1 - d)} ${c.y * (1 - d) * 0.6})`}>{children}</g>;
};
// луна с ореолом
export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => (
  <g><Glow x={x} y={y} r={r * 6} c="#cfe4ff" o={0.22} /><Glow x={x} y={y} r={r * 2.2} c="#e8f2ff" o={0.4} /><circle cx={x} cy={y} r={r} fill="#eef4fa" />
    {[[-0.3, -0.2, 0.18], [0.25, 0.15, 0.14], [-0.05, 0.38, 0.1], [0.32, -0.32, 0.08]].map(([a, b, rr], i) => <circle key={i} cx={x + a * r} cy={y + b * r} r={rr * r} fill="#c9d4e0" opacity={0.7} />)}</g>
);
// облака, медленно плывут
export const Clouds: React.FC<{ x: number; y: number; w: number; n?: number; c?: string; o?: number; seed?: number }> = ({ x, y, w, n = 8, c = "#1c2c40", o = 0.8, seed = 1 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const cx = x + ((hash(i + seed) * w + f * (0.3 + hash(i) * 0.4)) % w), cy = y + hash(i * 5 + seed) * 160, s = 0.7 + hash(i * 3) * 0.9;
    return <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}><ellipse cx={0} cy={0} rx={220} ry={46} fill={c} /><ellipse cx={-70} cy={-24} rx={110} ry={50} fill={c} /><ellipse cx={60} cy={-30} rx={130} ry={58} fill={c} /><ellipse cx={0} cy={-36} rx={70} ry={30} fill="#9fb4c8" opacity={0.06} /></g>; })}</g>;
};
// снег в три слоя глубины: мелкий далёкий, средний, крупный размытый у камеры
export const SnowDepth: React.FC<{ o?: number; wind?: number }> = ({ o = 1, wind = 0.6 }) => {
  const f = useCurrentFrame();
  return <g pointerEvents="none" opacity={o}>{[[140, 1.2, 0.5, 0.8], [70, 2.6, 0.7, 1.6], [16, 7, 0.45, 3.2]].map(([n, r, op, sp], L) => Array.from({ length: n }, (_, i) => {
    const yy = (hash(i + L * 300) * 1180 + f * sp * 1.6) % 1180 - 50, xx = ((hash(i + 50 + L * 300) * 2100 + f * wind * sp * 1.6 + Math.sin(f / 22 + i) * 16) % 2100) - 90;
    return <circle key={L * 1000 + i} cx={xx} cy={yy} r={r} fill="#fff" opacity={op} />;
  }))}</g>;
};
// большой ледяной пласт в обрыве: в нём виден вмёрзший троодон
export const IceDino: React.FC<{ x: number; y: number; s?: number; eye?: number; crack?: number }> = ({ x, y, s = 1, eye = 0, crack = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><linearGradient id="icd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f4ff" stopOpacity={0.9} /><stop offset="0.5" stopColor="#8fc9dc" stopOpacity={0.75} /><stop offset="1" stopColor="#3f7f96" stopOpacity={0.85} /></linearGradient>
        <clipPath id="icdc"><path d="M-330 -10 Q-300 -170 -60 -190 Q200 -200 330 -90 Q360 40 250 120 Q40 170 -200 140 Q-340 110 -330 -10Z" /></clipPath></defs>
      <path d="M-330 -10 Q-300 -170 -60 -190 Q200 -200 330 -90 Q360 40 250 120 Q40 170 -200 140 Q-340 110 -330 -10Z" fill="url(#icd)" />
      <g clipPath="url(#icdc)">
        <g opacity={0.85}><Troodon x={20} y={110} s={0.95} frozen crouch={0.55} eye={0} head={0.5} /></g>
        <rect x={-340} y={-200} width={700} height={340} fill="#bfe6f2" opacity={0.28} />
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={-300 + hash(i) * 600} cy={-170 + hash(i + 7) * 300} r={2 + hash(i + 3) * 5} fill="#fff" opacity={0.35} />)}
        <path d="M-240 -120 L-150 -40 L-170 30 M120 -150 L60 -60 L110 10 M220 -40 L160 40" stroke="#fff" strokeWidth={3} opacity={0.55} fill="none" />
        {/* блик-полоса медленно скользит по льду */}
        <rect x={-400 + ((f * 4) % 900)} y={-220} width={60} height={400} fill="#fff" opacity={0.12} transform="skewX(-20)" />
      </g>
      <path d="M-330 -10 Q-300 -170 -60 -190 Q200 -200 330 -90 Q360 40 250 120 Q40 170 -200 140 Q-340 110 -330 -10Z" fill="none" stroke="#e8fbff" strokeWidth={5} opacity={0.8} />
      {/* глаз приоткрывается — тизер */}
      {eye > 0 ? <g><Glow x={232} y={-46} r={90 * eye} c="#ffc24a" o={0.7 * eye} /><ellipse cx={232} cy={-46} rx={15} ry={15 * eye} fill="#ffc24a" /><ellipse cx={233} cy={-46} rx={3} ry={11 * eye} fill="#120c04" /></g> : null}
      {crack > 0 ? <path d={`M120 -180 L150 -120 L130 -60 L170 0`} stroke="#fff" strokeWidth={4} fill="none" strokeDasharray="300" strokeDashoffset={300 * (1 - crack)} /> : null}
      {/* капли талой воды */}
      {Array.from({ length: 6 }, (_, i) => { const dy = (f * 3 + i * 47) % 180; return <ellipse key={i} cx={-220 + i * 90} cy={140 + dy} rx={3} ry={6} fill="#9fd3e6" opacity={0.7 * (1 - dy / 180)} />; })}
    </g>
  );
};
// глава: показывается в [a, b), лёгкое затемнение на входе и выходе
export const Chapter: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useCurrentFrame() / FPS;
  if (t < a - 0.01 || t >= b) return null;
  const o = Math.min(cl01((t - a) / 0.5), cl01((b - t) / 0.35));
  return <g opacity={o}><TCtx.Provider value={{ t, lt: t - a }}>{children}</TCtx.Provider></g>;
};

// ===================================================================== атмосфера
export const Gradient: React.FC<{ id: string; x?: number; y?: number; w: number; h: number; top: string; bot: string }> = ({ id, x = 0, y = 0, w, h, top, bot }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} /></>
);
export const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.6 }) => {
  const id = `dg${Math.round(x)}_${Math.round(y)}_${Math.round(r)}_${c.replace(/[^a-z0-9]/gi, "")}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
export const Stars: React.FC<{ x: number; y: number; w: number; h: number; n?: number; seed?: number }> = ({ x, y, w, h, n = 160, seed = 1 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={x + hash(i * 3 + seed) * w} cy={y + hash(i * 7 + seed + 1) * h} r={0.8 + hash(i + seed * 9) * 2} fill="#fff" opacity={0.25 + 0.6 * Math.abs(Math.sin(f / 30 + i))} />)}</g>;
};
export const Aurora: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.55 * o}>
      {[0, 1, 2].map((i) => {
        const ph = f / 70 + i * 1.7, pts = Array.from({ length: 9 }, (_, j) => `${x + (w * j) / 8},${y + i * 40 + Math.sin(ph + j * 0.9) * 50}`);
        return <polyline key={i} points={pts.join(" ")} fill="none" stroke={i === 1 ? "#5fe3a8" : "#3fb4c9"} strokeWidth={70 - i * 18} strokeLinecap="round" strokeLinejoin="round" opacity={0.18 + i * 0.05} />;
      })}
    </g>
  );
};
export const Snowfall: React.FC<{ x: number; y: number; w: number; h: number; n?: number; wind?: number; o?: number }> = ({ x, y, w, h, n = 120, wind = 0.6, o = 0.8 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const sp = 0.6 + hash(i + 3) * 1.4, yy = (hash(i) * h + f * sp * 2.2) % h, xx = (hash(i + 50) * w + f * wind * sp * 2 + Math.sin(f / 20 + i) * 12) % w;
    return <circle key={i} cx={x + xx} cy={y + yy} r={1.5 + hash(i + 8) * 2.5} fill="#fff" opacity={0.35 + hash(i + 2) * 0.5} />;
  })}</g>;
};
export const Fog: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.5 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={x + ((hash(i) * w + f * 0.6 * (i % 2 ? 1 : -1)) % w)} cy={y + hash(i + 4) * 60} rx={420} ry={50} fill="#9fb4c8" opacity={0.08} />)}</g>;
};
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return <g pointerEvents="none" opacity={0.05}>{Array.from({ length: 140 }, (_, i) => <rect key={i} x={hash(i + f * 13) * DW} y={hash(i * 3 + f * 7) * DH} width={2} height={2} fill="#fff" />)}</g>;
};
export const Vignette: React.FC<{ o?: number }> = ({ o = 0.6 }) => (
  <g pointerEvents="none"><defs><radialGradient id="dvg" cx="50%" cy="50%" r="72%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={o} /></radialGradient></defs><rect width={DW} height={DH} fill="url(#dvg)" /></g>
);

// ===================================================================== рельеф
export const Hills: React.FC<{ x: number; w: number; y: number; c: string; amp?: number; seed?: number; snow?: string }> = ({ x, w, y, c, amp = 80, seed = 1, snow }) => {
  const n = Math.ceil(w / 160), pts: string[] = [];
  for (let i = 0; i <= n; i++) pts.push(`${x + i * 160},${y - hash(i + seed * 11) * amp}`);
  const d = `M${x} ${y + 2000} L${pts.join(" L")} L${x + w} ${y + 2000}Z`;
  return <g><path d={d} fill={c} />{snow ? <polyline points={pts.join(" ")} fill="none" stroke={snow} strokeWidth={6} opacity={0.6} /> : null}</g>;
};
export const Peaks: React.FC<{ x: number; w: number; y: number; c: string; h?: number; seed?: number }> = ({ x, w, y, c, h = 320, seed = 3 }) => {
  const n = Math.ceil(w / 260); let d = `M${x} ${y}`; const caps: string[] = [];
  for (let i = 0; i < n; i++) { const px = x + i * 260 + 130, ph = y - h * (0.45 + hash(i + seed) * 0.55); d += ` L${px} ${ph} L${x + (i + 1) * 260} ${y - 20 * hash(i + 4)}`; caps.push(`M${px - 40} ${ph + 50} L${px} ${ph} L${px + 40} ${ph + 50} L${px + 14} ${ph + 38} L${px} ${ph + 56} L${px - 16} ${ph + 40}Z`); }
  return <g><path d={d + ` L${x + w} ${y + 400} L${x} ${y + 400}Z`} fill={c} /><path d={caps.join(" ")} fill={D.snow} opacity={0.55} /></g>;
};
// тундра: снег поверх, кочки, сухая трава
export const Tundra: React.FC<{ x: number; w: number; y: number; dark?: number }> = ({ x, w, y, dark = 0 }) => (
  <g>
    <rect x={x} y={y} width={w} height={1400} fill={dark ? "#1a2833" : "#2a3c48"} />
    <path d={`M${x} ${y} ${Array.from({ length: Math.ceil(w / 90) + 1 }, (_, i) => `Q${x + i * 90 + 45} ${y - 10 - hash(i) * 12} ${x + (i + 1) * 90} ${y}`).join(" ")} V${y + 30} H${x}Z`} fill={D.snow2} opacity={0.55} />
    {Array.from({ length: Math.ceil(w / 70) }, (_, i) => <path key={i} d={`M${x + i * 70 + hash(i) * 40} ${y + 30 + hash(i + 3) * 200} l-6 -18 m6 18 l2 -22 m-2 22 l8 -16`} stroke="#5d6a52" strokeWidth={3} fill="none" opacity={0.5} />)}
    {Array.from({ length: Math.ceil(w / 260) }, (_, i) => <g key={i}><ellipse cx={x + i * 260 + hash(i + 11) * 120} cy={y + 60 + hash(i + 12) * 220} rx={70 + hash(i) * 60} ry={14} fill="#cfdde8" opacity={0.18} /><path d={`M${x + i * 260 + 40} ${y + 120 + hash(i + 5) * 160} q14 -22 34 -6 q10 10 -4 14Z`} fill="#1a242c" opacity={0.7} /></g>)}
  </g>
);
// обрыв-оползень вечной мерзлоты: слои грунта, ледяные линзы, вода стекает
export const ThawCliff: React.FC<{ x: number; y: number; w?: number; h?: number; melt?: number; children?: React.ReactNode }> = ({ x, y, w = 900, h = 460, melt = 0, children }) => {
  const f = useCurrentFrame();
  const face = `M${x} ${y} L${x + w} ${y} L${x + w - 40} ${y + h * 0.4} L${x + w + 20} ${y + h} L${x - 30} ${y + h} L${x + 30} ${y + h * 0.55}Z`;
  return (
    <g>
      <defs><clipPath id={`cliff${x}`}><path d={face} /></clipPath></defs>
      <path d={face} fill={D.mud} />
      <g clipPath={`url(#cliff${x})`}>
        {[0.12, 0.3, 0.52, 0.7, 0.86].map((k, i) => <path key={i} d={`M${x - 50} ${y + h * k} Q${x + w / 2} ${y + h * k + (i % 2 ? 30 : -24)} ${x + w + 60} ${y + h * k + 8}`} stroke={i % 2 ? D.mud2 : "#1f1a17"} strokeWidth={26 + i * 6} fill="none" />)}
        {[[0.22, 0.2, 200], [0.6, 0.42, 260], [0.35, 0.68, 320], [0.8, 0.78, 180]].map(([kx, ky, lw], i) => <path key={i} d={`M${x + w * kx - lw / 2} ${y + h * ky} q${lw / 2} -34 ${lw} 0 q-${lw / 2} 40 -${lw} 0Z`} fill={D.ice} opacity={0.55} />)}
        {Array.from({ length: 9 }, (_, i) => { const xx = x + 60 + i * (w / 9), len = ((f * 3 + i * 40) % 160); return <line key={i} x1={xx} y1={y + 40 + len} x2={xx} y2={y + 70 + len} stroke="#8fc6d8" strokeWidth={3} opacity={0.5 * melt} />; })}
        {children}
      </g>
      <path d={`M${x - 60} ${y} Q${x + w / 2} ${y - 30} ${x + w + 60} ${y}`} stroke={D.snow2} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M${x - 40} ${y + h} Q${x + w / 2} ${y + h + 60} ${x + w + 80} ${y + h + 10} L${x + w + 120} ${y + h + 120} L${x - 80} ${y + h + 120}Z`} fill="#241e1a" />
      <path d={`M${x - 100} ${y + h + 70} Q${x + w / 2} ${y + h + 40} ${x + w + 160} ${y + h + 80}`} stroke="#2f5566" strokeWidth={30} fill="none" opacity={0.8} />
    </g>
  );
};
export const Claw: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -20 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 Q40 -20 70 10 Q86 30 78 70 Q66 30 34 22 Q14 18 0 26Z" fill="#0c0c0e" stroke="#2a2a30" strokeWidth={3} />
    <path d="M30 6 Q56 4 70 28" stroke="#fff" strokeWidth={3} opacity={0.25} fill="none" />
  </g>
);

// маленький пушистый детёныш (просто Troodon s≈0.28 + пух)
export const Chick: React.FC<{ x: number; y: number; s?: number; flip?: boolean; walk?: number }> = ({ x, y, s = 0.28, flip, walk }) => <Troodon x={x} y={y} s={s} flip={flip} walk={walk} chick puff={0.8} />;

// глаза в темноте: пара золотых точек
export const Eyes: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame(); const bl = (f + Math.round(x)) % 140 > 134 ? 0.1 : 1;
  return <g opacity={o}><Glow x={x} y={y} r={40 * s} c={D.gold} o={0.5} /><ellipse cx={x - 12 * s} cy={y} rx={7 * s} ry={7 * s * bl} fill={D.gold} /><ellipse cx={x + 12 * s} cy={y} rx={7 * s} ry={7 * s * bl} fill={D.gold} /></g>;
};
// след трёхпалой лапы
export const Track: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * 0.5})`} opacity={o}><path d="M0 0 L-16 -40 M0 0 L0 -48 M0 0 L16 -40" stroke="#4d6577" strokeWidth={10} strokeLinecap="round" /><circle cx={0} cy={4} r={9} fill="#4d6577" /></g>
);

// ===================================================================== техника и постройки
export const WaterTruck: React.FC<{ x: number; y: number; s?: number; lights?: boolean; flip?: boolean }> = ({ x, y, s = 1, lights = true, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {lights ? <path d="M250 -70 L700 -130 L700 30 Z" fill="#fff3c4" opacity={0.1} /> : null}
    <rect x={-260} y={-160} width={360} height={120} rx={50} fill="#c9d2da" /><rect x={-260} y={-160} width={360} height={30} rx={15} fill="#e8eef2" opacity={0.6} />
    <rect x={110} y={-170} width={140} height={130} rx={14} fill={D.orange} /><rect x={150} y={-156} width={80} height={52} rx={6} fill="#24394a" />
    <rect x={-280} y={-44} width={540} height={18} fill="#2a2f36" />
    {[-200, -80, 180].map((wx) => <g key={wx}><circle cx={wx} cy={-16} r={34} fill="#14171c" /><circle cx={wx} cy={-16} r={13} fill="#555" /></g>)}
    <rect x={238} y={-80} width={16} height={12} rx={3} fill="#fff3c4" />
    <text x={-80} y={-92} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={28} fill="#5a6672" transform={flip ? "translate(-160 0) scale(-1 1)" : undefined}>WATER</text>
  </g>
);
export const Rig: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-60 0 L0 -320 L60 0 M-45 -80 L45 -80 M-30 -160 L30 -160 M-16 -240 L16 -240 M-45 -80 L30 -160 M45 -80 L-30 -160" stroke="#3a4a58" strokeWidth={8} fill="none" />
      <circle cx={0} cy={-326} r={7} fill={D.red} opacity={f % 40 < 20 ? 1 : 0.2} /><Glow x={0} y={-326} r={40} c={D.red} o={f % 40 < 20 ? 0.4 : 0.05} />
      <rect x={-90} y={-30} width={180} height={30} fill="#2a3642" />
    </g>
  );
};
export const Pipeline: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <rect x={x} y={y - 60} width={w} height={26} rx={13} fill="#7d8b96" /><rect x={x} y={y - 60} width={w} height={8} rx={4} fill="#b8c4cc" opacity={0.6} />
    {Array.from({ length: Math.ceil(w / 160) }, (_, i) => <path key={i} d={`M${x + i * 160 + 40} ${y - 36} L${x + i * 160 + 30} ${y} M${x + i * 160 + 40} ${y - 36} L${x + i * 160 + 50} ${y}`} stroke="#4f5b64" strokeWidth={6} />)}
  </g>
);
export const PumpStation: React.FC<{ x: number; y: number; warm?: number }> = ({ x, y, warm = 1 }) => (
  <g>
    <Glow x={x + 120} y={y} r={300} c="#ff9a50" o={0.12 * warm} />
    <rect x={x} y={y - 180} width={240} height={180} fill="#55626c" /><path d={`M${x - 14} ${y - 180} L${x + 120} ${y - 240} L${x + 254} ${y - 180}Z`} fill="#3b4750" />
    <rect x={x + 30} y={y - 130} width={50} height={40} fill="#ffd27a" opacity={0.8} /><rect x={x + 150} y={y - 90} width={60} height={90} fill="#2b343b" />
    <rect x={x + 180} y={y - 270} width={24} height={60} fill="#3b4750" />
    <text x={x + 120} y={y - 150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={18} fill="#c9d4dc">PUMP 4</text>
  </g>
);
export const Helicopter: React.FC<{ x: number; y: number; s?: number; load?: boolean }> = ({ x, y, s = 1, load }) => {
  const f = useCurrentFrame(); const r = Math.sin(f * 1.3) * 160;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={-r} y1={-70} x2={r} y2={-70} stroke="#222" strokeWidth={8} /><rect x={-6} y={-70} width={12} height={22} fill="#333" />
      <path d="M-90 -48 Q-100 20 -30 24 L80 24 Q120 0 100 -30 Q80 -50 -90 -48Z" fill={D.orange} /><path d="M40 -40 Q96 -34 98 -6 L40 -6Z" fill="#9fd3e6" opacity={0.8} />
      <path d="M-90 -20 L-230 -30 L-240 -60 L-220 -60 L-200 -36" fill="none" stroke={D.orange} strokeWidth={18} strokeLinecap="round" />
      <path d="M-60 30 L80 30" stroke="#333" strokeWidth={6} />
      {load ? <g><line x1={0} y1={30} x2={0} y2={170} stroke="#444" strokeWidth={4} /><rect x={-80} y={170} width={160} height={110} rx={10} fill={D.ice} opacity={0.85} stroke="#cbeefa" strokeWidth={4} /></g> : null}
    </g>
  );
};
export const Drone: React.FC<{ x: number; y: number; s?: number; beam?: number }> = ({ x, y, s = 1, beam = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {beam ? <path d="M0 10 L-160 420 L160 420Z" fill="#ff6a3a" opacity={0.08 * beam} /> : null}
      <rect x={-34} y={-10} width={68} height={22} rx={8} fill="#2b3640" />
      {[-60, 60].map((dx) => <g key={dx}><line x1={0} y1={0} x2={dx} y2={-8} stroke="#2b3640" strokeWidth={6} /><ellipse cx={dx} cy={-12} rx={30 * Math.abs(Math.sin(f * 1.4 + dx))} ry={4} fill="#9aa" /></g>)}
      <circle cx={0} cy={16} r={6} fill={D.red} opacity={f % 30 < 15 ? 1 : 0.3} />
    </g>
  );
};
// дом посёлка с жёлтыми окнами и опорами-сваями
export const House: React.FC<{ x: number; y: number; w?: number; c?: string; lit?: number; porch?: boolean }> = ({ x, y, w = 220, c = "#4a5d6a", lit = 1, porch }) => (
  <g>
    {lit ? <Glow x={x + w / 2} y={y - 70} r={w} c="#ffd27a" o={0.12 * lit} /> : null}
    {[0.15, 0.5, 0.85].map((k) => <rect key={k} x={x + w * k - 5} y={y - 26} width={10} height={26} fill="#2b3440" />)}
    <rect x={x} y={y - 140} width={w} height={114} fill={c} /><path d={`M${x - 16} ${y - 140} L${x + w / 2} ${y - 210} L${x + w + 16} ${y - 140}Z`} fill="#2f3c46" />
    <path d={`M${x - 16} ${y - 140} L${x + w / 2} ${y - 210} L${x + w + 16} ${y - 140}`} stroke={D.snow} strokeWidth={10} fill="none" />
    <rect x={x + 26} y={y - 110} width={44} height={40} fill={lit ? "#ffd27a" : "#1a222a"} /><rect x={x + w - 70} y={y - 110} width={44} height={40} fill={lit ? "#ffd27a" : "#1a222a"} />
    {porch ? <g><Glow x={x + w / 2} y={y - 120} r={160} c="#fff1b8" o={0.35} /><circle cx={x + w / 2} cy={y - 124} r={8} fill="#fff1b8" /></g> : null}
  </g>
);
export const Fence: React.FC<{ x: number; y: number; w: number; h?: number; tall?: boolean; open?: number }> = ({ x, y, w, h = 80, tall, open = 0 }) => {
  const hh = tall ? 300 : h;
  return (
    <g>
      {Array.from({ length: Math.ceil(w / 60) + 1 }, (_, i) => <rect key={i} x={x + i * 60 - 4} y={y - hh} width={8} height={hh} fill="#6b5a48" />)}
      {(tall ? [0.2, 0.45, 0.7, 0.95] : [0.3, 0.7]).map((k) => <line key={k} x1={x} y1={y - hh * k} x2={x + w} y2={y - hh * k} stroke={tall ? "#9aa5ad" : "#7a6650"} strokeWidth={tall ? 3 : 7} />)}
      {open ? <g transform={`translate(${x + w} ${y}) rotate(${-open * 70})`}><rect x={0} y={-hh} width={120} height={hh} fill="none" stroke="#7a6650" strokeWidth={8} /><line x1={0} y1={-hh} x2={120} y2={0} stroke="#7a6650" strokeWidth={6} /></g> : null}
    </g>
  );
};
export const Caribou: React.FC<{ x: number; y: number; s?: number; flip?: boolean; walk?: number }> = ({ x, y, s = 1, flip, walk = 0 }) => {
  const f = useCurrentFrame(); const sw = walk ? Math.sin(f * 0.3 + x) * 12 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M-50 -60 L${-56 + sw} 0 M-30 -60 L${-26 - sw} 0 M40 -60 L${34 + sw} 0 M58 -60 L${62 - sw} 0`} stroke="#3a3128" strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={0} cy={-80} rx={78} ry={34} fill="#6b5a48" /><ellipse cx={10} cy={-64} rx={60} ry={14} fill="#d8cfc0" opacity={0.6} />
      <path d="M60 -96 L96 -136 L118 -128 L86 -84Z" fill="#6b5a48" /><path d="M96 -140 l-10 -40 m10 40 l20 -34 m-14 4 l14 -18 m-30 8 l-14 -16" stroke="#cbb89a" strokeWidth={5} fill="none" />
    </g>
  );
};
export const Dog: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-30 -30 L-34 0 M-14 -30 L-12 0 M22 -30 L20 0 M34 -30 L38 0" stroke="#2c2c30" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={0} cy={-40} rx={46} ry={18} fill="#cfd4d8" /><path d="M36 -52 L62 -70 L74 -58 L52 -40Z" fill="#cfd4d8" /><path d="M58 -70 l2 -14 l8 10" fill="#cfd4d8" />
    <path d="M-44 -46 q-20 -10 -18 -30" stroke="#cfd4d8" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
export const Deer: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-40 -56 L-44 0 M-24 -56 L-22 0 M32 -56 L30 0 M46 -56 L50 0" stroke="#5a3e2a" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={0} cy={-70} rx={62} ry={24} fill="#a06a40" /><path d="M48 -82 L78 -120 L94 -112 L66 -72Z" fill="#a06a40" /><path d="M80 -122 l-6 -26 m6 26 l14 -22" stroke="#d6c3a0" strokeWidth={4} />
    <circle cx={-58} cy={-78} r={8} fill="#f2ece2" />
  </g>
);
export const Barn: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-220} width={320} height={220} fill="#7a2a24" /><path d="M-180 -220 L-120 -320 L120 -320 L180 -220Z" fill="#5a1e1a" />
    <rect x={-60} y={-150} width={120} height={150} fill="#3a1410" /><path d="M-60 -150 L60 0 M60 -150 L-60 0" stroke="#e8ddc8" strokeWidth={8} /><rect x={-60} y={-150} width={120} height={150} fill="none" stroke="#e8ddc8" strokeWidth={8} />
  </g>
);
export const Pines: React.FC<{ x: number; w: number; y: number; n?: number; c?: string; s?: number; seed?: number }> = ({ x, w, y, n = 14, c = "#12262c", s = 1, seed = 2 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const px = x + (i + hash(i + seed) * 0.6) * (w / n), sc = s * (0.7 + hash(i * 3 + seed) * 0.6); return <path key={i} d={`M${px} ${y - 260 * sc} L${px + 60 * sc} ${y - 120 * sc} L${px + 30 * sc} ${y - 120 * sc} L${px + 80 * sc} ${y} L${px - 80 * sc} ${y} L${px - 30 * sc} ${y - 120 * sc} L${px - 60 * sc} ${y - 120 * sc}Z`} fill={c} />; })}</g>
);
export const Sign: React.FC<{ x: number; y: number; text: string; w?: number; c?: string; fg?: string }> = ({ x, y, text, w, c = "#c9a227", fg = D.ink }) => {
  const ww = w ?? text.length * 22 + 50;
  return <g><rect x={x - 5} y={y} width={10} height={120} fill="#4a3a2a" /><rect x={x - ww / 2} y={y - 60} width={ww} height={64} rx={8} fill={c} stroke="#1a1a1a" strokeWidth={4} /><text x={x} y={y - 18} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill={fg}>{text}</text></g>;
};

// ===================================================================== лаборатория в разрезе
export const Lab: React.FC<{ x: number; y: number; dark?: number; alarm?: number; children?: React.ReactNode }> = ({ x, y, dark = 0, alarm = 0 }) => {
  const f = useCurrentFrame();
  const lit = 1 - dark;
  return (
    <g>
      <rect x={x} y={y} width={1900} height={900} fill="#0f1a24" />
      <rect x={x} y={y} width={1900} height={900} fill="#2a4050" opacity={0.55 * lit} />
      {[0.15, 0.4, 0.65, 0.9].map((k) => <g key={k}><rect x={x + 1900 * k - 90} y={y + 30} width={180} height={14} rx={7} fill="#e8f6ff" opacity={0.25 + 0.65 * lit} /><Glow x={x + 1900 * k} y={y + 60} r={260} c="#cfeeff" o={0.12 * lit} /></g>)}
      <rect x={x} y={y + 720} width={1900} height={180} fill="#16222c" /><rect x={x} y={y + 720} width={1900} height={6} fill="#3a5566" />
      {Array.from({ length: 19 }, (_, i) => <line key={i} x1={x + i * 100} y1={y + 726} x2={x + i * 100 - 60} y2={y + 900} stroke="#22313c" strokeWidth={3} />)}
      {/* стеклянная стена бокса */}
      <rect x={x + 620} y={y + 120} width={760} height={600} fill="#9fd3e6" opacity={0.06} stroke="#9fd3e6" strokeOpacity={0.4} strokeWidth={6} />
      {/* шкафы, мониторы */}
      <rect x={x + 60} y={y + 380} width={420} height={340} fill="#203241" /><rect x={x + 80} y={y + 400} width={180} height={140} fill="#0c141b" /><rect x={x + 280} y={y + 400} width={180} height={140} fill="#0c141b" />
      <rect x={x + 1460} y={y + 300} width={380} height={420} fill="#203241" />
      {/* полки с банками, экраны с данными, кабели */}
      {[0, 1, 2].map((r) => <g key={r}><rect x={x + 1470} y={y + 330 + r * 130} width={360} height={10} fill="#3a5566" />{Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={x + 1486 + i * 56} y={y + 280 + r * 130} width={34} height={50} rx={6} fill={["#2f8f86", "#9fd3e6", "#c9a227", "#5fd0c8", "#8a6ad0", "#9fd3e6"][(i + r) % 6]} opacity={0.55} /><rect x={x + 1490 + i * 56} y={y + 274 + r * 130} width={26} height={10} fill="#6b7b88" /></g>)}</g>)}
      {[0, 1].map((i) => <g key={i}><rect x={x + 90 + i * 190} y={y + 410} width={160} height={120} fill="#07121a" />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={x + 102 + i * 190} y={y + 424 + j * 16} width={40 + ((f + j * 13 + i * 7) % 90)} height={6} fill={j % 2 ? "#5fd0c8" : "#2f6f7a"} opacity={0.8} />)}</g>)}
      <path d={`M${x + 480} ${y + 600} C${x + 560} ${y + 700} ${x + 700} ${y + 640} ${x + 820} ${y + 700}`} stroke="#0a1218" strokeWidth={10} fill="none" />
      <path d={`M${x + 480} ${y + 620} C${x + 580} ${y + 740} ${x + 760} ${y + 660} ${x + 900} ${y + 720}`} stroke="#13202a" strokeWidth={8} fill="none" />
      {[0.28, 0.72].map((q) => <g key={q}><rect x={x + 1900 * q - 6} y={y + 120} width={12} height={600} fill="#1a2a36" /><rect x={x + 1900 * q - 40} y={y + 110} width={80} height={16} fill="#2a4050" /></g>)}
      {alarm ? <g><circle cx={x + 1700} cy={y + 90} r={18} fill={D.red} opacity={f % 20 < 10 ? 1 : 0.2} /><Glow x={x + 1700} y={y + 90} r={300} c={D.red} o={(f % 20 < 10 ? 0.25 : 0.05) * alarm} /></g> : null}
      <text x={x + 1650} y={y + 260} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#7fb4c8" opacity={0.8}>HELIX NORTH · BAY 2</text>
    </g>
  );
};
// ледяной блок с телом внутри; thaw 0..1 — сколько растаяло
export const IceBlock: React.FC<{ x: number; y: number; w?: number; h?: number; thaw?: number; children?: React.ReactNode }> = ({ x, y, w = 560, h = 300, thaw = 0, children }) => {
  const f = useCurrentFrame();
  const hh = h * (1 - 0.55 * thaw);
  return (
    <g>
      <rect x={x - w / 2 - 40} y={y} width={w + 80} height={40} fill="#33495a" /><rect x={x - w / 2 - 20} y={y + 40} width={30} height={120} fill="#24333f" /><rect x={x + w / 2 - 10} y={y + 40} width={30} height={120} fill="#24333f" />
      <g>{children}</g>
      <path d={`M${x - w / 2} ${y} L${x - w / 2 + 10} ${y - hh} L${x + w / 2 - 20} ${y - hh - 10} L${x + w / 2} ${y}Z`} fill={D.ice} opacity={0.5} stroke="#d9f4ff" strokeWidth={4} />
      <path d={`M${x - w / 2 + 40} ${y - hh + 30} L${x - w / 2 + 120} ${y - hh + 110} M${x + w / 2 - 80} ${y - hh + 20} L${x + w / 2 - 140} ${y - hh + 90}`} stroke="#fff" strokeWidth={3} opacity={0.5} />
      {thaw > 0 ? Array.from({ length: 8 }, (_, i) => { const yy = y + 40 + ((f * 2 + i * 23) % 120); return <circle key={i} cx={x - w / 2 + 30 + i * (w / 8)} cy={yy} r={4} fill="#9fd3e6" opacity={0.6} />; }) : null}
      {thaw > 0 ? <ellipse cx={x} cy={y + 170} rx={w * 0.6 * thaw} ry={14} fill="#6fb3cc" opacity={0.35} /> : null}
    </g>
  );
};

// ===================================================================== карта: Аляска — Канада — Запад США
// единицы карты 0..1600 × 0..1000 (левый верх — Берингово море). Точки городов:
export const MAPP: Record<string, [number, number]> = {
  "NORTH SLOPE": [380, 150], PRUDHOE: [430, 170], UTQIAGVIK: [300, 110], ANCHORAGE: [360, 360], YUKON: [620, 330], "BRITISH COLUMBIA": [760, 520],
  SEATTLE: [800, 660], MONTANA: [1060, 680], IDAHO: [930, 730], WYOMING: [1090, 780], YELLOWSTONE: [1040, 740], COLORADO: [1160, 860], CALIFORNIA: [840, 870], WASHINGTON: [840, 670],
};
export const NAMap: React.FC<{ x?: number; y?: number; s?: number; spread?: number; marks?: string[]; heat?: number; lines?: number; arrows?: number }> = ({ x = 0, y = 0, s = 1, spread = 0, marks = [], heat = 0, lines = 0, arrows = 0 }) => {
  const f = useCurrentFrame();
  const land = "M60 200 L200 120 L420 110 L560 140 L760 100 L1000 140 L1250 120 L1500 180 L1650 260 L1700 560 L1700 1000 L1300 1010 L1100 970 L900 950 L800 890 L760 760 L740 640 L700 560 L640 480 L560 420 L480 430 L380 400 L300 450 L180 480 L230 420 L130 360 L80 280Z";
  // зона распространения: эллипс из Прудо-Бей к югу
  const k = cl01(spread);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-200} y={-300} width={2000} height={1700} fill="#0a1a26" />
      {Array.from({ length: 22 }, (_, i) => <line key={i} x1={-200 + i * 95} y1={-300} x2={-200 + i * 95} y2={1400} stroke="#5fd0c8" strokeOpacity={0.05} strokeWidth={2} />)}
      <defs><clipPath id="naland"><path d={land} /></clipPath><radialGradient id="naspread"><stop offset={0} stopColor={D.red} stopOpacity={0.75} /><stop offset={0.7} stopColor={D.red} stopOpacity={0.35} /><stop offset={1} stopColor={D.red} stopOpacity={0} /></radialGradient>
        <radialGradient id="naheat"><stop offset={0} stopColor="#ff7a2a" stopOpacity={0.8} /><stop offset={1} stopColor="#ff7a2a" stopOpacity={0} /></radialGradient></defs>
      <path d={land} fill="#1c3442" stroke={D.line} strokeOpacity={0.6} strokeWidth={4} />
      {/* границы: Аляска | Канада | США */}
      <path d="M560 140 L560 420 M745 630 L1700 600" stroke={D.line} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="12 10" />
      <g clipPath="url(#naland)">
        {heat ? <ellipse cx={420} cy={180} rx={500 * heat} ry={260 * heat} fill="url(#naheat)" /> : null}
        {k > 0 ? <ellipse cx={lerp(430, 900, k)} cy={lerp(170, 640, k)} rx={80 + 620 * k} ry={60 + 420 * k} fill="url(#naspread)" /> : null}
        {k > 0 ? Array.from({ length: Math.round(10 + 80 * k) }, (_, i) => { const a = hash(i) * Math.PI * 2, r = Math.sqrt(hash(i + 7)); const cx = lerp(430, 900, k) + Math.cos(a) * r * (80 + 600 * k), cy = lerp(170, 640, k) + Math.sin(a) * r * (60 + 400 * k); return <circle key={i} cx={cx} cy={cy} r={5} fill={D.gold} opacity={0.7 + 0.3 * Math.sin(f / 6 + i)} />; }) : null}
      </g>
      {lines ? [0.35, 0.55, 0.75].map((q, i) => <line key={i} x1={600 + i * 120} y1={420 + i * 120} x2={1200 + i * 60} y2={480 + i * 140} stroke="#fff" strokeWidth={5} strokeDasharray="16 10" opacity={cl01(lines * 3 - i) * 0.8} />) : null}
      {arrows ? ["SEATTLE", "MONTANA", "COLORADO", "CALIFORNIA", "YUKON", "IDAHO"].map((m, i) => { const [ax, ay] = MAPP[m], [bx, by] = MAPP["NORTH SLOPE"], q = cl01(arrows * 1.4 - i * 0.08); return <line key={m} x1={ax} y1={ay} x2={lerp(ax, bx, q)} y2={lerp(ay, by, q)} stroke={D.gold} strokeWidth={6} strokeLinecap="round" opacity={0.9} />; }) : null}
      {marks.map((m) => { const [mx, my] = MAPP[m]; return <g key={m}><circle cx={mx} cy={my} r={12 + 3 * Math.sin(f / 5)} fill={D.gold} stroke={D.ink} strokeWidth={4} /><rect x={mx - m.length * 9 - 14} y={my + 20} width={m.length * 18 + 28} height={38} rx={19} fill={D.ink} opacity={0.85} /><text x={mx} y={my + 47} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={22} fill={D.white}>{m}</text></g>; })}
      <text x={300} y={260} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={D.grey} letterSpacing={6}>ALASKA</text>
      <text x={1100} y={380} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={D.grey} letterSpacing={6}>CANADA</text>
      <text x={1350} y={830} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={D.grey} letterSpacing={6}>USA</text>
    </g>
  );
};

// ===================================================================== экранные вставки (поверх камеры)
// карточка-схема: появляется в a, исчезает в b
export const Card: React.FC<{ x: number; y: number; w: number; h: number; a: number; b: number; title?: string; accent?: string; children?: React.ReactNode }> = ({ x, y, w, h, a, b, title, accent = D.line, children }) => {
  const { t } = useT(); if (t < a - 0.05 || t > b + 0.4) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0.0001, k)})`} opacity={Math.min(1, k)}>
      <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx={18} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#0b1824" fillOpacity={0.92} stroke={accent} strokeOpacity={0.7} strokeWidth={3} />
      {title ? <text x={-w / 2 + 28} y={-h / 2 + 44} fontFamily={mono} fontWeight={700} fontSize={30} fill={accent} letterSpacing={3}>{title}</text> : null}
      {children}
    </g>
  );
};
export const Stamp: React.FC<{ x: number; y: number; text: string; a: number; b: number; c?: string; rot?: number; size?: number }> = ({ x, y, text, a, b, c = D.red, rot = -6, size = 64 }) => {
  const { t } = useT(); if (t < a || t > b + 0.3) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3); const w = text.length * size * 0.72 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.4 - 0.4 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={10} fill="none" stroke={c} strokeWidth={8} />
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={c} letterSpacing={2}>{text}</text>
    </g>
  );
};
export const Label: React.FC<{ x: number; y: number; text: string; a: number; b?: number; c?: string; fg?: string; size?: number }> = ({ x, y, text, a, b = 1e9, c = D.ink, fg = D.white, size = 26 }) => {
  const { t } = useT(); if (t < a || t > b + 0.3) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3); const w = text.length * size * 0.72 + 40;
  return <g transform={`translate(${x} ${y}) scale(${Math.max(0.0001, k)})`}><rect x={-w / 2} y={-size} width={w} height={size * 1.8} rx={size * 0.9} fill={c} opacity={0.88} stroke={fg === D.white ? "#ffffff22" : "none"} strokeWidth={2} /><text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>;
};
export const BigNum: React.FC<{ x: number; y: number; text: string; a: number; b: number; c?: string; size?: number; sub?: string }> = ({ x, y, text, a, b, c = D.gold, size = 150, sub }) => {
  const { t } = useT(); if (t < a || t > b + 0.3) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3);
  return <g transform={`translate(${x} ${y}) scale(${Math.max(0.0001, k)})`}><text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={c} stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke">{text}</text>{sub ? <text x={0} y={size * 0.42} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={D.white} letterSpacing={4}>{sub}</text> : null}</g>;
};
// шапка: мелкая моноширинная строка по центру сверху + строка-пилюля под ней
export const Hud: React.FC<{ text: string; sub?: string; subC?: string }> = ({ text, sub, subC = D.gold }) => (
  <g>
    <text x={DW / 2} y={56} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#c9d6e2" opacity={0.85} letterSpacing={5}>{text}</text>
    {sub ? <g transform={`translate(${DW / 2} 98)`}><rect x={-sub.length * 9.5 - 26} y={-22} width={sub.length * 19 + 52} height={40} rx={20} fill={subC} /><text x={0} y={8} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={22} fill={D.ink}>{sub}</text></g> : null}
  </g>
);
// линия пульса
export const Pulse: React.FC<{ x: number; y: number; w: number; bpm: number; c?: string }> = ({ x, y, w, bpm, c = D.green }) => {
  const f = useCurrentFrame(); const per = Math.max(8, Math.round((60 / Math.max(bpm, 1)) * FPS));
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) { const fr = f - (120 - i); const ph = ((fr % per) + per) % per; const v = bpm <= 0 ? 0 : ph < 3 ? [-10, 60, -30][ph] : 0; pts.push(`${x + (i / 120) * w},${y - v}`); }
  return <polyline points={pts.join(" ")} fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" />;
};
// полоса-шкала
export const Bar: React.FC<{ x: number; y: number; w: number; v: number; c: string; label?: string }> = ({ x, y, w, v, c, label }) => (
  <g><rect x={x} y={y} width={w} height={22} rx={11} fill="#ffffff18" /><rect x={x} y={y} width={w * cl01(v)} height={22} rx={11} fill={c} />{label ? <text x={x} y={y - 12} fontFamily={mono} fontWeight={700} fontSize={22} fill={D.grey}>{label}</text> : null}</g>
);
export const Check: React.FC<{ x: number; y: number; on: boolean; c?: string }> = ({ x, y, on, c = D.green }) => (
  <g><rect x={x} y={y - 26} width={34} height={34} rx={6} fill="none" stroke={on ? c : D.grey} strokeWidth={4} />{on ? <path d={`M${x + 6} ${y - 10} l9 10 l16 -22`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}</g>
);
export { C, FPS, ease, pop, lerp, hash, useT, fontFamily };
