// Рекламный баннер в середину серии: стоп-кадр на ближайшей к середине смене сцены, поверх — фото или видео баннера.
//   node tools/banner.mjs <баннер.mp4|.png|.jpg|-> <папка> <src.mp4> <имя> [<src2.mp4> <имя2> …]
// Видео-баннер идёт целиком (не дольше 8 с) со своим звуком. Фото висит 3,5 с с мягким появлением и звуком chime.
// «-» вместо баннера: серия копируется как есть. Длина и точка вставки пишутся в <папка>/banner_log.txt.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const [BAN, OUT, ...pairs] = process.argv.slice(2);
if (!BAN || !OUT || pairs.length < 2) { console.log("node tools/banner.mjs <баннер|-> <папка> <src.mp4> <имя> …"); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const dur = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString();
const hasAudio = (f) => execFileSync("ffprobe", ["-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", f]).toString().trim() !== "";
const stderr = (args) => spawnSync("ffmpeg", args, { encoding: "utf8", maxBuffer: 1e8 }).stderr;
const isImg = BAN !== "-" && /\.(png|jpe?g|webp)$/i.test(BAN);
const D = BAN === "-" ? 0 : isImg ? 3.5 : Math.min(8, dur(BAN)), N = Math.round(D * 30);
const banAudio = BAN !== "-" && !isImg && hasAudio(BAN);
const log = [];
for (let i = 0; i < pairs.length; i += 2) {
  const [src, n] = [pairs[i], pairs[i + 1]], dst = path.join(OUT, n + ".mp4"), L = dur(src);
  if (BAN === "-") { fs.copyFileSync(src, dst); log.push(`${n}\t${L.toFixed(2)}\tбез баннера`); console.log(log.at(-1)); continue; }
  // ближайшая к середине смена сцены, последний целый кадр перед ней
  const cuts = [...stderr(["-hide_banner", "-i", src, "-vf", "select='gt(scene,0.08)',showinfo", "-an", "-f", "null", "-"]).matchAll(/pts_time:([\d.]+)/g)].map((m) => +m[1]);
  const mid = L / 2, near = cuts.filter((t) => Math.abs(t - mid) < L * 0.2).sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid));
  const T = near.length ? +(near[0] - 0.17).toFixed(2) : +mid.toFixed(2);
  // баннер вписывается в 960×1100 по центру кадра, стоп-кадр под ним затемняется
  const fit = "scale=w='if(gt(a,960/1100),960,-2)':h='if(gt(a,960/1100),-2,1100)'";
  const ban = isImg ? `[1:v]${fit},format=yuva420p,fps=30,trim=end_frame=${N},setpts=N/30/TB,fade=in:st=0:d=0.3:alpha=1[b]` : `[1:v]fps=30,${fit},format=yuva420p,trim=end_frame=${N},setpts=N/30/TB[b]`;
  const fc = `[0:v]split=3[va][vb][vf];[va]trim=0:${T},setpts=PTS-STARTPTS[v1];[vb]trim=start=${T},setpts=PTS-STARTPTS[v2];` +
    `[vf]trim=start=${T},setpts=PTS-STARTPTS,trim=end_frame=1,loop=loop=${N - 1}:size=1:start=0,setpts=N/30/TB,fps=30,drawbox=x=0:y=0:w=iw:h=ih:color=black@0.45:t=fill[fr];` +
    `${ban};[fr][b]overlay=(W-w)/2:(H-h)/2-60:eof_action=pass,format=yuv420p[v3];[v1][v3][v2]concat=n=3:v=1:a=0[v];` +
    `[0:a]aresample=48000,asplit=2[aa][ab];[aa]atrim=0:${T},asetpts=PTS-STARTPTS[a1];[ab]atrim=start=${T},asetpts=PTS-STARTPTS[a2];` +
    `[${banAudio ? "1:a" : "2:a"}]aresample=48000,apad,atrim=0:${D},asetpts=PTS-STARTPTS[a3];[a1][a3][a2]concat=n=3:v=0:a=1[a]`;
  const inBan = isImg ? ["-loop", "1", "-t", String(D + 0.5), "-i", BAN] : ["-i", BAN];
  const inSnd = banAudio ? [] : ["-i", "public/sfx/chime.wav"];
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, ...inBan, ...inSnd, "-filter_complex", fc, "-map", "[v]", "-map", "[a]",
    "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", dst]);
  log.push(`${n}\t${L.toFixed(2)}\tбаннер с ${T} с\t${near.length ? "на смене сцены" : "в середине"}\t${dur(dst).toFixed(2)}`); console.log(log.at(-1));
}
fs.writeFileSync(path.join(OUT, "banner_log.txt"), log.join("\n"));
console.log("DONE");
