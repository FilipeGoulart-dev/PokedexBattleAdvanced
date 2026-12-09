import markdown from './pba_localizacoes_pokemon.md?raw';
import catalogue from './pokemon.json';
import { parseLocationsMarkdown } from '../parseLocationsMarkdown.js';
import { withCoopLocations } from '../coopLocations.js';

// Preserve the Wiki dataset and add the separately attributed Coop records.
export default withCoopLocations(
  parseLocationsMarkdown(
    markdown,
    catalogue.filter((p) => p.id <= 151),
  ),
);
