# -*- coding: utf-8 -*-
import ftplib, pathlib
ftp = ftplib.FTP("ftpupload.net", timeout=60); ftp.login("if0_43627261", "Mara3008"); ftp.cwd("htdocs")
buf = []
ftp.retrbinary("RETR index.html", buf.append)
data = b"".join(buf).decode("utf-8")
print("remote index.html: TSIS present:", "TSIS #01" in data, "| 'Portfolio website is live':", "Portfolio website is live" in data, "| size:", len(data))
local = pathlib.Path(r"tsis01\final\index.html").read_text(encoding="utf-8")
print("local  index.html: TSIS present:", "TSIS #01" in local, "| 'Portfolio website is live':", "Portfolio website is live" in local, "| size:", len(local))
ftp.quit()
