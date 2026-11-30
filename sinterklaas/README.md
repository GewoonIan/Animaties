# Sinterklaas kwam vroeger helemaal niet uit Spanje

YouTube Short (9:16, 30,9 s, eindigt op het laatste woord), stickman-stijl, Nederlandse voice-over (ElevenLabs, Liam, 1,2× versneld, ~3,6 woorden/s).
Zelfde engine en personage als `../regen` (MIT, zie `LICENSE-engine.txt`).

- `script.json`: tekst (`say` = uitspraak, `show` = ondertitel), stem en tempo (`el_tempo`).
- `tts_el.py`: voice-over + woordtiming uit de letter-timing van ElevenLabs.
- `web/guy.js`: rig met o.a. `robe`, `beard`, `hat: 'mitre' | 'tophat'`. `web/env2.js`: stoomboot, snoepwinkel, kaartje, boek, open haard, drone.
- `web/shots.js`: 11 shots op de woordtiming. Like-knop wordt aangetikt in de zingscène.
- `audio.py` + `make.sh`: geluid en render naar `sinterklaas.mp4`.

Bronnen (aangeleverd): Wikipedia, Scientias, Welingelichte Kringen, DBNL.
