# source tools/shortbrowser.sh — подключают sheet.sh и render.sh.
# Windows не запускает браузер рендера, если путь к нему длиннее ~260 знаков (ENOENT у chrome-headless-shell).
# При длинном пути проекта браузер один раз копируется в %LOCALAPPDATA%\rbrowser, и Remotion берёт его через REMOTION_BROWSER.
if [ -z "$REMOTION_BROWSER" ] && [ -n "$LOCALAPPDATA" ]; then
  _rel=node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64
  _full="$(pwd -W 2>/dev/null || pwd)/$_rel/chrome-headless-shell.exe"
  if [ ${#_full} -gt 200 ]; then
    _dst="$(cygpath -m "$LOCALAPPDATA" 2>/dev/null || echo "$LOCALAPPDATA")/rbrowser"
    if [ ! -f "$_dst/chrome-headless-shell.exe" ]; then
      [ -f "$_rel/chrome-headless-shell.exe" ] || npx remotion browser ensure --log=error >/dev/null 2>&1
      mkdir -p "$_dst" && cp -r "$_rel/." "$_dst/" && echo "браузер рендера скопирован в $_dst (длинный путь проекта)"
    fi
    [ -f "$_dst/chrome-headless-shell.exe" ] && export REMOTION_BROWSER="$_dst/chrome-headless-shell.exe"
  fi
  unset _rel _full _dst
fi
