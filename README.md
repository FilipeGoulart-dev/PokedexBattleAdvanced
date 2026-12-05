# PokéAtlas · Battle Advanced

Guia de fã em português para acompanhar Pokémon Battle Advanced: uma Pokédex de Kanto com localizações da PBA Wiki, mapa ilustrado e roteiro de referência de FireRed/LeafGreen.

## Executar

Requer Node.js 22+ e npm.

```bash
npm install
npm run dev
```

Abra a URL indicada pelo Vite. O servidor aceita o domínio de prévia `*.e2b.app` e escuta em `0.0.0.0`.

```bash
npm run build       # produção em dist/
npm run preview     # servir a versão compilada
npm test            # testes unitários de dados, filtros e tipos
npm run test:e2e    # testes com navegador Chromium
```

Os testes de navegador usam o Chromium de `@sparticuz/chromium` (Linux). As bibliotecas auxiliares são extraídas automaticamente em `.cache/`, que não é versionado. Não é necessário baixar um navegador dos servidores do Playwright. O pacote foi validado neste ambiente Linux; outras plataformas podem precisar de um navegador local e de ajuste em `playwright.config.js`.

## Funcionalidades

- **151 Pokémon** com GIFs locais, busca por nome/número, filtro de tipo e coleção, ordenação, grade e lista.
- Fichas com **tipos, atributos e habilidades da Geração III**, altura, peso, evoluções e fraquezas de tipo.
- **PBA Wiki como única fonte das localizações**, em cards compactos com apenas local, nível, porcentagem e horário. Os dados são lidos diretamente do Markdown fornecido, que cobre os 151 Pokémon de Kanto e 1.016 registros. Créditos e data de extração ficam em um link discreto.
- **Sem seletor de fontes ou comparação de localizações com FireRed/LeafGreen.** A Pokédex exibe apenas encontros do Markdown da PBA Wiki; nenhuma localização é buscada pela rede.
- **Perfil do treinador personalizável**: clique no perfil do cabeçalho ou em **Preferências → Personalizar nome e avatar**. Edite o nome (até 24 caracteres) e escolha entre **17 sprites originais de FireRed/LeafGreen**, incluindo Red, Leaf, rival, líderes e Elite dos Quatro. A prévia não altera o perfil até clicar em **Salvar perfil**; Cancelar/Escape descartam a edição. Nome e avatar ficam salvos neste navegador em `localStorage`, sem conta ou envio pela rede. Reiniciar o progresso não apaga o perfil.
- **Golpes** no menu lateral: 155 golpes da primeira geração selecionados do Markdown, com nome em inglês, informações em português, badges de tipo compartilhados com a Pokédex, poder, precisão, PP, categoria e MT/TM. Busca por inglês/português/efeito/TM; filtros de tipo, categoria e presença de TM; ordenação por nome, poder ou PP.
- **Itens** no menu lateral: 78 registros da primeira geração com nome em inglês em destaque, legenda em português, efeito, categoria, preço informado e obtenção expansível. Busca bilíngue e filtros por categoria; ordenação por nome/preço. As duas páginas funcionam em tema claro/escuro e no celular.
- Capturas e favoritos armazenados em `localStorage`.
- Mapa SVG de Kanto com **46 destinos posicionados**, incluindo as **25 rotas**, cidades e pontos de interesse. Busca por destino, área, Pokémon ou número; filtros de categoria e horário; zoom e arraste. Os **1.016 registros de 134 áreas** do Markdown podem ser consultados no painel e abrem diretamente a aba de captura na ficha. Áreas sem posição segura permanecem acessíveis em “Sem posição definida”. O acesso ao guia de referência foi preservado.
- Visão superior 2D e **projeção isométrica em perspectiva**. Não é um mundo 3D navegável ou um modelo extraído do fangame.
- **12 capítulos** do início ao pós-jogo, checklist de progresso, dicas de iniciante e ilustrações.
- Oito líderes, Elite dos Quatro, Campeão, rival e Equipe Rocket, com sprites originais de personagens e Pokémon.
- **Modo escuro consistente** na Pokédex, guia, mapa, fichas e perfil: fundos em camadas, textos com maior contraste, controles nativos escuros e foco de teclado destacado. O mapa possui paleta noturna própria; sprites e ilustrações não recebem filtros de cor. Na primeira visita, o tema segue a preferência do sistema; depois, a escolha explícita fica salva no navegador e é aplicada antes da aplicação carregar, evitando o fundo claro inicial.
- Opção de sprites estáticos, respeito inicial à preferência de movimento reduzido e layout responsivo.
- Modal com navegação por teclado, fechamento por Escape e contenção de foco.
- Fontes e imagens locais: o site não depende de APIs externas para renderizar os dados ou assets.

## Referências e limites de precisão

**Não é um guia oficial ou verificado de Battle Advanced.** A página pública de [Daigan Games](https://www.patreon.com/cw/DaiganGames) foi consultada, mas as publicações completas possuem acesso restrito. Os resumos não fornecem tabelas de encontros, equipes ou um roteiro completo do fangame. Portanto:

- As **localizações da Pokédex** seguem exclusivamente a [PBA Wiki](https://pbawiki.server.tec.br/pt/pokedex). O arquivo fornecido declara extração em 04/12/2026. Essa data não é uma nova consulta ao site, uma verificação independente no jogo ou a versão do fangame.
- Os tipos, os atributos, as evoluções, as equipes e a progressão continuam apresentados como **referência de FireRed/LeafGreen**; não foram migrados para a wiki nesta alteração.
- A aba de localização não possui dados, seletor ou fallback de FR/LG. As antigas tabelas de encontros e notas de captura do jogo original foram removidas, inclusive do importador de atributos.
- O combate, o balanceamento, o acesso a lendários, os requisitos de evolução e a sequência de Battle Advanced podem ser diferentes.
- As equipes dos líderes e da Liga são as **primeiras batalhas**, não os rematches.
- A equipe completa do Campeão depende da escolha do inicial; os três membros fixos são mostrados e essa limitação é informada.
- As fraquezas consideram apenas tipos, não habilidades, itens ou efeitos de batalha.
- O mapa é esquemático, sem escala, e não pretende reproduzir os cenários ou a navegação do fangame.
- As animações são de Black/White; os sprites estáticos dos guias são de FireRed/LeafGreen. Não se afirma que esses arquivos foram extraídos de Battle Advanced.
- A linha evolutiva exibida é limitada aos primeiros 151 Pokémon. Os metadados gerais de evolução não substituem uma tabela de requisitos específicos do fangame.

Esses avisos também estão disponíveis na interface, nas fichas, no guia, no mapa e na janela “Sobre & fontes”.

### Markdown como base das localizações

O arquivo **`src/data/pba_localizacoes_pokemon.md`** é a fonte de dados efetivamente lida pela aplicação, não apenas uma referência para gerar outro banco. A cópia foi preservada integralmente como enviada, incluindo a atribuição à [PBA Wiki](https://pbawiki.server.tec.br/pt/pokedex) e a data de extração **04/12/2026**. Não existe JSON paralelo de localizações nem coleta da wiki durante build ou navegação.

- **152 espécies no documento**, incluindo os **151 Pokémon de Kanto** e Kingdra (#230).
- **1.016 registros de aparição**, todos referentes aos Pokémon de Kanto, com local, nível, chance e horário.
- Kingdra continua preservado no arquivo original, mas não é incluído na interface, que segue limitada à primeira geração.
- Os **39 Pokémon de Kanto sem registro** possuem uma declaração explícita no Markdown. Isso não equivale a “impossível de obter” e não permite inferir presentes, eventos ou requisitos específicos.
- As listas anteriormente parciais foram substituídas integralmente pelas seções do arquivo. Por exemplo, Caterpie agora possui 12 registros, e Venusaur possui um encontro na Zona Safari Norte.

`src/data/pba-locations.js` importa o Markdown como texto via `?raw` e usa o parser compartilhado `src/parseLocationsMarkdown.js`. O parser valida identidade e presença das espécies, totais declarados, estrutura das tabelas, níveis, chances, horários e declarações explícitas de ausência de registros. Ele não renderiza HTML nem executa conteúdo do documento. Erros de formatação impedem a compilação em vez de serem tratados como ausência de encontros.

Os nomes da fonte são mantidos, inclusive identificadores como `route_24_water`. A ordem e os registros repetidos são preservados. Não inferimos métodos como Surf/pesca, nem somamos ou redistribuímos percentuais. O filtro “dia”/“noite” inclui também encontros classificados como “sempre”.

### Mapa e agrupamento de áreas

`src/data/kanto-map.js` contém posições esquemáticas e os caminhos ilustrados; não são coordenadas extraídas do jogo ou da wiki. `src/kantoMap.js` constrói um índice reverso dos encontros do mesmo Markdown usado pela Pokédex. Subáreas como `route_24_water` são agrupadas na Rota 24, sem mudar o nome original ou somar porcentagens. Áreas ambíguas são mantidas em “Sem posição definida”, sem marcador artificial. Novos nomes ainda não reconhecidos também vão para esse grupo automaticamente. Cidades sem registros continuam disponíveis como destinos do guia, sem inferir capturas.

O painel filtra por área e horário e carrega registros adicionais ao clicar em “Mostrar mais”. Os filtros de dia/noite incluem “sempre”. As placas são navegáveis por teclado (Enter ou espaço). Os pontos de interesse do roteiro ficam separados dos encontros, identificados como referência do guia.

### Atualizar as localizações

Edite ou substitua **`src/data/pba_localizacoes_pokemon.md`**, mantendo os títulos `## #001 Bulbasaur`, as tabelas de quatro colunas e a declaração explícita para espécies sem registros. Atualize também os totais e a data do cabeçalho quando houver uma nova extração. O arquivo é ignorado pelo Prettier para preservar os dados originais.

```bash
npm run validate:locations
npm run build
```

A validação já roda automaticamente antes de `npm run build`. O Vite reflete mudanças no Markdown durante o desenvolvimento; não é necessário executar um importador ou consultar a wiki. O antigo snapshot parcial e o coletor de páginas foram removidos.

### Markdown de golpes e itens

Os arquivos **`src/data/pba_golpes_pokemon.md`** e **`src/data/pba_itens_pokemon.md`** agora contêm somente a seleção da primeira geração dos anexos fornecidos. As linhas removidas não são carregadas nem ficam acessíveis por filtros. As linhas mantidas preservam integralmente os nomes, descrições, preços, atributos e obtenção; cabeçalhos, totais e seções foram atualizados. O Prettier não reformata esses dados.

- **155 golpes** dos 310 do anexo têm geração de estreia I. O arquivo original não continha todos os 165 golpes históricos, então os dez ausentes não foram inventados ou preenchidos com outra fonte.
- **78 itens** dos 167 do anexo, em seis categorias, incluindo **17 MTs**. Bagas, ingredientes, itens introduzidos depois e itens específicos do fangame sem correspondência na Geração I foram removidos. Exemplos removidos: Leftovers, Premier Ball, Zinc, Oran Berry, Honey, Flashlight e Silph Keys coloridas.
- **Classificação de identidade:** `src/data/generation-one.json` guarda os identificadores de golpes com `generation_id = 1` do PokeAPI e as constantes de itens de Red/Blue do pret/pokered, com links de revisão fixos. Aliases explícitos tratam grafias como Selfdestruct/Hi Jump Kick, Elixir e X Defense. A classificação não usa a categoria do item, o tipo do golpe ou a presença em FR/LG como atalho.
- **MTs:** só permanecem números TM01–TM50 que ensinam um golpe introduzido na primeira geração. A numeração e os efeitos do documento PBA foram preservados, **não remapeados para as TMs de Red/Blue/Yellow**. Assim, TM35/Flamethrower permanece como descrito no PBA; TM51/Submission e TM80/Rock Slide saem por estarem fora dos 50 números originais. MTs com golpes posteriores, como TM01/Focus Punch, também saem.
- Categorias, tipos e números continuam sendo os do documento PBA, não atributos históricos de Red/Blue. Por exemplo, **Bite** estreou na Geração I e permanece, mas seu tipo Sombrio do guia PBA não é reescrito. Curse, introduzido na Geração II, foi removido com o grupo sem tipo.
- Precisão **-1** permanece nos dados e é apresentada como **“—” (não informada)**. Poder 0 também é apresentado como travessão. Descrições ausentes continuam explícitas. Preço 0 não é chamado de gratuito.
- `src/data/pba-guides.js` lê os dois Markdown via `?raw`, valida os totais com `src/parseGuideMarkdown.js` e exige a primeira geração com `src/generationOne.js`. A mesma verificação roda no prebuild. Novas linhas de outra geração ou sem identidade reconhecida causam erro, em vez de reaparecerem silenciosamente no catálogo.
- A fonte dos efeitos e valores continua sendo o Markdown da PBA Wiki. As referências de geração servem **apenas para classificação**, sem alterar localizações, preços, efeitos ou obtenção. Nenhuma consulta externa acontece durante a navegação ou o build.

**Imagens:** foram pesquisadas no repositório público [PokeAPI/sprites](https://github.com/PokeAPI/sprites/tree/master/sprites/items). Priorizamos as artes oficiais da pasta `dream-world` (maiores que os sprites de inventário); quando não há arte correspondente, usamos o PNG original de inventário, ampliado com pixel art nítida. Não foi aplicado upscaling por IA. As imagens são locais em `public/items/` e os caminhos originais estão em `src/data/item-images.json`. São referências visuais dos jogos Pokémon, **não assets verificados ou extraídos de Battle Advanced**.

**Todos os 78 itens mantidos possuem imagem local**. A Pokédex usa a imagem `pngaaa.com-259210.png` fornecida pelo usuário, preservada sem alterações em `public/items/pokedex.png`; sua origem é identificada separadamente no manifesto. As 54 imagens que atendiam exclusivamente aos itens removidos também foram excluídas, e o manifesto foi reduzido aos itens mantidos. Não substituímos a imagem ausente por outro item.

```bash
npm run validate:guides
npm run build
```

A validação dos guias e das imagens locais roda automaticamente no prebuild, junto com a validação de localizações. Para atualizar conteúdo, edite o Markdown mantendo cabeçalhos, tabelas e totais consistentes. Novos itens reconhecidos como primeira geração e sem imagem correspondente continuam disponíveis com o marcador de ausência.

## Dados e créditos

- [PBA Wiki](https://pbawiki.server.tec.br/pt/pokedex): fonte atribuída no Markdown fornecido, usado localmente para os encontros selvagens da Pokédex, com link por espécie e data de extração do documento.
- [pret/pokefirered](https://github.com/pret/pokefirered): tipos, atributos e habilidades da Geração III e sprites de treinadores; não fornece localizações. Os fundos de paleta dos sprites foram convertidos para transparência. Os avatares Red e Leaf usam `graphics/trainers/front_pics/red_front_pic.png` e `leaf_front_pic.png`; os outros avatares reutilizam os sprites locais do guia. São artes de FR/LG, não assets apresentados como extraídos de Battle Advanced.
- [PokeAPI/sprites](https://github.com/PokeAPI/sprites): GIFs de Black/White, sprites de FR/LG e ilustração oficial de Charizard.
- [Purukitto/pokemon-data.json](https://github.com/Purukitto/pokemon-data.json): nomes, medidas e metadados de evolução.
- [Google Fonts](https://github.com/google/fonts): DM Sans e Outfit, distribuídas com licenças OFL em `public/fonts/`.
- Ícones: Lucide.

Pokémon e seus personagens pertencem a Nintendo, Game Freak e Creatures. Projeto independente, sem afiliação oficial. Os assets são utilizados como material de referência de fã; sua presença neste projeto não concede direitos sobre a propriedade intelectual original.

### Atualização dos dados

```bash
python3 scripts/import-data.py
```

O importador usa a CLI `gh`, requer acesso aos repositórios públicos e recria `src/data/pokemon.json`, sem importar encontros ou locais de captura. **Os tipos, atributos e habilidades não são copiados de uma Pokédex moderna:** são obtidos do código de FireRed para evitar diferenças como o tipo Fada ou buffs posteriores. Os demais metadados usam a fonte indicada acima. Para integrar particularidades verificadas de Battle Advanced, mantenha dados e fontes separados por versão.

## Estrutura

```text
src/
  main.jsx            Interface, coleção, fichas, guias e preferências
  TrainerProfileEditor.jsx Edição do nome e seleção acessível de avatar
  trainerProfile.js   Catálogo fechado de avatares e validação do perfil
  ReferenceCatalogues.jsx Páginas de Golpes e Itens
  TypeBadge.jsx       Badge de tipo compartilhado pela Pokédex e pelos guias
  guideCatalogue.js   Busca, ordenação, apresentação e imagens dos catálogos
  parseGuideMarkdown.js Parser e validação dos guias de golpes/itens
  generationOne.js    Validação de identidade e escopo da primeira geração
  catalogues.css      Layout dos catálogos, temas e responsividade
  PokemonLocations.jsx Localizações exclusivamente da PBA Wiki
  locations.js        Links, períodos e formatação de chances da wiki
  parseLocationsMarkdown.js Parser e validação do arquivo Markdown
  WorldMap.jsx        Explorador, filtros, painel de encontros e guia
  KantoDrawing.jsx    Mapa SVG compartilhado, placas e projeção
  kantoMap.js         Índice reverso de áreas e filtros do mapa
  lib.js              Busca, tradução de tipos e nomes de locais
  typeChart.js        Relações de tipos da Geração III
  styles.css          Estilos base e responsivos
  dark-theme.css      Paleta escura e estados de todos os componentes
  data/
    pokemon.json      Referências locais de FR/LG dos 151 Pokémon
    pba_localizacoes_pokemon.md Arquivo original fornecido, fonte dos encontros
    pba-locations.js   Leitura direta e validação do Markdown
    pba_golpes_pokemon.md Seleção de 155 golpes da primeira geração
    pba_itens_pokemon.md Seleção de 78 itens da primeira geração
    pba-guides.js      Leitura dos dois guias via texto local
    item-images.json  Correspondências e caminhos originais das imagens
    generation-one.json Referências fixas de geração, constantes e aliases
    guide.js          Roteiro, líderes, Liga e destinos de referência
    kanto-map.js       Nós e caminhos esquemáticos da região
public/
  pokemon/            151 animações GIF
  sprites/            151 sprites estáticos FR/LG
  trainers/           Sprites de personagens FR/LG
  items/              Artes e sprites originais de referência dos itens
  art/                Ilustração usada no destaque
  fonts/              Fontes locais e licenças
scripts/
  import-data.py      Importação de atributos de FR/LG, sem localizações
  validate-locations.js Validação local do Markdown, sem rede
  validate-guides.js  Validação local dos guias de golpes, itens e imagens
tests/
  data.test.js        Validações de dados e lógica
  locations.test.js   Validações do Markdown, períodos, links e parser
  map.test.js         Cobertura dos encontros, áreas, busca e filtros do mapa
  profile.test.js     Validação de nomes, fallbacks e sprites de avatar
  guides.test.js      Guias, filtros, preços, tipos, lacunas e imagens
  e2e/app.spec.js     Fluxos de interface em navegador
  e2e/theme.spec.js   Persistência do tema, contraste de textos e controles escuros
  e2e/catalogues.spec.js Navegação, filtros e apresentação dos novos catálogos
```

O site não usa backend, conta de usuário, cookies de rastreamento ou serviços de analytics. O progresso é específico deste navegador e pode ser apagado em **Preferências → Reiniciar meu progresso**.
