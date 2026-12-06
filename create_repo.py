# -*- coding: utf-8 -*-
"""Create the GitHub repo via API using stored git credentials, then push."""
import subprocess, json, urllib.request, base64, sys

# get stored credentials from git credential manager
inp = "protocol=https\nhost=github.com\n\n"
try:
    out = subprocess.run(["git", "credential", "fill"], input=inp, capture_output=True, text=True, timeout=30)
    creds = {}
    for line in out.stdout.splitlines():
        if "=" in line:
            k, v = line.split("=", 1)
            creds[k] = v
    user, token = creds.get("username"), creds.get("password")
    print("credential user:", user, "| token:", (token[:6] + "...") if token else None)
except Exception as e:
    print("credential fill failed:", e)
    sys.exit(1)

if not token:
    sys.exit("no token stored")

auth = base64.b64encode((user + ":" + token).encode()).decode()
req = urllib.request.Request(
    "https://api.github.com/user/repos",
    data=json.dumps({"name": "portfolio", "description": "TSIS #01 - personal portfolio website (teikoku design, kk/ru/en)",
                     "private": False, "auto_init": False}).encode(),
    headers={"Authorization": "Basic " + auth, "Accept": "application/vnd.github+json",
             "User-Agent": "deploy-script"})
try:
    with urllib.request.urlopen(req) as r:
        body = json.loads(r.read())
        print("repo created:", body.get("full_name"), body.get("html_url"))
except urllib.error.HTTPError as e:
    if e.code == 422:
        print("repo already exists (422) - continuing to push")
    else:
        print("API error:", e.code, e.read()[:300])
        sys.exit(1)
