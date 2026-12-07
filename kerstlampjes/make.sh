#!/usr/bin/env bash
# Build the reel: (voice) -> sound mix -> picture -> kerstlampjes.mp4
#   PY=<python with piper, numpy, scipy, soundfile> VOICES=<piper voices dir> bash make.sh [tts]
set -euo pipefail
cd "$(dirname "$0")"
PY="${PY:-python3}"; WORKERS="${WORKERS:-4}"
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
if [ "${1:-}" = "tts" ]; then "$PY" tts.py "${VOICES:?set VOICES to the piper voices folder}"; fi
"$PY" audio.py
rm -rf seg; mkdir -p seg
N=$(grep -c "SHOTS.push" web/shots.js); pids=()
for ((w = 0; w < WORKERS; w++)); do
  ids=""; for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
  [ -n "$ids" ] && { node tools/render.js segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }
done
for p in "${pids[@]}"; do wait "$p"; done
[ "$(ls seg/shot_??.mp4 | wc -l)" -eq "$N" ] || { echo "a shot failed, see seg/log*.txt"; exit 1; }
for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart kerstlampjes.mp4
echo "done: $PWD/kerstlampjes.mp4"
