// Проверка серий перед рендером: node tools/v4check.cjs v4g v4o …
// ОШИБКА (код выхода 1): w("слово", n), которого нет в озвучке.
// ВНИМАНИЕ: w() цепляется за более длинное слово, хотя точное есть дальше (свет → «светят»);
//   компонент с пропом kids вызван с детьми внутри тега (дети молча пропадут);
//   строка карточки правила длиннее 36 знаков (шрифт подбирается сам, но мельчает), подпись выбора длиннее 18, бирка шире кадра.
const fs = require("fs");
const clean = (s) => s.toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9 -]/g, "");
let errors = 0, warns = 0;
const warn = (m) => { warns++; console.log("ВНИМАНИЕ " + m); };
for (const f of process.argv.slice(2)) {
  const src = fs.readFileSync(`src/${f}.tsx`, "utf8");
  // kids против children: <Comp ...>дети</Comp> у компонента, который читает только kids
  for (const m of src.matchAll(/const (\w+): React\.FC<\{([^}]*)\}>/g)) {
    const [, name, props] = m; if (!/\bkids\??:/.test(props) || /\bchildren\??:/.test(props)) continue;
    if (new RegExp(`</${name}>`).test(src)) warn(`${f}: <${name}>…</${name}> — у ${name} нет children, дети не нарисуются; передай их через kids={…}`);
  }
  for (const b of src.split(/export const \w+ = mkEp\(\{/).slice(1)) {
    const v = b.match(/voice: "(ep\w+)\//)[1]; let toks = JSON.parse(fs.readFileSync(`src/${v}/words.json`, "utf8")).map((x) => clean(x.t));
    const fix = b.match(/fix: (\[\[.*?\]\]),/); const rules = fix ? eval(fix[1]) : [];
    for (const [a, r] of rules.sort((x, y) => y[0].length - x[0].length)) { const seq = clean(a).split(" "); const out = []; for (let i = 0; i < toks.length; i++) { if (seq.every((s, j) => toks[i + j] === s)) { out.push(clean(r)); i += seq.length - 1; } else out.push(toks[i]); } toks = out; }
    const seen = new Set();
    for (const m of b.matchAll(/\bw\("([^"]+)"(?:, (\d+))?\)/g)) {
      const key = m[1], n = +(m[2] || 0), id = key + "#" + n; if (seen.has(id)) continue; seen.add(id);
      const hits = toks.filter((x) => x.startsWith(key));
      if (hits.length <= n) { errors++; console.log(`ОШИБКА ${v}: w("${key}", ${n}) — найдено ${hits.length}; похожие: ${[...new Set(toks.filter((x) => x.startsWith(key.slice(0, 3))))].slice(0, 6).join(" ")}`); continue; }
      if (hits[n] !== key) { const exact = hits.indexOf(key); if (exact >= 0) warn(`${v}: w("${key}"${n ? ", " + n : ""}) попадает в «${hits[n]}», а точное «${key}» — это w("${key}", ${exact})`); }
    }
    for (const m of b.matchAll(/rules: \[([\s\S]*?)\]\],/g)) for (const s of m[1].matchAll(/"([^"]+)"/g)) for (const line of s[1].split("|")) if (line.length > 36) warn(`${v}: строка правила длиннее 36 знаков (${line.length}) — шрифт карточки станет мельче 37 px: ${line}`);
    const ch = b.match(/choice: \[([\s\S]*?)\]\],/); if (ch) for (const s of ch[1].matchAll(/\["([^"]+)"/g)) if (s[1].length > 18) warn(`${v}: подпись выбора длиннее 18 знаков: ${s[1]}`);
    for (const m of b.matchAll(/<Tag ([^>]*?)\/>/g)) { const tx = m[1].match(/text="([^"]+)"/), sz = m[1].match(/size=\{(\d+)\}/); if (!tx) continue; const wpx = tx[1].length * (sz ? +sz[1] : 30) * 0.82 + 44; if (wpx > 1000) warn(`${v}: бирка «${tx[1]}» шире кадра (${Math.round(wpx)} px) — короче текст или меньше size`); }
  }
}
console.log(`checked: ошибок ${errors}, предупреждений ${warns}`);
process.exit(errors ? 1 : 0);
