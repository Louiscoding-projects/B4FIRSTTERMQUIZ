#!/usr/bin/env python3
"""Bundle the project into one self-contained HTML file: dist/basic4-french.html

Usage: python3 build.py
Inlines every stylesheet, script and audio clip listed by index.html.
"""
import base64
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "dist" / "basic4-french.html"


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def inline_css(match):
    return f"<style>\n{read(match[1])}</style>"


def inline_audio(match):
    data = base64.b64encode((ROOT / match[1]).read_bytes()).decode("ascii")
    return f'"data:audio/mpeg;base64,{data}"'


def inline_js(match):
    code = read(match[1])
    code = re.sub(r'"(audio/[^"]+\.mp3)"', inline_audio, code)
    return f"<script>\n{code}</script>"


html = read("index.html")
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, html)
html = re.sub(r'<script src="([^"]+)"></script>', inline_js, html)

OUTPUT.parent.mkdir(exist_ok=True)
OUTPUT.write_text(html, encoding="utf-8")
print(f"Built {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size / 1e6:.2f} MB)")
