#!/usr/bin/env python3
"""Gera o cartão-imagem do roadmap a partir de docs/discord-anuncio.md.

O cartão é renderizado com ImageMagick 6 (sem navegador): fundo, cartões
arredondados e texto. As fontes são as mesmas do app (public/fonts), então o
resultado combina com a identidade visual do PokéAtlas.

Uso:
    python3 scripts/make-roadmap-card.py [saida.png] [tema]

    saida  caminho do PNG (padrão: docs/roadmap-v2.png)
    tema   light (padrão) ou dark

Requer: ImageMagick 6 (comando `convert`) e as fontes em public/fonts/.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONT_SANS = ROOT / "public/fonts/dm-sans.ttf"
FONT_DISPLAY = ROOT / "public/fonts/outfit.ttf"

W = 1200
PAD = 72
CONTENT = W - PAD * 2

TEMAS = {
    "light": {
        "bg": "#f8f9f6",
        "card": "#ffffff",
        "line": "#e9ece5",
        "text": "#2c3431",
        "muted": "#8c918b",
        "accent": "#e97850",
        "green": "#426956",
        "soft": "#fdf0e9",
    },
    "dark": {
        "bg": "#12181a",
        "card": "#1b2427",
        "line": "#2b383b",
        "text": "#eef2ec",
        "muted": "#93a09b",
        "accent": "#f08a63",
        "green": "#8cc7a7",
        "soft": "#2a211d",
    },
}

# (título, aviso/chip, detalhe)
FASES = [
    ("Fase 0 · Base", "preparação", "Sprites, enquadramento e fontes antes de encher a dex"),
    ("Fase 1 · Johto", "+100 Pokémon", "Encontros de Crystal e coluna de jogo na tabela"),
    ("Fase 2 · Hoenn", "+135 Pokémon", "Emerald: rotas, Safári e mergulho"),
    ("Fase 3 · Sinnoh", "+107 Pokémon", "Platinum, com tabelas que mudam por horário"),
    ("Fase 4 · Unova", "+156 Pokémon", "Black/White, com diferenças de estação"),
    ("Fase 5 · Kalos", "+72 Pokémon", "X/Y, mais as Hordas como método"),
    ("Fase 6 · Alola", "+88 Pokémon", "Sun/Moon, com encontros por S.O.S."),
    ("Fase 7 · Galar, Hisui e Paldea", "+216 Pokémon", "Clima, dia e noite, e variação por versão"),
]

STATS = [
    ("154", "hoje"),
    ("1.028", "no fim"),
    ("8", "fases"),
    ("9", "regiões"),
]


def convert(*args: str) -> None:
    cmd = ["convert", *args]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        sys.exit(f"convert falhou: {' '.join(cmd)}\n{proc.stderr}")


def measure(font: Path, size: int, text: str) -> int:
    """Largura em pixels de um texto (sem margem)."""
    proc = subprocess.run(
        ["convert", "-font", str(font), "-pointsize", str(size), f"label:{text}", "info:"],
        capture_output=True,
        text=True,
    )
    # info: mostra "label:<texto> PNG 397x37 ..."
    for token in proc.stdout.split():
        if token.count("x") == 1 and token.replace("x", "").isdigit():
            return int(token.split("x")[0])
    sys.exit(f"não consegui medir: {text!r}")


def png(width: int, height: int, color: str) -> str:
    proc = subprocess.run(
        ["convert", "-size", f"{width}x{height}", f"xc:{color}", "png:-"],
        capture_output=True,
    )
    path = f"/tmp/card-{width}x{height}-{abs(hash(color)) % 100000}.png"
    Path(path).write_bytes(proc.stdout)
    return path


def caption(text: str, font: Path, size: int, width: int, color: str = "black") -> str:
    """Texto quebrado em várias linhas; devolve caminho do PNG."""
    path = f"/tmp/caption-{abs(hash((text, size, width, color))) % 100000}.png"
    convert(
        "-background", "none", "-fill", color,
        "-font", str(font), "-pointsize", str(size),
        "-size", f"{width}x", "caption:" + text, path,
    )
    return path


def build(out: Path, tema: str = "light") -> None:
    c = TEMAS[tema]

    # --- geometria -----------------------------------------------------
    HEADER_H = 272
    STATS_H = 150
    ROW_H = 92
    ROW_GAP = 10
    RULE_TOP = HEADER_H + STATS_H + 34
    RULE_H = 56
    ROWS_TOP = RULE_TOP + RULE_H
    FOOT = 128
    H = ROWS_TOP + len(FASES) * (ROW_H + ROW_GAP) + FOOT

    args: list[str] = ["-size", f"{W}x{H}", f"xc:{c['bg']}"]

    def draw(*cmds: str) -> None:
        args.extend(["-stroke", "none", "-draw", " ".join(cmds)])

    # --- cabeçalho -----------------------------------------------------
    convert(
        "-size", f"{W}x{HEADER_H}", f"xc:{c['bg']}",
        "-fill", c["accent"], "-draw", f"circle {PAD + 9},{58} {PAD + 9},46",
        # wordmark
        "-fill", c["green"], "-font", str(FONT_DISPLAY), "-pointsize", "46",
        "-annotate", f"+{PAD + 34}+72", "PokéAtlas",
        "-stroke", c["text"], "-strokewidth", "1.1", "-fill", c["text"],
        "-font", str(FONT_SANS), "-pointsize", "20",
        "-annotate", f"+{PAD + 34 + 12}+110", "Fangame Pokédex · Battle Advanced · fan project",
        # título
        "-stroke", "none", "-fill", c["text"], "-font", str(FONT_DISPLAY), "-pointsize", "58",
        "-annotate", f"+{PAD - 4}+232", "Roadmap v2.0",
        "/tmp/card-header.png",
    )
    args.extend(["/tmp/card-header.png", "-geometry", "+0+0", "-composite"])

    # subtítulo à direita do título
    sub_w = 470
    cap = caption(
        "De 154 Pokémon de Kanto para a dex completa: 1.028 registros, "
        "com mapa, localizações e dados de cada região.",
        FONT_SANS, 23, sub_w, c["muted"],
    )
    args.extend([cap, "-geometry", f"+{W - PAD - sub_w}+126", "-composite"])

    # --- faixa de números ---------------------------------------------
    stat_w = (CONTENT - 3 * 16) // 4
    sy = HEADER_H
    for i, (big, small) in enumerate(STATS):
        sx = PAD + i * (stat_w + 16)
        args.extend([
            "-fill", c["card"],
            "-draw", f"roundrectangle {sx},{sy} {sx + stat_w},{sy + STATS_H - 24} 16,16",
            "-stroke", c["line"], "-strokewidth", "1.5", "-draw",
            f"roundrectangle {sx},{sy} {sx + stat_w},{sy + STATS_H - 24} 16,16",
            "-stroke", "none", "-fill", c["text"], "-font", str(FONT_DISPLAY),
            "-pointsize", "44", "-annotate", f"+{sx + 26}+{sy + 62}", big,
            "-fill", c["muted"], "-font", str(FONT_SANS), "-pointsize", "19",
            "-annotate", f"+{sx + 26}+{sy + 92}", small,
        ])

    # --- linha divisória com título de seção ---------------------------
    args.extend([
        "-fill", c["muted"], "-font", str(FONT_SANS), "-pointsize", "19",
        "-annotate", f"+{PAD}+{RULE_TOP + 40}", "AS FASES",
        "-stroke", c["line"], "-strokewidth", "1.5",
        "-draw", f"line {PAD + 110},{RULE_TOP + 34} {W - PAD},{RULE_TOP + 34}",
        "-stroke", "none",
    ])

    # --- fases ---------------------------------------------------------
    y = ROWS_TOP
    for i, (titulo, chip, detalhe) in enumerate(FASES):
        base = y + i * (ROW_H + ROW_GAP)
        args.extend([
            "-fill", c["card"],
            "-draw", f"roundrectangle {PAD},{base} {W - PAD},{base + ROW_H} 14,14",
            "-stroke", c["line"], "-strokewidth", "1.5",
            "-draw", f"roundrectangle {PAD},{base} {W - PAD},{base + ROW_H} 14,14",
            # marcador numerado
            "-stroke", "none", "-fill", c["soft"], "-draw",
            f"circle {PAD + 46},{base + ROW_H // 2} {PAD + 46},{base + 24}",
            "-fill", c["accent"], "-font", str(FONT_SANS), "-pointsize", "22",
            "-annotate", f"+{PAD + 36}+{base + ROW_H // 2 + 9}", str(i),
            # título
            "-fill", c["text"], "-font", str(FONT_SANS), "-pointsize", "25",
            "-annotate", f"+{PAD + 86}+{base + ROW_H // 2 - 2}", titulo,
            # detalhe
            "-fill", c["muted"], "-font", str(FONT_SANS), "-pointsize", "19",
            "-annotate", f"+{PAD + 86}+{base + ROW_H // 2 + 24}", detalhe,
        ])
        # chip à direita
        cw = measure(FONT_SANS, 18, chip) + 34
        cx = W - PAD - 26 - cw
        args.extend([
            "-fill", c["soft"], "-draw",
            f"roundrectangle {cx},{base + ROW_H // 2 - 18} {cx + cw},{base + ROW_H // 2 + 18} 18,18",
            "-fill", c["accent"], "-font", str(FONT_SANS), "-pointsize", "18",
            "-annotate", f"+{cx + 17}+{base + ROW_H // 2 + 7}", chip,
        ])

    # --- rodapé --------------------------------------------------------
    fy = H - FOOT + 34
    args.extend([
        "-stroke", c["line"], "-strokewidth", "1.5",
        "-draw", f"line {PAD},{fy - 22} {W - PAD},{fy - 22}",
        "-stroke", "none", "-fill", c["text"], "-font", str(FONT_SANS),
        "-pointsize", "20", "-annotate", f"+{PAD}+{fy + 12}",
        "Todo Pokémon novo entra com a tabela de encontro do jogo de origem da região.",
        "-fill", c["muted"], "-font", str(FONT_SANS), "-pointsize", "18",
        "-annotate", f"+{PAD}+{fy + 44}",
        "Kanto permanece intacto: 1.016 encontros da PBA Wiki · Sprites de fonte única (TPPC) · "
        "projeto de fã, sem afiliação oficial",
        "-fill", c["green"], "-font", str(FONT_SANS), "-pointsize", "18", "-annotate",
        f"+{PAD}+{fy + 76}", "filipegoulart-dev.github.io/PokedexBattleAdvanced",
    ])

    args.extend(["-depth", "8", str(out)])
    convert(*args)
    print(f"ok: {out} ({W}x{H})")


if __name__ == "__main__":
    destino = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "docs/roadmap-v2.png"
    tema = sys.argv[2] if len(sys.argv) > 2 else "light"
    destino.parent.mkdir(parents=True, exist_ok=True)
    build(destino, tema)
