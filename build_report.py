# -*- coding: utf-8 -*-
"""Assemble 01_Report from docs and print to PDF via headless Chrome."""
import re, subprocess, pathlib, sys

base = pathlib.Path(__file__).parent
files = ["docs/01-requirements.md", "docs/02-design.md", "docs/04-privacy-ethics.md",
         "docs/03-traceability.md", "docs/05-reflection.md", "docs/AI_Evidence.md"]
hdr = ("# TSIS #01 — 01_Report\n\nStudent: Margulan Zhaskairatuly · SITE, 3rd year · KBTU\n"
       "Date: 2026-12-06 · Website: https://24b031036.freedev.app · Final release: tag v1.2 — commit 44f2efa — github.com/LidLowe/portfolio\n\n---\n\n")
md = hdr
for f in files:
    p = base / f
    md += "\n\n# " + p.stem.upper().replace("-", " — ") + "\n\n" + p.read_text(encoding="utf-8") + "\n\n---\n"
(base / "01_Report_full.md").write_text(md, encoding="utf-8")

def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))

def md2html(md):
    md = re.sub(r"```mermaid.*?```", "<p><i>(Mermaid diagram source preserved in docs/02-design.md)</i></p>", md, flags=re.S)
    md = re.sub(r"```(\w*)\n(.*?)```", lambda m: "<pre>" + esc(m.group(2)) + "</pre>", md, flags=re.S)
    lines = md.split("\n")
    out, in_list, in_table = [], False, False
    def close():
        nonlocal in_list, in_table
        if in_list: out.append("</ul>"); in_list = False
        if in_table: out.append("</tbody></table>"); in_table = False
    def inline(s):
        s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
        s = re.sub(r"(?<!\*)\*([^*]+?)\*(?!\*)", r"<i>\1</i>", s)
        s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
        s = re.sub(r"\[(.*?)\]\((.*?)\)", r'<a href="\2">\1</a>', s)
        return esc(s) if "&lt;" not in s and "&gt;" not in s else s
    i = 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("|") and i + 1 < len(lines) and set(lines[i+1].replace("|","").strip()) <= set("-: "):
            close(); out.append("<table><tbody>")
            cells = [c.strip() for c in ln.strip("|").split("|")]
            out.append("<tr>" + "".join("<th>%s</th>" % inline(c) for c in cells) + "</tr>")
            in_table = True; i += 2; continue
        if in_table and ln.startswith("|"):
            cells = [c.strip() for c in ln.strip("|").split("|")]
            out.append("<tr>" + "".join("<td>%s</td>" % inline(c) for c in cells) + "</tr>"); i += 1; continue
        m = re.match(r"^(#{1,3})\s+(.*)", ln)
        if m:
            close(); out.append("<h%d>%s</h%d>" % (len(m.group(1)) + 0, inline(m.group(2)), len(m.group(1)))); i += 1; continue
        if ln.strip() == "---":
            close(); out.append("<hr>"); i += 1; continue
        if re.match(r"^\s*[-*]\s+", ln):
            if not in_list: close(); out.append("<ul>"); in_list = True
            out.append("<li>%s</li>" % inline(re.sub(r"^\s*[-*]\s+", "", ln))); i += 1; continue
        if re.match(r"^\s*\d+[.)]\s+", ln):
            if not in_list: close(); out.append("<ul>"); in_list = True
            out.append("<li>%s</li>" % inline(re.sub(r"^\s*\d+[.)]\s+", "", ln))); i += 1; continue
        if not ln.strip():
            close(); i += 1; continue
        out.append("<p>%s</p>" % inline(ln)); i += 1
    close()
    return "\n".join(out)

html = ("<!doctype html><html><head><meta charset=utf-8><style>"
        "body{font-family:Georgia,'Times New Roman',serif;font-size:11pt;line-height:1.55;margin:2cm 2.2cm;color:#1a1b1e}"
        "h1{font-size:15pt;border-bottom:2px solid #7a0c12;padding-bottom:6px;margin:1.6em 0 .7em}"
        "h2{font-size:12.5pt;color:#7a0c12;margin:1.3em 0 .5em}h3{font-size:11.5pt;margin:1.1em 0 .4em}"
        "table{border-collapse:collapse;width:100%;margin:.6em 0}td,th{border:1px solid #999;padding:4px 7px;font-size:9pt;vertical-align:top}"
        "code{font-family:Consolas,monospace;font-size:9pt;background:#f4f1ec;padding:1px 4px}"
        "pre{font-family:Consolas,monospace;font-size:8.5pt;background:#f4f1ec;padding:8px;white-space:pre-wrap;overflow-wrap:break-word}"
        "hr{border:none;border-top:1px solid #ccc;margin:1.4em 0}a{color:#7a0c12}"
        "</style></head><body>" + md2html(md) + "</body></html>")
(base / "01_Report_full.html").write_text(html, encoding="utf-8")

chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
if not pathlib.Path(chrome).exists():
    chrome = r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
url = "file:///" + (base / "01_Report_full.html").as_posix()
r = subprocess.run([chrome, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                    "--print-to-pdf=" + str(base / "01_Report.pdf"), url], capture_output=True, timeout=60)
pdf = base / "01_Report.pdf"
print("PDF OK" if pdf.exists() else "PDF FAILED", pdf.stat().st_size if pdf.exists() else r.stderr[-500:])
