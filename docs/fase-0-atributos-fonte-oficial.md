# Fase 0 — Atributos: fonte oficial (pokemon.com/pokedex)

> Fase 0 · Preparação — aprovado por Filipe em 08/12/2026.
> Verificado em 08/12/2026, contra o repositório no commit `7ca75b0` (main, após o merge da PR #10)
> e contra as páginas do site oficial citadas abaixo.
> Regra de ouro: preferir “a informar” a um dado inventado.

## 1. Estado atual no app (o que a Fase 0 vai substituir/complementar)

- Os atributos vivem em `src/data/pokemon.json`: 154 entradas (151 de Kanto + linha Coop
  Gible/Gabite/Garchomp, ids 443–445). Cada entrada tem:
  `id`, `name` (inglês), `types` (1–2, em inglês), `stats` (6 chaves), `height` (`"0.7 m"`),
  `weight` (`"6.9 kg"`), `abilities` (em inglês, ex. `["Overgrow"]`) e `evolution`.
- As chaves de `stats` são: `HP`, `Attack`, `Defense`, `Sp. Attack`, `Sp. Defense`, `Speed`.
  Exemplo — Bulbasaur #1: 45 / 49 / 49 / 65 / 65 / 45, total 318.
- **Fonte atual: Geração III, FireRed/LeafGreen, via `pret/pokefirered`.**
  Evidência: `README.md` (linha 133 — “Atributos, Tipos, Equipes e Criação: seguem os dados
  oficiais da Geração III (FireRed/LeafGreen) como referência de fã”) e
  `src/components/AboutModal.jsx` (linhas 90–95, link para `pret/pokefirered`, “dados e
  PokeCriação”). Os metadados de criação (`src/data/kanto-breeding.json`: grupos de ovos,
  ciclos, gênero, egg moves) e os learnsets/EV yield (`src/data/kanto-learnsets.json`) também
  vêm de `pret/pokefirered` (`species_info.h` e `egg_moves.h`).
- **Não há campo de fonte por entrada** em `pokemon.json`: nada registra, por Pokémon, de onde
  veio cada valor. O teste `tests/data.test.js` trava alguns valores de Kanto como referência
  da Geração III (ex.: `pokemon[24].stats.Defense === 30`, `pokemon[11].stats['Sp. Attack'] === 80`,
  e `pokemon[80].types === ['Electric', 'Steel']`).
- Consequência: hoje não há como distinguir, no dado, “valor FR/LG” de “valor da geração atual”.
  A Fase 0 cria essa distinção (ver §5).

## 2. A fonte oficial decidida: pokemon.com/pokedex

### 2.1 Padrão de URL (verificado em 2 páginas, 08/12/2026)

| Versão | Padrão | Exemplo verificado |
| --- | --- | --- |
| Inglês (EUA) | `https://www.pokemon.com/us/pokedex/<slug>` | `https://www.pokemon.com/us/pokedex/bulbasaur` |
| Português (BR) | `https://www.pokemon.com/br/pokedex/<slug>` | `https://www.pokemon.com/br/pokedex/chikorita` |

- `<slug>` é o nome em inglês, em minúsculas, com hífen. Verificado apenas para `bulbasaur`
  e `chikorita`. **Slugs de nomes com pontuação, apóstrofo ou formas especiais
  (ex.: Mr. Mime, Farfetch'd, Nidoran♀/♂, formas regionais) NÃO foram verificados nesta
  rodada — registrar como “a informar” e conferir um a um no lote.**
- A página de índice (`pokemon.com/us/pokedex/`) **não foi verificada nesta rodada**; não usar
  como fonte até conferir.

### 2.2 O que a página do site oficial mostra (verificado por leitura das páginas)

Verificado nas páginas de Bulbasaur (US) e Chikorita (US e BR), em 08/12/2026:

- Número e nome (`Bulbasaur #0001`, `Chikorita #0152`), arte oficial
  (`.../static-assets/content-assets/cms2/img/pokedex/full/001.png`).
- Seção **Stats / Estatísticas** com os 6 rótulos (ver tabela no §3).
- Texto de descrição da Pokédex (em inglês nas duas versões lidas; a versão BR lida manteve
  o texto em inglês).
- **Versions / Versões**: altura, peso, sexo (seção presente; valores não vieram no texto lido),
  categoria (`Category Seed` / `Leaf` — **fica em inglês até na página BR**), habilidades
  (nome em inglês + descrição em inglês).
- **Type / Weaknesses** (verificado na página US de Bulbasaur: Grass/Poison; fraquezas Fire,
  Flying, Ice, Psychic). **Na leitura da página BR de Chikorita, as seções de tipo e
  fraquezas não apareceram no texto extraído — não afirmar que a versão BR as omite; pode
  ser diferença da extração. Verificar visualmente antes de usar.**
- **Evolutions**: cadeia com nome, número e tipos.
- Cartas do TCG do Pokémon (não é dado do app; ignorar).

### 2.3 O que o site oficial NÃO fornece — e o impacto disso

Verificado pela **ausência** nas páginas lidas (Bulbasaur US, Chikorita US e BR):

| Campo | Situação no site oficial | Impacto na v2.0 |
| --- | --- | --- |
| **Valores numéricos dos 6 atributos** | **Não aparecem como texto**: os atributos são barras visuais. Na extração de texto, Bulbasaur trouxe apenas traços (`-`) e Chikorita só os rótulos. Os números não são legíveis por raspagem de texto | **Não dá para automatizar a coleta dos números a partir do pokemon.com.** A conferência tem de ser **manual/visual, Pokémon por Pokémon** (ler o valor na barra do site), com dupla conferência. O script da Fase 0 valida um lote já transcrito — não raspa o site |
| EV yield | Não aparece | “a informar” até haver outra fonte decidida; o app hoje só tem EV yield de Kanto (FR/LG) |
| Learnsets (golpes por nível, TM/HM) | Não aparece | “a informar” para os novos lotes (fora do escopo da ficha da Fase 1, salvo decisão do Filipe) |
| Grupos de ovos, egg moves, ciclos de eclosão | Não aparecem | “a informar”; PokeCriação segue restrito a Kanto até frente própria |
| Proporção de gênero (números) | Seção “Gender/Sexo” presente, valores não vieram no texto lido | “a informar”; conferir visualmente por lote |
| Catch rate, base exp., crescimento | Não aparecem | “a informar” / fora de escopo |
| Localizações / encontros | Não aparecem | Vêm da regra de Localizações v2 (jogo de origem por região), não do site oficial |
| Habilidade oculta (hidden ability) | **Na página de Chikorita, só aparece Overgrow; Leaf Guard (oculta) não apareceu na leitura** | “a informar”: a fonte da habilidade oculta por Pokémon precisa de decisão (o site oficial pode não listá-la na página). Não preencher por dedução |
| Geração / jogo de origem do valor | A página não marca a geração dos valores | Os valores do site são os da **geração atual** (ver §4). Registrar isso por lote |

**Conclusão operacional:** a “fonte única é o site oficial” vale para os 6 atributos, tipos,
habilidades (não ocultas), altura, peso, categoria e evoluções — e a conferência é manual.
Fontes secundárias (Bulbapedia, Serebii, Pokémon Database) só servem como **alarme**:
se divergirem do que foi transcrito do site oficial, o script registra a divergência e
um humano decide. **Nunca** aceitam-se valores de fonte secundária como registro.

## 3. Campo por campo — os 6 atributos

| # | Chave no app (`pokemon.json` / `STAT_KEYS`) | Rótulo no site oficial (US) | Rótulo no site oficial (BR) | Rótulo no app hoje (PokeCriação, `STAT_LABELS_PT`) | Rótulo no app hoje (montador, `STAT_LABELS`) |
| --- | --- | --- | --- | --- | --- |
| 1 | `HP` | HP | **PS** | HP | HP |
| 2 | `Attack` | Attack | Ataque | Ataque | Ataque |
| 3 | `Defense` | Defense | Defesa | Defesa | Defesa |
| 4 | `Sp. Attack` | Special Attack | Ataque Especial | Atq. Esp. | Atq. especial |
| 5 | `Sp. Defense` | Special Defense | Defesa Especial | Def. Esp. | Def. especial |
| 6 | `Speed` | Speed | Velocidade | Velocidade | Velocidade |

- Ordem no site oficial e no app é a mesma: HP, Attack, Defense, Special Attack,
  Special Defense, Speed.
- **Inconsistências a unificar na Fase 0 (decisão de glossário, ver `docs/fase-0-glossario-ptbr.md`):**
  - `Sp. Attack` / `Sp. Defense` têm **duas** abreviações diferentes no app
    (`Atq. Esp.` / `Def. Esp.` na PokeCriação; `Atq. especial` / `Def. especial` no montador).
    Proposta: rótulo completo do pokemon.com/br (`Ataque Especial` / `Defesa Especial`) como
    padrão, abreviatura só onde o espaço exigir — e uma só abreviatura, a definir.
  - `HP` no site BR é **PS**. O app usa `HP` em todo lugar. Proposta: **manter `HP`**
    (convenção do app e das fórmulas), registrando `PS` como o rótulo do site BR.
    **Aprovado por Filipe em 08/12/2026.**
- Total de atributos: o site oficial não exibe total somado; o app calcula
  (`Object.values(stats).reduce(...)` em `src/lib.js` / `src/teamBuilder.js`). Manter o cálculo,
  sem armazenar total no JSON.

### Demais campos da ficha (mesma fonte)

| Campo no app | Fonte oficial | Observação |
| --- | --- | --- |
| `types` (1–2, inglês) | Seção Type da página | Nomes em inglês no JSON; tradução só na exibição (`typeNames`, `src/lib.js`) |
| `abilities` (inglês) | Seção Abilities | Só a habilidade principal verificada; oculta = “a informar” (§2.3) |
| `height` / `weight` | Versions | Site BR já traz métrico (`0.9 m`, `6.4 kg`); site US traz imperial (`2' 11"`, `14.1 lbs`). O app usa métrico — conferir no BR e anotar a conversão quando só houver US |
| `evolution` | Seção Evolutions | Condição de evolução (nível, pedra etc.) — o site mostra a cadeia; o texto da condição precisa de conferência visual por Pokémon |
| Categoria (ex.: Seed, Leaf) | Versions → Category | Fica **em inglês** até na página BR; o app não tem esse campo hoje — decisão pendente: incluir ou não na ficha |

## 4. Ressalva de geração (a mais importante desta Fase 0)

- **O pokemon.com mostra os valores da geração atual** (em dez/2026, a geração IX / Scarlet &
  Violet + Legends: Z-A). Ele não marca a geração dos valores na página.
- Para Kanto, quase todos os valores coincidem com FR/LG, mas há exceções históricas conhecidas
  que o script precisa apanhar: na Geração I existia um único atributo `Special` (o split
  Sp. Attack / Sp. Defense só existe da Geração II em diante), e alguns Pokémon tiveram
  atributos alterados em gerações posteriores.
- **Regra proposta:** cada lote registra `fonte_valores: "pokemon.com/pokedex — geração atual"`.
  Quando o valor do site oficial divergir do valor FR/LG que o app já tem (Kanto), o relatório
  de divergências lista o caso e **nada é sobrescrito automaticamente** — o Filipe decide se
  Kanto mantém FR/LG ou adota o valor atual. Para os lotes novos (Johto em diante), vale o
  valor do site oficial.
- **Confirmado por Filipe em 08/12/2026:** a referência é o site oficial na geração atual.

## 5. Exemplos conferidos nesta rodada

### 5.1 Bulbasaur #1 — controle (já existe no app)

- App (`src/data/pokemon.json`): HP 45, Attack 49, Defense 49, Sp. Attack 65, Sp. Defense 65,
  Speed 45; tipos Grass/Poison; habilidade Overgrow; altura `0.7 m`; peso `6.9 kg`.
- Site oficial (US, 08/12/2026): rótulos dos 6 atributos, tipos Grass/Poison, habilidade
  Overgrow, altura `2' 04"`, peso `15.2 lbs` — **consistente** com o app
  (2'04" ≈ 0,7 m; 15,2 lbs ≈ 6,9 kg). Os números dos atributos **não vieram no texto**
  extraído; a igualdade 45/49/49/65/65/45 foi cruzada em fontes secundárias
  (Pokémon Database, Bulbapedia) e é estável desde a Geração II.
- Status: **controle válido** — é o exemplo usado no lote-exemplo do script.

### 5.2 Chikorita #152 — primeiro Pokémon da Fase 1 (exemplo, NÃO publicar)

- Site oficial (US e BR, 08/12/2026): `Chikorita #0152`, tipos — seção de tipo não veio na
  leitura BR (ver §2.2); altura `0.9 m` / `2' 11"`; peso `6.4 kg` / `14.1 lbs`;
  habilidade Overgrow (oculta Leaf Guard **não** apareceu na leitura).
- Valores dos 6 atributos **cruzados em 3 fontes secundárias em 08/12/2026**
  (Bulbapedia, Serebii, Pokémon Database — todas concordam):
  HP **45**, Attack **49**, Defense **65**, Sp. Attack **49**, Sp. Defense **65**,
  Speed **45**, total 318. **Estes números NÃO foram lidos no pokemon.com** (o site só
  mostra barras, sem número em texto) — status: **“a informar / pendente de conferência
  visual no site oficial”**. Não usar como dado publicado até essa conferência.
- No lote-exemplo do script, Chikorita entra com `verificacao: "pendente"` e os valores
  marcados como não confirmados.

## 6. O que o script de importação deve conferir (resumo — detalhe em `docs/fase-0-script-importacao-verificacao.md`)

1. Faixa de IDs do lote sem lacuna nem duplicata; Coop (443–445) só via allowlist.
2. Exatamente as 6 chaves de `stats`, inteiros de 1 a 255.
3. Tipos válidos (18, incluindo Fada), 1–2 por Pokémon.
4. Altura/peso no formato métrico do app; habilidade principal presente.
5. Estado de localização explícito por Pokémon: `mapeado` ou `a informar`.
6. Divergências contra o lote de referência (Kanto = FR/LG) listadas por campo, sem
   sobrescrever nada automaticamente.
7. Sprite animado + estático existentes (ou registrados como ausentes, com motivo).

## 7. Fontes consultadas nesta rodada

- `https://www.pokemon.com/us/pokedex/bulbasaur` — lida em 08/12/2026.
- `https://www.pokemon.com/us/pokedex/chikorita` — lida em 08/12/2026.
- `https://www.pokemon.com/br/pokedex/chikorita` — lida em 08/12/2026.
- Cruzamento secundário (alarme, não fonte): Bulbapedia (`Chikorita`, `Bulbasaur`),
  Serebii (`pokedex-gs/152.shtml`, `pokedex-swsh/chikorita`), Pokémon Database
  (`/pokedex/bulbasaur`, `/pokedex/chikorita`) — acessados via busca em 08/12/2026.
- Repositório: `src/data/pokemon.json`, `src/breeding.js` (linhas 206–223),
  `src/teamBuilder.js` (linhas 6–22), `src/lib.js`, `tests/data.test.js`, `README.md`.
