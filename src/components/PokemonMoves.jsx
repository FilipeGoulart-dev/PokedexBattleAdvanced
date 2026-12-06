import { useState } from 'react';
import { Info } from 'lucide-react';
import TypeBadge from '../TypeBadge.jsx';
import { learnsetFor, learnsetSource } from '../learnsets.js';
import { moveCatalogue } from '../moveCatalogue.js';

function MoveRow({ move, prefix }) {
  return (
    <tr>
      <td className="learnset-prefix">{prefix}</td>
      <td>
        <strong>{move.name}</strong>
        {move.portugueseName && <small>{move.portugueseName}</small>}
      </td>
      <td>
        <TypeBadge type={move.type} />
      </td>
      <td>{move.category}</td>
      <td>{move.power > 1 ? move.power : '—'}</td>
      <td>{move.accuracy > 0 ? `${move.accuracy}%` : '—'}</td>
    </tr>
  );
}

/** Aba "Golpes" da ficha: golpes por nível e MT/MO de FireRed/LeafGreen. */
export default function PokemonMoves({ p }) {
  const [view, setView] = useState('level');
  const learnset = learnsetFor(p.id, moveCatalogue);
  if (!learnset)
    return (
      <div className="info-note">
        <Info size={17} />
        <p>
          {p.name} foi adicionado pelo mod Coop e não existe em FireRed/LeafGreen. A lista de golpes
          do mod ainda não foi documentada nas fontes deste guia.
        </p>
      </div>
    );
  const rows = view === 'level' ? learnset.levelUp : learnset.machines;
  return (
    <div className="pokemon-moves">
      <div className="segmented learnset-switch" role="tablist" aria-label="Forma de aprender">
        <button
          role="tab"
          aria-selected={view === 'level'}
          className={view === 'level' ? 'active' : ''}
          onClick={() => setView('level')}
        >
          Por nível <span>{learnset.levelUp.length}</span>
        </button>
        <button
          role="tab"
          aria-selected={view === 'machines'}
          className={view === 'machines' ? 'active' : ''}
          onClick={() => setView('machines')}
        >
          MT / MO <span>{learnset.machines.length}</span>
        </button>
      </div>
      <div className="learnset-table-wrap">
        <table className="learnset-table">
          <thead>
            <tr>
              <th>{view === 'level' ? 'Nv.' : 'Máquina'}</th>
              <th>Golpe</th>
              <th>Tipo</th>
              <th>Cat.</th>
              <th>Poder</th>
              <th>Prec.</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((move, i) => (
              <MoveRow
                key={`${move.key}-${i}`}
                move={move}
                prefix={
                  view === 'level' ? (move.level === 1 ? 'Início' : move.level) : move.machine
                }
              />
            ))}
          </tbody>
        </table>
      </div>
      <p className="fine-print">
        Fonte: {learnsetSource.repository.replace('https://github.com/', '')} (FireRed/LeafGreen).
        Golpes da 1ª geração usam nome em português, categoria e poder do catálogo da PBA Wiki;
        Battle Advanced pode ter alterações.
      </p>
    </div>
  );
}
