import { ArrowRight } from 'lucide-react';
import BuildSummary from './BuildSummary.jsx';
import { recommendBuild, suggestMoves } from '../teamBuilder.js';
import { learnableMoves } from '../learnsets.js';
import { moveCatalogue } from '../moveCatalogue.js';

/** Aba "Melhor build" da ficha (carregada sob demanda junto com os golpes). */
export default function PokemonBuildTab({ p, onOpenTeam }) {
  const build = recommendBuild(p);
  return (
    <BuildSummary
      p={p}
      build={build}
      moves={suggestMoves(p, build, learnableMoves(p.id, moveCatalogue))}
    >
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
