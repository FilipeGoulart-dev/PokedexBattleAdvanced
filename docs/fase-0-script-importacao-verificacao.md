# Fase 0 — Script de importação e verificação (desenho + rascunho funcional)

> Fase 0 · Preparação — aprovado por Filipe em 08/12/2026.
> Verificado em 08/12/2026 contra o repositório no commit `7ca75b0`.
> O script está em `scripts/validate-batch.mjs` e o lote-exemplo
> em `scripts/examples/johto-lote-exemplo.json`. Nenhum dado real de Johto foi importado.

## 1. Por que o script NÃO raspa o pokemon.com

Verificado em 08/12/2026 (ver `docs/fase-0-atributos-fonte-oficial.md` §2.3): os valores numéricos dos
6 atributos **não aparecem como texto** nas páginas do site oficial — são barras visuais.
A extração de texto de Bulbasaur trouxe traços no lugar dos números; a de Chikorita trouxe
só os rótulos. Ou seja: **não existe coleta automática confiável dos números a partir do
pokemon.com**. O fluxo da Fase 0 é, portanto:

1. **Transcrição manual/visual** — uma pessoa lê o valor de cada barra no site oficial e
   registra no lote JSON, com `verificacao: "pendente"` até a dupla conferência.
2. **Validação automática** — este script confere estrutura, intervalos e divergências.
3. **Relatório de divergências** — nada é sobrescrito automaticamente; um humano decide.

Fontes secundárias (Bulbapedia, Serebii, Pokémon Database) servem só como alarme: se os
números transcritos divergirem delas, o relatório marca para revisão — nunca como fonte.

## 2. Padrão dos scripts existentes (o que o desenho reaproveita)

| Script atual | Padrão a seguir |
| --- | --- |
| `scripts/fetch-sprites.mjs` (9.659 bytes, ESM, Node sem dependências) | ESM puro (`import` de `node:*`), `parseArgs` com `--from/--to/--check/--force`, funções exportadas e testáveis (`readGifInfo`, `fitToCanvas`, `CANVAS`), `main()` só roda quando executado diretamente (`import.meta.url === pathToFileURL(...)`), relatório em texto no console, `process.exitCode` |
| `scripts/import-learnsets.py` | Importador com fonte declarada no cabeçalho, aceita diretório local **ou** baixa da fonte (`gh api`); gera um JSON por lote; restrito a um escopo (151 de Kanto); `SPECIAL_KEYS` para exceções (Nidoran, Farfetch'd, Mr. Mime) |
| `scripts/validate-locations.js` + `scripts/validate-guides.js` | Validadores pequenos rodados no `prebuild` (`package.json`: `validate:locations`, `validate:guides`); leem o dado, imprimem resumo e saem com código 1 em caso de erro |
| `tests/data.test.js`, `tests/sprites.test.js` | Testes com `node --test` (`npm test`); travam invariantes do dado (contagem, 6 stats, sprites existentes, manifesto com fonte declarada) |

Decisões de desenho herdadas: **Node ESM sem dependências** (mesmo runtime dos testes),
cabeçalho documentando fonte e uso, funções exportadas para teste, saída em texto +
relatório em arquivo, `exit code` 0/1/2.

## 3. Desenho do script definitivo (proposta para o repo)

**Nome proposto:** `scripts/import-stats.mjs` (importação + verificação no mesmo arquivo,
como `fetch-sprites.mjs` faz coleta + manifesto).

**Entradas:**
- `--batch <lote.json>` — o lote transcrito (formato abaixo). Obrigatório.
- `--reference <ref.json>` — lote de referência para divergências (ex.: `src/data/pokemon.json`
  adaptado, ou o lote da fase anterior). Opcional; sem ele, divergências ficam “a informar”.
- `--out <dir>` — onde gravar os relatórios (padrão: ao lado do lote).
- `--check` (a propor) — só valida, sem escrever nada.

**Formato do lote** (mesmo shape de `src/data/pokemon.json`, mais metadados por lote e por entrada):

```json
{
  "lote": "Fase 1 · Johto",
  "fase": 1,
  "regiao": "Johto",
  "jogo_referencia": "Crystal",
  "fonte": "pokemon.com/pokedex — geração atual (transcrição manual/visual)",
  "faixa": [152, 251],
  "entradas": [
    {
      "id": 152, "name": "Chikorita", "types": ["Grass"],
      "stats": { "HP": 45, "Attack": 49, "Defense": 65,
                 "Sp. Attack": 49, "Sp. Defense": 65, "Speed": 45 },
      "height": "0.9 m", "weight": "6.4 kg",
      "abilities": ["Overgrow"],
      "evolution": { "next": [["153", "Level 16"]] },
      "localizacao": "a informar",
      "verificacao": "pendente",
      "notas": "…"
    }
  ]
}
```

- `localizacao` é obrigatório e só aceita `"mapeado"` ou `"a informar"` (regra do Notion).
- `verificacao` é `"confirmado"` ou `"pendente"`. Entrada `pendente` **não** é erro: ela
  aparece na seção de pendências do relatório e bloqueia a publicação do lote até conferida.
- Habilidade oculta: seguir a convenção já usada no app para a linha Coop —
  `"Rough Skin (Hidden Ability)"` dentro do array `abilities` (`pokemon.json`, ids 443–445).
  **Pendente de decisão do Filipe** (ver §5).

**Validações (o script já implementa todas):**

| # | Checagem | Severidade |
| --- | --- | --- |
| 1 | `faixa` válida `[início, fim]` | erro |
| 2 | ID inteiro, sem duplicata | erro |
| 3 | ID dentro da faixa (exceto allowlist 443–445, linha Coop) | erro (aviso em amostra) |
| 4 | Sem lacuna na faixa (lote completo; amostras pulam) | erro |
| 5 | Nome presente | erro |
| 6 | `types`: 1–2 itens, sem repetição, entre os 18 tipos (inclui Fada) | erro |
| 7 | `stats`: exatamente as 6 chaves, inteiros de 1 a 255 | erro |
| 8 | `height` no formato `"X m"`, `weight` no formato `"Y kg"` | erro |
| 9 | `abilities` não vazio | erro |
| 10 | `localizacao` = `mapeado` ou `a informar` | erro |
| 11 | `verificacao` = `confirmado` ou `pendente` | aviso / pendência |
| 12 | Divergência de `stats`/`types` contra a referência, campo a campo | divergência (não é erro: exige decisão humana) |
| 13 | (a implementar no script definitivo) sprite animado + estático existentes (`public/pokemon/{id}.gif`, `public/sprites/{id}.png`) ou registrados como ausentes com motivo — mesmo padrão de `tests/sprites.test.js` | erro/aviso a definir |

**Relatório de divergências** (o coração da Fase 0): arquivo JSON + Markdown com 4 seções —
Erros, Divergências contra a referência (com valor da referência e do lote, por campo),
Pendentes de conferência visual (“a informar”) e Avisos. O lote só é aceito com
**zero erros**; divergências e pendências precisam de decisão registrada antes do merge.

**Integração proposta (não implementada neste rascunho):**
- Novo script npm `validate:batch` no `package.json`, ao lado de `validate:locations` /
  `validate:guides`.
- Teste em `tests/` que importa `validateBatch` e trava as invariantes (mesmo padrão de
  `tests/sprites.test.js`, que importa `readGifInfo`/`fitToCanvas` de `fetch-sprites.mjs`).
- Na publicação do lote: o `prebuild` passa a rodar a validação do lote da fase.

## 4. Script — o que foi testado

Arquivo: `scripts/validate-batch.mjs`. Testado em 08/12/2026 com Node
(sem dependências):

| Teste | Resultado |
| --- | --- |
| `node scripts/validate-batch.mjs --batch scripts/examples/johto-lote-exemplo.json` | **0 erros**, 1 pendente (#152 Chikorita), exit 0. Relatórios gerados em `scripts/examples/johto-lote-exemplo.relatorio.json` e `.md` |
| Mesmo lote com `--reference` = Bulbasaur #1 extraído de `src/data/pokemon.json` | **0 divergências** (controle válido), exit 0 |
| Lote quebrado (Chikorita duplicado + HP 999) | **2 erros** (HP fora de 1–255; id duplicado), exit 1 |

O lote-exemplo tem 2 entradas e `"amostra": true` (a checagem de lacuna é pulada em
amostras): Bulbasaur #1 como controle confirmado e Chikorita #152 como pendente.
**Chikorita não é dado publicável** — ver `docs/fase-0-atributos-fonte-oficial.md` §5.2.

## 5. Decisões que só o Filipe fecha (para o script definitivo)

1. **Referência de atributos**: confirmada por Filipe em 08/12/2026 — “site oficial na geração atual”.
   Se um valor do site divergir do FR/LG de Kanto, Kanto mantém FR/LG ou adota o atual?
2. **Habilidade oculta**: formato `"Nome (Hidden Ability)"` (convenção atual da linha Coop)
   ou campo separado? E qual a fonte, se o site oficial não a lista na página?
3. **Formas regionais / megas / variantes**: entram como registro próprio (novo ID na faixa)
   ou como variação dentro da ficha do Pokémon base? Isso muda as checagens 2–4.
4. **Sprite ausente**: erro que bloqueia o lote, ou aviso com motivo registrado (a regra do
   Notion admite “exceção com motivo registrado” para até 5 arquivos na mesma família visual)?
5. **Onde mora o lote transcrito**: um JSON por geração (`generation-two.json`, seguindo o
   padrão de `generation-one.json`) ou um JSON por fase? E o carregamento sob demanda no app.
