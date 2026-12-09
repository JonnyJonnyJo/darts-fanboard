# Tippduell Jonas vs. Alex – Story-Bild + Reel (7 s, ohne Ton)
# Aufruf: python3 make_duell.py duell.json → out/<datum>-duell-story.png und out/<datum>-duell-reel.mp4
# duell.json: {"date":"2026-12-11","kicker":"Darts-WM 2027 · Tag 1","match":"Luke Littler – Christian Kist","when":"Fr 11.12. · ca. 22:15 Uhr",
#   "jonas":{"tip":"3:1","line":"…"},"alex":{"tip":"3:0","line":"…"},"score":{"jonas":0,"alex":0}}
# Tipps kommen aus dem Tippspiel (Profile „Jonas“ b5a1fbaa-… und „Alex“ 893712d5-…), die Sätze schreibt Claude.
import json, sys, os, html, subprocess, glob, shutil, tempfile
from playwright.sync_api import sync_playwright
from avatars import avatar
D = os.path.dirname(os.path.abspath(__file__)); e = html.escape
S = json.load(open(sys.argv[1])); os.makedirs(os.path.join(D, 'out'), exist_ok=True)
def row(who, cls, name):
    t = S[who]; av = avatar(who, 300)
    return f"<div class='row {cls}'><div class='av'>{av}</div><div class='bub'><small>{name} tippt</small><b>{e(t['tip'])}</b><br>{e(t['line'])}</div></div>"
CSS = open(os.path.join(D, 'duell.css')).read()
H = f"""<html><head><style>{CSS}</style></head><body><div class='c'>
<div class='k'>{e(S['kicker'])}</div><h1>Tipp<em>duell</em></h1>
<div class='m'><b>{e(S['match'])}</b> · {e(S['when'])}</div>
{row('jonas','r1','Jonas')}{row('alex','r2','Alex')}
<div class='score'><div>Jonas<b>{S['score']['jonas']}</b>Punkte</div><div>Alex<b>{S['score']['alex']}</b>Punkte</div></div>
<div class='cta'>Wer liegt richtig? Tipp selbst mit ➜ Link in Bio</div></div></body></html>"""
tmp = tempfile.mkdtemp(); hp = os.path.join(tmp, 'd.html'); open(hp, 'w').write(H)
base = os.path.join(D, 'out', S['date'] + '-duell')
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}); pg.goto('file://' + hp); pg.wait_for_timeout(4000); pg.screenshot(path=base + '-story.png'); pg.close()
    ctx = b.new_context(viewport={'width': 1080, 'height': 1920}, record_video_dir=tmp, record_video_size={'width': 1080, 'height': 1920})
    pg = ctx.new_page(); pg.goto('file://' + hp); pg.wait_for_timeout(7500); ctx.close(); b.close()
v = glob.glob(os.path.join(tmp, '*.webm'))[0]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '0.4', '-i', v, '-t', '7', '-vf', 'fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', base + '-reel.mp4'], check=True)
shutil.rmtree(tmp); print(base + '-story.png', base + '-reel.mp4')
