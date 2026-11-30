# Malayalikart (@malayalikart.in): Amazon affiliate product reels

- Tracking tag: `malayalikart-21` (links: https://www.amazon.in/dp/<ASIN>?tag=malayalikart-21)
- Style: 3D viral-animate reels in brand green #0f6a4c / gold #F5BC3A (reference: episodes/3-budget-typec). Google voice "Achird"
  (`TTS_ENGINE=google VOICE_CHANNEL=kart python3 pipeline/beat_voice.py <proj> none`).
- Number every product on screen (#1, #2 ...) to match the link page.
- Rules: no prices/ratings in the video ("today's price in the link"); a real caution per product; no "tested by me" unless the owner
  tested it; caption ends with "#ad As an Amazon Associate I earn from qualifying purchases."; never Amazon product photos (own drawings only).
- Publish: outbox JSON with "channel": "MALAYALI" (secret IG_TOKEN_MALAYALI; YouTube once YT_REFRESH_MALAYALI exists).
- Link-in-bio page: branch `gh-pages` (index.html + products.json + img/). Add each new product to products.json with the next number,
  its own image in img/, the reel link; push gh-pages. Served by GitHub Pages once enabled (Settings > Pages > gh-pages / root).
