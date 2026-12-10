// «Обмен телами», серии 2–3 (epot2, epot3).
import React from "react";
import w2 from "./epot2/words.json"; import p2 from "./epot2/paras.json";
import w3 from "./epot3/words.json"; import p3 from "./epot3/paras.json";
import { hash, lerp, ease, fontFamily } from "./lib";
import { Tag } from "./HShell";
import { O, Bx, Ln, Pth, Ci, Soft, Smartphone, Bricks, Mug } from "./hd";
import { Hero, Look } from "./hero";
import { useTs, cl01 } from "./nser";
import { Kitchen, KitTable, Landing2, Dim } from "./vkit";
import { Sky, Dog } from "./lmoon";
import { Tv } from "./v4b";
import { mkEp, Bg } from "./v4kit";
import { CR, rv } from "./v4m";
import { ST, STD, TY, GR, ACCT, tk, Blister, Quay, Bub, Room, Sign } from "./v4t";

export const COP: Look = { skin: "#c98a5a", hair: "short", hairC: "#222", top: "#2a3a6a", jacket: true, pants: "#2a3a6a", shoes: "#1a1a1e", hat: "police", hatC: "#2a3a6a", stubble: true };
export const PRIS: Look = { skin: "#e0b08a", hair: "short", hairC: "#333", top: "#e07a2a", pants: "#e07a2a", shoes: "#e8e8e8", stubble: true };
const GUARD: Look = { skin: "#d9a07a", hair: "short", hairC: "#2a2a2a", top: "#5a6a5a", jacket: true, pants: "#4a5a4a", shoes: "#1a1a1e", hat: "cap", hatC: "#4a5a4a" };
const WIFE: Look = { skin: "#efc6a6", hair: "bun", hairC: "#6a4a2a", top: "#7a5a8a", pants: "#3a3440", shoes: "#4a3a2a" };
const BOY: Look = { skin: "#f0c8a8", hair: "short", hairC: "#4a3020", top: "#2a3a6a", jacket: true, pants: "#2a3a5a", shoes: "#1a1a1e" };
const PRES: Look = { skin: "#e6b892", hair: "short", hairC: "#9a9690", top: "#24282f", jacket: true, pants: "#24282f", shoes: "#111", scarf: "#a8303a" };
export const TYP: Look = { ...TY, skin: "#f6e2d2" };
// сигарета в пальцах (координаты руки)
const Cig: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g transform={`translate(${x} ${y}) rotate(-30)`}><rect x={-5} y={-46} width={10} height={46} fill="#f4f4f0" stroke={O} strokeWidth={2.5} /><rect x={-5} y={-52} width={10} height={9} fill="#ff7a3a" stroke={O} strokeWidth={2} />{[0, 1].map((i) => { const q = (t * 0.7 + i * 0.5) % 1; return <circle key={i} cx={Math.sin(q * 6 + i) * 10} cy={-60 - q * 90} r={8 + q * 14} fill="#e8e8ec" opacity={0.5 * (1 - q)} />; })}</g>;
// решётка камеры
const Bars: React.FC<{ x: number; w: number; h: number }> = ({ x, w, h }) => <g>{Array.from({ length: Math.round(w / 80) + 1 }, (_, i) => <g key={i}><Ln d={`M${x + i * 80} ${-h} V0`} w={24} /><Ln d={`M${x + i * 80} ${-h} V0`} w={14} c="#8a8f98" /></g>)}<Bx x={x - 12} y={-h - 20} w={w + 24} h={30} c="#6a6f78" r={3} sw={5} /><Bx x={x - 12} y={-h * 0.52} w={w + 24} h={22} c="#6a6f78" r={3} sw={4} /></g>;
// замок: q — знак вопроса, open — дужка поднята
const Lock: React.FC<{ x: number; y: number; q: number; open: number }> = ({ x, y, q, open }) => <g transform={`translate(${x} ${y})`}>{open > 0 ? <Soft x={0} y={0} r={420} c="#7ff09a" o={0.35 * open} /> : null}
  <path d={`M-110 ${-120 - open * 90} V${-210 - open * 90} A110 110 0 0 1 110 ${-210 - open * 90} V${-120 - open * 30}`} fill="none" stroke={O} strokeWidth={56} strokeLinecap="round" /><path d={`M-110 ${-120 - open * 90} V${-210 - open * 90} A110 110 0 0 1 110 ${-210 - open * 90} V${-120 - open * 30}`} fill="none" stroke="#b9bfc6" strokeWidth={40} strokeLinecap="round" />
  <Bx x={-200} y={-130} w={400} h={330} c="#e0b030" r={36} sw={7} />{q > 0 ? <text y={130} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={260} fill={O} opacity={q}>?</text> : <g><Ci x={0} y={20} r={40} c={O} /><Pth d="M-22 40 L22 40 L34 140 L-34 140Z" c={O} /></g>}</g>;
// лента сообщений «#ищусебя» (экран 304×624)
const Feed: React.FC<{ t: number; a: number; mine: number }> = ({ t, a, mine }) => { const sc = Math.min(260, Math.max(0, t - a) * 26);
  const posts: [string, string, string][] = [["Я в теле рыжей женщины", "в Перу. Моё тело — мужчина,", "Казань, родинка на щеке"], ["Ищу маму. Она проснулась", "в теле водителя автобуса", "Пишите в личку"], ["Я в Норвегии, тело в Индии", "Кто во мне — не ешьте", "орехи, аллергия!"], ["Моё тело — бабушка, Лиссабон", "Внутри мой муж?", "Ответь!!!"]];
  return <g><rect width={304} height={624} fill="#eef1f6" />
    <g transform={`translate(0 ${-sc})`}>{mine > 0 ? <g opacity={mine}><rect x={12} y={84} width={280} height={116} rx={14} fill="#fff6d8" stroke="#e0b030" strokeWidth={3} /><Ci x={40} y={112} r={16} c="#c9c5bc" sw={2} /><text x={64} y={118} fontFamily={fontFamily} fontWeight={800} fontSize={15} fill={O}>Ищу себя. Парень,</text><text x={24} y={150} fontFamily={fontFamily} fontWeight={700} fontSize={15} fill={O}>зелёная толстовка</text><text x={24} y={176} fontFamily={fontFamily} fontWeight={600} fontSize={13} fill="#8a8f98">0 ответов</text></g> : null}
      {posts.map(([l1, l2, l3], i) => { const y = 84 + (mine > 0 ? 130 : 0) + i * 136; return <g key={i}><rect x={12} y={y} width={280} height={124} rx={14} fill="#fff" stroke="#d0d6e0" strokeWidth={2} /><Ci x={40} y={y + 28} r={16} c={["#e07a5a", "#6a9ad6", "#7ac08a", "#c09ad6"][i]} sw={2} /><text x={64} y={y + 34} fontFamily={fontFamily} fontWeight={800} fontSize={14} fill={O}>{l1}</text><text x={24} y={y + 66} fontFamily={fontFamily} fontWeight={600} fontSize={14} fill={O}>{l2}</text><text x={24} y={y + 92} fontFamily={fontFamily} fontWeight={600} fontSize={14} fill={O}>{l3}</text></g>; })}</g><rect width={304} height={74} fill="#2a6ad6" /><text x={152} y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={26} fill="#fff">#ищусебя</text></g>; };
// твоя страница: фото на балконе, подпись
const Profile: React.FC<{ t: number }> = () => <g><rect width={304} height={624} fill="#fff" /><rect width={304} height={64} fill="#f4f6fa" /><Ci x={40} y={32} r={20} c="#3f7a66" sw={2} /><text x={72} y={40} fontFamily={fontFamily} fontWeight={800} fontSize={18} fill={O}>моя страница</text>
  <clipPath id="pfph"><rect x={0} y={74} width={304} height={330} /></clipPath><g clipPath="url(#pfph)"><rect x={0} y={74} width={304} height={330} fill="#f2c8a0" /><circle cx={240} cy={130} r={30} fill="#ffe8a0" /><rect x={0} y={300} width={304} height={110} fill="#8a8f98" />
    <Hero x={140} y={420} s={0.5} look={TY} seed={2} expr="relief" gaze={[0, 0]} handR={[70, -330]} handL={[-84, -250]}><Mug x={86} y={-318} c="#4c8dff" steam /></Hero>
    {Array.from({ length: 9 }, (_, i) => <Ln key={i} d={`M${i * 38} 310 V404`} w={6} />)}<Ln d="M0 312 H304" w={8} /></g>
  <text x={18} y={440} fontFamily={fontFamily} fontWeight={900} fontSize={22} fill="#e0303a">♥ 214</text><text x={18} y={478} fontFamily={fontFamily} fontWeight={800} fontSize={24} fill={O}>Новая жизнь</text><text x={18} y={510} fontFamily={fontFamily} fontWeight={600} fontSize={15} fill="#8a8f98">только что</text></g>;
// новости на телефоне: учёная у доски
const News: React.FC<{ t: number }> = ({ t }) => <g><rect width={304} height={624} fill="#14171f" /><rect x={0} y={60} width={304} height={260} fill="#c8d8e4" /><Bx x={20} y={84} w={200} h={130} c="#f4f6f8" r={4} sw={3} /><path d="M40 190 Q80 110 120 160 T200 120" fill="none" stroke="#2a6ad6" strokeWidth={4} />
  <Hero x={236} y={316} s={0.36} look={{ skin: "#f0c8a8", hair: "long", hairC: "#3a2a1c", top: "#f4f6f8", pants: "#4a5a6a", shoes: "#2a2622", glasses: true }} seed={3} expr="focus" talk={tk(t, 9)} gaze={[-0.5, 0]} />
  <rect x={0} y={320} width={304} height={60} fill="#c9302a" /><text x={152} y={358} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={22} fill="#fff">СРОЧНО · УЧЁНЫЕ</text>
  <text x={18} y={420} fontFamily={fontFamily} fontWeight={800} fontSize={20} fill="#fff">Когда это случится</text><text x={18} y={450} fontFamily={fontFamily} fontWeight={800} fontSize={20} fill="#fff">снова: прямой эфир</text></g>;

export const T2 = mkEp({ words: w2, paras: p2, voice: "epot2/voice.wav", part: 2, series: "ОБМЕН ТЕЛАМИ", acc: ACCT,
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs(), g = cl01((t - w("полицейской") + 0.1) / 0.8); return <Quay kids={<g><Hero x={0} y={150} s={1.15} look={COP} seed={3} expr="smirk" gaze={[0.2, 0]} handR={[110, -420]} handL={[-84, -250]}><Cig x={124} y={-444} t={t} /></Hero>
      {g > 0 ? <g opacity={0.42 * g} transform="translate(46 -24)"><Hero x={0} y={150} s={1.15} noShadow look={PRIS} seed={5} expr="smirk" gaze={[0.3, 0]} /></g> : null}
      <Tag x={0} y={-760} text="КТО ВНУТРИ?" a={w("кто") - 0.1} c="#ff4d57" fg="#fff" size={32} /></g>} />; };
    const Sc1a: React.FC = () => { const t = useTs(), k = cl01((t - p(1)) / 6); return <Quay kids={<g><Hero x={lerp(-1000, -380, k)} y={70} s={0.82} look={STD} seed={4} walk={1} lean={3} expr="worry" gaze={[0.6, 0]} /><Hero x={lerp(-1180, -560, k)} y={90} s={0.52} look={GR} seed={11} walk={1} expr="focus" gaze={[0.7, -0.2]} />
      <Hero x={220} y={150} s={1.05} look={COP} seed={3} expr="smirk" talk={tk(t, 7)} gaze={[0.7, 0]} handR={[190, -340]} handL={[-84, -250]}><Cig x={204} y={-360} t={t} /></Hero><Hero x={560} y={140} s={1.0} flip look={CR(2)} seed={6} expr="relief" gaze={[0.6, 0]} handR={[170, -360]} /></g>} />; };
    const Sc1b: React.FC = () => { const t = useTs(), k = cl01((t - w("вчера")) / 5); return <g><Bricks x={-1600} y={-1500} w={3200} h={1500} c="#6a6e76" /><rect x={-1600} y={0} width={3200} height={700} fill="#4a4c52" /><Ln d="M-1600 0 H1600" w={6} />
      <rect x={60} y={-860} width={700} height={860} fill="#2a2c32" /><Bx x={200} y={-280} w={360} h={70} c="#8a7a6a" r={4} sw={4} />
      <Hero x={400} y={40} s={1.05} look={PRIS} seed={5} expr="shock" talk={tk(t, 12)} gaze={[-0.6, 0]} handL={[-90, -470]} handR={[90, -480]} /><Bars x={80} w={660} h={860} />
      <Hero x={lerp(-260, -820, k)} y={120} s={1.05} look={GUARD} seed={8} walk={1} flip expr="smirk" gaze={[0.6, 0]} handR={[120, -260]}><g transform="translate(130 -250)"><circle r={22} fill="none" stroke={O} strokeWidth={7} /><circle r={22} fill="none" stroke="#d9c38a" strokeWidth={3} /><Ln d="M10 18 L30 70 M30 54 l12 -6 M26 64 l12 -6" w={6} /></g></Hero>
      <Bub x={420} y={-820} text="Я ОХРАННИК!" a={w("охрана") - 0.1} tx={-20} ty={130} size={46} /><Tag x={0} y={-1060} text="ТЮРЬМЫ ОТКРЫЛИСЬ ИЗНУТРИ" a={w("тюрьмы") - 0.1} c="#ff4d57" fg="#fff" size={26} /></g>; };
    const Sc2a: React.FC = () => { const t = useTs(); return <Tv id="o2a" banner="ПРЕЗИДЕНТ НАЙДЕН В ДЕРЕВНЕ" kids={<g><rect x={-600} y={-440} width={1200} height={820} fill="#9ad0ee" /><path d="M-600 60 Q-300 -80 0 20 T600 -20 V400 H-600Z" fill="#7ab05a" stroke={O} strokeWidth={5} />
      {[-430, 300].map((x, i) => <g key={x}><Bx x={x} y={-150} w={190} h={150} c={i ? "#c9a070" : "#e0c8a0"} r={2} sw={5} /><Pth d={`M${x - 20} -150 L${x + 95} -240 L${x + 210} -150Z`} c="#8a4a2a" /><rect x={x + 70} y={-100} width={50} height={60} fill="#3a4658" stroke={O} strokeWidth={4} /></g>)}
      <Hero x={-40} y={300} s={0.6} look={BOY} seed={12} expr="sad" talk={tk(t, 8)} gaze={[0.4, -0.2]} handR={[100, -480]} handL={[-84, -250]}>{[-1, 1].map((d) => { const q = (t * 0.9 + (d > 0 ? 0.4 : 0)) % 1; return <path key={d} d={`M${d * 34} ${-506 + q * 110} q-8 14 0 22 q8 -8 0 -22Z`} fill="#9fd6ff" stroke={O} strokeWidth={2.5} opacity={1 - q} />; })}</Hero>
      <Bub x={250} y={-200} text="ДАЙТЕ|ПОЗВОНИТЬ!" a={w("требует") - 0.1} tx={-150} ty={110} size={40} /></g>} />; };
    const Sc2b: React.FC = () => { const t = useTs(); return <Tv id="o2b" banner="В ЕГО ТЕЛЕ — ПАСТУХ" kids={<g><rect x={-600} y={-440} width={1200} height={820} fill="#6a4a32" />{Array.from({ length: 8 }, (_, i) => <Ln key={i} d={`M${-600 + i * 160} -440 V400`} w={4} c="#5a3e2a" />)}<Bx x={-90} y={-400} w={180} h={150} c="#c9a227" r={8} sw={5} />
      <Hero x={0} y={200} s={0.78} sit look={PRES} seed={13} expr="worry" gaze={[0.5, 0.5]} handL={[-110, -300]} handR={[110, -300]} />
      <Bx x={-520} y={70} w={1040} h={320} c="#4a3020" r={6} sw={6} /><Bx x={-540} y={50} w={1080} h={34} c="#5a3a26" r={4} sw={5} />
      {[-380, -180, 200, 400].map((x, i) => <g key={x} transform={`translate(${x} 50)`}><Pth d="M-56 0 L-46 -40 L46 -40 L56 0Z" c={["#2a2a2e", "#c9302a", "#e8e4d8", "#2a2a2e"][i]} /><path d="M-50 -46 Q0 -80 50 -46" fill="none" stroke={O} strokeWidth={14} strokeLinecap="round" /></g>)}</g>} />; };
    const Sc2c: React.FC = () => { const t = useTs(); return <g><Bg c="#1c2030" /><Soft x={-280} y={-300} r={420} c="#7ff0ff" o={0.12} /><Soft x={280} y={-300} r={420} c="#ffc933" o={0.12} />
      <Hero x={-280} y={120} s={0.66} look={{ ...BOY, top: "#4a5a3a", pants: "#4a5a3a", hat: "police", hatC: "#4a5a3a" }} seed={12} expr="shock" gaze={[0.3, -0.2]} handR={[100, -470]} handL={[-84, -250]} />
      <Hero x={280} y={120} s={1.0} look={{ skin: "#e6c8ae", hair: "short", hairC: "#d8d6d0", top: "#1e2a44", jacket: true, pants: "#1e2a44", shoes: "#111", hat: "police", hatC: "#1e2a44", old: true, beard: true }} seed={14} expr="worry" gaze={[-0.4, 0]} />
      <Tag x={-280} y={-420} text="ГЕНЕРАЛ" a={w("генералы") - 0.1} c="#7ff0ff" size={28} /><Tag x={280} y={-660} text="ПИЛОТ" a={w("пилоты") - 0.1} c="#ffc933" size={28} />
      <Tag x={0} y={-900} text="КТО УПРАВЛЯЕТ МИРОМ?" a={w("никто") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Sc3: React.FC = () => { const t = useTs(); return <g><Bg c="#1c2030" /><Lock x={0} y={-330} q={t > w("вопрос") - 0.1 && t < w("узнают") ? 1 : 0} open={ease((t - w("узнают") + 0.1) / 0.6)} />
      <Hero x={-360} y={300} s={0.95} look={STD} seed={4} lean={3} expr="focus" gaze={[0.6, -0.6]} /><Hero x={360} y={300} s={0.6} look={GR} seed={11} expr="smirk" gaze={[-0.6, -0.8]} /></g>; };
    const Girl: React.FC<{ t: number; talk: boolean }> = ({ t, talk }) => <Quay kids={<Hero x={0} y={150} s={0.9} look={GR} seed={11} expr={talk ? "focus" : "worry"} talk={talk ? tk(t, 8) : 0} gaze={[-0.4, 0]} handR={[96, -500]} hold="phone" handL={[-84, -250]} />} />;
    const Sc4a: React.FC = () => { const t = useTs(); return <Girl t={t} talk={t < w("слышит") - 0.3} />; };
    const Wife: React.FC<{ t: number; down: number; cry: number }> = ({ t, down, cry }) => <Kitchen night={false} kids={<g><KitTable x={-80} w={760} /><Hero x={-60} y={80} s={1.05} look={WIFE} seed={15} expr={cry > 0 ? "sad" : down > 0 ? "focus" : "worry"} gaze={[0.3, 0.1]} handR={down > 0 ? [150, -240] : [96, -500]} hold={down > 0 ? "none" : "phone"} handL={[-84, -250]}>
      {cry > 0 ? [-1, 1].map((d) => { const q = (t * 0.9 + (d > 0 ? 0.4 : 0)) % 1; return <path key={d} d={`M${d * 34} ${-506 + q * 110} q-8 14 0 22 q8 -8 0 -22Z`} fill="#9fd6ff" stroke={O} strokeWidth={2.5} opacity={(1 - q) * cry} />; }) : null}</Hero>
      {down > 0 ? <g transform="translate(130 -282) rotate(90)"><rect x={-22} y={-42} width={44} height={84} rx={8} fill="#15171c" stroke={O} strokeWidth={3} /></g> : null}</g>} />;
    const Sc4b: React.FC = () => { const t = useTs(); return <Wife t={t} down={t > w("бросает") ? 1 : 0} cry={0} />; };
    const Sc4c: React.FC = () => { const t = useTs(); return <g><Girl t={t} talk={t < w("тишина") - 0.3} /><Bub x={-60} y={-640} text="КАК ЗВАЛИ НАШУ|ПЕРВУЮ СОБАКУ?" a={w("как") - 0.1} b={w("пират") - 0.2} tx={60} ty={150} size={40} />
      {t > w("пират") - 0.15 ? <g transform={`translate(-60 -620) scale(${0.7 + 0.3 * ease((t - w("пират") + 0.15) / 0.3)})`}><circle r={230} fill="#fff" stroke={O} strokeWidth={6} /><Dog x={0} y={90} s={1.1} t={t} /><text y={-150} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={54} fill={O}>ПИРАТ</text></g> : null}</g>; };
    const Sc4d: React.FC = () => { const t = useTs(); return <Wife t={t} down={0} cry={cl01((t - w("плачет", 1) + 0.2) / 0.5)} />; };
    const Sc5: React.FC = () => { const t = useTs(); return <g><Bg c="#22262e" /><Soft x={0} y={-60} r={600} c="#9fc6ff" o={0.14} /><Smartphone x={0} y={-60} s={1.3}><Feed t={t} a={p(5) + 0.5} mine={cl01((t - w("пишешь") + 0.2) / 0.4)} /></Smartphone>
      <Tag x={0} y={-560} text="МИЛЛИОНЫ СООБЩЕНИЙ" a={w("миллионы") - 0.1} b={w("пишешь") - 0.2} c="#ffc933" size={30} /><Tag x={0} y={-560} text="НИКТО НЕ ОТВЕЧАЕТ" a={w("никто", 1) - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Sc6: React.FC = () => { const t = useTs(), full = t > w("глотаешь") + 0.2 ? 5 : 6; return <g><Bg c="#6a4a32" />{Array.from({ length: 9 }, (_, i) => <Ln key={i} d={`M-1200 ${-900 + i * 230} Q0 ${-880 + i * 230} 1200 ${-900 + i * 230}`} w={4} c="#5a3e2a" />)}<Soft x={0} y={-100} r={700} c="#ffe0b0" o={0.18} />
      <Blister x={0} y={-80} s={1.6} full={full} rot={-4} /><g transform="translate(320 -240)"><path d="M-70 -200 L70 -200 L56 60 L-56 60Z" fill="#cfe8f4" opacity={0.6} stroke={O} strokeWidth={5} /><path d="M-62 -80 L62 -80 L56 60 L-56 60Z" fill="#9fd0ee" opacity={0.7} /></g>
      <Tag x={0} y={-400} text={`ТАБЛЕТОК: ${full}`} a={w("пачке") - 0.1} c="#ff4d57" fg="#fff" size={34} /></g>; };
    const Sc7a: React.FC = () => { const t = useTs(); return <Room t={t} mode="night" night={1} kids={<g><Hero x={60} y={90} s={1.1} look={STD} seed={4} lean={4} expr="worry" gaze={[0.3, 0.6]} handR={[60, -360]} hold="phone" handL={[-60, -330]} /></g>} front={<Soft x={110} y={-430} r={260} c="#9fc6ff" o={0.35} />} />; };
    const Sc7b: React.FC = () => { const t = useTs(); return <g><Bg c="#14161d" /><Soft x={0} y={-60} r={600} c="#9fc6ff" o={0.16} /><Smartphone x={0} y={-60} s={1.3}><Profile t={t} /></Smartphone>
      <Tag x={0} y={-560} text="ТЫ ТАК НЕ УЛЫБАЛСЯ" a={w("улыбался") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    return { hud: (t) => t < w("глотаешь") + 0.2 ? "ДЕНЬ 2 · ТАБЛЕТОК 6" : "ДЕНЬ 2 · ТАБЛЕТОК 5",
      beats: [[0, Sc0, "#a8d4ee", 0, -500, 0.82, 0.92], [p(1), Sc1a, "#a8d4ee", -100, -420, 0.66, 0.72], [w("вчера") - 0.2, Sc1b, "#6a6e76", -80, -480, 0.66, 0.74],
        [p(2), Sc2a, "#10121a", 0, -20, 0.84, 0.92], [w("пастух") - 0.3, Sc2b, "#10121a", 0, -20, 0.84, 0.9], [w("генералы") - 0.2, Sc2c, "#1c2030", 0, -360, 0.7, 0.78],
        [p(3), Sc3, "#1c2030", 0, -200, 0.72, 0.8], [p(4), Sc4a, "#a8d4ee", 0, -330, 1.1, 1.2], [w("слышит") - 0.2, Sc4b, "#c9b48a", -60, -440, 0.95, 1.05], [w("снова") - 0.2, Sc4c, "#a8d4ee", -20, -420, 0.82, 0.9], [w("тишина") - 0.2, Sc4d, "#c9b48a", -60, -460, 1.0, 1.12],
        [p(5), Sc5, "#22262e", 0, -60, 1, 1.08], [p(6), Sc6, "#6a4a32", 0, -160, 0.9, 1.0], [p(7), Sc7a, "#2a2430", 60, -520, 0.9, 1.0], [w("фотография") - 0.2, Sc7b, "#14161d", 0, -60, 1, 1.1]],
      rules: [[w("вот"), p(4), "НЕ ВЕРЬ ЛИЦУ|ВЕРЬ СЛОВАМ"]],
      hits: [[w("кто"), "sting", 0.35], [w("хохочет"), "pop", 0.3], [w("тюрьмы"), "boom2", 0.45], [w("телевизор"), "static", 0.3], [w("пастух"), "sting", 0.35], [w("никто"), "boom2", 0.4], [w("вопрос"), "pop", 0.35], [w("узнают"), "chime", 0.4], [w("бросает"), "thud", 0.4], [w("пират"), "chime", 0.45], [w("плачет", 1), "down", 0.3], [w("миллионы"), "notify", 0.35], [w("глотаешь"), "pop2", 0.4], [w("фотография"), "notify", 0.4], [w("улыбался"), "sting", 0.45]],
      real: [[p(1), "dishes_crowd", 0.08], [w("тишина"), "heartbeat", 0.2]] };
  } });

// машина анфас: водитель справа (старик), Гриша еле видна над торпедой
const CarFront: React.FC<{ t: number; heart: number }> = ({ t, heart }) => { const sh = Math.sin(t * 9) * 5 + (Math.sin(t * 2.3) > 0.92 ? Math.sin(t * 40) * 10 : 0);
  return <g><Sky id="o3c" c1="#8ac0e8" c2="#e8f2f6" stars={0} /><path d="M-1600 -560 Q-900 -760 -300 -600 T900 -640 T1600 -580 V400 H-1600Z" fill="#8ab06a" stroke={O} strokeWidth={5} /><Pth d="M-120 -600 L120 -600 L1300 600 L-1300 600Z" c="#5a5c64" /><Ln d="M0 -590 L0 600" w={10} c="#e8e4d4" o={0.6} />
    <g transform={`translate(0 ${sh})`}><Pth d="M-640 -160 L-560 -720 Q0 -780 560 -720 L640 -160Z" c="#c9302a" />
      <clipPath id="o3w"><path d="M-500 -690 Q0 -740 500 -690 L560 -300 L-560 -300Z" /></clipPath>
      <g clipPath="url(#o3w)"><rect x={-600} y={-760} width={1200} height={480} fill="#2a2e38" /><Bx x={60} y={-640} w={320} h={360} c="#3a3e48" r={30} sw={4} /><Bx x={-420} y={-640} w={320} h={360} c="#3a3e48" r={30} sw={4} />
        <Hero x={230} y={-10} s={0.78} look={STD} seed={4} expr={heart > 0 ? "worry" : "focus"} gaze={[0, 0]} handL={[-110, -420]} handR={[110, -420]} /><Hero x={-260} y={-150} s={0.5} look={GR} seed={11} expr="focus" gaze={[0.6, -0.2]} handR={[160, -520]} />
        <path d="M-500 -690 L-360 -300 M500 -690 L360 -300" stroke="#fff" strokeWidth={14} opacity={0.12} /></g>
      <path d="M-500 -690 Q0 -740 500 -690 L560 -300 L-560 -300Z" fill="none" stroke={O} strokeWidth={8} /><ellipse cx={230} cy={-330} rx={120} ry={34} fill="none" stroke={O} strokeWidth={20} /><ellipse cx={230} cy={-330} rx={120} ry={34} fill="none" stroke="#2a2a2e" strokeWidth={10} />
      <Bx x={-600} y={-300} w={1200} h={70} c="#3a3a40" r={10} sw={6} /><Pth d="M-660 -230 L660 -230 L700 -40 L-700 -40Z" c="#c9302a" /><Ln d="M-300 -200 Q0 -170 300 -200" w={4} c="#8a1e1a" />
      {[-470, 470].map((x) => <g key={x}><Bx x={x - 110} y={-160} w={220} h={70} c="#fff2c0" r={30} sw={5} /></g>)}<Bx x={-200} y={-150} w={400} h={60} c="#2a2a2e" r={8} sw={5} /><Bx x={-720} y={-60} w={1440} h={70} c="#3a3a40" r={20} sw={6} />
      {[-560, 560].map((x) => <Bx key={x} x={x - 80} y={-10} w={160} h={110} c="#1e2028" r={20} sw={5} />)}
      {heart > 0 ? <g transform={`translate(230 -860) scale(${(0.9 + 0.12 * Math.abs(Math.sin(t * 7))) * heart})`}><path d="M0 60 C-90 0 -80 -80 -20 -70 L0 -50 L20 -70 C80 -80 90 0 0 60Z" fill="#e0303a" stroke={O} strokeWidth={6} /><path d="M-6 -48 L8 -10 L-8 10 L6 40" fill="none" stroke={O} strokeWidth={5} /></g> : null}</g></g>; };
// карта пути: старт у моря внизу слева, дом вверху справа
const RouteMap: React.FC<{ t: number; k: number; a: [number, number, number] }> = ({ t, k, a }) => <g><Bg c="#3a7ab0" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-1200 + hash(i) * 2000} ${-1000 + hash(i * 3) * 1800} q30 -14 60 0 t60 0`} fill="none" stroke="#5a9ad0" strokeWidth={5} />)}
  <Pth d="M-1200 300 Q-700 160 -500 360 Q-420 500 -620 700 L-1200 700Z" c="#d8c890" /><Pth d="M-200 -200 Q100 -320 300 -160 Q420 -60 260 40 Q60 120 -100 40 Q-260 -60 -200 -200Z" c="#c8d890" /><Pth d="M400 -1200 L1200 -1200 L1200 -420 Q900 -300 700 -480 Q520 -640 640 -800 Q520 -1000 400 -1200Z" c="#a8c880" />
  <path d="M330 -320 Q420 -380 520 -340 Q620 -300 700 -380" fill="none" stroke="#ff4d57" strokeWidth={10} strokeDasharray="26 18" />
  <path d="M-700 420 Q-420 200 -180 -40 Q40 -200 400 -340 Q700 -460 860 -760" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeDasharray="1 34" opacity={0.95} />
  <path d="M-700 420 Q-420 200 -180 -40 Q40 -200 400 -340 Q700 -460 860 -760" fill="none" stroke="#ffc933" strokeWidth={14} strokeLinecap="round" {...rv(k)} />
  <Ci x={-700} y={420} r={24} c="#fff" sw={5} /><g transform="translate(860 -760)"><Pth d="M-50 0 L-50 -70 L0 -110 L50 -70 L50 0Z" c="#ffc933" /></g>
  {[[-430, 210], [120, -230]].map(([x, y], i) => t > a[1] - 0.1 + i * 0.3 ? <g key={i} transform={`translate(${x} ${y})`}><Pth d="M-70 0 L70 0 L50 34 L-50 34Z" c="#f4f4f0" /><Bx x={-30} y={-34} w={60} h={34} c="#c9302a" r={4} sw={4} /></g> : null)}
  <Tag x={-700} y={560} text="3 ДНЯ" a={a[0]} c="#ffc933" size={30} /><Tag x={-150} y={180} text="2 ПАРОМА" a={a[1]} c="#fff" size={30} /><Tag x={560} y={-200} text="1 ГРАНИЦА" a={a[2]} c="#ff4d57" fg="#fff" size={30} /></g>;

export const T3 = mkEp({ words: w3, paras: p3, voice: "epot3/voice.wav", part: 3, series: "ОБМЕН ТЕЛАМИ", acc: ACCT,
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs(), k = ease((t - 0.4) / 2); return <Landing2 x={300} num="47" door={1} kids={<g><Hero x={360} y={20} s={1.05} look={TY} seed={2} lean={-6 * k} expr="shock" gaze={[-0.7, 0]} handL={[-150, -360]} handR={[84, -250]} />
      <Hero x={-260} y={60} s={1.05} look={STD} seed={4} lean={4} expr="worry" gaze={[0.8, 0]} handR={[lerp(120, 200, k), -340]} handL={[-84, -250]} />
      <Tag x={360} y={-900} text="ОН ТОЖЕ БОИТСЯ" a={w("боится") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>} />; };
    const Sc1a: React.FC = () => { const t = useTs(); return <RouteMap t={t} k={cl01((t - p(1)) / (w("гриша") - p(1)))} a={[w("три") - 0.1, w("парома") - 0.1, w("граница") - 0.1]} />; };
    const Sc1b: React.FC = () => { const t = useTs(); return <g><CarFront t={t} heart={cl01((t - w("колет") + 0.1) / 0.3)} /><Tag x={-260} y={-860} text="НЕ ДОСТАЁТ ДО ПЕДАЛЕЙ" a={w("достает") - 0.1} b={w("колет") - 0.3} c="#ffc933" size={26} />
      <Tag x={230} y={-1010} text="ТАБЛЕТОК: 2" a={w("пачке") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Sc2a: React.FC = () => { const t = useTs(), op = ease((t - w("открываешь") + 0.2) / 0.6), pale = t > w("бледнеет") - 0.2;
      return <Landing2 x={300} num="47" door={op} kids={<g><Ci x={-50} y={-470} r={16} c="#e8e4d4" sw={4} /><Ci x={-50} y={-470} r={7} c="#c9302a" sw={2} />
        {op > 0.3 ? <Hero x={360} y={20} s={1.05} look={pale ? TYP : TY} seed={2} expr={pale ? "shock" : "neutral"} gaze={[-0.7, 0.1]} /> : null}
        <Hero x={-300} y={60} s={1.05} look={STD} seed={4} lean={4} expr={op > 0.3 ? "shock" : "worry"} gaze={[0.8, 0]} handR={t < w("открываешь") ? [234, -506] : [84, -250]} handL={[-84, -250]} />
        <Tag x={360} y={-860} text="ЭТО ТЫ" a={w("открываешь") + 0.3} b={w("стоит") - 0.2} c="#ff4d57" fg="#fff" size={30} /><Tag x={360} y={-860} text="КАК ХОЗЯИН" a={w("хозяин") - 0.1} c="#ffc933" size={30} /></g>} />; };
    const Sc3: React.FC = () => { const t = useTs(), tl = t > w("отвечаешь") - 0.1 && t < w("молчит") - 0.2, nod = t > w("кивает") - 0.1;
      return <Landing2 x={300} num="47" door={1} kids={<g><Hero x={360} y={20} s={1.05} look={TY} seed={2} expr={nod ? "sad" : "focus"} talk={t < w("отвечаешь") - 0.2 ? tk(t, 9) : 0} gaze={nod ? [-0.4, 0.8] : [-0.7, 0]} />
        <Hero x={-300} y={60} s={1.05} look={STD} seed={4} lean={4} expr="focus" talk={tl ? tk(t, 10) : 0} gaze={[0.8, 0]} handL={[-84, -250]} handR={tl ? [170, -380] : [84, -250]} />
        <Bub x={420} y={-820} text="Я ВАС НЕ ЗНАЮ" a={w("знаю") - 0.2} b={w("отвечаешь") - 0.1} tx={-40} ty={130} size={42} />
        {[["ШРАМ ПОД КОЛЕНОМ", w("шрам")], ["ВЕЛОСИПЕД", w("велосипеда")], ["СОБАКА ТУЗИК", w("тузик")]].map(([s, a], i) => <Tag key={i} x={-260} y={-1000 + i * 110} text={s as string} a={(a as number) - 0.1} b={w("молчит") + 1.2} c="#ffc933" size={26} />)}</g>} />; };
    const Sc4: React.FC = () => { const t = useTs(), up = t > w("взбежал") - 0.2; return <Landing2 x={300} num="47" door={1} kids={<g><Hero x={360} y={20} s={1.05} look={TY} seed={2} expr={up ? "relief" : "smirk"} talk={tk(t, 9)} gaze={[-0.7, 0]} handL={up ? [-150, -520] : [-84, -250]} handR={up ? [150, -520] : [84, -250]} />
      <Hero x={-300} y={60} s={1.05} look={STD} seed={4} lean={4} expr="shock" gaze={[0.8, 0]} />
      <Bub x={460} y={-860} text="Я ЕГО|НЕ ОТДАМ" a={w("отдам") - 0.3} b={w("хорошо") + 0.6} tx={-60} ty={140} size={44} /><Tag x={360} y={-880} text="ВПЕРВЫЕ ЗА МНОГО ЛЕТ" a={w("впервые") - 0.1} c="#ffc933" size={26} /></g>} />; };
    const Sc5: React.FC = () => { const t = useTs(), br = cl01((t - w("синяк") + 0.1) / 0.4), calm = t > w("уговорить") - 0.3; return <g><Bg c="#1c2030" />
      <Hero x={240} y={250} s={1.0} look={TY} seed={2} expr="sad" gaze={[-0.6, 0]}>{br > 0 ? <g opacity={br}><ellipse cx={-46} cy={-500} rx={26} ry={20} fill="#7a4a9a" opacity={0.75} /><path d="M-20 -560 L10 -520" stroke={O} strokeWidth={4} /></g> : null}</Hero>
      <Hero x={-260} y={250} s={1.0} look={STD} seed={4} lean={4} expr={calm ? "relief" : "worry"} gaze={[0.7, 0]} handL={calm ? [-140, -380] : [-84, -250]} handR={calm ? [150, -380] : [84, -250]} />
      <Tag x={240} y={-520} text="ЭТО ТВОЁ ЛИЦО" a={w("синяк") - 0.1} b={w("уговорить") - 0.3} c="#ff4d57" fg="#fff" size={28} /><Tag x={0} y={-520} text="ТОЛЬКО УГОВОРИТЬ" a={w("уговорить") - 0.1} c="#7ff09a" size={28} /></g>; };
    const Sc6a: React.FC = () => { const t = useTs(), cl = ease((t - w("закрывает") + 0.2) / 0.8); return <Landing2 x={300} num="47" door={1 - cl * 0.85} kids={<g>{cl < 0.7 ? <Hero x={360} y={20} s={1.05} look={TY} seed={2} expr="focus" gaze={[-0.7, 0]} /> : null}
      <Hero x={-300} y={60} s={1.05} look={STD} seed={4} lean={4} expr="worry" talk={t < w("закрывает") ? tk(t, 10) : 0} gaze={[0.8, 0]} handR={[150, -380]} handL={[-84, -250]} /></g>} />; };
    const Sc6b: React.FC = () => { const t = useTs(), a = w("проводит") - 0.1, m = cl01((t - w("усы") + 0.1) / 0.5), fx = lerp(78, 104, (Math.sin((t - a) * 4) + 1) / 2), on = t > a;
      return <g><Bg c="#120f0e" /><rect x={-260} y={-1100} width={520} height={1300} fill="#2a2420" /><Hero x={0} y={250} s={1.25} look={TY} seed={2} expr="smirk" gaze={[-0.3, 0]} handR={on ? [fx, -452] : [84, -250]} handL={[-84, -250]}>
        {on ? <g transform={`translate(${fx - 10} -489) rotate(8)`}><rect x={-60} y={-8} width={64} height={16} rx={8} fill={TY.skin} stroke={O} strokeWidth={3.5} /></g> : null}
        {m > 0 ? <path d="M0 -502 Q-20 -508 -38 -498 Q-50 -490 -52 -476 Q-38 -486 -20 -486 Q-6 -486 0 -492 Q6 -486 20 -486 Q38 -486 52 -476 Q50 -490 38 -498 Q20 -508 0 -502Z" fill="none" stroke="#ff4d57" strokeWidth={5} strokeDasharray="10 7" opacity={m} /> : null}</Hero>
        <Pth d="M-700 -1200 L-260 -1200 L-260 400 L-700 400Z" c="#5a3e2c" /><Pth d="M260 -1200 L700 -1200 L700 400 L260 400Z" c="#30261e" />
        <Tag x={0} y={-740} text="У ТЕБЯ НЕТ УСОВ" a={w("усов") - 0.1} c="#ff4d57" fg="#fff" size={30} /></g>; };
    const Sc7: React.FC = () => { const t = useTs(); return <Kitchen night={false} kids={<g><KitTable x={-120} w={760} /><g transform="translate(-160 -270)"><path d="M-34 -110 L34 -110 L28 0 L-28 0Z" fill="#e8f0f4" opacity={0.6} stroke={O} strokeWidth={4} /><path d="M-31 -56 L31 -56 L28 0 L-28 0Z" fill="#c0702a" opacity={0.8} /></g>
      {[-40, 40].map((d) => <path key={d} d={`M${-1200} ${150 + d} Q-200 ${120 + d} 520 ${60 + d * 0.6}`} fill="none" stroke="#4a3626" strokeWidth={8} strokeDasharray="30 16" />)}
      <Tag x={-160} y={-560} text="ЧАЙ НЕ ДОПИТ" a={w("стакан") - 0.1} c="#ffc933" size={28} /><Tag x={300} y={-20} text="СЛЕД ЧЕМОДАНА" a={w("чемодана") - 0.2} c="#ff4d57" fg="#fff" size={28} /></g>} />; };
    const Sc8a: React.FC = () => { const t = useTs(); return <Landing2 x={300} num="47" door={0.15} kids={<g><Hero x={-240} y={60} s={0.62} sit look={GR} seed={11} expr="shock" talk={tk(t, 8)} gaze={[0.6, -0.3]} handR={[60, -330]} hold="phone" handL={[-60, -330]} />
      <Hero x={180} y={60} s={1.05} look={STD} seed={4} lean={4} expr="worry" gaze={[-0.8, 0.5]} /><Bub x={-200} y={-640} text="ТЫ ЭТО|ВИДЕЛ?" a={w("видел") - 0.2} tx={-30} ty={140} size={42} /></g>} />; };
    const Sc8b: React.FC = () => { const t = useTs(); return <g><Bg c="#14161d" /><Soft x={0} y={-60} r={600} c="#ff7a6a" o={0.12} /><Smartphone x={0} y={-60} s={1.3}><News t={t} /></Smartphone><Tag x={0} y={-560} text="СЛУЧИТСЯ СНОВА" a={w("снова") - 0.2} c="#ff4d57" fg="#fff" size={32} /></g>; };
    return { hud: (t) => t < p(2) ? "ДЕНЬ 5 · ТАБЛЕТОК 2" : "ДЕНЬ 5 · ДОМА",
      beats: [[0, Sc0, "#b4bcb0", 60, -480, 0.72, 0.8], [p(1), Sc1a, "#3a7ab0", 60, -180, 0.62, 0.68], [w("гриша") - 0.2, Sc1b, "#8ac0e8", 0, -560, 0.72, 0.78],
        [p(2), Sc2a, "#b4bcb0", 40, -480, 0.72, 0.8], [p(3), Sc3, "#b4bcb0", 40, -520, 0.66, 0.72], [p(4), Sc4, "#b4bcb0", 60, -480, 0.72, 0.8], [p(5), Sc5, "#1c2030", 0, -260, 0.72, 0.8],
        [p(6), Sc6a, "#b4bcb0", 40, -480, 0.72, 0.8], [w("последний") - 0.2, Sc6b, "#120f0e", 0, -440, 1.3, 1.45, 0, -400], [p(7), Sc7, "#c9b48a", 0, -380, 0.66, 0.72], [p(8), Sc8a, "#b4bcb0", 0, -440, 0.8, 0.9], [w("каналам") - 0.2, Sc8b, "#14161d", 0, -60, 1, 1.1]],
      rules: [[w("вот"), p(6), "НЕ ДЕРИСЬ СО СВОИМ ТЕЛОМ|СИНЯКИ ДОСТАНУТСЯ ТЕБЕ"]],
      hits: [[w("парома"), "pop", 0.3], [w("граница"), "stamp", 0.35], [w("колет"), "heart", 0.45], [w("звонишь"), "beep2", 0.35], [w("открываешь"), "creak", 0.4], [w("бледнеет"), "sting", 0.35], [w("кивает"), "down", 0.3], [w("отдам"), "boom2", 0.45], [w("синяк"), "hit", 0.35], [w("закрывает"), "doorclose", 0.5], [w("усы"), "sting", 0.45], [w("пусто"), "down", 0.35], [w("видел"), "pop", 0.3], [w("снова"), "boom2", 0.5]],
      real: [[w("гриша"), "steppe_wind", 0.1], [w("пусто"), "clock_tick", 0.18]] };
  } });
