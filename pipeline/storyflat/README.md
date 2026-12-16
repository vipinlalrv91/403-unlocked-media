# storyflat: Kadha Petti flat-vector storybook style (owner, 16 Dec 2026)

Style only, from the owner's reference reel: soft-gradient flat shapes, blurred depth layers, round characters with big
eyes, slow camera push, soft dissolves between beats, warm vignette, word-by-word captions (spoken words white, coming
words dim). Kid version: bright and warm. Template: channels/kadha/stories/008-kurangum-muthalayum/.

## Steps
1. script.json: beats with `say` and an optional per-beat ElevenLabs `voice` id; `style` {captionY 1530, focusY 1000}.
2. scenes.js: `export default (k) => ({ b1(k, t, d) {...}, ... })`. t = seconds into the beat, d = beat length.
   Keep characters between y 250 and 1400; captions sit around y 1530.
3. Voice: `VOICE_CHANNEL=kadha python3 pipeline/beat_voice.py <dir>` then viral-voice
   `voice.py <dir> --engine file --audio <dir>/voice/`.
4. Stills: `node pipeline/storyflat/render.mjs <dir> --stills beats` -> <dir>/stills/beats.jpg. Look and fix.
5. Video: `node pipeline/storyflat/render.mjs <dir>` (about 15-20 min for 70 s), then viral-voice
   `finish.py <dir> --no-render`, then viral-check.

## Kit (k.*)
Scenery: sky, sun, cloud, ground, hills, palm, bush, tree (returns {sitX, sitY} branch seat), fruit, river, ripple, bank,
house (Kerala), lotus. Depth: layer(blur, parallax, t, fn). Characters (face right; flip with k.with({flip:true, cx})):
monkey(x, y, s, {t, mood: happy|scared|sad|sly|angry|idea, mouth, look, wave, armsUp, hold, blink}),
croc(x, y, s, {t, mood, mouth, look, wife, body}). Cards: title(text, sub, t, t0, y), panel(x, y, w, h, t, t0, fn),
text(s, x, y, {size, color, fam:'ui'}). Timing: k.talk(t) mouth flap while the beat's voice speaks; k.at('word').
Add new animals to engine.js in the same style (soft ball() shapes, eye(), brow(), mouth()).

## Rules
Never copy the reference's content, characters or assets. Public-domain fables only, retold in our own words. No scary
or violent images. No real people, no brands.
