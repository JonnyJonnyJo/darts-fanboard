# Karten/Karussells im Design "Sportmagazin" (seit 9.12.2026) als Post (1080x1350), Story/Reel-Cover (1080x1920) und TikTok-/Reel-Video
# Aufruf: python3 make_card.py karte.json → out/<name>-<n>-ig.png, out/<name>-<n>-story.png, out/<name>-tt.mp4
# karte.json: {"name":"2026-12-09-x","slides":[{"rubric":"DARTS-WISSEN","kicker":"…","title":"Wer war die <em>erste</em> Frau …?",
#   "big":"9","text":"… <b>…</b>","rows":[["2009","van Barneveld","VF"]],"note":"…","cta":"Antwort im nächsten Slide →"}]}
# v3 (9.12.2026): drei Formate über "layout" pro Folie:
#   "editorial" – Hook/Titel mit Motiv (motif "arena" = eigene Arena-Lichtstimmung, "darts" = Board-Nahaufnahme mit Pfeilen), wenig Text
#   "data"      – Zahlen: "tiles":[["128","Spieler"],…] (2x2), "compare":{"a":"Littler","b":"Kist","score":"3:1","rows":[["104.2","Average","95.1"],…]},
#                 "bars":[["Littler",104.2,"104,2"],…], oder "rows" wie bisher
#   "community" – große Frage, Gelb als Akzent (Rubrik/CTA), motif "darts" (Standard)
#   ohne "layout" = klassische Karte (v2). Regel: erste Folie eines Karussells = Hook (editorial, nur Titel + 1 Zeile, cta "Wischen →").
# Feste Rubriken (immer eine davon): NEWS · ERGEBNIS · SPIELTAG · DARTS-WISSEN · STATISTIK · TIPPSPIEL · MITMACHEN · ÜBER UNS
# Farben: Grün = Markenfarbe; Gelb nur sparsam für einzelne Zahlen (<b> im Text, "big"). Keine Pressefotos, keine Gesichter.
import json, sys, os, html, math, subprocess, re
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); e = html.escape
S = json.load(open(sys.argv[1])); os.makedirs(os.path.join(D, 'out'), exist_ok=True)
G, Y = '#3be36f', '#f3c63f'

def board(size):
    # eigene, stilisierte Dartscheibe als Blickfang (SVG)
    r = size / 2; segs = []
    for i in range(20):
        a0, a1 = math.radians(i * 18 - 99), math.radians(i * 18 - 81)
        for ri, ro, col in ((r*.16, r*.58, '#1b2a1f' if i % 2 else '#e8e2cc'), (r*.58, r*.64, G if i % 2 else '#e1262f'),
                            (r*.64, r*.92, '#1b2a1f' if i % 2 else '#e8e2cc'), (r*.92, r*.98, G if i % 2 else '#e1262f')):
            p = lambda rr, a: f"{r + rr*math.cos(a):.1f},{r + rr*math.sin(a):.1f}"
            segs.append(f"<path d='M{p(ri,a0)} L{p(ro,a0)} A{ro},{ro} 0 0 1 {p(ro,a1)} L{p(ri,a1)} A{ri},{ri} 0 0 0 {p(ri,a0)}Z' fill='{col}'/>")
    return (f"<svg width='{size}' height='{size}' viewBox='0 0 {size} {size}'><circle cx='{r}' cy='{r}' r='{r}' fill='#0d130f'/>{''.join(segs)}"
            f"<circle cx='{r}' cy='{r}' r='{r*.16}' fill='{G}'/><circle cx='{r}' cy='{r}' r='{r*.07}' fill='#e1262f'/></svg>")

LOGO_SVG = (f"<svg class='lg' viewBox='130 205 820 630' xmlns='http://www.w3.org/2000/svg'>"
    f"<path d='M215 810 A378 378 0 1 1 864 812' fill='none' stroke='{G}' stroke-width='30' stroke-linecap='round'/>"
    f"<g transform='skewX(-10)'>"
    f"<text x='632' y='520' text-anchor='middle' font-family='Anton' font-size='168' fill='#fff' textLength='350' lengthAdjust='spacingAndGlyphs'>DARTS</text>"
    f"<text x='628' y='650' text-anchor='middle' font-family='Anton' font-size='168' fill='{G}' textLength='455' lengthAdjust='spacingAndGlyphs'>AKTUELL</text></g>"
    f"<ellipse cx='516' cy='688' rx='210' ry='6' fill='{Y}'/>"
    f"<path d='M688 372 L714 344' stroke='#d8cfb4' stroke-width='6' stroke-linecap='round'/>"
    f"<path d='M716 342 L758 300' stroke='#fff' stroke-width='22' stroke-linecap='round'/>"
    f"<path d='M758 300 L792 266' stroke='#d8cfb4' stroke-width='7'/>"
    f"<path d='M778 248 L798 226 L800 262 Z M790 262 L836 262 L818 280 Z' fill='{G}'/>"
    f"</svg>")
LOGO = f"<div class='logo'>{LOGO_SVG}</div>"
CSS = f"""*{{box-sizing:border-box;margin:0}}body{{font-family:'Inter',sans-serif;color:#fff}}
.c{{position:relative;overflow:hidden;background:#070b08;display:flex;flex-direction:column}}
.bg1{{position:absolute;inset:0;background:radial-gradient(circle at 80% 18%,rgba(59,227,111,.38),transparent 42%),linear-gradient(160deg,transparent 55%,rgba(59,227,111,.16) 55% 62%,transparent 62% 70%,rgba(59,227,111,.09) 70% 76%,transparent 76%)}}
.bd{{position:absolute;filter:drop-shadow(0 0 60px rgba(59,227,111,.45));opacity:.92}}
.shade{{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,11,8,0) 25%,rgba(7,11,8,.82) 52%,#070b08 80%)}}
.c>*:not(.bg1):not(.bd):not(.shade){{position:relative}}
.logo{{width:max-content;position:relative}}.logo .lg{{width:200px;height:154px;display:block}}

.chip{{display:inline-flex;align-self:flex-start;align-items:center;gap:14px;background:{G};color:#06140b;font:400 40px 'Anton';letter-spacing:.03em;padding:8px 26px 6px;transform:skewX(-12deg);margin-bottom:16px}}
.k{{font:700 28px 'Inter';letter-spacing:.08em;text-transform:uppercase;color:#a9b8ad;margin-bottom:6px}}
h1{{font:400 104px/1.0 'Anton';text-transform:uppercase;transform:skewX(-7deg);transform-origin:left;margin:2px 0 6px;letter-spacing:.005em;text-shadow:0 6px 34px #000,0 0 12px #000}}h1 em{{font-style:normal;color:{G}}}
.ul{{width:440px;height:12px;background:{G};border-radius:50%;transform:rotate(-1.5deg);margin:10px 0 26px;opacity:.9}}
.big{{font:400 260px/0.9 'Anton';color:{Y};transform:skewX(-7deg);margin:0 0 6px}}
.tx{{font:700 42px/1.3 'Inter';color:#e6ece8}}.tx b{{color:{G}}}.tx b.y{{color:{Y}}}
.r{{display:flex;gap:18px;align-items:center;background:rgba(20,30,23,.9);border-left:8px solid {G};padding:12px 20px;margin-bottom:9px;font:700 27px 'Inter'}}
.r .a{{font:400 32px 'Anton';color:{G};width:96px}}.r .b{{flex:1}}.r .c2{{color:#a9b8ad;font-weight:600}}
.note{{font:600 24px 'Inter';color:#a9b8ad;margin-top:14px}}
.foot{{margin-top:auto;display:flex;align-items:center;gap:18px}}
.cta{{margin-left:auto;background:{G};color:#06140b;font:400 36px/1.05 'Anton';text-transform:uppercase;padding:16px 30px;transform:skewX(-12deg);border-right:10px solid {Y};max-width:560px}}
.web{{font:700 26px 'Inter';color:#a9b8ad}}.pg{{position:absolute;top:0;right:0;font:400 30px 'Anton';color:#a9b8ad}}"""


def darts_svg(w, h):
    # drei eigene Pfeile, die im Board stecken (Nahaufnahme-Motiv)
    one = lambda y, rot: (f"<g transform='translate(0,{y}) rotate({rot} 520 0)'>"
        f"<path d='M0 0 L120 -7 L120 7 Z' fill='#cfd6d1'/><rect x='120' y='-13' width='170' height='26' rx='8' fill='#8b958f'/>"
        + ''.join(f"<rect x='{130+k*14}' y='-13' width='6' height='26' fill='#5d6660'/>" for k in range(11)) +
        f"<rect x='290' y='-6' width='110' height='12' rx='5' fill='#1d2520'/>"
        f"<path d='M395 0 L520 -70 L560 -70 L470 0 L560 70 L520 70 Z' fill='{G}' opacity='.95'/>"
        f"<path d='M395 0 L520 -70 L540 -70 L450 0 Z' fill='#fff' opacity='.25'/></g>")
    return (f"<svg width='{w}' height='{h}' viewBox='0 0 600 420'>{one(120,-8)}{one(210,0)}{one(300,8)}</svg>")

def arena(story):
    # eigene Arena-Stimmung: Traverse, Lichtkegel, Bühnenring, abstrakte Publikumsreihen (keine Gesichter)
    beams = ''.join(f"<div style='position:absolute;top:{265 if story else 195}px;left:{x}px;width:180px;height:{1100 if story else 800}px;transform-origin:top center;transform:rotate({r}deg);"
                    f"background:linear-gradient(180deg,rgba({c},.55),rgba({c},0) 85%);filter:blur(6px)'></div>"
                    for x, r, c in ((120,18,'59,227,111'),(330,8,'255,255,255'),(540,-4,'59,227,111'),(760,-14,'255,255,255'),(900,-24,'59,227,111')))
    lamps = ''.join(f"<div style='position:absolute;top:{248 if story else 178}px;left:{x}px;width:34px;height:34px;border-radius:50%;background:#e9fff0;box-shadow:0 0 40px 18px rgba(59,227,111,.8)'></div>" for x in (190,400,610,830))
    crowd = ''.join(f"<div style='position:absolute;bottom:{-40+row*70}px;left:{(row%2)*45 - 40 + k*92}px;width:78px;height:120px;border-radius:40px 40px 10px 10px;background:rgba(4,8,5,{.95-row*.12});border-top:3px solid rgba(59,227,111,{.5-row*.12})'></div>"
                    for row in range(3) for k in range(13))
    ring = f"<div style='position:absolute;left:300px;top:{560 if story else 330}px;width:480px;height:480px;border-radius:50%;border:16px solid {G};box-shadow:0 0 90px rgba(59,227,111,.7),inset 0 0 60px rgba(59,227,111,.5);opacity:.85'></div>"
    return (f"<div style='position:absolute;inset:0;background:radial-gradient(ellipse at 55% 45%,#123a22,#050806 70%)'>"
            f"<div style='position:absolute;top:{260 if story else 190}px;left:0;right:0;height:14px;background:#1a221d;box-shadow:0 2px 0 #2c3630'></div>{beams}{lamps}{ring}"
            f"<div style='position:absolute;left:0;right:0;bottom:0;height:{520 if story else 380}px'>{crowd}</div>"
            f"<div style='position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,8,6,.1) 30%,rgba(5,8,6,.55) 60%,rgba(5,8,6,.92))'></div></div>")

def motif_html(m, story, h):
    if m == 'arena': return arena(story)
    if m == 'darts':
        return (f"<div class='bg1'></div><div class='bd' style='width:900px;height:900px;right:-430px;top:{200 if story else 90}px;transform:rotate(-12deg)'>{board(900)}</div>"
                f"<div style='position:absolute;left:420px;top:{420 if story else 150}px;transform:scaleX(-1);filter:drop-shadow(0 20px 30px #000)'>{darts_svg(560,392)}</div>"
                f"<div class='shade' style='background:linear-gradient(90deg,#070b08 25%,rgba(7,11,8,.5) 55%,rgba(7,11,8,0))'></div>")
    if m == 'none': return "<div class='bg1'></div>"
    return None

def page_v3(sl, i, n, h):
    """layout: editorial | data | community. Erste Folie eines Karussells = Hook (nur Titel + 1 Zeile)."""
    story = h == 1920; L = sl['layout']; pad = '200px 64px 150px' if story else '58px 60px 56px'
    m = sl.get('motif', {'editorial': 'arena', 'data': 'none', 'community': 'darts'}[L])
    bg = motif_html(m, story, h) or ''
    rub = sl.get('rubric', ''); cta = sl.get('cta', 'Link in Bio'); kick = sl.get('kicker', '')
    pg = f"<div class='pg'>{i+1}/{n}</div>" if n > 1 else ''
    accent = Y if L == 'community' else G
    chip = f"<div class='chip' style='background:{accent}'>{e(rub)}</div>" if rub else ''
    body = ''
    if L == 'data':
        if sl.get('tiles'):
            body += "<div style='display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:10px'>" + ''.join(
                f"<div style='background:rgba(20,30,23,.92);border-top:8px solid {G};padding:22px 24px'><div style='font:400 {120 if len(v)<5 else 84}px/1 Anton;color:{G};transform:skewX(-7deg)'>{e(v)}</div>"
                f"<div style='font:700 28px/1.25 Inter;color:#dfe6e1;margin-top:8px'>{e(l)}</div></div>" for v, l in sl['tiles']) + "</div>"
        if sl.get('compare'):
            c = sl['compare']
            body += (f"<div style='display:flex;align-items:flex-end;margin:6px 0 14px'><div style='flex:1;font:400 54px/1 Anton;text-transform:uppercase'>{e(c['a'])}</div>"
                     f"<div style='font:400 110px/1 Anton;color:{G};padding:0 20px'>{e(c.get('score',''))}</div><div style='flex:1;text-align:right;font:400 54px/1 Anton;text-transform:uppercase'>{e(c['b'])}</div></div>"
                     + ''.join(f"<div style='display:flex;align-items:center;background:rgba(20,30,23,.92);margin-bottom:8px;padding:12px 22px'>"
                               f"<div style='width:180px;font:400 40px Anton;color:{G}'>{e(str(a))}</div>"
                               f"<div style='flex:1;text-align:center;font:700 22px Inter;letter-spacing:.12em;color:#a9b8ad;text-transform:uppercase'>{e(l)}</div>"
                               f"<div style='width:180px;text-align:right;font:400 40px Anton'>{e(str(b))}</div></div>" for a, l, b in c['rows']))
        if sl.get('bars'):
            mx = max(float(v) for _, v, _ in sl['bars'])
            body += ''.join(f"<div style='margin-bottom:14px'><div style='display:flex;justify-content:space-between;font:700 30px Inter;margin-bottom:6px'><span>{e(l)}</span><span style='font:400 36px Anton;color:{G}'>{e(d)}</span></div>"
                            f"<div style='height:26px;background:#18211b'><div style='height:100%;width:{float(v)/mx*100:.0f}%;background:linear-gradient(90deg,{G},#9cffbd)'></div></div></div>" for l, v, d in sl['bars'])
        if sl.get('rows'):
            body += ''.join(f"<div class='r'><div class='a'>{e(a)}</div><div class='b'>{e(b)}</div><div class='c2'>{e(c)}</div></div>" for a, b, c in sl['rows'])
    big = f"<div class='big' style='color:{G if L=='editorial' else Y};font-size:{300 if len(sl['big'])<5 else 190 if len(sl['big'])<9 else 130 if len(sl['big'])<14 else 92}px'>{e(sl['big'])}</div>" if sl.get('big') else ''
    tx = f"<div class='tx' style='font-size:{44 if L!='data' else 34}px'>{sl['text']}</div>" if sl.get('text') else ''
    note = f"<div class='note'>{e(sl['note'])}</div>" if sl.get('note') else ''
    top_gap = {'editorial': 420 if not story else 640, 'community': 280 if not story else 470, 'data': 40 if not story else 140}[L]
    if L == 'data' and not (sl.get('tiles') or sl.get('compare') or sl.get('bars') or sl.get('rows')): top_gap = 300 if not story else 520
    h1size = 132 if (L != 'data' and len(re.sub('<[^>]+>', '', sl['title'])) < 34) else 104
    ul = f"<div class='ul' style='background:{Y if L!='data' else G}'></div>"
    return f"""<html><head><style>{CSS}</style></head><body><div class='c' style='width:1080px;height:{h}px;padding:{pad}'>
{bg}<div style='position:relative'>{LOGO}{pg}</div><div style='height:{top_gap}px'></div>
{chip}{f"<div class='k'>{e(kick)}</div>" if kick else ''}<h1 style='font-size:{h1size}px'>{sl['title']}</h1>{ul}
{big}{tx}{body}{note}
<div class='foot'><div class='web'>dartsaktuell.com</div>{f"<div class='cta' style='background:{accent};border-right-color:{G if L=='community' else Y}'>{e(cta)}</div>" if cta else ''}</div></div></body></html>"""

def page(sl, i, n, h):
    if sl.get('layout'): return page_v3(sl, i, n, h)
    rows = ''.join(f"<div class='r'><div class='a'>{e(a)}</div><div class='b'>{e(b)}</div><div class='c2'>{e(c)}</div></div>" for a, b, c in sl.get('rows', []))
    story = h == 1920; pad = '200px 64px 150px' if story else '58px 60px 56px'
    dense = bool(rows) or (sl.get('text') and len(sl.get('text', '')) > 140)
    bs = 760 if not dense else 460
    bd = f"<div class='bd' style='width:{bs}px;height:{bs}px;right:-{bs//4}px;top:{(90 if story else (-40 if dense else 20))}px'>{board(bs)}</div>"
    spacer = f"<div style='height:{(560 if story else 330) if not dense else (300 if story else 120)}px'></div>"
    rub = sl.get('rubric') or sl.get('kicker', '')
    kick = sl.get('kicker') if sl.get('rubric') else ''
    cta = sl.get('cta', sl.get('tag', 'Link in Bio'))
    pg = f"<div class='pg'>{i+1}/{n}</div>" if n > 1 else ''
    return f"""<html><head><style>{CSS}</style></head><body><div class='c' style='width:1080px;height:{h}px;padding:{pad}'>
<div class='bg1'></div>{bd}<div class='shade'></div>
<div style='position:relative'>{LOGO}{pg}</div>{spacer}
{f"<div class='chip'>{e(rub)}</div>" if rub else ''}{f"<div class='k'>{e(kick)}</div>" if kick else ''}
<h1>{sl['title']}</h1><div class='ul'></div>
{f"<div class='big' style='font-size:{260 if len(sl['big'])<6 else 170}px'>{e(sl['big'])}</div>" if sl.get('big') else ''}
{f"<div class='tx'>{sl['text']}</div>" if sl.get('text') else ''}{rows}{f"<div class='note'>{e(sl['note'])}</div>" if sl.get('note') else ''}
<div class='foot'><div class='web'>dartsaktuell.com</div>{f"<div class='cta'>{e(cta)}</div>" if cta else ''}</div></div></body></html>"""

base = os.path.join(D, 'out', S['name']); n = len(S['slides']); imgs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for i, sl in enumerate(S['slides']):
        for h, suf in ((1350, 'ig'), (1920, 'story')):
            pg = b.new_page(viewport={'width': 1080, 'height': h}); pg.set_content(page(sl, i, n, h)); pg.wait_for_timeout(250)
            f = f"{base}-{i+1}-{suf}.png"; pg.screenshot(path=f); pg.close()
            if suf == 'ig': imgs.append(f)
    b.close()
if '--no-video' not in sys.argv:
    parts = []
    for i in range(n):
        out = f"{base}-part{i}.mp4"
        subprocess.run(['ffmpeg','-y','-loglevel','error','-loop','1','-i',f"{base}-{i+1}-story.png",'-t','3','-vf',"scale=1188:2112,zoompan=z='min(zoom+0.0008,1.06)':d=90:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=30",'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',out],check=True); parts.append(out)
    lst = base + '-list.txt'; open(lst,'w').write(''.join(f"file '{x}'\n" for x in parts))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',lst,'-c','copy',base+'-tt.mp4'],check=True)
    for x in parts: os.remove(x)
    os.remove(lst); imgs.append(base + '-tt.mp4')
print('\n'.join(imgs))
