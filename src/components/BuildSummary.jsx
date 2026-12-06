import { Dumbbell, Leaf, Swords } from 'lucide-react';
import TypeBadge from '../TypeBadge.jsx';
import { typeColors } from '../lib';
import { STAT_KEYS, STAT_LABELS, STAT_SHORT, statsAt } from '../teamBuilder.js';

/** Bloco compacto: papel, natureza, EVs e atributos finais (Nv. 50 e 100). */
export function BuildStats({ p, build, compact = false }) {
  const lv50 = statsAt(p, build, 50);
  const lv100 = statsAt(p, build, 100);
  return (
    <table className={`build-stats ${compact ? 'compact' : ''}`}>
      <thead>
        <tr>
          <th>Atributo</th>
          <th>Base</th>
          <th>EVs</th>
          <th>Nv. 50</th>
          <th>Nv. 100</th>
        </tr>
      </thead>
      <tbody>
        {STAT_KEYS.map((key) => {
          const up = build.nature.up === key;
          const down = build.nature.down === key;
          return (
            <tr key={key} className={build.evs[key] >= 128 ? 'is-focus' : ''}>
              <th scope="row">
                {compact ? STAT_SHORT[key] : STAT_LABELS[key]}
                {up && (
                  <span className="nature-up" title="Natureza aumenta 10%">
                    ▲
                  </span>
                )}
                {down && (
                  <span className="nature-down" title="Natureza reduz 10%">
                    ▼
                  </span>
                )}
              </th>
              <td>{p.stats[key]}</td>
              <td>
                <span className="ev-bar" aria-hidden="true">
                  <i
                    style={{
                      width: `${(build.evs[key] / 252) * 100}%`,
                      background: typeColors[p.types[0]],
                    }}
                  />
                </span>
                <span className="ev-value">{build.evs[key] || '—'}</span>
              </td>
              <td>{lv50[key]}</td>
              <td>{lv100[key]}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function MoveChips({ moves }) {
  if (!moves.length) return null;
  return (
    <ul className="suggested-moves">
      {moves.map((move) => (
        <li key={move.key} title={move.reason}>
          <TypeBadge type={move.type} />
          <span>
            <strong>{move.name}</strong>
            <small>
              {move.category}
              {move.power > 1 ? ` · ${move.power}` : ''} · {move.source}
            </small>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function BuildSummary({ p, build, moves = [], children }) {
  return (
    <section className="build-summary" aria-label={`Build recomendada para ${p.name}`}>
      <div className="build-headline">
        <span className="build-role">
          <Swords size={14} /> {build.role.label}
        </span>
        <span className="build-nature" title={build.nature.effect}>
          <Leaf size={14} /> Natureza {build.nature.name}
          <small>{build.nature.effect}</small>
        </span>
        <span className="build-focus">
          <Dumbbell size={14} /> EVs:{' '}
          {STAT_KEYS.filter((k) => build.evs[k])
            .map((k) => `${build.evs[k]} ${STAT_SHORT[k]}`)
            .join(' / ')}
        </span>
      </div>
      <p className="build-role-summary">{build.role.summary}</p>
      <BuildStats p={p} build={build} />
      {moves.length > 0 && (
        <>
          <h4 className="build-subtitle">Golpes sugeridos</h4>
          <MoveChips moves={moves} />
        </>
      )}
      <ul className="build-reasons">
        {[...build.reasons, ...build.notes].map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      {children}
    </section>
  );
}
