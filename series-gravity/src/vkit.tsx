// Общий набор для роликов «Ошибочный перевод», «Пятно», «Число»: кухня, спальня, потолок, разрез дома, площадка, улица, экраны телефона, число над головой.
import React from "react";
import { fontFamily, hash } from "./lib";
import { mono } from "./rkit";
import { O, Bx, Ln, Pth, Ci, Soft, Wallpaper, Floor, Plinth, Win, Door, Fridge, Kettle, Clock, Picture, Radiator, Mug, Tree, StreetLamp, StatusBar } from "./hd";
import { Look } from "./hero";

export const YOU: Look = { skin: "#f0c8a2", hair: "mess", hairC: "#4a3324", top: "#52606e", pants: "#2f3a4e", shoes: "#e9e6df", hood: true };
export const TEN: Look = { skin: "#e8bd96", hair: "short", hairC: "#2e2622", top: "#3f5f6e", pants: "#30303a", shoes: "#2a2622" };
export const HIM: Look = { skin: "#f0c8a2", hair: "mess", hairC: "#6a4326", top: "#6a7a4a", pants: "#2f3a4e", shoes: "#3a3028", hood: true };
export const MOM: Look = { skin: "#efc6a6", hair: "bun", hairC: "#8a7f76", top: "#a8506a", pants: "#3a3440", shoes: "#4a3a2a" };
export const OLD: Look = { skin: "#e6c8ae", hair: "short", hairC: "#d8d6d0", top: "#e4e2da", pants: "#4a4a52", shoes: "#d8c8b0", beard: true };
export const HOST: Look = { skin: "#efc6a6", hair: "bun", hairC: "#4a3028", top: "#4a6a7a", pants: "#3a3440", shoes: "#2a2622", glasses: true };
export const FIX: Look = { skin: "#d8a47c", hair: "short", hairC: "#333", top: "#2f5a8a", pants: "#2a4a70", shoes: "#1c1c1e", hat: "beanie", hatC: "#c9602a" };
export const Dim: React.FC<{ o?: number; c?: string }> = ({ o = 0.4, c = "#060a1c" }) => <rect x={-4000} y={-3000} width={8000} height={5000} fill={c} opacity={o} />;

// кухня: окно слева, холодильник справа, стол передним планом через front
export const Kitchen: React.FC<{ night?: boolean; kids?: React.ReactNode; front?: React.ReactNode; wall?: string }> = ({ night = true, kids, front, wall = "#c9b48a" }) => (
  <g><Wallpaper x={-1200} y={-1100} w={2400} h={1100} c={wall} />
    <Win x={-560} y={-860} w={300} h={340} sill curtains="#a0604a" glass={night ? "#141c38" : "#a8c8e0"} />
    <Clock x={-60} y={-860} r={46} hh={night ? 9 : 8} mm={45} />
    <Fridge x={720} y={0} s={1.15} />
    <Bx x={240} y={-340} w={300} h={340} c="#8a6a4a" r={3} /><Bx x={230} y={-352} w={320} h={16} c="#e4e0d4" r={2} sw={3} shade="none" /><Kettle x={330} y={-352} /><Mug x={460} y={-352} c="#4c8dff" />
    <Bx x={240} y={-820} w={300} h={220} c="#9a7a56" r={3} /><Ln d="M390 -820 V-600" w={4} />
    <Floor x={-1200} y={0} w={2400} h={560} c="#7a5a40" /><Plinth x={-1200} y={0} w={2400} />
    {kids}{front}<Soft x={0} y={-860} r={760} c="#ffe7a0" o={0.16} /></g>
);
export const KitTable: React.FC<{ x?: number; w?: number; y?: number }> = ({ x = 0, w = 860, y = -270 }) => <g><Bx x={x - w / 2} y={y} w={w} h={26} c="#7a5e3e" r={3} shade="b" /><Bx x={x - w / 2 + 30} y={y + 26} w={22} h={-y - 26} c="#5a4630" r={2} sw={3} /><Bx x={x + w / 2 - 52} y={y + 26} w={22} h={-y - 26} c="#5a4630" r={2} sw={3} /></g>;

// спальня: потолок виден полосой сверху, кровать у стены, подушка справа
export const BedBox: React.FC<{ x?: number }> = ({ x = 0 }) => (
  <g transform={`translate(${x} 0)`}><Bx x={-560} y={-210} w={1120} h={170} c="#6a4a30" r={8} /><Bx x={510} y={-430} w={50} h={390} c="#5a3e28" r={8} /><Bx x={-560} y={-300} w={40} h={260} c="#5a3e28" r={6} /><Bx x={-520} y={-262} w={1030} h={60} c="#e4e0d8" r={16} sw={5} /><Bx x={330} y={-322} w={170} h={70} c="#f4f2ea" r={26} sw={5} /><Ln d="M-500 -40 v40 M500 -40 v40" w={16} c="#2a2018" /></g>
);
const STAIN = "M-300 -30 Q-260 -180 -90 -170 Q40 -230 170 -160 Q320 -120 300 20 Q280 160 110 170 Q-30 220 -170 150 Q-320 110 -300 -30Z";
const STAIN2 = "M-180 -20 Q-140 -110 -40 -100 Q70 -130 150 -80 Q210 -30 170 50 Q90 120 -40 100 Q-170 80 -180 -20Z";
export const Bedroom: React.FC<{ stain?: number; kids?: React.ReactNode; dim?: number; lamp?: boolean }> = ({ stain = 0, kids, dim = 0, lamp }) => (
  <g><Wallpaper x={-1300} y={-1000} w={2600} h={1000} c="#8fa0a8" /><rect x={-1300} y={-1400} width={2600} height={400} fill="#e2e0d8" /><Ln d="M-1300 -1000 H1300" w={8} />
    {stain > 0 ? <g transform={`translate(200 -1160) scale(${stain * 0.8} ${stain * 0.34})`}><path d={STAIN} fill="#a89a78" stroke="#7a6c50" strokeWidth={14} /><path d={STAIN2} fill="#8f8058" opacity={0.75} /></g> : null}
    <Win x={-1040} y={-820} w={300} h={380} sill curtains="#5a6a7a" glass="#141c38" /><Picture x={-420} y={-820} w={200} h={150} />
    <Bx x={-900} y={-300} w={180} h={300} c="#7a5a3e" r={3} /><Bx x={-840} y={-400} w={36} h={100} c="#c9a227" r={4} sw={3} /><Radiator x={1000} y={-40} />
    <Floor x={-1300} y={0} w={2600} h={560} c="#6a5038" /><Plinth x={-1300} y={0} w={2600} />{dim ? <Dim o={dim} /> : null}{lamp ? <Soft x={-820} y={-430} r={320} c="#ffd98a" o={0.5} /> : null}{kids}</g>
);
// потолок снизу крупно: пятно растёт, капля набухает (drop 0…1), затем падает (1…2)
export const Ceiling: React.FC<{ k: number; drop?: number; dim?: number }> = ({ k, drop = 0, dim = 0 }) => { const d = Math.min(drop, 1);
  return <g><rect x={-1300} y={-1300} width={2600} height={2600} fill="#e2e0d8" />{Array.from({ length: 8 }, (_, i) => <Ln key={i} d={`M-1300 ${-900 + i * 260} H1300`} w={2} c="#d0cec6" />)}
    <g transform={`scale(${k})`}><path d={STAIN} fill="#b8aa84" stroke="#8a7a58" strokeWidth={9} /><path d={STAIN2} fill="#9c8d62" /><path d="M-70 -10 Q-50 -50 0 -46 Q60 -46 70 0 Q60 50 0 50 Q-60 46 -70 -10Z" fill="#847648" /></g>
    {drop > 0 ? <g transform={`translate(0 ${drop > 1 ? (drop - 1) * 900 : 0})`}><path d={`M${-24 * d} 40 Q0 ${40 - 90 * d} ${24 * d} 40 A${24 * d} ${24 * d} 0 1 1 ${-24 * d} 40Z`} fill="#8fb0c8" stroke={O} strokeWidth={4} /></g> : null}
    {dim ? <Dim o={dim} /> : null}</g>; };

// разрез дома: верхний этаж y −1000…−540, нижний −500…−20
export const House: React.FC<{ up?: React.ReactNode; down?: React.ReactNode; night?: boolean; stain?: number }> = ({ up, down, night = true, stain = 0 }) => (
  <g><rect x={-1400} y={-1600} width={2800} height={1620} fill={night ? "#0f1630" : "#7a9ac0"} /><Bx x={-560} y={-1040} w={1120} h={1060} c="#6a6e78" r={0} sw={7} /><rect x={-520} y={-1000} width={1040} height={460} fill="#3a3d48" /><rect x={-520} y={-500} width={1040} height={480} fill={night ? "#7a6a58" : "#b8a888"} />
    <Bx x={-1400} y={20} w={2800} h={600} c="#30323a" r={0} sw={5} shade="none" /><Bx x={-560} y={-540} w={1120} h={40} c="#8a8e98" r={0} sw={5} shade="none" />
    {stain > 0 ? <ellipse cx={120} cy={-490} rx={150 * stain} ry={10 + 16 * stain} fill="#8f8058" stroke="#6a5c3e" strokeWidth={4} /> : null}
    {up}{down}</g>
);
export const Sink: React.FC<{ x: number; y: number; on?: boolean; t: number }> = ({ x, y, on, t }) => <g transform={`translate(${x} ${y})`}><Bx x={-70} y={-160} w={140} h={160} c="#d8d8d0" r={4} /><Bx x={-90} y={-180} w={180} h={26} c="#eeece4" r={6} sw={4} /><Ln d="M0 -180 V-240 H36 V-224" w={12} /><Ln d="M0 -180 V-240 H36 V-224" w={6} c="#b9bfc6" />{on ? <g><rect x={30} y={-224} width={12} height={46} fill="#8fc0e0" opacity={0.85} />{[0, 1, 2].map((i) => { const q = (t * 1.2 + i / 3) % 1; return <circle key={i} cx={36 + Math.sin(i * 3 + q * 4) * 20} cy={-260 - q * 110} r={10 + q * 24} fill="#fff" opacity={0.35 * (1 - q)} />; })}</g> : null}</g>;

export const Seal: React.FC<{ w?: number }> = ({ w = 280 }) => <g><rect x={-w / 2} y={-34} width={w} height={68} fill="#f4efdc" stroke={O} strokeWidth={3} /><text y={-6} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={19} fill="#3a3a3a">ОПЕЧАТАНО</text><text y={20} textAnchor="middle" fontFamily={mono} fontSize={17} fill="#3a3a3a">подпись · май</text><circle cx={w / 2 - 36} r={22} fill="none" stroke="#3a5fa8" strokeWidth={3} opacity={0.7} /></g>;
// подъезд: дверь в x, печать поперёк щели, коврик; door 0…1 открыта
export const Landing2: React.FC<{ x?: number; num?: string; seal?: number; door?: number; mat?: boolean; kids?: React.ReactNode; glow?: string; c?: string }> = ({ x = 0, num = "63", seal = 0, door = 0, mat = true, kids, glow, c = "#5a3e2c" }) => (
  <g><rect x={-1300} y={-1200} width={2600} height={620} fill="#b4bcb0" /><rect x={-1300} y={-580} width={2600} height={580} fill="#5a7a6a" /><Ln d="M-1300 -580 H1300" w={6} />
    {Array.from({ length: 6 }, (_, i) => <Ln key={i} d={`M${-1200 + i * 460} ${-300 + (i % 2) * 120} q70 -24 130 8`} w={3} c="#40584a" />)}
    <Floor x={-1300} y={0} w={2600} h={560} c="#6a6c70" />
    <Door x={x} y={0} w={330} h={800} c={c} open={door} frame="#30261e" glow={glow} />
    {door < 0.3 ? <g transform={`translate(${x} 0)`}><Bx x={-44} y={-720} w={88} h={44} c="#c9a227" r={4} sw={3} /><text y={-686} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={32} fill={O}>{num}</text><Ci x={0} y={-600} r={11} c="#16181e" sw={3} /></g> : null}
    {seal > 0 ? <g transform={`translate(${x + 165} -430) rotate(${(1 - seal) * -22}) translate(${(1 - seal) * -100} ${(1 - seal) * 30})`}><Seal w={280} /></g> : null}
    {mat ? <g transform={`translate(${x} 34)`}><Bx x={-170} y={-22} w={340} h={44} c="#6a5a40" r={6} sw={4} />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-160 + hash(i) * 320} cy={-14 + hash(i * 3) * 28} r={2 + hash(i * 7) * 3} fill="#b0a890" />)}</g> : null}
    {kids}</g>
);

// улица: дома, тротуар y −40…140, дорога ниже; зебра у x 0
export const Street: React.FC<{ kids?: React.ReactNode; zebra?: boolean; eve?: boolean; stop?: boolean; front?: React.ReactNode }> = ({ kids, zebra, eve, stop, front }) => (
  <g><rect x={-2200} y={-1700} width={4400} height={1700} fill={eve ? "#e8a878" : "#b4d0e4"} />
    {[-1500, -960, -430, 120, 640, 1160].map((x, i) => <g key={x}><Bx x={x} y={-1060 - (i % 3) * 120} w={480} h={1060 + (i % 3) * 120} c={["#9aa4ae", "#b89a80", "#a0a890", "#8a94a8", "#b0a090", "#98a0a0"][i]} r={3} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={x + 46 + (k % 3) * 140} y={-980 - (i % 3) * 120 + Math.floor(k / 3) * 190} width={90} height={120} fill={eve && hash(k + i * 9) > 0.5 ? "#ffd98a" : "#3a4658"} stroke={O} strokeWidth={3} />)}</g>)}
    <Tree x={-760} y={-40} s={1.1} /><StreetLamp x={560} y={-40} /><Tree x={900} y={-40} s={0.95} />
    <rect x={-2200} y={-40} width={4400} height={180} fill="#b4b4ac" /><Ln d="M-2200 -40 H2200" w={5} />
    <rect x={-2200} y={140} width={4400} height={600} fill="#3a3c44" /><Ln d="M-2200 140 H2200" w={6} />
    {zebra ? Array.from({ length: 6 }, (_, i) => <rect key={i} x={-240 + i * 84} y={150} width={50} height={380} fill="#eeece4" />) : null}
    {stop ? <g transform="translate(-300 -40)"><Bx x={-220} y={-470} w={440} h={22} c="#3a5a7a" r={3} /><Ln d="M-190 -450 V0 M190 -450 V0" w={10} /><Bx x={-120} y={-140} w={240} h={18} c="#7a5e3e" r={2} sw={3} /></g> : null}
    {kids}{front}</g>
);
// автобус: водитель в кабине через kids
export const Bus: React.FC<{ x: number; y?: number; kids?: React.ReactNode; s?: number }> = ({ x, y = 120, kids, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Bx x={-640} y={-640} w={1280} h={590} c="#e0a23a" r={26} />{[-580, -390, -200, -10].map((a) => <rect key={a} x={a} y={-590} width={170} height={200} fill="#a8c8d8" stroke={O} strokeWidth={5} rx={6} />)}<rect x={190} y={-600} width={420} height={300} fill="#c4dce8" stroke={O} strokeWidth={5} rx={8} />{kids}<Bx x={190} y={-300} w={420} h={40} c="#e0a23a" r={0} sw={5} shade="none" /><Ci x={-400} y={-44} r={66} c="#23252c" /><Ci x={-400} y={-44} r={26} c="#8a8f98" sw={4} /><Ci x={380} y={-44} r={66} c="#23252c" /><Ci x={380} y={-44} r={26} c="#8a8f98" sw={4} /></g>;

// число над головой: x,y — точка над макушкой
export const Num: React.FC<{ x: number; y: number; n: string; c?: string; s?: number; o?: number }> = ({ x, y, n, c = "#7ff0c8", s = 1, o = 1 }) => {
  const w = n.length * 34 + 34;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><Soft x={0} y={-24} r={w * 0.8} c={c} o={0.35} /><rect x={-w / 2} y={-58} width={w} height={68} rx={14} fill="#0d1020" opacity={0.85} stroke={c} strokeWidth={3} /><text y={-8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={50} fill={c}>{n}</text></g>;
};

// ---------------------------------------------------------- экраны телефона (children Smartphone: 304×624)
export const ScreenBank: React.FC<{ sum: string; from?: string; second?: boolean; time?: string }> = ({ sum, from = "Марина Викторовна", second, time = "21:47" }) => (
  <g><rect width={304} height={624} fill="#14171f" /><rect width={304} height={62} fill="#f4f6fa" /><StatusBar time={time} bars={4} batt={0.5} />
    <text x={30} y={118} fontFamily={fontFamily} fontWeight={800} fontSize={24} fill="#9aa3b4">На карте</text>
    <text x={30} y={182} fontFamily={fontFamily} fontWeight={900} fontSize={46} fill="#f4f6fb">{sum}</text>
    <rect x={18} y={230} width={268} height={110} rx={18} fill="#1f2430" stroke="#38e07a" strokeWidth={3} /><Ci x={60} y={286} r={24} c="#2c6a4a" sw={2} /><text x={60} y={296} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill="#fff">+</text><text x={96} y={276} fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#f4f6fb">Зачисление</text><text x={96} y={306} fontFamily={fontFamily} fontWeight={600} fontSize={16} fill="#9aa3b4">{from}</text>
    {second ? <g><rect x={18} y={352} width={268} height={110} rx={18} fill="#2a1a20" stroke="#ff4d57" strokeWidth={4} /><Ci x={60} y={408} r={24} c="#8a2a30" sw={2} /><text x={60} y={418} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill="#fff">+</text><text x={96} y={398} fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#f4f6fb">Ещё перевод</text><text x={96} y={428} fontFamily={fontFamily} fontWeight={600} fontSize={16} fill="#ff9aa0">Сергей Павлович Д.</text></g> : <g>{[0, 1].map((i) => <rect key={i} x={18} y={356 + i * 76} width={268} height={62} rx={14} fill="#1b1f29" />)}</g>}</g>
);
export const ScreenCall: React.FC<{ t: number; name?: string; sub?: string }> = ({ t, name = "+7 ••• •• 41", sub = "Входящий звонок" }) => (
  <g><rect width={304} height={624} fill="#10223a" /><circle cx={152} cy={200} r={70 + Math.sin(t * 7) * 6} fill="#274a70" opacity={0.6} /><Ci x={152} y={200} r={58} c="#6a8ab0" sw={3} /><Ci x={152} y={182} r={22} c="#dfe7f0" sw={3} /><path d="M112 244 Q152 196 192 244" fill="#dfe7f0" stroke={O} strokeWidth={3} /><text x={152} y={306} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={28} fill="#fff">{name}</text><text x={152} y={340} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={19} fill="#9fb8d4">{sub}</text>
    <Ci x={82} y={520} r={38} c="#d8404a" sw={3} /><Ci x={222} y={520} r={38} c="#38b070" sw={3} /><path d="M66 526 Q82 506 98 526" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><path d="M206 512 Q222 546 238 526" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
);
// экран перевода: получатель и кнопка
export const ScreenSend: React.FC<{ who: string; hl?: boolean }> = ({ who, hl }) => (
  <g><rect width={304} height={624} fill="#14171f" /><rect width={304} height={62} fill="#f4f6fa" /><StatusBar time="21:58" bars={4} batt={0.45} /><text x={152} y={112} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={25} fill="#f4f6fb">Вернуть перевод</text>
    <text x={28} y={176} fontFamily={fontFamily} fontWeight={700} fontSize={19} fill="#9aa3b4">Получатель</text><rect x={18} y={190} width={268} height={84} rx={14} fill={hl ? "#3a1218" : "#1f2430"} stroke={hl ? "#ff4d57" : "#2c3040"} strokeWidth={4} /><text x={34} y={244} fontFamily={fontFamily} fontWeight={900} fontSize={34} fill={hl ? "#ff9aa0" : "#f4f6fb"}>{who}</text>
    <text x={28} y={322} fontFamily={fontFamily} fontWeight={700} fontSize={19} fill="#9aa3b4">Сумма</text><rect x={18} y={336} width={268} height={70} rx={14} fill="#1f2430" /><text x={34} y={384} fontFamily={fontFamily} fontWeight={900} fontSize={32} fill="#f4f6fb">1 480 000</text>
    <rect x={18} y={490} width={268} height={84} rx={20} fill="#2fb36a" stroke={O} strokeWidth={3} /><text x={152} y={544} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill="#fff">ОТПРАВИТЬ</text></g>
);
// мальчик в палате, как присланное фото (центр 0,0, размер 600×520)
export const PhotoBoy: React.FC = () => (
  <g><rect x={-300} y={-260} width={600} height={520} fill="#c8d8d4" /><rect x={-300} y={60} width={600} height={200} fill="#9aaaa6" /><Bx x={-230} y={-60} w={460} h={140} c="#f0f0ea" r={14} sw={4} /><Bx x={-210} y={-104} w={150} h={70} c="#fff" r={20} sw={3} /><g transform="translate(-132 -130)"><Ci x={0} y={0} r={62} c="#f0cfae" sw={4} /><Pth d="M-58 -10 Q-60 -66 0 -68 Q60 -66 58 -10 Q30 -40 0 -36 Q-30 -40 -58 -10Z" c="#6a4a2c" sw={3} /><path d="M-26 0 q6 8 12 0 M14 0 q6 8 12 0" fill="none" stroke={O} strokeWidth={4} /><path d="M-10 26 q10 -8 20 0" fill="none" stroke={O} strokeWidth={4} /></g><Pth d="M-50 -60 L220 -60 L220 80 L-50 80Z" c="#7ab0c8" sw={4} /><Ln d="M210 -240 V40" w={8} c="#8a8f98" /><Bx x={170} y={-250} w={80} h={110} c="#d8ecf4" r={10} sw={4} /><path d="M210 -140 Q120 -80 60 -30" fill="none" stroke={O} strokeWidth={3} /></g>
);
export const Photo: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-322} y={-282} width={644} height={600} fill="#f8f6ee" stroke={O} strokeWidth={6} />{children}</g>;
