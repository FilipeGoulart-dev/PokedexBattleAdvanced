import { useState } from 'react';
import { localSprite, pokemonSprite, useSpriteFallback } from '../pokemonSprites.js';

// Miniaturas estáticas das ferramentas. Prioriza os PNGs já disponíveis offline;
// para as outras espécies, usa as mesmas fontes estáticas da Pokédex.
export default function PokemonSprite({ id, alt = '', fallback, ...props }) {
  const [unavailable, setUnavailable] = useState(null);
  if (fallback && unavailable === id) return fallback;
  return (
    <img
      key={id}
      src={localSprite(id) || pokemonSprite(id, true)}
      alt={alt}
      onError={(event) => {
        if (!useSpriteFallback(event, id, true) && fallback) setUnavailable(id);
      }}
      {...props}
    />
  );
}
