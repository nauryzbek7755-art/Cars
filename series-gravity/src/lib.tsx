// СЕРИЯ 1 «Заблокирован», версия 2: плоская 2D-инфографика в стиле разобранных конкурентов.
// Шапка со временем и балансом, стикер сцены, плашки на предметах, субтитры предложением целиком.
// Все сцены привязаны к словам голоса: at(абзац, /слово/) — секунда, когда оно произнесено.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, delayRender, continueRender } from "remotion";

// Montserrat из public/fonts (локально: браузер рендера не ходит в fonts.gstatic.com)
export const fontFamily = "MontserratLocal";
if (typeof document !== "undefined" && !(window as unknown as { __montLoaded?: boolean }).__montLoaded) {
  (window as unknown as { __montLoaded?: boolean }).__montLoaded = true;
  const h = delayRender("Montserrat");
  const faces = [["mont_latin.woff2", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"], ["mont_cyr.woff2", "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116"]];
  Promise.all(faces.flatMap(([f, r]) => ["800", "900"].map((wt) => { const ff = new FontFace(fontFamily, `url(${staticFile("fonts/" + f)}) format("woff2")`, { weight: wt, unicodeRange: r }); document.fonts.add(ff); return ff.load(); })))
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
export const FPS = 30, W = 1080, H = 1920;

// ===================================================================== цвета
export const C = {
  bg: "#0b1226", panel: "#161f3d", panel2: "#1f2a50", line: "#2c3a6b", ink: "#0d1020",
  yellow: "#ffc933", red: "#ff4d57", green: "#34d17e", blue: "#4c8dff", white: "#f4f6fb", grey: "#6b7490",
  skin: "#f6d2ae", hair: "#1a1420", hoodie: "#3b82f6", pants: "#232842", orange: "#ff8a1c", paper: "#f1e6c6",
};


export type TC = { t: number; lt: number };
export const TCtx = createContext<TC>({ t: 0, lt: 0 });
export const useT = () => useContext(TCtx);

export const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
export const pop = (lt: number, d = 0) => (lt < d ? 0 : spring({ frame: Math.round((lt - d) * FPS), fps: FPS, config: { damping: 11, stiffness: 170, mass: 0.7 } }));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, Math.max(0, k));
export const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// ===================================================================== мелочи: плашки, стикеры, пузыри
export const Pill: React.FC<{ x: number; y: number; text: string; bg?: string; fg?: string; size?: number; at?: number; rot?: number; stroke?: string }> =
  ({ x, y, text, bg = C.white, fg = C.ink, size = 38, at: a = 0, rot = 0, stroke }) => {
    const { t } = useT(); const k = pop(t, a); if (k <= 0.01) return null;
    const w = text.length * size * 0.76 + size * 1.5, h = size * 1.7;
    return (
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
        <rect x={-w / 2} y={-h / 2 + 5} width={w} height={h} rx={h / 2} fill="#000" opacity={0.28} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={bg} stroke={stroke} strokeWidth={stroke ? 5 : 0} />
        <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={fg}>{text}</text>
      </g>
    );
  };

export const Tag: React.FC<{ text: string; a?: number }> = ({ text, a = 0 }) => {
  const { t } = useT(); const k = pop(t, a); if (k <= 0.01) return null;
  const w = text.length * 29 + 90;
  return (
    <g transform={`translate(540 238) rotate(-2.2) scale(${k})`}>
      <rect x={-w / 2 + 5} y={-33} width={w} height={74} rx={4} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-38} width={w} height={74} rx={4} fill={C.paper} />
      <rect x={-34} y={-52} width={68} height={22} fill="#e2d3a6" opacity={0.9} transform="rotate(2)" />
      <text x={0} y={12} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={40} fill={C.ink}>{text}</text>
    </g>
  );
};

export const Bubble: React.FC<{ x: number; y: number; lines: string[]; tx: number; ty: number; at?: number; size?: number; bg?: string; fg?: string; stroke?: string }> =
  ({ x, y, lines, tx, ty, at: a = 0, size = 40, bg = C.white, fg = C.ink, stroke }) => {
    const { t } = useT(); const k = pop(t, a); if (k <= 0.01) return null;
    const mw = Math.max(...lines.map((l) => l.length)) * size * 0.74 + 70, h = lines.length * size * 1.22 + 46;
    const bx = Math.min(Math.max(tx - x, -mw / 2 + 50), mw / 2 - 50);
    return (
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        <rect x={-mw / 2 + 4} y={-h / 2 + 7} width={mw} height={h} rx={34} fill="#000" opacity={0.3} />
        <path d={`M${bx - 26} ${h / 2 - 4} L${tx - x} ${ty - y} L${bx + 26} ${h / 2 - 4} Z`} fill={bg} stroke={stroke} strokeWidth={stroke ? 5 : 0} />
        <rect x={-mw / 2} y={-h / 2} width={mw} height={h} rx={34} fill={bg} stroke={stroke} strokeWidth={stroke ? 5 : 0} />
        <path d={`M${bx - 22} ${h / 2 - 8} L${bx + 22} ${h / 2 - 8} L${tx - x} ${ty - y - 3} Z`} fill={bg} />
        {lines.map((l, i) => <text key={i} x={0} y={-h / 2 + 24 + size * 1.0 + i * size * 1.22} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={fg}>{l}</text>)}
      </g>
    );
  };

// ===================================================================== фоны
export const Sky: React.FC<{ top: string; bottom: string }> = ({ top, bottom }) => (
  <>
    <defs><linearGradient id={`sky${top}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
    <rect x={0} y={0} width={W} height={H} fill={`url(#sky${top})`} />
  </>
);

export const Stars: React.FC = () => (
  <>{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={hash(i) * W} cy={300 + hash(i + 50) * 500} r={1.5 + hash(i + 9) * 2} fill="#fff" opacity={0.25 + hash(i + 3) * 0.5} />)}</>
);

export const Skyline: React.FC<{ base: number; seed?: number; c1?: string; c2?: string; lit?: number; scale?: number }> = ({ base, seed = 1, c1 = "#141c3a", c2 = "#1a2347", lit = 0.35, scale = 1 }) => {
  const out: React.ReactNode[] = []; let x = -20; let i = 0;
  while (x < W + 40) {
    const bw = (90 + hash(i + seed) * 80) * scale, bh = (220 + hash(i * 3 + seed) * 360) * scale;
    out.push(<rect key={"b" + i} x={x} y={base - bh} width={bw} height={bh} fill={i % 2 ? c1 : c2} />);
    for (let wy = base - bh + 24; wy < base - 30; wy += 42 * scale) for (let wx = x + 14; wx < x + bw - 22; wx += 34 * scale) {
      const on = hash(wx * 0.37 + wy * 1.7 + seed) < lit;
      out.push(<rect key={`w${i}_${wx}_${wy}`} x={wx} y={wy} width={16 * scale} height={22 * scale} fill={on ? "#ffd27a" : "#0f1630"} opacity={on ? 0.9 : 1} />);
    }
    x += bw + 6; i++;
  }
  return <>{out}</>;
};

export const Rain: React.FC<{ n?: number }> = ({ n = 90 }) => {
  const f = useCurrentFrame();
  return (
    <g stroke="#9fc4ff" strokeWidth={3} opacity={0.5} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const x = ((hash(i) * 1300 + f * 9) % 1300) - 110, y = ((hash(i + 40) * 1500 + f * 42) % 1500) + 250;
        return <line key={i} x1={x} y1={y} x2={x - 16} y2={y + 46} />;
      })}
    </g>
  );
};

export const Ground: React.FC<{ y: number; c?: string }> = ({ y, c = "#10172e" }) => (
  <>
    <rect x={0} y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 200 + 30} y={y + 70} width={110} height={10} rx={5} fill="#2c3a6b" />)}
  </>
);

// ===================================================================== персонажи
export type Expr = "neutral" | "shock" | "laugh" | "sad" | "joy" | "think" | "sleep" | "smirk";
export const Face: React.FC<{ expr: Expr; blink: boolean }> = ({ expr, blink }) => {
  const ink = C.ink;
  const closed = blink && (expr === "neutral" || expr === "sad" || expr === "smirk" || expr === "think");
  const dots = (dx = 0, dy = 0) => <>{[-24, 24].map((x) => closed ? <path key={x} d={`M${x - 9} -6 H${x + 9}`} stroke={ink} strokeWidth={5} strokeLinecap="round" /> : <circle key={x} cx={x + dx} cy={-6 + dy} r={7} fill={ink} />)}</>;
  const happyEyes = <>{[-24, 24].map((x) => <path key={x} d={`M${x - 11} 0 Q${x} -17 ${x + 11} 0`} fill="none" stroke={ink} strokeWidth={5.5} strokeLinecap="round" />)}</>;
  switch (expr) {
    case "shock": return <>{[-24, 24].map((x) => <g key={x}><circle cx={x} cy={-6} r={15} fill="#fff" stroke={ink} strokeWidth={4} /><circle cx={x} cy={-6} r={5} fill={ink} /></g>)}
      <path d="M-40 -30 Q-24 -42 -10 -30 M10 -30 Q24 -42 40 -30" fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" /><ellipse cx={0} cy={34} rx={10} ry={15} fill="#5b1621" stroke={ink} strokeWidth={4} /></>;
    case "laugh": return <>{happyEyes}<path d="M-26 18 Q0 62 26 18 Z" fill="#7a1f2b" stroke={ink} strokeWidth={4} strokeLinejoin="round" /><path d="M-14 38 Q0 30 14 38 Q0 50 -14 38Z" fill="#ff7c8e" /></>;
    case "joy": return <>{happyEyes}<path d="M-28 16 Q0 56 28 16 Z" fill="#fff" stroke={ink} strokeWidth={4} strokeLinejoin="round" /></>;
    case "sad": return <>{dots()}<path d="M-38 -26 L-14 -34 M38 -26 L14 -34" stroke={ink} strokeWidth={5} strokeLinecap="round" /><path d="M-16 38 Q0 24 16 38" fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" /></>;
    case "think": return <>{dots(5, -4)}<path d="M-38 -30 L-12 -30 M12 -40 L38 -32" stroke={ink} strokeWidth={5} strokeLinecap="round" /><path d="M-10 34 H14" stroke={ink} strokeWidth={5} strokeLinecap="round" /></>;
    case "sleep": return <>{[-24, 24].map((x) => <path key={x} d={`M${x - 11} -6 Q${x} 8 ${x + 11} -6`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />)}<ellipse cx={0} cy={34} rx={7} ry={5} fill="#5b1621" /></>;
    case "smirk": return <>{dots()}<path d="M-34 -22 L-12 -26 M12 -26 L34 -22" stroke={ink} strokeWidth={5} strokeLinecap="round" /><path d="M-14 34 Q8 40 20 24" fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" /></>;
    default: return <>{dots()}<path d="M-12 34 H12" stroke={ink} strokeWidth={5} strokeLinecap="round" /></>;
  }
};

export type Hand = [number, number];
export type PersonProps = {
  x: number; y: number; s?: number; expr?: Expr; flip?: boolean; hands?: [Hand, Hand]; box?: boolean; run?: number;
  body?: string; hair?: "spiky" | "slick"; hairC?: string; skin?: string; glasses?: boolean; shades?: boolean; chain?: boolean; vest?: boolean; cap?: string; tie?: string; bob?: number; legs?: boolean;
};
export const Person: React.FC<PersonProps> = ({ x, y, s = 1, expr = "neutral", flip, hands, box, run = 0, body = C.hoodie, hair = "spiky", hairC = C.hair, skin = C.skin, glasses, shades, chain, vest, cap, tie, bob = 0, legs = true }) => {
  const f = useCurrentFrame();
  const blink = f % 96 > 91;
  const sw = run ? Math.sin(f * 0.55) * 34 : 0;
  const br = 1 + Math.sin(f / 13 + x) * 0.014;       // дыхание
  const tilt = Math.sin(f / 37 + x) * 1.6;            // голова чуть покачивается
  const hs: [Hand, Hand] = hands ?? [[-86, -150], [86, -150]];
  const arm = (sx: number, h: Hand) => {
    const d = `M${sx} -285 Q${(sx + h[0]) / 2 + (sx < 0 ? -22 : 22)} ${(-285 + h[1]) / 2 + 14} ${h[0]} ${h[1]}`;
    return <g>
      <path d={d} fill="none" stroke={body} strokeWidth={26} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={8} strokeLinecap="round" transform="translate(5 3)" />
      <circle cx={h[0]} cy={h[1]} r={20} fill={body} /><circle cx={h[0]} cy={h[1]} r={15} fill={skin} />
    </g>;
  };
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={80} ry={12} fill="#000" opacity={0.38} />
      {box ? <g><rect x={-120} y={-334} width={104} height={124} rx={12} fill={C.yellow} /><rect x={-120} y={-334} width={104} height={32} rx={12} fill="#e6ae15" /><rect x={-120} y={-262} width={104} height={8} fill="#c98e0c" opacity={0.5} />
        <text x={-68} y={-250} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={17} fill={C.ink} transform="rotate(-90 -68 -262)">ДОСТАВКА</text></g> : null}
      {legs ? <g stroke={C.pants} strokeWidth={30} strokeLinecap="round"><line x1={-18} y1={-150} x2={-22 + sw} y2={-10} /><line x1={18} y1={-150} x2={22 - sw} y2={-10} />
        <g stroke="#fff" strokeWidth={18}><line x1={-22 + sw - 10} y1={-6} x2={-22 + sw + 20} y2={-6} /><line x1={22 - sw - 10} y1={-6} x2={22 - sw + 20} y2={-6} /></g>
        <g stroke="#c43c3c" strokeWidth={5}><line x1={-22 + sw - 10} y1={-12} x2={-22 + sw + 20} y2={-12} /><line x1={22 - sw - 10} y1={-12} x2={22 - sw + 20} y2={-12} /></g></g> : null}
      {arm(-46, hs[0])}
      <g transform={`translate(0 -150) scale(1 ${br}) translate(0 150)`}>
        <rect x={-54} y={-304} width={108} height={176} rx={46} fill={body} />
        <rect x={6} y={-304} width={48} height={176} rx={24} fill="#000" opacity={0.17} />
        <path d="M-30 -300 Q0 -270 30 -300" fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={8} strokeLinecap="round" />
        <line x1={-12} y1={-282} x2={-14} y2={-236} stroke="#fff" strokeOpacity={0.8} strokeWidth={4} strokeLinecap="round" /><line x1={12} y1={-282} x2={14} y2={-236} stroke="#fff" strokeOpacity={0.8} strokeWidth={4} strokeLinecap="round" />
        <path d="M-34 -190 H34 L26 -148 H-26Z" fill="#000" opacity={0.14} />
        {vest ? <g><rect x={-54} y={-304} width={108} height={176} rx={46} fill={C.orange} /><rect x={-54} y={-232} width={108} height={14} fill="#f4f6fb" opacity={0.9} /><rect x={-54} y={-184} width={108} height={14} fill="#f4f6fb" opacity={0.9} /></g> : null}
        {tie ? <path d="M-8 -296 L8 -296 L12 -240 L0 -222 L-12 -240Z" fill={tie} /> : null}
        {chain ? <path d="M-30 -300 Q0 -250 30 -300" fill="none" stroke={C.yellow} strokeWidth={6} /> : null}
      </g>
      {arm(46, hs[1])}
      <g transform={`translate(0 -384) rotate(${tilt})`}>
        <circle cx={-62} cy={4} r={14} fill={skin} /><circle cx={62} cy={4} r={14} fill={skin} />
        <circle cx={0} cy={0} r={64} fill={skin} />
        <ellipse cx={-38} cy={24} rx={14} ry={9} fill="#ff8f8f" opacity={0.28} /><ellipse cx={38} cy={24} rx={14} ry={9} fill="#ff8f8f" opacity={0.28} />
        <path d="M-64 6 Q-66 -66 0 -68 Q66 -66 64 6 Q40 -30 0 -30 Q-40 -30 -64 6Z" fill={hairC} />
        {hair === "spiky" ? [-48, -26, -4, 18, 40].map((hx, i) => <path key={i} d={`M${hx - 10} -52 L${hx + 2} ${-84 - (i % 2) * 8} L${hx + 14} -52Z`} fill={hairC} />) : <path d="M-64 0 Q-64 -76 10 -74 Q70 -70 64 0 Q40 -48 -10 -40 Q-44 -34 -64 0Z" fill={hairC} />}
        <path d="M-40 -48 Q-10 -62 24 -52" fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={6} strokeLinecap="round" />
        {cap ? <g><path d="M-66 -12 Q-66 -76 0 -76 Q66 -76 66 -12Z" fill={cap} /><rect x={-4} y={-22} width={84} height={14} rx={7} fill={cap} /></g> : null}
        <Face expr={expr} blink={blink} />
        {glasses ? <g fill="none" stroke={C.ink} strokeWidth={5}><circle cx={-24} cy={-6} r={19} /><circle cx={24} cy={-6} r={19} /><line x1={-5} y1={-6} x2={5} y2={-6} /></g> : null}
        {shades ? <g><rect x={-46} y={-20} width={40} height={24} rx={8} fill={C.ink} /><rect x={6} y={-20} width={40} height={24} rx={8} fill={C.ink} /><line x1={-6} y1={-12} x2={6} y2={-12} stroke={C.ink} strokeWidth={5} /></g> : null}
      </g>
    </g>
  );
};

// ===================================================================== предметы
export const Phone: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; sc?: number; cracked?: boolean; children?: React.ReactNode; glow?: string }> =
  ({ x, y, w, h, rot = 0, sc = 1, cracked, children, glow }) => {
    const id = `ph${Math.round(x)}${Math.round(y)}${w}`;
    return (
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
        {glow ? <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={64} fill={glow} opacity={0.35} /> : null}
        <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={54} fill="#000" opacity={0.35} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={54} fill="#05070f" stroke="#2c3a6b" strokeWidth={6} />
        <clipPath id={id}><rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={42} /></clipPath>
        <g clipPath={`url(#${id})`}><g transform={`translate(${-w / 2 + 14} ${-h / 2 + 14})`}>{children}</g></g>
        <rect x={-46} y={-h / 2 + 22} width={92} height={22} rx={11} fill="#05070f" />
        {cracked ? <g stroke="#e8eefc" strokeWidth={3} fill="none" opacity={0.9} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${w * 0.18} ${-h / 2} L${w * 0.04} ${-h * 0.18} L${w * 0.2} ${h * 0.02} L${-w * 0.06} ${h * 0.24} L${w * 0.06} ${h / 2}`} />
          <path d={`M${w * 0.04} ${-h * 0.18} L${-w * 0.22} ${-h * 0.22} L${-w / 2} ${-h * 0.3}`} /><path d={`M${w * 0.2} ${h * 0.02} L${w * 0.5} ${h * 0.1}`} />
          <path d={`M${-w * 0.06} ${h * 0.24} L${-w * 0.34} ${h * 0.3} L${-w / 2} ${h * 0.22}`} /><path d={`M${w * 0.04} ${-h * 0.18} L${w * 0.14} ${-h * 0.34}`} />
          <path d={`M${w * 0.18} ${-h * 0.1} L${w * 0.3} ${-h * 0.14} M${-w * 0.14} ${h * 0.12} L${-w * 0.2} ${h * 0.04}`} /></g> : null}
      </g>
    );
  };

export const Lambo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={220} cy={118} rx={210} ry={14} fill="#000" opacity={0.35} />
    <ellipse cx={220} cy={112} rx={190} ry={9} fill="#ff2d7a" opacity={0.55} />
    <rect x={6} y={26} width={64} height={10} rx={4} fill="#14151a" /><rect x={20} y={34} width={8} height={26} fill="#14151a" /><rect x={50} y={34} width={8} height={26} fill="#14151a" />
    <path d="M10 92 L34 66 L150 54 L232 22 L332 20 L424 64 L434 92 Z" fill={C.orange} />
    <path d="M10 92 L34 66 L150 54 L160 92Z" fill="#ff6a00" opacity={0.7} />
    <path d="M240 30 L326 30 L384 60 L196 58 Z" fill="#17314d" /><path d="M250 33 L300 33 L270 58 L222 58Z" fill="#4aa3ff" opacity={0.35} />
    <path d="M150 58 L420 66" stroke="#c85a00" strokeWidth={4} /><path d="M196 74 H300" stroke="#14151a" strokeWidth={8} strokeLinecap="round" />
    <path d="M404 60 L430 70 L426 78 L398 72Z" fill="#fff6cf" /><rect x={8} y={68} width={14} height={8} fill="#ff2a2a" />
    {[112, 350].map((cx) => <g key={cx}><circle cx={cx} cy={92} r={30} fill="#14151a" /><circle cx={cx} cy={92} r={17} fill="#cfd5df" /><circle cx={cx} cy={92} r={6} fill="#14151a" />
      {[0, 72, 144, 216, 288].map((a) => <line key={a} x1={cx} y1={92} x2={cx + Math.cos((a * Math.PI) / 180) * 16} y2={92 + Math.sin((a * Math.PI) / 180) * 16} stroke="#8e97a6" strokeWidth={3} />)}</g>)}
  </g>
);

export const Mini: React.FC<{ x: number; y: number; c: string; s?: number; step?: number }> = ({ x, y, c, s = 1, step = 0 }) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(step)) * -6}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={16} ry={4} fill="#000" opacity={0.3} />
    <rect x={-14} y={-48} width={28} height={40} rx={13} fill={c} /><circle cx={0} cy={-62} r={14} fill={C.skin} />
    <rect x={-10} y={-12} width={8} height={12} fill={C.pants} transform={`rotate(${Math.sin(step) * 14} -6 -12)`} /><rect x={2} y={-12} width={8} height={12} fill={C.pants} transform={`rotate(${-Math.sin(step) * 14} 6 -12)`} />
  </g>
);

export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; c?: string; w?: number }> = ({ x1, y1, x2, y2, at: a, c = C.white, w = 8 }) => {
  const { t } = useT(); const k = ease((t - a) / 0.35); if (k <= 0) return null;
  const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k), ang = Math.atan2(y2 - y1, x2 - x1);
  return <g stroke={c} strokeWidth={w} strokeLinecap="round" fill="none"><line x1={x1} y1={y1} x2={ex} y2={ey} />
    {k > 0.9 ? <path d={`M${x2 - Math.cos(ang - 0.5) * 30} ${y2 - Math.sin(ang - 0.5) * 30} L${x2} ${y2} L${x2 - Math.cos(ang + 0.5) * 30} ${y2 - Math.sin(ang + 0.5) * 30}`} /> : null}</g>;
};


// ===================================================================== время серии
export type Tw = { t: string; s: number; e: number };
export const makeTime = (P: { s: number; e: number }[], WD: Tw[], total: number) => {
  const cl = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const at = (i: number, re: RegExp, n = 0): number => {
    const hit = WD.filter((w) => w.s >= P[i].s - 0.02 && w.s <= P[i].e + 0.02 && re.test(cl(w.t)));
    if (!hit[n]) throw new Error(`слово ${re} (№${n}) не найдено в абзаце ${i}`);
    return hit[n].s;
  };
  const shotA = (i: number) => (i === 0 ? 0 : P[i].s - 0.1);
  const shotB = (i: number) => (i + 1 < P.length ? P[i + 1].s - 0.1 : total / FPS);
  return { at, shotA, shotB, cl };
};

export const Shot: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (t < a || t >= b) return null;
  const lt = t - a, k = ease(lt / 0.4);
  return (
    <g opacity={Math.min(1, lt / 0.14)} transform={`translate(540 720) scale(${1.06 - 0.06 * k}) translate(-540 -720)`}>
      <TCtx.Provider value={{ t, lt }}>{children}</TCtx.Provider>
    </g>
  );
};

export const Chip: React.FC<{ x: number; w: number; label: string; value: string; vc?: string }> = ({ x, w, label, value, vc = C.white }) => (
  <g transform={`translate(${x} 74)`}>
    <rect x={0} y={0} width={w} height={86} rx={43} fill="#000" opacity={0.5} stroke="#2c3a6b" strokeWidth={3} />
    <text x={w / 2} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={20} fill={C.grey} letterSpacing={2}>{label}</text>
    <text x={w / 2} y={68} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={34} fill={vc}>{value}</text>
  </g>
);

// ===================================================================== субтитры: предложение целиком
type Tok = { t: string; s: number; e: number; raw: string };
export const makeSubs = (WD: Tw[], NUM: [string[], string][], ACC: [RegExp, string][], cl: (t: string) => string, box: { left: number; width: number; top: number; max: number; shadow?: string } = { left: 110, width: W - 220, top: 1300, max: 58 }) => {
  const toks: Tok[] = [];
  const c = WD.map((w) => cl(w.t));
  for (let i = 0; i < WD.length;) {
    let hit = false;
    for (const [seq, text] of NUM) {
      if (seq.every((q, j) => c[i + j] === q)) { toks.push({ t: text, s: WD[i].s, e: WD[i + seq.length - 1].e, raw: WD[i + seq.length - 1].t }); i += seq.length; hit = true; break; }
    }
    if (hit) continue;
    toks.push({ t: WD[i].t, s: WD[i].s, e: WD[i].e, raw: WD[i].t }); i++;
  }
  const show = (t: string) => t.replace(/’/g, "'").replace(/[^\p{L}\p{N}?!'\- ]/gu, "").replace(/^-+|-+$/g, "").trim().toUpperCase();
  const groups: { toks: Tok[]; s: number; e: number }[] = []; let cur: Tok[] = [];
  const flush = () => { if (cur.length) { groups.push({ toks: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = []; } };
  toks.forEach((tk, i) => {
    cur.push(tk);
    const chars = cur.reduce((a, x) => a + show(x.t).length + 1, 0);
    const end = /[.!?:]$/.test(tk.raw.trim()) || (/[…»"]$/.test(tk.raw.trim()) && /[.!?]/.test(tk.raw));
    const soft = /,$/.test(tk.raw.trim());
    const gap = i + 1 < toks.length ? toks[i + 1].s - tk.e : 9;
    if (end || chars > 30 || cur.length >= 7 || (soft && cur.length >= 3) || gap > 0.6) flush();
  });
  flush();
  const Subs: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    let gi = -1;
    for (let i = 0; i < groups.length; i++) {
      const nxt = groups[i + 1];
      const until = nxt ? Math.min(nxt.s - 0.02, groups[i].e + 0.45) : groups[i].e + 1.5;
      if (t >= groups[i].s - 0.06 && t < until) { gi = i; break; }
    }
    if (gi < 0) return null;
    const g = groups[gi];
    const maxLen = Math.max(...g.toks.map((x) => show(x.t).length));
    const size = Math.max(40, Math.min(box.max, Math.floor((box.width - 100) / (Math.max(maxLen, 6) * 0.9))));
    const k = ease((t - g.s + 0.06) / 0.14);
    return (
      <div style={{ position: "absolute", left: box.left, width: box.width, top: box.top, textAlign: "center", fontFamily, fontWeight: 900, fontSize: size, lineHeight: 1.12, textTransform: "uppercase", letterSpacing: 1, transform: `scale(${0.94 + 0.06 * k})`, opacity: k }}>
        {g.toks.map((x, i) => {
          const spoken = t >= x.s - 0.02;
          const num = /\d/.test(x.t);
          let color = spoken ? C.white : "#5b6483", bg = "transparent";
          if (spoken) {
            if (num) { bg = C.yellow; color = C.ink; }
            else { const w = cl(x.t); for (const [re, col] of ACC) if (re.test(w)) { color = col; break; } }
          }
          return <span key={i} style={{ color, background: bg, padding: bg !== "transparent" ? "0 14px" : 0, borderRadius: 16, margin: "0 6px", display: "inline-block", textShadow: bg === "transparent" ? (box.shadow ?? "0 5px 0 rgba(0,0,0,0.4)") : "none" }}>{show(x.t)}</span>;
        })}
      </div>
    );
  };
  return Subs;
};

// ===================================================================== подробные фоны
export const Vignette: React.FC = () => (
  <g pointerEvents="none"><defs><radialGradient id="vg" cx="50%" cy="46%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></radialGradient></defs>
    <rect x={0} y={0} width={W} height={H} fill="url(#vg)" /></g>
);
const Bokeh: React.FC<{ n?: number; c?: string }> = ({ n = 14, c = "#8fb4ff" }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(hash(i) * W + Math.sin(f / 60 + i) * 30 + W) % W} cy={260 + hash(i + 31) * 900 + Math.cos(f / 70 + i) * 24} r={10 + hash(i + 7) * 26} fill={c} opacity={0.05 + hash(i + 3) * 0.06} />)}</g>;
};
export type BackKind = "room" | "night" | "kitchen" | "street" | "rain" | "office" | "yard";
export const Backdrop: React.FC<{ kind?: BackKind; floorY?: number; plain?: boolean }> = ({ kind = "room", floorY = 1170, plain }) => {
  const f = useCurrentFrame();
  const warm = kind === "kitchen", out = kind === "street" || kind === "rain" || kind === "yard", off = kind === "office";
  const wall = out ? ["#0d1626", "#26344d"] : warm ? ["#2a2342", "#3b3158"] : off ? ["#122044", "#1c2f5c"] : ["#0b1226", "#18224a"];
  return (
    <g>
      <defs><linearGradient id={"bw" + kind} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient></defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#bw${kind})`} />
      {!warm && !off ? <Stars /> : null}
      {out ? <Skyline base={floorY - 40} seed={kind === "yard" ? 12 : 8} c1="#16223c" c2="#1d2a47" lit={0.22} /> : null}
      {kind === "yard" ? <g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92 + 8} y={780} width={78} height={360} rx={8} fill="#6b4a34" />)}<rect x={0} y={floorY - 30} width={W} height={H - floorY + 30} fill="#2d4a35" /></g> : null}
      {(kind === "room" || kind === "night" || kind === "kitchen" || off) ? <g>
        <rect x={64} y={300} width={300} height={400} rx={14} fill="#05070f" />
        <rect x={74} y={310} width={280} height={380} rx={8} fill={warm ? "#ffb878" : "#142049"} />
        {!warm ? <><circle cx={290} cy={380} r={26} fill="#f4f1d8" /><g opacity={0.85}>{Array.from({ length: 14 }, (_, i) => <rect key={i} x={86 + i * 19} y={560 - hash(i + 4) * 120} width={14} height={140 + hash(i + 4) * 120} fill="#0c1634" />)}
          {Array.from({ length: 22 }, (_, i) => <rect key={"w" + i} x={90 + (i % 11) * 24} y={540 + Math.floor(i / 11) * 36} width={6} height={9} fill="#ffd27a" opacity={0.4 + 0.5 * hash(i + Math.floor(f / 40))} />)}</g></> : null}
        <line x1={214} y1={310} x2={214} y2={690} stroke="#05070f" strokeWidth={8} /><line x1={74} y1={500} x2={354} y2={500} stroke="#05070f" strokeWidth={8} />
        <path d="M54 296 Q90 420 64 700 L40 700 Q30 480 54 296Z" fill="#8b4ad9" opacity={0.7} /><path d="M374 296 Q338 420 364 700 L388 700 Q398 480 374 296Z" fill="#8b4ad9" opacity={0.7} />
      </g> : null}
      {(kind === "room" || kind === "night") && !plain ? <g opacity={0.38}>
        <g transform="translate(760 470) rotate(-2)"><rect x={-130} y={-110} width={260} height={220} rx={6} fill={C.yellow} /><rect x={-24} y={-122} width={48} height={22} fill="#e2d3a6" opacity={0.95} />
          <text y={-26} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={38} fill={C.ink}>ЦЕЛЬ:</text><text y={42} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={56} fill={C.red}>1 МЛН</text></g>
        <rect x={520} y={640} width={420} height={14} rx={4} fill="#4d3524" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={536 + i * 28} y={590 - (i % 3) * 8} width={22} height={50 + (i % 3) * 8} rx={3} fill={["#e0652a", "#2f6fd6", "#2a9f84", "#d64d78", "#8b4ad9", "#d9a23a", "#4c8dff"][i]} />)}
        <g transform="translate(900 640)"><rect x={-22} y={-40} width={44} height={40} rx={6} fill="#c45a2a" /><path d="M0 -40 Q-40 -90 -26 -120 Q-4 -86 0 -40Z M0 -40 Q40 -90 26 -120 Q4 -86 0 -40Z" fill="#2a9f84" /></g>
      </g> : null}
      {warm ? <g>
        <rect x={720} y={420} width={250} height={640} rx={20} fill="#c9ccd8" /><rect x={738} y={470} width={214} height={4} fill="#9aa0b4" /><rect x={930} y={520} width={8} height={90} rx={4} fill="#8b93ad" />
        <g transform="translate(560 470)"><circle r={78} fill="#efe6d2" stroke="#2c3a6b" strokeWidth={8} />{[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-64} x2={0} y2={-52} stroke={C.ink} strokeWidth={5} transform={`rotate(${a})`} />)}<line x1={0} y1={0} x2={0} y2={-44} stroke={C.ink} strokeWidth={6} strokeLinecap="round" transform="rotate(30)" /><line x1={0} y1={0} x2={0} y2={-60} stroke={C.red} strokeWidth={4} strokeLinecap="round" transform={`rotate(${f * 6})`} /></g>
      </g> : null}
      {off ? <g>{[0, 1, 2].map((i) => <g key={i}><rect x={460 + i * 190} y={420} width={170} height={300} fill="#0b1636" stroke="#2c3a6b" strokeWidth={4} /><g opacity={0.6}>{Array.from({ length: 6 }, (_, j) => <rect key={j} x={472 + i * 190 + (j % 3) * 50} y={440 + Math.floor(j / 3) * 120} width={34} height={90} fill="#ffd27a" opacity={0.3 + 0.4 * hash(i * 6 + j)} />)}</g></g>)}
        <rect x={0} y={960} width={W} height={10} fill="#4c8dff" opacity={0.5} /></g> : null}
      {!out ? <g><rect x={0} y={floorY} width={W} height={H - floorY} fill={warm ? "#2b2a45" : off ? "#14224a" : "#121a36"} />
        <rect x={0} y={floorY} width={W} height={16} fill="#2c3a6b" /><rect x={0} y={floorY + 16} width={W} height={5} fill="#000" opacity={0.25} />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 150 - 40} y1={floorY + 20} x2={i * 190 - 330} y2={H} stroke="#000" strokeOpacity={0.14} strokeWidth={3} />)}
        <ellipse cx={540} cy={floorY + 130} rx={420} ry={60} fill={warm ? "#8b4a5a" : "#3a2a6a"} opacity={0.35} /></g>
        : kind === "yard" ? null : <g><rect x={0} y={floorY} width={W} height={H - floorY} fill="#10172e" /><rect x={0} y={floorY} width={W} height={20} fill="#33436b" opacity={0.6} /></g>}
      {kind === "rain" ? <Rain n={80} /> : null}
      <Bokeh c={warm ? "#ffb878" : "#8fb4ff"} />
    </g>
  );
};

// ===================================================================== общая сборка серии
export const EndCard: React.FC<{ from: number; num: number; q: string }> = ({ from, num, q }) => {
  const t = useCurrentFrame() / FPS;
  if (t < from) return null;
  const k = ease((t - from) / 0.35);
  return (
    <g opacity={k}>
      <rect x={0} y={0} width={W} height={H} fill="#0b0612" />
      <text x={540} y={520} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={C.grey} letterSpacing={8}>{num > 0 ? `ЧАСТЬ ${num}` : "ИСТОРИЯ ОКОНЧЕНА"}</text>
      <text x={540} y={680} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={150} fill={C.red}>{num > 0 ? `СЕРИЯ ${num}` : "КОНЕЦ"}</text>
      <g transform="translate(540 790)"><rect x={-Math.max(260, q.length * 15 + 60)} y={-44} width={Math.max(260, q.length * 15 + 60) * 2} height={88} rx={44} fill={C.yellow} /><text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={36} fill={C.ink}>{q}</text></g>
      <g transform={`translate(540 ${960 + Math.abs(Math.sin(t * 5)) * 26})`}><path d="M-60 -50 L0 30 L60 -50" fill="none" stroke={C.white} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
  );
};

export const makeHud = (left: (t: number) => string, right: (t: number) => { label: string; value: string; color?: string }) => {
  const Hud: React.FC = () => {
    const t = useCurrentFrame() / FPS; const r = right(t);
    return (<g><Chip x={50} w={450} label="ВРЕМЯ" value={left(t)} /><Chip x={W - 50 - 330} w={330} label={r.label} value={r.value} vc={r.color ?? C.white} /></g>);
  };
  return Hud;
};

export const makeEp = (cfg: { voice: string; shotA: (i: number) => number; shotB: (i: number) => number; scenes: React.FC[]; tags: string[]; Hud: React.FC; Subs: React.FC; endFrom: number; num: number; q: string; music?: string }) => {
  const Ep: React.FC = () => {
    const f = useCurrentFrame(); const t = f / FPS;
    const si = Math.max(0, cfg.scenes.findIndex((_, i) => t >= cfg.shotA(i) && t < cfg.shotB(i)));
    const end = t >= cfg.endFrom;
    return (
      <AbsoluteFill style={{ backgroundColor: C.bg }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          {cfg.scenes.map((S, i) => <Shot key={i} a={cfg.shotA(i)} b={cfg.shotB(i)}><S /></Shot>)}
          <Vignette />
          {!end && cfg.tags[si] ? <TCtx.Provider value={{ t, lt: t }}><Tag key={si} text={cfg.tags[si]} a={cfg.shotA(si)} /></TCtx.Provider> : null}
          <cfg.Hud />
          <EndCard from={cfg.endFrom} num={cfg.num} q={cfg.q} />
        </svg>
        <cfg.Subs />
        <Audio src={staticFile(cfg.voice)} />
        <Audio src={staticFile(cfg.music ?? "music.wav")} volume={0.11} loop />
      </AbsoluteFill>
    );
  };
  return Ep;
};

// Панель-карточка и крупное число
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; at?: number; fill?: string; stroke?: string; children?: React.ReactNode }> = ({ x, y, w, h, at: a = 0, fill = C.panel2, stroke = C.line, children }) => {
  const { t } = useT(); const k = pop(t, a); if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx={30} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill={fill} stroke={stroke} strokeWidth={4} />
      {children}
    </g>
  );
};
export const T: React.FC<{ x?: number; y?: number; size?: number; fill?: string; weight?: number; anchor?: "start" | "middle" | "end"; ls?: number; children: React.ReactNode }> = ({ x = 0, y = 0, size = 40, fill = C.white, weight = 900, anchor = "middle", ls = 0, children }) =>
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={weight} fontSize={size} fill={fill} letterSpacing={ls}>{children}</text>;
