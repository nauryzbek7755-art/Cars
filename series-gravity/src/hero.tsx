// HD-персонаж: контур, одежда с деталями, глаза с белками и зрачками, руки на двух суставах (простая IK).
// (x,y) — точка между ступнями. Рост при s=1 ≈ 600 px. Координаты рук — относительно (x,y), до отражения flip.
import React from "react";
import { useCurrentFrame } from "remotion";
import { O, Ci, Pth, Ln, Bx, dark, light } from "./hd";

export type HExpr = "neutral" | "worry" | "shock" | "think" | "smirk" | "sad" | "focus" | "relief" | "whisper";
export type Look = { skin?: string; hair?: "short" | "mess" | "long" | "bun"; hairC?: string; top?: string; pants?: string; shoes?: string; glasses?: boolean; stubble?: boolean; hood?: boolean; jacket?: boolean; stripes?: string; scarf?: string; hat?: "police" | "beanie" | "turban" | "bush" | "cap"; hatC?: string; beard?: boolean; socks?: boolean; puffer?: boolean; mous?: boolean; old?: boolean };
export type HoldItem = "phone" | "cash" | "pen" | "card" | "trash" | "duffel" | "box" | "none";
export const TEMA_L: Look = { skin: "#f2c9a4", hair: "mess", hairC: "#4a2e1c", top: "#2f8f7f", pants: "#34465e", shoes: "#e9e6df", glasses: true, stubble: true, hood: true };
export const GLEB_L: Look = { skin: "#e9bd96", hair: "short", hairC: "#17141a", top: "#3c4250", pants: "#2a2d34", shoes: "#30333a", jacket: true };
export const CROWD_L = (i: number): Look => ({ skin: ["#f2c9a4", "#e3b08a", "#d9a07a", "#f5d2b4"][i % 4], hair: (["short", "long", "mess", "bun"] as const)[i % 4], hairC: ["#2a1a14", "#6a4a2a", "#111", "#8a8a8a"][i % 4],
  top: ["#7a4a5a", "#3a6a9a", "#6a7a3a", "#9a6a3a", "#5a4a8a", "#3a8a7a", "#a05a3a", "#4a5a7a"][i % 8], pants: ["#2a2d34", "#34465e", "#4a3a2a"][i % 3], shoes: ["#30333a", "#e9e6df", "#6a4a2a"][i % 3], jacket: i % 2 === 0, hood: i % 3 === 1 });

type P = [number, number];
const clampReach = (s: P, h: P, L: number): P => { const dx = h[0] - s[0], dy = h[1] - s[1], d = Math.hypot(dx, dy); return d <= L ? h : [s[0] + (dx * L) / d, s[1] + (dy * L) / d]; };
const elbowOf = (s: P, h: P, l1: number, l2: number, side: number): P => {
  const dx = h[0] - s[0], dy = h[1] - s[1], d = Math.max(44, Math.hypot(dx, dy)), ux = dx / d, uy = dy / d;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), hgt = Math.sqrt(Math.max(0, l1 * l1 - a * a)), nx = -uy, ny = ux;
  const q = (nx * side + ny * 0.75) / 1.25, f = Math.max(-1, Math.min(1, q * 3.5));
  // кисть близко к плечу (предмет у груди, телефон у лица): плечо висит вниз, предплечье идёт к зрителю и вверх
  const w = Math.max(0, Math.min(1, (165 - d) / 80)), ex = s[0] + ux * a + nx * hgt * f, ey = s[1] + uy * a + ny * hgt * f;
  return [ex + (s[0] + side * 24 - ex) * w, ey + (s[1] + 94 - ey) * w];
};

const Eyes: React.FC<{ expr: HExpr; blink: boolean; gx: number; gy: number; glasses?: boolean }> = ({ expr, blink, gx, gy, glasses }) => {
  const wide = expr === "shock" ? 1.25 : expr === "focus" || expr === "smirk" ? 0.8 : 1;
  const lid = blink ? 1 : expr === "smirk" ? 0.35 : expr === "focus" ? 0.3 : expr === "sad" ? 0.3 : expr === "whisper" ? 0.2 : 0;
  return <g>{[-30, 30].map((ex) => { const rx = 17 * wide, ry = 21 * wide;
    return <g key={ex}>
      <ellipse cx={ex} cy={-4} rx={rx} ry={ry} fill="#fff" stroke={O} strokeWidth={3.5} />
      <circle cx={ex + gx * 7} cy={-2 + gy * 6} r={expr === "shock" ? 6 : 8.5} fill={O} />
      <circle cx={ex + gx * 7 - 3} cy={-6 + gy * 6} r={2.6} fill="#fff" />
      {lid > 0 ? <path d={`M${ex - rx - 2} ${-4 - ry - 2} H${ex + rx + 2} V${-4 - ry + 2 * ry * lid} Q${ex} ${-4 - ry + 2 * ry * lid + 6} ${ex - rx - 2} ${-4 - ry + 2 * ry * lid}Z`} fill="var(--skin)" stroke={O} strokeWidth={3} /> : null}
    </g>; })}
    {glasses ? <g fill="none" stroke={O} strokeWidth={4.5}><rect x={-56} y={-30} width={52} height={46} rx={14} /><rect x={4} y={-30} width={52} height={46} rx={14} /><path d="M-4 -12 Q0 -16 4 -12" /><path d="M-56 -14 L-74 -18 M56 -14 L74 -18" /></g> : null}
  </g>;
};
const Brows: React.FC<{ expr: HExpr }> = ({ expr }) => {
  const m: Record<HExpr, [number, number, number]> = { neutral: [0, 0, 0], worry: [10, -8, 4], shock: [-12, 0, 0], think: [2, 8, -6], smirk: [-2, 6, -4], sad: [10, -10, 6], focus: [-6, 10, 2], relief: [-4, 0, 0], whisper: [6, -4, 2] };
  const [lift, tiltIn, bump] = m[expr];
  return <g stroke={O} strokeWidth={7} strokeLinecap="round" fill="none">
    <path d={`M-50 ${-40 - lift + tiltIn * 0.2} Q-32 ${-50 - lift - bump} -12 ${-40 - lift - tiltIn}`} />
    <path d={`M12 ${-40 - lift - tiltIn} Q32 ${-50 - lift - bump} 50 ${-40 - lift + tiltIn * 0.2}`} />
  </g>;
};
const Mouth: React.FC<{ expr: HExpr; talk: number }> = ({ expr, talk }) => {
  const o = talk;
  if (expr === "shock") return <ellipse cx={0} cy={44} rx={13} ry={16 + o * 4} fill="#6a1e26" stroke={O} strokeWidth={3.5} />;
  if (o > 0.15) return <g><path d={`M-18 40 Q0 ${44 + 18 * o} 18 40 Q0 ${36 - 2 * o} -18 40Z`} fill="#6a1e26" stroke={O} strokeWidth={3.5} strokeLinejoin="round" /><path d={`M-10 ${40 + 8 * o} Q0 ${44 + 12 * o} 10 ${40 + 8 * o}`} fill="none" stroke="#e8707a" strokeWidth={4} /></g>;
  switch (expr) {
    case "smirk": return <Ln d="M-14 44 Q6 48 20 34" w={4.5} />;
    case "relief": return <Ln d="M-18 38 Q0 54 18 38" w={4.5} />;
    case "sad": case "worry": return <Ln d="M-16 48 Q0 36 16 48" w={4.5} />;
    case "think": return <Ln d="M-10 44 Q4 40 16 44" w={4.5} />;
    case "whisper": return <ellipse cx={0} cy={44} rx={7} ry={6} fill="#6a1e26" stroke={O} strokeWidth={3} />;
    default: return <Ln d="M-14 44 H14" w={4.5} />;
  }
};
const Hair: React.FC<{ look: Look; back?: boolean }> = ({ look, back }) => {
  const c = look.hairC ?? "#3a2618", st = look.hair ?? "short";
  if (back) return st === "long" ? <Pth d="M-84 -20 Q-96 80 -70 120 L70 120 Q96 80 84 -20Z" c={dark(c, 0.85)} /> : st === "bun" ? <Ci x={0} y={-96} r={34} c={c} /> : null;
  if (st === "mess") return <g><Pth d="M-86 -2 Q-92 -92 -20 -104 L-8 -122 L10 -102 L30 -118 L40 -96 Q92 -88 86 -6 Q70 -48 34 -54 Q40 -36 20 -32 Q8 -58 -24 -54 Q-30 -40 -50 -42 Q-70 -36 -86 -2Z" c={c} />
    <Ln d="M-40 -84 Q-10 -94 20 -86" w={4} c={light(c, 1.35)} /></g>;
  if (st === "long") return <Pth d="M-88 30 Q-100 -96 0 -100 Q100 -96 88 30 Q76 -30 40 -50 Q0 -30 -36 -52 Q-74 -30 -88 30Z" c={c} />;
  if (st === "bun") return <Pth d="M-86 -6 Q-90 -96 0 -98 Q90 -96 86 -6 Q60 -52 0 -54 Q-60 -52 -86 -6Z" c={c} />;
  return <g><Pth d="M-86 -10 Q-88 -98 0 -100 Q88 -98 86 -10 Q80 -46 56 -58 L40 -46 L28 -62 L8 -48 L-8 -64 L-26 -50 L-44 -62 Q-78 -50 -86 -10Z" c={c} /><Ln d="M-36 -86 Q0 -94 30 -86" w={4} c={light(c, 1.4)} /></g>;
};

export const Hero: React.FC<{
  x: number; y: number; s?: number; flip?: boolean; look?: Look; expr?: HExpr; gaze?: P; talk?: number;
  handL?: P; handR?: P; hold?: HoldItem; holdL?: HoldItem; walk?: number; lean?: number; sit?: boolean; back?: boolean; bulk?: number; glove?: string; seed?: number; headTurn?: number; noShadow?: boolean; children?: React.ReactNode;
}> = ({ noShadow, glove, sit, back, bulk = 1, x, y, s = 1, flip, look = TEMA_L, expr = "neutral", gaze = [0, 0], talk = 0, handL, handR, hold = "none", holdL = "none", walk = 0, lean = 0, seed = 0, headTurn = 0, children }) => {
  const f = useCurrentFrame();
  const skin = look.skin ?? "#f2c9a4", top = look.top ?? "#2f8f7f", pants = look.pants ?? "#34465e", shoes = look.shoes ?? "#e9e6df";
  const blink = (f + seed * 37) % 110 > 104;
  const br = Math.sin(f / 14 + seed) * 2.2;                        // дыхание
  const ph = walk ? f * 0.3 : 0, st = walk ? Math.sin(ph) * 24 : 0, bob = walk ? Math.abs(Math.cos(ph)) * 7 : 0;
  const hip: P = [0, -250 - bob], neck: P = [0, -440 - bob + br * 0.4];
  const shL: P = [-60 * bulk, -422 - bob + br * 0.3], shR: P = [60 * bulk, -422 - bob + br * 0.3];
  // опущенная рука висит вдоль тела почти прямо; при ходьбе немного качается
  const hL = clampReach(shL, handL ?? [-84 * bulk + st * 0.25, -234 - bob - st * 0.35], 194), hR = clampReach(shR, handR ?? [84 * bulk + st * 0.25, -234 - bob + st * 0.35], 194);
  const eL = elbowOf(shL, hL, 100, 96, -1), eR = elbowOf(shR, hR, 100, 96, 1);
  const sleeve = (a: P, b: P, c: P) => { const ang = (Math.atan2(c[1] - b[1], c[0] - b[0]) * 180) / Math.PI - 90;
    return <g>
      <path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]}`} fill="none" stroke={O} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]}`} fill="none" stroke={top} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${c[0]} ${c[1]}) rotate(${ang})`}><rect x={-17} y={-8} width={34} height={13} rx={5} fill={dark(top, 0.82)} stroke={O} strokeWidth={3} /></g>
    </g>; };
  const handG = (b: P, c: P, item: HoldItem, side: number) => { const L = Math.max(1, Math.hypot(c[0] - b[0], c[1] - b[1])), ux = (c[0] - b[0]) / L, uy = (c[1] - b[1]) / L, hx = c[0] + ux * 17, hy = c[1] + uy * 17, ang = (Math.atan2(uy, ux) * 180) / Math.PI - 90;
    return <g>
    <g transform={`translate(${hx} ${hy})`}>
    {item === "phone" ? <g transform={`rotate(${-8 * side})`}><rect x={-22} y={-62} width={44} height={84} rx={8} fill="#15171c" stroke={O} strokeWidth={3} /><rect x={-17} y={-56} width={34} height={70} rx={4} fill="#bfe0ff" opacity={0.95} /></g> : null}
    {item === "card" ? <g transform="rotate(-14)"><rect x={-34} y={-46} width={68} height={44} rx={6} fill="#3a6ad6" stroke={O} strokeWidth={3} /><rect x={-26} y={-36} width={16} height={12} rx={2} fill="#e8c86a" /></g> : null}
    {item === "cash" ? <g transform="rotate(-20)">{[0, 1, 2].map((i) => <rect key={i} x={-40 + i * 3} y={-50 - i * 5} width={80} height={38} rx={3} fill={i % 2 ? "#9cc48a" : "#b6d6a4"} stroke={O} strokeWidth={2.5} />)}</g> : null}
    {item === "trash" ? <g><Ln d="M0 6 L0 34" w={5} /><Pth d="M-14 30 Q0 22 14 30 L10 44 L-10 44Z" c="#20242c" sw={3} /><Pth d="M-10 42 Q-74 70 -62 150 Q-50 200 0 204 Q50 200 62 150 Q74 70 10 42Z" c="#2a2f3a" /><path d="M-30 80 Q-40 130 -20 180" fill="none" stroke="#4a5262" strokeWidth={5} strokeLinecap="round" /></g> : null}
    {item === "box" ? <g><rect x={-156} y={-70} width={172} height={120} rx={4} fill="#c9a070" stroke={O} strokeWidth={4} /><rect x={-82} y={-70} width={26} height={120} fill="#e8d9b0" opacity={0.85} /><path d="M-156 -40 H16" stroke="#a07a50" strokeWidth={3} /></g> : null}
    {item === "duffel" ? <g><path d="M-30 4 Q-40 40 -60 54 M30 4 Q40 40 60 54" fill="none" stroke={O} strokeWidth={9} strokeLinecap="round" /><path d="M-30 4 Q-40 40 -60 54 M30 4 Q40 40 60 54" fill="none" stroke="#3a4a6a" strokeWidth={5} strokeLinecap="round" /><rect x={-120} y={50} width={240} height={110} rx={40} fill="#2a3a5a" stroke={O} strokeWidth={4} /><path d="M-110 100 H110" stroke="#e0702a" strokeWidth={5} /><rect x={-30} y={60} width={60} height={14} rx={4} fill="#1c2840" stroke={O} strokeWidth={2} /></g> : null}
    {item === "pen" ? <g transform="rotate(30)"><rect x={-5} y={-70} width={10} height={64} rx={3} fill="#2f5fb0" stroke={O} strokeWidth={2.5} /><path d="M-5 -6 L5 -6 L0 6Z" fill="#e8e0d0" stroke={O} strokeWidth={2} /></g> : null}
    </g>
    {/* кисть вдоль предплечья: ладонь, большой палец к телу, пальцы на конце */}
    <g transform={`translate(${hx} ${hy}) rotate(${ang})`}>
      <path d={`M${-side * 12} -8 q${-side * 15} 4 ${-side * 12} 18`} fill={glove ?? skin} stroke={O} strokeWidth={3.5} strokeLinecap="round" />
      <rect x={-16} y={-15} width={32} height={33} rx={13} fill={glove ?? skin} stroke={O} strokeWidth={3.5} />
      <path d="M-6 9 V17 M3 9 V17" stroke={O} strokeWidth={2.2} strokeLinecap="round" opacity={0.65} />
    </g></g>; };
  const leg = (side: number) => { const sx = side * 27 * bulk, stride = walk ? st * side * -1 : 0, lift = walk ? Math.max(0, side * Math.cos(ph)) * 30 : 0;
    const ftx = side * 34 * bulk + stride, fty = -18 - lift, kx = (sx + ftx) / 2 + side * 3, ky = (hip[1] + 10 + fty) / 2 - lift * 0.15;
    const d = `M${sx} ${hip[1] + 10} L${kx} ${ky} L${ftx} ${fty}`;
    return <g>
      <path d={d} fill="none" stroke={O} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={pants} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${sx + 12 * side} ${hip[1] + 20} L${kx + 12 * side} ${ky} L${ftx + 11 * side} ${fty - 12}`} fill="none" stroke={dark(pants, 0.72)} strokeWidth={3} opacity={0.7} />
      {look.socks ? <g transform={`translate(${ftx} ${-lift}) scale(${side} 1)`}><Pth d="M-22 -40 Q-22 -48 -8 -48 L10 -48 Q44 -34 46 -10 Q46 0 34 0 L-24 0Z" c={shoes} sw={4} /><Ln d="M-20 -30 H6" w={3} c={dark(shoes, 0.7)} /></g>
        : <g transform={`translate(${ftx} ${-lift}) scale(${side} 1)`}><Pth d="M-26 -36 Q-26 -50 -6 -50 L14 -50 Q48 -38 52 -14 L52 0 L-28 0Z" c={shoes} sw={4} /><rect x={-30} y={-12} width={84} height={12} rx={4} fill={dark(shoes, 0.7)} stroke={O} strokeWidth={3} /><Ln d="M0 -44 l10 8 M8 -46 l10 8" w={2.5} /></g>}
    </g>; };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} style={{ ["--skin" as string]: skin } as React.CSSProperties}>
      {noShadow ? null : <ellipse cx={0} cy={2} rx={110} ry={16} fill="#000" opacity={0.28} />}
      <g transform={`rotate(${lean} 0 0)`}>
        {sit ? [-1, 1].map((sd) => <g key={sd}>
          <path d={`M${sd * 30} -150 L${sd * 52} -124 L${sd * 56} -18`} fill="none" stroke={O} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${sd * 30} -150 L${sd * 52} -124 L${sd * 56} -18`} fill="none" stroke={pants} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx={sd * 50} cy={-128} rx={30} ry={22} fill={light(pants, 1.12)} stroke={O} strokeWidth={3} />
          <g transform={`translate(${sd * 56 + (sd < 0 ? -20 : 20)} 0) scale(${sd} 1)`}><Pth d="M-26 -36 Q-26 -50 -6 -50 L14 -50 Q48 -38 52 -14 L52 0 L-28 0Z" c={shoes} sw={4} /><rect x={-30} y={-12} width={84} height={12} rx={4} fill={dark(shoes, 0.7)} stroke={O} strokeWidth={3} /></g>
        </g>) : <>{leg(-1)}{leg(1)}</>}
        <g transform={`translate(0 ${sit ? 92 : 0})`}>
        {back ? <g>{sleeve(shL, eL, hL)}{handG(eL, hL, holdL, -1)}{sleeve(shR, eR, hR)}{handG(eR, hR, hold, 1)}</g> : null}
                {/* туловище: худи / куртка */}
        <g transform={`translate(0 ${-bob}) scale(${bulk} 1)`}>
          {look.hood ? <Pth d={`M-58 ${-436 + br * 0.3} Q0 ${-470} 58 ${-436 + br * 0.3} Q40 -400 0 -404 Q-40 -400 -58 ${-436 + br * 0.3}Z`} c={dark(top, 0.82)} /> : null}
          <Pth d={`M-66 ${-430 + br * 0.3} Q0 ${-448 + br * 0.3} 66 ${-430 + br * 0.3} Q84 -330 76 -244 L-76 -244 Q-84 -330 -66 ${-430 + br * 0.3}Z`} c={top} />
          <path d="M30 -428 Q74 -330 70 -248 L76 -244 Q84 -330 66 -430Z" fill={dark(top, 0.8)} />
          <Bx x={-78} y={-262} w={156} h={22} c={dark(top, 0.88)} r={8} sw={3.5} shade="none" />
          {back ? null : look.jacket ? <g><Ln d="M0 -440 V-244" w={4} /><Ln d="M-4 -440 V-244" w={2} c="#c9ccd2" /><Bx x={-60} y={-330} w={40} h={8} c={dark(top, 0.7)} r={3} sw={2.5} shade="none" /><Bx x={20} y={-330} w={40} h={8} c={dark(top, 0.7)} r={3} sw={2.5} shade="none" />
            <Pth d="M-34 -442 L0 -400 L34 -442 L20 -446 L0 -420 L-20 -446Z" c={dark(top, 0.75)} sw={3} /></g>
            : <g><Pth d="M-44 -330 L44 -330 L52 -270 L-52 -270Z" c={dark(top, 0.9)} sw={3} /><Ln d="M-14 -436 L-18 -376 M14 -436 L18 -376" w={3} c="#eef0f2" /><circle cx={-18} cy={-372} r={4} fill="#eef0f2" stroke={O} strokeWidth={1.5} /><circle cx={18} cy={-372} r={4} fill="#eef0f2" stroke={O} strokeWidth={1.5} /></g>}
          <Ln d="M-54 -380 Q-44 -360 -50 -340 M54 -380 Q44 -360 50 -340" w={2.5} c={dark(top, 0.7)} />
          {look.stripes ? <g opacity={0.75}>{[-48, -24, 0, 24, 48].map((sx) => <Ln key={sx} d={`M${sx} -436 L${sx * 1.1} -250`} w={7} c={look.stripes} />)}</g> : null}
          {look.puffer ? <g>{[0, 1, 2, 3].map((i) => <Ln key={i} d={`M-72 ${-410 + i * 42} Q0 ${-400 + i * 42} 72 ${-410 + i * 42}`} w={3.5} />)}<Ln d="M0 -444 V-246" w={3} /></g> : null}
          {look.scarf ? <g><Pth d="M-50 -446 Q0 -420 50 -446 Q58 -420 40 -404 Q0 -390 -40 -404 Q-58 -420 -50 -446Z" c={look.scarf} /><Pth d="M24 -410 L48 -330 L26 -326 L10 -404Z" c={dark(look.scarf, 0.85)} sw={3} /></g> : null}
        </g>
        {/* голова */}
        <g transform={`translate(${neck[0]} ${neck[1]}) rotate(${Math.sin(f / 41 + seed) * 1.6 + headTurn})`}>
          <rect x={-22} y={-26} width={44} height={36} fill={skin} stroke={O} strokeWidth={3.5} />
          <g transform="translate(0 -88)">
            <Hair look={look} back />
            <Ci x={-86} y={4} r={16} c={skin} sw={3.5} /><Ci x={86} y={4} r={16} c={skin} sw={3.5} />
            <ellipse cx={0} cy={0} rx={86} ry={92} fill={skin} stroke={O} strokeWidth={4.5} />
            <path d="M40 -70 Q86 -40 84 10 Q80 70 30 88 Q70 40 64 -10 Q60 -50 40 -70Z" fill={dark(skin, 0.9)} opacity={0.7} />
            {look.stubble ? <path d="M-60 40 Q0 104 60 40 Q40 80 0 82 Q-40 80 -60 40Z" fill={dark(skin, 0.82)} opacity={0.55} /> : null}
            <ellipse cx={-50} cy={26} rx={14} ry={8} fill="#ff8f8f" opacity={0.25} /><ellipse cx={50} cy={26} rx={14} ry={8} fill="#ff8f8f" opacity={0.25} />
            <Eyes expr={expr} blink={blink} gx={gaze[0]} gy={gaze[1]} glasses={look.glasses} />
            <Brows expr={expr} />
            <path d="M-2 6 Q-10 22 -4 28 Q4 30 8 26" fill="none" stroke={O} strokeWidth={3.5} strokeLinecap="round" />
            <Mouth expr={expr} talk={talk} />
            {look.old ? <g fill="none" stroke={O} strokeWidth={2.6} strokeLinecap="round" opacity={0.55}><path d="M-64 -14 l-14 -6 M-64 -4 l-16 0 M-64 6 l-14 6 M64 -14 l14 -6 M64 -4 l16 0 M64 6 l14 6" /><path d="M-44 20 Q-30 28 -16 20 M16 20 Q30 28 44 20" /><path d="M-26 22 Q-38 44 -30 62 M26 22 Q38 44 30 62" /></g> : null}
            {look.mous ? <Pth d="M0 26 Q-20 20 -38 30 Q-50 38 -52 52 Q-38 42 -20 42 Q-6 42 0 36 Q6 42 20 42 Q38 42 52 52 Q50 38 38 30 Q20 20 0 26Z" c={look.hairC ?? "#3a2618"} sw={3.5} /> : null}
            {expr === "worry" || expr === "shock" ? <path d="M70 -50 q8 14 0 22 q-8 -8 0 -22Z" fill="#9fd6ff" stroke={O} strokeWidth={2.5} /> : null}
            {look.beard ? <Pth d="M-70 30 Q-60 110 0 118 Q60 110 70 30 Q50 70 20 64 Q0 58 -20 64 Q-50 70 -70 30Z" c={look.hairC ?? "#3a2618"} /> : null}
            {back ? <g><ellipse cx={0} cy={0} rx={87} ry={93} fill={look.hairC ?? "#3a2618"} stroke={O} strokeWidth={4.5} />{look.hair === "long" ? <Pth d="M-86 6 Q-96 130 -62 190 L62 190 Q96 130 86 6Z" c={look.hairC ?? "#3a2618"} /> : null}<Ln d="M-40 -66 Q0 -80 40 -66" w={4} c={light(look.hairC ?? "#3a2618", 1.35)} /></g> : look.hat === "turban" ? null : <Hair look={look} />}
            {look.hat === "police" ? <g><Pth d="M-92 -40 Q-90 -120 0 -124 Q90 -120 92 -40Z" c={look.hatC ?? "#2a3a6a"} /><Bx x={-96} y={-50} w={192} h={22} c="#1c1a22" r={6} sw={3} /><Pth d="M-70 -30 Q0 -6 96 -34 L96 -24 Q0 4 -70 -22Z" c="#1c1a22" sw={3} /><Ci x={0} y={-80} r={12} c="#e8c86a" sw={3} /></g> : null}
            {look.hat === "beanie" ? <g><Pth d="M-90 -20 Q-92 -126 0 -128 Q92 -126 90 -20Z" c={look.hatC ?? "#c9584a"} /><Bx x={-94} y={-40} w={188} h={30} c={dark(look.hatC ?? "#c9584a", 0.85)} r={10} sw={3} />{[-50, -20, 10, 40].map((x) => <Ln key={x} d={`M${x} -46 V-110`} w={2.5} o={0.4} />)}<Ci x={0} y={-132} r={18} c={light(look.hatC ?? "#c9584a", 1.1)} sw={3} /></g> : null}
            {look.hat === "turban" ? <g><Pth d="M-92 -10 Q-104 -140 0 -142 Q104 -140 92 -10 Q60 -40 0 -44 Q-60 -40 -92 -10Z" c={look.hatC ?? "#e0a030"} />{[0, 1, 2].map((i) => <Ln key={i} d={`M-86 ${-30 - i * 32} Q0 ${-80 - i * 30} 86 ${-30 - i * 32}`} w={3} c={dark(look.hatC ?? "#e0a030", 0.7)} />)}</g> : null}
            {look.hat === "bush" ? <g><ellipse cx={0} cy={-56} rx={150} ry={26} fill={look.hatC ?? "#a07a4a"} stroke={O} strokeWidth={4} /><Pth d="M-80 -60 Q-80 -136 0 -138 Q80 -136 80 -60Z" c={look.hatC ?? "#a07a4a"} /><Bx x={-82} y={-80} w={164} h={18} c="#5a3a20" r={4} sw={3} /></g> : null}
            {look.hat === "cap" ? <g><Pth d="M-88 -30 Q-90 -124 0 -126 Q90 -124 88 -30Z" c={look.hatC ?? "#2f5fb0"} /><Pth d="M40 -40 Q120 -40 150 -20 L40 -22Z" c={dark(look.hatC ?? "#2f5fb0", 0.8)} sw={3} /></g> : null}
          </g>
        </g>
        {back ? null : <g>{sleeve(shL, eL, hL)}{handG(eL, hL, holdL, -1)}{sleeve(shR, eR, hR)}{handG(eR, hR, hold, 1)}</g>}
        {children}
        </g>
      </g>
    </g>
  );
};
