# PokéAtlas · Battle Advanced

> **Guia interativo, offline-first e em português para acompanhar sua aventura na região de Kanto em Pokémon Battle Advanced.**
>
> Idealizado e desenvolvido por **[Filipe Goularte de Andrade Resende (`@FilipeGoulart-dev`)](https://github.com/FilipeGoulart-dev)**.

---

## Sobre o Projeto

O **PokéAtlas** reúne em uma única aplicação web rápida — sem necessidade de conta, servidor externo ou consultas de rede durante a navegação — todas as ferramentas de consulta para explorar a 1ª geração em **Pokémon Battle Advanced**:

| Módulo                        | Escopo e Destaques                                                                                                                                                                                                                                                                                                                |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Boas-Vindas & Perfil**      | Tela inicial em 2 etapas exibida apenas no primeiro acesso: personalização do nome (até 24 caracteres) + 17 avatares clássicos de Kanto, seguida de tour explicativo das seções do guia.                                                                                                                                          |
| **Pokédex de Kanto**          | **154 Pokémon** (151 de Kanto e a linha especial `#0443 Gible` a `#0445 Garchomp` do mod Coop), busca por nome ou número, filtros de tipo e coleção (capturados/favoritos), atributos base de referência (3ª Geração para Kanto), evoluções, fraquezas defensivas e **1.016 encontros da PBA Wiki**.                              |
| **Mapa de Kanto (2D & 3D)**   | Arte isométrica ilustrada da região de Kanto (`1509×1042`) com **46 plaquinhas interativas** em relevo 3D (cidades, rotas numeradas e pontos de interesse), busca bilíngue, zoom, arraste e filtros por período (dia/noite).                                                                                                      |
| **Guia da Jornada**           | Roteiro passo a passo em **12 capítulos** de Pallet Town até o pós-jogo, com marcação de etapas concluídas e dicas para iniciantes.                                                                                                                                                                                               |
| **Líderes e Adversários**     | Equipes de referência, níveis e estratégias contra os **8 Líderes de Ginásio**, **Liga Pokémon (Elite Four + Campeão)**, **Rival** e **Equipe Rocket**.                                                                                                                                                                           |
| **Catálogo de Golpes**        | **155 golpes** da 1ª geração com nomes originais em inglês e descrições/atributos em português, filtro por tipo, categoria, presença de MT (`TM01–TM50`) e ordenação por poder ou PP.                                                                                                                                             |
| **Catálogo de Itens**         | **78 itens** clássicos da 1ª geração com artes locais, preços, categorias, busca bilíngue e formas de obtenção expansíveis.                                                                                                                                                                                                       |
| **PokeCriação (`#breeding`)** | Simulador completo de criação Pokémon restrito aos **151 Pokémon de Kanto**, com sprites estáticos locais, tradução integral para português (mantendo os nomes dos Pokémon em inglês), probabilidades exatas de IVs/DVs, Brilhante e Natureza, pontes de cruzamento em cadeia e guia de campo da Creche Pokémon.                  |
| **Montador de Equipe**        | Equipe de até **6 Pokémon** salva no navegador: matriz de fraquezas/resistências, cobertura ofensiva (STAB ou golpes sugeridos), comparação com cada **Líder e Elite Four**, sugestões de parceiros e a **melhor build de cada Pokémon** (papel, natureza, EVs, atributos no Nv. 50/100, golpes sugeridos e onde treinar os EVs). |
| **Ferramentas de Batalha**    | Calculadora ofensiva de tipos (com tabela completa), comparador lado a lado de atributos e velocidade e **estimativa de dano** pela fórmula da Geração III.                                                                                                                                                                       |
| **Quem é esse Pokémon?**      | Quiz offline por silhueta com dica, atalhos de teclado, sequência e recorde salvos.                                                                                                                                                                                                                                               |
| **Meu Treinador**             | **20 conquistas**, progresso por tipo, destinos completos do mapa, **modo Nuzlocke** (primeiro encontro por destino, apelidos e Pokémon perdidos) e atalho de backup.                                                                                                                                                             |

---

O destaque da Pokédex alterna a cada 8 segundos entre dez Pokémon de Kanto usando artes locais. As setas permitem navegar e pausam a rotação; o botão central pausa ou retoma. Movimento reduzido do sistema ou a preferência de sprites estáticos desativa a rotação automática.

## Como Executar Localmente

Requer **Node.js 22+** e **npm**.

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (0.0.0.0:5173)
npm run dev
```

### Scripts Disponíveis

```bash
npm run sprites            # Baixa sprites animados do TPPC e atualiza src/data/sprite-manifest.json
npm run sprites:check      # Confere os sprites já locais sem baixar nada
npm run build              # Valida localizações/guias e gera build de produção em dist/
npm run preview            # Serve a versão compilada localmente
npm test                   # Executa as 43 suítes de testes unitários (Node Test Runner)
npm run test:e2e           # Executa os 33 testes E2E no navegador Chromium (Playwright)
npm run validate:locations # Valida src/data/pba_localizacoes_pokemon.md
npm run validate:guides    # Valida golpes, itens e manifesto de imagens locais
npm run format             # Formata código e documentação com Prettier
python3 scripts/make-roadmap-card.py         # Gera docs/roadmap-v2.png a partir do roadmap
python3 scripts/make-roadmap-card.py saida.png dark   # Mesmo cartão em tema escuro
```

O cartão `docs/roadmap-v2.png` é a imagem de divulgação do roadmap v2.0 (serve para
Discord, README ou post). Ele é desenhado com ImageMagick a partir das fontes do app
(`public/fonts/`), então não depende de navegador nem de fonte externa. Ao mudar as
fases no Notion, atualize a lista `FASES` em `scripts/make-roadmap-card.py` e rode o
script de novo. `docs/roadmap-v2-dark.png` é a variante escura e
`docs/roadmap-v2-4x5.png` é o recorte 4:5 (1200×1500) para feed.

Os testes E2E utilizam o Chromium empacotado em `@sparticuz/chromium` (Linux), extraindo bibliotecas auxiliares automaticamente em `.cache/` (ignorado pelo Git) sem exigir download externo dos servidores do Playwright.

---

## Detalhes das Funcionalidades Recentes

### 1. Boas-Vindas e Tour de Primeiro Acesso (`WelcomeOnboarding.jsx`)

- Na primeira visita (`pokeatlas-onboarded` ausente no `localStorage`), o aplicativo apresenta:
  1. **Tela de Boas-Vindas e Personalização**: prévia em tempo real do passe de treinador, escolha do nome (até 24 caracteres, com suporte a acentos e validação de campo vazio) e seleção acessível entre **17 sprites clássicos** (`Red`, `Leaf`, `Rival`, `Brock`, `Misty`, `Professor Oak`, entre outros).
  2. **Tela de Explicação do Guia**: visão geral interativa dos 6 módulos principais com atalhos diretos para cada seção ou início imediato da jornada.
- Após concluída (ou pulada em **Pular introdução**), a tela não volta a interromper os acessos seguintes. É possível revê-la sob demanda em **Preferências → Rever tela de boas-vindas**.

### 2. PokeCriação — Simulador e Guia de Criação (`#breeding`)

- **Escopo estrito de Kanto (`#001`–`#151`)**: metadados autênticos de grupos de ovos, ciclos de eclosão, proporções de gênero, espécie base e movimentos de ovo extraídos de `pret/pokefirered` (`species_info.h` e `egg_moves.h`) em `src/data/kanto-breeding.json`.
- **Sprites estáticos e idioma**: utiliza apenas PNGs estáticos locais (`public/sprites/{1..151}.png` e `public/items/*.png`). Todos os 15 Grupos de Ovos, 25 Naturezas, Itens de Criação, Pokébolas, 55 Habilidades e 152 Movimentos de Ovo de Kanto estão traduzidos para português, mantendo exclusivamente os nomes dos Pokémon no original em inglês.
- **Regras fiéis por geração (`2ª` à `9ª Geração`, padrão `3ª Geração · Kanto`)**:
  - Compatibilidade direta, via `Ditto`, escolha de qual parceiro é a fêmea (`♀`), taxas por ciclo de 256 passos e falas originais do senhor da creche traduzidas.
  - Casos especiais de Kanto: `Nidoran♀` / `Nidoran♂`, `Nidorina` e `Nidoqueen` (grupo _Sem Ovos Descobertos_), espécies sem gênero (`Magnemite`, `Voltorb`, `Staryu`, `Porygon`, etc.), espécies 100% machos/fêmeas e Lendários.
  - Cálculo combinatório exato para **6 IVs perfeitos** e **5+ IVs perfeitos** (incluindo sobreposição de sorteio na 3ª Geração, `Laço do Destino` e `Itens Poderosos`), chances de **Brilhante** (`Método Masuda` e `Amuleto Brilhante`), herança de **Natureza** (`Pedra Eterna`), **Habilidade** e **Pokébola**, além de aviso explícito sobre `Corpo de Chama` / `Armadura de Magma` na 3ª Geração de Kanto.
  - **Caminhos de Criação em Cadeia**: busca em largura (BFS) que encontra cruzamentos diretos, **cadeias de 1 ponte** e **cadeias de 2 pontes** dentro dos 151 Pokémon de Kanto, mais explorador de parceiros compatíveis e guia prático da Creche da Quarta Ilha.

### 3. Mapa Isométrico de Kanto com Plaquinhas Interativas (`WorldMap.jsx` & `KantoDrawing.jsx`)

- Plano de fundo em alta definição (`public/art/kanto-map.webp`) combinado a **46 plaquinhas SVG em estilo 3D** diferenciadas por categoria:
  - **Cidades** (terracota), **25 Rotas numeradas** (verde-sálvia) e **Cavernas / Pontos de Interesse** (azul-ardósia).
- Suporta alternância entre **Visão 2D** e **Visão 3D** em perspectiva isométrica, zoom, arraste por ponteiro, navegação por teclado (`Tab`, `Enter`, `Espaço`) e busca em português ou inglês (ex.: `Cidade de Pallet`, `Rota 1`, ` Monte Lua`, `Cerulean City`).
- Clicar em qualquer plaquinha abre imediatamente o painel lateral com os registros de aparição da PBA Wiki e do mod Coop e atalhos para o Guia da Jornada.

### 4. Tema Escuro, Acessibilidade e Persistência Offline

- **Modo claro e escuro** sem flash inicial de carregamento (`index.html`), com contraste validado automaticamente (`WCAG AA >= 4.5:1`) nos testes E2E.
- **Zero requisições externas**: fontes (`DM Sans` e `Outfit`), ícones, sprites e dados são servidos localmente.
- **Privacidade total**: capturas, favoritos, etapas do guia, tema e perfil ficam salvos apenas em `localStorage` no próprio navegador.

### 5. Montador de Equipe e Melhor Build (`#team`)

- **Melhor build por Pokémon** (aba "Melhor build" da ficha e do montador), calculada a partir dos atributos base: papel (atacante físico/especial/misto veloz, força bruta, muralha física/especial/de HP ou imitador), natureza ideal da Geração III, distribuição de **EVs (máx. 510, 252 por atributo)** com IV 31 e valores finais no **Nv. 50 e 100** pela fórmula oficial. Ex.: Charizard Tímida 252 Atq. especial / 252 Velocidade → 161 / 167 no Nv. 50.
- **Golpes sugeridos (até 4)** escolhidos entre os golpes realmente aprendidos (nível e TM/HM de `pret/pokefirered`): melhor STAB, cobertura de tipos e apoio conforme o papel. Respeita a regra da Geração III em que a categoria física/especial depende do tipo do golpe, e penaliza golpes com recarga, carga ou perda de atributo.
- **Onde treinar os EVs**: Pokémon selvagens de Kanto que rendem o atributo desejado, ordenados pelo rendimento esperado por encontro (EVs × chance registrada).
- **Análise da equipe**: fraquezas compartilhadas, tipos sem resistência, cobertura ofensiva e prontidão contra cada Líder/Elite Four, com quem responde bem e quem corre risco.
- **Aba "Golpes" da ficha** com golpes por nível e por TM/HM, e painel "Quem aprende" em cada golpe do catálogo.

### 6. Mapa: O Que Falta Capturar

- Filtro **"Só o que falta capturar"** (respeitando dia/noite), contador por plaquinha e barra de progresso por destino.
- Cartão **"Próximos alvos"** na Pokédex com os Pokémon faltantes de maior chance de encontro.

### 7. PWA, Backup e Desempenho

- **Instalável e offline** (`vite-plugin-pwa`): app, sprites, itens, fontes e mapa ficam em cache após a primeira visita; GIFs e artes entram em cache sob demanda. Um selo "Modo offline" aparece sem conexão.
- **Backup do progresso** (Preferências): exportar/importar arquivo JSON ou **código de transferência** `PKA1.` para copiar e colar entre aparelhos, com validação e confirmação antes de restaurar.
- **Atualização automática do app publicado**: o service worker usa `skipWaiting` + `clientsClaim`, assume as abas abertas na hora e recarrega a página uma única vez para trocar o `index.html` e os chunks antigos pelos novos. O rodapé mostra um carimbo `build AAAA-MM-DD HH:MM UTC`, útil para confirmar qual versão o navegador carregou. Detalhes em [`docs/pwa-atualizacao.md`](docs/pwa-atualizacao.md).
- **Code splitting**: mapa, catálogos, PokeCriação, montador, ferramentas, quiz e treinador carregam sob demanda (e são pré-carregados quando o navegador fica ocioso). O mapa de fundo foi convertido para **WebP** (3,1 MB → 433 KB).
- `main.jsx` foi dividido em `src/pages/`, `src/components/` e `src/hooks/`.

---

## Referências e Limites de Precisão

**Este não é um guia oficial ou verificado pelos criadores de Pokémon Battle Advanced.** A página pública de [Daigan Games](https://www.patreon.com/cw/DaiganGames) foi consultada apenas em seus resumos abertos. Portanto:

- **Localizações da Pokédex (`src/data/pba_localizacoes_pokemon.md`)**: para Kanto seguem a [PBA Wiki](https://pbawiki.server.tec.br/pt/pokedex) (extração declarada em `04/12/2026`), cobrindo os **151 Pokémon de Kanto** e **1.016 registros de aparição** em **132 áreas**. Kingdra (`#230`) permanece preservado no Markdown original, mas fora da Pokédex exibida. Os 39 Pokémon sem encontro listado possuem declaração explícita no arquivo, sem inferência de métodos de obtenção.
- **Adição Coop**: Gible, Gabite e Garchomp são incluídos pelo mod Pokémon Battle Advanced Coop. Dados de espécies e evoluções seguem referência oficial (níveis 24 e 48), com habilidade oculta identificada; a implementação do mod pode variar. O Gible é informado no primeiro subsolo do Túnel Rochoso (B1F). A chance de **16,67% é estimada**, baseada no Machop no mesmo andar na PBA Wiki, não confirmada no mod; nível e horário são desconhecidos. O registro fica separado da Wiki em `src/coopLocations.js`. A PokeCriação continua restrita a Kanto.
- **Golpes e Itens (`src/data/pba_golpes_pokemon.md` e `src/data/pba_itens_pokemon.md`)**: contêm a seleção estrita da 1ª geração (**155 golpes** e **78 itens**, incluindo **17 MTs** entre `TM01–TM50` cujos golpes estrearam na Geração I), validada por `src/generationOne.js` e `scripts/validate-guides.js` no `prebuild`.
- **Learnsets e rendimento de EVs (`src/data/kanto-learnsets.json`)**: gerados por `scripts/import-learnsets.py` a partir de `pret/pokefirered` (golpes por nível, compatibilidade de TM/HM e EV yield dos 151 Pokémon). As builds e golpes sugeridos são heurísticas automáticas de referência, não regras oficiais; o fangame pode ter ajustes próprios.
- **Atributos, Tipos, Equipes e Criação**: seguem os dados oficiais da Geração III (`FireRed/LeafGreen`) como referência de fã; alterações específicas de balanceamento do fangame podem diferir.

---

## Estrutura do Repositório

```text
src/
  main.jsx                   Shell principal, navegação agrupada, modais, roteamento hash e PWA
  pages/                     Pokédex, Guia, Líderes, Montador de Equipe, Ferramentas, Quiz e Treinador
  components/                Ficha do Pokémon, golpes, melhor build, modais e cards compartilhados
  hooks/useSaved.js          Estado persistido em localStorage
  teamBuilder.js             Fórmulas de atributos, naturezas, builds, golpes sugeridos e análise de equipe
  battleTools.js             Efetividade, perfil ofensivo e estimativa de dano da Geração III
  learnsets.js               Golpes por nível/TM, busca reversa e rendimento de EVs
  backup.js                  Exportação, importação e código de transferência do progresso
  quiz.js · achievements.js · nuzlocke.js  Lógica do quiz, conquistas e modo Nuzlocke
  features.css               Estilos das novas seções (claro/escuro e mobile)
  WelcomeOnboarding.jsx      Boas-vindas, personalização inicial e tour do guia (1º acesso)
  onboarding.css             Estilos responsivos e temas da experiência de boas-vindas
  BreedingSimulator.jsx      Interface interativa e guia completo da PokeCriação
  breeding.js                Motor de compatibilidade, IVs/Brilhante/Natureza, traduções e BFS
  breeding.css               Estilos responsivos e temas da PokeCriação
  TrainerProfileEditor.jsx   Modal de edição de nome e seleção acessível de 17 avatares
  trainerProfile.js          Catálogo de avatares, higienização de nomes e estado de onboarding
  ReferenceCatalogues.jsx    Páginas de Golpes (155) e Itens (78) da 1ª geração
  guideCatalogue.js          Busca, ordenação, localização e manifesto de imagens dos catálogos
  parseGuideMarkdown.js      Parser e validação estrutural dos Markdowns de golpes e itens
  generationOne.js           Validação estrita de escopo da 1ª geração
  catalogues.css             Estilos dos catálogos de referência
  PokemonLocations.jsx       Aba de encontros selvagens lidos da PBA Wiki
  locations.js               Links, horários e formatação de chances da wiki
  parseLocationsMarkdown.js  Parser e validação de pba_localizacoes_pokemon.md
  WorldMap.jsx               Explorador do mapa 2D/3D, busca, filtros e painel de destino
  KantoDrawing.jsx           Mapa isométrico e renderização das 46 plaquinhas SVG em 3D
  kantoMap.js                Índice reverso de áreas, subáreas e busca em PT/EN
  TypeBadge.jsx              Componente compartilhado de insígnias de tipo
  typeChart.js               Tabela defensiva de multiplicadores da Geração III
  lib.js                     Filtros da Pokédex, traduções de tipos e descrições
  styles.css                 Sistema visual base e responsividade mobile/desktop
  dark-theme.css             Paleta escura completa e estados de contraste
  data/
    kanto-learnsets.json     Learnsets e EV yield dos 151 Pokémon (pret/pokefirered)
    pokemon.json             Atributos, tipos, habilidades e evoluções de Kanto e da linha Coop
    kanto-breeding.json      Grupos de ovos, ciclos, gênero e egg moves dos 151 Pokémon
    pba_localizacoes_pokemon.md Fonte primária dos 1.016 registros de aparição (PBA Wiki)
    pba_golpes_pokemon.md    Fonte dos 155 golpes da 1ª geração
    pba_itens_pokemon.md     Fonte dos 78 itens da 1ª geração
    kanto-map.js             Coordenadas e rótulos das 46 plaquinhas do mapa de Kanto
    guide.js                 12 capítulos do guia, Líderes de Ginásio e Liga Pokémon
    item-images.json         Mapeamento das 78 imagens locais de itens
    generation-one.json      Identificadores de referência da 1ª geração
public/
  art/                       Ilustração do herói e mapa isométrico de Kanto (kanto-map.webp)
  art/                       Artes locais dos 10 destaques e mapa de Kanto
  pokemon/                   154 sprites animados (GIF); manifesto em src/data/sprite-manifest.json
  sprites/                   151 sprites estáticos de FireRed/LeafGreen e 3 de HeartGold/SoulSilver
  trainers/                  17 sprites originais de treinadores e líderes de Kanto
  items/                     78 artes e sprites locais de itens e Pokébolas
  fonts/                     Fontes locais DM Sans e Outfit (OFL)
  icons/                     Ícones do PWA (192, 512, maskable e Apple)
scripts/
  import-data.py             Importador de metadados base da Geração III
  import-learnsets.py        Importador de learnsets e EV yield de pret/pokefirered
  validate-locations.js      Validador offline do Markdown de localizações
  validate-guides.js         Validador offline dos Markdowns de golpes/itens e imagens
tests/
  breeding.test.js           Testes unitários de PokeCriação, traduções PT-BR e cadeias BFS
  data.test.js               Integridade da Pokédex, filtros e tabela de tipos
  guides.test.js             Parsers, filtros e imagens de golpes e itens
  locations.test.js          Parser, horários e integridade das localizações
  map.test.js                Cobertura das 46 plaquinhas, rotas e agrupamento de áreas
  profile.test.js            Validação de perfil, avatares e persistência de boas-vindas
  teamBuilder.test.js        Fórmulas, builds, golpes sugeridos, análise de equipe e EVs
  learnsets.test.js          Learnsets, TM/HM, busca reversa e EV yield
  battleTools.test.js        Efetividade e estimativa de dano
  backup.test.js             Exportação, validação e código de transferência
  extras.test.js             Quiz, conquistas e Nuzlocke
  e2e/
    app.spec.js              Fluxos principais da Pokédex, mapa, guia, líderes e perfil
    breeding.spec.js         Fluxos E2E, escopo de 151, contraste e mobile da PokeCriação
    catalogues.spec.js       Fluxos E2E offline e mobile dos catálogos de golpes e itens
    onboarding.spec.js       Fluxo E2E de primeiro acesso (boas-vindas + explicação)
    theme.spec.js            Persistência de tema e auditoria de contraste WCAG >= 4.5
    team.spec.js             Montador, builds, ferramentas, quiz, treinador, backup, mapa e contraste
```

---

## Autoria, Créditos e Fontes

### Autor do Projeto

- **Filipe Goularte de Andrade Resende** — Idealização, arquitetura e desenvolvimento
  - GitHub: [@FilipeGoulart-dev](https://github.com/FilipeGoulart-dev)
  - Repositório: [FilipeGoulart-dev/PokedexBattleAdvanced](https://github.com/FilipeGoulart-dev/PokedexBattleAdvanced)

### Fontes de Dados e Referências Visuais

- **[PBA Wiki](https://pbawiki.server.tec.br/pt/pokedex)** — Fonte atribuída nos arquivos Markdown locais de localizações, golpes e itens de _Pokémon Battle Advanced_.
- **[Daigan Games](https://www.patreon.com/cw/DaiganGames)** — Criador do fangame _Pokémon Battle Advanced_.
- **[pret/pokefirered](https://github.com/pret/pokefirered)** — Referência de código da Geração III para atributos, tipos, habilidades, grupos de ovos, ciclos de eclosão, movimentos de ovo e sprites de treinadores.
- **[PokeStats](https://pokestats.gg/)** — fonte dos sprites exibidos na Pokédex, incluindo imagens de Pokémon Showdown e da PokeAPI.
- **[PokeAPI / sprites](https://github.com/PokeAPI/sprites)** & **[Purukitto / pokemon-data.json](https://github.com/Purukitto/pokemon-data.json)** — Sprites de referência, artes de itens e metadados básicos da 1ª geração. Os 154 GIFs que já estão no repositório vieram do `animated` do Black/White desta fonte.
- **[Google Fonts](https://github.com/google/fonts)** (`DM Sans` e `Outfit`, licença OFL) e **[Lucide Icons](https://lucide.dev/)**.

_Pokémon e todos os nomes e personagens relacionados são marcas registradas de Nintendo, Game Freak e Creatures Inc. Este é um projeto de fã independente e sem fins lucrativos, sem qualquer afiliação oficial._

### Pokédex nacional e sprites

A Pokédex inclui as 1.025 espécies nacionais. As entradas adicionais usam dados
atuais de referência da [PokeAPI](https://github.com/PokeAPI/pokeapi), não uma
lista confirmada de Pokémon disponíveis no Battle Advanced. O mapa, os golpes,
as ferramentas de batalha e as builds continuam restritos aos dados de Kanto/Coop.
As condições de evolução das novas entradas são apresentadas como variadas, não
como regras confirmadas do jogo.

A Pokédex prioriza os sprites de **Scarlet/Violet**, e as formas Mega usam
**Legends: Z-A**, disponibilizados pelo [PokeStats](https://pokestats.gg/),
animados ou estáticos conforme a preferência
de movimento reduzido. Para espécies ou formas sem a imagem preferida, o app tenta, nesta ordem, **Legends: Z-A**, **Pokémon Champions**, **Brilliant Diamond/Shining Pearl** e **Sword/Shield**. Para Megas, começa em Legends: Z-A e segue a mesma ordem a partir de Champions. Cada jogo é tentado como animação e depois imagem estática (ou apenas estática com movimento reduzido), mantendo Shiny e gênero. Só depois são tentadas outras imagens do PokeStats e, quando disponível, uma reserva local. As imagens externas precisam de conexão e nem todas as
variantes estão disponíveis no jogo ou no site.

Para atualizar os dados nacionais, faça um checkout de PokeAPI/pokeapi e execute
`python3 scripts/import-national-dex.py /caminho/pokeapi/data/v2/csv`. O script
preserva as entradas de Kanto e Coop já mantidas no projeto.

Na Pokédex, o painel **Filtros** permite filtrar por geração. Na ficha de cada
Pokémon é possível trocar entre Normal e Shiny e selecionar o
gênero disponível. As variantes usam imagens do PokeStats; algumas podem não
estar disponíveis. Com movimento reduzido, são
utilizadas imagens estáticas. Os gêneros e diferenças visuais usam dados de
referência da PokeAPI, não uma garantia sobre a implementação no jogo.

As fichas também oferecem formas regionais, Mega e Gigantamax quando cadastradas
na PokeAPI. Essas opções não criam entradas numeradas nem alteram captura ou
favorito: são visualizações da espécie. Os atributos exibidos continuam sendo da
forma original, e a disponibilidade no Battle Advanced não foi confirmada.
Quando a imagem de uma forma não está disponível, o app informa em vez de
mostrar outra forma.
Para atualizar o catálogo: `python3 scripts/import-forms.py /caminho/pokeapi/data/v2/csv`.

### Encontros oficiais e caça Shiny

O mapa de encontros usa os registros dos CSVs da [PokeAPI](https://github.com/PokeAPI/pokeapi), separados por jogo e por região. O PokeStats disponibiliza mapas de encontros até a geração IV; os registros aqui são da PokeAPI, inclusive os de Unova, Kalos, Alola e Galar, com cobertura variável. Paldea não possui dados de encontros de Scarlet/Violet na PokeAPI; a ausência de registros não indica ausência de Pokémon. Eles não são os encontros do mod Battle Advanced. Cada linha apresenta o peso do slot, não uma chance total agregada; método, área e condições devem ser considerados. As plaquinhas de cidades estão disponíveis nos nove mapas; as posições nas ilustrações fora de Kanto são aproximadas, não coordenadas oficiais. Outros locais podem ser selecionados na lista. Para atualizar os dados, execute `python3 scripts/import-official-encounters.py /caminho/pokeapi/data/v2/csv`.

O contador de caça Shiny salva os registros no navegador e calcula a chance acumulada para uma taxa constante escolhida pelo usuário. Ele não determina automaticamente taxas especiais de cada jogo. O guia de Feebas inclui instruções por jogo, diário manual e anotações salvas por jogo no navegador; os números do diário são uma sequência pessoal, não coordenadas. O cálculo de pontos ainda não foi implementado aqui e o guia direciona à calculadora externa do PokeStats. O simulador de PokeCriação e o montador de equipe existentes continuam específicos do catálogo e das regras apresentados neles, não são reproduções completas das ferramentas do PokeStats.
