#!/usr/bin/env python3
"""בניית האתר: src/*.html  ←  site/
- כל <script> שבתוך הדף יוצא לקובץ js/<דף>-N.js באותו מקום, כדי שה-CSP בשרת יוכל לאסור קוד בתוך הדף (script-src 'self').
- site.html נשמר בשם index.html.
- הבוט (src/bot) מועתק ל-site/bot, והקישורים אליו מקבלים חותמת גרסה לפי התוכן.
הרצה: python3 tools/build.py
"""
import re, pathlib, hashlib, shutil
root = pathlib.Path(__file__).resolve().parent.parent
src, out = root / 'src', root / 'site'
(out / 'js').mkdir(parents=True, exist_ok=True)
for old in (out / 'js').glob('*.js'):
    old.unlink()
(out / 'bot').mkdir(exist_ok=True)
ver = {}
for f in (src / 'bot').glob('*'):
    shutil.copyfile(f, out / 'bot' / f.name)
    ver['BOT' + f.suffix[1:].upper()] = hashlib.sha1(f.read_bytes()).hexdigest()[:8]
for f in sorted(src.glob('*.html')):
    name = 'index' if f.stem == 'site' else f.stem
    html = f.read_text(encoding='utf-8')
    for k, v in ver.items():
        html = html.replace(f'?v={k}"', f'?v={v}"')
    n = 0
    def ext(m):
        global n
        n += 1
        code = m.group(1).strip() + '\n'
        h = hashlib.sha1(code.encode()).hexdigest()[:8]
        fn = f'{name}-{n}.js'
        (out / 'js' / fn).write_text(code, encoding='utf-8')
        return f'<script src="js/{fn}?v={h}"></script>'
    html = re.sub(r'<script>(.*?)</script>', ext, html, flags=re.S)
    assert '<script>' not in html
    (out / f'{name}.html').write_text(html, encoding='utf-8')
    print(f'{name}.html  ({n} קבצי קוד)')
