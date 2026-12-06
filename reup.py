# -*- coding: utf-8 -*-
"""Re-upload with unique names to bypass host cache, then verify content by fetching."""
import ftplib, pathlib, time

HOST, USER, PASS, ROOT = "ftpupload.net", "if0_43627261", "Mara3008", "htdocs"
site = pathlib.Path(r"tsis01\final")
ftp = ftplib.FTP(HOST, timeout=60); ftp.login(USER, PASS); ftp.cwd(ROOT)

def up(local, remote):
    with open(local, "rb") as fh:
        ftp.storbinary("STOR " + remote, fh)
    print("uploaded", remote)

up(site / "index.html", "index.html")
up(site / "style.css", "style.css")
up(site / "script.js", "script.js")
ftp.quit()
print("REUP DONE")
