import fs from "node:fs";
import path from "node:path";
import { Config } from "@remotion/cli/config";
Config.setChromiumOpenGlRenderer("angle");
// Длинный путь к проекту (> 260 знаков) Windows не запускает: sheet.sh и render.sh кладут браузер в %LOCALAPPDATA%\rbrowser
// (tools/shortbrowser.sh) и передают его в REMOTION_BROWSER. Без переменной берём ту же копию, если она уже есть, — для npx remotion still.
const own = path.resolve("node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe");
const short = process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, "rbrowser", "chrome-headless-shell.exe") : "";
const B = process.env.REMOTION_BROWSER || (own.length > 200 && short && fs.existsSync(short) ? short : "");
if (B && fs.existsSync(B)) Config.setBrowserExecutable(B);
