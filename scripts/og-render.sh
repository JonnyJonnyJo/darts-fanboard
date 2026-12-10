#!/usr/bin/env bash
# Rendert die Vorschaubilder aus og-list.txt mit Chrome (1200×630). Fehlt ein Bild, wird das Standardbild genommen.
# Aufruf (nach build.mjs und og-cards.mjs): bash scripts/og-render.sh
set -u
cd "$(dirname "$0")/.."
CHROME="${CHROME:-google-chrome}"
render() {
  k="$1"
  timeout 40 "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,630 --screenshot="_site/og/$k.png" "file://$PWD/_site/og/$k.html" >/dev/null 2>&1
  [ -s "_site/og/$k.png" ] || cp _site/img/og.png "_site/og/$k.png"
}
export -f render; export CHROME
[ -s og-list.txt ] && xargs -a og-list.txt -P 4 -I{} bash -c 'render "$@"' _ {}
rm -f _site/og/*.html
echo "Vorschaubilder: $(ls _site/og/*.png 2>/dev/null | wc -l) PNGs"
