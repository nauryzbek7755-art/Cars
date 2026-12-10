// Сериал «Металл»: 5 серий, голос Принс Нур (epmt1–5). Сборка mkEp из v4kit.
import React from "react";
import w1 from "./epmt1/words.json"; import p1 from "./epmt1/paras.json";
import { hash, lerp, ease, fontFamily } from "./lib";
import { Tag } from "./HShell";
import { O, Bx, Ln, Pth, Ci, Soft, TilesW, Floor } from "./hd";
import { Hero, Look } from "./hero";
import { useTs, cl01, R } from "./nser";
import { ArmIn } from "./bkit";
import { Kitchen, Dim } from "./vkit";
import { Sky, Sea, Skyline } from "./lmoon";
import { mkEp, Bg } from "./v4kit";

export const ME: Look = { skin: "#e9bd96", hair: "mess", hairC: "#3a2a1c", top: "#4a6a8a", pants: "#34465e", shoes: "#e0b08a" };
export const DA: Look = { skin: "#f0c8a8", hair: "bun", hairC: "#7a4a2a", top: "#6fb0be", pants: "#5f9cab", shoes: "#e9e6df" };
export const CR = (i: number): Look => ({ skin: ["#e6b892", "#c98a5a", "#f0c8a2"][i % 3], hair: (["short", "long", "mess", "bun"] as const)[i % 4], hairC: ["#222", "#5a3a22", "#8a7f76"][i % 3], top: ["#7a5a4a", "#4a6a7a", "#8a7a4a", "#5a7a5a", "#6a5a7a"][i % 5], pants: "#2a2d34", shoes: "#1c1c1e" });
export const ACC: [RegExp, string][] = [[/^(металл|металла|железо|железа|арматура|кровь|нет)$/, R.red]];
// проявление линии по длине
export const rv = (k: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - cl01(k) });

// панельный дом: drop — когда начинают падать балконы (сверху вниз), cr — трещины 0…1
export const Panel: React.FC<{ x?: number; t: number; drop?: number; cr?: number; fl?: number }> = ({ x = 0, t, drop = 1e9, cr = 0, fl = 9 }) => { const W = 1000, H = fl * 150;
  return <g transform={`translate(${x} 0)`}><Bx x={-W / 2} y={-H} w={W} h={H} c="#b8b2a6" r={0} sw={7} />
    {Array.from({ length: fl }, (_, f) => <Ln key={"f" + f} d={`M${-W / 2} ${-H + f * 150} H${W / 2}`} w={3} c="#9a948a" />)}
    {Array.from({ length: fl * 4 }, (_, i) => { const f = Math.floor(i / 4), c = i % 4; return f === fl - 1 && (c === 1 || c === 2) ? null : <rect key={i} x={-W / 2 + 70 + c * 240} y={-H + f * 150 + 30} width={120} height={84} fill="#3a4658" stroke={O} strokeWidth={4} />; })}
    <rect x={-90} y={-160} width={180} height={160} fill="#1a1c22" stroke={O} strokeWidth={6} />
    {Array.from({ length: fl - 1 }, (_, f) => [1, 2].map((c) => { const bx = -W / 2 + 130 + c * 240, by = -H + f * 150 + 114, q = Math.max(0, t - drop - f * 0.42 - (c - 1) * 0.14), dy = Math.min(-by - 30, 1500 * q * q), r = q > 0 ? Math.min(1, q * 1.6) * (c === 1 ? -26 : 22) : 0;
      return <g key={f * 2 + c}>{q > 0 && dy >= -by - 30 ? <Soft x={bx} y={-20} r={240} c="#d8d0c0" o={0.5 * cl01(1 - (q - Math.sqrt((-by - 30) / 1500)) / 1.5)} /> : null}<g transform={`translate(${bx} ${by + dy}) rotate(${r})`}><Bx x={-110} y={-62} w={220} h={62} c="#a39c90" r={2} sw={5} /><Bx x={-118} y={0} w={236} h={18} c="#8a847a" r={2} sw={4} /></g></g>; }))}
    {cr > 0 ? <g fill="none" stroke={O} strokeWidth={6} strokeLinejoin="round"><path d={`M-380 ${-H} L-320 ${-H + 300} L-410 ${-H + 520} L-300 ${-H + 800} L-360 ${-H + 1100}`} {...rv(cr)} /><path d={`M300 ${-H + 150} L360 ${-H + 420} L250 ${-H + 700} L340 ${-H + 1000} L300 ${-H + 1250}`} {...rv(cr * 1.3 - 0.3)} /></g> : null}
  </g>; };
// ванная: кран исчезает в tap, вода бьёт из стены
const Bath: React.FC<{ t: number; tap: number; kids?: React.ReactNode }> = ({ t, tap, kids }) => { const on = t > tap, k = cl01((t - tap) / 4);
  return <g><TilesW x={-1400} y={-1500} w={2800} h={1500} c="#cfe0e4" s={120} /><Floor x={-1400} y={0} w={2800} h={600} c="#8a9aa0" />
    <Bx x={250} y={-1010} w={300} h={380} c="#a8c8d8" r={12} sw={6} /><path d="M290 -980 L360 -980 L290 -900Z" fill="#fff" opacity={0.5} />
    <Bx x={370} y={-340} w={60} h={340} c="#e4e2da" r={6} sw={5} /><Pth d="M240 -428 Q400 -300 560 -428Z" c="#e4e2da" /><Bx x={220} y={-470} w={360} h={44} c="#eeece4" r={8} sw={5} />
    {!on ? <g><Ln d="M400 -470 V-570 H470 V-540" w={18} /><Ln d="M400 -470 V-570 H470 V-540" w={9} c="#b9bfc6" /></g>
      : <g><ellipse cx={600} cy={14} rx={60 + k * 520} ry={10 + k * 36} fill="#7ab8e0" stroke={O} strokeWidth={4} opacity={0.75} /><circle cx={400} cy={-650} r={16} fill="#1a1c22" stroke={O} strokeWidth={4} />
        <path d={`M400 -650 Q${560 + Math.sin(t * 9) * 12} -660 ${620 + Math.sin(t * 7) * 16} ${-20}`} fill="none" stroke={O} strokeWidth={34} strokeLinecap="round" />
        <path d={`M400 -650 Q${560 + Math.sin(t * 9) * 12} -660 ${620 + Math.sin(t * 7) * 16} ${-20}`} fill="none" stroke="#8fcaf0" strokeWidth={24} strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => { const q = (t * 1.4 + i / 5) % 1; return <circle key={i} cx={620 + (i - 2) * 40 * q} cy={-20 - Math.sin(q * 3.1) * 90} r={9} fill="#8fcaf0" stroke={O} strokeWidth={3} />; })}</g>}
    {kids}</g>; };
// телефон крупно: k 0…1 — разваливается на стекло, пластик и плату
const PhoneBits: React.FC<{ k: number }> = ({ k }) => { const parts: [number, number, number, number, string][] = [[-100, -190, 200, 380, "#3a3e48"], [-84, -150, 168, 70, "#3a7a4a"], [-92, -180, 184, 360, "#14161d"], [-92, -180, 184, 360, "#9ad0f0"]];
  return <g>{parts.map(([x, y, w, h, c], i) => { const dx = (i - 1.5) * k * 150, dy = k * k * (520 + i * 160), r = k * (i % 2 ? 34 : -28); return <g key={i} transform={`translate(${dx} ${dy}) rotate(${r})`} opacity={i === 3 ? 0.45 : 1}><Bx x={x} y={y} w={w} h={h} c={c} r={i === 1 ? 6 : 24} sw={i === 3 ? 4 : 6} />{i === 1 ? <g>{[0, 1, 2].map((j) => <rect key={j} x={x + 20 + j * 50} y={y + 18} width={30} height={30} fill="#1a2a1e" />)}</g> : null}</g>; })}
    {k < 0.05 ? <circle cx={52} cy={-150} r={16} fill="#1a1c22" stroke={O} strokeWidth={4} /> : null}</g>; };
// кучи на месте машин
const Pile: React.FC<{ x: number; y: number; c: string; s?: number; i: number }> = ({ x, y, c, s = 1, i }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={10} rx={420} ry={40} fill="#2c2e36" /><ellipse cx={-40} cy={12} rx={300} ry={26} fill="none" stroke="#c070c0" strokeWidth={4} opacity={0.5} /><ellipse cx={30} cy={14} rx={220} ry={18} fill="none" stroke="#60c0a0" strokeWidth={4} opacity={0.5} />
  {[-290, 300].map((a) => <g key={a}><Ci x={a} y={-74} r={78} c="#1e1e22" /><Ci x={a} y={-74} r={36} c="#3a3a40" /></g>)}
  <Pth d="M-380 -10 Q-400 -150 -300 -176 L-210 -180 L-212 -130 L-300 -120 Q-330 -70 -320 -10Z" c={c} />
  <Pth d="M150 -10 L240 -60 L300 -12Z" c="#bfe0f0" sw={4} /><Pth d="M-190 -8 L-150 -70 L-90 -20Z" c="#bfe0f0" sw={4} />
  <Pth d="M-130 -10 L140 -10 L130 -120 L-120 -120Z" c="#5a4038" /><Pth d="M80 -120 L130 -120 L150 -380 L90 -390Z" c="#5a4038" />
  <Hero x={-10} y={-20} sit look={CR(i)} seed={i + 2} expr="worry" gaze={[i % 2 ? 0.5 : -0.5, 0.1]} handL={[-130, -380]} handR={[130, -380]} />
</g>;

export const M1 = mkEp({ words: w1, paras: p1, voice: "epmt1/voice.wav", part: 1, series: "МЕТАЛЛ", acc: ACC,
  build: ({ w, p }) => {
    const Sc0: React.FC = () => { const t = useTs(), k = ease((t - 0.6) / 5); return <g><Sky id="m1a" c1="#8ab4d8" c2="#e4eef2" stars={0} /><Panel t={t} cr={cl01((t - w("стоит") + 0.6) / 1.4)} /><rect x={-3000} y={0} width={6000} height={900} fill="#5a5c60" /><Ln d="M-3000 0 H3000" w={5} />
      <Hero x={lerp(0, -420, k)} y={200} s={1.05} look={ME} seed={2} walk={1} expr="shock" gaze={[0.5, -0.3]} />
      <Tag x={0} y={-1080} text="ВЫБЕГАЙ ИЗ ДОМА" a={w("выбегай") - 0.1} c="#ff4d57" fg="#fff" size={32} /></g>; };
    const Sc1: React.FC = () => { const t = useTs(), tap = w("кран"), sh = w("штаны"), bx = 92 + Math.sin(t * 15) * 9;
      const hr: [number, number] = t < tap ? [bx, -478] : t < sh ? [140, -340] : [70, -292], hl: [number, number] = t < sh ? [-120, -250] : [-70, -292];
      return <Bath t={t} tap={tap} kids={<g><Hero x={20} y={60} s={1.08} look={ME} seed={2} expr={t < tap ? "neutral" : "shock"} gaze={t < tap ? [0.3, 0.1] : [0.9, -0.1]} handL={hl} handR={hr}>
        {t < sh ? <g transform={`translate(${hr[0]} ${hr[1]}) rotate(${t < tap ? 0 : -60})`}><Bx x={-96} y={-8} w={100} h={16} c="#4cc0a0" r={7} sw={3} /><rect x={-100} y={-20} width={22} height={14} fill="#fff" stroke={O} strokeWidth={2} /></g> : null}</Hero>
        {t >= sh ? <g transform="translate(-260 40) rotate(-14)"><Bx x={-50} y={-8} w={100} h={16} c="#4cc0a0" r={7} sw={3} /></g> : null}</g>} />; };
    const Sc1p: React.FC = () => { const t = useTs(), k = ease((t - w("рассыпается") - 0.1) / 1.6); return <g><Bg c="#22262e" /><Soft x={0} y={-60} r={600} c="#9ad0f0" o={0.12} /><g transform="translate(0 -90)"><PhoneBits k={k} /></g><ArmIn x={0} y={150} fx={300} fy={1100} c="#4a6a8a" skin="#e9bd96" w={170} />
      <Tag x={0} y={-430} text="ТОЛЬКО СТЕКЛО И ПЛАСТИК" a={w("стекло") - 0.1} c="#ffc933" size={28} /></g>; };
    const Sc1k: React.FC = () => { const t = useTs(), d = ease((t - w("дверца") + 0.1) / 0.9), off = cl01((t - w("гаснет")) / 0.25);
      return <Kitchen night={false} kids={<g><Bx x={634} y={-483} w={172} h={483} c="#f4f6f8" r={14} />{[-360, -230, -110].map((y) => <Ln key={y} d={`M640 ${y} H800`} w={4} />)}<Bx x={660} y={-460} w={40} h={90} c="#e8e4d4" r={6} sw={3} /><Bx x={720} y={-440} w={60} h={70} c="#c9584a" r={6} sw={3} /><Bx x={670} y={-330} w={110} h={90} c="#e8c05a" r={8} sw={3} />
        <g transform={`rotate(${d * 78} 806 0) translate(0 ${d * 30})`}><Bx x={634} y={-483} w={172} h={483} c="#e9ecef" r={14} sw={6} /><Ln d="M634 -310 H806" w={3} /></g>
        <Hero x={-150} y={70} s={1.05} look={ME} seed={2} expr="shock" gaze={[0.9, 0]} handL={[-70, -292]} handR={[70, -292]} /><Dim o={off * 0.62} /></g>} />; };
    const Sc2: React.FC = () => { const t = useTs(), a = w("стонет") - 0.4, k = cl01((t - a) / 2.5), sh = t > a ? Math.sin(t * 46) * 7 * cl01(1 - (t - a) / 6) : 0;
      return <g transform={`translate(${sh} ${sh * 0.5})`}><Kitchen night kids={<g><Hero x={-150} y={70} s={1.05} look={ME} seed={2} expr={t < w("издает") - 0.4 ? "smirk" : "shock"} gaze={t < w("издает") - 0.4 ? [0.2, 0] : [-0.4, -0.6]} handL={[-70, -292]} handR={t < w("издает") - 0.4 ? [70, -292] : [140, -470]} />
        <g fill="none" stroke={O} strokeWidth={6} strokeLinejoin="round"><path d="M-1100 -1050 L-900 -820 L-960 -640 L-780 -420" {...rv(k)} /><path d="M140 -1100 L80 -900 L190 -760 L110 -560" {...rv(k * 1.2 - 0.2)} /><path d="M1000 -1000 L900 -760 L980 -600" {...rv(k * 1.4 - 0.4)} /></g><Dim o={0.55} /></g>} /></g>; };
    const Sc3: React.FC = () => { const t = useTs(), gone = t > w("теперь"), press = cl01((t - w("давят") + 0.2) / 0.5), bend = cl01((t - w("гнут") + 0.2) / 0.5), cr = cl01((t - w("привычке") + 0.8) / 1.6);
      const xs = [-300, -100, 100, 300], ys = [-420, -140, 140, 420];
      return <g><Bg c="#14161d" /><Bx x={-430} y={-580} w={860} h={1160} c="#a8a49a" r={4} sw={8} />{Array.from({ length: 70 }, (_, i) => <circle key={i} cx={-400 + hash(i) * 800} cy={-550 + hash(i * 3) * 1100} r={5 + hash(i * 7) * 9} fill="#8a867c" />)}
        {xs.map((x) => <g key={"v" + x}><Ln d={`M${x} -560 V560`} w={gone ? 30 : 28} c={gone ? "#1a1c22" : O} />{gone ? null : <Ln d={`M${x} -560 V560`} w={16} c="#b5652d" />}</g>)}
        {ys.map((y) => <g key={"h" + y}><Ln d={`M-410 ${y} H410`} w={gone ? 30 : 28} c={gone ? "#1a1c22" : O} />{gone ? null : <Ln d={`M-410 ${y} H410`} w={16} c="#b5652d" />}</g>)}
        {press > 0 && !gone ? <g opacity={press}><Ln d="M0 -900 V-640" w={22} c="#ffc933" /><path d="M-40 -660 L0 -610 L40 -660Z" fill="#ffc933" stroke={O} strokeWidth={4} /></g> : null}
        {bend > 0 && !gone ? <g opacity={bend}><Ln d="M-640 -300 Q-560 0 -640 300" w={20} c="#ff4d57" /><Ln d="M640 -300 Q560 0 640 300" w={20} c="#ff4d57" /></g> : null}
        <path d="M-60 580 L-10 360 L-90 160 L10 -60 L-40 -260" fill="none" stroke={O} strokeWidth={9} strokeLinejoin="round" {...rv(cr)} />
        <Tag x={0} y={-500} text="АРМАТУРА" a={w("арматура") - 0.1} b={w("теперь") - 0.1} c="#ffc933" size={32} /><Tag x={0} y={-500} text="ПУСТЫЕ ТОННЕЛИ" a={w("теперь")} c="#ff4d57" fg="#fff" size={32} /></g>; };
    const Sc4: React.FC = () => { const t = useTs(); return <g><Sky id="m1s" c1="#8ab4d8" c2="#e4eef2" stars={0} /><g transform="translate(-900 0) scale(0.72)"><Panel t={t} cr={1} /></g><g transform="translate(900 0) scale(0.72)"><Panel t={t} cr={1} /></g><rect x={-3000} y={0} width={6000} height={900} fill="#8a8c84" /><Pth d="M-260 0 L260 0 L1500 900 L-1500 900Z" c="#4a4c54" /><Ln d="M-3000 0 H3000" w={5} /><Hero x={0} y={260} s={1.05} look={ME} seed={2} walk={1} expr="focus" gaze={[0, 0]} /></g>; };
    const Stairs: React.FC<{ kids?: React.ReactNode }> = ({ kids }) => <g><Bg c="#6a7a70" /><rect x={-1600} y={-1600} width={3200} height={900} fill="#a8b4a6" /><Ln d="M-1600 -700 H1600" w={6} />
      <Pth d={`M-1400 -840 ${Array.from({ length: 19 }, (_, i) => `H${-1400 + (i + 1) * 110} V${-840 + (i + 1) * 44}`).join(" ")} H1600 V1000 H-1400Z`} c="#8a8a84" />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-1350 + i * 220} cy={-822 + i * 88} r={9} fill="#2a2a2e" />)}<Bx x={960} y={-480} w={230} h={480} c="#7a5a3a" r={3} sw={6} /><Ci x={990} y={-240} r={14} c="#5a4030" sw={4} />{kids}</g>;
    const Sc5: React.FC = () => { const t = useTs(), k = cl01((t - p(5)) / 4), x = lerp(-640, 260, k); return <Stairs kids={<g><Hero x={x} y={-840 + (x + 1400) * 0.4 + 20} look={ME} seed={2} walk={1} expr="shock" gaze={[0.6, 0.3]} /><Hero x={790} y={30} look={DA} seed={5} expr="worry" gaze={[0.8, -0.1]} talk={1} handR={[150 + Math.abs(Math.sin(t * 9)) * 26, -420]} handL={[-90, -300]} /></g>} />; };
    const Sc5b: React.FC = () => { const t = useTs(), k = ease((t - w("выбегаете") + 0.2) / 4); return <g><Sky id="m1y" c1="#8ab4d8" c2="#e4eef2" stars={0} /><Panel t={t} cr={1} drop={w("балконы") - 0.2} /><rect x={-3000} y={0} width={6000} height={900} fill="#6a6c60" /><Ln d="M-3000 0 H3000" w={5} />
      <Hero x={lerp(-60, -520, k)} y={300} s={1.1} look={ME} seed={2} walk={1} expr="shock" gaze={[0.7, -0.4]} /><Hero x={lerp(160, -250, k)} y={340} s={1.08} look={DA} seed={5} walk={1} expr="shock" gaze={[0.7, -0.4]} /></g>; };
    const Sc6: React.FC = () => <g><Sky id="m1r" c1="#9ab8d0" c2="#e8ecec" stars={0} /><Skyline lit={false} c="#8a92a0" y={-40} seed={4} /><rect x={-3000} y={-40} width={6000} height={1200} fill="#4a4c54" /><Ln d="M-3000 -40 H3000" w={5} />
      <Pile x={-560} y={140} c="#c9302a" s={0.72} i={1} /><Pile x={470} y={300} c="#2a5aa0" s={0.86} i={2} /><Pile x={-140} y={560} c="#e8c05a" s={1.02} i={3} /></g>;
    const Sc6b: React.FC = () => { const t = useTs(), k = ease((t - w("складывается") + 0.3) / 3), m = -150 + k * 620;
      return <g><Sky id="m1b" c1="#9ab8d0" c2="#e8ecec" stars={0} /><Skyline lit={false} c="#a0a8b4" y={-60} seed={7} /><Sea y={120} t={t} c="#4a7a9a" /><Pth d="M-1600 -60 L-900 -60 L-760 200 L-1600 200Z" c="#6a7a5a" /><Pth d="M1600 -60 L900 -60 L760 200 L1600 200Z" c="#6a7a5a" />
        {[-520, 520].map((x) => <Bx key={x} x={x - 40} y={-150} w={80} h={330} c="#9a968c" r={2} sw={6} />)}
        <Pth d={`M-1000 -190 L-520 -190 L0 ${m - 40} L0 ${m + 20} L-520 -130 L-1000 -130Z`} c="#b0aca2" /><Pth d={`M1000 -190 L520 -190 L0 ${m - 40} L0 ${m + 20} L520 -130 L1000 -130Z`} c="#a8a49a" />
        {k > 0.7 ? <Soft x={0} y={160} r={420} c="#e8e8f0" o={(k - 0.7) * 1.6} /> : null}</g>; };
    const Sc6c: React.FC = () => { const t = useTs(), a = w("высоко") - 0.2, cut = w("обрывается"), u = cl01((Math.min(t, cut) - a) / 3.4) * 0.7, x2 = lerp(-1000, 900, u), y2 = lerp(-900, -1500, u), fade = cl01((t - cut) / 3);
      return <g><Sky id="m1c" c1="#6aa0d0" c2="#cfe2ee" stars={0} /><path d={`M-1000 -900 L${x2} ${y2}`} stroke="#fff" strokeWidth={22 + fade * 30} strokeLinecap="round" opacity={0.85 - fade * 0.5} />
        {t < cut ? <g transform={`translate(${x2} ${y2}) rotate(-17)`}><Pth d="M-30 -6 L34 -4 L40 0 L34 4 L-30 6Z" c="#f4f6fa" sw={3} /><Pth d="M-6 -4 L-20 -30 L6 -4Z" c="#f4f6fa" sw={3} /><Pth d="M-6 4 L-20 30 L6 4Z" c="#f4f6fa" sw={3} /></g> : null}
        <Skyline lit={false} c="#5a6270" y={0} seed={2} /></g>; };
    const Sc6d: React.FC = () => <g><Sky id="m1d" c1="#8ab4d8" c2="#e4eef2" stars={0} /><g transform="translate(0 -60) scale(0.55)" opacity={0.85}><Panel t={99} cr={1} drop={0} /></g><rect x={-3000} y={0} width={6000} height={900} fill="#6a6c60" /><Ln d="M-3000 0 H3000" w={5} />
      <Hero x={90} y={160} s={1.15} look={ME} seed={2} expr="sad" gaze={[0, -0.3]} handL={[-90, -300]} handR={[90, -300]} /><Hero x={-140} y={170} s={1.12} look={DA} seed={5} expr="sad" gaze={[-0.9, 0.2]} handR={[230, -500]} handL={[-90, -320]} /></g>;
    const Sc7: React.FC = () => { const t = useTs(), a = w("движется") - 0.4, u = cl01((t - a) / 9);
      return <g><Sky id="m1n" c1="#03040c" c2="#0c1430" stars={1} /><g transform="rotate(-24)">{[[160, 0.08], [90, 0.1], [40, 0.12]].map(([ry, o], i) => <ellipse key={i} cx={0} cy={-1050} rx={1800} ry={ry} fill="#b8c4f0" opacity={o} />)}{Array.from({ length: 260 }, (_, i) => <circle key={i} cx={-1700 + hash(i * 5) * 3400} cy={-1050 + (hash(i * 9) + hash(i * 13) - 1) * 150} r={1.5 + hash(i) * 3} fill="#fff" opacity={0.5 + hash(i * 2) * 0.5} />)}</g>
        <Soft x={lerp(-1000, 1000, u)} y={lerp(-1250, -1450, u)} r={50} c="#fff" o={0.6} /><circle cx={lerp(-1000, 1000, u)} cy={lerp(-1250, -1450, u)} r={7} fill="#fff" />
        {[-900, -420, 640, 1050].map((x, i) => <g key={x}><Ln d={`M${x} 0 V-260`} w={22} c="#0a0e14" /><circle cx={x} cy={-360 - (i % 2) * 40} r={170 + (i % 2) * 40} fill="#0c141a" /></g>)}<rect x={-3000} y={0} width={6000} height={900} fill="#0e1a16" />
        <g transform="translate(-300 40) rotate(90) scale(0.5)"><Hero x={0} y={0} noShadow look={ME} seed={2} expr="think" gaze={[-1, 0]} /></g><g transform="translate(300 60) rotate(-90) scale(0.5)"><Hero x={0} y={0} noShadow look={DA} seed={5} expr="neutral" gaze={[1, 0]} /></g>
        <Tag x={0} y={-1500} text="СПУТНИКОВ БОЛЬШЕ НЕТ" a={w("спутников")} c="#ff4d57" fg="#fff" size={32} /></g>; };
    return { hud: (t) => t < p(7) ? "ДЕНЬ 1 · 07:40" : "ДЕНЬ 1 · НОЧЬ",
      beats: [[0, Sc0, "#8ab4d8", -120, -620, 0.62, 0.7], [p(1), Sc1, "#cfe0e4", 160, -470, 0.95, 1.12], [w("телефон") - 0.2, Sc1p, "#22262e", 0, 0, 1, 1.1], [w("дверца") - 0.3, Sc1k, "#c9b48a", 280, -430, 0.82, 0.9],
        [p(2), Sc2, "#2a2a30", 0, -560, 0.8, 0.92], [p(3), Sc3, "#14161d", 0, -60, 0.86, 1.0], [p(4), Sc4, "#8ab4d8", 0, -300, 0.62, 0.72], [p(5), Sc5, "#6a7a70", 320, -420, 0.62, 0.68], [w("выбегаете") - 0.2, Sc5b, "#8ab4d8", -120, -640, 0.62, 0.66],
        [p(6), Sc6, "#9ab8d0", 0, -160, 0.74, 0.86], [w("вдалеке") - 0.2, Sc6b, "#9ab8d0", 0, -120, 0.7, 0.8], [w("высоко") - 0.2, Sc6c, "#6aa0d0", 0, -1000, 0.7, 0.8], [w("даша", 1) - 0.1, Sc6d, "#8ab4d8", -20, -460, 1.0, 1.15], [p(7), Sc7, "#03040c", 0, -520, 0.72, 0.8, 0, -900]],
      rules: [[w("вот"), p(5), "БЕТОН БЕЗ ЖЕЛЕЗА — ЭТО КАМЕНЬ|УХОДИ ИЗ ДОМА ВЫШЕ 1-ГО ЭТАЖА"]],
      hits: [[w("кран"), "pop", 0.4], [w("рассыпается"), "swish", 0.35], [w("дверца"), "thud", 0.4], [w("гаснет"), "down", 0.4], [w("стонет"), "boom2", 0.45], [w("теперь"), "sting", 0.35], [w("балконы"), "thud", 0.5], [w("балконы") + 0.9, "thud", 0.45], [w("складывается"), "boom2", 0.45], [w("обрывается"), "sting", 0.4], [w("движется"), "riser", 0.3], [w("спутников"), "boom2", 0.5]],
      real: [[w("кран"), "tea_pour", 0.22], [p(6), "steppe_wind", 0.12], [p(7), "steppe_wind", 0.1]] };
  } });
