import TypeBadge from '../TypeBadge.jsx';
import { BASE } from '../assetPath.js';
import { typeColors, pad } from '../lib';
import { Heart, ArrowUpRight, Check } from 'lucide-react';

export default function PokemonCard({ p, favorite, caught, onFavorite, onOpen, list, still }) {
  return (
    <article
      className={`pokemon-card ${list ? 'list-card' : ''} card-${p.types[0].toLowerCase()}`}
      style={{ '--poke-color': typeColors[p.types[0]] }}
    >
      <button className="card-open" aria-label={`Ver detalhes de ${p.name}`} onClick={onOpen}>
        <div className="card-top">
          <span className="dex-number">Nº {pad(p.id)}</span>
          {caught && (
            <span className="caught-indicator">
              <Check size={12} /> Capturado
            </span>
          )}
        </div>
        <div className="pokemon-stage">
          <div className="stage-orbit" />
          <img
            src={still ? `${BASE}sprites/${p.id}.png` : `${BASE}pokemon/${p.id}.gif`}
            alt={p.name}
            loading="lazy"
          />
        </div>
        <div className="card-bottom">
          <div>
            <h3>{p.name}</h3>
            <div className="type-row">
              {p.types.map((t) => (
                <TypeBadge key={t} type={t} />
              ))}
            </div>
          </div>
          <span className="card-arrow">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </button>
      <button
        className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
        onClick={onFavorite}
        aria-label={`${favorite ? 'Remover' : 'Adicionar'} ${p.name} ${favorite ? 'dos' : 'aos'} favoritos`}
        aria-pressed={favorite}
      >
        <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
      </button>
    </article>
  );
}
