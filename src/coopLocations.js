// Encontro informado para o mod. A chance é uma estimativa baseada em Machop
// no mesmo andar, não um dado confirmado do mod; nível e horário são desconhecidos.
export const coopSpecies = {
  443: {
    name: 'Gible',
    status: 'coop',
    encounters: [
      {
        location: 'Túnel de rocha B1F',
        min: null,
        max: null,
        chance: 16.67,
        period: null,
        estimated: true,
      },
    ],
  },
  444: { name: 'Gabite', status: 'coop', encounters: [] },
  445: { name: 'Garchomp', status: 'coop', encounters: [] },
};

export function withCoopLocations(wiki) {
  return { ...wiki, species: { ...wiki.species, ...coopSpecies } };
}
