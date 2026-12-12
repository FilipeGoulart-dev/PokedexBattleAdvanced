// Pokémon Ultimate Evolved — equipes base extraídas de data/trainers.json.
// IDs são números nacionais; níveis e equipes podem mudar em variantes/rematches.
export const pbaLeaders = [
  {
    id: 'brock', name: 'Brock', city: 'Cidade de Pewter', type: 'Rock', badge: 'Rocha',
    level: '17–19', team: [[74, 17], [37, 18], [95, 19]],
    story: 'É o primeiro líder. Depois da batalha, indica o Ginásio de Cerulean e entrega a Insígnia da Rocha.',
    tip: 'O ginásio inclui dois treinadores antes de Brock. A equipe base registrada é Geodude, Vulpix e Onix.',
    variantNote: 'Há uma equipe alternativa condicionada à flag pue_historia: Geodude, Rhyhorn e Onix.',
  },
  {
    id: 'misty', name: 'Misty', city: 'Cidade de Cerulean', type: 'Water', badge: 'Cascata',
    level: '18–21', team: [[120, 18], [121, 21]],
    story: 'Misty deixa o ginásio para ajudar com um Gyarados descontrolado no Cabo da Rota 25. Após o evento, agradece ao jogador.',
    tip: 'A batalha do ginásio acontece em uma arena com piscina e plataformas; os treinadores do ginásio devem ser vencidos antes.',
  },
  {
    id: 'lt_surge', name: 'Lt. Surge', city: 'Cidade de Vermilion', type: 'Electric', badge: 'Trovão',
    level: '25–28', team: [[100, 26], [25, 25], [26, 28]],
    story: 'Sua fala relaciona o desafio ao confronto do jogador com a Equipe Rocket e avisa que a organização ainda não acabou.',
    tip: 'Equipe registrada: Voltorb, Pikachu e Raichu. O próprio Surge lembra que ataques Elétricos não afetam Pokémon do tipo Terra.',
  },
  {
    id: 'erika', name: 'Erika', city: 'Cidade de Celadon', type: 'Grass', badge: 'Arco-íris',
    level: '32–34', team: [[71, 34], [114, 32], [45, 34]],
    story: 'Erika relata que Pokémon estão desaparecendo de seus jardins e pede que o jogador investigue o esconderijo da Equipe Rocket no Game Corner.',
    tip: 'Equipe registrada: Victreebel, Tangela e Vileplume. Há falas alternativas após a resolução do evento de Ariana.',
    variantNote: 'A variante rh_ariana_beaten muda as falas e remove o pedido pós-batalha.',
  },
  {
    id: 'koga', name: 'Koga', city: 'Cidade de Fuchsia', type: 'Poison', badge: 'Alma',
    level: '39–43', team: [[24, 39], [42, 40], [89, 41], [110, 43]],
    story: 'Koga aparece na Torre Pokémon antes do combate no ginásio. Ele se identifica como general da Equipe Rocket e diz que o encontro na torre foi um teste.',
    tip: 'Equipe registrada: Arbok, Golbat, Muk e Weezing. Koga usa veneno, sono e paredes invisíveis no desafio do ginásio.',
  },
  {
    id: 'sabrina', name: 'Sabrina', city: 'Cidade de Saffron', type: 'Psychic', badge: 'Pântano',
    level: '49–56', team: [[64, 50], [122, 49], [49, 50], [65, 56]],
    story: 'A Sabrina do ginásio é uma projeção. A Equipe Rocket selou a Silph Co. com seus poderes; derrotá-la quebra o selo, e sua verdadeira versão está no prédio.',
    tip: 'Equipe registrada: Kadabra, Mr. Mime, Venomoth e Alakazam.',
  },
  {
    id: 'blaine', name: 'Blaine', city: 'Ilha de Cinnabar', type: 'Fire', badge: 'Vulcão',
    level: '42–47', team: [[126, 42], [78, 42], [59, 47]],
    story: 'Depois da batalha, Blaine revela que a Equipe Rocket quer usar os três pássaros lendários como armas e parte para procurar Mewtwo, nascido na ilha.',
    tip: 'Equipe registrada: Magmar, Rapidash e Arcanine. O diálogo pós-batalha encaminha o jogador à Silph Co.',
  },
  {
    id: 'giovanni', name: 'Giovanni', city: 'Cidade de Viridian', type: 'Ground', badge: 'Terra',
    level: '42–50', team: [[111, 45], [51, 42], [31, 44], [34, 45], [112, 50]],
    story: 'No clímax da Silph Co., Giovanni usa as insígnias dos líderes em um plano envolvendo os três pássaros lendários. Depois, desafia o jogador no Ginásio de Viridian.',
    tip: 'Equipe registrada: Rhyhorn, Dugtrio, Nidoqueen, Nidoking e Rhydon. Ao perder, Giovanni declara o fim da Equipe Rocket.',
  },
];
