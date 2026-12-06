import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Flame,
  Droplets,
  Leaf,
  Sparkles,
  Zap,
} from 'lucide-react';
import { BASE } from './assetPath.js';
import { pad } from './lib.js';

// Local official artwork, in the requested order; the caption and number follow the artwork.
export const heroPokemon = [
  { id: 6, name: 'Charizard', caption: 'O céu é só o começo.', icon: Flame },
  { id: 9, name: 'Blastoise', caption: 'Força em cada onda.', icon: Droplets },
  { id: 3, name: 'Venusaur', caption: 'A natureza em sua força.', icon: Leaf },
  { id: 94, name: 'Gengar', caption: 'Um mistério nas sombras.', icon: Sparkles },
  { id: 149, name: 'Dragonite', caption: 'Um gigante de coração gentil.', icon: Sparkles },
  { id: 144, name: 'Articuno', caption: 'A beleza das asas de gelo.', icon: Sparkles },
  { id: 145, name: 'Zapdos', caption: 'A energia dos céus.', icon: Zap },
  { id: 146, name: 'Moltres', caption: 'Asas que brilham em chamas.', icon: Flame },
  { id: 151, name: 'Mew', caption: 'Uma descoberta extraordinária.', icon: Sparkles },
  { id: 150, name: 'Mewtwo', caption: 'Poder além do imaginável.', icon: Sparkles },
];

export default function HeroPokemon({ reduced, suspended }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [systemReduced, setSystemReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const motionReduced = reduced || systemReduced;
  useEffect(() => {
    if (paused || motionReduced || suspended) return undefined;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % heroPokemon.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, motionReduced, suspended]);

  const current = heroPokemon[index];
  const Icon = current.icon;
  const change = (delta) => {
    setPaused(true);
    setIndex((value) => (value + delta + heroPokemon.length) % heroPokemon.length);
  };
  return (
    <div className={`hero-art${motionReduced ? ' hero-art-reduced' : ''}`}>
      <span className="hero-ring ring-one" />
      <span className="hero-ring ring-two" />
      <span className="hero-ring ring-three" />
      <span className="hero-spark spark-one">✦</span>
      <span className="hero-spark spark-two">✧</span>
      <span className="hero-spark spark-three">+</span>
      <div className="hero-number" aria-hidden="true">
        #{pad(current.id)}
      </div>
      {heroPokemon.map((p, i) => (
        <img
          key={p.id}
          className={`hero-pokemon-image${i === index ? ' is-active' : ''}`}
          src={`${BASE}art/${p.id}.png`}
          alt={i === index ? `Ilustração de ${p.name}` : ''}
          aria-hidden={i !== index}
        />
      ))}
      <div className="hero-pokemon-tag">
        <span className="fire-medallion">
          <Icon size={17} />
        </span>
        <div>
          <strong>{current.name}</strong>
          <span>{current.caption}</span>
        </div>
        <span className="tag-number">Nº {pad(current.id)}</span>
      </div>
      <div className="hero-carousel-controls" role="group" aria-label="Pokémon em destaque">
        <button type="button" onClick={() => change(-1)} aria-label="Pokémon em destaque anterior">
          <ChevronLeft size={14} />
        </button>
        {!motionReduced && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Retomar rotação dos Pokémon' : 'Pausar rotação dos Pokémon'}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
          </button>
        )}
        <button type="button" onClick={() => change(1)} aria-label="Próximo Pokémon em destaque">
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
