# Post do Discord — com a imagem do roadmap

O cartão `docs/roadmap-v2.png` já mostra as fases, os números e as regras.
O texto não repete nada disso: só diz o que é, o que muda e onde testar.

---

## 1. Post principal (imagem + texto)

Anexe `docs/roadmap-v2.png` e cole isto:

```
**PokéAtlas — roadmap v2.0**

Hoje são 154 Pokémon de Kanto. O plano é a dex completa: **1.028 registros, de Kanto a Paldea**, com mapa, localizações e dados de cada região.

Duas coisas não mudam:
- Todo Pokémon novo entra com a **tabela de encontro do jogo de origem da região** — nada de “localização indisponível”.
- Os sprites animados vêm de **uma fonte só**. Se faltar algum, troca a fonte inteira: nunca misturar estilos na grade.

Kanto fica intacto: os 1.016 encontros da PBA Wiki não são reescritos.

**Texto alternativo da imagem:** Cartão do roadmap v2.0 do PokéAtlas: de 154 para 1.028 Pokémon, em 8 fases — Kanto atual, Johto 100, Hoenn 135, Sinnoh 107, Unova 156, Kalos 72, Alola 88, e Galar/Hisui/Paldea 216.

https://filipegoulart-dev.github.io/PokedexBattleAdvanced/
```

318 caracteres de corpo — sobra espaço para o que você quiser acrescentar.

---

## 2. Devlog de cada fase

Curto, para o dia em que a fase sai. O roadmap já foi anunciado; aqui é só a entrega.

```
**Fase [X] no ar: [Região]**

+[N] Pokémon · +[N] encontros
- [o que mais entrou: mapa da região, linha de jogo na tabela, ajuste de sprite]

https://filipegoulart-dev.github.io/PokedexBattleAdvanced/
Achou erro de localização ou sprite? Manda aqui com o nome do Pokémon.
```

---

## 3. Três detalhes de publicação

- **Alt text não é opcional em servidor grande.** Cole o texto alternativo acima na
  imagem — leitor de tela e quem está com imagem desativada recebem o conteúdo.
- **Mande a imagem como anexo, não como link.** Link de imagem quebra quando o host
  muda; o arquivo de 172 KB sobe no plano gratuito sem problema.
- **Fixe o post.** Com a imagem, ele vira a referência visual do roadmap — e dispensa
  repetir a lista a cada fase.
