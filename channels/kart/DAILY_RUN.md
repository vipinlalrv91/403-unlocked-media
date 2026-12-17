# Malayalikart daily run (owner, 1 Dec 2026): 2 ad reels per day, Instagram 13:00 + 21:00 IST

Products come from the store catalog (gh-pages branch, products.json; ~54 items, all with the malayalikart-21 tag or the
owner's own link.amazon short links). New trending products arrive WEEKLY as a JSON batch the owner fetches with Claude in
Chrome (prompt: channels/kart/WEEKLY_PRODUCTS_PROMPT.md); add them like the 30 Nov batch (channels/kart/catalog/).

Every day:
1. git -C /tmp/ghp pull (worktree of gh-pages; recreate with `git worktree add /tmp/ghp gh-pages` if missing). Pick the
   next 2 products WITHOUT "reel": true. Prefer variety (different categories) and higher-commission categories
   (Kitchen, Home & Living, Home Appliances, Personal Care) over Electronics; skip anything medical-claim heavy.
2. Facts: use ONLY the product's pros/cons in products.json (from the Amazon listing). No prices, ratings, "best", "No.1",
   discounts or "tested by me". Every reel has one honest caution (a con) on screen and in the voice.
3. Reel = 3D viral-animate project in the scratchpad, Malayalikart look (green #0c3a2a room, gold #F5BC3A accent, table).
   Templates: channels/kart/episodes/agaro-water-flosser/ (single product, best) and 3-budget-typec/.
   5-6 beats, 20-30 s: hook (a problem, <= 6 words) -> product + what it does -> 2 key features as tags -> the caution ->
   "Link bio-യിൽ, product number <n>. Malayalikart follow ചെയ്യൂ!" Last scene: LINKS IN BIO #<n> + "#ad · Amazon affiliate".
   Build the product from simple shapes in the right colours (see its "look"); no logos, no fake text on it.
   Check stills (signs fully inside the frame, nothing under the caption), voice:
   VOICE_CHANNEL=kart python3 pipeline/beat_voice.py <proj> iP95p4xoKVk53GoZ742B   (owner 9 Dec 2026: ElevenLabs free premade voice "Chris"; falls back to Google Achird, then Edge) ; viral-voice voice.py --engine file ;
   finish.py ; viral-check must pass. Render the two reels ONE AFTER ANOTHER (memory) and not while Kadha renders.
4. Save channels/kart/videos/<date>_<slug>.mp4 + _thumb.jpg and channels/kart/episodes/<slug>/ (script.json, scenes.js).
5. Outbox: outbox/<date>_kart-<slug>.json, channel "MALAYALI", only ["instagram"] (until YT_REFRESH_MALAYALI exists),
   publish_at 13:00 / 21:00 IST, caption = hook line, product name with #<n>, ✅ 2-3 pros, ⚠️ caution,
   "🛒 Link bio-യിൽ: links.malayalikart.in → #<n>. ഇന്നത്തെ price link-ൽ നോക്കൂ.", blank line,
   "#ad As an Amazon Associate I earn from qualifying purchases.", hashtags (#malayalikart + 4-6 topical).
6. Website: in products.json set "reel": true, "pick": true, "added": <date>, "reel": true; if its img is a placeholder
   card (see channels/kart/catalog/TODO_photos.md) replace it with a clean 3D still of the product: copy the project,
   set script label " " and style.caption_y 6000, render a 1080-wide still (render.mjs with the tile scale changed to
   1080, temp copy, delete after), crop a square around the product, save gh-pages img/<file>.jpg. Push gh-pages.
7. Log channels/kart/runs/log.csv (<date>,<slug>,#<n>,queued HH:MM) and push main.

## Real product photos (owner asked 1 Dec 2026)
Amazon's Associates rules allow Amazon's product images only through Amazon's own tools (SiteStripe / Product
Advertising API), shown from Amazon's servers; never download Amazon listing photos into reels or the site.
Real images therefore come from the OWNER: photos / 5-10 s phone clips of products he has bought, uploaded to the
Google Drive folder "Malayalikart products" (one sub-folder or file name per product, e.g. "55 flosser.jpg").
Before making a product's reel, search Drive (Google Drive connector) for that folder/product. If found: use the
real clip/photo as the opening and product shots (crop 9:16, keep captions clear of the 1240 px caption line) and as
the website image (square crop, 800 px); then the caption may say "ഞങ്ങൾ ഉപയോഗിച്ചു നോക്കി" ONLY if the owner
confirms he used it. If not found: 3D-only reel as above.
When the Product Advertising API is approved (after ~10 qualifying sales), switch the website to official images.

## WhatsApp channel (owner, 1 Dec 2026): https://whatsapp.com/channel/0029VbEL5P0JENxvK8A5dI2O
WhatsApp has no API for posting to Channels, so the owner posts by hand. For every Malayalikart reel, write a
ready-to-paste WhatsApp post to channels/kart/whatsapp/<date>.md (and include both texts in the daily summary):
  🛒 *#<n> <short name>*
  <one-line problem/benefit in Malayalam>
  ✅ <pro 1>  ✅ <pro 2>
  ⚠️ <caution>
  👉 <the product's Amazon link exactly as in products.json>
  🎬 Reel: <Instagram reel link, once posted>
  #ad · As an Amazon Associate I earn from qualifying purchases.
Never shorten or mask the Amazon link with other shorteners.
Also append each new product (and fill the "Reel link" column after posting) in the owner's Google Sheet
"Malayalikart WhatsApp posts" (id 1f82xmJwqS5vH2jcSFX0XxaAUPR18eX4cxEGzZlKq8PI, tab "WhatsApp posts"; columns:
No. | Product | Category | Amazon link | WhatsApp post | Reel link | Posted on WhatsApp (date)) with the Google Sheets
connector (append to the same file; never create a new sheet). Leave column G for the owner.

## STOPPED (owner, 17 Dec 2026)
Owner: "Stop posting in malayalikart". No Kart reels, nothing queued for channel MALAYALI, weekly products reminder disabled.
The store website (gh-pages) and existing posts stay as they are. Only the owner can restart Kart.
