#!/bin/bash
# setup.sh — один раз после копирования шаблона: зависимости, музыка, распознаватель речи, файл .env.
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "НЕТ NODE: поставь Node.js 18+ с nodejs.org и перезапусти терминал"; exit 1; }
command -v ffmpeg >/dev/null || { echo "НЕТ FFMPEG: Windows — winget install Gyan.FFmpeg, Mac — brew install ffmpeg"; exit 1; }
npm install --no-audit --no-fund || exit 1
[ -f public/rmusic.wav ] || { node tools/music.mjs 120 tense && mv public/music.wav public/rmusic.wav; }
node tools/whisper_setup.mjs ${WHISPER_MODEL:-small} || exit 1
[ -f .env ] || cp .env.example .env
echo SETUPDONE
