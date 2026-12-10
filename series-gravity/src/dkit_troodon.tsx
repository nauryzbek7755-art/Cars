// Детальный троодон и люди для фильма о динозавре: градиенты, текстура перьев, светотень, контровой свет.
import React from "react";
import { useCurrentFrame } from "remotion";

const G = { gold: "#ffc24a", ink: "#060b12" };
const RadGlow: React.FC<{ x: number; y: number; r: number; c: string; o?: number; id: string }> = ({ x, y, r, c, o = 0.6, id }) => (
  <><defs><radialGradient id={id}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>
);

type Pal = { top: string; mid: string; belly: string; dark: string; stripe: string; rim: string; leg: string };
const PAL: Record<string, Pal> = {
  n: { top: "#25343a", mid: "#3d535a", belly: "#8a9a92", dark: "#162126", stripe: "#a0532c", rim: "#9fd3e6", leg: "#2c3a3f" },
  f: { top: "#5b8396", mid: "#7fa9bb", belly: "#b8d6e2", dark: "#4a6e80", stripe: "#9cc8d8", rim: "#e8fbff", leg: "#6a90a2" },
  d: { top: "#121a1e", mid: "#1d292e", belly: "#38464a", dark: "#0b1114", stripe: "#5a3420", rim: "#4a6a78", leg: "#182226" },
  c: { top: "#55625e", mid: "#7d8c86", belly: "#b5c0b8", dark: "#3e4a46", stripe: "#a0532c", rim: "#cfe8ee", leg: "#4b5752" },
};

// x,y — точка между лап на земле; s — масштаб; walk — фаза шага; puff — распушённые перья; eye — свечение (0 = глаза закрыты)
export const Troodon: React.FC<{ x: number; y: number; s?: number; flip?: boolean; walk?: number; puff?: number; eye?: number; head?: number; crouch?: number; frozen?: boolean; chick?: boolean; dark?: number; run?: boolean }> =
  ({ x, y, s = 1, flip, walk = 0, puff = 0, eye = 1, head = 0, crouch = 0, frozen, chick, dark = 0 }) => {
    const f = useCurrentFrame();
    const key = frozen ? "f" : chick ? "c" : dark ? "d" : "n";
    const p = PAL[key];
    const uid = `tr${key}`;
    const breathe = frozen ? 0 : Math.sin(f / 14 + x * 0.01) * 3;
    const ph = walk ? f * 0.32 * walk : 0;
    const legA = walk ? Math.sin(ph) * 28 : 0, legB = walk ? Math.sin(ph + Math.PI) * 28 : 0;
    const bob = walk ? Math.abs(Math.sin(ph)) * 9 : 0;
    const hipY = -205 + crouch * 110 - bob;
    const tailSw = frozen ? 0 : Math.sin(f / 18 + x * 0.003) * 12;
    const hx = 150 + head * 10, hy = hipY - 122 + head * 30 + breathe * 0.5;
    const blink = !frozen && eye > 0 && (f + Math.round(x)) % 150 > 145;
    const leg = (dx: number, sw: number, back: boolean) => {
      const kx = dx + 26 + sw * 0.4, ky = hipY + 74 - crouch * 30, ax = dx - 8 + sw, ay = -42 + crouch * 10;
      const col = back ? p.dark : p.leg;
      return <g>
        <path d={`M${dx - 20} ${hipY - 6} Q${dx + 60} ${hipY + 10} ${kx + 8} ${ky} L${kx - 12} ${ky + 6} Q${dx + 6} ${hipY + 50} ${dx - 30} ${hipY + 26}Z`} fill={back ? p.dark : `url(#${uid}b)`} />
        <path d={`M${kx} ${ky} L${ax} ${ay}`} stroke={col} strokeWidth={15} strokeLinecap="round" />
        {[0.25, 0.5, 0.75].map((q) => <line key={q} x1={kx + (ax - kx) * q - 7} y1={ky + (ay - ky) * q} x2={kx + (ax - kx) * q + 7} y2={ky + (ay - ky) * q} stroke={p.dark} strokeWidth={2} opacity={0.6} />)}
        <path d={`M${ax} ${ay} L${ax + 6} -6 M${ax} ${ay} L${ax + 40} -4 M${ax} ${ay} L${ax + 32} -14`} stroke={col} strokeWidth={9} strokeLinecap="round" />
        <path d={`M${ax + 40} -4 l8 3 M${ax + 32} -14 l8 2`} stroke="#d8d2c4" strokeWidth={4} strokeLinecap="round" />
        {/* серповидный коготь поднят */}
        <path d={`M${ax + 6} ${ay + 12} q12 -30 36 -20 q-18 2 -26 22Z`} fill="#e6e0d2" stroke={p.dark} strokeWidth={2} />
      </g>;
    };
    // перья — короткие штрихи вдоль контура
    const fe = (cx: number, cy: number, n: number, len: number, ang: number, spread: number, col: string, w = 4) =>
      Array.from({ length: n }, (_, i) => { const a = ang + (i / (n - 1) - 0.5) * spread, r = len * (0.7 + ((i * 37) % 10) / 30); const ox = cx + Math.cos(a) * 6 * i * 0.3, oy = cy + Math.sin(a) * 2; return <path key={i} d={`M${ox} ${oy} q${Math.cos(a) * r * 0.5 + 4} ${Math.sin(a) * r * 0.5} ${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" />; });
    return (
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
        <defs>
          <linearGradient id={`${uid}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.top} /><stop offset="0.55" stopColor={p.mid} /><stop offset="1" stopColor={p.belly} /></linearGradient>
          <radialGradient id={`${uid}e`}><stop offset="0" stopColor="#fff3b0" /><stop offset="0.5" stopColor={frozen ? "#bfe6f2" : G.gold} /><stop offset="1" stopColor={frozen ? "#6a9cb0" : "#c77a12"} /></radialGradient>
        </defs>
        <ellipse cx={0} cy={4} rx={170} ry={16} fill="#000" opacity={0.32} />
        {leg(-6, legB, true)}
        {/* хвост с веером перьев */}
        <path d={`M-40 ${hipY - 36} Q-200 ${hipY - 70 + breathe} -340 ${hipY - 46 + tailSw} L-350 ${hipY - 28 + tailSw} Q-200 ${hipY + 8} -26 ${hipY + 34}Z`} fill={`url(#${uid}b)`} />
        <g>{fe(-340, hipY - 38 + tailSw, 9, 46 + puff * 20, Math.PI, 1.6, p.top, 6)}</g>
        {Array.from({ length: 12 }, (_, i) => { const tx = -60 - i * 24, ty = hipY - 44 - Math.sin(i / 3) * 10 + tailSw * (i / 12); return <path key={i} d={`M${tx} ${ty} l-14 ${-10 - puff * 12} l-6 14`} fill={p.dark} />; })}
        <path d={`M-110 ${hipY - 30} Q-220 ${hipY - 46} -320 ${hipY - 36 + tailSw}`} stroke={p.stripe} strokeWidth={6} fill="none" opacity={0.75} strokeDasharray="26 14" />
        {/* тело */}
        <path d={`M-70 ${hipY - 30} Q-40 ${hipY - 84 - puff * 14} 40 ${hipY - 74 - puff * 12} Q110 ${hipY - 60} 118 ${hipY - 10} Q120 ${hipY + 50} 40 ${hipY + 62} Q-40 ${hipY + 70} -80 ${hipY + 26}Z`} fill={`url(#${uid}b)`} />
        {Array.from({ length: 16 }, (_, i) => { const bx = -60 + i * 10, by = hipY - 70 - puff * 12 + Math.abs(i - 8) * 2.4; return <path key={i} d={`M${bx} ${by} l-6 ${-12 - puff * 14} l12 6`} fill={p.dark} />; })}
        {Array.from({ length: 22 }, (_, i) => { const bx = -54 + (i % 11) * 15, by = hipY - 36 + Math.floor(i / 11) * 28; return <path key={i} d={`M${bx} ${by} q6 8 2 16`} stroke={p.dark} strokeWidth={2.5} fill="none" opacity={0.45} />; })}
        <path d={`M-60 ${hipY - 60} Q20 ${hipY - 90} 100 ${hipY - 50}`} stroke={p.rim} strokeWidth={4} fill="none" opacity={0.35} />
        {/* шея с воротником перьев */}
        <path d={`M58 ${hipY - 50} Q110 ${hipY - 86} ${hx - 14} ${hy + 14} L${hx + 14} ${hy + 34} Q130 ${hipY - 30} 96 ${hipY + 6}Z`} fill={`url(#${uid}b)`} />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${68 + i * 12} ${hipY - 50 - i * 16} l${-14 - puff * 10} -6 l6 14`} fill={p.dark} />)}
        {/* голова */}
        <g transform={`translate(${hx} ${hy}) rotate(${head * 12})`}>
          <path d="M-44 -8 Q-30 -50 26 -40 Q76 -30 110 -2 Q104 8 80 12 Q40 22 0 22 Q-30 22 -44 -8Z" fill={`url(#${uid}b)`} />
          <path d="M-44 -8 Q-30 -50 26 -40 Q76 -30 110 -2" stroke={p.rim} strokeWidth={3} fill="none" opacity={0.4} />
          <path d="M14 12 Q60 16 104 2" stroke={p.dark} strokeWidth={4} fill="none" />
          {[28, 40, 52, 64, 76, 88].map((tx) => <path key={tx} d={`M${tx} 8 l3 8 l3 -8`} fill="#efe8d8" />)}
          <ellipse cx={96} cy={-8} rx={4} ry={2.5} fill={p.dark} />
          {[[40, -22], [56, -20], [70, -14], [48, -10], [62, -6]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={2} fill={p.dark} opacity={0.5} />)}
          <path d="M-44 -12 l-20 -18 l24 4 l-12 -20 l26 14 l-4 -16 l16 18" fill={p.dark} />
          <path d="M-10 -34 Q10 -44 32 -32" stroke={p.dark} strokeWidth={6} fill="none" strokeLinecap="round" />
          {!chick && eye > 0 && !frozen ? <RadGlow id={`${uid}g`} x={10} y={-16} r={70} c={G.gold} o={0.5 * eye} /> : null}
          {eye <= 0 && !frozen && !chick || blink ? <path d="M-8 -16 Q10 -6 28 -16" stroke={p.dark} strokeWidth={5} fill="none" strokeLinecap="round" /> : <>
            <circle cx={10} cy={-16} r={19} fill={p.dark} />
            <circle cx={10} cy={-16} r={16} fill={`url(#${uid}e)`} />
            <ellipse cx={12} cy={-16} rx={3.6} ry={13} fill="#120c04" />
            <circle cx={5} cy={-23} r={4.5} fill="#fff" opacity={0.9} /><circle cx={16} cy={-9} r={2} fill="#fff" opacity={0.6} />
          </>}
        </g>
        {/* рука-крыло с веером перьев */}
        <path d={`M70 ${hipY - 14} Q126 ${hipY + 6} 136 ${hipY + 42} L110 ${hipY + 50} Q84 ${hipY + 24} 50 ${hipY + 12}Z`} fill={p.dark} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${62 + i * 13} ${hipY + 2 + i * 6} l-8 ${30 + puff * 14 + i * 2}`} stroke={i % 2 ? p.stripe : p.dark} strokeWidth={7} strokeLinecap="round" />)}
        <path d={`M132 ${hipY + 44} l10 6 M126 ${hipY + 48} l8 8`} stroke="#d8d2c4" strokeWidth={3} strokeLinecap="round" />
        {leg(12, legA, false)}
        {chick ? <ellipse cx={0} cy={hipY} rx={130} ry={90} fill="#c6d0c8" opacity={0.18} /> : null}
      </g>
    );
  };

// люди: парка, капюшон с мехом, перчатки, ботинки, лицо; light — фонарь в руке
export const Human: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean; walk?: number; arm?: number; light?: boolean; hood?: boolean; coat?: boolean; hair?: string; skin?: string }> =
  ({ x, y, s = 1, c = "#ff8a1c", flip, walk = 0, arm = 0, light, hood, coat, hair = "#2a1a14", skin = "#f2cfa6" }) => {
    const f = useCurrentFrame();
    const sw = walk ? Math.sin(f * 0.3 * walk) * 16 : 0;
    const br = Math.sin(f / 15 + x) * 1.5;
    const hx = 40 + arm * 10, hy = -98 - arm * 42;
    const id = `hm${c.replace(/[^a-z0-9]/gi, "")}`;
    return (
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c} /><stop offset="0.65" stopColor={c} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></linearGradient>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6d0" stopOpacity={0.35} /><stop offset="1" stopColor="#fff6d0" stopOpacity={0} /></linearGradient></defs>
        <ellipse cx={0} cy={3} rx={40} ry={8} fill="#000" opacity={0.35} />
        {/* ноги и ботинки */}
        <path d={`M-10 -74 L${-12 + sw} -8 M10 -74 L${12 - sw} -8`} stroke="#1c2230" strokeWidth={16} strokeLinecap="round" />
        <path d={`M${-26 + sw} -2 h28 a6 6 0 0 0 -6 -12 h-16Z M${2 - sw} -2 h28 a6 6 0 0 0 -6 -12 h-16Z`} fill="#2a1e16" />
        {/* дальняя рука */}
        <path d="M-20 -136 Q-34 -110 -30 -86" stroke={c} strokeWidth={15} strokeLinecap="round" fill="none" /><circle cx={-30} cy={-84} r={8} fill="#1b1b22" />
        {/* корпус куртки */}
        <path d={`M-28 ${-158 + br} Q0 ${-168 + br} 28 ${-158 + br} L34 -64 Q0 -56 -34 -64Z`} fill={`url(#${id})`} />
        <line x1={0} y1={-156 + br} x2={0} y2={-62} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />
        {[-120, -96].map((yy) => <path key={yy} d={`M-30 ${yy} Q0 ${yy + 6} 30 ${yy}`} stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />)}
        {coat ? <path d="M-34 -64 L-38 -34 L38 -34 L34 -64Z" fill={c} /> : null}
        {/* ближняя рука */}
        <path d={`M20 -140 Q${30 + arm * 6} ${-118 - arm * 20} ${hx} ${hy}`} stroke={c} strokeWidth={16} strokeLinecap="round" fill="none" />
        <circle cx={hx} cy={hy} r={8.5} fill="#1b1b22" />
        {/* голова */}
        <g transform={`translate(0 ${-186 + br})`}>
          {hood ? <circle cx={0} cy={0} r={34} fill={c} /> : null}
          {hood ? <circle cx={4} cy={2} r={27} fill="none" stroke="#e8e0d0" strokeWidth={8} strokeDasharray="4 3" /> : null}
          <ellipse cx={4} cy={2} rx={22} ry={24} fill={skin} />
          {!hood ? <path d="M-22 -2 Q-24 -30 4 -30 Q28 -30 26 -4 Q20 -18 4 -18 Q-12 -18 -22 -2Z" fill={hair} /> : null}
          <path d="M6 -6 l10 -2 M-8 -6 l8 -1" stroke="#2a1a14" strokeWidth={3} strokeLinecap="round" />
          <circle cx={12} cy={1} r={2.8} fill="#111" /><circle cx={-2} cy={1} r={2.8} fill="#111" />
          <path d="M20 6 l4 6 l-5 1" stroke="#c99a74" strokeWidth={2.5} fill="none" />
          <path d="M4 15 q6 3 12 0" stroke="#7a4a3a" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <ellipse cx={-12} cy={10} rx={5} ry={3} fill="#ff9a8a" opacity={0.35} />
        </g>
        {light ? <g><path d={`M${hx + 4} ${hy - 6} L${hx + 520} ${hy - 160 - arm * 60} L${hx + 520} ${hy + 120 - arm * 60}Z`} fill={`url(#${id}l)`} /><rect x={hx - 4} y={hy - 8} width={20} height={10} rx={3} fill="#444" /><RadGlow id={`${id}fl`} x={hx + 14} y={hy - 3} r={30} c="#fff6d0" o={0.9} /></g> : null}
      </g>
    );
  };
