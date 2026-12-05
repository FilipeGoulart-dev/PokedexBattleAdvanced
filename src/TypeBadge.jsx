import { Leaf, Flame, Droplets, Zap, Footprints, Sparkles, Target, Shield } from 'lucide-react';
import { typeNames, typeColors } from './lib.js';

export default function TypeBadge({ type }) {
  const Icon =
    {
      Grass: Leaf,
      Fire: Flame,
      Water: Droplets,
      Electric: Zap,
      Flying: Footprints,
      Poison: Sparkles,
      Normal: Target,
      Rock: Shield,
    }[type] || Sparkles;
  return (
    <span
      className={`type-badge type-${type ? type.toLowerCase() : 'unknown'}`}
      style={{ '--type-color': typeColors[type] || '#8b9490' }}
    >
      <Icon size={12} />
      {typeNames[type] || 'Não informado'}
    </span>
  );
}
