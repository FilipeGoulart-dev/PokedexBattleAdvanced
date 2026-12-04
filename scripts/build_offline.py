#!/usr/bin/env python3
"""Gera um HTML unico e autossuficiente (sprites + gritos embutidos em base64)."""
import base64, json, os
ROOT = "/home/user"
APP = f"{ROOT}/pokedex-firered"
html = open(f"{APP}/index.html").read()
data = open(f"{APP}/data.js").read()
app = open(f"{APP}/app.js").read()
sprite_ids = json.load(open(f"{ROOT}/data/sprite_ids.json"))
dex_ids = json.load(open(f"{ROOT}/data/dex_ids.json"))

def b64(path, mime):
    return "data:" + mime + ";base64," + base64.b64encode(open(path, "rb").read()).decode()

sprites = {str(i): b64(f"{APP}/assets/sprites/{i}.gif", "image/gif") for i in sprite_ids
           if os.path.exists(f"{APP}/assets/sprites/{i}.gif")}
cries = {str(i): b64(f"{APP}/assets/cries/{i}.ogg", "audio/ogg") for i in dex_ids
         if os.path.exists(f"{APP}/assets/cries/{i}.ogg")}
emb = "window.__EMBEDDED__={sprites:" + json.dumps(sprites, separators=(",", ":")) + \
      ",cries:" + json.dumps(cries, separators=(",", ":")) + "};\n"
out = html.replace('<script src="data.js"></script>', "<script>\n" + data + "\n</script>")
for src in ("walkthrough.js", "vendor/three.min.js", "map3d.js"):
    tag = f'<script src="{src}"></script>'
    if tag not in out:
        raise SystemExit(f"tag nao encontrada no index.html: {tag}")
    out = out.replace(tag, "<script>\n" + open(f"{APP}/{src}").read() + "\n</script>")
out = out.replace('<script src="app.js"></script>', "<script>\n" + emb + app + "\n</script>")
# imagens estáticas do HTML (botões de inicial) -> data URI
import re
def inline_img(m):
    sid = m.group(1)
    return 'src="' + sprites[sid] + '"' if sid in sprites else m.group(0)
out = re.sub(r'src="assets/sprites/(\d+)\.gif"', inline_img, out)

dest = f"{ROOT}/pokedex-firered-offline.html"
open(dest, "w").write(out)
print("sprites:", len(sprites), "| cries:", len(cries))
print("arquivo:", dest, round(os.path.getsize(dest) / 1024 / 1024, 2), "MB")
