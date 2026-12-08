# Fase 0 — Interface: filtro por região/geração e contagem dinâmica

> Fase 0 · Preparação — aprovado por Filipe em 08/12/2026.
> Verificado em 08/12/2026 contra o repositório no commit `7ca75b0`
> (levantamento por busca textual em `src/`, `tests/`, `README.md` e `package.json`).

## 1. Resumo executivo

Boa notícia: **as contagens exibidas na interface já são dinâmicas** — quase tudo usa
`pokemon.length` / `list.length`. O “154 fixo” mora em **3 lugares**: 1 teste unitário, 2
testes E2E e o README. O trabalho real da Fase 0 na interface não é “trocar 154 por
dinâmico” — é **(a)** criar o filtro por região/geração, que hoje **não existe**,
**(b)** remover o escopo fixo “151 de Kanto” espalhado pelo app e pelos testes, e
**(c)** revisar a tabela de tipos da Geração III, que não tem o tipo Fada.

## 2. Inventário — onde há número fixo

### 2.1 “154” literal (o número que o Notion manda trocar)

| Arquivo | Linha(s) | Trecho | Ação proposta |
| --- | --- | --- | --- |
| `tests/data.test.js` | 8 | `assert.equal(pokemon.length, 154);` | Trocar por contagem por fase/região carregada (ver §4) |
| `tests/e2e/app.spec.js` | 83 | `getByRole('button', { name: 'Pokédex 154' })` | O botão é `Pokédex` + `pokemon.length` (`src/main.jsx:334`); o teste deve ler o número da página, não fixá-lo |
| `tests/e2e/app.spec.js` | 425 | `toContainText('1 / 154')` (`.collection-label`) | Idem: derivar do total exibido |
| `README.md` | 16 | Tabela: “**154 Pokémon** (151 de Kanto e a linha especial…)” | Atualizar por lote publicado (154 → 254 após Johto, etc.) |
| `src/data/pokemon.json` | 2865 | `"Sp. Attack": 154` (Mewtwo) | **Não é contagem** — é valor de atributo. Não mexer |
| `tests/guides.test.js` | 151 | `movesMarkdown.replace('**155 golpes**', '**154 golpes**')` | **Não é contagem de Pokémon** — é contagem de golpes num teste. Não mexer |

### 2.2 “151” fixo — escopo de Kanto espalhado (o trabalho maior)

Estes não são “154”, mas são o travamento real: o app e os testes assumem que a Pokédex
é Kanto (1–151). A Fase 0 precisa listar cada um e decidir o que vira parâmetro.

| Arquivo | Linha(s) | Trecho / efeito |
| --- | --- | --- |
| `src/breeding.js` | 1235 | `buildBreedingCatalogue`: `.filter((p) => p.id >= 1 && p.id <= 151)` — PokeCriação restrita a Kanto; joga erro se faltar metadado de criação |
| `src/breeding.js` | 1241 | `throw new Error('Metadados de criação ausentes para #...')` — trava o lote novo se o catálogo crescer sem metadados |
| `src/achievements.js` | 40, 47 | Progresso de captura e conquista “Pokédex completa” sobre 151 de Kanto |
| `src/pages/TrainerPage.jsx` | 81, 86, 91, 297 | `caught.filter((id) => id <= 151)`, “de 151 capturados” |
| `src/pages/QuizPage.jsx` | 84–85 | Opção “Todos os 151 de Kanto”; mínimo de 4 capturados entre os 151 |
| `src/BreedingSimulator.jsx` | 204, 460, 464, 932 | Textos “entre os 151 de Kanto”, “151 Pokémon · 1ª geração”, “PARCEIROS DIRETOS ENTRE OS 151” |
| `src/components/PokemonDetail.jsx` | 131 | “faz parte dos 151 Pokémon originais de Kanto” |
| `src/components/AboutModal.jsx` | 95 | “Geração III … para os 151 Pokémon de Kanto” |
| `src/WelcomeOnboarding.jsx` | 40 | “Pokédex de Kanto (151 Pokémon)” |
| `src/lib.js` | 49 | `pad()`: `id > 151 ? 4 : 3` casas — **já prevê IDs acima de 151** (4 dígitos, ex. `#0443`). Manter |
| `tests/breeding.test.js` | 19–20, 26, 29, 43, 149, 160 | Catálogo de criação com exatamente 151; testes de pontes entre os 151 |
| `tests/locations.test.js` | 30, 37 | “covers all 151 Kanto Pokémon”, `coverage.includedSpecies === 151` |
| `tests/learnsets.test.js` | 13–14 | Learnsets cobrem os 151, `id <= 151` |
| `tests/map.test.js` | 38 | Encontros do mapa com `pokemonId <= 151` |
| `tests/e2e/breeding.spec.js` | 52, 74, 77, 79 | Escopo de 151, `toHaveCount(151)`, `#151 Mew` como último |
| `tests/e2e/app.spec.js` | 43–44, 237 | “151 local animations and static sprites”, diálogo com `151` |
| `tests/e2e/onboarding.spec.js` | 94 | `toContainText('Pokédex de Kanto (151 Pokémon)')` |

**Decisão a registrar:** PokeCriação, quiz, conquistas e learnsets **continuam restritos aos
151 de Kanto até frente própria** (Notion: “PokeCriação, learnsets e builds continuam
restritos aos 151 de Kanto até uma frente própria ampliá-los”). Ou seja: esses “151” **não**
são removidos na Fase 0 — são **explicitados como escopo** (ex.: constante
`KANTO_SCOPE = { from: 1, to: 151 }` em vez de número mágico espalhado).

### 2.3 Contagens já dinâmicas (não mexer — são o padrão a seguir)

| Arquivo | Linha(s) | Trecho |
| --- | --- | --- |
| `src/main.jsx` | 334–336, 353–358 | `nav-count {pokemon.length}`; `{caught.length} / {pokemon.length}` com barra de progresso |
| `src/pages/PokedexPage.jsx` | 125, 152, 244 | `<strong>{pokemon.length}</strong> Pokémon`; heading com `pokemon.length`; “Mostrando X de {list.length}” |
| `src/components/PokemonDetail.jsx` | 255, 258 | `Nº {pad(p.id)} · {position + 1} / {pokemon.length}` |
| `src/pages/PokedexPage.jsx` | 196–202 | Opções do filtro de tipo derivadas dos dados presentes: `Object.keys(typeColors).filter((t) => pokemon.some((p) => p.types.includes(t)))` — **este é o padrão a copiar para o filtro de região** |

## 3. O que não existe hoje (a construir)

### 3.1 Filtro por região/geração — inexistente

- `filterPokemon` (`src/lib.js`, linhas ~60–100) aceita só `search`, `type`, `status`,
  `caught`, `favorites`, `sort`. **Não há parâmetro de região nem de geração.**
- Estado no `src/main.jsx` (linha 118): `[type, setType] = useState('all')` — não há
  `region`/`generation`.
- Toolbar da Pokédex (`src/pages/PokedexPage.jsx`, linhas 171–250): busca por nome/número,
  select de tipo, botão “Filtros” (status da coleção: todos/capturados/não capturados/
  favoritos) e ordenação (nº, nome, total de atributos). **Nenhum filtro de região.**
- Dados: `pokemon.json` **não tem campo de região nem de geração** por entrada. A região
  teria de ser derivada do ID (faixas) ou virar campo novo (ver §4).

### 3.2 Mapa por região — Kanto fixo

- `src/mapRegion.js`: `region = buildMapIndex(locations, pokemon, mapNodes)` — tudo Kanto.
- `src/WorldMap.jsx`: usa `region` (Kanto) e `KantoDrawing`; texto “Explore Kanto…”.
- `src/KantoDrawing.jsx`: imagem fixa `art/kanto-map.webp`, `MAP_WIDTH = 1509`,
  `MAP_HEIGHT = 1042` (`src/data/kanto-map.js`).
- As 8 artes novas (`public/art/{johto,hoenn,sinnoh,unova,kalos,alola,galar,paldea}-map.webp`,
  PR #10) **ainda não são referenciadas por nenhum código** — destinos, coordenadas e
  plaquinhas por região também não existem. Generalizar o mapa é trabalho da frente de
  Mapas (FIL-13), não da Fase 0 — registrado aqui porque o filtro de região da Pokédex
  e o seletor de região do mapa devem usar a **mesma** definição de região (ver §4).

### 3.3 Tabela de tipos — Geração III, sem Fada

- `src/typeChart.js` (linha 1): “Multiplicadores de tipo da Geração III. Aço ainda resiste
  a Fantasma e Sombrio.” São **17 tipos de ataque**; **Fada não existe** na tabela.
  `TYPES = Object.keys(chart)` — Fada nunca aparece como ataque.
- `src/lib.js`: `typeNames` tem `Fairy: 'Fada'`, mas `typeColors` **não tem cor para Fada**.
- Efeito hoje: um Pokémon de Fada exibiria o nome traduzido, sem cor e sem cálculo de
  fraqueza correto.
- **Ação:** revisar a tabela para Geração VI+ (Fada; Aço perde a resistência a Fantasma e
  Sombrio) como pré-requisito da **Fase 5 · Kalos** — não na Fase 0, para não mudar o
  comportamento de Kanto no meio da preparação. Registrar a decisão no Notion.

## 4. Proposta concreta (Fase 0, sem editar o repo)

### 4.1 Fonte única de regiões — `src/data/regions.js` (novo, proposta)

Faixas = os escopos de fase já decididos no Notion (não inventar novas faixas):

| id | Região | Geração | Faixa de IDs | Fase |
| --- | --- | --- | --- | --- |
| kanto | Kanto | 1 | 1–151 (+ Coop 443–445, `special`) | — (atual) |
| johto | Johto | 2 | 152–251 | Fase 1 |
| hoenn | Hoenn | 3 | 252–386 | Fase 2 |
| sinnoh | Sinnoh | 4 | 387–493 | Fase 3 |
| unova | Unova | 5 | 494–649 | Fase 4 |
| kalos | Kalos | 6 | 650–721 | Fase 5 |
| alola | Alola | 7 | 722–809 | Fase 6 |
| galar | Galar | 8 | 810–905 (parte; Hisui a definir) | Fase 7 |
| paldea | Paldea | 9 | 906–1025 | Fase 7 |

- Hisui: sem faixa própria no National Dex — **a informar** (depende da decisão de formas
  regionais; ver §5).
- Coop (443–445): ficam fora das faixas; marcar como `special: 'Pokémon Battle Advanced Coop'`
  (campo já existe em `pokemon.json`) e não contá-los em nenhuma região.
- Não adicionar campo `region` em cada entrada de `pokemon.json` nesta fase: derivar do ID
  pela tabela acima (menos churn no dado; o campo pode vir depois, se necessário).

### 4.2 `filterPokemon` — estender, não reescrever

Em `src/lib.js`, ao lado de `type`/`status`:

```js
// proposta (não implementada aqui)
filterPokemon(data, { ..., region = 'all', generation = 'all' })
// region: 'all' | 'kanto' | 'johto' | ... (ids de regions.js)
// generation: 'all' | 1..9 — derivada da região, ou filtro independente
```

### 4.3 Toolbar da Pokédex — um select ao lado do de tipo

Em `src/pages/PokedexPage.jsx`, copiar o padrão do select de tipo (opções derivadas dos
dados presentes, §2.3): “Todas as regiões” + uma opção por região presente no lote
carregado. O botão “Limpar filtros” passa a resetar `region` junto com `search`/`type`/
`status`/`sort`. Textos a dinamizar no mesmo passo:

| Texto fixo hoje | Proposta |
| --- | --- |
| Hero: “Uma região inteira. Infinitas aventuras.” + “escreva a sua história em Kanto” | Nome da região ativa (ou “Todas as regiões” quando sem filtro) |
| Hero meta: `<strong>{pokemon.length}</strong> Pokémon` | Manter — já dinâmico |
| Heading: “Pokédex de Kanto” | “Pokédex” + nome da região ativa |
| “8 ginásios” / “Uma grande jornada” (hero meta) | “a informar” por região — não inventar contagem de ginásios das outras regiões nesta fase |

### 4.4 Testes — o que muda e o que fica

| Teste | Mudança |
| --- | --- |
| `tests/data.test.js:8` (`length === 154`) | Virar contagem por lote carregado: total = soma das faixas publicadas + Coop; e por fase, `faixa sem lacuna` (o script de validação já cobre isso) |
| `tests/e2e/app.spec.js:83, 425` | Ler o total exibido na página em vez de fixar 154 |
| `tests/breeding.test.js`, `tests/e2e/breeding.spec.js`, `tests/learnsets.test.js`, `tests/locations.test.js`, `tests/map.test.js` | **Manter o escopo 151** (PokeCriação/learnsets/mapa de Kanto), mas trocar o número mágico por uma constante de escopo nomeada, com comentário citando a decisão do Notion |
| `tests/data.test.js` (tipos/stats Geração III) | Manter para Kanto; os lotes novos ganham testes próprios a partir do relatório do script de validação |

### 4.5 Ordem de execução proposta

1. `regions.js` + `filterPokemon` com `region`/`generation` (sem UI ainda; teste unitário).
2. Select de região na toolbar + “Limpar filtros” incluindo região.
3. Textos dinâmicos (heading/hero) + README por lote.
4. Atualizar `data.test.js` e os E2Es de contagem; manter os testes de escopo 151 com
   constante nomeada.
5. Só depois (Fase 5): tabela de tipos Geração VI+.

## 5. Decisões que só o Filipe fecha (interface)

1. **Formas regionais**: registro próprio ou variação na ficha? Define se o filtro de
   região conta a forma como entrada própria.
2. **Hisui**: região própria no filtro, ou parte de Sinnoh/Galar? (Não há faixa de IDs.)
3. **Fada**: revisar a tabela de tipos já na Fase 0 (mudando Kanto junto) ou só na Fase 5?
4. **Ginásios por região no hero**: exibir por região (precisa de dado) ou remover o contador?
5. **PokeCriação/quiz/conquistas**: manter o escopo 151 explícito na interface, ou esconder
   o recorte até a frente própria?
