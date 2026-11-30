#!/usr/bin/env python3
"""Publish a Reel via the official Instagram Graph API (Facebook-Page-linked professional account)."""
import json, sys, time, urllib.parse, urllib.request
API = "https://graph.facebook.com/v21.0"

IG_API = "https://graph.instagram.com/v21.0"   # tokens from "Instagram Login" (start with IG...) use this host

def _call(token, method, path, **params):
    params["access_token"] = token
    data = urllib.parse.urlencode(params).encode()
    url = f"{IG_API if token.startswith('IG') else API}/{path}" + ("" if method == "POST" else "?" + data.decode())
    req = urllib.request.Request(url, data=data if method == "POST" else None, method=method)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"Instagram API {e.code}: {e.read().decode()[:400]}")

def publish_reel(ig_user_id, token, video_url, caption, cover_url=None):
    extra = {"cover_url": cover_url} if cover_url else {}
    cid = _call(token, "POST", f"{ig_user_id}/media", media_type="REELS", video_url=video_url, caption=caption, share_to_feed="true", **extra)["id"]
    for _ in range(60):
        st = _call(token, "GET", cid, fields="status_code").get("status_code")
        if st == "FINISHED": break
        if st in ("ERROR", "EXPIRED"): raise RuntimeError(f"Instagram processing {st}")
        time.sleep(10)
    else:
        raise RuntimeError("Instagram processing timed out")
    mid = _call(token, "POST", f"{ig_user_id}/media_publish", creation_id=cid)["id"]
    return {"id": mid, "url": _call(token, "GET", mid, fields="permalink").get("permalink", "")}


def find_user_id(token, username=None):
    """Work out the Instagram professional account id from the token alone (so only the token secret is needed)."""
    if token.startswith("IG"):
        return str(_call(token, "GET", "me", fields="user_id,username")["user_id"])
    try:   # Page token (what the setup guide makes): the page itself knows its Instagram account
        a = _call(token, "GET", "me", fields="instagram_business_account{id,username}").get("instagram_business_account")
        if a: return a["id"]
    except RuntimeError:
        pass
    pages = _call(token, "GET", "me/accounts", fields="instagram_business_account{id,username}").get("data", [])
    accts = [p["instagram_business_account"] for p in pages if p.get("instagram_business_account")]
    for a in accts:
        if username and a.get("username", "").lower() == username.lower(): return a["id"]
    if len(accts) == 1: return accts[0]["id"]
    raise RuntimeError(f"cannot pick Instagram account from token: {[a.get('username') for a in accts]}")
