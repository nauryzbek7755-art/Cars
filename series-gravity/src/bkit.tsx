// «Коробка» — мир: ночная стоянка, фура, кабина изнутри (камера со стороны лобового стекла), спальник, обзор через лобовое, коробка, конверт.
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, hash, fontFamily } from "./lib";
import { mono } from "./rkit";
import { O, Bx, Ln, Pth, Ci, Soft, dark, light } from "./hd";
import { Hero, Look, HExpr, HoldItem } from "./hero";

const useT = () => useCurrentFrame() / FPS;
type P2 = [number, number];
type HP = { x: number; y: number; s?: number; expr?: HExpr; gaze?: P2; handL?: P2; handR?: P2; walk?: number; lean?: number; hold?: HoldItem; holdL?: HoldItem; talk?: number; sit?: boolean; back?: boolean; noShadow?: boolean; headTurn?: number; children?: React.ReactNode };

export const GENA_L: Look = { skin: "#e6b892", hair: "short", hairC: "#3a2f28", top: "#55604a", pants: "#2f333c", shoes: "#2a2622", puffer: true, stubble: true };
export const Gena: React.FC<HP> = (p) => <Hero look={GENA_L} seed={2} bulk={1.08} {...p}>{p.back ? null : <g transform="translate(0 -528)"><path d="M-30 30 Q-14 18 0 26 Q14 18 30 30 Q14 40 0 34 Q-14 40 -30 30Z" fill="#3a2f28" stroke={O} strokeWidth={2.5} /></g>}{p.children}</Hero>;
// мужчина в дорогом пальто
export const Coat: React.FC<HP> = (p) => <Hero look={{ skin: "#ecc4a2", hair: "short", hairC: "#58544e", top: "#23222c", pants: "#23222c", shoes: "#111116", scarf: "#c9c0ac", jacket: true }} seed={6} bulk={1.06} s={1.04} {...p}><Pth d="M-80 -256 L-96 -92 L96 -92 L80 -256Z" c="#23222c" /><Ln d="M0 -256 V-92" w={3} c="#4a4856" />{p.children}</Hero>;
export const Sgt: React.FC<HP & { baton?: boolean }> = ({ baton, ...p }) => { const h = p.handR ?? [84, -234];
  return <Hero look={{ skin: "#e6b892", hair: "short", hairC: "#3a2f28", top: "#47566e", pants: "#2c3548", shoes: "#14141a", hat: "police", hatC: "#3a4a6a", jacket: true, stubble: true }} seed={8} {...p}>
    {baton ? <g transform={`translate(${h[0]} ${h[1]}) rotate(28)`}><rect x={-9} y={-170} width={18} height={170} rx={6} fill="#f4f4ee" stroke={O} strokeWidth={4} />{[0, 1, 2].map((i) => <rect key={i} x={-7} y={-160 + i * 56} width={14} height={26} fill="#222" />)}</g> : null}
    {p.children}</Hero>; };
// рука, входящая в кадр: (x,y) — кисть, from — откуда идёт предплечье
export const ArmIn: React.FC<{ x: number; y: number; fx: number; fy: number; c?: string; skin?: string; w?: number; shake?: number }> = ({ x, y, fx, fy, c = "#55604a", skin = "#e6b892", w = 64 }) => { const ang = (Math.atan2(y - fy, x - fx) * 180) / Math.PI - 90;
  return <g><path d={`M${fx} ${fy} L${x} ${y}`} stroke={O} strokeWidth={w + 8} strokeLinecap="round" /><path d={`M${fx} ${fy} L${x} ${y}`} stroke={c} strokeWidth={w} strokeLinecap="round" />
    <g transform={`translate(${x} ${y}) rotate(${ang})`}><rect x={-w / 2 - 2} y={-16} width={w + 4} height={26} rx={9} fill={dark(c, 0.8)} stroke={O} strokeWidth={4} />
      <path d={`M${w * 0.5} 24 q${w * 0.34} 8 ${w * 0.2} ${w * 0.5}`} fill={skin} stroke={O} strokeWidth={5} strokeLinecap="round" />
      <rect x={-w * 0.5} y={8} width={w} height={w * 1.1} rx={w * 0.34} fill={skin} stroke={O} strokeWidth={5} />
      {[-0.22, 0, 0.22].map((k) => <path key={k} d={`M${k * w} ${w * 0.7} V${w * 1.04}`} stroke={O} strokeWidth={3} strokeLinecap="round" opacity={0.65} />)}</g></g>; };

export const Snow: React.FC<{ t: number; n?: number; x0?: number; w?: number; y0?: number; h?: number; v?: number; wind?: number }> = ({ t, n = 70, x0 = -1400, w = 2800, y0 = -1500, h = 1700, v = 120, wind = -70 }) => <g>{Array.from({ length: n }, (_, i) => { const sp = 0.6 + hash(i) * 0.9, yy = ((hash(i * 3) * h + t * v * sp) % h) + y0, xx = x0 + ((hash(i * 7) * w + t * wind * sp + w * 10) % w); return <circle key={i} cx={xx} cy={yy} r={2.5 + hash(i * 5) * 4} fill="#fff" opacity={0.65} />; })}</g>;

// коробка: (x,y) — середина низа
export const Box: React.FC<{ x: number; y: number; s?: number; holes?: boolean; t?: number }> = ({ x, y, s = 1, holes, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Bx x={-210} y={-270} w={420} h={270} c="#c49a68" r={4} sw={5} />
    <path d="M-210 -226 L-168 -270 L168 -270 L210 -226" fill="none" stroke="#9a7648" strokeWidth={3} />
    <rect x={-210} y={-155} width={420} height={40} fill="#d9cfa6" opacity={0.92} stroke="#a89a6a" strokeWidth={2.5} /><rect x={-22} y={-270} width={44} height={270} fill="#d9cfa6" opacity={0.92} stroke="#a89a6a" strokeWidth={2.5} />
    <text x={-120} y={-52} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#7a5a30" opacity={0.7} transform="rotate(-3 -120 -52)">ЧИТА</text>
    {holes ? <g>{[0, 1, 2, 3, 4].map((i) => { const hx = 60 + i * 28; return <g key={i}><circle cx={hx} cy={-220} r={6} fill="#14100c" stroke={O} strokeWidth={2} />
      {[0, 1].map((j) => { const k = (t * 0.5 + i * 0.17 + j * 0.5) % 1; return <circle key={j} cx={hx + Math.sin(k * 7 + i) * 10} cy={-226 - k * 70} r={4 + k * 11} fill="#fff" opacity={0.42 * (1 - k)} />; })}</g>; })}</g> : null}
  </g>
);
export const Envelope: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number }> = ({ x, y, s = 1, rot = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {open > 0 ? <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={-120 + i * 3} y={-74 - open * 58 - i * 7} width={240} height={90} rx={3} fill={i % 2 ? "#b8c4a0" : "#ccd6b2"} stroke={O} strokeWidth={3} />)}<rect x={-30} y={-90 - open * 58} width={60} height={110} fill="#d8b070" stroke={O} strokeWidth={2} opacity={0.9} /></g> : null}
    <rect x={-160} y={-90} width={320} height={190} rx={6} fill="#b98f58" stroke={O} strokeWidth={5} /><path d="M-160 -90 L0 22 L160 -90" fill="none" stroke={dark("#b98f58", 0.7)} strokeWidth={4} /><path d="M-160 100 L-30 0 M160 100 L30 0" stroke={dark("#b98f58", 0.8)} strokeWidth={3} />
  </g>
);
export const Truck: React.FC<{ x: number; y?: number; s?: number; t: number; rolling?: boolean; lights?: boolean }> = ({ x, y = 0, s = 1, t, rolling, lights = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-300} cy={8} rx={880} ry={26} fill="#000" opacity={0.28} />
    {/* прицеп */}
    <Bx x={-1200} y={-620} w={1000} h={440} c="#5a6e7c" r={6} />{Array.from({ length: 12 }, (_, i) => <Ln key={i} d={`M${-1170 + i * 80} -610 V-190`} w={3} c="#465864" />)}<text x={-700} y={-380} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={66} fill="#e8ecf0" opacity={0.85}>СОВТРАНСАВТО</text>
    <Bx x={-1180} y={-180} w={960} h={26} c="#2a2d34" r={3} sw={4} shade="none" />
    {/* тягач */}
    <Pth d="M-160 -130 L-160 -560 Q-160 -610 -100 -610 L150 -610 Q200 -610 214 -540 L250 -360 L290 -340 Q310 -330 310 -300 L310 -130Z" c="#3a6a9a" />
    <Pth d="M40 -560 L150 -560 Q172 -556 178 -520 L200 -400 L40 -400Z" c={lights ? "#22303e" : "#8aa6b8"} sw={4} /><Pth d="M-120 -560 L10 -560 L10 -400 L-120 -400Z" c={lights ? "#1a2432" : "#8aa6b8"} sw={4} />
    <Bx x={-20} y={-380} w={40} h={10} c="#c9ccd2" r={3} sw={2} shade="none" /><Ln d="M20 -390 V-160" w={3} c={dark("#3a6a9a", 0.65)} /><Bx x={296} y={-300} w={26} h={44} c={lights ? "#fff2c0" : "#c9ccd2"} r={6} sw={3} />
    {lights ? <path d="M322 -278 L900 -420 L900 -40 L322 -258Z" fill="#fff2c0" opacity={0.13} /> : null}
    <Bx x={-140} y={-130} w={430} h={30} c="#22252c" r={3} sw={3} shade="none" />
    {[-1020, -880, -440, -300, 180].map((wx) => <g key={wx} transform={`translate(${wx} -56)`}><circle r={72} fill="#14151a" stroke={O} strokeWidth={5} /><g transform={`rotate(${rolling ? t * 500 : 0})`}><circle r={32} fill="#8a8f98" stroke={O} strokeWidth={4} /><path d="M-24 0 H24 M0 -24 V24" stroke={O} strokeWidth={5} /></g></g>)}
  </g>
);
// стоянка ночью: фонарь, лес, снег. Фура стоит слева, дверь кабины x≈0 + смещение
export const Lot: React.FC<{ t: number; kids?: React.ReactNode; truck?: boolean; door?: number }> = ({ t, kids, truck = true }) => (
  <g>
    <rect x={-2200} y={-1700} width={4600} height={1700} fill="#0e1526" />
    {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={-2100 + hash(i) * 4400} cy={-1650 + hash(i * 3) * 800} r={1.6} fill="#fff" opacity={0.6} />)}
    <path d={`M-2200 -300 ${Array.from({ length: 56 }, (_, i) => `L${-2200 + i * 84} ${-300 - (i % 2 ? 120 + hash(i) * 150 : 30)}`).join(" ")} L2400 0 L-2200 0Z`} fill="#0a101c" />
    <rect x={-2200} y={0} width={4600} height={520} fill="#c8d2de" /><rect x={-2200} y={0} width={4600} height={12} fill="#e4eaf2" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-2100 + i * 330} ${60 + (i % 3) * 70} q70 -20 140 0`} stroke="#a8b4c2" strokeWidth={5} fill="none" />)}
    <g transform="translate(860 0)"><Bx x={-10} y={-900} w={20} h={900} c="#2a2d34" r={3} sw={3} shade="none" /><Ln d="M0 -890 q60 -30 130 -10" w={10} /><Bx x={100} y={-904} w={70} h={22} c="#ffcf7a" r={6} sw={3} /><path d="M135 -882 L-260 0 L560 0Z" fill="#ffcf7a" opacity={0.12} /><Soft x={135} y={-860} r={260} c="#ffcf7a" o={0.45} /></g>
    {truck ? <Truck x={-30} t={t} /> : null}
    {kids}
    <Snow t={t} x0={-1500} w={3200} />
  </g>
);
// трасса: фура едет на месте, фон плывёт
export const Road: React.FC<{ t: number; speed?: number; kids?: React.ReactNode }> = ({ t, speed = 900, kids }) => { const sc = (w: number) => -((t * speed) % w);
  return <g>
    <rect x={-2400} y={-1500} width={4800} height={1500} fill="#0c1220" />
    <circle cx={700} cy={-1120} r={70} fill="#dfe6f2" opacity={0.9} /><Soft x={700} y={-1120} r={260} c="#dfe6f2" o={0.28} />
    <g transform={`translate(${sc(420) * 0.25} 0)`}>{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-2400 + i * 300} -130 l80 -${260 + hash(i) * 180} l80 ${260 + hash(i) * 180}Z`} fill="#0a0f1a" stroke="#111a2a" strokeWidth={3} />)}</g>
    <rect x={-2400} y={-130} width={4800} height={140} fill="#c2ccd8" />
    <rect x={-2400} y={0} width={4800} height={210} fill="#31353e" />
    <g transform={`translate(${sc(320)} 0)`}>{Array.from({ length: 20 }, (_, i) => <rect key={i} x={-2400 + i * 320} y={110} width={170} height={13} fill="#d8dce2" />)}</g>
    <rect x={-2400} y={210} width={4800} height={320} fill="#c8d2de" />
    {kids}
    <Snow t={t} n={80} x0={-1800} w={3600} v={200} wind={-900} />
  </g>; };
// кабина изнутри. Гена сидит x=0 за рулём лицом к зрителю, дальше спальник со шторкой
export const CabIn: React.FC<{ t: number; kids?: React.ReactNode; radio?: number; lightK?: number; curtain?: number; front?: React.ReactNode; box?: boolean }> = ({ t, kids, radio = 1, lightK = 1, curtain = 1, front, box = true }) => (
  <g>
    <rect x={-900} y={-1100} width={1800} height={1700} fill="#1a1d26" />
    {/* задняя стенка, спальник */}
    <rect x={-560} y={-830} width={1120} height={480} rx={18} fill="#232732" stroke={O} strokeWidth={6} />
    <rect x={-540} y={-810} width={1080} height={440} rx={12} fill="#14161e" />
    {box ? <Box x={270} y={-370} s={0.82} /> : null}
    <Bx x={-540} y={-380} w={1080} h={30} c="#3a4050" r={3} sw={3} shade="none" />
    {/* шторка: k=1 приоткрыта слева */}
    <g>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-540 + i * 84 * curtain} y={-814} width={84 * curtain} height={448} fill={i % 2 ? "#6a3a34" : "#7a453e"} stroke={O} strokeWidth={3} />)}<Ln d="M-548 -816 H548" w={8} c="#8a8f98" /></g>
    <Pth d="M-900 -360 L-560 -360 L-560 -1100 L-900 -1100Z" c="#262a35" sw={4} /><Pth d="M900 -360 L560 -360 L560 -1100 L900 -1100Z" c="#262a35" sw={4} />
    {/* дверные окна по бокам: ночь */}
    <rect x={-860} y={-860} width={260} height={360} rx={18} fill="#0a0f1a" stroke={O} strokeWidth={6} /><rect x={600} y={-860} width={260} height={360} rx={18} fill="#0a0f1a" stroke={O} strokeWidth={6} />
    <path d="M-840 -840 L-720 -840 L-840 -640Z" fill="#fff" opacity={0.06} />
    {kids}
    {/* панель приборов на переднем плане */}
    <rect x={-900} y={-210} width={1800} height={800} fill="#20232c" stroke={O} strokeWidth={6} /><rect x={-900} y={-210} width={1800} height={20} fill="#333845" />
    <g transform="translate(0 -40)"><circle r={200} fill="none" stroke={O} strokeWidth={38} /><circle r={200} fill="none" stroke="#2c2f38" strokeWidth={28} /><path d="M-190 40 Q0 90 190 40 M0 66 V200" stroke={O} strokeWidth={30} fill="none" /><path d="M-190 40 Q0 90 190 40 M0 66 V200" stroke="#2c2f38" strokeWidth={20} fill="none" /><circle cy={62} r={52} fill="#2c2f38" stroke={O} strokeWidth={5} /></g>
    {[-420, -300].map((gx, i) => <g key={gx} transform={`translate(${gx} -110)`}><circle r={52} fill="#101820" stroke="#8a8f98" strokeWidth={6} /><path d={`M0 0 L${Math.cos(-1.8 + i + Math.sin(t) * 0.1) * 38} ${Math.sin(-1.8 + i + Math.sin(t) * 0.1) * 38}`} stroke="#ff9a3a" strokeWidth={5} /></g>)}
    {/* радио */}
    <g transform="translate(420 -120)"><Bx x={-110} y={-44} w={220} h={88} c="#16181e" r={8} sw={4} shade="none" /><rect x={-92} y={-30} width={130} height={40} fill={radio ? "#ffb24a" : "#2a2418"} /><Ci x={72} y={-8} r={22} c="#3a3e48" sw={3} />{radio ? <rect x={-84 + ((t * 20) % 110)} y={-30} width={4} height={40} fill="#c23a2a" /> : null}</g>
    {/* фото детей */}
    <g transform="translate(-600 -150) rotate(-6)"><Bx x={-60} y={-46} w={120} h={92} c="#f4efdc" r={2} sw={3} shade="none" /><rect x={-50} y={-38} width={100} height={66} fill="#a8b8c4" /><circle cx={-20} cy={-8} r={13} fill="#e8c4a2" stroke={O} strokeWidth={2} /><circle cx={18} cy={-2} r={10} fill="#e8c4a2" stroke={O} strokeWidth={2} /><rect x={-30} y={6} width={22} height={22} fill="#b84a4a" /><rect x={8} y={9} width={20} height={19} fill="#4a6ab8" /></g>
    {front}
    <Soft x={0} y={-420} r={520} c="#ffb24a" o={0.1 * lightK} />
  </g>
);
// вид через лобовое стекло: ночь, дорога в перспективу, пост с фонарём; sgK — насколько близко сержант
export const Windshield: React.FC<{ t: number; post?: number; sgK?: number; baton?: number }> = ({ t, post = 0, sgK = 0, baton = 0 }) => { const sc = 0.32 + sgK * 1.1, by = -210;
  return <g>
    <rect x={-1000} y={-1300} width={2000} height={1000} fill="#0c1220" />
    <path d="M-1000 -300 L1000 -300 L1000 700 L-1000 700Z" fill="#c2ccd8" /><path d="M-30 -300 L30 -300 L620 500 L-620 500Z" fill="#3a3e48" /><path d="M-3 -300 L3 -300 L18 500 L-18 500Z" fill="#d8dce2" opacity={0.7} />
    <path d="M-1000 -300 L-500 -480 L-300 -300Z M1000 -300 L560 -500 L300 -300Z" fill="#0a0f1a" />
    {post > 0 ? <g opacity={post}><g transform="translate(380 -300) scale(0.5)"><Bx x={-120} y={-420} w={240} h={420} c="#d8d8d0" r={3} /><rect x={-90} y={-380} width={180} height={170} fill="#ffe08a" stroke={O} strokeWidth={5} /><Bx x={-150} y={-480} w={300} h={70} c="#3a4a6a" r={4} sw={4} shade="none" /><text y={-430} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={46} fill="#fff">ГАИ</text><Soft x={0} y={-300} r={360} c="#ffe08a" o={0.4} /></g>
      <Soft x={-40} y={-340} r={120} c="#fff" o={0.75 * (0.6 + 0.4 * Math.sin(t * 7))} /></g> : null}
    {post > 0 ? <g opacity={post}><Sgt x={60} y={-250 + sgK * 460} s={sc} baton expr="focus" gaze={[0, 0]} handR={[150, -360 + Math.sin(t * 5) * 24 * baton]} /></g> : null}
    <Snow t={t} n={70} x0={-1100} w={2200} y0={-1300} h={1800} v={380} wind={-30} />
    {/* рама стекла, дворники, панель */}
    <path fillRule="evenodd" d="M-1400 -1500 H1400 V900 H-1400Z M-480 -1000 Q0 -1040 480 -1000 L560 180 Q0 230 -560 180Z" fill="#14161e" stroke={O} strokeWidth={6} />
    <g transform={`rotate(${Math.sin(t * 2.2) * 26} -250 200)`}><Ln d="M-250 200 L-80 -240" w={12} /></g><g transform={`rotate(${Math.sin(t * 2.2) * 26} 250 200)`}><Ln d="M250 200 L420 -240" w={12} /></g>
  </g>;
};
export { dark, light };
