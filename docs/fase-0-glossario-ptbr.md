# Fase 0 — Glossário PT-BR (proposta)

> Fase 0 · Preparação — aprovado por Filipe em 08/12/2026.
> Verificado em 08/12/2026 contra o repositório no commit `7ca75b0`.
> Regra: o glossário é único — toda tradução nova passa por aqui. Quando não houver palavra
> consagrada em português, o termo fica em inglês e entra no glossário como “a informar”.
> Nomes de Pokémon continuam em inglês, como já é regra no app.
>
> Status das tabelas: **em uso** = já existe no código e é exibido no app;
> **pendente** = proposto aqui ou com divergência a resolver; **a informar** = sem tradução
> consagrada, manter em inglês até decisão do Filipe.

## 1. Tipos (18) — em uso

Fonte: `typeNames`, `src/lib.js` (linhas 1–20). Nomes em inglês no dado; tradução só na exibição.

| Inglês | PT-BR | Status |
| --- | --- | --- |
| Normal | Normal | em uso |
| Fire | Fogo | em uso |
| Water | Água | em uso |
| Electric | Elétrico | em uso |
| Grass | Planta | em uso |
| Ice | Gelo | em uso |
| Fighting | Lutador | em uso |
| Poison | Veneno | em uso |
| Ground | Terra | em uso |
| Flying | Voador | em uso |
| Psychic | Psíquico | em uso |
| Bug | Inseto | em uso |
| Rock | Pedra | em uso |
| Ghost | Fantasma | em uso |
| Dragon | Dragão | em uso |
| Dark | Sombrio | em uso |
| Steel | Aço | em uso |
| Fairy | Fada | em uso (nome), **pendente (tabela de tipos)** |

**Lacuna encontrada:** `Fairy` tem nome PT (`Fada`) em `typeNames`, mas **não tem cor** em
`typeColors` (`src/lib.js`) e **não existe** na tabela de tipos `src/typeChart.js`
(17 tipos de ataque; o comentário do arquivo diz “Multiplicadores de tipo da Geração III.
Aço ainda resiste a Fantasma e Sombrio”). Ou seja: hoje um Pokémon do tipo Fada exibiria o
nome traduzido, mas sem cor e sem cálculo de fraqueza. **A revisão da tabela para a
Geração VI+ (Fada + nerf do Aço) é pré-requisito da Fase 5 · Kalos, não da Fase 0** —
registrado aqui para não passar batido.

## 2. Atributos (6) — em uso, com divergência a unificar

Fonte: `STAT_LABELS_PT` (`src/breeding.js`, linhas 209–223) e `STAT_LABELS`
(`src/teamBuilder.js`, linhas 7–14). Ver detalhe em `docs/fase-0-atributos-fonte-oficial.md` §3.

| Chave (inglês, no dado) | Site oficial BR | PokeCriação | Montador | Proposta (aprovada por Filipe em 08/12/2026) |
| --- | --- | --- | --- | --- |
| HP | PS | HP | HP | **HP** (manter; PS é só o rótulo do site BR) |
| Attack | Ataque | Ataque | Ataque | Ataque |
| Defense | Defesa | Defesa | Defesa | Defesa |
| Sp. Attack | Ataque Especial | Atq. Esp. | Atq. especial | **Ataque Especial** (completo); abreviatura única a definir |
| Sp. Defense | Defesa Especial | Def. Esp. | Def. especial | **Defesa Especial** (completo); abreviatura única a definir |
| Speed | Velocidade | Velocidade | Velocidade | Velocidade |

Abreviaturas curtas do montador (`STAT_SHORT`, `src/teamBuilder.js`): Atq, Def, AtE, DfE, Vel.
Manter só onde o espaço exigir, e com uma única forma.

## 3. Naturezas (25) — em uso

Fonte: `NATURES`, `src/breeding.js` (linhas 609–661). Efeito no formato do app.

| id (inglês) | PT-BR | Efeito |
| --- | --- | --- |
| hardy | Forte | Neutra |
| lonely | Solitária | +Ataque, −Defesa |
| brave | Valente | +Ataque, −Velocidade |
| adamant | Firme | +Ataque, −Atq. Esp. |
| naughty | Danada | +Ataque, −Def. Esp. |
| bold | Ousada | +Defesa, −Ataque |
| docile | Dócil | Neutra |
| relaxed | Relaxada | +Defesa, −Velocidade |
| impish | Arteira | +Defesa, −Atq. Esp. |
| lax | Desleixada | +Defesa, −Def. Esp. |
| timid | Tímida | +Velocidade, −Ataque |
| hasty | Apressada | +Velocidade, −Defesa |
| serious | Séria | Neutra |
| jolly | Alegre | +Velocidade, −Atq. Esp. |
| naive | Ingênua | +Velocidade, −Def. Esp. |
| modest | Modesta | +Atq. Esp., −Ataque |
| mild | Suave | +Atq. Esp., −Defesa |
| quiet | Quieta | +Atq. Esp., −Velocidade |
| bashful | Acanhada | Neutra |
| rash | Precipitada | +Atq. Esp., −Def. Esp. |
| calm | Calma | +Def. Esp., −Ataque |
| gentle | Gentil | +Def. Esp., −Defesa |
| sassy | Atrevida | +Def. Esp., −Velocidade |
| careful | Cuidadosa | +Def. Esp., −Atq. Esp. |
| quirky | Peculiar | Neutra |

**Divergência encontrada:** `NATURES` em `src/teamBuilder.js` (linhas 27–50) tem só 21
entradas — faltam as neutras `docile`, `serious`, `bashful` e `quirky` (o código cai para
`hardy` quando não acha). Unificar as duas tabelas numa só fonte na Fase 0.

## 4. Grupos de ovos (15) — em uso

Fonte: `EGG_GROUP_NAMES`, `src/breeding.js` (linhas 5–37). Chave em inglês no dado
(`src/data/kanto-breeding.json`); rótulo PT na exibição.

| Chave | PT-BR |
| --- | --- |
| monster | Monstro |
| water_1 | Água 1 |
| water_2 | Água 2 |
| water_3 | Água 3 |
| bug | Inseto |
| flying | Voador |
| field | Campo |
| fairy | Fada |
| grass | Planta |
| human_like | Humanoide |
| mineral | Mineral |
| amorphous | Amorfo |
| ditto | Ditto |
| dragon | Dragão |
| undiscovered | Sem Ovos Descobertos |

## 5. Gênero — em uso

Fonte: `GENDER_INFO`, `src/breeding.js` (linhas 75–203). Chave em `kanto-breeding.json`
(`gender`: `f12_5`, `f25`, `f50`, `f75`, `male_only`, `female_only`, `genderless`).

| Chave | Rótulo PT-BR |
| --- | --- |
| male_only | 100% Macho (♂) |
| female_only | 100% Fêmea (♀) |
| genderless | Sem gênero |
| f12_5 | 87,5% Macho · 12,5% Fêmea |
| f25 | 75% Macho · 25% Fêmea |
| f50 | 50% Macho · 50% Fêmea |
| f75 | 25% Macho · 75% Fêmea |

## 6. Habilidades (55) — em uso

Fonte: `ABILITY_NAMES_PT`, `src/breeding.js` (linhas 778–890). Nome em inglês no dado
(`abilities` em `pokemon.json`); tradução na exibição (`translateAbility`, com fallback
para o nome em inglês quando não há tradução — comportamento a manter para habilidades
novas até entrarem no glossário).

| Inglês | PT-BR |
| --- | --- |
| Arena Trap | Armadilha de Arena |
| Battle Armor | Armadura de Batalha |
| Blaze | Chama |
| Chlorophyll | Clorofila |
| Clear Body | Corpo Limpo |
| Cloud Nine | Aclimatação |
| Compound Eyes | Olhos Compostos |
| Cute Charm | Charme Fofo |
| Damp | Umidade |
| Early Bird | Madrugador |
| Effect Spore | Esporo de Efeito |
| Flame Body | Corpo de Chama |
| Flash Fire | Absorve-Fogo |
| Guts | Determinação |
| Hyper Cutter | Hipercorte |
| Illuminate | Iluminação |
| Immunity | Imunidade |
| Inner Focus | Foco Interno |
| Insomnia | Insônia |
| Intimidate | Intimidação |
| Keen Eye | Olhar Aguçado |
| Levitate | Levitação |
| Lightning Rod | Para-Raios |
| Limber | Flexibilidade |
| Liquid Ooze | Lodo Líquido |
| Magnet Pull | Atração Magnética |
| Natural Cure | Cura Natural |
| Oblivious | Desatento |
| Overgrow | Supercrescimento |
| Own Tempo | Ritmo Próprio |
| Pickup | Coleta |
| Poison Point | Ponto Venenoso |
| Pressure | Pressão |
| Rock Head | Cabeça de Pedra |
| Run Away | Fuga |
| Sand Veil | Véu de Areia |
| Serene Grace | Graça Serena |
| Shed Skin | Troca de Pele |
| Shell Armor | Armadura de Concha |
| Shield Dust | Pó de Escudo |
| Soundproof | À Prova de Som |
| Static | Estática |
| Stench | Fedor |
| Sticky Hold | Aderência |
| Sturdy | Robustez |
| Swarm | Enxame |
| Swift Swim | Nado Rápido |
| Synchronize | Sincronismo |
| Thick Fat | Gordura Espessa |
| Torrent | Torrente |
| Trace | Rastro |
| Vital Spirit | Espírito Vital |
| Volt Absorb | Absorve-Volts |
| Water Absorb | Absorve-Água |
| Water Veil | Véu de Água |

**Cobertura:** 55 habilidades traduzidas = as habilidades dos 151 de Kanto
(README.md, linha 83). **Toda habilidade nova de Johto em diante entra aqui antes do lote.**
Habilidade oculta (*hidden ability*): o termo em PT **não existe no app** — ver §9
(“a informar”).

## 7. Golpes de ovo (152) — em uso

Fonte: `EGG_MOVE_NAMES_PT`, `src/breeding.js` (linhas 893–1199). Código em inglês no dado
(`eggMoves` em `kanto-breeding.json`, ex. `LIGHT_SCREEN`); tradução na exibição
(`translateEggMove`, com fallback para o código).

| Código | PT-BR |
| --- | --- |
| AIR_CUTTER | Corte Aéreo |
| AMNESIA | Amnésia |
| ANCIENT_POWER | Poder Ancestral |
| AROMATHERAPY | Aromaterapia |
| ASSIST | Assistência |
| ASTONISH | Espanto |
| AURORA_BEAM | Raio Aurora |
| BARRIER | Barreira |
| BATON_PASS | Passar Bastão |
| BEAT_UP | Surra |
| BELLY_DRUM | Tambor de Barriga |
| BIDE | Pacificar |
| BITE | Mordida |
| BLOCK | Bloqueio |
| BODY_SLAM | Pancada Corporal |
| BUBBLE_BEAM | Raio de Bolhas |
| CHARGE | Carga |
| CHARM | Encanto |
| CONFUSE_RAY | Raio da Confusão |
| CONFUSION | Confusão |
| COUNTER | Contra-Ataque |
| CROSS_CHOP | Golpe Cruzado |
| CRUNCH | Mastigada |
| CRUSH_CLAW | Garra Esmagadora |
| CURSE | Maldição |
| DESTINY_BOND | Laço do Destino |
| DIG | Cavar |
| DISABLE | Desativar |
| DOUBLE_EDGE | Faca de Dois Gumes |
| DOUBLE_KICK | Chute Duplo |
| DOUBLE_SLAP | Tapa Duplo |
| DRAGON_BREATH | Sopro do Dragão |
| DRAGON_DANCE | Dança do Dragão |
| DRAGON_RAGE | Fúria do Dragão |
| ENCORE | Bis |
| ENDEAVOR | Esforço |
| ENDURE | Resistir |
| EXPLOSION | Explosão |
| FAINT_ATTACK | Ataque Dissimulado |
| FAKE_OUT | Surpresa |
| FAKE_TEARS | Lágrimas Falsas |
| FALSE_SWIPE | Falso Corte |
| FEATHER_DANCE | Dança de Penas |
| FIRE_PUNCH | Soco de Fogo |
| FIRE_SPIN | Redemoinho de Fogo |
| FISSURE | Fissura |
| FLAIL | Debater |
| FLAME_WHEEL | Roda de Fogo |
| FOCUS_ENERGY | Focar Energia |
| FORESIGHT | Previsão |
| FURY_ATTACK | Ataque de Fúria |
| FURY_SWIPES | Golpes de Fúria |
| FUTURE_SIGHT | Visão do Futuro |
| GIGA_DRAIN | Gigadreno |
| GRASS_WHISTLE | Apito de Grama |
| GRUDGE | Rancor |
| GUST | Lufada de Vento |
| HAZE | Névoa Negra |
| HEAL_BELL | Sino de Cura |
| HEAT_WAVE | Onda de Calor |
| HELPING_HAND | Mão Amiga |
| HI_JUMP_KICK | Super Chute Pulo |
| HORN_DRILL | Chifre Broca |
| HOWL | Uivo |
| HYDRO_PUMP | Hidrobomba |
| HYPNOSIS | Hipnose |
| ICE_BALL | Bola de Gelo |
| ICE_PUNCH | Soco de Gelo |
| ICICLE_SPEAR | Lança de Gelo |
| IMPRISON | Aprisionar |
| INGRAIN | Enraizar |
| KARATE_CHOP | Golpe de Karatê |
| KNOCK_OFF | Derrubar |
| LEECH_LIFE | Suga-Vida |
| LEECH_SEED | Semente Sanguessuga |
| LICK | Lambida |
| LIGHT_SCREEN | Tela de Luz |
| MACH_PUNCH | Soco Rápido |
| MAGICAL_LEAF | Folha Mágica |
| MAGNITUDE | Magnitude |
| MEAN_LOOK | Olhar Malvado |
| MEDITATE | Meditar |
| MEGA_DRAIN | Megadreno |
| MEGA_PUNCH | Megassoco |
| METAL_CLAW | Garra de Metal |
| METRONOME | Metrônomo |
| MIMIC | Mímica |
| MIND_READER | Leitor de Mentes |
| MIRROR_COAT | Manto Espelho |
| MIRROR_MOVE | Movimento Espelho |
| MIST | Neblina |
| MOONLIGHT | Luz do Luar |
| MUD_SPORT | Esporte de Lama |
| NATURE_POWER | Poder da Natureza |
| OCTAZOOKA | Octazuca |
| OUTRAGE | Ultraje |
| PAIN_SPLIT | Dividir Dor |
| PERISH_SONG | Canto Mortal |
| PETAL_DANCE | Dança das Pétalas |
| POISON_FANG | Presa Venenosa |
| PRESENT | Presente |
| PSYBEAM | Feixe Psíquico |
| PSYCHIC | Psíquico |
| PSYCH_UP | Autossugestão |
| PSYWAVE | Onda Psíquica |
| PURSUIT | Perseguição |
| QUICK_ATTACK | Ataque Rápido |
| RAPID_SPIN | Giro Rápido |
| RAZOR_LEAF | Folha Navalha |
| RAZOR_WIND | Vento Cortante |
| REFLECT | Refletir |
| REFRESH | Refrescar |
| REVENGE | Vingança |
| REVERSAL | Reversão |
| ROCK_SLIDE | Deslizamento de Rochas |
| ROLE_PLAY | Interpretação |
| ROLLING_KICK | Chute Giratório |
| SAFEGUARD | Salvaguarda |
| SCARY_FACE | Cara Assustadora |
| SCREECH | Guincho |
| SHADOW_PUNCH | Soco das Sombras |
| SIGNAL_BEAM | Raio Sinalizador |
| SILVER_WIND | Vento Prateado |
| SKULL_BASH | Quebra-Crânio |
| SKY_ATTACK | Ataque do Céu |
| SLAM | Batida |
| SLEEP_TALK | Falar Dormindo |
| SMELLING_SALT | Sal de Cheiro |
| SNORE | Ronco |
| SPIKES | Espinhos |
| SPITE | Rancor Sombrio |
| SPLASH | Borrifada |
| STEEL_WING | Asa de Aço |
| STOMP | Pisotear |
| SUBSTITUTE | Substituto |
| SUPERSONIC | Supersônico |
| SWAGGER | Valentia |
| SWEET_SCENT | Doce Aroma |
| SWORDS_DANCE | Dança das Espadas |
| SYNTHESIS | Fotossíntese |
| TAKE_DOWN | Investida Brusca |
| THRASH | Espancar |
| THUNDER_PUNCH | Soco Trovoada |
| TICKLE | Cócegas |
| TRICK | Truque |
| TRI_ATTACK | Tri-Ataque |
| UPROAR | Alvoroço |
| WATER_SPORT | Esporte Aquático |
| WHIRLWIND | Redemoinho |
| WILL_O_WISP | Fogo-Fátuo |
| WISH | Desejo |
| YAWN | Bocejo |

**Ressalva de código (não de tradução):** `GUST` está escrito no código como
`' lufada de Vento'.trim().replace(/^l/, 'L')` — o resultado exibido é “Lufada de Vento”,
mas a forma é frágil. Na unificação do glossário, trocar pela string direta
`'Lufada de Vento'`.

## 8. Itens de criação e Pokébolas — em uso

Fonte: `BREEDING_ITEMS` e `POKE_BALLS`, `src/breeding.js` (linhas 664–775).

| id | PT-BR | Uso |
| --- | --- | --- |
| none | Nenhum item | PokeCriação |
| everstone | Pedra Eterna | Transmite a Natureza do portador |
| destiny-knot | Laço do Destino | 3 → 5 IVs herdados (6ª Geração+) |
| power-weight | Peso Poderoso | Garante herança do IV de HP |
| power-bracer | Braçadeira Poderosa | Garante herança do IV de Ataque |
| power-belt | Cinto Poderoso | Garante herança do IV de Defesa |
| power-lens | Lente Poderosa | Garante herança do IV de Atq. Esp. |
| power-band | Faixa Poderosa | Garante herança do IV de Def. Esp. |
| power-anklet | Tornozeleira Poderosa | Garante herança do IV de Velocidade |
| poke-ball | Pokébola | — |
| great-ball | Grande Bola | — |
| ultra-ball | Ultra Bola | — |
| safari-ball | Bola Safari | — |
| master-ball | Bola Mestre | Não herdável |

## 9. Termos novos / pendentes — “a informar” (não traduzir por conta própria)

Estes termos vão aparecer a partir da Fase 1 e **não têm tradução consagrada registrada
no app**. Até decisão do Filipe, manter em inglês na interface e no dado.

| Termo (inglês) | Onde vai aparecer | Status |
| --- | --- | --- |
| Hidden Ability | Ficha do Pokémon (habilidades) | **a informar** — o site oficial não a listou na página de Chikorita lida; fonte a decidir |
| Regional form / regional variant | Ficha / listagem (formas de Alola, Galar, Hisui, Paldea) | **a informar** — depende da decisão “registro próprio ou variação na mesma ficha” |
| Mega Evolution | Ficha (se entrar no escopo) | **a informar** — fora do escopo da v2.0 até decisão |
| Gigantamax | Ficha (se entrar no escopo) | **a informar** — fora do escopo da v2.0 até decisão |
| Terastal / Tera Type | Ficha (Paldea) | **a informar** — fora do escopo da v2.0 até decisão |
| Paradox Pokémon | Ficha (Paldea) | **a informar** |
| Shiny | Ficha / PokeCriação | **a informar** — verificar o termo já usado no app antes de fixar no glossário |
| Egg cycles / passos de eclosão | PokeCriação | Em uso parcial (`eggCycles` é número; o rótulo de exibição precisa ser conferido no `BreedingSimulator.jsx` antes de fixar) |
| Category (ex.: Seed, Leaf) | Ficha | **a informar** — o site BR mantém em inglês; decisão: incluir o campo ou não |
| IV / EV / DV | Montador, PokeCriação, ferramentas de batalha | Em uso como sigla; **não** traduzir as siglas |
| STAB | Montador, ferramentas de batalha | Em uso como sigla; **não** traduzir |
| Nuzlocke | Perfil do treinador | Em uso como nome próprio; **não** traduzir |

## 10. Gerações / regiões (rótulos de exibição) — em uso na PokeCriação

Fonte: `GENERATIONS`, `src/breeding.js` (linhas 226–606). São as regras de criação por
geração, não a lista de regiões da Pokédex — reaproveitar os rótulos onde fizer sentido,
sem misturar os dois conceitos.

| id | Rótulo PT-BR |
| --- | --- |
| gen3-frlg | 3ª Geração · Kanto (Padrão) |
| gen3-emerald | 3ª Geração · Hoenn (Esmeralda) |
| gen2 | 2ª Geração · Johto Clássico |
| gen4-dppt | 4ª Geração · Sinnoh |
| gen4-hgss | 4ª Geração · Johto |
| gen5-bw | 5ª Geração · Unova I |
| gen5-b2w2 | 5ª Geração · Unova II |
| gen6 | 6ª Geração · Kalos e Hoenn |
| gen7 | 7ª Geração · Alola |
| gen8 | 8ª Geração · Galar e Sinnoh |
| gen9 | 9ª Geração · Paldea |

## 11. Regras do glossário (para a Fase 0 e os lotes)

1. **Uma só fonte por tabela.** Unificar `STAT_LABELS_PT` (PokeCriação) e `STAT_LABELS`
   (montador), e as duas tabelas `NATURES` — hoje divergem (§2 e §3).
2. **Fallback em inglês.** `translateAbility` / `translateEggMove` já devolvem o termo em
   inglês quando não há tradução; manter esse comportamento para termos novos até
   entrarem aqui.
3. **Nada de tradução literal.** Português natural; sem palavra consagrada, fica em inglês
   e entra no §9.
4. **Toda tradução nova entra aqui antes do lote** — tipos e habilidades que só aparecem
   a partir da 5ª geração, por exemplo, entram no glossário antes da Fase 4 (Unova).
5. **Nomes de Pokémon sempre em inglês** no dado e na exibição.
