# Social Media (Instagram/TikTok) – Darts aktuell

Nur Sicherung, wird NICHT mit der Webseite veröffentlicht (build.mjs kopiert diesen Ordner nicht).

- `cards/make_card.py` – Grafik-Generator im neuen Design (Logo wie Profilbild).
  Aufruf: `python3 make_card.py in/<datei>.json` → `out/<name>-<n>-ig.png` (1080×1350),
  `-<n>-story.png` (1080×1920), `-tt.mp4` (Reel/TikTok). `--no-video` ohne mp4.
  Benötigt Python 3, Playwright (Chromium), Pillow, ffmpeg und die Schriften Anton + Inter (systemweit installiert).
  Formate (editorial/data/community) stehen im Kopf der Datei.
- `cards/in/` – Eingaben (Adventskalender Tür 10–24, Countdown, Spieltag usw.)
- `avatar/` – Tippduell Jonas vs. Alex (`make_duell.py`)
- `growth/players.json` – Spielerliste (Follows/Kommentare), `oom.json`, `log.jsonl` – Logbuch aller Posts
- `logo-neu.svg` – Logo als Vektor
- `facebook-gruppen-texte.md` – Texte für Facebook-Gruppen

Bilder und Videos werden nicht gesichert, sie lassen sich jederzeit neu erzeugen.
