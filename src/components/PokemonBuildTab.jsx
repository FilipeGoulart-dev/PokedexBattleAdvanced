import { ArrowRight } from 'lucide-react';
import BuildSummary from './BuildSummary.jsx';
import { recommendBuild, suggestMoveSets } from '../teamBuilder.js';
import { learnableMoves } from '../learnsets.js';
import { moveCatalogue } from '../moveCatalogue.js';

/** Aba "Melhor build" da ficha (carregada sob demanda junto com os golpes). */
export default function PokemonBuildTab({ p, onOpenTeam }) {
  if (p.referenceOnly)
    return <p>Não há dados confirmados para recomendar uma build no Pokémon Battle Advanced.</p>;
  const build = recommendBuild(p);
  const { primary, alternate } = suggestMoveSets(p, build, learnableMoves(p.id, moveCatalogue));
  return (
    <BuildSummary p={p} build={build} moves={primary} alternateMoves={alternate}>
      {onOpenTeam && (
        <button className="text-button build-open-team" onClick={onOpenTeam}>
          Abrir no Montador de Equipe <ArrowRight size={15} />
        </button>
      )}
      <p className="fine-print">
        Sugestão automática baseada nos atributos base (padrão competitivo da Geração III: IV 31,
        até 510 EVs). Ajuste ao seu estilo e às regras de Battle Advanced.
      </p>
    </BuildSummary>
  );
}
