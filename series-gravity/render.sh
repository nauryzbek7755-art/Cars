#!/bin/bash
# render.sh <папка> Comp:Имя … — сборка, рендер (crf 18), баннер, длина и громкость. Готовые серии — final/<папка>/.
# Баннер: BANNER=<фото или видео>; без BANNER берётся banner.* из корня проекта; нет файла — серии без баннера.
cd "$(dirname "$0")"
DIR=$1; shift
B=${BANNER:-$(ls banner.* 2>/dev/null | head -1)}; B=${B:--}
BUILD=${BUILD:-build_r}
source tools/shortbrowser.sh
npx remotion bundle src/index.ts --out-dir=$BUILD --log=error >/dev/null 2>&1 || { echo BUNDLEFAIL; exit 1; }
ARGS=()
for pair in "$@"; do
  c=${pair%%:*}; n=${pair#*:}
  npx remotion render $BUILD $c out/$c.mp4 --crf=18 --log=error >/dev/null 2>&1 && echo "DONE $c" || { echo "FAIL $c"; continue; }
  ARGS+=("out/$c.mp4" "$n")
done
node tools/banner.mjs "$B" "final/$DIR" "${ARGS[@]}" 2>&1 | tail -3
for pair in "$@"; do n=${pair#*:}; f="final/$DIR/$n.mp4"; [ -f "$f" ] && echo "$n $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f") $(ffmpeg -hide_banner -nostats -i "$f" -af loudnorm=print_format=summary -f null - 2>&1 | grep 'Input Integrated' | awk '{print $3}')"; done
echo ALLR
