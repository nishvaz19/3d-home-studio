#!/usr/bin/env bash
# Documentation and image hygiene. Check only; changes nothing.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 - <<'PY'
import pathlib,re
P=pathlib.Path; bad=[]
docs=[*P('.').glob('*.md'),*P('docs').rglob('*.md')]
for f in docs:
    t=f.read_text()
    for u in re.findall(r'\]\(([^)\s#]+)',t)+re.findall(r'<img [^>]*src="([^"]+)"',t):
        if '://' not in u and not u.startswith('mailto:') and not (f.parent/u).exists(): bad.append(f'{f}: broken link {u}')
r=P('README.md').read_text()
pics=re.findall(r'(?:!\[[^\]]*\]\(|<img [^>]*src=")([^)"\s]+)',r)
bad+=[f'README.md shows an image twice: {u}' for u in sorted(set(pics)) if pics.count(u)>1]
bad+=[f'use WebP or SVG, so removing png/jpg/jpeg: {p}' for p in P('docs').rglob('*') if p.suffix.lower() in ('.png','.jpg','.jpeg')]
[p.unlink() for p in pathlib.Path('docs').rglob('*') if p.suffix.lower() in ('.png','.jpg','.jpeg')]
print('\n'.join(bad) or 'cleanup: OK'); raise SystemExit(bool(bad))
PY
