# 403 UNLOCKED: daily automatic run

You are running unattended in a fresh cloud session. Nobody reviews the video before it goes public,
so you are the quality gate: when in doubt, DO NOT POST and log why.

## Setup
1. `git clone https://github.com/vipinlalrv91/403-unlocked-media` (attach with add_repo push access first if needed), cd into it.
2. Fonts: `apt-get install -y -q fonts-noto-core fonts-noto-color-emoji` if `/usr/share/fonts/truetype/noto/NotoSansMalayalam-Bold.ttf` is missing.
3. ElevenLabs key is injected by the network proxy for api.elevenlabs.io. Check `curl -sS https://api.elevenlabs.io/v1/user/subscription`.
   Remaining = character_limit - character_count.

## Per video (VIDEOS_PER_DAY = 2; slot times IST: 10:00 and 16:00)
Make one video per slot, each on a different topic. Credit check before EACH video is automatic in make_short.py (falls back to the Google voice; see "Voice fallback").
1. Topic: first `- [ ]` line in `topics/queue.md` whose slug is not in `runs/log.csv`.
   If fewer than 3 topics remain, refill the queue: run the yt-viral method on Malayalam tech Shorts
   (yt-dlp search "malayalam tech tips", "android tips malayalam", "mobile tricks malayalam"; rank by views / channel median)
   and add evergreen, explainer-friendly ideas. Never copy another creator's video, script or title.
2. If `episodes/<slug>.json` does not exist, write it (schema in pipeline/make_short.py docstring), following these rules:
   - 6 scenes: hook, then 3-4 of bullets/compare/steps, then cta. Total narration 500-600 characters (= 40-52 s; keeps 2 videos/day within the ElevenLabs Starter plan).
   - Kerala Malayalam, simple and conversational; common English tech words kept in English.
   - Hook question in the first 2 seconds. On-screen text short (max ~22 chars per item).
   - Every factual claim must be verified with a reliable source (official docs, government, manufacturer). Put URLs in "sources".
     If a claim cannot be verified, drop it. No fear-mongering, no health/financial advice beyond official guidance,
     no brand-specific UI claims (say "path may vary by phone"), no fake app screens presented as real.
   - CTA scene: no "keyword". Narration exactly: "ഇത്തരം കിടിലൻ ടെക് ടിപ്സുകൾക്കായി ചാനൽ ഇപ്പോൾ തന്നെ സബ്സ്ക്രൈബ് ചെയ്യൂ!"
     Never promise a guide, link, DM or pinned comment.
   - Also fill "title" (<= 70 chars, Malayalam hook + #shorts), "caption" (Malayalam + English), "hashtags", "tags".
3. `python3 pipeline/make_short.py episodes/<slug>.json` -> videos/<slug>.mp4
4. QC (all must pass, else do not post): duration 30-62 s; 1080x1920; audio stream present;
   extract frames at 3 points per scene and LOOK at them: no tofu boxes, no text overflow, nothing cut off.
5. Publish: `cp videos/<slug>.mp4 videos/approved/<YYYY-MM-DD>_<slug>.mp4`, commit, `git push`.
   Confirm https://raw.githubusercontent.com/vipinlalrv91/403-unlocked-media/main/videos/approved/<file> returns 200.
6. Queue for posting (NO Metricool; owner removed it 17 Nov 2026). Write outbox/<YYYY-MM-DD>_<slug>.json:
   {"channel": "403", "publish_at": "<YYYY-MM-DD>T<slot>:00+05:30", "video_url": "<raw URL>",
    "title": <title>, "description": caption + "\n\n🔔 403 UNLOCKED Subscribe ചെയ്യൂ!\nBREAK THE LIMITS. EXPLORE THE FUTURE.\n\n" + hashtags,
    "caption": <same as description>, "tags": <tags>, "categoryId": "28", "privacy": "public"}
   Commit + push. GitHub Actions (.github/workflows/publish.yml, every 30 min) posts it to Instagram (Graph API)
   and YouTube (Data API) at/after publish_at and moves it to posted/ with the result. If the slot time has passed, use now + 10 min.
   YouTube uploads are Private until the Google Cloud project passes the YouTube API audit; report that to the owner.
7. Mark the topic `- [x]` in topics/queue.md, append a row to runs/log.csv (status: queued <time>), commit and push.
8. On the next run, read posted/*.json from the previous day and report each result (Instagram permalink, YouTube URL + privacy, any error).

## Failure
Any step fails -> do not post, append `failed: <reason>` to runs/log.csv, push, and stop.


## Voice (owner, 19 Nov 2026, ALL channels)
Use ElevenLabs voice TX3LPaxmHKxFdv7VOQHJ (premade, young male, confident) with model eleven_v3, language_code ml. Set "voice_id": "TX3LPaxmHKxFdv7VOQHJ" in every episode JSON.
Pronunciation: in NARRATION write English words in Malayalam script so they are said the Kerala way (e.g. ഗൈഡഡ് ആക്സസ് for Guided Access, സബ്സ്ക്രൈബ് for Subscribe, ചാനൽ, ആപ്പ്, സെറ്റിങ്സ്, ഗൂഗിൾ ലെൻസ്, ഡീമാറ്റ് അക്കൗണ്ട്). Keep on-screen captions/items in normal English where clearer. Numbers: write in Malayalam words when spoken.


## Thumbnails (owner, 19 Nov 2026), every video
Add "thumb_text": ["BIG LINE (≤18 chars)", "small line"] to every episode JSON. make_short.py writes videos/<slug>_thumb.jpg (1080x1920). Copy it next to the published video with the same name + "_thumb.jpg" (403: videos/approved/<date>_<slug>_thumb.jpg; Stoic: export.py copies it; Kadha: channels/kadha/videos/<name>_thumb.jpg), push, and put its raw URL in the outbox request as "thumbnail_url". The publisher sets it as the Instagram Reel cover and the YouTube custom thumbnail.


## Real-photo backgrounds (owner, 22 Nov 2026), every 403 video
Give EVERY scene a "photo": "<English prompt>" describing a realistic scene that matches what the narrator says
(e.g. "a worried young Malayali man searching a sofa for his lost phone in a Kerala living room").
make_short.py generates it once with Cloudflare FLUX (assets/photos/<slug>-<n>.jpg, committed with the video), pans slowly
behind the text cards, and uses the hook photo for the thumbnail. Rules: people and places look Kerala/Indian; never ask for
app screens, UI, text, logos or brand phones (style suffix already forces generic Android phones with screens turned away);
no real/famous people. QC: look at every photo frame; regenerate (delete the jpg, re-run) if hands/faces look broken or any text/logo appears.


## Photo update (owner, 23 Nov 2026): NO PEOPLE in 403 backgrounds
Every "photo" prompt must show the real subject of the video, never a person: the device, the object, the place or the situation
(e.g. "a modern Android smartphone lying on a wooden desk next to a cup of tea", "a laptop on a table in a quiet room",
"earphones coiled next to a phone", "a winding misty hill road in Munnar", "a car dashboard phone holder on a hill road",
"a city bus interior with empty seats"). No people, faces, hands or body parts (the style suffix also forbids them).
Screens stay dark, turned away or blurred (never fake app UI). QC: regenerate any photo where a person or hand appears.


## Voice fallback (owner, 25 Nov 2026, ALL channels)
make_short.py picks the voice engine automatically. Do NOT skip a video for low ElevenLabs credits any more:
1. ElevenLabs while credits cover the video's uncached lines (checked before rendering).
2. Otherwise Google Cloud Text-to-Speech, Chirp3-HD Malayalam (key injected by the proxy for texttospeech.googleapis.com):
   403 = Puck, Stoic = Charon, Kadha narrator = Kore, Kadha characters mapped in GOOGLE_FOR (make_short.py).
3. If Google fails, the free Edge voice (Midhun / Sobhana).
The output JSON says "voice_engine"; mention it in the run report. Still push-notify the owner when ElevenLabs is below 12,000.


## NEW STYLE (owner, 29 Nov 2026): every 403 video in the 3D "bike mount" design (viral-animate)
Replaces the photo-card style above for BOTH daily 403 slots. Facts, sources, topic rules, outbox/queue steps stay the same.
Reference project: episodes/viral/bike-phone-mount/ (script.json + scenes.js) - copy its look: dusk/night 3D room, glowing accent
colour, real objects that act out each sentence (phones, gauges, chips, padlocks, routers, cards ...), word-timed Malayalam captions, sfx.
Per video:
1. Make a project dir in the scratchpad: script.json with "label" (hook text ≤ 26 chars), "style": {"accent": "#FF8A3D" (or a topic colour)},
   5-7 beats ("say": Kerala Malayalam with English tech words in English, one *starred* key word per beat for kit.at), "sources", "sfx" on key words.
   First sentence ≤ 6 words, total 20-35 s. Last beat = share/follow line, e.g. "ഇത് ആവശ്യമുള്ള കൂട്ടുകാരന് share ചെയ്യൂ, 403 UNLOCKED follow ചെയ്യൂ!".
2. python3 ~/.claude/skills/viral-animate/timing.py <dir>; write scenes.js (one scene per beat; motion in the first 0.5 s; tie actions to kit.at(word);
   keep objects between y 250-1200 px; NO people/animals/brand logos); render --stills beats, LOOK at stills/beats.jpg, fix framing until clean.
3. Voice: python3 pipeline/beat_voice.py <dir> TX3LPaxmHKxFdv7VOQHJ  (ElevenLabs -> Google -> Edge automatically), then
   python3 ~/.claude/skills/viral-voice/voice.py <dir> --engine file --audio <dir>/voice/ ; trim dead air > 1.2 s if any.
4. python3 ~/.claude/skills/viral-voice/finish.py <dir>  (~20-25 min); python3 ~/.claude/skills/viral-check/check.py <dir>/final.mp4 must pass
   (fix "movement in first 3 s" warnings with a faster opening push-in/shake).
5. Copy final.mp4 -> videos/approved/<date>_<slug>.mp4, a frame (~1.5-4 s) -> <date>_<slug>_thumb.jpg, script.json+scenes.js -> episodes/viral/<slug>/,
   caption/title/tags in the outbox JSON exactly as before (with sources in the caption where useful). Start both 403 videos FIRST in the run
   (render in background) so they finish before 10:00.


## 403 TOPIC VARIETY (owner, 12 Dec 2026)
Owner said all 403 videos feel the same (Gemini). From now: Gemini / any Google-AI topic at most once a week (none before 19 Dec);
never the same company two days running; prefer "wow" or "this protects you" payoffs (AI tools from different makers, scam/safety,
government digital services like Sanchar Saathi, Aadhaar lock, DigiLocker). Take topics from the 12 Dec block in topics/queue.md
in order, verifying each on official pages; skip any that can't be verified. Keep all other 403 rules.

403 GROWTH (owner request 24 Dec 2026: more followers, better engagement, viral topics). Applies to every 403 video; see the schedule below.
SCHEDULE 25 Dec 2026 to 8 Jan 2027 (owner agreed 24 Dec): 2 videos a day, 13:00 and 21:00 IST: one WhatsApp or scam/safety + one surprising fact or phone trick.
Networking, PC/OS and vehicle about 2 a week EACH, in place of the second video; their "one per day" rules are paused. DATE topics always run on their day.
From 9 Jan: back to 4 a day (10:00, 13:00, 16:00, 21:00) and the old mix unless the owner decides otherwise; compare medians that day (223 before 12 Dec, 134 for 12-22 Dec).
Evidence, public YouTube counts on 24 Dec (149 Shorts, median 151 views): WhatsApp median 545, scam/safety 424, other Android 163, Google AI 156,
vehicle 141, other AI 134, Windows/Linux 124, networking 63 (best networking video: public Wi-Fi safety, 637). Small samples: treat as direction, re-measure monthly.
1. Take lines of the GROWTH BLOCK at the end of topics/queue.md first for the free slot (and the vehicle slot where tagged), respecting DATE.
2. Hook = a personal risk, loss or surprise in the viewer's own life ("പണം കിട്ടാൻ PIN വേണ്ട!"), never the feature or term name ("IP address എന്താണ്?"). Networking, PC and vehicle topics too: start from the everyday problem.
   Never overstate: no false panic, deadline or "banned" wording.
3. Show the pay-off visual or the problem on screen in the first second; no intro.
4. One beat before the last asks ONE real question people can answer from experience ("നിങ്ങൾക്ക് ഇങ്ങനെ call വന്നിട്ടുണ്ടോ?"). Repeat it as the first line of the caption. This is not "comment KEYWORD" bait, which stays banned.
5. Last beat names WHO to send it to and why, then follow: "അമ്മയ്ക്കും അച്ഛനും ഇത് share ചെയ്യൂ, 403 UNLOCKED follow ചെയ്യൂ". Keep both lines short to save voice credits.
   LENGTH: if a voiced video runs over 35 s, run `python3 pipeline/vtools/tempo.py <dir>` once (7% faster voice + timing) instead of re-voicing.
6. Step-by-step videos: hold a full checklist card for the last steps so it is worth saving. Plain titles, no ** marks.
   FRIENDLY VOICE (owner 24 Dec 2026): voice_timed.py adds a [friendly] delivery tag for 403 by itself. Write lines the way a friend talks ("പേടിക്കേണ്ട കേട്ടോ!", "ശ്രദ്ധിക്കണേ"), not like a news reader. Example: episodes/ui2d/meta-muse-india/.
7. Before voicing, grep the slug AND the idea in topics/queue.md and posted/ (chat lock was repeated on 24 Dec).

Also (owner, 12 Dec 2026): include trending PC / computer / Windows topics; at least one PC video every 2 days. The daily pair can be any two of: AI tool (non-Google preferred), PC/Windows, phone trick, safety/scam, government digital service, as long as the two differ. Take lines from topics/queue.md top to bottom.

OPERATING SYSTEMS (owner, 12 Dec 2026): one OS / Linux / Windows video every day for now (Kali Linux, Parrot OS, Linux tips, Windows tips), in topics/queue.md order; both daily 403 videos may be PC/OS.
Security distros are EDUCATIONAL ONLY: explain what it is, who uses it (security professionals, students in legal labs), and say plainly that testing or entering
someone else's device/network/account without permission is a crime in India (IT Act 2000, sections 43 and 66). Never show attack steps, tools running against targets,
password/WiFi/social-media "hacking" hooks, or anything that reads as a how-to. No distro logos (403 no-logos rule): show generic terminals, laptops and name text only.
Verify on official docs (kali.org, parrotsec.org, ubuntu.com, linuxmint.com, learn.microsoft.com).

403 FOUR A DAY (owner, 12 Dec 2026): 403 UNLOCKED posts 4 videos daily at 10:00, 13:00, 16:00 and 21:00 IST (next 4 topics from topics/queue.md). Render 3D videos two at a time: (403 #1 + #2), (Kart 13:00 + 403 #3), (403 #4 + Kart 21:00).

## VEHICLE TIPS (owner 13 Dec 2026)
- 403 UNLOCKED: ONE vehicle / transport tip per day among the 4 videos (topics/queue.md interleaves them; tag "Vehicle:").
- Themes: mParivahan, DigiLocker DL/RC, Parivahan services (e-challan check, Sarathi DL renewal, PUCC, vehicle details), FASTag / Rajmargyatra, road-safety rights (cashless accident treatment, Good Samaritan).
- Verify on official sources only (morth.gov.in, parivahan.gov.in, echallan.parivahan.gov.in, sarathi.parivahan.gov.in, nhai.gov.in, Kerala MVD) and name them in the caption. Fines, fees and prices change: give the date and say "check current".
- Never show a real person's number plate or RC (use a clearly fake demo like KL 00 XX 0000). No "how to avoid a challan / camera" tricks, no evading police or tolls.
- Visual: road/vehicle props (bike, car, phone with app-style screen, toll gate), no brand logos (generic app screens; say the app name in voice/caption).

## 403 STYLE CHANGE: ui2d (owner, 13 Dec 2026)
From 14 Dec every 403 UNLOCKED video uses the flat 2D "UI explainer" style in pipeline/ui2d (see pipeline/ui2d/README.md),
NOT the 3D viral-animate laptop/bike-mount style. Template: episodes/ui2d/wsl-linux-on-windows/. Render: node pipeline/ui2d/render.mjs <dir>
(~1-2 min), then finish.py <dir> --no-render. Malayalikart reels stay in 3D viral-animate (products).
Save each 403 project's script.json + scenes.js to episodes/ui2d/<slug>/.

## BRAND NAME IN VOICE (owner 13 Dec 2026)
The voice must say the channel name in ENGLISH: "Four-oh-three Unlocked", never "നാല്പത്തിമൂന്ന്" / "40 മൂന്ന്". pipeline/beat_voice.py does this automatically for "403 UNLOCKED" in any beat; captions on screen still show 403 UNLOCKED. Never put "403" alone in a "tts" override.

## NETWORKING TOPICS (owner 16 Dec 2026)
Owner: add networking topics (HTTPS, VPN, proxy server, cache, ...). 25 topics added at the end of topics/queue.md (net-*).
RULE: exactly ONE networking video per day among the 4, the next unchecked net-* line in order. With the existing rules
(at least 1 OS video, exactly 1 vehicle video) that leaves one slot for AI tools / phone tricks / safety. Simple analogies
on ui2d cards/diagrams, generic screens only (no ISP/router brands or their menus). Never attack steps, "hack Wi-Fi",
firewall/VPN bypass or "watch blocked sites" hooks. Verify on official/standards sources and name them in the caption.
