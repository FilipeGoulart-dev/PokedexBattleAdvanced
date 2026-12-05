import markdown from './pba_localizacoes_pokemon.md?raw';
import catalogue from './pokemon.json';
import { parseLocationsMarkdown } from '../parseLocationsMarkdown.js';

// The supplied Markdown is the only location dataset; edits are picked up by Vite.
export default parseLocationsMarkdown(markdown, catalogue);
