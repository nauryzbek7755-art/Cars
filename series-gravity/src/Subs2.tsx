// Субтитры как у конкурента: фраза из 1–3 слов в одну-две строки, видна целиком;
// сказанное слово белое (или цветом акцента), ещё не сказанное — серое. Шрифт ~84 px, а не 124.
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, ease, fontFamily } from "./lib";
import { RW, R } from "./rkit";
import { Fin, buildToks } from "./RFin";

export type Acc = [RegExp, string][];
const clean = (s: string) => s.replace(/[^\p{L}\p{N}?! \-'’:]/gu, "").replace(/:(?!\d)|(?<!\d):/g, "").replace(/^-+|-+$/g, "").toUpperCase();
type SubOpt = { maxw?: number; maxc?: number; line?: number; size?: number; left?: number; width?: number };

export const makeSubs2 = (fin: Fin, endAt: number, acc: Acc, top = 1400, o: SubOpt = {}) => {
  const MAXW = o.maxw ?? 3, MAXC = o.maxc ?? 20, LINE = o.line ?? 11, SIZE = o.size ?? 84, LEFT = o.left ?? 60, WID = o.width ?? RW - 120;
  const toks = buildToks(fin.WD, fin.cl).map((w) => ({ ...w, u: clean(w.t) })).filter((w) => w.u.trim());
  // нарезка на фразы: не больше 3 слов и 20 букв, рвём на знаке препинания и на паузе
  const chunks: (typeof toks)[] = [];
  let cur: typeof toks = [];
  toks.forEach((w, i) => {
    const len = cur.reduce((n, x) => n + x.u.length + 1, 0) + w.u.length;
    if (cur.length && (cur.length >= MAXW || len > MAXC || w.s - cur[cur.length - 1].e > 0.35)) { chunks.push(cur); cur = []; }
    cur.push(w);
    if (/[.!?:;,—…]$/.test(w.raw.trim()) || i === toks.length - 1) { chunks.push(cur); cur = []; }
  });
  const colOf = (u: string) => { const c = fin.cl(u).toLowerCase(); for (const [re, cc] of acc) if (re.test(c)) return cc; return /\d/.test(u) ? R.gold : R.white; };
  const Subs: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    if (t > endAt) return null;
    let ci = -1; for (let k = 0; k < chunks.length; k++) { if (chunks[k][0].s - 0.04 <= t) ci = k; else break; }
    if (ci < 0) return null;
    const ch = chunks[ci], nx = chunks[ci + 1];
    if (t > ch[ch.length - 1].e + 0.4 && (!nx || nx.s - t > 0.05)) return null;
    // перенос: строка до 11 букв, максимум две строки
    const lines: (typeof ch)[] = [[]];
    for (const w of ch) { const L = lines[lines.length - 1]; const n = L.reduce((s, x) => s + x.u.length + 1, 0) + w.u.length; if (L.length && n > LINE && lines.length < 2) lines.push([w]); else L.push(w); }
    const k = ease((t - ch[0].s + 0.04) / 0.12);
    return (
      <div style={{ position: "absolute", left: LEFT, width: WID, top, textAlign: "center", transform: `translateY(${(1 - k) * 18}px)`, opacity: Math.min(1, k * 1.5) }}>
        {lines.map((L, li) => <div key={li} style={{ fontFamily, fontWeight: 900, fontSize: SIZE, lineHeight: 1.02, letterSpacing: 1 }}>
          {L.map((w, wi) => { const said = w.s - 0.04 <= t;
            return <span key={wi} style={{ color: said ? colOf(w.u) : "#9a9a9a", textShadow: "0 5px 14px rgba(0,0,0,0.75), 0 2px 0 rgba(0,0,0,0.6)" }}>{wi ? " " : ""}{w.u}</span>; })}
        </div>)}
      </div>
    );
  };
  return Subs;
};
