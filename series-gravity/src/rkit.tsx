// Набор для вертикального сериала «Иваныч. 20 дней» (9:16, 1080×1920): финансовые офферы.
// Принцип как у фильма о динозавре: серия — один мир (город ночью), камера едет между локациями, склейки не нужны.
// Мир по x: парковка ТЦ (0–1500) · комната Иваныча (1700–2900) · улица и метро (3100–4300) · пункт выдачи (4500–5700) · склад «Полка» (5900–7500).
import React, { useContext } from "react";
import { useCurrentFrame } from "remotion";
import { C, FPS, ease, pop, lerp, hash, useT, TCtx, fontFamily, Person } from "./lib";
import { camAt, CamKey, CamCtx, Par, Glow, Stars, Moon, Clouds, Gradient, sm, mono } from "./dkit";

export const RW = 1080, RH = 1920, GY = 1320;
export const R = {
  night: "#070b16", sky1: "#05070f", sky2: "#1a2140", wall: "#232a44", floor: "#141a2c", asphalt: "#1a1d26",
  gold: "#ffc933", red: "#ff4d57", green: "#34d17e", blue: "#4c8dff", white: "#f4f6fb", grey: "#7c86a2", ink: "#0d1020", purple: "#8b5cf6", teal: "#2bb3a8",
};
export const IVAN = { body: "#3b82f6", hair: "spiky" as const };
export const RUSTAM = { body: "#15161c", hair: "slick" as const, hairC: "#0c0c10", shades: true, chain: true };
export const LIZA = { body: "#8b5cf6", hair: "slick" as const, hairC: "#6a3a1a", glasses: true };
export const VERA = { body: "#b04a6a", hair: "slick" as const, hairC: "#c9c9c9", glasses: true };
export const SENYA = { body: "#34d17e", hair: "slick" as const, hairC: "#3a2a1a" };
const cl01 = (k: number) => Math.max(0, Math.min(1, k));

// камера по вертикальному миру
export const RCam: React.FC<{ keys: CamKey[]; children: React.ReactNode }> = ({ keys, children }) => {
  const t = useCurrentFrame() / FPS;
  const c = camAt(keys, t, 1.6);
  const sx = Math.sin(t * 0.7) * 5, sy = Math.cos(t * 0.53) * 4;
  return <g transform={`translate(${RW / 2 + sx} ${RH / 2 + sy}) scale(${c.z}) translate(${-c.x} ${-c.y})`}><CamCtx.Provider value={c}>{children}</CamCtx.Provider></g>;
};

// ===================================================================== город и небо
export const CitySky: React.FC<{ w?: number }> = ({ w = 8000 }) => (
  <g>
    <Gradient id="rsky" x={-1000} y={-1200} w={w + 2000} h={GY + 1200} top={R.sky1} bot={R.sky2} />
    <Par d={0.08}><Stars x={-1000} y={-1200} w={3000} h={1600} n={260} /></Par>
    <Par d={0.12}><Moon x={700} y={-120} r={70} /></Par>
    <Par d={0.25}><Clouds x={-1000} y={-300} w={4000} n={8} c="#151c36" o={0.9} /></Par>
    <Par d={0.35}><Skyline x={-1200} w={5200} base={GY - 120} h={560} c="#10162c" lit={0.25} seed={3} /></Par>
    <Par d={0.6}><Skyline x={-1000} w={8000} base={GY - 40} h={420} c="#171f3a" lit={0.4} seed={9} /></Par>
  </g>
);
export const Skyline: React.FC<{ x: number; w: number; base: number; h: number; c: string; lit?: number; seed?: number }> = ({ x, w, base, h, c, lit = 0.3, seed = 1 }) => {
  const f = useCurrentFrame(); const n = Math.ceil(w / 120);
  return <g>{Array.from({ length: n }, (_, i) => { const bw = 90 + hash(i + seed) * 70, bh = h * (0.35 + hash(i * 3 + seed) * 0.65), bx = x + i * 120;
    return <g key={i}><rect x={bx} y={base - bh} width={bw} height={bh + 60} fill={c} />{Array.from({ length: Math.floor(bh / 46) * 3 }, (_, j) => { const on = hash(i * 31 + j + seed) < lit + 0.05 * Math.sin(f / 90 + j); return on ? <rect key={j} x={bx + 12 + (j % 3) * 26} y={base - bh + 16 + Math.floor(j / 3) * 46} width={14} height={20} fill="#ffd27a" opacity={0.75} /> : null; })}</g>; })}</g>;
};
export const Ground: React.FC<{ x: number; w: number; c?: string }> = ({ x, w, c = R.asphalt }) => (
  <g><rect x={x} y={GY} width={w} height={1400} fill={c} /><rect x={x} y={GY} width={w} height={8} fill="#2c3352" /></g>
);
export const Lamp: React.FC<{ x: number; h?: number; on?: boolean }> = ({ x, h = 520, on = true }) => {
  const f = useCurrentFrame(); const fl = on ? 0.9 + 0.1 * Math.sin(f / 3 + x) : 0;
  return <g><rect x={x - 7} y={GY - h} width={14} height={h} fill="#2a3048" /><path d={`M${x} ${GY - h} q60 -10 90 20`} stroke="#2a3048" strokeWidth={10} fill="none" />
    {on ? <><path d={`M${x + 90} ${GY - h + 26} L${x - 90} ${GY} L${x + 270} ${GY}Z`} fill="#ffe7a0" opacity={0.08 * fl} /><Glow x={x + 90} y={GY - h + 26} r={110} c="#ffe7a0" o={0.5 * fl} /></> : null}
    <rect x={x + 70} y={GY - h + 14} width={40} height={14} rx={6} fill={on ? "#fff3c4" : "#444"} /></g>;
};

// ===================================================================== машины
// чёрный Порше; rev — белые задние огни (едет назад), scratch — царапина на левом боку
export const Porsche: React.FC<{ x: number; y?: number; s?: number; rev?: number; scratch?: boolean; flip?: boolean; head?: boolean }> = ({ x, y = GY, s = 1, rev = 0, scratch = true, flip, head = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <defs><linearGradient id="pbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3e4c" /><stop offset="0.45" stopColor="#14161e" /><stop offset="1" stopColor="#07080c" /></linearGradient></defs>
      <ellipse cx={0} cy={4} rx={330} ry={22} fill="#000" opacity={0.5} />
      {head ? <path d="M300 -86 L820 -150 L820 30Z" fill="#fff6d0" opacity={0.08} /> : null}
      <path d="M-320 -40 Q-330 -96 -250 -110 L-140 -120 Q-60 -190 60 -186 Q170 -180 240 -116 L300 -104 Q336 -90 330 -40 L330 -20 L-320 -20Z" fill="url(#pbody)" />
      <path d="M-120 -124 Q-50 -176 56 -174 Q150 -168 206 -122Z" fill="#1d2a3a" stroke="#4a5670" strokeWidth={3} />
      <path d="M-40 -168 L-30 -124 M80 -172 L90 -122" stroke="#4a5670" strokeWidth={3} />
      <path d="M-250 -108 Q40 -128 300 -102" stroke="#7a8098" strokeWidth={3} fill="none" opacity={0.6} />
      {scratch ? <path d="M-230 -64 L-40 -78 L60 -70" stroke="#c8ccd8" strokeWidth={4} fill="none" opacity={0.9} strokeDasharray="22 6 40 5" /> : null}
      {/* задние огни: красные, белые при заднем ходе */}
      <rect x={-326} y={-82} width={22} height={18} rx={4} fill={rev ? "#ffffff" : "#ff2a3a"} />
      <Glow x={-320} y={-74} r={rev ? 140 : 70} c={rev ? "#ffffff" : "#ff2a3a"} o={rev ? 0.6 : 0.4} />
      <rect x={300} y={-84} width={24} height={14} rx={5} fill="#fff6d0" />
      {[-200, 200].map((wx) => <g key={wx}><circle cx={wx} cy={-20} r={44} fill="#0a0a0e" /><circle cx={wx} cy={-20} r={26} fill="#6b7088" /><g transform={`rotate(${(f * (rev ? -4 : 0)) % 360} ${wx} -20)`}>{[0, 72, 144, 216, 288].map((a) => <line key={a} x1={wx} y1={-20} x2={wx + Math.cos((a * Math.PI) / 180) * 22} y2={-20 + Math.sin((a * Math.PI) / 180) * 22} stroke="#2a2c38" strokeWidth={5} />)}</g></g>)}
      <text x={20} y={-44} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={16} fill="#5a6078">● ●●● ●●</text>
    </g>
  );
};
export const Car: React.FC<{ x: number; y?: number; c?: string; s?: number; flip?: boolean }> = ({ x, y = GY, c = "#3b4a6a", s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={250} ry={16} fill="#000" opacity={0.4} />
    <path d="M-240 -30 Q-240 -90 -170 -96 L-110 -100 Q-60 -170 40 -168 Q120 -164 170 -100 L220 -92 Q250 -80 246 -30 L246 -16 L-240 -16Z" fill={c} />
    <path d="M-96 -104 Q-40 -156 36 -156 Q100 -152 146 -104Z" fill="#1d2a3a" />
    {[-150, 150].map((wx) => <g key={wx}><circle cx={wx} cy={-16} r={36} fill="#0a0a0e" /><circle cx={wx} cy={-16} r={18} fill="#5a6078" /></g>)}
  </g>
);
export const Scooter: React.FC<{ x: number; y?: number; s?: number; fallen?: boolean }> = ({ x, y = GY, s = 1, fallen }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${fallen ? -80 : 0} 0 -10)`}>
    <line x1={-70} y1={-14} x2={70} y2={-14} stroke="#20c070" strokeWidth={14} strokeLinecap="round" />
    <line x1={64} y1={-14} x2={50} y2={-170} stroke="#20c070" strokeWidth={10} strokeLinecap="round" /><line x1={28} y1={-172} x2={74} y2={-168} stroke="#222" strokeWidth={10} strokeLinecap="round" />
    <circle cx={-64} cy={-10} r={18} fill="#111" /><circle cx={66} cy={-10} r={18} fill="#111" />
    <rect x={-40} y={-30} width={60} height={14} rx={6} fill="#fff" /><text x={-10} y={-18} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={12} fill="#20c070">GO</text>
  </g>
);

// ===================================================================== локации
export const Mall: React.FC<{ x: number }> = ({ x }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x} y={GY - 880} width={1400} height={880} fill="#1b2140" />
      <rect x={x} y={GY - 880} width={1400} height={40} fill="#262e56" />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}${c}`} x={x + 40 + c * 150} y={GY - 820 + r * 120} width={110} height={80} fill={hash(r * 9 + c) < 0.55 ? "#3d4a8a" : "#202848"} opacity={0.9} />))}
      <rect x={x + 420} y={GY - 980} width={560} height={110} rx={16} fill="#0d1020" stroke={R.purple} strokeWidth={6} />
      <Glow x={x + 700} y={GY - 925} r={420} c={R.purple} o={0.35 + 0.05 * Math.sin(f / 8)} />
      <text x={x + 700} y={GY - 905} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={70} fill="#e9dcff">ТЦ ГАЛАКТИКА</text>
      <rect x={x + 560} y={GY - 260} width={280} height={260} fill="#ffe7a0" opacity={0.45} /><rect x={x + 696} y={GY - 260} width={8} height={260} fill="#1b2140" />
      {/* разметка парковки */}
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={x + 40 + i * 180} y1={GY + 20} x2={x + 10 + i * 180} y2={GY + 260} stroke="#e8e0c0" strokeWidth={6} opacity={0.35} />)}
    </g>
  );
};
export const Room: React.FC<{ x: number; lamp?: boolean; screen?: number }> = ({ x, lamp = true, screen = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x} y={GY - 1100} width={1200} height={1100} fill={R.wall} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={x + i * 100} y={GY - 1100} width={4} height={1100} fill="#000" opacity={0.08} />)}
      {/* окно с ночным городом */}
      <rect x={x + 90} y={GY - 980} width={420} height={520} fill="#070b18" stroke="#3a4266" strokeWidth={14} />
      <Skyline x={x + 96} w={408} base={GY - 466} h={300} c="#141c38" lit={0.45} seed={21} />
      <rect x={x + 296} y={GY - 980} width={8} height={520} fill="#3a4266" />
      <Moon x={x + 420} y={GY - 880} r={30} />
      {/* постер, полка */}
      <rect x={x + 640} y={GY - 960} width={200} height={270} fill="#c94a4a" opacity={0.75} transform={`rotate(3 ${x + 740} ${GY - 820})`} /><text x={x + 740} y={GY - 800} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill="#fff" transform={`rotate(3 ${x + 740} ${GY - 820})`}>DREAM</text>
      <rect x={x + 900} y={GY - 760} width={240} height={12} fill="#5a4030" />{[0, 1, 2, 3].map((i) => <rect key={i} x={x + 910 + i * 50} y={GY - 830} width={36} height={70} fill={["#4c8dff", "#ffc933", "#34d17e", "#ff4d57"][i]} />)}
      {/* кровать */}
      <rect x={x + 60} y={GY - 230} width={480} height={150} rx={20} fill="#3a4a7a" /><rect x={x + 60} y={GY - 270} width={140} height={70} rx={24} fill="#e8eef8" /><rect x={x + 60} y={GY - 90} width={480} height={90} fill="#2a2030" />
      {/* стол с ноутбуком */}
      <rect x={x + 680} y={GY - 360} width={460} height={20} fill="#6b4a30" /><rect x={x + 700} y={GY - 340} width={18} height={340} fill="#4a3020" /><rect x={x + 1100} y={GY - 340} width={18} height={340} fill="#4a3020" />
      <path d={`M${x + 820} ${GY - 360} L${x + 1000} ${GY - 360} L${x + 980} ${GY - 500} L${x + 840} ${GY - 500}Z`} fill="#1a1e2a" />
      <rect x={x + 848} y={GY - 492} width={124} height={124} fill="#7ab0ff" opacity={0.85 * screen} />
      <Glow x={x + 910} y={GY - 430} r={300} c="#7ab0ff" o={0.25 * screen} />
      {lamp ? <g><path d={`M${x + 1060} ${GY - 360} L${x + 1060} ${GY - 520} L${x + 1010} ${GY - 560}`} stroke="#ccc" strokeWidth={8} fill="none" /><path d={`M${x + 980} ${GY - 590} L${x + 1050} ${GY - 590} L${x + 1030} ${GY - 540} L${x + 1000} ${GY - 540}Z`} fill="#ffc933" /><Glow x={x + 1015} y={GY - 520} r={200} c="#ffe7a0" o={0.3 + 0.03 * Math.sin(f / 9)} /></g> : null}
      <rect x={x} y={GY} width={1200} height={600} fill="#2a2234" /><rect x={x} y={GY} width={1200} height={10} fill="#3a3046" />
    </g>
  );
};
export const Metro: React.FC<{ x: number; ad?: string }> = ({ x, ad = "ОТКРОЙТЕ ИП — 5 000 НА СЧЁТ" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x + 40} y={GY - 520} width={460} height={520} fill="#20284a" /><rect x={x + 40} y={GY - 560} width={460} height={60} fill="#c93a3a" />
      <text x={x + 270} y={GY - 512} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={54} fill="#fff">М  МЕТРО</text>
      <rect x={x + 150} y={GY - 360} width={240} height={360} fill="#ffe7a0" opacity={0.35} />
      {/* остановка с рекламой */}
      <rect x={x + 620} y={GY - 640} width={14} height={640} fill="#3a4266" /><rect x={x + 1000} y={GY - 640} width={14} height={640} fill="#3a4266" />
      <rect x={x + 600} y={GY - 660} width={440} height={30} fill="#3a4266" />
      <rect x={x + 650} y={GY - 600} width={340} height={430} rx={10} fill="#fff8e8" />
      <Glow x={x + 820} y={GY - 380} r={320} c="#fff8e8" o={0.25 + 0.04 * Math.sin(f / 7)} />
      <rect x={x + 650} y={GY - 600} width={340} height={90} rx={10} fill="#1f6fd6" /><text x={x + 820} y={GY - 542} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={34} fill="#fff">БАНК</text>
      {ad.split("—").map((ln, i) => <text key={i} x={x + 820} y={GY - 440 + i * 80} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={i ? 64 : 40} fill={i ? R.red : R.ink}>{ln.trim()}</text>)}
      <rect x={x + 640} y={GY - 120} width={360} height={20} fill="#3a4266" />
    </g>
  );
};
export const Box: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string }> = ({ x, y, w = 90, h = 70, c = "#c9955a" }) => (
  <g><rect x={x} y={y - h} width={w} height={h} fill={c} stroke="#7a5a30" strokeWidth={3} /><rect x={x + w / 2 - 8} y={y - h} width={16} height={h} fill="#e8d0a0" opacity={0.6} /></g>
);
export const PickupPoint: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x} y={GY - 700} width={1100} height={700} fill="#2a1f4a" />
    <rect x={x} y={GY - 760} width={1100} height={80} fill={R.purple} /><text x={x + 550} y={GY - 704} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={52} fill="#fff">ПУНКТ ВЫДАЧИ</text>
    <Glow x={x + 550} y={GY - 720} r={500} c={R.purple} o={0.3} />
    <rect x={x + 80} y={GY - 600} width={940} height={600} fill="#ffe7a0" opacity={0.18} />
    {[0, 1, 2, 3].map((r) => Array.from({ length: 6 }, (_, i) => <Box key={`${r}${i}`} x={x + 120 + i * 140} y={GY - 460 + r * 0 - (r % 2) * 0} w={110} h={70 + (i % 3) * 20} c={["#c9955a", "#b88446", "#d9a96a"][(i + r) % 3]} />)).slice(0, 1)}
    {[0, 1, 2].map((r) => <rect key={r} x={x + 100} y={GY - 460 + r * 130} width={900} height={12} fill="#5a4a7a" />)}
    {Array.from({ length: 12 }, (_, i) => <Box key={i} x={x + 120 + (i % 6) * 140} y={GY - 340 + Math.floor(i / 6) * 130} w={100} h={60 + (i % 3) * 14} />)}
  </g>
);
export const Warehouse: React.FC<{ x: number; open?: boolean }> = ({ x }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x} y={GY - 1100} width={1600} height={1100} fill="#1d2430" />
      <rect x={x} y={GY - 1160} width={1600} height={80} fill="#ffc933" /><text x={x + 800} y={GY - 1100} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={64} fill={R.ink}>ФУЛФИЛМЕНТ «ПОЛКА»</text>
      {[0, 1, 2].map((i) => <rect key={i} x={x + 200 + i * 500} y={GY - 1060} width={200} height={14} rx={7} fill="#e8f6ff" opacity={0.7} />)}
      {[0, 1].map((rk) => <g key={rk}>{[0, 1, 2, 3].map((r) => <rect key={r} x={x + 60 + rk * 560} y={GY - 900 + r * 220} width={480} height={14} fill="#ff8a1c" />)}<rect x={x + 60 + rk * 560} y={GY - 900} width={14} height={900} fill="#2a5aa0" /><rect x={x + 526 + rk * 560} y={GY - 900} width={14} height={900} fill="#2a5aa0" />
        {Array.from({ length: 16 }, (_, i) => <Box key={i} x={x + 84 + rk * 560 + (i % 4) * 112} y={GY - 900 + Math.floor(i / 4) * 220} w={96} h={80 + (i % 3) * 30} c={["#c9955a", "#b88446", "#d9a96a"][(i + rk) % 3]} />)}</g>)}
      {/* офис Веры Сергеевны */}
      <rect x={x + 1180} y={GY - 600} width={400} height={600} fill="#2a3346" stroke="#3a4560" strokeWidth={6} />
      <rect x={x + 1220} y={GY - 300} width={320} height={16} fill="#6b4a30" />
      <path d={`M${x + 1320} ${GY - 300} L${x + 1440} ${GY - 300} L${x + 1430} ${GY - 390} L${x + 1330} ${GY - 390}Z`} fill="#1a1e2a" /><rect x={x + 1338} y={GY - 384} width={84} height={78} fill="#7ab0ff" opacity={0.8} />
      <Glow x={x + 1380} y={GY - 340} r={180} c="#7ab0ff" o={0.25} />
      {/* погрузчик едет туда-сюда */}
      <g transform={`translate(${x + 300 + Math.sin(f / 60) * 200} ${GY})`}><rect x={-60} y={-110} width={120} height={80} fill="#ffc933" /><rect x={60} y={-160} width={10} height={160} fill="#333" /><rect x={60} y={-30} width={70} height={10} fill="#333" /><circle cx={-36} cy={-16} r={18} fill="#111" /><circle cx={40} cy={-16} r={18} fill="#111" /></g>
    </g>
  );
};

// ===================================================================== люди
export const Who: React.FC<React.ComponentProps<typeof Person>> = (p) => <Person {...p} />;

// ===================================================================== экранные вставки
export const RCard: React.FC<{ x?: number; y: number; w?: number; h: number; a: number; b: number; title?: string; accent?: string; children?: React.ReactNode }> = ({ x = 540, y, w = 940, h, a, b, title, accent = R.gold, children }) => {
  const { t } = useT(); if (t < a - 0.05 || t > b + 0.4) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3); if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0.0001, k)})`} opacity={Math.min(1, k)}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={34} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#0e1428" fillOpacity={0.94} stroke={accent} strokeOpacity={0.8} strokeWidth={5} />
      {title ? <text x={-w / 2 + 40} y={-h / 2 + 62} fontFamily={mono} fontWeight={700} fontSize={34} fill={accent} letterSpacing={3}>{title}</text> : null}
      {children}
    </g>
  );
};
export const RStamp: React.FC<{ x?: number; y: number; text: string; a: number; b: number; c?: string; rot?: number; size?: number }> = ({ x = 540, y, text, a, b, c = R.red, rot = -5, size = 80 }) => {
  const { t } = useT(); if (t < a || t > b + 0.3) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3); const w = text.length * size * 0.7 + 70;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.4 - 0.4 * Math.min(1, k)})`} opacity={Math.min(1, k)}><rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={14} fill="#000" opacity={0.25} /><rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={14} fill="none" stroke={c} strokeWidth={10} /><text x={0} y={size * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={c}>{text}</text></g>;
};
export const RBig: React.FC<{ x?: number; y: number; text: string; a: number; b: number; c?: string; size?: number; sub?: string }> = ({ x = 540, y, text, a, b, c = R.gold, size = 170, sub }) => {
  const { t } = useT(); if (t < a || t > b + 0.3) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3);
  return <g transform={`translate(${x} ${y}) scale(${Math.max(0.0001, k)})`}><text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={c} stroke="#000" strokeOpacity={0.55} strokeWidth={8} paintOrder="stroke">{text}</text>{sub ? <text x={0} y={size * 0.45} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={38} fill={R.white} letterSpacing={3}>{sub}</text> : null}</g>;
};
export const RPill: React.FC<{ x?: number; y: number; text: string; a: number; b?: number; c?: string; fg?: string; size?: number }> = ({ x = 540, y, text, a, b = 1e9, c = R.ink, fg = R.white, size = 40 }) => {
  const { t } = useT(); if (t < a || t > b + 0.3) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3); const w = text.length * size * 0.66 + 60;
  return <g transform={`translate(${x} ${y}) scale(${Math.max(0.0001, k)})`}><rect x={-w / 2} y={-size} width={w} height={size * 1.8} rx={size * 0.9} fill={c} opacity={0.92} /><text x={0} y={size * 0.34} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>;
};
// правило серии: «ПЕРВОЕ · ТЕКСТ» плашкой сверху, пока идёт абзац
export const Rule: React.FC<{ n: number; text: string; a: number; b: number }> = ({ n, text, a, b }) => {
  const { t } = useT(); if (t < a || t > b + 0.3) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3);
  const w = 1000, fs = Math.min(48, Math.floor(800 / (text.length * 0.64)));
  return <g transform={`translate(540 266) scale(${Math.max(0.0001, k)})`}><rect x={-w / 2} y={-62} width={w} height={124} rx={24} fill={R.gold} /><rect x={-w / 2} y={-62} width={140} height={124} rx={24} fill={R.ink} /><text x={-w / 2 + 70} y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={76} fill={R.gold}>{n}</text>
    <text x={-w / 2 + 164} y={fs * 0.36} fontFamily={fontFamily} fontWeight={900} fontSize={fs} fill={R.ink}>{text}</text></g>;
};
// телефон с экраном по центру
export const Phone: React.FC<{ a: number; b: number; y?: number; title?: string; children?: React.ReactNode; accent?: string }> = ({ a, b, y = 880, title, children, accent = R.blue }) => {
  const { t } = useT(); if (t < a - 0.05 || t > b + 0.4) return null;
  const k = pop(t, a) * cl01((b + 0.3 - t) / 0.3); if (k <= 0.01) return null;
  return (
    <g transform={`translate(540 ${y + (1 - Math.min(1, k)) * 300}) rotate(${(1 - Math.min(1, k)) * 6}) scale(0.88)`} opacity={Math.min(1, k)}>
      <rect x={-330} y={-560} width={660} height={1120} rx={70} fill="#06080e" stroke="#2c3352" strokeWidth={6} />
      <rect x={-300} y={-520} width={600} height={1040} rx={44} fill="#f4f6fb" />
      <rect x={-70} y={-540} width={140} height={22} rx={11} fill="#06080e" />
      <rect x={-300} y={-520} width={600} height={120} rx={44} fill={accent} /><rect x={-300} y={-440} width={600} height={40} fill={accent} />
      {title ? <text x={0} y={-440} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={38} fill="#fff">{title}</text> : null}
      <g transform="translate(0 -380)">{children}</g>
    </g>
  );
};
// строка в экране телефона
export const Row: React.FC<{ y: number; l: string; r?: string; rc?: string; on?: boolean; sub?: string }> = ({ y, l, r, rc = R.ink, on = true, sub }) => on ? (
  <g><rect x={-270} y={y} width={540} height={sub ? 120 : 96} rx={20} fill="#e6eaf4" /><text x={-240} y={y + 58} fontFamily={fontFamily} fontWeight={800} fontSize={32} fill={R.ink}>{l}</text>{sub ? <text x={-240} y={y + 98} fontFamily={mono} fontWeight={700} fontSize={22} fill={R.grey}>{sub}</text> : null}{r ? <text x={240} y={y + 60} textAnchor="end" fontFamily={fontFamily} fontWeight={900} fontSize={36} fill={rc}>{r}</text> : null}</g>
) : null;
export const Msg: React.FC<{ y: number; lines: string[]; me?: boolean; c?: string; on?: boolean }> = ({ y, lines, me, c, on = true }) => {
  if (!on) return null;
  const w = Math.min(520, Math.max(...lines.map((l) => l.length)) * 19 + 60), h = lines.length * 44 + 36;
  const x = me ? 270 - w : -270;
  return <g><rect x={x} y={y} width={w} height={h} rx={26} fill={c ?? (me ? "#4c8dff" : "#e6eaf4")} />{lines.map((l, i) => <text key={i} x={x + 28} y={y + 52 + i * 44} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={me ? "#fff" : R.ink}>{l}</text>)}</g>;
};

// шапка: день, долг, заработано
export const RHud: React.FC<{ day: number; earned: string; hold?: boolean }> = ({ day, earned, hold }) => (
  <g>
    <text x={540} y={92} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill="#c9d6e2" letterSpacing={6}>ДЕНЬ {day} ИЗ 20</text>
    <g transform="translate(540 160)">
      <rect x={-440} y={-40} width={880} height={80} rx={40} fill="#000" opacity={0.55} stroke="#2c3352" strokeWidth={3} />
      <text x={-220} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={38} fill={R.red}>ДОЛГ 800 000</text>
      <line x1={0} y1={-26} x2={0} y2={26} stroke="#2c3352" strokeWidth={3} />
      <text x={220} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={38} fill={hold ? R.gold : R.green}>{hold ? "ХОЛД " : "ЕСТЬ "}{earned}</text>
    </g>
  </g>
);
export { C, FPS, ease, pop, lerp, hash, useT, TCtx, fontFamily, Person, Glow, sm, mono, Par, CamKey };
