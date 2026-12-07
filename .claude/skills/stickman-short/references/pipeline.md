# Pipeline: een Short bouwen in deze repo

## Mappen
Elke Short heeft een eigen map in de repo-root (bijv. `kniepertjes/`, `boerenkool/`). Begin een nieuwe Short door de nieuwste map te kopiëren (zonder `*.mp4`, `stills/`, `seg/`, `silent.mp4` en `audio/el_*.json` die je niet hergebruikt).

| Bestand | Wat |
|---|---|
| `script.json` | stemmen (alle drie Liam), `el_settings` (stability .65, similarity .8, style .1, speed 1.15), `el_tempo` 1.15, `lines[]` met `voice`, `say`, `show`, `pause`, `solo`, `scene`, optioneel `prev_ctx` |
| `tts_multi.py` | ElevenLabs met tijdstempels. Cache `audio/el_<sha1>.json` hangt af van de request-body; schrijft `audio/vo.wav`, `audio/words.json`, `web/words.js` |
| `audio.py` | gesynthetiseerde muziek + SFX (numpy/scipy), gemixt met de VO → `audio/mix.wav` |
| `web/shots.js` | alle shots: helpers bovenaan, daarna `SHOTS.push({start, end, tr:'cut'|'whip', draw(ctx, lt, t)})` |
| `web/lib.js`, `guy.js`, `env*.js`, `main.js` | engine, rig (`drawGuy` geeft `hands.L/R` terug, `SANNE`, `FOLD`, `sitFront`), decors |
| `tools/render.js` | `node tools/render.js stills t1,t2,…` → `stills/`; `segments ids` → `seg/` |
| `make.sh` | audio.py → 4 render-workers → concat → x264 `-crf 17` + loudnorm → `<naam>.mp4` |
| `README.md` | titel, beats, bronnen, en de geleverde titel/beschrijving/comment |

## Timing in shots.js
- `wd(i)` = start van woord i, `we(i)` = eind van woord i (uit `words.js`). `VO_DUR` = totale VO-duur.
- Bouw een array `B = [0, wd(..)-.1, …, VO_DUR+.5]` met de beatgrenzen.
- Verschuiven er woordindexen na een scriptwijziging? Herschrijf ze met Python-regex op `\b(wd|we)\((\d+)\)` (en `talk(t,a,b)`). Shot ingevoegd of verwijderd? Schuif dan ook `B[n]` in shots.js **en** in audio.py.
- Handige helpers: `burstBg` (spin 0!), `stampBig`, `label`, `questionMark`, `sparkle`, `flash`, `hitK`, `cam`, `grade3`, `googly`, `hookHero` (met `wipe`), `fwBurst` (zet zelf globalAlpha, dus alleen tekenen als de fade > 0).

## Commando's (cloud-sessie)
```bash
S=<scratchpad>            # venvs staan in $S/cb (TTS) en $S/venv (render); ontbreken ze, maak ze opnieuw: pip install numpy scipy soundfile faster-whisper
cd <reel>
$S/cb/bin/python tts_multi.py                     # alleen nieuwe/gewijzigde regels kosten credits
export NODE_PATH=$(npm root -g)
node tools/render.js stills 0.1,1.0,2.5,…         # controleer CONTROLE-punten op stills
PY=$S/venv/bin/python bash make.sh > $S/make.log 2>&1; grep -iE "error|traceback|failed" $S/make.log
```
- ElevenLabs-sleutel: wordt door de proxy geïnjecteerd (`xi-api-key: proxy-injected`). Nooit om de sleutel vragen of hem ergens neerzetten. Ontbreekt hij: `request_credential` voor `api.elevenlabs.io`.
- **Whisper-check:** `faster_whisper` small/int8; laad de audio met soundfile en `resample_poly` naar 16 kHz float32 (de directe pad-route faalt met een av-TypeError).
- **Contactsheet** om stills te bekijken: ffmpeg concat met absolute paden, `tile=NxM`, `-frames:v 1`.
- Hergebruik van audio: kopieer `audio/el_*.json` uit een andere reel met dezelfde settings en tekst (+ `prev_ctx`): 0 credits.

## Afronden
```bash
rm -rf stills seg silent.mp4
git add <reel> && git commit -m "<reel>: …"     # met de Co-Authored-By/Claude-Session-regels
git push -q origin <werkbranch>
```
Stuur daarna de MP4 met `SendUserFile` en geef titel, beschrijving, vastgezette reactie en postmoment. Een stop-hook eist dat er geen ongecommitte wijzigingen zijn: zet WIP die je niet wilt committen in de scratchpad.
