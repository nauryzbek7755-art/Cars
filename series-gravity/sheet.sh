#!/bin/bash
# sheet.sh Comp… — превью на половинном размере и лист кадров каждые 2,2 с → checks/X_<Comp>.png (кадр до карточек внизу).
cd "$(dirname "$0")"
BUILD=${BUILD:-build_v}
source tools/shortbrowser.sh
npx remotion bundle src/index.ts --out-dir=$BUILD --log=error >/dev/null 2>&1 || { echo BUNDLEFAIL; exit 1; }
for c in "$@"; do
  npx remotion render $BUILD $c out/${c}_prev.mp4 --scale=0.5 --muted --log=error >/dev/null 2>&1 || echo "RENDERFAIL $c"
  ffmpeg -y -loglevel error -i out/${c}_prev.mp4 -vf "fps=1/2.2,scale=240:-1,crop=240:400:0:0,tile=9x8" -frames:v 1 checks/X_$c.png && echo "SHEET $c"
done
