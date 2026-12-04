# Pokédex FireRed — Kanto + Ilhas Sevii

Pokédex interativa em português do **Pokémon FireRed** (GBA), com 186 espécies, sprites animados,
gritos, encontros por local e agora **mapa 3D** + **detonado completo da campanha**.

## Como abrir

- **`pokedex-firered-offline.html`** — arquivo único (~14 MB). Basta abrir no navegador: funciona
  sem internet e sem servidor (sprites, gritos, Three.js e todos os dados estão embutidos).
- **`pokedex-firered/index.html`** — versão em arquivos. Precisa de um servidor local por causa
  dos `<script>` e dos assets:
  ```bash
  cd pokedex-firered && python3 -m http.server 8000
  # abra http://localhost:8000
  ```

## Abas

| Aba | O que tem |
|---|---|
| **Pokédex** | 186 Pokémon (151 de Kanto + 35 de Johto/Hoenn disponíveis no FireRed), tipos, habilidades da **Gen 3**, stats, evoluções, fraquezas e **todos os encontros da versão FireRed** com método, nível e chance. |
| **Mapa** | Diorama **3D** de Kanto e das Ilhas Sevii (81 locais) com terreno, mar animado, cidades, cavernas, vulcão, florestas e marcos do jogo. Alternável para **2D**. Clique num marcador para ver os Pokémon do local. |
| **Detonado** | 30 etapas em 6 capítulos, 118 objetivos marcáveis, 8 ginásios, 7 confrontos do rival, Elite Four, Campeão e todo o pós-jogo das Sevii. Os times do rival/Campeão mudam conforme o inicial escolhido. |
| **Guia** | Exclusivos de versão, HMs, itens de evolução, trocas, presentes, lendários, andarilhos, eventos e a progressão das Sevii. |

### Controles do mapa 3D

- **Arrastar** — girar a câmera
- **Roda do mouse / pinça** — zoom
- **Shift + arrastar** (ou botão direito) — deslocar
- **⬒** vista de cima · **↻** rotação automática · **⤾** recentralizar · **+ / −** zoom
- Clique num marcador para abrir o painel do local

Sem WebGL o app cai automaticamente no mapa 2D (mesmos dados).

## Dados

- Encontros, níveis e chances: **PokeAPI**, filtrados pela versão `firered`.
- Habilidades: **Geração 3** (sem habilidades escondidas, que não existiam no FireRed).
- Times/níveis de líderes, Elite Four, Campeão e rival: conferidos no Serebii (versão GBA).
- Sprites animados: geração V (preto/branco). Gritos: PokeAPI.
- Nomes de locais, itens e golpes em inglês, como aparecem no jogo.

## Estrutura

```
pokedex-firered/
  index.html          interface + CSS
  app.js              lógica (dex, mapa, detonado, guia)
  data.js             dataset gerado (186 Pokémon, 81 locais)
  walkthrough.js      dados do detonado (30 etapas, times, ginásios, liga)
  map3d.js            cena Three.js do mapa 3D
  vendor/three.min.js Three.js r128 (local, sem CDN)
  assets/sprites/     223 GIFs animados
  assets/cries/       186 arquivos OGG
scripts/              pipeline de geração dos dados
data/                 índices e cache intermediário
```

Para regenerar os dados:
```bash
python3 scripts/build_data.py      # data.js
python3 scripts/build_offline.py   # HTML único
```
