// «Обмен телами», серии 4–5 (epot4, epot5).
import React from "react";
import w4 from "./epot4/words.json"; import p4 from "./epot4/paras.json";
import w5 from "./epot5/words.json"; import p5 from "./epot5/paras.json";
import { hash, lerp, ease, fontFamily } from "./lib";
import { Tag } from "./HShell";
import { O, Bx, Ln, Pth, Ci, Soft, Smartphone, Door, Mug } from "./hd";
import { Hero, Look } from "./hero";
import { useTs, cl01 } from "./nser";
import { Kitchen, KitTable, MOM, Dim } from "./vkit";
import { Sky, Skyline, Earth, Crowd } from "./lmoon";
import { ArmIn, CabIn, Road, Truck } from "./bkit";
import { Tv } from "./v4b";
import { mkEp, Bg } from "./v4kit";
import { CR, rv } from "./v4m";
import { ST, STD, TY, GR, ACCT, tk, Blister, Bub, OldHand } from "./v4t";

const SCI: Look = { skin: "#f0c8a8", hair: "long", hairC: "#3a2a1c", top: "#f4f6f8", pants: "#4a5a6a", shoes: "#2a2622", glasses: true };
const BIG: Look = { skin: "#d9a07a", hair: "short", hairC: "#5a3a22", top: "#8a3a2a", stripes: "#6a2a1e", pants: "#2f3a4e", shoes: "#2a2622", beard: true, hat: "beanie", hatC: "#3a4a6a" };
const TYJ: Look = { ...TY, top: "#4a5a3a", jacket: true, hood: false };
const MOMH: Look = { ...MOM, top: "#b85a72" };

// Земля и дуги обменов
const Globe: React.FC<{ t: number; a0: number; n?: number; id: string; one?: number }> = ({ t, a0, n = 26, id, one = 0 }) => {
  const arcs = Array.from({ length: n }, (_, i) => { const a1 = hash(i * 11) * 6.28, r1 = 300 * Math.sqrt(hash(i * 5)), a2 = hash(i * 17) * 6.28, r2 = 300 * Math.sqrt(hash(i * 23)); return [Math.cos(a1) * r1, -300 + Math.sin(a1) * r1, Math.cos(a2) * r2, -300 + Math.sin(a2) * r2, a0 + i * 0.22]; });
  return <g><Sky id={id + "s"} c1="#03050e" c2="#0a1028" stars={1} /><Earth x={0} y={-300} r={360} id={id} /><Dim o={0.35} />
    {one > 0 ? <g><path d="M-120 -420 Q40 -760 230 -140" fill="none" stroke="#ff4d57" strokeWidth={10} strokeLinecap="round" {...rv(one)} /><circle cx={-120} cy={-420} r={14} fill="#fff" stroke={O} strokeWidth={4} />{one > 0.95 ? <circle cx={230} cy={-140} r={16} fill="#ff4d57" stroke={O} strokeWidth={4} /> : null}</g>
      : arcs.map(([x1, y1, x2, y2, a], i) => { const k = cl01((t - a) / 0.8), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 160 - hash(i) * 120; return k > 0 ? <g key={i}><path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke={i % 2 ? "#7ff0ff" : "#ffc933"} strokeWidth={6} strokeLinecap="round" {...rv(k)} /><circle cx={x1} cy={y1} r={9} fill="#fff" stroke={O} strokeWidth={3} /></g> : null; })}</g>; };
const Heart: React.FC<{ x: number; y: number; s?: number; t: number; crack?: number }> = ({ x, y, s = 1, t, crack = 0 }) => <g transform={`translate(${x} ${y}) scale(${s * (0.94 + 0.08 * Math.abs(Math.sin(t * 6)))})`}><Soft x={0} y={0} r={260} c="#ff4d57" o={0.25} /><path d="M0 120 C-180 0 -160 -160 -40 -140 L0 -100 L40 -140 C160 -160 180 0 0 120Z" fill="#e0303a" stroke={O} strokeWidth={8} />{crack > 0 ? <path d="M-10 -96 L22 -30 L-18 10 L14 80" fill="none" stroke={O} strokeWidth={8} {...rv(crack)} /> : null}</g>;
// сообщение с твоего номера
const Msg: React.FC = () => <g><rect width={304} height={624} fill="#0f1320" /><rect width={304} height={74} fill="#1c2230" /><Ci x={40} y={46} r={20} c="#3f7a66" sw={2} /><text x={72} y={52} fontFamily={fontFamily} fontWeight={800} fontSize={17} fill="#fff">+7 9•• ••• •• 31</text>
  <rect x={16} y={110} width={250} height={190} rx={22} fill="#2a3446" />{["Приходи на крышу", "твоего дома.", "Завтра. 23:30.", "Один."].map((l, i) => <text key={i} x={34} y={150 + i * 38} fontFamily={fontFamily} fontWeight={700} fontSize={20} fill="#fff">{l}</text>)}<text x={34} y={326} fontFamily={fontFamily} fontWeight={600} fontSize={13} fill="#8a92a8">02:14</text></g>;
// аэропорт, стадион
const Hall: React.FC<{ t: number; kids?: React.ReactNode }> = ({ t, kids }) => <g><rect x={-2400} y={-1800} width={4800} height={1800} fill="#d8dce2" />{Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-2000 + i * 460} y={-1500} width={420} height={760} fill="#9ac4e0" stroke={O} strokeWidth={5} /></g>)}
  <g transform={`translate(${-900 + ((t * 60) % 2000)} -1400) scale(1.2)`}><Pth d="M-150 -10 L130 -14 L170 0 L130 14 L-150 10Z" c="#f4f6fa" sw={4} /><Pth d="M-20 -10 L-80 -80 L0 -10Z" c="#f4f6fa" sw={4} /><Pth d="M-20 10 L-80 80 L0 10Z" c="#f4f6fa" sw={4} /></g>
  <Bx x={-560} y={-1180} w={1120} h={300} c="#14161d" r={8} sw={6} />{[0, 1, 2].map((i) => <g key={i}><text x={-520} y={-1090 + i * 82} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#ffc933">{["РЕЙС 214", "РЕЙС 588", "РЕЙС 031"][i]}</text><text x={520} y={-1090 + i * 82} textAnchor="end" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill="#ff4d57">{["ОТМЕНЁН", "ЗАДЕРЖАН", "ОТМЕНЁН"][i]}</text></g>)}
  <rect x={-2400} y={0} width={4800} height={800} fill="#a8acb4" /><Ln d="M-2400 0 H2400" w={6} />{kids}</g>;
const SignP: React.FC<{ i: number }> = ({ i }) => <g transform="translate(0 -760)"><Bx x={-110} y={-130} w={220} h={150} c="#fff" r={6} sw={5} /><Ci x={-50} y={-62} r={34} c={["#e9bd96", "#c98a5a", "#f0c8a2"][i % 3]} sw={4} /><circle cx={-60} cy={-68} r={4} fill={O} /><circle cx={-40} cy={-68} r={4} fill={O} /><text x={40} y={-70} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={26} fill={O}>ИЩУ</text><text x={40} y={-36} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={26} fill="#e0303a">СЕБЯ</text></g>;
const Stadium: React.FC<{ t: number }> = ({ t }) => <g><Sky id="o4st" c1="#2a3a6a" c2="#6a7aa8" stars={0} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-2400} y={-900 + i * 110} width={4800} height={100} fill={i % 2 ? "#3a4a7a" : "#4a5a8a"} stroke={O} strokeWidth={3} />)}
  {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={-1800 + hash(i * 3) * 3600} cy={-860 + Math.floor(hash(i * 7) * 8) * 110} r={18} fill={["#e9bd96", "#c98a5a", "#f0c8a2"][i % 3]} stroke={O} strokeWidth={3} />)}
  <Bx x={-640} y={-1500} w={1280} h={620} c="#14161d" r={10} sw={8} />{Array.from({ length: 12 }, (_, i) => { const cx = -520 + (i % 4) * 346, cy = -1400 + Math.floor(i / 4) * 196, on = (Math.floor(t * 1.5) + i) % 5 !== 0; return <g key={i}><rect x={cx - 150} y={cy - 80} width={300} height={176} fill={on ? "#2a3a5a" : "#1a2236"} /><Ci x={cx} y={cy + 10} r={56} c={["#e9bd96", "#c98a5a", "#f0c8a2", "#e6b892"][i % 4]} sw={4} /><circle cx={cx - 18} cy={cy} r={6} fill={O} /><circle cx={cx + 18} cy={cy} r={6} fill={O} /><Ln d={`M${cx - 16} ${cy + 34} Q${cx} ${cy + 26} ${cx + 16} ${cy + 34}`} w={4} /></g>; })}
  <rect x={-2400} y={0} width={4800} height={800} fill="#4a8a4a" /><Ln d="M-2400 0 H2400" w={6} /><Crowd n={8} y={250} s={1.0} back x0={-1050} dx={300} /></g>;
const Hug: React.FC<{ x: number; a: Look; b: Look; t: number; s?: number }> = ({ x, a, b, t, s = 1 }) => <g>{[0, 1].map((i) => <Hero key={i} x={x + (i ? 70 : -70) * s} y={120} s={s} flip={i === 1} look={i ? b : a} seed={20 + i} expr="sad" gaze={[0.6, 0.2]} handR={[150, -430]} handL={[-60, -300]}>{[-1, 1].map((d) => { const q = (t * 0.9 + (d > 0 ? 0.4 : 0) + i * 0.2) % 1; return <path key={d} d={`M${d * 34} ${-506 + q * 110} q-8 14 0 22 q8 -8 0 -22Z`} fill="#9fd6ff" stroke={O} strokeWidth={2.5} opacity={1 - q} />; })}</Hero>)}</g>;

export const T4 = mkEp({ words: w4, paras: p4, voice: "epot4/voice.wav", part: 4, series: "ОБМЕН ТЕЛАМИ", acc: ACCT,
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs(), k = ease((t - w("выбросит") + 0.1) / 0.7); return <g><Bg c="#1c2030" /><Soft x={0} y={0} r={600} c="#ffe0b0" o={0.14} />
      <ArmIn x={-30 - k * 380} y={40 + k * 60} fx={-760} fy={900} c="#7a6a52" skin={ST.skin} w={170} /><ArmIn x={40 + k * 380} y={20 + k * 60} fx={760} fy={900} c={TY.top} skin={TY.skin} w={170} />
      <Tag x={0} y={-460} text="ДЕРЖИ ЗА РУКУ" a={w("держи") - 0.1} b={w("выбросит") - 0.2} c="#ffc933" size={34} /><Tag x={0} y={-460} text="ИНАЧЕ — СЛУЧАЙНАЯ ЖИЗНЬ" a={w("выбросит") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Sc1a: React.FC = () => { const t = useTs(); return <Tv id="o4a" banner="УЧЁНЫЕ: ОБМЕН ПОВТОРИТСЯ" kids={<g><rect x={-600} y={-440} width={1200} height={820} fill="#c8d8e4" /><Bx x={-520} y={-380} w={560} h={360} c="#f4f6f8" r={4} sw={5} /><path d="M-480 -80 Q-380 -320 -260 -180 T0 -300" fill="none" stroke="#2a6ad6" strokeWidth={8} /><circle cx={-200} cy={-260} r={40} fill="none" stroke="#e0303a" strokeWidth={6} />
      <Hero x={300} y={260} s={0.64} look={SCI} seed={3} expr="focus" talk={tk(t, 9)} gaze={[-0.6, 0]} handL={[-180, -420]} handR={[84, -250]} /></g>} />; };
    const Sc1b: React.FC = () => { const t = useTs(), pk = cl01((t - w("маятник") + 0.4) / 0.4), ang = Math.sin(t * 2.4) * 32 * pk; return <g><Bg c="#14182a" />
      <Hero x={-320} y={240} s={0.95} look={STD} seed={4} lean={3} expr="worry" gaze={[0.8, 0]} /><Hero x={320} y={240} s={0.95} look={TY} seed={2} flip expr="neutral" gaze={[0.8, 0]} />
      <g fill="none" strokeWidth={12} strokeLinecap="round"><path d="M-240 -520 Q0 -700 240 -520" stroke="#ffc933" {...rv(cl01((t - w("каждый")) / 0.6))} /><path d="M240 -440 Q0 -280 -240 -440" stroke="#7ff0ff" {...rv(cl01((t - w("каждый") - 0.4) / 0.6))} /></g>
      <path d="M225 -545 L250 -515 L215 -505Z" fill="#ffc933" opacity={cl01((t - w("каждый") - 0.5) / 0.2)} /><path d="M-225 -415 L-250 -445 L-215 -455Z" fill="#7ff0ff" opacity={cl01((t - w("каждый") - 0.9) / 0.2)} />
      <Tag x={0} y={-140} text="ВЫ ПАРА" a={w("пара") - 0.1} c="#ffc933" size={32} />
      {pk > 0 ? <g opacity={pk} transform={`translate(0 -1150) rotate(${ang})`}><Ln d="M0 0 V360" w={8} c="#c9ccd2" /><Ci x={0} y={390} r={44} c="#ffc933" sw={6} /></g> : null}</g>; };
    const Sc2: React.FC = () => { const t = useTs(), fly = ease((t - w("далеко") + 0.1) / 1.4); return <g><Bg c="#1c2030" /><ellipse cx={0} cy={120} rx={420} ry={90} fill="#7ff09a" opacity={0.12} stroke="#7ff09a" strokeWidth={6} strokeDasharray="22 14" />
      <Hero x={-170} y={130} s={0.95} look={STD} seed={4} lean={3} expr="focus" gaze={[0.8, 0]} handR={[180, -360]} /><Hero x={170} y={130} s={0.95} flip look={TY} seed={2} expr="focus" gaze={[0.8, 0]} handR={[180, -360]} />
      <Tag x={0} y={-560} text="БЛИЖЕ ВЫТЯНУТОЙ РУКИ" a={w("ближе") - 0.1} c="#7ff09a" size={28} />
      {[-1, 1].map((d) => <g key={d}><Hero x={d * (700 + fly * 260)} y={180} s={0.72} look={CR(d > 0 ? 2 : 4)} seed={d > 0 ? 9 : 10} expr="shock" gaze={[d * 0.8, 0]} />{fly > 0 ? <path d={`M${d * 600} -300 L${d * (700 + fly * 600)} -500`} stroke="#ff4d57" strokeWidth={10} strokeLinecap="round" {...rv(fly)} /> : null}</g>)}</g>; };
    const Sc3a: React.FC = () => { const t = useTs(); return <Hall t={t} kids={<g>{[-900, -540, -180, 180, 540, 900].map((x, i) => <Hero key={x} x={x} y={150 + (i % 2) * 50} s={0.92} look={CR(i + 2)} seed={i + 4} expr="worry" gaze={[0, -0.3]} handL={[-60, -600]} handR={[60, -600]}><SignP i={i} /></Hero>)}</g>} />; };
    const Sc3b: React.FC = () => { const t = useTs(); return <Stadium t={t} />; };
    const Sc3c: React.FC = () => { const t = useTs(); return <Hall t={t} kids={<g><Hug x={-430} a={CR(3)} b={CR(6)} t={t} /><Hug x={430} a={CR(1)} b={CR(5)} t={t} /></g>} />; };
    const Sc4a: React.FC = () => { const t = useTs(); return <Kitchen night kids={<g><KitTable x={-200} w={700} /><Hero x={160} y={80} s={0.8} look={GR} seed={11} expr="worry" gaze={[-0.3, -0.3]} handR={[96, -500]} hold="phone" handL={[-84, -250]} /></g>} />; };
    const Sc4b: React.FC = () => { const t = useTs(); return <g><CabIn t={t} radio={0} curtain={0.6} box={false} kids={<Hero x={0} y={-60} s={1.2} sit bulk={1.4} look={BIG} seed={16} expr="sad" talk={tk(t, 7)} gaze={[0, -0.2]} handL={[-150, -242]} handR={[150, -242]}>{[-1, 1].map((d) => { const q = (t * 1.1 + (d > 0 ? 0.4 : 0)) % 1; return <path key={d} d={`M${d * 34} ${-506 + q * 120} q-8 14 0 22 q8 -8 0 -22Z`} fill="#9fd6ff" stroke={O} strokeWidth={2.5} opacity={1 - q} />; })}</Hero>} />
      <Bub x={0} y={-1000} text="Я ХОЧУ К МАМЕ" a={w("хочу") - 0.2} tx={0} ty={150} size={50} /></g>; };
    const Sc4c: React.FC = () => { const t = useTs(); return <Road t={t} speed={700} kids={<g><Truck x={250} y={160} s={0.75} t={t} rolling /><Tag x={300} y={-640} text="САМА. НАУЧИЛАСЬ" a={w("научилась") - 0.3} c="#ffc933" size={30} /></g>} />; };
    const Sc5: React.FC = () => { const t = useTs(), cards: [string, number, number, number][] = [["ЗВОНИЛ НА СВОЙ ТЕЛЕФОН", w("звонил"), -460, -980], ["ЗНАЛ ЗАРАНЕЕ", w("знал"), 360, -1100], ["ГЛАДИЛ УСЫ", w("гладил"), 380, -860]];
      return <Kitchen night kids={<g><Hero x={-200} y={40} s={1.0} sit look={STD} seed={4} expr={t > w("значит") ? "shock" : "think"} gaze={[0.2, -0.5]} handL={[-60, -380]} handR={[90, -242]} /><KitTable x={-120} w={780} /><Mug x={-20} y={-270} c="#4c8dff" />
        {cards.map(([s, a, x, y], i) => t > a - 0.1 ? <g key={i}><Ln d={`M${x} ${y + 40} L-200 -560`} w={4} c="#ff4d57" o={0.7} /><Tag x={x} y={y} text={s} a={a - 0.1} c="#ffc933" size={26} /></g> : null)}
        <Tag x={-200} y={-760} text="СТАРИК — В ТВОЁМ ТЕЛЕ" a={w("значит") - 0.1} c="#ff4d57" fg="#fff" size={28} /></g>} />; };
    const Sc6: React.FC = () => { const t = useTs(); return <g><Bg c="#2a1418" /><Heart x={0} y={-420} s={1.3} t={t} crack={cl01((t - w("колет") + 0.1) / 0.6)} /><Blister x={0} y={240} s={1.4} full={1} /><Tag x={0} y={60} text="ТАБЛЕТОК: 1" a={w("пачке") - 0.1} c="#ff4d57" fg="#fff" size={32} /></g>; };
    const Sc7: React.FC = () => { const t = useTs(); return <g><Bg c="#0c0e16" /><Soft x={0} y={-60} r={600} c="#9fc6ff" o={0.14} /><Smartphone x={0} y={-60} s={1.3} rot={t < w("приходит") + 0.4 ? Math.sin(t * 50) * 2 : 0}><Msg /></Smartphone><Tag x={0} y={-560} text="С ТВОЕГО НОМЕРА" a={w("номера", 1) - 0.1} c="#ff4d57" fg="#fff" size={32} /></g>; };
    return { hud: (t) => t < p(6) ? "ДЕНЬ 5 · ТАБЛЕТОК 2" : t < p(7) ? "ДЕНЬ 6 · ТАБЛЕТОК 1" : "ДЕНЬ 6 · НОЧЬ",
      beats: [[0, Sc0, "#1c2030", 0, 0, 0.9, 1.0], [p(1), Sc1a, "#10121a", 0, -20, 0.84, 0.92], [w("каждый") - 0.2, Sc1b, "#14182a", 0, -420, 0.62, 0.68], [p(2), Sc2, "#1c2030", 0, -260, 0.62, 0.68],
        [p(3), Sc3a, "#d8dce2", 0, -560, 0.62, 0.68], [w("стадионах") - 0.2, Sc3b, "#2a3a6a", 0, -760, 0.62, 0.68], [w("обнимаются") - 0.2, Sc3c, "#d8dce2", 0, -420, 0.66, 0.72],
        [p(4), Sc4a, "#2a2430", 40, -440, 0.85, 0.95], [w("огромный") - 0.2, Sc4b, "#1a1d26", 0, -560, 0.9, 0.98], [w("едет") - 0.2, Sc4c, "#0c1220", 0, -360, 0.62, 0.68],
        [p(5), Sc5, "#2a2430", -40, -620, 0.62, 0.68], [p(6), Sc6, "#2a1418", 0, -120, 0.8, 0.9], [p(7), Sc7, "#0c0e16", 0, -60, 1, 1.1]],
      rules: [[w("вот"), p(3), "БУДЬ РЯДОМ СО СВОИМ ТЕЛОМ|БЛИЖЕ ВЫТЯНУТОЙ РУКИ"]],
      hits: [[w("держи"), "pop", 0.3], [w("выбросит"), "whoosh", 0.45], [w("экране"), "static", 0.3], [w("пара"), "chime", 0.4], [w("маятник"), "tick", 0.4], [w("далеко"), "whoosh2", 0.4], [w("аэропорты"), "beep2", 0.3], [w("стадионах"), "whoosh", 0.3], [w("хочу"), "pop", 0.35], [w("научилась"), "chime", 0.35], [w("значит"), "boom2", 0.5], [w("знал"), "sting", 0.35], [w("колет"), "heart", 0.5], [w("приходит"), "notify", 0.45], [w("один"), "boom2", 0.45]],
      real: [[p(3), "dishes_crowd", 0.1], [w("едет"), "truck_approach", 0.2], [p(6), "heartbeat", 0.25]] };
  } });

// крыша ночью: будка выхода слева, парапет, город внизу
const Roof: React.FC<{ t: number; kids?: React.ReactNode; door?: number }> = ({ t, kids, door = 0 }) => <g><Sky id="o5r" c1="#04060f" c2="#1a2448" stars={1} /><circle cx={820} cy={-1500} r={70} fill="#eef0e0" /><Soft x={820} y={-1500} r={260} c="#eef0e0" o={0.2} />
  <Skyline y={-80} lit seed={3} c="#1e2640" /><rect x={-2400} y={-110} width={4800} height={900} fill="#4a4c54" /><Bx x={-2400} y={-150} w={4800} h={60} c="#6a6c74" r={0} sw={5} shade="none" />
  {Array.from({ length: 10 }, (_, i) => <Ln key={i} d={`M${-2400 + i * 520} -90 L${-2600 + i * 600} 800`} w={3} c="#3a3c44" />)}
  <Bx x={-1260} y={-760} w={420} h={680} c="#7a7c84" r={3} sw={6} /><Door x={-1050} y={-80} w={220} h={460} c="#5a4a3a" open={door} glow="#ffd98a" /><Soft x={-1050} y={-560} r={160} c="#ffd98a" o={0.3} />
  <Ln d="M760 -150 V-900 M700 -760 H820 M720 -840 H800" w={8} c="#9a9ca4" /><Bx x={1000} y={-360} w={300} h={220} c="#6a6c74" r={6} sw={5} />{kids}</g>;
const RoofDuo: React.FC<{ t: number; ty?: "back" | "face"; hand?: number; me?: any; him?: any; tkM?: boolean; tkH?: boolean; door?: number }> = ({ t, ty = "face", hand = 0, me = "worry", him = "focus", tkM, tkH, door = 0 }) => <Roof t={t} door={door} kids={<g>
  {ty === "back" ? <Hero x={320} y={-40} s={1.0} back look={TYJ} seed={2} /> : <Hero x={260} y={20} s={1.05} flip look={TYJ} seed={2} expr={him} talk={tkH ? tk(t, 9) : 0} gaze={[0.8, 0]} handR={hand > 0 ? [lerp(84, 210, hand), lerp(-250, -340, hand)] : [84, -250]} />}
  <Hero x={-260} y={80} s={1.05} look={STD} seed={4} lean={5} expr={me} talk={tkM ? tk(t, 9) : 0} gaze={[0.8, 0]} /></g>} />;

export const T5 = mkEp({ words: w5, paras: p5, voice: "epot5/voice.wav", part: 5, series: "ОБМЕН ТЕЛАМИ", acc: ACCT, fix: [["двадцать три тридцать", "23:30"], ["двадцать три пятьдесят", "23:50"]],
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs(); return <g><RoofDuo t={t} ty="back" door={1} /><Tag x={0} y={-900} text="СЛУШАЙ" a={w("слушай") - 0.1} c="#ffc933" size={34} /></g>; };
    const Sc1a: React.FC = () => { const t = useTs(); return <g><RoofDuo t={t} ty="back" /><Tag x={-260} y={-760} text="23:30" a={p(1) + 0.5} c="#ffc933" size={34} /></g>; };
    const Sc1b: React.FC = () => { const t = useTs(), e = t > w("глотаешь") + 0.3; return <g><Bg c="#14161d" /><Soft x={0} y={-60} r={600} c="#9fc6ff" o={0.1} /><Blister x={0} y={-60} s={1.7} full={e ? 0 : 1} /><Tag x={0} y={-360} text="ПАЧКА ПУСТАЯ" a={w("пачка") - 0.1} c="#ff4d57" fg="#fff" size={34} /></g>; };
    const Sc2a: React.FC = () => { const t = useTs(); return <RoofDuo t={t} him="sad" tkH me="worry" />; };
    const Sc2b: React.FC = () => { const t = useTs(); return <g><Bg c="#2a1418" /><Heart x={0} y={-380} s={1.2} t={t} /><Tag x={0} y={-60} text="ОСТАЛАСЬ НЕДЕЛЯ" a={w("сердцу") - 0.1} c="#ff4d57" fg="#fff" size={34} /></g>; };
    const Sc2c: React.FC = () => { const t = useTs(), k = cl01((t - w("способ")) / 0.7); return <g><Bg c="#14182a" /><Hero x={-300} y={240} s={0.95} look={ST} seed={4} lean={5} expr="worry" gaze={[0.8, 0]} /><Hero x={300} y={240} s={0.95} flip look={TY} seed={2} expr="neutral" gaze={[0.8, 0]} />
      <path d="M-240 -520 Q0 -700 240 -520" fill="none" stroke="#ffc933" strokeWidth={12} strokeLinecap="round" {...rv(k)} /><Tag x={0} y={-160} text="ТОЛЬКО С ОДНИМ" a={w("только") - 0.1} c="#ffc933" size={30} /></g>; };
    const Sc2d: React.FC = () => { const t = useTs(); return <g><Globe t={t} a0={w("весь") - 0.2} id="o5g" /><Tag x={0} y={-820} text="ПОМЕНЯЛСЯ ВЕСЬ МИР" a={w("весь") - 0.1} c="#ff4d57" fg="#fff" size={32} /></g>; };
    const Sc3a: React.FC = () => { const t = useTs(); return <Roof t={t} kids={<Hero x={0} y={140} s={1.2} look={STD} seed={4} lean={4} expr="shock" gaze={[0.6, 0]} handL={[-90, -260]} handR={[90, -260]} />} />; };
    const Sc3b: React.FC = () => { const t = useTs(), big = cl01((t - w("восемь") + 0.1) / 0.4); return <g><Globe t={t} a0={w("восемь") - 1} id="o5h" />{big > 0 ? <g transform={`translate(0 280) scale(${0.8 + 0.2 * big})`} opacity={big}><text textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={120} fill="#fff" stroke={O} strokeWidth={8} paintOrder="stroke">8 000 000 000</text></g> : null}
      <Tag x={0} y={-820} text="ИЗ-ЗА ОДНОГО СТАРИКА" a={w("старик") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Tea: React.FC<{ t: number; touch: boolean; tag?: React.ReactNode }> = ({ t, touch, tag }) => <Kitchen night kids={<g><Hero x={-260} y={40} s={1.0} sit look={TY} seed={2} expr="relief" gaze={[0.8, 0]} handL={[-84, -242]} handR={[150, -242]} /><Hero x={300} y={40} s={1.0} sit flip look={MOMH} seed={17} expr="relief" talk={tk(t, 6) * 0.6} gaze={[0.8, 0]} handR={touch ? [230, -250] : [140, -242]} handL={[-84, -242]} />
      <KitTable x={20} w={820} /><Mug x={-90} y={-270} c="#4c8dff" steam /><Mug x={150} y={-270} c="#e45b4b" steam /><Soft x={20} y={-600} r={520} c="#ffd98a" o={0.25} />{tag}</g>} />;
    const Sc4a: React.FC = () => { const t = useTs(); return <Tea t={t} touch={t > w("ласковее") - 0.4} tag={<Tag x={20} y={-760} text="КАЖДЫЙ ВЕЧЕР" a={w("каждый") - 0.1} c="#ffc933" size={30} />} />; };
    const Sc4b: React.FC = () => { const t = useTs(); return <RoofDuo t={t} him="focus" tkH me="sad" />; };
    const Sc5: React.FC = () => { const t = useTs(); return <g><Bg c="#2a2420" /><Soft x={0} y={-60} r={700} c="#ffe0b0" o={0.12} /><OldHand x={-230} y={140} t={t} flip /><OldHand x={230} y={140} t={t} /><Tag x={0} y={-470} text="ЧУЖАЯ ЖИЗНЬ — ЧУЖАЯ" a={w("чужая") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Sc6a: React.FC = () => { const t = useTs(); return <g><RoofDuo t={t} hand={ease((t - w("протягивает") + 0.2) / 0.8)} him="sad" me="worry" /><Tag x={0} y={-860} text="23:50" a={p(6) + 0.3} c="#ffc933" size={34} /></g>; };
    const Sc6b: React.FC = () => { const t = useTs(), old = t > w("старое") - 0.3; return old ? <g><Bg c="#2a1418" /><Hero x={0} y={280} s={1.1} look={STD} seed={4} lean={8} expr="sad" gaze={[0, 0.6]} handL={[-30, -360]} handR={[40, -370]} /><Heart x={0} y={-640} s={0.8} t={t} crack={cl01((t - w("старое")) / 0.8)} /><Tag x={0} y={-380} text="НЕТ ТАБЛЕТОК" a={w("таблеток") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>
      : <Kitchen night={false} kids={<g><Hero x={0} y={60} s={1.1} look={TY} seed={2} expr="relief" gaze={[0, 0]} handL={[-150, -470]} handR={[150, -470]} /><Tag x={0} y={-860} text="ТЫ — ДОМОЙ" a={w("домой") - 0.1} c="#7ff09a" size={32} /></g>} />; };
    const Sc6c: React.FC = () => { const t = useTs(); return <g><Globe t={t} a0={0} id="o5k" one={cl01((t - w("отпустишь") - 0.2) / 1.2)} /><Tag x={0} y={-820} text="СЛУЧАЙНОЕ ТЕЛО" a={w("случайное") - 0.1} c="#ff4d57" fg="#fff" size={32} /></g>; };
    const Sc6d: React.FC = () => { const t = useTs(); return <Tea t={t} touch={false} tag={<Tag x={20} y={-760} text="ОН ОСТАНЕТСЯ ТОБОЙ" a={w("останется") - 0.1} c="#ff4d57" fg="#fff" size={30} />} />; };
    const Sc7: React.FC = () => { const t = useTs(); return <Roof t={t} kids={<g><Hero x={0} y={360} s={1.6} look={TYJ} seed={2} expr="sad" gaze={[0, 0]} /><Tag x={0} y={-820} text="23:59" a={w("минута") - 0.1} c="#ff4d57" fg="#fff" size={36} /></g>} />; };
    const Sc8: React.FC = () => { const t = useTs(); return <RoofDuo t={t} hand={1} him="sad" me="worry" />; };
    return { hud: (t) => t < w("глотаешь") + 0.3 ? "ДЕНЬ 7 · ТАБЛЕТОК 1" : "ДЕНЬ 7 · ТАБЛЕТОК 0",
      beats: [[0, Sc0, "#04060f", 0, -560, 0.62, 0.68], [p(1), Sc1a, "#04060f", 0, -520, 0.66, 0.72], [w("глотаешь") - 0.2, Sc1b, "#14161d", 0, -60, 1, 1.08],
        [p(2), Sc2a, "#04060f", 0, -520, 0.7, 0.78], [w("сердцу") - 0.2, Sc2b, "#2a1418", 0, -260, 0.85, 0.92], [w("способ") - 0.2, Sc2c, "#14182a", 0, -380, 0.62, 0.68], [w("весь") - 0.3, Sc2d, "#03050e", 0, -260, 0.72, 0.8],
        [p(3), Sc3a, "#04060f", 0, -560, 1.0, 1.12], [w("восемь") - 0.2, Sc3b, "#03050e", 0, -260, 0.72, 0.8], [p(4), Sc4a, "#2a2430", 20, -460, 0.7, 0.78], [w("когда") - 0.2, Sc4b, "#04060f", 0, -520, 0.78, 0.86],
        [p(5), Sc5, "#2a2420", 0, -40, 1, 1.08], [p(6), Sc6a, "#04060f", 0, -520, 0.7, 0.78], [w("возьмешь") - 0.2, Sc6b, "#c9b48a", 0, -440, 0.8, 0.88], [w("отпустишь") - 0.2, Sc6c, "#03050e", 0, -260, 0.72, 0.8], [w("останется") - 0.2, Sc6d, "#2a2430", 20, -460, 0.7, 0.78],
        [p(7), Sc7, "#04060f", 0, -520, 1.3, 1.45], [p(8), Sc8, "#04060f", 0, -520, 0.72, 0.8]],
      rules: [[w("вот"), p(6), "ПРЕЖДЕ ЧЕМ ЗАБРАТЬ СВОЁ|СПРОСИ, ЧТО ТЫ С ЭТИМ ДЕЛАЛ"]],
      choice: [["ВЗЯТЬ ЗА РУКУ", "#ff4d57", w("взять")], ["ОТПУСТИТЬ", "#7ff0ff", w("отпустить")]],
      hits: [[w("слушай"), "sting", 0.35], [w("глотаешь"), "pop2", 0.4], [w("пачка"), "down", 0.4], [w("сердцу"), "heart", 0.45], [w("весь"), "whoosh", 0.45], [w("страшно"), "boom2", 0.5], [w("старик"), "sting", 0.45], [w("ласковее"), "chime", 0.3], [w("когда"), "down", 0.35], [w("протягивает"), "swish", 0.35], [w("старое"), "heart", 0.4], [w("отпустишь"), "whoosh2", 0.4], [w("минута"), "tick", 0.5], [w("взять"), "pop", 0.35], [w("отпустить"), "pop", 0.35]],
      real: [[p(1), "steppe_wind", 0.12], [p(7), "clock_tick", 0.2]] };
  } });
