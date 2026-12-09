"""Compare live JS/CSS with the accepted local production build (stdlib only)."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urljoin
import hashlib
import json
import re

base = 'https://guysmileysells.github.io/path-to-rise-prototype/'
root = Path(__file__).resolve().parents[2]

def fetch(url):
    with urlopen(Request(url, headers={'Cache-Control': 'no-cache'}), timeout=45) as response:
        assert response.status == 200
        return response.read()

html = fetch(base).decode('utf-8')
assets = re.findall(r'(?:src|href)="([^"]+\.(?:js|css))"', html)
assert assets, 'No app assets referenced'
results = []
for asset in assets:
    live = fetch(urljoin(base, asset))
    local = (root / 'dist' / asset.removeprefix('./').lstrip('/')).read_bytes()
    equal = live == local
    results.append({'url': urljoin(base, asset), 'http': 200, 'sha256': hashlib.sha256(live).hexdigest(), 'matchesAcceptedBuild': equal})
    assert equal, f'Served asset differs from accepted build: {asset}'
assert any(row['url'].endswith('.js') for row in results)
assert any(row['url'].endswith('.css') for row in results)
output = {'base': base, 'passed': True, 'assets': results}
(root / 'evidence/what-to-expect/hosted-assets.json').write_text(json.dumps(output, indent=2), encoding='utf-8')
print(json.dumps(output, indent=2))
