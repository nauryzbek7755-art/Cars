// Сериал «Гравитация»: 3 серии, голос Piper «Дмитрий» (epgr1–3). Сборка mkEp из v4kit.
import React from "react";
import w1 from "./epgr1/words.json"; import p1 from "./epgr1/paras.json";
import w2 from "./epgr2/words.json"; import p2 from "./epgr2/paras.json";
import w3 from "./epgr3/words.json"; import p3 from "./epgr3/paras.json";
import { hash, lerp, ease, fontFamily } from "./lib";
import { Tag } from "./HShell";
import { O, Bx, Ln, Pth, Ci, Soft, TilesW, Floor, Win, Clock, Kettle, Chair, Bench, Car, StreetLamp, Plinth, Wallpaper } from "./hd";
import { Hero, Look } from "./hero";
import { useTs, cl01, R } from "./nser";
import { Kitchen, Bedroom, BedBox, Street, Bus, Landing2 } from "./vkit";
import { Sky, Sea, Skyline, Earth, Moon, Radio, Tent } from "./lmoon";
import { Yard, Stove, Thermo, Fall } from "./v4n";
import { Ship } from "./v4z";
import { Bub, tk } from "./v4t";
import { mkEp, Bg, Big } from "./v4kit";

export const ME: Look = { skin: "#f0c8a2", hair: "mess", hairC: "#4a3324", top: "#c9584a", pants: "#2f3a4e", shoes: "#e9e6df" };
export const ASYA: Look = { skin: "#f2cbaa", hair: "long", hairC: "#8a4a22", top: "#f0b030", pants: "#6a5aa0", shoes: "#e9e6df" };
export const LEV: Look = { skin: "#e6c8ae", hair: "short", hairC: "#d8d6d0", top: "#2a3a6a", pants: "#2a2d34", shoes: "#1c1c1e", hat: "police", hatC: "#2a3a6a", mous: true, old: true };
const MEW: Look = { ...ME, puffer: true, scarf: "#e0c040" };
const ASW: Look = { ...ASYA, puffer: true, hat: "beanie", hatC: "#c9302a" };
const LEW: Look = { ...LEV, puffer: true };
const CRW = (i: number): Look => ({ skin: ["#e6b892", "#c98a5a", "#f0c8a2"][i % 3], hair: (["short", "long", "mess", "bun"] as const)[i % 4], hairC: ["#222", "#5a3a22", "#8a7f76"][i % 3], top: ["#7a5a4a", "#4a6a7a", "#8a7a4a", "#5a7a5a", "#6a5a7a"][i % 5], pants: "#2a2d34", shoes: "#1c1c1e", puffer: true });

// прыжок: высота h, период per, с момента a
const jump = (t: number, a: number, per: number, h: number) => (t < a ? 0 : -h * Math.sin(Math.PI * (((t - a) / per) % 1)));
const Sun: React.FC<{ x: number; y: number; r: number; t: number; pale?: boolean }> = ({ x, y, r, t, pale }) => <g transform={`translate(${x} ${y})`}><Soft x={0} y={0} r={r * 2.6} c={pale ? "#f4f0d8" : "#ffe27a"} o={0.4} />
  {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.15; return <Ln key={i} d={`M${Math.cos(a) * r * 1.25} ${Math.sin(a) * r * 1.25} L${Math.cos(a) * r * 1.6} ${Math.sin(a) * r * 1.6}`} w={Math.max(5, r * 0.08)} c={pale ? "#f4f0d8" : "#ffd23a"} />; })}
  <circle r={r} fill={pale ? "#f4f0d8" : "#ffe27a"} stroke={O} strokeWidth={Math.max(4, r * 0.04)} /></g>;
// бинокль у лица (внутренние координаты героя)
const Bino: React.FC<{ x?: number; y?: number; s?: number; rot?: number }> = ({ x = 0, y = -536, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><Bx x={-62} y={-30} w={56} h={64} c="#2a2c34" r={12} sw={4} /><Bx x={6} y={-30} w={56} h={64} c="#2a2c34" r={12} sw={4} /><Bx x={-10} y={-14} w={20} h={24} c="#4a4c54" r={4} sw={3} /></g>;
// крыша ночью, луна в (mx,my)
const Roof: React.FC<{ kids?: React.ReactNode; mr?: number }> = ({ kids, mr = 80 }) => <g><Sky id="g1r" c1="#04060f" c2="#1a2448" stars={1} /><Moon x={700} y={-1350} r={mr} id="g1rm" glow={0.4} />
  <Skyline y={-80} lit seed={3} c="#1e2640" /><rect x={-2400} y={-110} width={4800} height={900} fill="#4a4c54" /><Bx x={-2400} y={-150} w={4800} h={60} c="#6a6c74" r={0} sw={5} shade="none" />
  <Bx x={-1260} y={-760} w={420} h={680} c="#7a7c84" r={3} sw={6} /><Ln d="M760 -150 V-900 M700 -760 H820 M720 -840 H800" w={8} c="#9a9ca4" />{kids}</g>;
// кастрюля на плите: water — уровень воды, egg 0…1 — яйцо опускается
const Pot: React.FC<{ t: number; boil?: number; egg?: number; pasta?: boolean; lid?: boolean }> = ({ t, boil = 1, egg = -1, pasta, lid }) => <g>
  <Bx x={-340} y={-60} w={680} h={60} c="#3a3c44" r={8} sw={6} /><Ci x={0} y={-60} r={0.1} c={O} />
  <Pth d="M-260 -380 L260 -380 L240 -70 Q240 -60 230 -60 L-230 -60 Q-240 -60 -240 -70Z" c="#b9bfc6" /><Bx x={-300} y={-330} w={40} h={24} c="#2a2c34" r={8} sw={4} /><Bx x={260} y={-330} w={40} h={24} c="#2a2c34" r={8} sw={4} />
  <ellipse cx={0} cy={-370} rx={252} ry={30} fill="#8fc0e0" stroke={O} strokeWidth={5} />
  {pasta ? Array.from({ length: 9 }, (_, i) => <Ln key={"p" + i} d={`M${-200 + i * 48} -360 L${-160 + i * 40} -470`} w={9} c="#f0d070" />) : null}
  {egg >= 0 ? <g transform={`translate(${40} ${lerp(-560, -380, egg)})`}><ellipse rx={44} ry={56} fill="#f8f4ea" stroke={O} strokeWidth={5} /></g> : null}
  {Array.from({ length: 10 }, (_, i) => { const q = (t * (1.2 + hash(i) * 0.8) + hash(i * 3)) % 1; return <circle key={i} cx={-210 + hash(i * 7) * 420} cy={-372 - q * 30} r={(6 + q * 10) * boil} fill="#fff" stroke={O} strokeWidth={3} opacity={(1 - q) * boil} />; })}
  {[0, 1, 2].map((i) => { const q = (t * 0.6 + i / 3) % 1; return <path key={"s" + i} d={`M${-120 + i * 120} ${-420 - q * 260} q30 -40 0 -80`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5 * (1 - q) * boil} />; })}
  {lid ? <g><Pth d="M-270 -380 Q0 -470 270 -380Z" c="#c9ced5" /><Ci x={0} y={-450} r={18} c="#2a2c34" sw={4} /></g> : null}</g>;
// метро в разрезе: поверхность y0, тоннель в (0,0)
const Section: React.FC<{ t: number; snow?: boolean; kids?: React.ReactNode }> = ({ t, snow, kids }) => <g><Sky id="g3s" c1="#8a929c" c2="#c8ccd0" stars={0} /><Sun x={620} y={-1250} r={42} t={t} pale />
  <rect x={-3000} y={-600} width={6000} height={1800} fill="#7a5a3e" />{[-380, -160, 120].map((y, i) => <rect key={y} x={-3000} y={y} width={6000} height={60 + i * 20} fill={["#6a4c34", "#5a4030", "#4a3628"][i]} />)}
  {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-1400 + hash(i) * 2800} cy={-560 + hash(i * 5) * 1300} r={6 + hash(i * 3) * 12} fill="#5a4030" />)}
  <path d="M-3000 -600 H3000" stroke={O} strokeWidth={6} />{snow ? <rect x={-3000} y={-640} width={6000} height={44} fill="#f2f6fa" stroke={O} strokeWidth={5} /> : null}
  {[-900, -500, 400, 800].map((x, i) => <g key={x}><Bx x={x - 110} y={-(snow ? 640 : 600) - 260 - (i % 2) * 120} w={220} h={260 + (i % 2) * 120} c={["#9aa4ae", "#b89a80", "#a0a890", "#8a94a8"][i]} r={3} />{snow ? <rect x={x - 116} y={-(snow ? 640 : 600) - 280 - (i % 2) * 120} width={232} height={24} fill="#f2f6fa" stroke={O} strokeWidth={4} /> : null}</g>)}
  <circle cx={0} cy={0} r={260} fill="#3a3c44" stroke={O} strokeWidth={8} /><rect x={-230} y={120} width={460} height={30} fill="#5a5c64" /><Soft x={0} y={-40} r={220} c="#ffd98a" o={0.35} />
  {kids}{snow ? <Fall t={t} n={60} y0={-2200} h={1600} /> : null}</g>;
// схема: Солнце и Земля на орбите радиуса rr
const Orbit: React.FC<{ t: number; rr: number; rr0?: number; ang: number; sun?: number; spiral?: boolean }> = ({ t, rr, rr0 = 700, ang, sun = 220, spiral }) => { const sx = -620, sy = -60, ex = sx + Math.cos(ang) * rr, ey = sy + Math.sin(ang) * rr;
  return <g><Sky id="g3o" c1="#03040c" c2="#0c1430" stars={1} /><Sun x={sx} y={sy} r={sun} t={t} />
    <circle cx={sx} cy={sy} r={rr0} fill="none" stroke="#8aa0d0" strokeWidth={5} strokeDasharray="20 16" opacity={0.6} />
    {spiral ? <path d={Array.from({ length: 30 }, (_, i) => { const q = i / 29, a = ang - 0.9 + q * 0.9, r = lerp(rr0, rr, q); return `${i ? "L" : "M"}${sx + Math.cos(a) * r} ${sy + Math.sin(a) * r}`; }).join(" ")} fill="none" stroke="#ffc933" strokeWidth={8} strokeDasharray="18 12" /> : <circle cx={sx} cy={sy} r={rr} fill="none" stroke="#7ff0ff" strokeWidth={6} strokeDasharray="20 14" />}
    <Earth x={ex} y={ey} r={70} id="g3oe" /></g>; };

const ACC1: [RegExp, string][] = [[/^(потолок|люстру|космонавт|тормозной|луна|уходит)$/, R.red]];
const ACC2: [RegExp, string][] = [[/^(горячая|приливы|синие|кислородный|солнце|меньше)$/, R.red]];
const ACC3: [RegExp, string][] = [[/^(гравитация|снег|орбиту|монета|холоднее)$/, R.red]];

// =========================================================== СЕРИЯ 1
export const G1 = mkEp({ words: w1, paras: p1, voice: "epgr1/voice.wav", part: 1, series: "ГРАВИТАЦИЯ", acc: ACC1,
  fix: [["тридцать килограммов", "30 килограммов"], ["два раза", "2 раза"]],
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs(), jy = jump(t, 0.4, 2.6, 430);
      return <Yard t={t} d={0} sky="sum" fall={0} kids={<g><Hero x={-60} y={120 + jy} s={1.05} look={ME} seed={2} expr="relief" gaze={[0, -0.4]} handL={jy < -50 ? [-120, -560] : [-84, -250]} handR={jy < -50 ? [120, -560] : [84, -250]} />
        <Tag x={0} y={-1000} text="ВСЁ ВЕСИТ ВДВОЕ МЕНЬШЕ" a={w("вдвое") - 0.1} c="#ffc933" size={30} /></g>} />; };
    const Sc0b: React.FC = () => { const t = useTs(), a = w("потолок") - 0.6, u = cl01((t - a) / 1.8), jy = -380 * Math.sin(Math.PI * u), hit = t > a + 0.8;
      return <Bedroom kids={<g><Hero x={0} y={jy} look={ME} seed={2} expr={hit ? "shock" : "relief"} gaze={[0, -0.6]} handL={[-120, -540]} handR={[120, -540]} />
        {hit ? [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${Math.cos(t * 3 + i * 1.6) * 110} ${jy - 640 + Math.sin(t * 3 + i * 1.6) * 30}) scale(2.2)`}><Pth d="M0 -14 L5 -4 L16 -4 L7 3 L10 14 L0 7 L-10 14 L-7 3 L-16 -4 L-5 -4Z" c="#ffc933" sw={3} /></g>) : null}
        <Tag x={0} y={-1180} text="ПОТОЛОК" a={w("потолок")} c="#ff4d57" fg="#fff" size={30} /></g>} />; };
    const Sc1: React.FC = () => { const t = useTs(), up = w("встаешь"), a = w("бьешься") - 0.55, u = cl01((t - a) / 1.7), jy = -280 * Math.sin(Math.PI * u), hit = t > a + 0.8, bl = ease((t - w("одеяло")) / 2.2);
      const sw = hit ? Math.sin((t - a - 0.8) * 7) * 22 * Math.exp(-(t - a - 0.8) * 0.7) : 0;
      return <Bedroom kids={<g><BedBox x={260} />
        <g transform={`translate(${bl * 360} ${bl * 230}) rotate(${bl * 18} 60 -280)`}><Bx x={-160} y={-300} w={520} h={70} c="#6fa8d8" r={20} sw={5} /></g>
        <g transform={`rotate(${sw} 120 -1000)`}><Ln d="M120 -1000 V-900" w={6} /><Pth d="M60 -900 L180 -900 L150 -840 L90 -840Z" c="#e8c05a" /><Soft x={120} y={-830} r={90} c="#ffe7a0" o={0.4} /></g>
        {t < up ? <Hero x={120} y={0} sit look={ME} seed={2} expr="neutral" gaze={[0.2, 0]} handL={[-90, -300]} handR={[90, -300]} />
          : <Hero x={120} y={jy} look={ME} seed={2} expr={hit ? "shock" : "neutral"} gaze={[0, hit ? -0.6 : 0]} handL={hit ? [-90, -560] : [-84, -250]} handR={hit ? [70, -600] : [84, -250]} />}
        <Tag x={120} y={-1180} text="ЛЮСТРА" a={w("люстру") - 0.1} b={w("одеяло") - 0.2} c="#ffc933" size={28} /></g>} />; };
    const Sc1b: React.FC = () => { const t = useTs(), a = w("чай") - 0.1, k = (t - a) * 0.42;
      return <Kitchen night={false} kids={<g><Hero x={-260} y={60} s={1.05} look={ME} seed={2} expr="shock" gaze={[0.8, -0.2]} handL={[-84, -250]} handR={[150, -380]}>
        <g transform="translate(150 -380) rotate(-60)"><Bx x={-24} y={-50} w={48} h={56} c="#4c8dff" r={6} sw={4} /></g></Hero>
        {Array.from({ length: 16 }, (_, i) => { const q = cl01(k - i * 0.035); if (q <= 0 || q >= 1) return null; return <circle key={i} cx={lerp(-80, 520, q)} cy={-380 - 360 * Math.sin(Math.PI * q) + q * 40} r={15 - i * 0.4} fill="#a0602a" stroke={O} strokeWidth={3} />; })}
        <Tag x={200} y={-900} text="ЧАЙ ЛЕТИТ ДУГОЙ" a={w("дугой") - 0.3} c="#ffc933" size={28} /></g>} />; };
    const Sc1c: React.FC = () => { const t = useTs(), k = cl01((t - w("показывают")) / 0.8), n = Math.round(lerp(60, 30, k));
      return <g><TilesW x={-1400} y={-1500} w={2800} h={1500} c="#cfe0e4" s={120} /><Floor x={-1400} y={0} w={2800} h={600} c="#8a9aa0" />
        <Bx x={-200} y={-900} w={150} h={790} c="#2f3a4e" r={10} sw={6} /><Bx x={50} y={-900} w={150} h={790} c="#2f3a4e" r={10} sw={6} />
        <Bx x={-340} y={-110} w={680} h={110} c="#e8eaee" r={30} sw={7} />
        <Pth d="M-210 -130 Q-210 -170 -150 -170 L-60 -170 Q-30 -170 -30 -130Z" c="#f0c8a2" sw={5} /><Pth d="M40 -130 Q40 -170 100 -170 L190 -170 Q220 -170 220 -130Z" c="#f0c8a2" sw={5} />
        <Bx x={-110} y={-90} w={220} h={70} c="#1a2a22" r={8} sw={4} shade="none" /><text x={0} y={-38} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={52} fill="#7ff0c8">{n} КГ</text>
        <Tag x={0} y={-500} text="БЫЛО 60 — СТАЛО 30" a={w("30") + 0.2} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Sc2: React.FC = () => { const t = useTs(), c = w("ловишь") - 0.3, k = ease((t - c) / 0.7), jy = jump(t, p(2), 1.7, 560);
      const ax = lerp(-150, -800, k), ay = lerp(jy, -560, k), mx = lerp(380, -640, k);
      return <Bedroom kids={<g>
        <Hero x={ax} y={ay} s={0.7} look={ASYA} seed={7} expr={t < c ? "relief" : "shock"} gaze={[0, -0.5]} talk={tk(t, 6) * (t > w("космонавт") - 0.4 && t < w("космонавт") + 0.6 ? 1 : 0)} handL={[-110, -560]} handR={[110, -560]} />
        <Hero x={mx} y={0} look={ME} seed={2} walk={t > c && t < c + 0.7 ? 1 : 0} expr={t < c ? "worry" : "focus"} gaze={t < c ? [-0.6, -0.5] : [-0.5, -0.8]} handL={t < c ? [-84, -250] : [-160, -580]} handR={[84, -250]} />
        <Bub x={ax + 330} y={-1000} text="Я КОСМОНАВТ!" a={w("космонавт") - 0.3} b={c - 0.2} tx={-230} ty={200} size={44} />
        <Tag x={-460} y={-1180} text="ОКНО" a={c} c="#ff4d57" fg="#fff" size={28} /></g>} />; };
    const Sc3: React.FC = () => { const t = useTs(), k = ease((t - w("слабее")) / 1.2);
      return <g><Sky id="g1p" c1="#03040c" c2="#0c1430" stars={1} /><Earth x={0} y={420} r={420} id="g1pe" />
        <Hero x={0} y={10} s={0.55} look={ME} seed={2} expr="think" gaze={[0, -0.4]} />
        {[-1, 1].map((d) => <g key={d} opacity={d === 1 ? 1 - k * 0.8 : 1}><Ln d={`M${d * 220} -760 V-260`} w={28} c="#7ff0ff" /><path d={`M${d * 220 - 50} -300 L${d * 220} -220 L${d * 220 + 50} -300Z`} fill="#7ff0ff" stroke={O} strokeWidth={5} /></g>)}
        {t > w("слабее") + 0.4 ? <g opacity={ease((t - w("слабее") - 0.4) / 0.3)}><Big txt="×½" y={-860} size={200} c="#ffc933" /></g> : null}</g>; };
    const Sc3b: React.FC = () => { const t = useTs(), a = w("прыгаешь") - 0.3, jy = jump(t, a, 2.2, 520);
      return <Yard t={t} d={0} sky="sum" fall={0} kids={<g><Ln d="M-700 -420 H700" w={6} c="#fff" o={0.8} /><Ln d="M-700 -940 H700" w={6} c="#ffc933" />
        <text x={-680} y={-440} fontFamily={fontFamily} fontWeight={900} fontSize={44} fill="#fff" stroke={O} strokeWidth={5} paintOrder="stroke">РАНЬШЕ</text><text x={-680} y={-960} fontFamily={fontFamily} fontWeight={900} fontSize={44} fill="#ffc933" stroke={O} strokeWidth={5} paintOrder="stroke">ТЕПЕРЬ</text>
        <Hero x={200} y={120 + jy} look={ME} seed={2} expr="relief" gaze={[0, -0.3]} handL={[-120, -560]} handR={[120, -560]} /></g>} />; };
    const Sc3c: React.FC = () => { const t = useTs(), a = w("машине") - 0.2, b = w("длиннее") + 0.2, k = ease(cl01((t - a) / (b - a))), cx = lerp(-1300, 640, k), skid = lerp(-1300, 640, k);
      return <Street kids={<g><Ln d={`M-600 330 H${skid - 120}`} w={10} c="#1a1a1e" /><Ln d={`M-600 380 H${skid - 120}`} w={10} c="#1a1a1e" />
        <Ln d="M-140 160 V520" w={8} c="#fff" o={0.9} /><Ln d="M640 160 V520" w={8} c="#ffc933" />
        <Car x={cx} y={400} c="#c9302a" s={1.1} />
        <Tag x={-140} y={-200} text="ОБЫЧНО" a={w("тормозной") - 0.3} c="#f4f6fb" size={26} px={-140} py={160} /><Tag x={640} y={-360} text="ТОРМОЗНОЙ ПУТЬ ×2" a={w("тормозной")} c="#ff4d57" fg="#fff" size={28} px={640} py={160} /></g>} />; };
    const Sc4: React.FC = () => { const t = useTs(), cx = ((t * 520) % 4400) - 2200;
      return <Street zebra kids={<g><Ln d="M-760 -40 V-330 M-460 -40 V-330 M-160 -40 V-330" w={14} c="#4a4f5c" /><Ln d="M-800 -330 H-120" w={22} c={O} /><Ln d="M-800 -330 H-120" w={12} c="#9aa4ae" />
        <Hero x={-420} y={60} look={ME} seed={2} expr="focus" gaze={[0.6, 0.1]} handL={[-84, -250]} handR={[40, -380]} />
        <g transform={`rotate(${Math.sin(t * 2) * 8} ${cx} 380)`}><Car x={cx} y={400} c="#2a5aa0" s={1.05} /></g></g>} />; };
    const Sc5: React.FC = () => { const t = useTs(), bs = w("автобус") - 0.3, hit = w("столб"), bk = ease(cl01((t - bs) / (hit - bs))), bx = lerp(-1500, -110, bk), lean = t > hit ? Math.min(14, (t - hit) * 30) : 0;
      return <Street kids={<g><g transform={`rotate(${-lean} 640 -40)`}><StreetLamp x={640} y={-40} h={620} /></g>
        <Bus x={bx} y={140} s={0.9} />
        {[0, 1, 2].map((i) => { const r = (t * (40 + i * 25) + i * 70) % 360, x = [-700, 150, 1000][i] + Math.sin(t * 0.9 + i) * 120; return <g key={i} transform={`translate(${x} ${560 + i * 30}) rotate(${r}) translate(${-x} ${-(560 + i * 30)})`}><Car x={x} y={560 + i * 30} c={["#e0b030", "#3a8a5a", "#8a4a9a"][i]} s={0.9} /></g>; })}
        <Tag x={0} y={-900} text="КАК ПО ЛЬДУ" a={w("льду") - 0.3} b={bs} c="#7ff0ff" size={30} /></g>} />; };
    const Sc5b: React.FC = () => { const t = useTs(), a = w("сегодня"), b = w("говорит") + 0.4;
      return <Street kids={<g><g transform={`translate(${-500 + ((t * 80) % 1000)} -1100) rotate(-8)`}><Pth d="M-90 -12 L90 -8 L104 0 L90 8 L-90 12Z" c="#f4f6fa" sw={4} /><Pth d="M-10 -8 L-40 -60 L16 -8Z" c="#f4f6fa" sw={4} /><Pth d="M-10 8 L-40 60 L16 8Z" c="#f4f6fa" sw={4} /></g>
        <Hero x={0} y={60} s={1.05} look={LEV} seed={9} expr="worry" gaze={[0.3, -0.4]} talk={t > a && t < b + 0.4 ? tk(t, 8) : 0} handR={[50, -600]} handL={[-84, -250]} />
        <Tag x={-300} y={-760} text="ЛЁВА · ЛЁТЧИК" a={w("сосед")} b={a - 0.2} c="#ffc933" size={28} />
        <Bub x={230} y={-880} text="НИ ОДИН САМОЛЁТ|НЕ СЯДЕТ" a={a - 0.1} tx={-190} ty={260} size={40} /></g>} />; };
    const Sc6: React.FC = () => { const t = useTs(), g = w("отдает") - 0.1, mine = t > g + 0.4;
      return <Roof kids={<g><Hero x={260} y={40} flip look={LEV} seed={9} expr="think" gaze={[0, -0.4]} handL={mine ? [-84, -250] : [-36, -540]} handR={mine ? [-60, -380] : [36, -540]}>{!mine ? <Bino y={-560} rot={-14} /> : null}</Hero>
        <Hero x={-260} y={80} look={ME} seed={2} expr={mine ? "focus" : "worry"} gaze={[0.6, -0.4]} handL={mine ? [-36, -540] : [-84, -250]} handR={mine ? [36, -540] : [84, -250]}>{mine ? <Bino y={-560} rot={-14} /> : null}</Hero></g>} />; };
    const Sc6b: React.FC = () => { const t = useTs(), a = w("луна") - 0.3, k = ease((t - a) / 3.2), r = lerp(250, 150, k);
      return <g><Bg c="#000" /><clipPath id="g1bn"><circle cx={-200} cy={0} r={360} /><circle cx={200} cy={0} r={360} /></clipPath>
        <g clipPath="url(#g1bn)"><Sky id="g1bs" c1="#03040c" c2="#0c1430" stars={1} /><Moon x={0} y={0} r={r} id="g1bm" /></g>
        <Tag x={0} y={-520} text="ЛУНА УХОДИТ" a={w("уходит") - 0.1} c="#ff4d57" fg="#fff" size={32} /></g>; };
    return { hud: (t) => t < p(6) ? "ДЕНЬ 1 · ВЕС 50%" : "ДЕНЬ 1 · НОЧЬ · ВЕС 50%",
      beats: [[0, Sc0, "#7ab8e4", -40, -460, 0.62, 0.68], [w("потолок") - 0.5, Sc0b, "#8fa0a8", 0, -560, 0.72, 0.8],
        [p(1), Sc1, "#8fa0a8", 160, -520, 0.7, 0.8], [w("чай") - 0.2, Sc1b, "#c9b48a", 40, -470, 0.78, 0.86], [w("весы") - 0.2, Sc1c, "#cfe0e4", 0, -260, 0.95, 1.08],
        [p(2), Sc2, "#8fa0a8", -280, -560, 0.68, 0.76], [p(3), Sc3, "#03040c", 0, -260, 0.66, 0.74], [w("прыгаешь") - 0.2, Sc3b, "#7ab8e4", -60, -500, 0.62, 0.66], [w("машине") - 0.2, Sc3c, "#b4d0e4", 0, -100, 0.62, 0.66],
        [p(4), Sc4, "#b4d0e4", -200, -380, 0.64, 0.72], [p(5), Sc5, "#b4d0e4", 0, -220, 0.55, 0.6], [w("сосед") - 0.2, Sc5b, "#b4d0e4", 0, -480, 0.95, 1.05],
        [p(6), Sc6, "#04060f", 0, -560, 0.72, 0.8, 0, -620], [w("луна") - 0.3, Sc6b, "#000", 0, -60, 1.0, 1.08]],
      rules: [[w("вот"), p(5), "НЕ БЕГИ · ДЕРЖИСЬ ЗА ПЕРИЛА|НЕ ПЕРЕХОДИ ПЕРЕД МАШИНАМИ"]],
      hits: [[w("потолок") + 0.2, "thump", 0.45], [w("бьешься") + 0.2, "thud", 0.45], [w("чай"), "pop", 0.35], [w("весы"), "beep2", 0.35], [w("космонавт"), "chime", 0.4], [w("ловишь"), "thud", 0.4],
        [w("2"), "sting", 0.35], [w("тормозной"), "down", 0.4], [w("столб"), "thud", 0.5], [w("сегодня"), "pop", 0.3], [w("отдает"), "click", 0.4], [w("луна"), "riser", 0.3], [w("уходит"), "boom2", 0.5]],
      real: [[w("скользят"), "car_stop", 0.22], [p(6), "steppe_wind", 0.1]] };
  } });

// =========================================================== СЕРИЯ 2
export const G2 = mkEp({ words: w2, paras: p2, voice: "epgr2/voice.wav", part: 2, series: "ГРАВИТАЦИЯ", acc: ACC2,
  fix: [["восьмидесяти градусах", "80 градусах"], ["пять километров", "5 километров"], ["плюс шесть", "плюс 6"]],
  build: ({ w, p }) => {
    const KitWall: React.FC<{ kids?: React.ReactNode }> = ({ kids }) => <g><TilesW x={-1400} y={-1500} w={2800} h={1500} c="#e8dcc0" s={110} /><Bx x={-1400} y={-60} w={2800} h={700} c="#8a6a4a" r={0} sw={6} shade="none" />{kids}</g>;
    const Sc0: React.FC = () => { const t = useTs(), e = w("яйцо") - 0.2;
      return <KitWall kids={<g><Pot t={t} egg={t > e ? ease((t - e) / 1.2) : -1} />
        <g transform="rotate(14 -150 -700)"><Bx x={-170} y={-760} w={40} h={430} c="#f4f6f8" r={20} sw={5} /><rect x={-160} y={-560} width={20} height={200} fill="#e0303a" /></g>
        <Tag x={-300} y={-880} text="КИПИТ ПРИ 80°" a={w("80") - 0.1} b={e - 0.2} c="#ffc933" size={30} px={-150} py={-560} /><Tag x={60} y={-880} text="ЯЙЦО НЕ СВАРИТСЯ" a={w("сварится") - 0.3} c="#ff4d57" fg="#fff" size={30} /></g>} />; };
    const Sc1: React.FC = () => { const t = useTs(), a = w("каждый") - 1.2, v = Math.round(lerp(50, 46, cl01((t - a) / 1.8))), jy = jump(t, p(1), 2.2, 300);
      return <Yard t={t} d={0} sky="sum" fall={0} kids={<g><Hero x={-200} y={120 + jy} look={ME} seed={2} expr="worry" gaze={[0.4, -0.2]} handL={[-110, -400]} handR={[110, -400]} /><Hero x={200} y={140 + jump(t, p(1) + 0.6, 2.2, 260)} s={0.7} look={ASYA} seed={7} expr="relief" gaze={[-0.4, -0.3]} />
        <Big txt={`ВЕС ${v}%`} y={-860} size={120} c={v < 50 ? "#ff4d57" : "#ffc933"} /></g>} />; };
    const Sc2: React.FC = () => { const t = useTs(), k = cl01((t - p(2)) / 6), rr = lerp(520, 820, k), ang = -0.3 - t * 0.05;
      return <g><Sky id="g2m" c1="#03040c" c2="#0c1430" stars={1} /><Earth x={-380} y={120} r={210} id="g2me" />
        <circle cx={-380} cy={120} r={520} fill="none" stroke="#8aa0d0" strokeWidth={5} strokeDasharray="20 16" opacity={0.6} />
        <Moon x={-380 + Math.cos(ang) * rr} y={120 + Math.sin(ang) * rr} r={lerp(70, 52, k)} id="g2mm" />
        <Tag x={-380} y={-420} text="ЗЕМЛЯ ДЕРЖИТ СЛАБЕЕ" a={w("земля") - 0.1} c="#7ff0ff" size={28} /></g>; };
    const Sc2b: React.FC = () => { const t = useTs();
      return <g><Sky id="g2b" c1="#8ab4d8" c2="#e4eef2" stars={0} /><Sea y={-420} t={t} c="#3a7ab0" /><path d="M-3000 -400 Q0 -430 3000 -400 L3000 1000 L-3000 1000Z" fill="#c8b484" stroke={O} strokeWidth={6} />
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={-1500 + hash(i) * 3000} cy={-340 + hash(i * 3) * 800} rx={30 + hash(i * 5) * 40} ry={8} fill="#a89464" />)}
        <g transform="rotate(10 -420 60)"><Ship x={-420} y={60} s={0.9} c="#c9302a" /></g><g transform="rotate(-8 480 240)"><Ship x={480} y={240} s={0.8} c="#2a6ab0" /></g>
        <Hero x={60} y={300} s={0.95} look={ME} seed={2} back />
        <Tag x={0} y={-600} text="НЕТ ПРИЛИВОВ" a={w("приливы") - 0.3} b={w("ушла") - 0.3} c="#ffc933" size={30} /><Tag x={0} y={-600} text="ВОДА УШЛА НА СОТНИ МЕТРОВ" a={w("ушла") - 0.1} c="#ff4d57" fg="#fff" size={28} /></g>; };
    const Sc3: React.FC = () => { const t = useTs(), half = ease((t - w("упал")) / 0.8);
      return <g><Sky id="g2a" c1="#6aa0d0" c2="#cfe2ee" stars={0} /><rect x={-3000} y={300} width={6000} height={800} fill="#7ab05a" /><Ln d="M-3000 300 H3000" w={5} />
        <rect x={-260} y={-1500} width={520} height={1500} fill="#ffffff" opacity={0.16} stroke="#fff" strokeWidth={4} strokeDasharray="16 12" />
        {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={-230 + hash(i) * 460} cy={-1460 + hash(i * 3) * 1420 + Math.sin(t * 2 + i) * 8} r={11} fill="#7ff0ff" stroke={O} strokeWidth={3} opacity={i % 2 ? 1 - half : 1} />)}
        <Hero x={0} y={300} s={0.9} look={ME} seed={2} expr="think" gaze={[0, -0.5]} />
        <Tag x={0} y={-1000} text="ДАВЛЕНИЕ = ВЕС ВОЗДУХА" a={w("давление") - 0.1} b={w("упал") - 0.2} c="#ffc933" size={28} /><Tag x={0} y={-1000} text="ВОЗДУХ ВДВОЕ ЛЕГЧЕ" a={w("упал")} c="#ff4d57" fg="#fff" size={28} /></g>; };
    const Sc3b: React.FC = () => { const t = useTs();
      return <g><Sky id="g2h" c1="#6aa0d0" c2="#cfe2ee" stars={0} /><Pth d="M-1600 400 L-200 -1100 L0 -1180 L180 -1080 L1600 400Z" c="#7a7e8a" /><Pth d="M-420 -870 L-200 -1100 L0 -1180 L180 -1080 L420 -840 L240 -900 L80 -820 L-80 -900 L-240 -820Z" c="#f4f6fa" sw={5} />
        <g transform="translate(0 -1150) scale(0.18)"><Skyline y={0} lit={false} c="#5a6270" seed={2} /></g>
        <Ln d="M-900 400 V-1150" w={10} c="#ffc933" /><Ln d="M-940 -1150 H-860 M-940 400 H-860" w={10} c="#ffc933" />
        <rect x={-3000} y={400} width={6000} height={800} fill="#6a8a5a" /><Ln d="M-3000 400 H3000" w={5} />
        <Tag x={-900} y={-400} text="5 КМ" a={w("5") - 0.2} c="#ffc933" size={34} /><Tag x={300} y={-1400} text="ДЫШИТСЯ КАК НА ГОРЕ" a={w("дышится") - 0.2} c="#7ff0ff" size={28} /></g>; };
    const Sc3c: React.FC = () => { const t = useTs(), sit = w("садится");
      return <g><Wallpaper x={-1400} y={-1500} w={2800} h={1500} c="#a8b4a6" /><Pth d={`M-1400 -700 ${Array.from({ length: 7 }, (_, i) => `H${-1400 + (i + 1) * 150} V${-700 + (i + 1) * 100}`).join(" ")} H-200 V0 H-1400Z`} c="#8a8a84" />
        <Bx x={-200} y={-105} w={420} h={105} c="#8a8a84" r={2} sw={6} /><Floor x={-1400} y={0} w={2800} h={600} c="#6a6c70" /><Plinth x={-1400} y={0} w={2800} />
        {t < sit ? <Hero x={lerp(-500, 0, cl01((t - p(3) - 2) / 2))} y={0} s={0.75} look={ASYA} seed={7} walk={1} expr="worry" gaze={[0.4, 0]} />
          : <Hero x={0} y={0} s={0.75} sit look={ASYA} seed={7} expr="worry" gaze={[0.3, 0.1]} handL={[-90, -300]} handR={[90, -300]}><ellipse cx={0} cy={-488} rx={16} ry={6} fill="#5a7ad0" stroke={O} strokeWidth={2} /></Hero>}
        <Hero x={380} y={20} look={ME} seed={2} flip expr="shock" gaze={[0.6, 0.3]} handL={[-84, -250]} handR={[84, -250]} />
        <Tag x={0} y={-720} text="ГУБЫ СИНИЕ" a={w("губы") - 0.1} c="#ff4d57" fg="#fff" size={28} px={0} py={-370} /></g>; };
    const Sc4: React.FC = () => { const t = useTs();
      return <KitWall kids={<g><Pot t={t} lid boil={0.5} /><Hero x={-620} y={340} s={0.95} look={ME} seed={2} expr="focus" gaze={[0.3, 0]} handL={[-84, -250]} handR={[110, -390]}><Bx x={84} y={-470} w={52} h={86} c="#cfe8f8" r={6} sw={4} /><rect x={88} y={-440} width={44} height={52} fill="#6ab0e0" /></Hero></g>} />; };
    const Sc5: React.FC = () => { const t = useTs(), wh = t > w("свистит") - 0.2;
      return <Kitchen night={false} kids={<g>{wh ? [0, 1, 2].map((i) => { const q = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={300 - q * 90} cy={-440 - q * 220} r={18 + q * 40} fill="#fff" opacity={0.6 * (1 - q)} stroke={O} strokeWidth={3} />; }) : null}
        <Hero x={60} y={40} s={1.0} look={ME} seed={2} expr={t > w("едва") ? "worry" : "neutral"} gaze={[0.8, -0.1]} handR={[200, -330]} handL={[-84, -250]} />
        <Tag x={330} y={-760} text="ЕДВА ГОРЯЧАЯ" a={w("едва") - 0.1} c="#ffc933" size={28} px={330} py={-400} /></g>} />; };
    const Sc5b: React.FC = () => { const t = useTs(), a = w("макароны") - 0.2, k = cl01((t - a) / 1.6);
      return <KitWall kids={<g><Pot t={t} pasta boil={0.6} /><g transform="translate(0 -960) scale(2.4)"><Clock x={0} y={0} r={60} hh={8 + k} mm={(k * 60) % 60} /></g>
        <Tag x={0} y={-1220} text="ВАРЯТСЯ ЧАС" a={w("час") - 0.2} c="#ff4d57" fg="#fff" size={30} /></g>} />; };
    const Sc5c: React.FC = () => { const t = useTs(), a = w("как", 1), b = w("говорит") + 0.4;
      return <Kitchen night={false} kids={<g><Chair x={-260} y={0} /><Hero x={-260} y={0} s={0.75} sit look={ASYA} seed={7} expr="relief" gaze={[0.6, 0]} handL={[-60, -380]} handR={[60, -380]}><Pth d="M-34 -500 Q0 -440 34 -500 L30 -470 Q0 -430 -30 -470Z" c="#cfe8f8" sw={3} /></Hero>
        <Ln d="M-230 -330 Q-60 -200 60 -300" w={6} c="#3a3c44" /><g transform="translate(110 -30)"><Bx x={-50} y={-330} w={100} h={330} c="#3a7ad0" r={40} sw={5} /><Bx x={-24} y={-370} w={48} h={44} c="#b9bfc6" r={6} sw={4} /></g>
        <Hero x={360} y={40} flip look={LEV} seed={9} expr="focus" gaze={[0.7, 0.2]} talk={t > a && t < b + 0.4 ? tk(t, 8) : 0} handL={[-84, -250]} handR={[150, -300]} />
        <Tag x={110} y={-560} text="КИСЛОРОД" a={w("кислородный") - 0.1} b={a - 0.2} c="#7ff0ff" size={28} />
        <Bub x={420} y={-880} text="КАК В КАБИНЕ|НА ВЫСОТЕ" a={a - 0.1} tx={-60} ty={300} size={40} /></g>} />; };
    const Sc6: React.FC = () => { const t = useTs();
      return <Yard t={t} d={0} sky="grey" fall={0} kids={<g><Hero x={-360} y={160} look={MEW} seed={2} expr="worry" gaze={[0.5, -0.2]} /><Hero x={-60} y={180} s={0.72} look={ASW} seed={7} expr="worry" gaze={[0.4, -0.3]} /><Hero x={300} y={160} flip look={LEW} seed={9} expr="think" gaze={[0.5, -0.3]} />
        <Tag x={0} y={-900} text="ИЮЛЬ" a={w("июль") - 0.1} c="#ffc933" size={32} /></g>} />; };
    const Sc6b: React.FC = () => { const t = useTs(), k = cl01((t - w("плюс") + 0.6) / 1.0);
      return <g><Bg c="#8a929c" /><Thermo v={lerp(24, 6, ease(k))} /><Tag x={300} y={-400} text="+6° В ИЮЛЕ" a={w("плюс") - 0.1} c="#7ff0ff" size={32} /></g>; };
    const Sc6c: React.FC = () => { const t = useTs(), k = ease((t - w("солнце") - 0.2) / 2.5);
      return <g><Sky id="g2s" c1="#8a929c" c2="#d8dce0" stars={0} /><Sun x={0} y={-560} r={lerp(230, 140, k)} t={t} /><Skyline y={300} lit={false} c="#5a6270" seed={5} /><rect x={-3000} y={300} width={6000} height={800} fill="#5a5c60" />
        <Tag x={0} y={-60} text="СОЛНЦЕ СТАЛО МЕНЬШЕ" a={w("меньше", 2) - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    return { hud: () => "ДЕНЬ 6 · ВЕС 46%",
      beats: [[0, Sc0, "#e8dcc0", 0, -480, 0.86, 0.96], [p(1), Sc1, "#7ab8e4", 0, -480, 0.62, 0.68],
        [p(2), Sc2, "#03040c", 0, -200, 0.62, 0.66], [w("море") - 0.2, Sc2b, "#8ab4d8", 0, -200, 0.62, 0.7],
        [p(3), Sc3, "#6aa0d0", 0, -440, 0.6, 0.66], [w("теперь") - 0.2, Sc3b, "#6aa0d0", -150, -420, 0.55, 0.6], [w("ася") - 0.2, Sc3c, "#a8b4a6", 100, -330, 0.9, 1.0],
        [p(4), Sc4, "#e8dcc0", -250, -420, 0.72, 0.78], [p(5), Sc5, "#c9b48a", 160, -440, 0.8, 0.88], [w("макароны") - 0.2, Sc5b, "#e8dcc0", 0, -560, 0.7, 0.76], [w("лева") - 0.2, Sc5c, "#c9b48a", 60, -440, 0.78, 0.86],
        [p(6), Sc6, "#8a929c", 0, -420, 0.66, 0.72], [w("градуснике") - 0.2, Sc6b, "#8a929c", 60, -100, 0.82, 0.88], [w("поднимаешь") - 0.2, Sc6c, "#8a929c", 0, -360, 0.72, 0.8]],
      rules: [[w("вот"), p(5), "НЕ БЕГАЙ ПО ЛЕСТНИЦАМ|ПЕЙ ВОДУ · ВАРИ ВДВОЕ ДОЛЬШЕ"]],
      hits: [[w("80"), "sting", 0.35], [w("яйцо"), "pop", 0.35], [w("каждый"), "tick", 0.35], [w("каждый") + 0.5, "tick", 0.35], [w("каждый") + 1.0, "tick", 0.35], [w("море"), "thud", 0.35], [w("упал"), "down", 0.4],
        [w("5"), "pop", 0.3], [w("губы"), "heart", 0.45], [w("свистит"), "beep2", 0.3], [w("час"), "tick2", 0.35], [w("баллон"), "click", 0.35], [w("плюс"), "sting", 0.4], [w("солнце"), "riser", 0.3], [w("меньше", 2), "boom2", 0.5]],
      real: [[0, "stove_fire", 0.12], [w("море"), "waves", 0.18], [w("лева"), "gasp", 0.2], [p(6), "steppe_wind", 0.12]] };
  } });

// =========================================================== СЕРИЯ 3
export const G3 = mkEp({ words: w3, paras: p3, voice: "epgr3/voice.wav", part: 3, series: "ГРАВИТАЦИЯ", acc: ACC3,
  fix: [["двадцати метров", "20 метров"], ["плюс десяти", "плюс 10"], ["десять ступенек", "10 ступенек"], ["сорок процентов", "40 процентов"]],
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs();
      return <Section t={t} snow kids={<g><Ln d="M-700 -640 V0" w={10} c="#ffc933" /><Ln d="M-740 -640 H-660 M-740 0 H-660" w={10} c="#ffc933" />
        <g transform="translate(420 260) scale(0.4)"><Thermo v={10} /></g>
        <Tag x={-700} y={-320} text="20 М" a={w("20") - 0.2} c="#ffc933" size={34} /><Tag x={420} y={-160} text="+10°" a={w("плюс") - 0.1} c="#7ff0ff" size={34} />
        <Tag x={0} y={-1000} text="ТЕПЛО — ПОД ЗЕМЛЁЙ" a={w("ищи", 1) - 0.1} b={w("20") - 0.3} c="#ffc933" size={28} /></g>} />; };
    const Sc1: React.FC = () => { const t = useTs();
      return <Yard t={t} d={70} sky="grey" fall={1} kids={<g><Hero x={-260} y={160} look={MEW} seed={2} expr="worry" gaze={[0.3, -0.4]} /><Hero x={60} y={180} s={0.72} look={ASW} seed={7} expr="sad" gaze={[-0.3, -0.5]} handL={[-60, -360]} handR={[60, -360]} />
        <Tag x={0} y={-900} text="ИЮЛЬ. СНЕГ." a={w("июль") - 0.1} c="#7ff0ff" size={32} /></g>} />; };
    const Sc2: React.FC = () => { const t = useTs(), on = t > p(2) + 0.3;
      return <Kitchen night kids={<g><Bx x={-430} y={-300} w={860} h={30} c="#7a5e3e" r={3} shade="b" /><Bx x={-400} y={-270} w={24} h={270} c="#5a4630" r={2} sw={3} /><Bx x={376} y={-270} w={24} h={270} c="#5a4630" r={2} sw={3} />
        <Radio x={0} y={-300} s={1.4} on={on} />
        <Hero x={-560} y={60} look={MEW} seed={2} expr="worry" gaze={[0.8, 0]} /><Hero x={560} y={60} flip look={LEW} seed={9} expr="think" gaze={[0.8, 0.1]} />
        <Tag x={0} y={-900} text="ОСЛАБЕЛА САМА ГРАВИТАЦИЯ" a={w("гравитация") - 0.3} c="#ff4d57" fg="#fff" size={28} /><Tag x={0} y={-760} text="ВЕЗДЕ" a={w("везде") - 0.1} c="#ffc933" size={30} /></g>} />; };
    const Sc2b: React.FC = () => { const t = useTs(), a = w("солнце", 1) - 0.2, k = cl01((t - a) / 6), ang = -0.2 + k * 0.5;
      return <g><Orbit t={t} rr={lerp(700, 1000, ease(k))} ang={ang} spiral sun={lerp(220, 200, k)} />
        <Tag x={300} y={-640} text="ЗЕМЛЯ УХОДИТ ОТ СОЛНЦА" a={w("уходит", 1) - 0.1} b={w("холоднее") - 0.2} c="#ffc933" size={26} /><Tag x={300} y={-640} text="С КАЖДЫМ ДНЁМ ХОЛОДНЕЕ" a={w("холоднее") - 0.1} c="#7ff0ff" size={26} /></g>; };
    const Items: React.FC<{ t: number }> = ({ t }) => <g>
      {t > w("воду") - 0.1 ? <g><Bx x={-520} y={-180} w={70} h={180} c="#9ad0f0" r={14} sw={5} /><Bx x={-430} y={-180} w={70} h={180} c="#9ad0f0" r={14} sw={5} /></g> : null}
      {t > w("семена") - 0.1 ? <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-260 + i * 60} -100) rotate(${(i - 1) * 8})`}><Bx x={-26} y={-60} w={52} h={80} c={["#7ac08a", "#e0c070", "#c9584a"][i]} r={4} sw={4} /></g>)}</g> : null}
      {t > w("теплые") - 0.1 ? <Pth d="M300 0 L280 -220 L340 -260 L460 -260 L520 -220 L500 0Z" c="#c9302a" /> : null}</g>;
    const Sc3: React.FC = () => { const t = useTs();
      return <Landing2 num="27" door={0.6} kids={<g><Items t={t} /><Hero x={-60} y={60} look={MEW} seed={2} expr="focus" gaze={[-0.4, 0.4]} hold="duffel" handR={[84, -250]} /><Hero x={200} y={70} s={0.72} look={ASW} seed={7} expr="worry" gaze={[-0.6, 0.2]} /></g>} />; };
    const Esc: React.FC<{ t: number }> = ({ t }) => <g><rect x={-2400} y={-1800} width={4800} height={2800} fill="#3a3c48" /><Pth d="M-1400 -1300 L-900 -1300 L900 500 L400 500Z" c="#6a6c78" />
      {Array.from({ length: 26 }, (_, i) => { const q = i / 25; return <Ln key={i} d={`M${lerp(-1400, 400, q)} ${lerp(-1300, 500, q)} H${lerp(-900, 900, q)}`} w={4} c="#4a4c58" />; })}
      <Ln d="M-1440 -1360 L360 440" w={26} c={O} /><Ln d="M-1440 -1360 L360 440" w={14} c="#2a2c34" /><Ln d="M-860 -1360 L940 440" w={26} c={O} /><Ln d="M-860 -1360 L940 440" w={14} c="#2a2c34" />
      {Array.from({ length: 12 }, (_, i) => <Soft key={i} x={-1600 + i * 300} y={-1500} r={120} c="#ffe7a0" o={0.25} />)}
      <rect x={-2400} y={500} width={4800} height={600} fill="#6a6c70" /><Ln d="M-2400 500 H2400" w={6} /></g>;
    const Sc4: React.FC = () => { const t = useTs();
      const ppl: [Look, number, number][] = [[MEW, 0, 1], [ASW, 0.5, 0.72], [CRW(1), 1.2, 0.95], [CRW(2), 1.8, 0.95], [LEW, 2.4, 1]];
      return <g><Esc t={t} />{ppl.map(([lk, ph, s], i) => { const u = ((t * 0.12 + ph * 0.2) % 1), hop = Math.abs(Math.sin(u * Math.PI * 5)) * 110, x = lerp(-1150, 650, u), y = lerp(-1300, 500, u) - hop;
        return <Hero key={i} x={x} y={y} s={s * 0.8} look={lk} seed={i + 2} expr={i === 1 ? "relief" : "focus"} gaze={[0.4, 0.4]} handL={[-120, -480]} handR={[120, -480]} />; })}
        <Tag x={-400} y={-1100} text="ЭСКАЛАТОРЫ СТОЯТ" a={w("эскалаторы") - 0.1} b={w("10") - 0.3} c="#ffc933" size={28} /><Tag x={-400} y={-1100} text="10 СТУПЕНЕК ЗА ПРЫЖОК" a={w("10") - 0.1} c="#7ff0ff" size={28} /></g>; };
    const Platform: React.FC<{ t: number; kids?: React.ReactNode; dark?: number }> = ({ t, kids, dark = 0 }) => <g><TilesW x={-2000} y={-1500} w={4000} h={1500} c="#c8b890" s={120} /><Bx x={-2000} y={-1180} w={4000} h={120} c="#7a3a2a" r={0} sw={5} shade="none" />
      <text x={0} y={-1094} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={70} fill="#f4f6fb">М</text>
      <rect x={-2000} y={0} width={4000} height={140} fill="#8a8a84" /><Ln d="M-2000 0 H2000" w={6} /><rect x={-2000} y={140} width={4000} height={600} fill="#2a2a30" /><Ln d="M-2000 140 H2000" w={6} />
      <Ln d="M-2000 300 H2000 M-2000 420 H2000" w={14} c="#8a8f98" />
      <Tent x={-900} y={0} s={2.4} c="#5a7a4a" /><Tent x={-1500} y={0} s={2.2} c="#8a6a3a" /><Tent x={1300} y={0} s={2.4} c="#3a6a8a" />{kids}{dark ? <rect x={-3000} y={-3000} width={6000} height={6000} fill="#060a1c" opacity={dark} /> : null}<Soft x={600} y={250} r={420} c="#ff9a3a" o={0.15 + 0.04 * Math.sin(t * 7)} /></g>;
    const Sc4b: React.FC = () => { const t = useTs();
      return <Platform t={t} kids={<g><Stove x={620} y={380} t={t} s={0.7} /><Hero x={240} y={30} flip look={LEW} seed={9} expr="focus" gaze={[0.8, 0.5]} handR={[160, -300]} handL={[-84, -250]} lean={10} />
        <Bench x={-300} y={20} /><g transform="translate(-470 -150) rotate(90) scale(0.42)"><Hero x={0} y={0} noShadow look={ASW} seed={7} expr="neutral" gaze={[-1, 0]} /></g>
        <Tag x={-300} y={-560} text="АСЯ СПИТ" a={w("ася") - 0.1} c="#ffc933" size={28} /><Tag x={620} y={-500} text="ПЕЧКА НА РЕЛЬСАХ" a={w("печку") - 0.4} b={w("ася") - 0.2} c="#ff9a3a" size={26} /></g>} />; };
    const Sc5: React.FC = () => { const t = useTs(), a = w("40"), v = t < a ? 41 : 40;
      return <Platform t={t} dark={0.35} kids={<g><Box2 /><Radio x={0} y={-160} s={1.2} on />
        <Hero x={-420} y={60} look={MEW} seed={2} expr="worry" gaze={[0.6, 0]} /><Hero x={-150} y={80} s={0.72} look={ASW} seed={7} expr="worry" gaze={[0.5, -0.1]} /><Hero x={380} y={60} flip look={LEW} seed={9} expr="think" gaze={[0.7, 0]} />
        <Big txt={`${v}%`} y={-760} size={170} c={t < a ? "#ff4d57" : "#7ff0c8"} />
        <Tag x={0} y={-1000} text="ПАДЕНИЕ ОСТАНОВИЛОСЬ" a={w("падение") - 0.1} c="#7ff0c8" size={28} /></g>} />; };
    const Box2: React.FC = () => <Bx x={-120} y={-160} w={240} h={160} c="#8a6a4a" r={4} sw={5} />;
    const Sc5b: React.FC = () => { const t = useTs();
      return <g><Orbit t={t} rr={1000} rr0={700} ang={0.3 + t * 0.03} sun={200} /><Tag x={360} y={-720} text="НОВАЯ ОРБИТА" a={w("орбиту") - 0.3} c="#7ff0ff" size={30} /><Tag x={360} y={-600} text="ХОЛОДНЕЕ НАВСЕГДА" a={w("холоднее", 1) - 0.1} c="#ffc933" size={26} /></g>; };
    const Sc6: React.FC = () => { const t = useTs(), gh = ease((t - w("строить") + 0.2) / 0.8);
      return <Yard t={t} d={80} sky="dim" fall={0.4} kids={<g><Sun x={500} y={-1150} r={34} t={t} pale />
        <g transform="translate(-720 0)"><Bx x={-200} y={-420} w={400} h={420} c="#7a3a2a" r={6} sw={6} /><Bx x={-140} y={-300} w={280} h={300} c="#1a1c22" r={4} sw={5} /><Ci x={0} y={-470} r={70} c="#c9302a" /><text x={0} y={-446} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={70} fill="#fff">М</text></g>
        {gh > 0 ? <g transform={`translate(640 0) scale(${gh})`} opacity={gh}><Pth d="M-220 0 L-220 -260 L0 -400 L220 -260 L220 0Z" c="#cfe8f0" /><Ln d="M0 -400 V0 M-220 -260 H220 M-110 -330 V0 M110 -330 V0" w={5} /><Pth d="M-160 0 Q-140 -60 -100 0Z" c="#5aa05a" sw={3} /><Pth d="M60 0 Q90 -70 130 0Z" c="#5aa05a" sw={3} /></g> : null}
        <Hero x={-260} y={170} look={MEW} seed={2} expr="think" gaze={[0.6, -0.5]} /><Hero x={0} y={190} s={0.72} look={ASW} seed={7} expr="worry" gaze={[-0.3, -0.4]} /><Hero x={260} y={170} flip look={LEW} seed={9} expr="focus" gaze={[0.4, -0.3]} />
        <Tag x={500} y={-900} text="СОЛНЦЕ КАК МОНЕТА" a={w("монета") - 0.2} b={w("можно", 1) - 0.2} c="#f4f0d8" size={26} px={500} py={-1150} /></g>} />; };
    return { hud: (t) => t < w("40") ? "ДЕНЬ 20 · ВЕС 41%" : "ДЕНЬ 21 · ВЕС 40%",
      beats: [[0, Sc0, "#8a929c", 0, -460, 0.6, 0.66], [p(1), Sc1, "#8a929c", -80, -440, 0.66, 0.72], [p(2), Sc2, "#1a2030", 0, -430, 0.66, 0.74], [w("солнце", 1) - 0.2, Sc2b, "#03040c", 0, -160, 0.56, 0.6],
        [p(3), Sc3, "#b4bcb0", 0, -440, 0.7, 0.78], [p(4), Sc4, "#3a3c48", -250, -400, 0.62, 0.66], [w("платформах") - 0.2, Sc4b, "#c8b890", 0, -330, 0.6, 0.66],
        [p(5), Sc5, "#c8b890", 0, -420, 0.66, 0.72], [w("земля", 2) - 0.2, Sc5b, "#03040c", 0, -160, 0.56, 0.6], [p(6), Sc6, "#5a6068", 0, -480, 0.6, 0.66]],
      rules: [[w("вот"), p(4), "УХОДИ В МЕТРО|ВОДА · СЕМЕНА · ТЁПЛЫЕ ВЕЩИ"]],
      choice: [["МЕТРО", "#7ff0ff", w("метро", 1)], ["ТЕПЛИЦЫ", "#ffc933", w("теплицы", 0)]],
      hits: [[w("20"), "pop", 0.3], [w("плюс"), "chime", 0.35], [w("снег"), "sting", 0.35], [w("гравитация"), "boom2", 0.5], [w("холоднее"), "down", 0.4], [w("воду"), "pop", 0.3], [w("семена"), "pop2", 0.3], [w("теплые"), "pop", 0.3],
        [w("10"), "thump", 0.35], [w("печку"), "thud", 0.35], [w("падение"), "stamp", 0.4], [w("40"), "boom2", 0.45], [w("орбиту"), "chime", 0.35], [w("монета"), "sting", 0.35], [w("метро", 1), "pop", 0.35], [w("теплицы", 0), "pop2", 0.35]],
      real: [[p(1), "blizzard", 0.12], [p(2), "radio_squelch", 0.25], [p(4), "dishes_crowd", 0.1], [w("платформах"), "stove_fire", 0.15], [w("радио", 1), "radio_squelch", 0.25], [p(6), "steppe_wind", 0.14]] };
  } });
