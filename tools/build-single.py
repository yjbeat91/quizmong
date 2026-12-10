#!/usr/bin/env python3
"""index.html + data.js + app.js 를 HTML 파일 하나로 합쳐 gemini/퀴즈몽.html 을 만든다.
Gemini Canvas 같은 곳에 코드 한 덩어리로 붙여 넣을 때 쓴다.
실행: python3 tools/build-single.py
"""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text(encoding='utf-8')
for name in ('data.js', 'app.js'):
    tag = f'<script src="{name}"></script>'
    assert tag in html, tag
    code = (root / name).read_text(encoding='utf-8').replace('</script', '<\\/script')
    html = html.replace(tag, f'<script>\n/* ===== {name} ===== */\n{code}\n</script>')
out = root / 'gemini' / '퀴즈몽.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding='utf-8')
print(out, len(html.encode('utf-8')), 'bytes')
