#!/bin/bash
# One-time setup on a fresh cloud container (owner's tools live in the repo since 17 Dec 2026).
# Idempotent: safe to run every daily run.  bash pipeline/vtools/setup.sh
set -e
# fonts used by explainer2d.py (Stoic) and make_short.py (Kadha)
[ -f /usr/share/fonts/truetype/noto/NotoSansMalayalam-Bold.ttf ] || (apt-get install -y -q fonts-noto-core fonts-noto-color-emoji >/dev/null 2>&1 || (apt-get update -qq && apt-get install -y -q fonts-noto-core fonts-noto-color-emoji >/dev/null))
# node toolkit for pipeline/ui2d and pipeline/storyflat render.mjs: web fonts + the machine's pre-installed playwright-core
TK="$HOME/.viral-agent"; mkdir -p "$TK"; cd "$TK"
[ -f package.json ] || echo '{"name":"viral-agent-tk","private":true}' > package.json
[ -d node_modules/@fontsource/noto-sans-malayalam ] || npm install --no-audit --no-fund -s @fontsource/inter@5.1.0 @fontsource/noto-sans-malayalam@5.1.0 @fontsource/jetbrains-mono@5.1.0
PW=$(node -e "console.log(require('path').dirname(require.resolve('playwright-core/package.json',{paths:[require('path').dirname(require.resolve('playwright'))]})))" 2>/dev/null || echo /opt/node-tools/node_modules/playwright-core)
[ -e node_modules/playwright-core ] || ln -sfn "$PW" node_modules/playwright-core
python3 -c "import numpy, PIL" 2>/dev/null || pip install -q numpy pillow
echo "vtools setup ok"
