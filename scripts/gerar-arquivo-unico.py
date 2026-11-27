"""Gera site/dist/al-moda-feminina.html: o site inteiro num arquivo só.

CSS, JS e fotos ficam embutidos, então dá para mandar o arquivo para o
celular (WhatsApp, Drive, cabo) e abrir direto, sem servidor.

Uso: python scripts/gerar-arquivo-unico.py
"""
import base64
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent / "site"
SAIDA = RAIZ / "dist" / "al-moda-feminina.html"


def ler(nome):
    return (RAIZ / nome).read_text(encoding="utf-8")


imgs = {
    p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode()
    for p in sorted((RAIZ / "assets" / "img").glob("*.webp"))
}


def embutir_imgs(texto):
    return re.sub(r"assets/img/([\w-]+)\.webp", lambda m: imgs[m.group(1)], texto)


css = ler("estilo.css")
config = ler("config.js")
app = ler("app.js")

# app.js monta caminhos de imagem em tempo de execução (troca de tons)
dinamico = "`assets/img/${b.dataset.img}.webp`"
assert app.count(dinamico) == 2, "app.js mudou: revise a troca de imagens dinâmicas"
app = app.replace(dinamico, "window.IMGS[b.dataset.img]")

html = ler("index.html")
# só as fotos trocadas pelo JS precisam ir num mapa à parte
dinamicas = {k: imgs[k] for k in sorted(set(re.findall(r'data-img="([\w-]+)"', html)))}
html = html.replace('<link rel="stylesheet" href="estilo.css">', f"<style>\n{css}\n</style>")
html = re.sub(r'\s*<link rel="preload" as="image"[^>]*>', "", html)
html = html.replace('<script src="config.js"></script>', f"<script>\n{config}\n</script>")
html = html.replace(
    '<script src="app.js"></script>',
    f"<script>window.IMGS = {json.dumps(dinamicas)};</script>\n<script>\n{app}\n</script>",
)
html = embutir_imgs(html)

restos = re.findall(r'(?:src|href)="(?!https?:|data:|#|mailto:|tel:)[^"]+"', html)
assert not restos, f"ainda há arquivos externos: {restos}"

SAIDA.parent.mkdir(exist_ok=True)
SAIDA.write_text(html, encoding="utf-8")
print(f"{SAIDA} ({SAIDA.stat().st_size / 1024 / 1024:.1f} MB)")
