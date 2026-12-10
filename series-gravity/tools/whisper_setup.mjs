// Ставит локальный распознаватель whisper.cpp и модель для проверки озвучки (tools/qa_one.mjs).
//   node tools/whisper_setup.mjs [small|medium]   small ≈ 470 МБ (по умолчанию), medium ≈ 1,5 ГБ (точнее, меньше ложных тревог)
// Папка ~/.doodle-shorts/whisper общая для всех проектов. В Windows установщик Remotion ломается на пробелах в пути, поэтому путь без пробелов.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { installWhisperCpp, downloadWhisperModel } from "@remotion/install-whisper-cpp";

const MODEL = process.argv[2] || "small";
const WDIR = path.join(os.homedir(), ".doodle-shorts", "whisper");
fs.mkdirSync(path.dirname(WDIR), { recursive: true });   // саму WDIR не создавать: установщик требует, чтобы её не было
const exe = process.platform === "win32" ? "main.exe" : "main";
if (!fs.existsSync(path.join(WDIR, exe))) {
  try { await installWhisperCpp({ to: WDIR, version: "1.5.5" }); }
  catch (e) {
    const zip = fs.readdirSync(process.cwd()).find((f) => f.startsWith("whisper-bin") && f.endsWith(".zip"));
    if (process.platform === "win32" && zip) { execFileSync("powershell", ["-NoProfile", "-Command", `Expand-Archive -Force -LiteralPath '${path.resolve(zip)}' -DestinationPath '${WDIR}'`]); fs.rmSync(zip); }
    else throw e;
  }
}
await downloadWhisperModel({ model: MODEL, folder: WDIR });
console.log(`whisper готов: ${WDIR}, модель ${MODEL}`);
