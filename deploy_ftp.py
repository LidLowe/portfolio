# -*- coding: utf-8 -*-
"""Deploy TSIS #01 site to InfinityFree over FTP."""
import ftplib, pathlib, sys

HOST = "ftpupload.net"
USER = "if0_43627261"
PASS = "Mara3008"
ROOT = "htdocs"

site = pathlib.Path(r"tsis01\final")
files = ["index.html", "style.css", "script.js"]

ftp = ftplib.FTP(HOST, timeout=60)
ftp.login(USER, PASS)
print("connected:", ftp.getwelcome()[:80])

# ensure htdocs exists
def exists(path):
    try:
        ftp.size(path)
        return True
    except Exception:
        try:
            ftp.nlst(path)
            return True
        except Exception:
            return False

if not exists(ROOT):
    ftp.mkd(ROOT)
    print("created", ROOT)
ftp.cwd(ROOT)
print("cwd:", ftp.pwd())

for f in files:
    src = site / f
    with open(src, "rb") as fh:
        cmd = "STOR " + f
        ftp.storbinary(cmd, fh)
    print("uploaded", f, src.stat().st_size, "bytes")

# assets/favicon.png
try:
    ftp.mkd("assets")
    print("created assets/")
except ftplib.error_perm as e:
    print("assets/ exists:", e)
ftp.cwd("assets")
fav = site / "assets" / "favicon.png"
with open(fav, "rb") as fh:
    ftp.storbinary("STOR favicon.png", fh)
print("uploaded assets/favicon.png", fav.stat().st_size, "bytes")

ftp.quit()
print("DEPLOY DONE")
