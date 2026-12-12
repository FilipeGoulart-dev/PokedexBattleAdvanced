import { memo } from 'react';
import { pokemon } from '../pokedex.js';
import { pad } from '../lib.js';

// Mesma numeração nos seletores e nas sugestões de texto livre (datalist).
export default memo(function PokemonOptions({ names = false, exclude = [] }) {
  return pokemon
    .filter((p) => !exclude.includes(p.id))
    .map((p) => (
      <option key={p.id} value={names ? p.name : p.id}>
        #{pad(p.id)} {p.name}
      </option>
    ));
});
