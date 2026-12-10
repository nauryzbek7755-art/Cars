// HD-каркас серии в духе лучших конкурентов: сцена занимает верх кадра и ничем не закрыта,
// снизу тёмное поле с субтитрами и маленькими карточками, сверху одна тонкая строка-HUD и чип текущего правила.
// Серия — набор сцен со своей камерой; между сценами — быстрый «вжух» (смаз по горизонтали).
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, ease, fontFamily, TCtx, hash } from "./lib";
import { RW, RH, R, CamKey, mono } from "./rkit";
import { camAt } from "./dkit";
import { Fin } from "./RFin";
import { makeSubs2 } from "./Subs2";
import { EndCard, PartTag, SfxLayer, dedupe, Sfx, Acc } from "./SShell";
import { O } from "./hd";

const cl01 = (k: number) => Math.max(0, Math.min(1, k));
export const FOCUS_Y = 600;               // где на экране оказывается точка фокуса камеры
export const SCENE_BOTTOM = 1200;          // ниже начинается тёмное поле
export const HCam = createContext({ x: 0, y: 0, z: 1 });
export const useCam = () => useContext(HCam);

export type Scene = { a: number; b: number; keys: CamKey[]; El: React.FC; move?: number; bg?: string; whip?: number };
export type HCfg = {
  fin: Fin; voice: string; music: string; amb?: [number, number, string, number][]; part: number; series: string;
  scenes: Scene[]; hud: (t: number) => string; rules: { a: number; b: number; n: number; text: string }[];
  checklist?: { a: number; b: number; title: string; items: string[] }; cards?: React.FC; end?: { top: string; title: string; q: string }; black?: number; partTag?: boolean; extra?: React.FC; acc: Acc; sfx: Sfx[];
};

// подпись на объекте мира: пилюля с выноской-пунктиром к точке (px,py); размер не зависит от зума
// free — бирка внутри вложенного transform (экран телефона и т. п.), где координаты не мировые: защиту зон не применять
export const Tag: React.FC<{ x: number; y: number; px?: number; py?: number; text: string; a: number; b?: number; c?: string; fg?: string; size?: number; free?: boolean }> = ({ x, y, px, py, text, a, b = 999, c = "#ffc933", fg = O, size = 30, free }) => {
  const t = useCurrentFrame() / FPS, cam = useCam(); if (t < a || t > b + 0.3) return null;
  const k = ease((t - a) / 0.25) * cl01((b + 0.3 - t) / 0.3), sc = 1 / cam.z, w = text.length * size * 0.82 + 44;
  // 16:9: бирка не залезает под плашку дня и чип правила и не уходит за край кадра
  const vw = (cam as { vw?: number }).vw; if (vw) { const fy = (cam as { fy?: number }).fy ?? 500; const minY = cam.y + (150 - fy) / cam.z; if (y < minY) y = minY;
    const half = (w / 2 + 40) / cam.z, lo = cam.x - (vw / 2) / cam.z + half, hi = cam.x + (vw / 2) / cam.z - half; if (lo < hi) x = Math.max(lo, Math.min(hi, x)); }
  // 9:16: та же защита — ниже плашки дня (низ на 102 px), выше тёмного поля субтитров, внутри ширины кадра
  else if (!free) { const hy = size * 0.95, minY = cam.y + (118 + hy - FOCUS_Y) / cam.z, maxY = cam.y + (SCENE_BOTTOM - 12 - hy - FOCUS_Y) / cam.z;
    if (minY < maxY) y = Math.max(minY, Math.min(maxY, y));
    const hw = (w / 2 + 24) / cam.z, lo = cam.x - 540 / cam.z + hw, hi = cam.x + 540 / cam.z - hw; if (lo < hi) x = Math.max(lo, Math.min(hi, x)); }
  return <g opacity={k}>
    {px !== undefined && py !== undefined ? <g><line x1={x} y1={y} x2={px} y2={py} stroke="#fff" strokeWidth={3.5 * sc} strokeDasharray={`${10 * sc} ${8 * sc}`} /><circle cx={px} cy={py} r={9 * sc} fill={c} stroke={O} strokeWidth={3 * sc} /></g> : null}
    <g transform={`translate(${x} ${y}) scale(${sc * (0.7 + 0.3 * k)})`}>
      <rect x={-w / 2 + 4} y={-size * 0.95 + 6} width={w} height={size * 1.9} rx={size * 0.95} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={size * 0.95} fill={c} stroke={O} strokeWidth={4} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={size} fill={fg} letterSpacing={1}>{text}</text>
    </g>
  </g>;
};
// размерная линия «20 М» как у конкурента — между двумя точками мира
export const Measure: React.FC<{ x1: number; x2: number; y: number; text: string; a: number; b?: number }> = ({ x1, x2, y, text, a, b = 999 }) => {
  const t = useCurrentFrame() / FPS, cam = useCam(); if (t < a || t > b + 0.3) return null;
  const k = ease((t - a) / 0.4), sc = 1 / cam.z, xm = x1 + (x2 - x1) * k;
  return <g><line x1={x1} y1={y} x2={xm} y2={y} stroke="#ffc933" strokeWidth={5 * sc} strokeDasharray={`${16 * sc} ${10 * sc}`} />
    {k > 0.6 ? <Tag x={(x1 + x2) / 2} y={y} text={text} a={a + 0.25} b={b} c="#1c1a22" fg="#ffc933" size={30} /> : null}</g>;
};

const Whip: React.FC<{ id: string; k: number; children: React.ReactNode }> = ({ id, k, children }) => {
  if (k <= 0.001) return <>{children}</>;
  return <g><defs><filter id={id} x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation={`${60 * k} ${2 * k}`} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>;
};

const SceneView: React.FC<{ s: Scene; i: number; t: number }> = ({ s, i, t }) => {
  const W = s.whip ?? 0.22;
  const c = camAt(s.keys, t, s.move ?? 1.6);
  const hx = Math.sin(t * 0.7 + i) * 4, hy = Math.cos(t * 0.53 + i) * 3;      // «дыхание» ручной камеры
  const kin = cl01((t - s.a) / W), kout = cl01((t - (s.b - W * 0.5)) / (W * 0.5));
  const dx = (1 - ease(kin)) * 520 - ease(kout) * 520, blur = Math.max(1 - kin, kout);
  return <HCam.Provider value={c}>
    <Whip id={`wh${i}`} k={blur}>
      <g transform={`translate(${dx} 0)`}>
        <rect x={-600} y={0} width={RW + 1200} height={RH} fill={s.bg ?? "#151821"} />
        <g transform={`translate(${RW / 2 + hx} ${FOCUS_Y + hy}) scale(${c.z}) translate(${-c.x} ${-c.y})`}><s.El /></g>
      </g>
    </Whip>
  </HCam.Provider>;
};

const Hud: React.FC<{ text: string }> = ({ text }) => {
  const w = text.length * 19 + 60;
  return <g transform="translate(540 74)"><rect x={-w / 2} y={-28} width={w} height={56} rx={10} fill="#0d0e13" opacity={0.82} stroke="#2c3040" strokeWidth={2} />
    <text y={10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#f2d36a" letterSpacing={3}>{text}</text></g>;
};
const RuleChip: React.FC<{ n: number; text: string; a: number; b: number }> = ({ n, text, a, b }) => {
  const t = useCurrentFrame() / FPS; if (t < a || t > b + 0.3) return null;
  const k = ease((t - a) / 0.3) * cl01((b + 0.3 - t) / 0.3), pulse = t - a < 0.6 ? 1 + 0.12 * Math.sin((t - a) / 0.6 * Math.PI) : 1;
  const txt = `${n} · ${text}`, w = txt.length * 21 + 56;
  return <g transform={`translate(540 150) scale(${k * pulse})`} opacity={k}>
    <rect x={-w / 2 + 4} y={-24} width={w} height={52} rx={26} fill="#000" opacity={0.35} />
    <rect x={-w / 2} y={-28} width={w} height={52} rx={26} fill="#ffc933" stroke={O} strokeWidth={4} />
    <text y={8} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill={O}>{txt}</text></g>;
};
// чек-лист в нижнем поле
const BottomList: React.FC<{ a: number; b: number; title: string; items: string[] }> = ({ a, b, title, items }) => {
  const t = useCurrentFrame() / FPS; if (t < a || t > b + 0.4) return null;
  const k = ease((t - a) / 0.3) * cl01((b + 0.3 - t) / 0.3), h = 90 + items.length * 64;
  return <g transform={`translate(540 ${1520 + h / 2}) scale(${0.9 + 0.1 * k})`} opacity={k}>
    <rect x={-380} y={-h / 2} width={760} height={h} rx={18} fill="#14161d" stroke="#2c3040" strokeWidth={3} />
    <rect x={-380} y={-h / 2} width={760} height={56} rx={18} fill="#ffc933" /><rect x={-380} y={-h / 2 + 30} width={760} height={26} fill="#ffc933" />
    <text y={-h / 2 + 39} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill={O} letterSpacing={6}>{title}</text>
    {items.map((it, i) => { const on = t > a + 0.35 + i * 0.3, kk = ease((t - a - 0.35 - i * 0.3) / 0.25), yy = -h / 2 + 100 + i * 64;
      return <g key={i}><text x={-330} y={yy + 12} fontFamily={fontFamily} fontWeight={900} fontSize={34} fill="#ffc933">{i + 1}</text>
        <text x={-290} y={yy + 12} fontFamily={fontFamily} fontWeight={900} fontSize={34} fill="#f4f6fb">{it}</text>
        <rect x={290} y={yy - 18} width={40} height={40} rx={8} fill={on ? R.green : "none"} stroke={on ? R.green : "#556"} strokeWidth={4} />
        {on ? <path d={`M298 ${yy + 2} l10 10 l16 -22`} fill="none" stroke="#0d1020" strokeWidth={6} strokeLinecap="round" strokeDasharray={50} strokeDashoffset={50 * (1 - kk)} /> : null}</g>; })}
  </g>;
};

export const makeH = (cfg: HCfg) => {
  const { fin } = cfg;
  const endAt = fin.P[fin.P.length - 1].e + 0.5;
  const Subs = makeSubs2(fin, cfg.black ?? endAt, cfg.acc, 1265);
  const sfx = dedupe(cfg.sfx);
  const speaking = (t: number) => fin.WD.some((w) => t > w.s - 0.15 && t < w.e + 0.2);
  const Ep: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    const live = cfg.scenes.map((s, i) => ({ s, i })).filter(({ s }) => t >= s.a - 0.001 && t < s.b + 0.001);
    const Cards = cfg.cards;
    return (
      <AbsoluteFill style={{ backgroundColor: "#0d0e13" }}>
        <svg width={RW} height={RH} viewBox={`0 0 ${RW} ${RH}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <TCtx.Provider value={{ t, lt: t }}>
            {live.map(({ s, i }) => <SceneView key={i} s={s} i={i} t={t} />)}
            <defs>
              <linearGradient id="hbot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d0e13" stopOpacity={0} /><stop offset="0.45" stopColor="#0d0e13" stopOpacity={0.88} /><stop offset="1" stopColor="#0d0e13" stopOpacity={0.97} /></linearGradient>
              <linearGradient id="htop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.45} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient>
              <radialGradient id="hvig" cx="50%" cy="32%" r="70%"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient>
            </defs>
            <rect x={0} y={0} width={RW} height={RH} fill="url(#hvig)" />
            <rect x={0} y={SCENE_BOTTOM - 120} width={RW} height={RH - SCENE_BOTTOM + 120} fill="url(#hbot)" />
            <rect x={0} y={0} width={RW} height={220} fill="url(#htop)" />
            {/* лёгкая плёночная зернистость */}
            <g opacity={0.05}>{Array.from({ length: 120 }, (_, i) => <rect key={i} x={hash(i + Math.floor(t * 30) * 13) * RW} y={hash(i * 3 + Math.floor(t * 30) * 7) * RH} width={2} height={2} fill="#fff" />)}</g>
            {t < endAt && (cfg.black === undefined || t < cfg.black) ? <Hud text={cfg.hud(t)} /> : null}
            {cfg.rules.map((r, i) => <RuleChip key={i} {...r} />)}
            {t < 3.2 ? <g transform="translate(0 -40)"><PartTag part={cfg.part} series={cfg.series} /></g> : null}
            {Cards ? <Cards /> : null}
            {cfg.checklist ? <BottomList {...cfg.checklist} /> : null}
            {cfg.end ? <EndCard from={endAt} {...cfg.end} /> : null}
            {cfg.black !== undefined && t >= cfg.black ? <rect x={0} y={0} width={RW} height={RH} fill="#000" /> : null}
          </TCtx.Provider>
        </svg>
        <Subs />
        <Audio src={staticFile(cfg.voice)} />
        <Audio src={staticFile(cfg.music)} volume={(f) => (f / FPS > endAt + 3 || (cfg.black !== undefined && f / FPS > cfg.black) ? 0 : speaking(f / FPS) ? 0.085 : 0.14)} loop />
        {(cfg.amb ?? []).map(([a, b, n, v], i) => <AmbSeq key={i} a={a} b={b} n={n} v={v} />)}
        <SfxLayer list={sfx} />
        {cfg.extra ? <cfg.extra /> : null}
      </AbsoluteFill>
    );
  };
  return Ep;
};
// эмбиент сцены с плавным входом и выходом
import { Sequence } from "remotion";
const AmbSeq: React.FC<{ a: number; b: number; n: string; v: number }> = ({ a, b, n, v }) => (
  <Sequence from={Math.max(0, Math.round(a * FPS))} durationInFrames={Math.max(1, Math.round((b - a) * FPS))} layout="none">
    <Audio src={staticFile(`sfx/${n}.wav`)} loop volume={(f) => v * Math.min(1, f / 9) * Math.min(1, ((b - a) * FPS - f) / 9)} />
  </Sequence>
);
