#!/bin/bash
# voice.sh <id>… — озвучка ElevenLabs v3 (одна серия = один запрос) и проверка распознаванием речи.
# Озвучивает серии с меткой src/ep<id>/FAKE; REDO=1 — заново. Ключ и голос — ELEVEN_API_KEY и VOICE_ID в .env.
# Печатает длину и BAD=<номера абзацев с расхождениями>. Останавливается на первой ошибке ElevenLabs и печатает её причину.
# Node 24 на выходе после ошибки пишет «Assertion failed: !(handle->flags & UV_HANDLE_CLOSING)» и меняет код выхода,
# поэтому успех определяем по итоговой строке tts_one.mjs («абзацы: …»), а эту строку Node из вывода убираем.
cd "$(dirname "$0")"
VOICE=$(sed -n 's/^VOICE_ID=//p' .env | tr -d '\r'); VOICE=${VOICE:-gJEfHTTiifXEDmO687lC}
LOG=$(mktemp)
for id in "$@"; do
  if [ -f src/ep$id/FAKE ] || [ "$REDO" = "1" ]; then
    mkdir -p public/ep$id src/ep$id
    OUT_WORDS=src/ep$id/words.json OUT_PARAS=src/ep$id/paras.json TTS_CACHE=vcache/ep$id TEMPO=${TEMPO:-1} node tools/tts_one.mjs script/ep$id.txt public/ep$id/voice.wav $VOICE >"$LOG" 2>&1
    sed -i 's/\r$//;/UV_HANDLE_CLOSING/d;/^[[:space:]]*$/d' "$LOG"
    if ! grep -q '^абзацы:' "$LOG"; then
      # причина: ответ ElevenLabs, иначе первая ошибка Node с её [cause] (сеть, файл), иначе последние строки
      R=$(grep -m1 -oE 'Error: ElevenLabs [0-9]+:.*' "$LOG" | sed 's/^Error: //')
      [ -n "$R" ] || R=$(grep -oE '\[cause\]: .*|[A-Za-z]*Error: [^]{]*' "$LOG" | head -2 | sed 's/^\[cause\]: /причина: /' | paste -sd ' ' -)
      [ -n "$R" ] || R=$(tail -2 "$LOG" | paste -sd ' ' -)
      echo "TTSFAIL $id: $R"
      echo "Бесплатный голос без ElevenLabs: node tools/tts_piper_one.mjs $id (SKILL.md, шаг 4)"
      rm -f "$LOG"; exit 1
    fi
    tail -1 "$LOG"
    rm -f src/ep$id/FAKE
  fi
  echo "EP$id $(ffprobe -v error -show_entries format=duration -of csv=p=0 public/ep$id/voice.wav)"; node tools/qa_one.mjs $id 2>&1 | grep '^BAD='
done
rm -f "$LOG"
echo VOICEDONE
