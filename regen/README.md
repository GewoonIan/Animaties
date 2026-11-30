# Regent het in Nederland écht altijd?

YouTube Short (9:16, 27,4 s, loopt naadloos), stickman-stijl, Nederlandse voice-over.
Gebouwd met de `/stick-figure`-engine van claude-animation-skills (MIT, zie `LICENSE-engine.txt`).

- `script.json`: de tekst. `say` is wat de stem uitspreekt (getallen voluit), `show` is de ondertitel.
- `tts_el.py`: de huidige stem, ElevenLabs (Liam, `eleven_multilingual_v2`), woordtiming uit de letter-timing van ElevenLabs. `say_el` in `script.json` overschrijft de uitspraaktekst.
- `tts_chatterbox.py` en `tts.py`: gratis lokale alternatieven (Chatterbox, Piper). Oude takes staan in `audio/chatterbox/` en `audio/piper/`.
- `web/guy.js`: het personage (blond haar, blauwe jas, stickerrand). `web/env.js`: decors. `web/shots.js`: de 8 shots, getimed op de woorden.
- `audio.py`: regen, effecten en muziek, allemaal in code. `make.sh`: alles bouwen naar `regen.mp4`.

Opnieuw bouwen (stem hergebruiken): `PY=<python met numpy/scipy/soundfile> bash make.sh`
Nieuwe stem: `pip install piper-tts onnx numpy scipy soundfile`, Piper-stemmen downloaden en `VOICES=<map> bash make.sh tts`.

Nieuwe ElevenLabs-take: `ELEVENLABS_API_KEY=... python tts_el.py` en daarna `bash make.sh`.
Call-to-action zit in de animatie: like-knop halverwege (85 cm-shot), belletje op het bankje.
