// Музыка серии с обрывом: глохнет на слове и возвращается (за 2 с) в начале абзаца. Для сюжетов «звук исчез», «всё замерло».
//   node tools/musiccut.mjs <id> <слово> <номер абзаца возврата>  → public/ep<id>/music.wav; в mkEp: music: "ep<id>/music.wav"
// Запускать после озвучки: время берётся из настоящих таймингов.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const [id, word, para] = process.argv.slice(2);
const W = JSON.parse(fs.readFileSync(`src/ep${id}/words.json`, "utf8")), P = JSON.parse(fs.readFileSync(`src/ep${id}/paras.json`, "utf8"));
const hit = W.find((x) => x.t.toLowerCase().replace(/ё/g, "е").replace(/[^\p{L}\p{N}]/gu, "").startsWith(word));
if (!hit) { console.log("нет слова", word); process.exit(1); }
const cut = hit.s, back = P[+para].s;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-stream_loop", "3", "-i", "public/rmusic.wav", "-af", `volume='if(lt(t,${cut}),1,if(lt(t,${back}),0,min(1,(t-${back})/2)))':eval=frame`, "-t", "240", `public/ep${id}/music.wav`]);
console.log(`ep${id}: музыка молчит ${cut.toFixed(2)}–${back.toFixed(2)} с`);
