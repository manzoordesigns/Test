#!/bin/bash
# Publish the Shuka mockups to https://shuka-seven.vercel.app
# 1. Copies every current v6 page, script, style, icon font and photo from design/ into deploy/.
# 2. Stamps each style and script link with a fingerprint of its contents (shuka-ui.css?v=1a2b3c4d),
#    so browsers can keep files for a year yet fetch a new copy the moment a file changes.
# 3. Deploys to Vercel.
set -euo pipefail
cd "$(dirname "$0")"
D=design; O=deploy
cp $D/*-v6.html $D/shuka-ui.css $D/shuka-icons.css $D/shuka-icons.woff2 $D/*.js "$O"/
rsync -a --delete $D/photos/ "$O"/photos/
cp $D/signin-v6.html "$O"/index.html
python3 - "$O" <<'PY'
import sys, glob, hashlib, re, os
o = sys.argv[1]
h = lambda f: hashlib.md5(open(os.path.join(o, f), 'rb').read()).hexdigest()[:8]
# the icon font first: its fingerprint goes into shuka-icons.css, then into the pages
fv = h('shuka-icons.woff2')
ic = os.path.join(o, 'shuka-icons.css')
open(ic, 'w').write(re.sub(r'shuka-icons\.woff2(?:\?v=[0-9a-f]+)?', 'shuka-icons.woff2?v=' + fv, open(ic).read()))
assets = [f for f in os.listdir(o) if f.endswith(('.css', '.js', '.woff2'))]
ver = {f: h(f) for f in assets}
for p in glob.glob(os.path.join(o, '*.html')):
    s = open(p).read()
    for f, v in ver.items():
        s = re.sub(r'((?:href|src)="%s)(?:\?v=[0-9a-f]+)?"' % re.escape(f), r'\1?v=%s"' % v, s)
    open(p, 'w').write(s)
print('fingerprinted', len(ver), 'files in', len(glob.glob(os.path.join(o, '*.html'))), 'pages')
PY
cd "$O" && npx vercel deploy --prod --yes 2>&1 | grep -E "Production|Error" || true
