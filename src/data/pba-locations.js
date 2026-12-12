import gameLocations from './game-locations.json' with { type: 'json' };

// Fonte única de encontros usada pela Pokédex (PokemonLocations) e pelo mapa (WorldMap).\n// A lista do mapa acompanha automaticamente os mesmos locais, níveis e horários da Pokédex.
export default gameLocations;
