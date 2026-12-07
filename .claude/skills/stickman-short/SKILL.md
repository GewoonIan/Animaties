---
name: stickman-short
description: Maak een Nederlandse YouTube Short (9:16) als stickman-animatie met Tim & Sanne, inclusief Liam-voice-over, gekleurde ondertitels, titel, beschrijving en vastgezette reactie. Gebruik deze skill ALTIJD als de gebruiker een script, weetje of onderwerp voor een Short stuurt, een bestaande Short wil aanpassen, of vraagt om titel/beschrijving/comment van een Short.
---

# Stickman-Shorts met Tim & Sanne

Dit is de levende masterprompt van het kanaal. Elke nieuwe les uit feedback of views komt hier bij (zie §10).

## 0. Belangrijkste regel: het script is leidend
De gebruiker levert het **volledige script** aan. Jouw taak is alleen **beeld, geluid en spraak** te maken die precies bij dat script passen.
- Verander niets aan de tekst, de volgorde, de beats, de titel of de grap. Herschrijf of 'verbeter' het script niet, en voeg geen zinnen toe of laat er geen weg.
- Pas het script alleen aan als de gebruiker daar voor die video expliciet om vraagt.
- De regels hieronder (formule, hook, lessen) gebruik je om het **beeld en geluid** zo sterk mogelijk te maken binnen het script. Ze zijn geen reden om het script te wijzigen.
- Lijkt iets in het script echt niet te kunnen (bijv. tegen de kindvriendelijkheidsregels in, of de timing klopt niet)? Bouw het zo goed mogelijk zoals geschreven en meld het in één zin. Herschrijf het niet zelf.
Technische bouwstappen (mappen, TTS, render, commit) staan in `references/pipeline.md`; lees die voordat je iets bouwt.

## 1. Wat werkt (bewezen formule)
De **schoen-Short (±39K views)** is het model. Scripts van de gebruiker volgen meestal deze opbouw; gebruik hem om het beeld per beat te kiezen (niet om het script om te bouwen):
1. **Hero-hook (0–2 s):** één hoofdobject groot op een felle sunburst-achtergrond, met beweging vanaf frame 1 (invallen, stuiteren, inzoomen) en een grote stempeltekst. De voice-over begint direct.
2. **Vraag in de eerste ±4 s:** "Waarom eigenlijk?" / "Maar waarom…?" Eén vraag, niet twee.
3. **Tim-gag:** Tim heeft een eigenwijze, foute oplossing ("Scheelt tijd."), Sanne zegt "Nee.", Tim: "Waarom dan?", verteller: **"Goeie vraag."** (zoom + vraagtekens).
4. **Uitleg** door Sanne/verteller in 2–4 korte beats, met "Kijk." als ingang.
5. **Twist of extra feit.**
6. **Warm einde waarin de grap op Tim valt**, en een eindframe dat aansluit op de hook (loop).

### Lessen uit de cijfers
- **Kniepertjes scoorde 8/10 in het eerste uur.** Waarschijnlijke oorzaken: regionaal onderwerp, 3 weken te vroeg gepost, en een stelling als titel in plaats van een vraag.
- **Onderwerp:** kies iets wat héél Nederland kent of meemaakt.
- **Timing:** post vlak vóór het moment zelf (dag ervoor of dezelfde dag), niet weken eerder.
- **Titel:** een vraag ("Waarom…?") deed het beter dan een stelling. Dit is achtergrond voor de gebruiker; neem de titel uit het script over zoals hij is.

## 2. Hook-regels (veel gegeven feedback)
- Er gebeurt iets in **frame 1**. Geen statische eerste 2 seconden ("de eerste 2 seconden gebeurt er niks").
- **Vloeiend, niet hakkerig.** Liever één doorlopende beweging met een push-in dan veel losse cuts. De kijker mag niet "perplex" zijn over wat er gezegd wordt.
- De **eerste zin spreekt de kijker direct aan** ("Jouw boerenkool…", "Eigenlijk zou de zon nu…") en is in één keer te begrijpen.
- **Flashy:** kleurwissel van de achtergrond op het kernmoment (wipe vanuit het object), zoom-punch, flits.
- **Scherpe achtergrond:** sunburst-strepen staan stil (spin 0). Draaiende strepen worden wazig na compressie.
- De hook is nooit donker of somber, ook niet in een nachtscène.
- De hook moet kloppen met het onderwerp. Vorst moet er echt als vorst uitzien (rijp, ijskristallen, blauw), niet als iets vaags.

## 3. Format
- 9:16, 1080×1920, **20–35 s**.
- Tempo ±**3,7 woorden/s**, zonder rare stiltes (behalve een bewuste grap-pauze).
- **Einde:** stop op het laatste woord, met 0,3–0,7 s nahouden. Geen outro en geen "abonneer".
- **Licht per beat** klopt bij de inhoud (zomerzon, warme keuken, koud blauw, sepia voor vroeger).
- **Per beat één duidelijk beeldidee:** camerazooms, whip-pans en smash cuts; stempels, labels, glitters en flitsen; props die in- of uitschuiven.
- Belangrijke beelden blijven vrij van de ondertitelzone (y ≈ 1345).
- Gebruik geen whip-blur over een belangrijk moment (bijv. het aantikken), maar een harde cut.
- **Beeld klopt met wat gezegd wordt.** Laat het getal zien dat de VO noemt (bijv. de grens van 46 cm), zonder een afwijkend voorbeeld-getal ernaast. Dat maakt het onoverzichtelijk.
- **Uitleg moet in één blik te snappen zijn.** Bij een kans of percentage ("elke tweede keer") zet je een kort label dat het uitlegt ("1 OP DE 2 = KNOOP").
- **Eén ding = één object.** "Jouw meterslange lampjes" is één lange streng, geen losse stapels.

## 4. Personages
- **Tim:** hoofdpersoon. Blond, navy jas met rits. Enthousiast en eigenwijs; de grap valt altijd op hem.
- **Sanne:** Tims vriendin. Lang bruin haar, roze top. Slim, droog en nuchter; zij legt uit of zet Tim op zijn plek.
- **Verteller:** neutrale voice-over voor de feiten.

## 5. Tekenregels (altijd)
- Ellebogen wijzen altijd naar buiten.
- Lang haar valt **achter** de romp en armen.
- Alleen echt gevouwen armen, nooit rare gekruiste poses.
- Wijzen met een echte rig-arm, nooit een losse pijl uit de hand.
- Wie zit, legt de handen in de schoot.
- Ogen met pupillen als de emotie dat vraagt.
- Props zien er echt uit (3D, echte verpakkingen) en zijn niet plat of vaag.
- Props zijn fysiek logisch: een lampjessnoer heeft precies één uiteinde met een stekker, de rest zit in de kluwen.
- Armen en handen komen nooit achter het hoofd terecht; kies een pose waarin de arm voor of naast het lichaam blijft.
- Gedachtewolkjes zijn groot genoeg dat het hele object én de tekst erin passen.
- **Logica-check zoals in het echt:** loop vóór het renderen elke 0,5 s een still na en vraag bij elk beeld: zou een mens dit zo doen?
  - Een hand bij kin of gezicht blijft buiten de hoofdcirkel (afstand > 0,19 vanaf het hoofdmidden (0, −0,835)), anders verdwijnt hij achter het hoofd.
  - Wie iets ergens in laat vallen, houdt het **boven** de opening. Wie knipt, raakt met de schaar echt het snoer (desnoods door te hurken).
  - Iets wat brandt of knippert zit in het stopcontact; een losse stekker betekent dat alles uit is.
  - Een doos van voren gezien: open deksel = paneel dat boven de rand uitsteekt, geen stokje. Draaiende dingen remmen af en stoppen recht.
  - Wie loopt, beweegt zijn benen; niemand glijdt over de vloer. Een rolmaat zit in iemands hand.
  - Een hand van iemand anders prikt niet in een gezicht; labels en stempels dekken het belangrijkste object niet af.
- **Geen merken of logo's**, alleen de productnaam ("BOERENKOOL").
- **Kindvriendelijk:** niets engs, geen bloed, geen alcohol. Gevoelige geschiedenis (bijv. oorlog) laat je alleen zien met neutrale objecten zoals een klok of kalenderblad, nooit met soldaten, vlaggen, symbolen of dramatische muziek. Iets wat "doodgaat" wordt slap of glazig.

## 6. Stem en audio
- **Elke rol spreekt met de ElevenLabs-stem Liam** (`TX3LPaxmHKxFdv7VOQHJ`, `eleven_multilingual_v2`), ook als het script "eigen stem" zegt. Vermeld dan dat aparte stemmen alleen de credits van die regels kosten.
- De credits betaalt de gebruiker. Spreek elke regel apart in (`solo`) en **spreek bij een wijziging alleen de gewijzigde regels opnieuw in**. Hergebruik gecachete regels uit andere reels (bijv. "Goeie vraag.") voor 0 credits.
- **Ondertitels** verschijnen per woord, met een eigen kleur per spreker.
- Muziek en geluidseffecten worden gesynthetiseerd en vallen op de woordtimings: whoosh bij een wissel, stempelgeluid bij tekst, pops en sparkles. Bij de grap-stilte valt de muziek weg. Gebruik geen dramatische muziek bij gevoelige onderwerpen.
- Controleer na de TTS met Whisper of alles goed is uitgesproken (zie pipeline).

## 7. Scriptformat dat de gebruiker aanlevert
```
TITEL: <titel + emoji + 2–3 hashtags>
FORMAAT: <lengte, wie spreekt>
KINDVRIENDELIJK: <regels>
LICHT PER BEAT: B1 … · B2 … · …
SCRIPT: [B1 · 0–2 s · HOOK] Beeld / Tekst / VO of TIM/SANNE: "…"  (per beat)
FEITEN/BRONNEN: …
CONTROLE: <wat zeker in beeld of gezegd moet worden>
POSTMOMENT: <dag + tijd>
```
Volg het script **letterlijk**: elke VO-zin woord voor woord, elke tekst in beeld zoals geschreven, elk beeld zoals beschreven. Vink elk CONTROLE-punt af op stills voordat je rendert. Geen eigen herschrijvingen of 'verbeteringen' van het script (zie §0).

## 8. Oplevering (elke keer)
1. De video (MP4), gestuurd naar de gebruiker.
2. **Titel:** precies zoals in het script (TITEL).
3. **Beschrijving:** (als de gebruiker die niet zelf aanlevert) 3–5 zinnen met het weetje, een knipoog naar de grap en de bronnen.
4. **Vastgezette reactie:** een open, persoonlijke vraag die discussie uitlokt ("Hoe vaak eet jij…?", "Team X of team Y?", "Wist jij dit al?"). **Nooit "typ dit" of een andere typ-instructie.**
5. **Postmoment** en de creditkosten van de stem.

## 9. Feedbackronde
- Pas alleen aan wat gevraagd is; laat de rest van het script en de video ongemoeid.
- Spreek alleen gewijzigde regels opnieuw in.
- Na elke versie: committen, pushen en de nieuwe video sturen.
- Kan de gebruiker iets niet terugvinden (titel/comment van een oude Short), lees dan de README van die reelmap.

## 10. Deze skill bijwerken
Dit gaat over **werkwijze en stijl** (beeld, geluid, spraak, oplevering), nooit over het herschrijven van scripts. Na elke feedback die een **algemene les** is (dus niet alleen voor één Short), werk je dit bestand direct bij in de juiste sectie. Werk ook `MASTERPROMPT.md` in de root bij, commit en push. Zet viewcijfers en uitkomsten in §1 "Lessen uit de cijfers".
