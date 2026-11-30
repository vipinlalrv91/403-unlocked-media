#!/usr/bin/env python3
"""Post every due request in outbox/*.json to Instagram + YouTube, then move it to posted/.

Request JSON: {"channel": "403" | "STOIC" | "KADHA" | "MALAYALI", "publish_at": "2026-11-18T10:00:00+05:30", "video_url": "...",
               "title": "...", "description": "...", "caption": "...", "tags": [...], "categoryId": "28"}
Secrets per channel (GitHub Actions env): IG_USER_ID_<CH>, IG_TOKEN_<CH>, YT_REFRESH_<CH>; shared YT_CLIENT_ID, YT_CLIENT_SECRET.
A platform whose secrets are missing is skipped; a request with no configured platform stays in the outbox."""
import datetime as dt, glob, json, os, shutil, sys, tempfile, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ig_publish import publish_reel, find_user_id
from yt_upload import upload_short

IG_USERNAME = {"MALAYALI": "malayalikart.in"}
YT_CHANNEL = {"403": "UCeS13InBe6Upz3qgMcAwgDA", "STOIC": "UCtMTEJfHGHxEeWn1rToKygA", "KADHA": "UC1rMC_lvwPFW6SgNsOsJLdQ"}
now = dt.datetime.now(dt.timezone.utc); changed = False
for path in sorted(glob.glob("outbox/*.json")):
    req = json.load(open(path, encoding="utf-8")); ch = req["channel"].upper()
    if dt.datetime.fromisoformat(req["publish_at"]) > now:
        print(f"{path}: not due yet ({req['publish_at']})"); continue
    env = lambda k: os.environ.get(k, "").strip()
    ig_uid = env(f"IG_USER_ID_{ch}")
    if env(f"IG_TOKEN_{ch}") and not ig_uid:   # only the token saved (e.g. IG_TOKEN_MALAYALI): look the account id up
        try: ig_uid = find_user_id(env(f"IG_TOKEN_{ch}"), IG_USERNAME.get(ch))
        except Exception as e: print(f"{path}: Instagram account lookup failed: {e}")
    ig_ok = ig_uid and env(f"IG_TOKEN_{ch}")
    # Override per request with "yt_secret" if a token is saved under another name.
    YT_SECRET_FOR = {"403": "403", "STOIC": "KADHA", "KADHA": "STOIC"}  # owner saved tokens swapped: KADHA slot = The Stoic Bull, STOIC slot = Kadhapetti
    yt_secret = req.get("yt_secret", YT_SECRET_FOR.get(ch, ch)).upper()
    yt_ok = env(f"YT_REFRESH_{yt_secret}") and env("YT_CLIENT_ID") and env("YT_CLIENT_SECRET")
    if not (ig_ok or yt_ok):
        print(f"{path}: no secrets configured for channel {ch}; leaving in outbox"); continue
    result = {"posted_at": now.isoformat()}
    if req.get("set_thumbnails"):   # backfill custom thumbnails on already-uploaded videos (no upload)
        from yt_upload import set_thumbnails
        result["thumbnails"] = set_thumbnails(env("YT_CLIENT_ID"), env("YT_CLIENT_SECRET"), env(f"YT_REFRESH_{yt_secret}"), req["set_thumbnails"])
        req["result"] = result
        json.dump(req, open(os.path.join("posted", os.path.basename(path)), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        os.remove(path); changed = True; print(f"{path}: {json.dumps(result)}"); continue
    only = req.get("only") or ["instagram", "youtube"]
    ig_ok = ig_ok and "instagram" in only; yt_ok = yt_ok and "youtube" in only
    if ig_ok:
        try: result["instagram"] = publish_reel(ig_uid, env(f"IG_TOKEN_{ch}"), req["video_url"], req["caption"], req.get("thumbnail_url"))
        except Exception as e: result["instagram"] = {"error": str(e)}
    else: result["instagram"] = {"skipped": "no secrets"}
    if yt_ok:
        tmp = os.path.join(tempfile.gettempdir(), "v.mp4")
        try:
            if req.get("compile"):   # weekly long video: build it here from the episode files in the repo (no big files in git)
                import subprocess; c = req["compile"]
                if not os.path.exists("/usr/share/fonts/truetype/noto/NotoSansMalayalam-Bold.ttf"):
                    subprocess.run("sudo apt-get install -y -q fonts-noto-core >/dev/null", shell=True)
                subprocess.run(["python3", "pipeline/compile_kadha.py", str(c["part"]), str(c["first"]), str(c["last"]), c["title"]], check=True)
                tmp = f"videos/long/ramayanam-part-{c['part']}.mp4"; req["thumbnail_file"] = f"videos/long/ramayanam-part-{c['part']}_thumb.jpg"
                ch_txt = open(f"videos/long/ramayanam-part-{c['part']}_chapters.txt", encoding="utf-8").read()
                req["description"] = req["description"].replace("{CHAPTERS}", ch_txt)
            else:
                urllib.request.urlretrieve(req["video_url"], tmp)
            result["youtube"] = upload_short(env("YT_CLIENT_ID"), env("YT_CLIENT_SECRET"), env(f"YT_REFRESH_{yt_secret}"), tmp, dict(req, expected_channel_id=YT_CHANNEL.get(ch)))
        except Exception as e: result["youtube"] = {"error": str(e)}
    else: result["youtube"] = {"skipped": "no secrets"}
    yt_err = str(result.get("youtube", {}).get("error", ""))
    if "quota" in yt_err.lower():  # YouTube daily upload quota hit: keep YouTube part queued for the next run
        done = [p for p in ("instagram",) if "id" in result.get("instagram", {})]
        req["only"] = ["youtube"]; req.setdefault("history", []).append(result)
        json.dump(req, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1); changed = True
        print(f"{path}: YouTube quota exceeded, will retry later"); continue
    req["result"] = result
    json.dump(req, open(os.path.join("posted", os.path.basename(path)), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    os.remove(path); changed = True
    print(f"{path}: {json.dumps(result, ensure_ascii=False)}")
sys.exit(0)
