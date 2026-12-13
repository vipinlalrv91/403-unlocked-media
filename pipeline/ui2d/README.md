# ui2d: 403 UNLOCKED "UI explainer" style (owner, 13 Dec 2026)

Flat 2D motion graphics: dark charcoal background with a soft accent glow, kinetic top headline (words appear
as spoken, blur to sharp, *hot* words in an accent pill), UI cards (windows, terminals, code with syntax colours,
phone screens, rows, chips, buttons, cursor), accent highlight bars, glowing sweep lines, connector curves,
a step pill at the bottom ("✓ 03 /07 | One command") and a small pixel padlock mascot (ours, 403 = unlocked)
that hops each beat and opens on the last beat. Accent default #C8F04A.

Template: episodes/ui2d/wsl-linux-on-windows/ (script.json + scenes.js).

## Steps (per video)
1. script.json: same as viral-script, plus a short English `step` label per beat (2-3 words), `label` = topic chip.
2. scenes.js: `export default (ui) => ({ b1(ui, t, d) {...}, ... })`; t = seconds into the beat, d = beat length.
   Keep content between y 560 and 1440 (headline above, step pill + mascot below). Width 80..1000.
3. Voice: `VOICE_CHANNEL=403 python3 pipeline/beat_voice.py <dir> TX3LPaxmHKxFdv7VOQHJ` then viral-voice `voice.py <dir> --engine file --audio <dir>/voice/`.
4. Stills: `node pipeline/ui2d/render.mjs <dir> --stills beats` -> <dir>/stills/beats.jpg. Look and fix.
5. Video: `node pipeline/ui2d/render.mjs <dir>` (about 1-2 minutes, no WebGL; can run alongside a 3D render).
6. Audio: viral-voice `finish.py <dir> --no-render` (never without --no-render: that would call the 3D renderer).
7. viral-check on final.mp4.

## Helpers (ui.*)
card(x,y,w,h,{t,t0,title,kind:'file'|'term'|'app'|'none',light,glow},body(x,y,w,h)) · code(x,y,[[ [text,'key'|'val'|'com'|'str'|'red'|'dim'|'amber'] ]],{t,t0,size,lh})
hl(x,y,w,h,t,t0) highlight bar · sweep(x,y,w,t,t0) · chip(x,y,text,{t,t0,icon,mono,align:'center',fill,color})
tag(x,y,text,color,{t,t0,align}) · link([x1,y1,x2,y2],t,t0,dur) -> end point · button(x,y,w,h,text,{t,t0,ghost,press})
toggle(x,y,on) · cursor(x,y,t,clickAt) · phone(x,y,w,h,{t,t0,light},body) · row(x,y,w,text,{t,t0,icon,active,right,h,mal})
big(text,x,y,{t,t0,size,color,fam}) · icon(emoji,x,y,size,{t,t0}) · text(s,x,y,{size,weight,color,align,fam:'mono',mal}) · typed(s,t,t0,cps)
ui.at('word') = when a word is spoken in this beat. ui.C = colours, ui.AC = accent.

## Rules
No real logos (draw generic UI, write the product name as text), no real people's data (demo numbers/plates only),
no copied assets from the reference channel; our own mascot only.

Brand in voice: beat_voice.py turns "403 UNLOCKED" into "Four-oh-three Unlocked" (English) for the TTS; on-screen text stays 403 UNLOCKED.
