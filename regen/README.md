# Regent het in Nederland écht altijd?

YouTube Short (9:16, 29,4 s, loopt naadloos), stickman-stijl, Nederlandse voice-over.
Gebouwd met de `/stick-figure`-engine van claude-animation-skills (MIT, zie `LICENSE-engine.txt`).

- `script.json`: de tekst. `say` is wat de stem uitspreekt (getallen voluit), `show` is de ondertitel.
- `tts.py`: Nederlandse stem met Piper (`nl_NL-ronnie-medium`) plus woordtiming uit Piper zelf.
- `web/guy.js`: het personage (blond haar, blauwe jas, stickerrand). `web/env.js`: decors. `web/shots.js`: de 8 shots, getimed op de woorden.
- `audio.py`: regen, effecten en muziek, allemaal in code. `make.sh`: alles bouwen naar `regen.mp4`.

Opnieuw bouwen (stem hergebruiken): `PY=<python met numpy/scipy/soundfile> bash make.sh`
Nieuwe stem: `pip install piper-tts onnx numpy scipy soundfile`, Piper-stemmen downloaden en `VOICES=<map> bash make.sh tts`.
