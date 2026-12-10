// HD-каркас для YouTube 16:9 (1920×1080): сцены во весь кадр со своей камерой, тонкий HUD слева сверху,
// чип нового правила справа сверху, субтитры внизу по фразам, эндкард. Звуки — настоящие записи (префикс «r:» → public/sfx_real/*.mp3)
// или чистые синтезированные (public/sfx/*.wav). Всё в меру: фон по сценам тихо, точечные звуки — только на событиях.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, ease, fontFamily, TCtx, hash } from "./lib";
import { CamKey, mono, R } from "./rkit";
import { camAt } from "./dkit";
import { Fin } from "./RFin";
import { makeSubs2 } from "./Subs2";
import { HCam } from "./HShell";
import { O } from "./hd";

export const WW = 1920, WH = 1080, WFOCUS = 500;
const cl01 = (k: number) => Math.max(0, Math.min(1, k));
export type WScene = { a: number; b: number; keys: CamKey[]; El: React.FC; move?: number; bg?: string; cut?: "whip" | "fade" | "cut" };
// звук: [секунда, имя, громкость, длительность?, с какой секунды файла?]
export type WSfx = [number, string, number, number?, number?];
export type WAmb = [number, number, string, number, number?];
const src = (n: string) => staticFile(n.startsWith("r:") ? `sfx_real/${n.slice(2)}.mp3` : `sfx/${n}.wav`);

const Whip: React.FC<{ id: string; k: number; children: React.ReactNode }> = ({ id, k, children }) => k <= 0.001 ? <>{children}</> :
  <g><defs><filter id={id} x="-10%" y="-5%" width="120%" height="110%"><feGaussianBlur stdDeviation={`${70 * k} ${2 * k}`} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>;

const SceneView: React.FC<{ s: WScene; i: number; t: number; P: { s: number; e: number }[] }> = ({ s, i, t, P }) => {
  const c0 = camAt(s.keys, t, s.move ?? 1.8);
  // динамика: внутри абзаца камера медленно наезжает, на каждом втором абзаце — резкий «склеечный» наезд
  let j = 0; while (j + 1 < P.length && P[j + 1].s - 0.05 <= t) j++;
  const mid = P[j].s > s.a + 0.3, pr = cl01((t - P[j].s) / Math.max(1, P[j].e - P[j].s));
  const c = { ...c0, z: c0.z * (mid && j % 2 ? 1.1 : 1) * (1 + 0.035 * pr), vw: WW, fy: WFOCUS };
  const hx = Math.sin(t * 0.6 + i) * 5, hy = Math.cos(t * 0.47 + i) * 3;
  const W = 0.26, cut = s.cut ?? "whip";
  const kin = cl01((t - s.a) / W), kout = cl01((t - (s.b - W * 0.5)) / (W * 0.5));
  const dx = cut === "whip" ? (1 - ease(kin)) * 760 - ease(kout) * 760 : 0, blur = cut === "whip" ? Math.max(1 - kin, kout) : 0;
  const op = cut === "fade" ? Math.min(ease(cl01((t - s.a) / 0.6)), 1 - ease(cl01((t - (s.b - 0.6)) / 0.6))) : 1;
  return <HCam.Provider value={c}>
    <g opacity={op}><Whip id={`ww${i}`} k={blur}><g transform={`translate(${dx} 0)`}>
      <rect x={-900} y={0} width={WW + 1800} height={WH} fill={s.bg ?? "#151821"} />
      <g transform={`translate(${WW / 2 + hx} ${WFOCUS + hy}) scale(${c.z}) translate(${-c.x} ${-c.y})`}><s.El /></g>
    </g></Whip></g>
  </HCam.Provider>;
};

const Hud: React.FC<{ text: string }> = ({ text }) => {
  const w = text.length * 17.5 + 56;
  return <g transform="translate(56 54)"><rect x={0} y={-26} width={w} height={52} rx={10} fill="#0d0e13" opacity={0.8} stroke="#2c3040" strokeWidth={2} />
    <text x={w / 2} y={9} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill="#f2d36a" letterSpacing={3}>{text}</text></g>;
};
const RuleChip: React.FC<{ n: number; text: string; a: number; b: number }> = ({ n, text, a, b }) => {
  const t = useCurrentFrame() / FPS; if (t < a || t > b + 0.3) return null;
  const k = ease((t - a) / 0.3) * cl01((b + 0.3 - t) / 0.3), pop = t - a < 0.6 ? 1 + 0.1 * Math.sin((t - a) / 0.6 * Math.PI) : 1;
  const txt = `RULE #${n} · ${text}`, w = txt.length * 19 + 60;
  return <g transform={`translate(${WW - 56 - w / 2} 56) scale(${k * pop})`} opacity={k}>
    <rect x={-w / 2 + 4} y={-22} width={w} height={52} rx={26} fill="#000" opacity={0.35} />
    <rect x={-w / 2} y={-26} width={w} height={52} rx={26} fill="#ffc933" stroke={O} strokeWidth={4} />
    <text y={9} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={27} fill={O}>{txt}</text></g>;
};
// список правил поверх кадра (рефрен)
const RuleList: React.FC<{ a: number; b: number; items: string[]; at: number[] }> = ({ a, b, items, at }) => {
  const t = useCurrentFrame() / FPS; if (t < a || t > b + 0.4) return null;
  const k = ease((t - a) / 0.4) * cl01((b + 0.4 - t) / 0.4), h = 110 + items.length * 70;
  return <g transform={`translate(${WW / 2 + 300} ${WFOCUS - 60}) scale(${0.78 + 0.07 * k})`} opacity={k}>
    <rect x={-560} y={-h / 2} width={1120} height={h} rx={22} fill="#14161d" opacity={0.94} stroke="#2c3040" strokeWidth={3} />
    <text y={-h / 2 + 62} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#ffc933" letterSpacing={8}>THE RULES</text>
    {items.map((it, i) => { const on = t > at[i], kk = ease((t - at[i]) / 0.3), yy = -h / 2 + 130 + i * 70;
      return <g key={i} opacity={0.35 + 0.65 * (on ? 1 : 0)}><text x={-500} y={yy + 12} fontFamily={fontFamily} fontWeight={900} fontSize={38} fill="#ffc933">{i + 1}</text>
        <text x={-450} y={yy + 12} fontFamily={fontFamily} fontWeight={900} fontSize={36} fill="#f4f6fb">{it}</text>
        <rect x={460} y={yy - 20} width={44} height={44} rx={9} fill={on ? R.green : "none"} stroke={on ? R.green : "#556"} strokeWidth={4} />
        {on ? <path d={`M469 ${yy + 2} l11 11 l18 -24`} fill="none" stroke="#0d1020" strokeWidth={6} strokeLinecap="round" strokeDasharray={50} strokeDashoffset={50 * (1 - kk)} /> : null}</g>; })}
  </g>;
};
const EndCard: React.FC<{ from: number; top: string; title: string; q: string }> = ({ from, top, title, q }) => {
  const t = useCurrentFrame() / FPS; if (t < from) return null;
  const k = ease((t - from) / 0.6), L = title.split("|");
  return <g opacity={k}><rect width={WW} height={WH} fill="#05070f" />
    <text x={WW / 2} y={330} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill="#8a90a8" letterSpacing={10}>{top}</text>
    {L.map((ln, i) => <text key={i} x={WW / 2} y={470 + i * 120} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={112} fill={i === L.length - 1 ? R.red : R.white}>{ln}</text>)}
    {q.split("|").map((ln, i) => <text key={i} x={WW / 2} y={470 + L.length * 120 + 60 + i * 56} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill="#ffc933">{ln}</text>)}
    <g transform={`translate(${WW / 2} 930)`}><rect x={-300} y={-50} width={600} height={100} rx={50} fill={R.red} /><text y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill="#fff">SUBSCRIBE</text></g>
  </g>;
};

export type WCfg = {
  fin: Fin; voice: string; music: string; musicVol?: [number, number]; scenes: WScene[]; hud: (t: number) => string;
  rules: { n: number; text: string; a: number; b: number }[]; list?: { a: number; b: number; items: string[]; at: number[] };
  overlay?: React.FC; end?: { top: string; title: string; q: string }; acc: [RegExp, string][]; sfx: WSfx[]; amb: WAmb[];
};
export const makeW = (cfg: WCfg) => {
  const { fin } = cfg;
  const endAt = fin.P[fin.P.length - 1].e + 0.6;
  const Subs = makeSubs2(fin, endAt, cfg.acc, 900, { maxw: 6, maxc: 34, line: 30, size: 62, left: 160, width: WW - 320 });
  const speaking = (t: number) => fin.WD.some((w) => t > w.s - 0.15 && t < w.e + 0.2);
  const [mv1, mv2] = cfg.musicVol ?? [0.07, 0.12];
  const Ep: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    const live = cfg.scenes.map((s, i) => ({ s, i })).filter(({ s }) => t >= s.a - 0.001 && t < s.b + 0.001);
    const Ov = cfg.overlay;
    return <AbsoluteFill style={{ backgroundColor: "#0d0e13" }}>
      <svg width={WW} height={WH} viewBox={`0 0 ${WW} ${WH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <TCtx.Provider value={{ t, lt: t }}>
          {live.map(({ s, i }) => <SceneView key={i} s={s} i={i} t={t} P={fin.P} />)}
          <defs>
            <linearGradient id="wbot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.62} /></linearGradient>
            <radialGradient id="wvig" cx="50%" cy="45%" r="75%"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.4} /></radialGradient>
          </defs>
          <rect width={WW} height={WH} fill="url(#wvig)" />
          <rect y={WH - 300} width={WW} height={300} fill="url(#wbot)" />
          <g opacity={0.045}>{Array.from({ length: 160 }, (_, i) => <rect key={i} x={hash(i + Math.floor(t * 30) * 13) * WW} y={hash(i * 3 + Math.floor(t * 30) * 7) * WH} width={2} height={2} fill="#fff" />)}</g>
          {Ov ? <Ov /> : null}
          {t < endAt ? <Hud text={cfg.hud(t)} /> : null}
          {cfg.rules.map((r, i) => <RuleChip key={i} {...r} />)}
          {cfg.list ? <RuleList {...cfg.list} /> : null}
          {cfg.end ? <EndCard from={endAt} {...cfg.end} /> : null}
        </TCtx.Provider>
      </svg>
      <Subs />
      <Audio src={staticFile(cfg.voice)} />
      <Audio src={staticFile(cfg.music)} loop volume={(f) => (f / FPS > endAt + 6 ? 0 : speaking(f / FPS) ? mv1 : mv2)} />
      {cfg.amb.map(([a, b, n, v, from], i) => <Sequence key={`a${i}`} from={Math.max(0, Math.round(a * FPS))} durationInFrames={Math.max(1, Math.round((b - a) * FPS))} layout="none">
        <Audio src={src(n)} loop startFrom={Math.round((from ?? 0) * FPS)} volume={(f) => v * Math.min(1, f / 24) * Math.min(1, ((b - a) * FPS - f) / 24)} /></Sequence>)}
      {cfg.sfx.map(([s, n, v, d, from], i) => <Sequence key={`s${i}`} from={Math.max(0, Math.round(s * FPS))} durationInFrames={Math.round((d ?? 4) * FPS)} layout="none">
        <Audio src={src(n)} startFrom={Math.round((from ?? 0) * FPS)} volume={(f) => v * Math.min(1, ((d ?? 4) * FPS - f) / 8)} /></Sequence>)}
    </AbsoluteFill>;
  };
  return Ep;
};
