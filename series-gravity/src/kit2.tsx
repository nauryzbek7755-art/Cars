// Общие детали серий 4–10 (второй вариант): герои, стол с ноутбуком, кабинет партнёрки, экран рекламы, графики.
import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FPS, ease, pop, lerp, hash, fmt, useT, Person, Phone, Panel, T, makeHud } from "./lib";

export const DIMON = { body: C.green, hair: "slick" as const, glasses: true };
export const MOM = { body: "#c9577a", hair: "slick" as const, hairC: "#5a3a2a" };
export const KIRA = { body: "#8b4ad9", hair: "slick" as const, hairC: "#3a2a2a", glasses: true };

// at() без падения: если слово озвучено иначе — доля абзаца
export const safeAt = (at: (i: number, re: RegExp, n?: number) => number, P: { s: number; e: number }[]) =>
  (i: number, re: RegExp, frac = 0.3, n = 0) => { try { return at(i, re, n); } catch { return P[i].s + (P[i].e - P[i].s) * frac; } };

// число, которое набегает от a до b за d секунд с момента from
export const roll = (t: number, from: number, a: number, b: number, d = 0.9) => Math.round(lerp(a, b, ease((t - from) / d)));

// шапка: день слева, «чистыми» справа
export const dayHud = (day: (t: number) => number, net: (t: number) => number, label = "ЧИСТЫМИ") =>
  makeHud((t) => `ДЕНЬ ${day(t)} ИЗ 30`, (t) => { const v = net(t); return { label, value: `${v < 0 ? "−" : ""}${fmt(Math.abs(v))} / 10 000`, color: v < 0 ? C.red : v >= 10000 ? C.green : C.yellow }; });

// стол с ноутбуком; children — содержимое экрана (координаты 0..w, 0..h)
export const Desk: React.FC<{ y?: number; lx?: number; lw?: number; lh?: number; children?: React.ReactNode; mug?: boolean; note?: string }> = ({ y = 1060, lx = 540, lw = 620, lh = 400, children, mug = true, note }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <g transform={`translate(${lx} ${y})`}>
        <rect x={-lw / 2 - 14} y={-lh - 30} width={lw + 28} height={lh + 30} rx={22} fill="#2a3352" />
        <rect x={-lw / 2} y={-lh - 16} width={lw} height={lh} rx={10} fill="#0a1024" />
        <g transform={`translate(${-lw / 2} ${-lh - 16})`}>{children}</g>
        <circle cx={0} cy={-lh - 23} r={4} fill="#4c5a86" />
        <path d={`M${-lw / 2 - 60} 0 L${lw / 2 + 60} 0 L${lw / 2 + 20} 26 L${-lw / 2 - 20} 26Z`} fill="#3a4466" />
        <rect x={-70} y={4} width={140} height={10} rx={5} fill="#232b47" />
      </g>
      <rect x={60} y={y + 20} width={960} height={36} rx={8} fill="#6b4a34" /><rect x={60} y={y + 50} width={960} height={10} fill="#000" opacity={0.25} />
      <rect x={110} y={y + 56} width={26} height={200} fill="#4d3524" /><rect x={944} y={y + 56} width={26} height={200} fill="#4d3524" />
      {mug ? <g transform={`translate(905 ${y + 20})`}><rect x={-34} y={-70} width={68} height={70} rx={10} fill={C.white} /><path d="M34 -56 Q60 -50 34 -22" fill="none" stroke={C.white} strokeWidth={9} />
        {[0, 1].map((i) => <path key={i} d={`M${-10 + i * 18} -84 q-10 -18 0 -36`} fill="none" stroke="#fff" strokeOpacity={0.4 - ((f / 40 + i * 0.5) % 1) * 0.35} strokeWidth={5} strokeLinecap="round" />)}</g> : null}
      {note ? <g transform={`translate(170 ${y - 10}) rotate(-6)`}><rect x={-80} y={-70} width={160} height={110} rx={4} fill={C.yellow} /><text x={0} y={-12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={C.ink}>{note}</text><text x={0} y={22} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill={C.red}>К 30-МУ</text></g> : null}
    </g>
  );
};

// листок-цель на стене
export const GoalSheet: React.FC<{ x: number; y: number; s?: number; at?: number; done?: boolean }> = ({ x, y, s = 1, at: a = 0, done }) => {
  const { t } = useT(); const k = pop(t, a); if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(-3) scale(${k * s})`}>
      <rect x={-196} y={-126} width={400} height={260} rx={6} fill="#000" opacity={0.3} />
      <rect x={-200} y={-130} width={400} height={260} rx={6} fill="#f7f1df" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-180} y1={-50 + i * 50} x2={180} y2={-50 + i * 50} stroke="#9fb7e0" strokeWidth={2} />)}
      <rect x={-40} y={-146} width={80} height={30} fill="#e2d3a6" opacity={0.95} />
      <text x={0} y={-66} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={C.ink}>ЦЕЛЬ</text>
      <text x={0} y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={68} fill={C.red}>10 000</text>
      <text x={0} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={C.ink}>ЧИСТЫМИ К 30-МУ</text>
      {done ? <path d="M-150 -10 L-60 80 L170 -110" fill="none" stroke={C.green} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </g>
  );
};

// экран «кабинет партнёрки» внутри ноутбука/телефона: строки [подпись, значение, цвет]
export const Cabinet: React.FC<{ w: number; h: number; title?: string; rows: [string, string, string?][]; hold?: boolean }> = ({ w, h, title = "КАБИНЕТ ПАРТНЁРКИ", rows, hold }) => (
  <g>
    <rect width={w} height={h} fill="#0f1733" />
    <rect width={w} height={58} fill="#1c2750" /><circle cx={30} cy={29} r={12} fill={C.green} />
    <text x={54} y={39} fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={C.white}>{title}</text>
    {rows.map(([l, v, c], i) => <g key={i} transform={`translate(0 ${86 + i * ((h - 100) / Math.max(rows.length, 3))})`}>
      <rect x={20} y={0} width={w - 40} height={(h - 120) / Math.max(rows.length, 3)} rx={12} fill="#162043" />
      <text x={40} y={(h - 120) / Math.max(rows.length, 3) / 2 + 10} fontFamily="Montserrat" fontWeight={800} fontSize={26} fill={C.grey}>{l}</text>
      <text x={w - 40} y={(h - 120) / Math.max(rows.length, 3) / 2 + 12} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={c ?? C.white}>{v}</text>
    </g>)}
    {hold ? <text x={w - 30} y={40} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill={C.grey}>● В ХОЛДЕ</text> : null}
  </g>
);

// экран рекламного кабинета: бюджет, клики, цена клика, заказы
export const AdsScreen: React.FC<{ w: number; h: number; budget: string; clicks: string; cpc: string; orders: string; warn?: boolean; title?: string }> = ({ w, h, budget, clicks, cpc, orders, warn, title = "РЕКЛАМНЫЙ КАБИНЕТ" }) => {
  const cells: [string, string, string][] = [["БЮДЖЕТ", budget, C.white], ["КЛИКИ", clicks, C.white], ["ЦЕНА КЛИКА", cpc, warn ? C.red : C.yellow], ["ЗАКАЗЫ", orders, warn ? C.red : C.green]];
  return (
    <g>
      <rect width={w} height={h} fill="#0f1733" /><rect width={w} height={58} fill="#203063" />
      <rect x={18} y={16} width={26} height={26} rx={6} fill={C.blue} /><text x={56} y={39} fontFamily="Montserrat" fontWeight={900} fontSize={22} fill={C.white}>{title}</text>
      {cells.map(([l, v, c], i) => <g key={i} transform={`translate(${20 + (i % 2) * ((w - 50) / 2 + 10)} ${80 + Math.floor(i / 2) * ((h - 100) / 2)})`}>
        <rect width={(w - 50) / 2} height={(h - 120) / 2} rx={14} fill="#162043" stroke={warn && i >= 2 ? C.red : "none"} strokeWidth={4} />
        <text x={20} y={38} fontFamily="Montserrat" fontWeight={800} fontSize={20} fill={C.grey}>{l}</text>
        <text x={20} y={(h - 120) / 2 - 26} fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={c}>{v}</text>
      </g>)}
    </g>
  );
};

// приложение доставки на экране телефона
export const FoodApp: React.FC<{ w: number; h: number; promo?: boolean; banner?: string }> = ({ w, h, promo, banner = "ПЕРВЫЙ ЗАКАЗ СО СКИДКОЙ" }) => (
  <g>
    <rect width={w} height={h} fill="#fff4e6" /><rect width={w} height={90} fill={C.orange} />
    <text x={w / 2} y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={C.white}>ЕДА ЗА 30 МИНУТ</text>
    <rect x={20} y={110} width={w - 40} height={110} rx={18} fill={C.red} />
    <text x={w / 2} y={176} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={Math.min(28, (w - 60) / banner.length * 1.25)} fill={C.white}>{banner}</text>
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${20 + (i % 2) * ((w - 40) / 2 + 6)} ${240 + Math.floor(i / 2) * 200})`}>
      <rect width={(w - 52) / 2} height={180} rx={18} fill={C.white} stroke="#f0dcc2" strokeWidth={3} />
      <circle cx={(w - 52) / 4} cy={74} r={50} fill={["#e0652a", "#d9a23a", "#2a9f84", "#d64d78"][i]} />
      <ellipse cx={(w - 52) / 4} cy={60} rx={42} ry={18} fill="#f6d2ae" opacity={0.8} />
      <rect x={20} y={140} width={(w - 52) / 2 - 40} height={16} rx={8} fill="#e8d6bf" />
    </g>)}
    {promo ? <g transform={`translate(${w / 2} ${h - 70})`}><rect x={-(w - 60) / 2} y={-40} width={w - 60} height={80} rx={40} fill={C.green} /><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={C.ink}>КОД ПРИМЕНЁН ✓</text></g> : null}
  </g>
);

// пост в ленте с рекламным роликом
export const AdPost: React.FC<{ w: number; h: number; c?: string; hook: string; face?: boolean; dim?: number }> = ({ w, h, c = "#2f6fd6", hook, face = true, dim = 0 }) => (
  <g>
    <rect width={w} height={h} fill={c} />
    {face ? <g transform={`translate(${w / 2} ${h * 0.78}) scale(${w / 520})`}><Person x={0} y={0} s={0.9} box expr="smirk" /></g> : null}
    <rect x={18} y={70} width={w - 36} height={130} rx={16} fill="#05070f" opacity={0.75} />
    {hook.split("|").map((l, i) => <text key={i} x={w / 2} y={124 + i * 46} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={C.white}>{l}</text>)}
    <rect x={18} y={20} width={110} height={36} rx={10} fill="#05070f" opacity={0.7} /><text x={73} y={46} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill={C.yellow}>РЕКЛАМА</text>
    {[0, 1, 2].map((i) => <circle key={i} cx={w - 40} cy={h * 0.45 + i * 74} r={26} fill="#05070f" opacity={0.55} />)}
    {dim > 0 ? <rect width={w} height={h} fill="#000" opacity={dim} /> : null}
  </g>
);

// столбики: значения 0..1
export const Bars: React.FC<{ x: number; y: number; w: number; h: number; vals: number[]; cols: string[]; labels?: string[]; k?: number }> = ({ x, y, w, h, vals, cols, labels, k = 1 }) => {
  const bw = w / vals.length;
  return <g transform={`translate(${x} ${y})`}>{vals.map((v, i) => <g key={i}>
    <rect x={i * bw + bw * 0.15} y={-h} width={bw * 0.7} height={h} rx={12} fill="#0b1226" />
    <rect x={i * bw + bw * 0.15} y={-h * v * k} width={bw * 0.7} height={h * v * k} rx={12} fill={cols[i % cols.length]} />
    {labels ? <text x={i * bw + bw / 2} y={44} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={Math.min(30, bw * 0.3)} fill={C.grey}>{labels[i]}</text> : null}
  </g>)}</g>;
};

// бумажная купюра без знаков валют — просто «деньги» цветной пачкой
export const Cash: React.FC<{ x: number; y: number; s?: number; n?: number; rot?: number }> = ({ x, y, s = 1, n = 3, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i * 6} ${-i * 10})`}>
    <rect x={-70} y={-34} width={140} height={68} rx={8} fill="#3fae6a" stroke="#1f6e3f" strokeWidth={4} /><circle cx={0} cy={0} r={20} fill="none" stroke="#1f6e3f" strokeWidth={4} /></g>)}</g>
);

// облачко «клик» — курсор-рука
export const Cursor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 L0 56 L14 44 L24 66 L34 61 L24 40 L42 40Z" fill={C.white} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /></g>
);

export { FPS, hash };
