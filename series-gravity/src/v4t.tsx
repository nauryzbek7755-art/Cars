// Сериал «Обмен телами»: 5 серий, голос Принс Нур (epot1–5). Сборка mkEp из v4kit.
import React from "react";
import w1 from "./epot1/words.json"; import p1 from "./epot1/paras.json";
import { hash, lerp, ease, fontFamily } from "./lib";
import { Tag, useCam, FOCUS_Y } from "./HShell";
import { O, Bx, Ln, Pth, Ci, Soft, Wallpaper, Floor, Plinth, Win, Door, Smartphone } from "./hd";
import { Hero, Look } from "./hero";
import { useTs, cl01, R } from "./nser";
import { Dim, ScreenCall, BedBox } from "./vkit";
import { Sky, Sea, Earth } from "./lmoon";
import { mkEp, Bg } from "./v4kit";
import { CR, rv } from "./v4m";

export const ST: Look = { skin: "#e6c8ae", hair: "short", hairC: "#c9c5bc", top: "#a9bcd2", stripes: "#7e93b2", pants: "#a9bcd2", shoes: "#c9b89c", mous: true, old: true };
export const STD: Look = { ...ST, top: "#7a6a52", stripes: undefined, jacket: true, pants: "#4a4a52", shoes: "#3a3028" };
export const TY: Look = { skin: "#e9bd96", hair: "mess", hairC: "#3a2a1c", top: "#3f7a66", hood: true, pants: "#2f3a4e", shoes: "#e9e6df" };
export const GR: Look = { skin: "#f0c8a8", hair: "long", hairC: "#6a3a1c", top: "#f07aa0", puffer: true, pants: "#4a5a8a", shoes: "#f4f4f4" };
export const SUIT: Look = { skin: "#d9a07a", hair: "short", hairC: "#1e1e22", top: "#2f3440", jacket: true, pants: "#2f3440", shoes: "#1a1a1e" };
export const APR: Look = { skin: "#f0c8a8", hair: "bun", hairC: "#2a2a2a", top: "#c9584a", pants: "#3a3440", shoes: "#2a2622" };
export const ACCT: [RegExp, string][] = [[/^(чужом|чужое|чужой|чужим|старик|знал|нет|страшно|меня)$/, R.red]];
export const tk = (t: number, k = 11) => 0.25 + 0.75 * Math.abs(Math.sin(t * k));

// блистер на 7 таблеток: full — сколько ещё целых
export const Blister: React.FC<{ x: number; y: number; s?: number; full: number; rot?: number }> = ({ x, y, s = 1, full, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <Bx x={-170} y={-80} w={340} h={160} c="#c9ced6" r={16} sw={5} />
  {Array.from({ length: 7 }, (_, i) => { const cx = i < 4 ? -114 + i * 76 : -76 + (i - 4) * 76, cy = i < 4 ? -32 : 36, on = i < full;
    return on ? <g key={i}><ellipse cx={cx} cy={cy} rx={28} ry={22} fill="#f4f6fa" stroke={O} strokeWidth={4} /><ellipse cx={cx} cy={cy} rx={17} ry={12} fill="#e8604e" stroke={O} strokeWidth={3} /><path d={`M${cx - 8} ${cy - 5} q6 -4 12 0`} stroke="#fff" strokeWidth={3} fill="none" /></g>
      : <g key={i}><ellipse cx={cx} cy={cy} rx={28} ry={22} fill="#8a9098" stroke={O} strokeWidth={4} /><path d={`M${cx - 14} ${cy - 8} L${cx + 10} ${cy + 10} M${cx + 12} ${cy - 10} L${cx - 6} ${cy + 6}`} stroke="#5a6068" strokeWidth={3} /></g>; })}
</g>;
export const PillBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Bx x={-60} y={-84} w={120} h={84} c="#f4f6f8" r={6} sw={4} /><path d="M0 -22 C-30 -44 -22 -68 -4 -60 L0 -56 L4 -60 C22 -68 30 -44 0 -22Z" fill="#e0404a" stroke={O} strokeWidth={3} /><Ln d="M-44 -10 H44" w={3} c="#9aa0a8" /></g>;
const NoteS: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y}) rotate(-6)`}><rect x={-50} y={-8} width={100} height={8} fill="#f8f4e4" stroke={O} strokeWidth={3} /><rect x={-46} y={-70} width={92} height={62} fill="#f8f4e4" stroke={O} strokeWidth={3} />{[0, 1, 2].map((i) => <Ln key={i} d={`M-34 ${-56 + i * 16} q16 -4 30 0 t28 0`} w={2.5} c="#2a3a7a" />)}</g>;
const Specs: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} fill="none" stroke={O} strokeWidth={5}><ellipse cx={-22} cy={-14} rx={20} ry={14} fill="#cfe4f0" /><ellipse cx={22} cy={-14} rx={20} ry={14} fill="#cfe4f0" /><path d="M-2 -16 Q0 -20 2 -16 M-42 -16 L-58 -6 M42 -16 L58 -6" /></g>;
export const Cane: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 4, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M0 0 V-520 Q0 -580 -50 -580 Q-90 -580 -96 -540" fill="none" stroke={O} strokeWidth={30} strokeLinecap="round" /><path d="M0 0 V-520 Q0 -580 -50 -580 Q-90 -580 -96 -540" fill="none" stroke="#7a4a2a" strokeWidth={20} strokeLinecap="round" /><Bx x={-14} y={-24} w={28} h={24} c="#2a2622" r={4} sw={3} /></g>;

// незнакомые буквы на вывесках
const GL = ["M0 0 q12 -26 24 0", "M2 -24 V0 M2 -12 q14 -12 20 4", "M0 -22 q22 -6 12 10 q-10 14 10 12", "M4 0 V-26 q16 4 4 14", "M0 -10 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M11 -21 V-28", "M0 -4 q10 -26 22 -4 q-12 8 -22 4", "M2 -26 q18 10 0 14 q18 6 0 12", "M0 -26 L12 0 L24 -26 M6 -14 H18"];
export const Glyphs: React.FC<{ x: number; y: number; n: number; seed?: number; s?: number; c?: string }> = ({ x, y, n, seed = 1, s = 1, c = O }) => <g transform={`translate(${x - n * 16 * s} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">{Array.from({ length: n }, (_, i) => <path key={i} d={GL[Math.floor(hash(i * 13 + seed * 7) * GL.length)]} transform={`translate(${i * 32} 0)`} />)}</g>;
export const Sign: React.FC<{ x: number; y: number; w: number; c: string; n: number; seed: number; fg?: string; s?: number }> = ({ x, y, w, c, n, seed, fg = "#fff", s = 1.4 }) => <g><Bx x={x - w / 2} y={y - 50} w={w} h={100} c={c} r={10} sw={5} /><Glyphs x={x} y={y + 18} n={n} seed={seed} s={s} c={fg} /></g>;

// вид из окна: море и черепичные крыши
const SeaView: React.FC<{ t: number; x: number; y: number; w: number; h: number; mode?: "day" | "eve" | "night" }> = ({ t, x, y, w, h, mode = "day" }) => { const hz = y + h * 0.5, night = mode === "night";
  return <g><rect x={x} y={y} width={w} height={h} fill={night ? "#0c1430" : mode === "eve" ? "#e8a070" : "#9fd2f0"} />{night ? <circle cx={x + w * 0.75} cy={y + h * 0.2} r={26} fill="#eef0e0" /> : null}<Sea y={hz} t={t} c={night ? "#16264a" : mode === "eve" ? "#3a5a8a" : "#3a8ac0"} />
    {[0, 1, 2, 3, 4].map((i) => { const bw = w / 4.4, bx = x + i * (w / 4.4) - 20, bh = h * (0.2 + hash(i * 7) * 0.16); return <g key={i}><Bx x={bx} y={y + h - bh} w={bw} h={bh + 20} c={night ? "#3a3a48" : ["#f0e6d2", "#e8c89a", "#f4f0e8", "#d8a878", "#ece0c8"][i]} r={2} sw={4} shade="none" /><Pth d={`M${bx - 8} ${y + h - bh} L${bx + bw / 2} ${y + h - bh - 30} L${bx + bw + 8} ${y + h - bh}Z`} c={night ? "#4a3030" : "#c0603a"} sw={4} />{night && hash(i * 3) > 0.4 ? <rect x={bx + bw * 0.35} y={y + h - bh + 20} width={bw * 0.3} height={bh * 0.3} fill="#ffd98a" stroke={O} strokeWidth={2} /> : null}</g>; })}</g>; };

// квартира старика у моря: зеркало слева, кровать, тумбочка с таблетками, окно, дверь и палка справа
export const Room: React.FC<{ t: number; kids?: React.ReactNode; night?: number; mode?: "day" | "eve" | "night"; mir?: React.ReactNode; front?: React.ReactNode; bed?: boolean }> = ({ t, kids, night = 0, mode = "day", mir, front, bed = true }) => <g>
  <Wallpaper x={-1700} y={-1500} w={3400} h={1500} c="#d9c49c" />
  <Win x={160} y={-1040} w={440} h={540} frame="#f4f0e6" curtains="#4a7a8a" glass="#9fd2f0" inside={<SeaView t={t} x={160} y={-1040} w={440} h={540} mode={mode} />} />
  <g><ellipse cx={-860} cy={-790} rx={172} ry={242} fill="#b8944a" stroke={O} strokeWidth={6} /><clipPath id="mirr"><ellipse cx={-860} cy={-790} rx={146} ry={216} /></clipPath>
    <g clipPath="url(#mirr)"><rect x={-1010} y={-1010} width={300} height={440} fill="#c8d8dc" /><rect x={-1010} y={-640} width={300} height={70} fill="#b8c4b8" />{mir}<path d="M-960 -660 L-860 -1000 L-818 -1000 L-918 -660Z" fill="#fff" opacity={0.22} /></g>
    <ellipse cx={-860} cy={-790} rx={146} ry={216} fill="none" stroke={O} strokeWidth={4} /></g>
  <Bx x={-480} y={-1080} w={150} h={190} c="#8a6a4a" r={3} sw={5} /><rect x={-464} y={-1064} width={118} height={158} fill="#e8dcc0" stroke={O} strokeWidth={3} /><circle cx={-405} cy={-1004} r={26} fill="#c8a888" stroke={O} strokeWidth={3} /><path d="M-450 -916 Q-405 -966 -360 -916Z" fill="#6a5a4a" stroke={O} strokeWidth={3} />
  <Floor x={-1700} y={0} w={3400} h={700} c="#b07450" /><Plinth x={-1700} y={0} w={3400} />
  {bed ? <BedBox x={-260} /> : null}
  <Bx x={340} y={-300} w={220} h={300} c="#7a5a3e" r={4} /><Ln d="M340 -170 H560" w={4} /><Ci x={450} y={-235} r={10} c="#d9c38a" sw={3} /><Ci x={450} y={-100} r={10} c="#d9c38a" sw={3} />
  <PillBox x={392} y={-300} s={0.8} /><NoteS x={488} y={-300} /><Specs x={518} y={-306} />
  <Door x={1180} y={0} w={320} h={780} c="#6a4a32" frame="#4a3626" /><Cane x={930} y={0} />
  {kids}
  {night ? <g><Dim o={night * 0.6} /><Soft x={450} y={-420} r={460} c="#ffd98a" o={night * 0.3} /></g> : null}
  {front}
</g>;

// улица у моря: дома с вывесками на чужом языке
export const Quay: React.FC<{ kids?: React.ReactNode; front?: React.ReactNode }> = ({ kids, front }) => <g><rect x={-2400} y={-1800} width={4800} height={1800} fill="#a8d4ee" />
  {[-1700, -1160, -620, -80, 460, 1000, 1540].map((x, i) => { const h = 980 + (i % 3) * 140, c = ["#f0e0c0", "#e0b888", "#f4ece0", "#d89a70", "#e8d4b0", "#f0d8b0", "#e4c4a0"][i];
    return <g key={x}><Bx x={x} y={-40 - h} w={520} h={h} c={c} r={3} />{Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={x + 70 + (k % 2) * 250} y={-40 - h + 90 + Math.floor(k / 2) * 230} width={130} height={150} fill="#3a5a78" stroke={O} strokeWidth={4} /><Ln d={`M${x + 70 + (k % 2) * 250 - 10} ${-40 - h + 250 + Math.floor(k / 2) * 230} h150`} w={8} c="#f4f0e6" /></g>)}
      <Sign x={x + 260} y={-330} w={400} c={["#2a6ab0", "#c9302a", "#2f8a5a", "#e0a020", "#6a3a8a", "#c9302a", "#2a6ab0"][i]} n={6 + (i % 3)} seed={i + 2} /></g>; })}
  <rect x={-2400} y={-40} width={4800} height={180} fill="#d8d0c0" /><Ln d="M-2400 -40 H2400" w={5} /><rect x={-2400} y={140} width={4800} height={30} fill="#b8b0a0" /><Ln d="M-2400 140 H2400" w={5} />
  <rect x={-2400} y={170} width={4800} height={700} fill="#4a4c54" />
  {kids}{front}</g>;

// облачко реплики (координаты сцены)
export const Bub: React.FC<{ x: number; y: number; text: string; a: number; b?: number; tx?: number; ty?: number; size?: number; c?: string; fg?: string }> = ({ x, y, text, a, b = 999, tx = 0, ty = 110, size = 46, c = "#fff", fg = O }) => {
  const t = useTs(), cam = useCam(); if (t < a || t > b) return null; const k = ease((t - a) / 0.25), lines = text.split("|"), w = Math.max(...lines.map((l) => l.length)) * size * 0.64 + 70, h = lines.length * size * 1.18 + 44;
  // облачко держится ниже плашки дня и внутри ширины кадра; хвост продолжает указывать на того же героя
  const x0 = x, y0 = y, minY = cam.y + (118 - FOCUS_Y) / cam.z + h / 2, hw = 540 / cam.z - w / 2 - 20 / cam.z;
  if (y < minY) y = minY; if (hw > 0) x = Math.max(cam.x - hw, Math.min(cam.x + hw, x)); tx -= x - x0; ty -= y - y0;
  return <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * k})`} opacity={k}>
    <path d={`M${tx - 26} ${h / 2 - 8} L${tx} ${ty} L${tx + 26} ${h / 2 - 8}Z`} fill={c} stroke={O} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={c} stroke={O} strokeWidth={6} /><path d={`M${tx - 22} ${h / 2 - 10} L${tx} ${ty - 10} L${tx + 22} ${h / 2 - 10}Z`} fill={c} />
    {lines.map((l, i) => <text key={i} y={(i - (lines.length - 1) / 2) * size * 1.18 + size * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={fg}>{l}</text>)}</g>;
};

// старческая кисть крупно (тыльная сторона), снизу рукав пижамы
export const OldHand: React.FC<{ x: number; y: number; s?: number; flip?: boolean; t: number }> = ({ x, y, s = 1, flip, t }) => { const sh = Math.sin(t * 23 + (flip ? 1 : 0)) * 3, sk = ST.skin!;
  return <g transform={`translate(${x + sh} ${y}) scale(${flip ? -s : s} ${s})`}>
    <Pth d="M-124 440 L-112 110 L112 110 L124 440Z" c="#a9bcd2" />{[-70, -20, 30, 80].map((sx) => <Ln key={sx} d={`M${sx} 124 L${sx * 1.05} 430`} w={8} c="#7e93b2" />)}<Bx x={-118} y={100} w={236} h={34} c="#8ea2bc" r={8} sw={4} />
    {[[-78, -80, -88, -250], [-26, -86, -32, -292], [26, -86, 24, -288], [76, -78, 86, -232]].map(([ax, ay, bx, by], i) => <g key={i}><Ln d={`M${ax} ${ay} L${bx} ${by}`} w={58} /><Ln d={`M${ax} ${ay} L${bx} ${by}`} w={48} c={sk} /><ellipse cx={bx} cy={by + 12} rx={14} ry={16} fill="#f2e2d0" stroke={O} strokeWidth={2.5} /><Ln d={`M${(ax + bx) / 2 - 14} ${(ay + by) / 2 + 8} h28 M${(ax + bx) / 2 - 11} ${(ay + by) / 2 + 18} h22`} w={2.5} o={0.6} /></g>)}
    <Ln d="M-92 50 L-176 -44" w={62} /><Ln d="M-92 50 L-176 -44" w={52} c={sk} />
    <Pth d="M-104 104 Q-122 -10 -100 -96 L100 -96 Q122 -10 104 104Z" c={sk} />
    {[[-44, 18, 17], [34, -34, 12], [62, 54, 14], [-64, -54, 10], [8, 76, 9], [-10, -66, 8]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#a8805e" opacity={0.6} />)}
    <path d="M-32 104 Q-22 30 -30 -80 M24 104 Q34 40 26 -40 Q24 -70 34 -92 M-30 -14 Q0 -24 26 -40" fill="none" stroke="#6a80b0" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
  </g>; };

// записка крупно
const NoteBig: React.FC<{ t: number; ring: number }> = ({ t, ring }) => <g transform="translate(-30 -230) rotate(-4)">
  <rect x={-330} y={-300} width={660} height={600} fill="#f8f4e4" stroke={O} strokeWidth={6} />
  {Array.from({ length: 9 }, (_, i) => <Ln key={i} d={`M-300 ${-220 + i * 62} H300`} w={2} c="#b8c8e0" />)}
  {["Тому, кто проснётся", "в этом теле.", "Одна в день.", "Не пропускай."].map((l, i) => <text key={i} x={-300} y={-178 + i * 92} fontFamily={fontFamily} fontStyle="italic" fontWeight={700} fontSize={50} fill="#2a3a7a" transform={`rotate(${(hash(i) - 0.5) * 3} -290 ${-178 + i * 92})`}>{l}</text>)}
  <text x={120} y={238} fontFamily={fontFamily} fontStyle="italic" fontWeight={800} fontSize={66} fill="#2a3a7a">23:50</text>
  {ring > 0 ? <ellipse cx={226} cy={214} rx={150} ry={64} fill="none" stroke="#e0303a" strokeWidth={9} {...rv(ring)} /> : null}</g>;

export const T1 = mkEp({ words: w1, paras: p1, voice: "epot1/voice.wav", part: 1, series: "ОБМЕН ТЕЛАМИ", acc: ACCT, fix: [["двадцать три пятьдесят", "23:50"]],
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs(), look = t > w("сначала") - 0.2; return <Room t={t} kids={<g><Hero x={-120} y={80} s={1.1} look={ST} seed={4} lean={4} expr={look ? "focus" : "shock"} gaze={look ? [0.9, 0.3] : [-0.9, -0.3]} handL={[-90, -260]} handR={[90, -260]} />
      <Tag x={-860} y={-1090} text="НЕ К ЗЕРКАЛУ" a={w("зеркалу") - 0.1} c="#ff4d57" fg="#fff" size={30} /><Tag x={420} y={-480} text="СНАЧАЛА СЮДА" a={w("тумбочку") - 0.1} c="#ffc933" size={30} /></g>} />; };
    const Sc1a: React.FC = () => { const t = useTs(), op = t > w("открываешь") - 0.1; return <Room t={t} kids={<g><g transform="translate(-330 -300) rotate(90) scale(0.9)"><Hero x={0} y={0} noShadow look={ST} seed={4} expr={op ? "shock" : "sad"} gaze={[-1, 0.1]} handL={[-84, -260]} handR={[84, -260]} /></g>
      <Pth d="M-520 -360 Q-200 -390 80 -350 L100 -220 L-520 -220Z" c="#e8a87a" /><Ln d="M-480 -330 Q-200 -356 60 -324" w={3} c="#c08860" />
      <Tag x={-60} y={-860} text="ЧУЖОЙ ПОТОЛОК" a={w("потолок") - 0.1} c="#ffc933" size={30} /></g>} />; };
    const Sc1b: React.FC = () => { const t = useTs(); return <g><Bg c="#2a2420" /><Soft x={0} y={-60} r={700} c="#ffe0b0" o={0.14} /><OldHand x={-230} y={140} t={t} flip /><OldHand x={230} y={140} t={t} />
      <Tag x={0} y={-470} text="НЕ ТВОИ РУКИ" a={w("руки") - 0.05} c="#ff4d57" fg="#fff" size={34} /></g>; };
    const Sc1c: React.FC = () => { const t = useTs(), up = ease((t - w("встаешь") + 0.1) / 0.8), cr = w("хрустят"); return <Room t={t} kids={<g><Hero x={-100} y={80} s={1.1} look={ST} seed={4} lean={lerp(14, 5, up)} expr={t > cr ? "shock" : "worry"} gaze={[0, 0.5]} handL={[-70, -250]} handR={[70, -250]} />
      {[-1, 1].map((d) => { const k = cl01((t - cr) / 0.5); return k > 0 && k < 1 ? <g key={d} transform={`translate(${-100 + d * 40} -120) scale(${0.6 + k})`} opacity={1 - k}><path d="M0 -40 L10 -10 L40 0 L10 10 L0 40 L-10 10 L-40 0 L-10 -10Z" fill="#fff" stroke={O} strokeWidth={4} /></g> : null; })}
      <Tag x={-100} y={-40} text="ХРУСТЬ" a={cr} b={cr + 1.4} c="#fff" size={28} /></g>} />; };
    const Sc1d: React.FC = () => { const t = useTs(), m = t > w("моргает") - 0.2; return <Room t={t} mir={<Hero x={-860} y={-380} s={0.78} noShadow look={ST} seed={4} expr={m ? "sad" : "shock"} gaze={[0, 0]} />} kids={<g><Hero x={-860} y={90} s={1.2} back look={ST} seed={4} lean={4} />
      <Tag x={-600} y={-1050} text="ЭТО ТЫ" a={w("моргает") - 0.1} c="#ff4d57" fg="#fff" size={28} /></g>} />; };
    const Sc2a: React.FC = () => { const t = useTs(); return <g><Sky id="o1s" c1="#7ab8e4" c2="#d8eef8" stars={0} /><Sea y={-330} t={t} c="#3a8ac0" />
      {[-1300, -760, -220, 320, 860].map((x, i) => { const h = 520 + hash(i * 5) * 260, c = ["#f0e6d2", "#e8c89a", "#f4f0e8", "#d8a878", "#ece0c8"][i]; return <g key={x}><Bx x={x} y={260 - h} w={500} h={h + 600} c={c} r={2} /><Pth d={`M${x - 20} ${260 - h} L${x + 250} ${180 - h} L${x + 520} ${260 - h}Z`} c="#c0603a" />{[0, 1].map((k) => <rect key={k} x={x + 70 + k * 220} y={330 - h} width={130} height={140} fill="#3a5a78" stroke={O} strokeWidth={4} />)}
        <Sign x={x + 250} y={110} w={420} c={["#2a6ab0", "#c9302a", "#2f8a5a", "#e0a020", "#6a3a8a"][i]} n={6 + (i % 2)} seed={i + 9} /></g>; })}
      <Tag x={0} y={-640} text="ЧУЖОЙ ЯЗЫК" a={w("вывески") - 0.1} c="#ffc933" size={30} /></g>; };
    const Sc2b: React.FC = () => { const t = useTs(); return <Room t={t} kids={<g><Hero x={380} y={110} s={1.1} look={ST} seed={4} lean={3} expr="shock" talk={tk(t, 13)} gaze={[-0.3, -0.2]} handL={[-150, -440]} handR={[150, -440]} />
      <Tag x={380} y={-1130} text="ЧУЖОЙ ГОЛОС" a={w("голос") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>} />; };
    const Sc3a: React.FC = () => { const t = useTs(), a0 = p(3) + 0.4, big = cl01((t - w("восемь") + 0.1) / 0.4);
      const arcs = Array.from({ length: 26 }, (_, i) => { const a1 = hash(i * 11) * 6.28, r1 = 300 * Math.sqrt(hash(i * 5)), a2 = hash(i * 17) * 6.28, r2 = 300 * Math.sqrt(hash(i * 23)); return [Math.cos(a1) * r1, -300 + Math.sin(a1) * r1, Math.cos(a2) * r2, -300 + Math.sin(a2) * r2, a0 + i * 0.32]; });
      return <g><Sky id="o1e" c1="#03050e" c2="#0a1028" stars={1} /><Earth x={0} y={-300} r={360} id="o1" /><Dim o={0.35} />
        {arcs.map(([x1, y1, x2, y2, a], i) => { const k = cl01((t - a) / 0.9), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 160 - hash(i) * 120; return k > 0 ? <g key={i}><path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke={i % 2 ? "#7ff0ff" : "#ffc933"} strokeWidth={6} strokeLinecap="round" {...rv(k)} /><circle cx={x1} cy={y1} r={9} fill="#fff" stroke={O} strokeWidth={3} />{k > 0.95 ? <circle cx={x2} cy={y2} r={9} fill="#fff" stroke={O} strokeWidth={3} /> : null}</g> : null; })}
        <Tag x={0} y={-860} text="00:00" a={w("полночь") - 0.1} b={w("восемь") - 0.2} c="#ffc933" size={36} />
        {big > 0 ? <g transform={`translate(0 280) scale(${0.8 + 0.2 * big})`} opacity={big}><text textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={120} fill="#fff" stroke={O} strokeWidth={8} paintOrder="stroke">8 000 000 000</text></g> : null}</g>; };
    const Sc3b: React.FC = () => { const t = useTs(); return <Quay kids={<g>{[-760, -380, 0, 380, 760].map((x, i) => <Hero key={x} x={x} y={120 + (i % 2) * 40} s={0.95} look={CR(i + 1)} seed={i + 6} expr="shock" gaze={[0, 0.9]} handL={[-46, -470 + Math.sin(t * 3 + i) * 8]} handR={[46, -462]} />)}</g>} />; };
    const Sc4: React.FC = () => { const t = useTs(); return <Room t={t} kids={<g><Hero x={-80} y={80} s={1.1} look={ST} seed={4} lean={4} expr="focus" gaze={t < w("палка") ? [0.9, 0.3] : [1, -0.1]} handL={[-90, -260]} handR={[90, -260]}><Ln d="M44 -476 L66 -456" w={5} c="#b06a5a" /><Ln d="M50 -476 l-6 6 M58 -468 l-6 6" w={3} c="#b06a5a" /></Hero>
      <Tag x={300} y={-450} text="ТАБЛЕТКИ" a={w("таблетки") - 0.1} c="#ffc933" size={28} /><Tag x={660} y={-450} text="ОЧКИ" a={w("очки") - 0.1} c="#ffc933" size={28} /><Tag x={900} y={-700} text="ПАЛКА" a={w("палка") - 0.1} c="#ffc933" size={28} /><Tag x={-30} y={-760} text="ШРАМ" a={w("шрамы") - 0.1} c="#ffc933" size={28} /></g>} />; };
    const Sc5: React.FC = () => { const t = useTs(), full = t > w("глотаешь") ? 6 : 7, pop = cl01((t - w("глотаешь")) / 0.6);
      return <g><Bg c="#6a4a32" />{Array.from({ length: 9 }, (_, i) => <Ln key={i} d={`M-1200 ${-900 + i * 230} Q0 ${-880 + i * 230} 1200 ${-900 + i * 230}`} w={4} c="#5a3e2a" />)}<Soft x={0} y={-200} r={800} c="#ffe0b0" o={0.18} />
        <NoteBig t={t} ring={cl01((t - w("стоит") - 0.5) / 0.7)} /><Blister x={130} y={300} s={1.15} full={full} rot={6} />
        {pop > 0 && pop < 1 ? <g transform={`translate(${40 + pop * 260} ${260 - pop * 420}) rotate(${pop * 300})`}><ellipse rx={20} ry={14} fill="#e8604e" stroke={O} strokeWidth={3} /></g> : null}
        <Tag x={130} y={150} text={`ТАБЛЕТОК: ${full}`} a={w("семь") - 0.1} c={full < 7 ? "#ff4d57" : "#ffc933"} fg={full < 7 ? "#fff" : O} size={30} />
        <Tag x={0} y={-640} text="ХОЗЯИН ЗНАЛ" a={w("знал") - 0.1} c="#ff4d57" fg="#fff" size={36} /></g>; };
    const Sc6a: React.FC = () => { const t = useTs(); return <Quay kids={<g><Hero x={-380} y={290} s={1.05} sit bulk={1.35} look={SUIT} seed={7} expr="sad" talk={tk(t, 5) * 0.5} gaze={[0.2, 0.5]} handL={[-90, -150]} handR={[90, -150]}>
      {[-1, 1].map((d) => [0, 1].map((j) => { const q = (t * 0.9 + j * 0.5 + (d > 0 ? 0.25 : 0)) % 1; return <path key={`${d}${j}`} d={`M${d * 34} ${-506 + q * 120} q-8 14 0 22 q8 -8 0 -22Z`} fill="#9fd6ff" stroke={O} strokeWidth={2.5} opacity={1 - q} />; }))}</Hero>
      <Hero x={700} y={130} s={0.9} look={CR(4)} seed={8} expr="worry" gaze={[-0.9, 0.2]} /></g>} />; };
    const Sc6b: React.FC = () => { const t = useTs(); return <Quay kids={<g><Hero x={380} y={130} s={1.05} look={APR} seed={9} expr="focus" talk={tk(t, 14)} gaze={[-0.6, 0]} handR={[160 + Math.sin(t * 9) * 30, -500]} handL={[-90, -300]}><Pth d="M-58 -380 L58 -380 L66 -150 L-66 -150Z" c="#f4f4ee" sw={4} /><Ln d="M-50 -380 L-62 -430 M50 -380 L62 -430" w={4} /></Hero>
      <Hero x={-380} y={290} s={1.05} sit bulk={1.35} look={SUIT} seed={7} expr="sad" gaze={[0.6, 0.2]} handL={[-90, -150]} handR={[90, -150]} />
      <Bub x={460} y={-860} text="なにこれ!?" a={w("ругается") - 0.1} tx={-40} ty={130} size={56} /></g>} />; };
    const Sc6c: React.FC = () => { const t = useTs(), k = ease((t - w("маленькая") + 0.1) / 2.2), gx = lerp(-700, -120, k), talkG = t > w("басом") - 0.1;
      return <Quay kids={<g><Hero x={250} y={130} s={1.08} look={STD} seed={4} lean={4} expr={talkG ? "shock" : "worry"} gaze={[-0.8, 0.7]} handL={[-90, -260]} handR={[90, -260]} />
        <Hero x={gx} y={150} s={0.62} look={GR} seed={11} walk={k < 1 ? 1 : 0} expr={talkG ? "smirk" : "neutral"} talk={talkG && t < w("самары") + 0.4 ? tk(t, 8) : 0} gaze={[0.7, -0.7]} handL={[-84, -250]} handR={[84, -250]} />
        <Bub x={-300} y={-560} text="МУЖИК,|ТЫ РУССКИЙ?" a={w("мужик") - 0.1} b={w("гриша") - 0.15} tx={160} ty={200} size={44} />
        <Bub x={-300} y={-560} text="Я ГРИША" a={w("гриша") - 0.1} tx={160} ty={170} size={52} />
        <Tag x={-120} y={-250} text="ДАЛЬНОБОЙЩИК ИЗ САМАРЫ" a={w("дальнобойщик") - 0.1} c="#ffc933" size={26} /></g>} />; };
    const Sc7a: React.FC = () => { const t = useTs(), ring = t < w("трубку") - 0.3; return <g><Bg c="#1a1820" /><Soft x={0} y={-60} r={600} c="#9fc6ff" o={0.15} /><Smartphone x={0} y={-60} s={1.25} rot={ring ? Math.sin(t * 50) * 2.5 : 0}><ScreenCall t={t} name="+7 9•• ••• •• 31" sub="Входящий звонок" /></Smartphone>
      <Tag x={0} y={-560} text="ЭТО ТВОЙ НОМЕР" a={w("номер", 1) - 0.1} c="#ff4d57" fg="#fff" size={34} /></g>; };
    const Sc7b: React.FC = () => { const t = useTs(), sp = t > w("собственный") - 0.2; return <Room t={t} mode="night" night={1} kids={<Hero x={60} y={90} s={1.1} look={STD} seed={4} lean={3} expr={sp ? "shock" : "worry"} gaze={[-0.6, 0]} handR={[96, -500]} hold="phone" handL={[-80, -260]} />}
      front={<Tag x={60} y={-900} text="«НЕ ИЩИ МЕНЯ»" a={w("ищи") - 0.1} c="#ff4d57" fg="#fff" size={34} />} />; };
    return { hud: (t) => t < p(5) ? "ДЕНЬ 1 · 07:12" : t < w("глотаешь") ? "ДЕНЬ 1 · ТАБЛЕТОК 7" : t < p(7) ? "ДЕНЬ 1 · ТАБЛЕТОК 6" : "ДЕНЬ 1 · ВЕЧЕР",
      beats: [[0, Sc0, "#d9c49c", -250, -560, 0.62, 0.68, 300, -520], [p(1), Sc1a, "#d9c49c", -40, -420, 0.9, 1.0], [w("руки") - 0.15, Sc1b, "#2a2420", 0, -40, 1, 1.08], [w("встаешь") - 0.2, Sc1c, "#d9c49c", -100, -480, 0.85, 0.92],
        [w("зеркале") - 0.2, Sc1d, "#d9c49c", -860, -660, 1.1, 1.2], [p(2), Sc2a, "#9fd2f0", 0, -220, 0.62, 0.68], [w("кричишь") - 0.2, Sc2b, "#d9c49c", 380, -560, 0.85, 0.95],
        [p(3), Sc3a, "#04060f", 0, -260, 0.72, 0.8], [w("узнали") - 0.4, Sc3b, "#a8d4ee", 0, -420, 0.62, 0.68], [p(4), Sc4, "#d9c49c", 160, -480, 0.6, 0.65],
        [p(5), Sc5, "#6a4a32", 0, -60, 0.9, 0.98], [p(6), Sc6a, "#a8d4ee", -260, -440, 0.82, 0.9], [w("женщина") - 0.2, Sc6b, "#a8d4ee", 200, -480, 0.78, 0.86], [w("маленькая") - 0.2, Sc6c, "#a8d4ee", 20, -440, 0.78, 0.88],
        [p(7), Sc7a, "#1a1820", 0, -60, 1, 1.1], [w("трубку") - 0.3, Sc7b, "#2a2430", 60, -560, 0.95, 1.08]],
      rules: [[w("вот"), p(5), "ЧИТАЙ ЧУЖОЕ ТЕЛО|КАК ИНСТРУКЦИЮ"]],
      hits: [[w("открываешь"), "pop", 0.35], [w("руки"), "swish", 0.3], [w("хрустят"), "tap", 0.5], [w("зеркале"), "sting", 0.4], [w("кричишь"), "boom2", 0.35], [w("полночь"), "tick", 0.4], [w("восемь"), "whoosh", 0.4], [w("глотаешь"), "pop2", 0.4], [w("знал"), "boom2", 0.5], [w("басом"), "thud", 0.4], [w("звонит"), "dial", 0.35], [w("ищи"), "sting", 0.45]],
      real: [[p(2), "waves", 0.14], [p(6), "waves", 0.08], [w("собственный"), "heartbeat", 0.22]] };
  } });
