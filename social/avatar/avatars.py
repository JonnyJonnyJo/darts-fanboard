# Avatare „Jonas“ und „Alex“ (eigene Figuren) + Tippduell-Story/Reel
import sys
def avatar(who, size=360):
    if who == 'jonas':
        hair = "<path d='M58 92c-6-44 26-72 62-72s66 24 62 70c-8-18-26-30-62-30s-52 12-62 32z' fill='#5a3a22'/>"
        extra = ''
        shirt, num = '#136b3a', 'J'
    else:
        hair = "<path d='M60 86c0-40 26-62 60-62s60 22 60 60c-10-14-28-22-60-22s-50 8-60 24z' fill='#1e1b18'/>"
        extra = "<path d='M78 128c4 34 22 52 42 52s38-18 42-52c-8 16-22 22-42 22s-34-6-42-22z' fill='#1e1b18'/>"
        shirt, num = '#1b1d1b', 'A'
    return f"""<svg viewBox='0 0 240 260' width='{size}' height='{size*260//240}' xmlns='http://www.w3.org/2000/svg'>
<circle cx='120' cy='130' r='118' fill='#f3c63f'/>
<clipPath id='c{who}'><circle cx='120' cy='130' r='118'/></clipPath>
<g clip-path='url(#c{who})'>
<path d='M24 262c6-58 44-84 96-84s90 26 96 84z' fill='{shirt}'/>
<path d='M24 262c6-58 44-84 96-84s90 26 96 84' fill='none' stroke='#f3c63f' stroke-width='6'/>
<text x='120' y='248' font-family='Inter Display' font-weight='900' font-size='44' fill='#f3c63f' text-anchor='middle'>{num}</text>
<rect x='104' y='150' width='32' height='36' rx='12' fill='#e8b98f'/>
<ellipse cx='120' cy='108' rx='58' ry='66' fill='#f1c7a0'/>
{hair}{extra}
<ellipse cx='98' cy='112' rx='7' ry='9' fill='#1b1d1b'/><ellipse cx='142' cy='112' rx='7' ry='9' fill='#1b1d1b'/>
<path d='M86 94q12-8 24 0M130 94q12-8 24 0' stroke='#3b2a1c' stroke-width='5' fill='none' stroke-linecap='round'/>
<path d='M102 142q18 16 36 0' stroke='#7a3b2a' stroke-width='6' fill='none' stroke-linecap='round'/>
<g transform='translate(204 176) rotate(-28)'><path d='M-2 -22h4v14h-4z' fill='#555'/><rect x='-4' y='-8' width='8' height='34' rx='4' fill='#c9cdca'/><path d='M0 26l-13 24h26z' fill='#e1262f'/></g>
</g></svg>"""
if __name__ == '__main__':
    open('jonas.svg','w').write(avatar('jonas')); open('alex.svg','w').write(avatar('alex'))
