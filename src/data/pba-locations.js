import markdown from './pba_localizacoes_pokemon.md?raw';
import { pokemon } from '../pokedex.js';
import { parseLocationsMarkdown } from '../parseLocationsMarkdown.js';
import { withCoopLocations } from '../coopLocations.js';

// Só as seções presentes no Markdown fornecem registros da Wiki. Os dados
// do mod Coop mantêm sua própria identificação e suas estimativas.
export default withCoopLocations(parseLocationsMarkdown(markdown, pokemon));
