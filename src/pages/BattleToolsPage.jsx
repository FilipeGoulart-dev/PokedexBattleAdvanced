import { useState } from 'react';
import { Calculator, Scale, Zap, Info, ArrowLeftRight, Gauge, Swords } from 'lucide-react';
import catalogue from '../data/pokemon.json';
import { BASE } from '../assetPath.js';
import { typeNames, typeColors, pad } from '../lib';
import { TYPES, attackMultiplier } from '../typeChart';
import TypeBadge from '../TypeBadge.jsx';
import { STAT_KEYS, STAT_LABELS, effectivePower, recommendBuild, statsAt } from '../teamBuilder.js';
import { learnableMoves } from '../learnsets.js';
import { moveCatalogue } from '../moveCatalogue.js';
import {
  attackProfile,
  effectivenessLabel,
  estimateDamage,
  koLabel,
  speedComparison,
} from '../battleTools.js';

// Ferramentas usam regras de Kanto/Coop, não dados nacionais não verificados.
const pokemon = catalogue.filter((p) => !p.referenceOnly);

const byId = Object.fromEntries(pokemon.map((p) => [p.id, p]));
const total = (p) => STAT_KEYS.reduce((sum, key) => sum + p.stats[key], 0);
const multiplierText = (m) => `×${String(m).replace('.', ',')}`;

function PokemonSelect({ value, onChange, label }) {
  return (
    <label className="tool-select">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label={label}>
        {pokemon.map((p) => (
          <option key={p.id} value={p.id}>
            #{pad(p.id)} {p.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function TypeSelect({ value, onChange, label, allowNone = false }) {
  return (
    <label className="tool-select">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
        {allowNone && <option value="">Nenhum</option>}
        {TYPES.map((t) => (
          <option key={t} value={t}>
            {typeNames[t]}
          </option>
        ))}
      </select>
    </label>
  );
}

function TypeCalculator() {
  const [attack, setAttack] = useState('Electric');
  const [mode, setMode] = useState('pokemon');
  const [defenderId, setDefenderId] = useState(130);
  const [typeA, setTypeA] = useState('Water');
  const [typeB, setTypeB] = useState('Flying');
  const defenderTypes =
    mode === 'pokemon'
      ? byId[defenderId].types
      : [typeA, typeB].filter(Boolean).filter((t, i, a) => a.indexOf(t) === i);
  const m = attackMultiplier(attack, defenderTypes);
  const label = effectivenessLabel(m);
  const profile = attackProfile(attack);
  return (
    <div className="tool-panel">
      <div className="tool-controls">
        <TypeSelect label="Tipo do golpe" value={attack} onChange={setAttack} />
        <div className="segmented" role="radiogroup" aria-label="Defensor">
          <button
            className={mode === 'pokemon' ? 'active' : ''}
            aria-pressed={mode === 'pokemon'}
            onClick={() => setMode('pokemon')}
          >
            Pokémon
          </button>
          <button
            className={mode === 'types' ? 'active' : ''}
            aria-pressed={mode === 'types'}
            onClick={() => setMode('types')}
          >
            Tipos
          </button>
        </div>
        {mode === 'pokemon' ? (
          <PokemonSelect label="Pokémon defensor" value={defenderId} onChange={setDefenderId} />
        ) : (
          <>
            <TypeSelect label="Tipo 1" value={typeA} onChange={setTypeA} />
            <TypeSelect label="Tipo 2" value={typeB} onChange={setTypeB} allowNone />
          </>
        )}
      </div>
      <div className={`type-result tone-${label.tone}`} role="status" aria-live="polite">
        <div className="type-result-side">
          <TypeBadge type={attack} />
          <small>golpe</small>
        </div>
        <div className="type-result-center">
          <strong>{multiplierText(m)}</strong>
          <span>{label.text}</span>
        </div>
        <div className="type-result-side">
          {mode === 'pokemon' && (
            <img src={`${BASE}sprites/${defenderId}.png`} alt={byId[defenderId].name} />
          )}
          <span className="type-row">
            {defenderTypes.map((t) => (
              <TypeBadge key={t} type={t} />
            ))}
          </span>
        </div>
      </div>
      <div className="attack-profile">
        <h3>Golpes de {typeNames[attack]} contra cada tipo</h3>
        <div className="profile-row">
          <span className="profile-label super">Super efetivo ×2</span>
          <div className="type-row wrap">
            {profile.super.length ? profile.super.map((t) => <TypeBadge key={t} type={t} />) : '—'}
          </div>
        </div>
        <div className="profile-row">
          <span className="profile-label weak">Pouco efetivo ×½</span>
          <div className="type-row wrap">
            {profile.weak.length ? profile.weak.map((t) => <TypeBadge key={t} type={t} />) : '—'}
          </div>
        </div>
        <div className="profile-row">
          <span className="profile-label immune">Não afeta ×0</span>
          <div className="type-row wrap">
            {profile.immune.length
              ? profile.immune.map((t) => <TypeBadge key={t} type={t} />)
              : '—'}
          </div>
        </div>
      </div>
      <details className="full-type-chart">
        <summary>Ver tabela completa de tipos (Geração III)</summary>
        <div className="matrix-wrap">
          <table className="type-matrix chart">
            <caption className="sr-only">Linhas: tipo do golpe. Colunas: tipo do defensor.</caption>
            <thead>
              <tr>
                <th scope="col">Atq. \ Def.</th>
                {TYPES.map((t) => (
                  <th scope="col" key={t} title={typeNames[t]}>
                    <span className="chart-type" style={{ background: typeColors[t] }}>
                      {typeNames[t].slice(0, 3)}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TYPES.map((atk) => (
                <tr key={atk}>
                  <th scope="row">
                    <span className="chart-type" style={{ background: typeColors[atk] }}>
                      {typeNames[atk].slice(0, 3)}
                    </span>
                  </th>
                  {TYPES.map((def) => {
                    const value = attackMultiplier(atk, [def]);
                    return (
                      <td
                        key={def}
                        className={`mult mult-${String(value).replace('.', '_')}`}
                        title={`${typeNames[atk]} → ${typeNames[def]}: ×${value}`}
                      >
                        {value === 1 ? '' : value === 0.5 ? '½' : value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

function DamageBlock({ attacker, defender, level, title }) {
  const attackerBuild = recommendBuild(attacker);
  const defenderBuild = recommendBuild(defender);
  // Ordena pelo dano real estimado (categoria da Geração III e atributos da build),
  // ponderado por precisão e desvantagens (recarga, carga, Focus Punch...).
  const expected = (m) =>
    (estimateDamage({ attacker, defender, move: m, level, attackerBuild, defenderBuild })?.max ||
      0) *
    (effectivePower(m) / m.power);
  const moves = learnableMoves(attacker.id, moveCatalogue)
    .filter((m) => m.category !== 'Status' && m.power > 1)
    .map((m) => ({ ...m, expected: expected(m) }))
    .sort((a, b) => b.expected - a.expected);
  const [moveKey, setMoveKey] = useState(null);
  const move = moves.find((m) => m.key === moveKey) || moves[0];
  if (!moves.length)
    return (
      <div className="damage-block">
        <h4>{title}</h4>
        <p className="muted">Golpes de {attacker.name} não documentados (mod Coop).</p>
      </div>
    );
  const result = estimateDamage({
    attacker,
    defender,
    move,
    level,
    attackerBuild,
    defenderBuild,
  });
  const label = effectivenessLabel(result.effectiveness);
  return (
    <div className="damage-block">
      <h4>{title}</h4>
      <label className="tool-select">
        <span>Golpe de {attacker.name}</span>
        <select
          value={move.key}
          onChange={(e) => setMoveKey(e.target.value)}
          aria-label={`Golpe de ${attacker.name}`}
        >
          {moves.map((m) => (
            <option key={m.key} value={m.key}>
              {m.name} · {typeNames[m.type]} · {m.power}
            </option>
          ))}
        </select>
      </label>
      <div className={`damage-result tone-${label.tone}`}>
        <strong>
          {result.minPercent.toLocaleString('pt-BR')}% – {result.maxPercent.toLocaleString('pt-BR')}
          %
        </strong>
        <span>
          {result.min}–{result.max} de {result.hp} HP · {label.text}
          {result.stab ? ' · STAB' : ''}
        </span>
        <span className="damage-bar" aria-hidden="true">
          <i style={{ width: `${Math.min(100, result.maxPercent)}%` }} />
          <b style={{ width: `${Math.min(100, result.minPercent)}%` }} />
        </span>
        <em>{koLabel(result)}</em>
      </div>
    </div>
  );
}

function Comparator() {
  const [aId, setA] = useState(6);
  const [bId, setB] = useState(9);
  const [level, setLevel] = useState(50);
  const a = byId[aId],
    b = byId[bId];
  const buildA = recommendBuild(a),
    buildB = recommendBuild(b);
  const statsA = statsAt(a, buildA, level),
    statsB = statsAt(b, buildB, level);
  const speed = speedComparison(statsA.Speed, statsB.Speed);
  const bestVs = (atk, def) => Math.max(...atk.types.map((t) => attackMultiplier(t, def.types)));
  return (
    <div className="tool-panel">
      <div className="tool-controls">
        <PokemonSelect label="Pokémon A" value={aId} onChange={setA} />
        <button
          className="icon-button swap-button"
          aria-label="Trocar Pokémon A e B"
          onClick={() => {
            setA(bId);
            setB(aId);
          }}
        >
          <ArrowLeftRight size={17} />
        </button>
        <PokemonSelect label="Pokémon B" value={bId} onChange={setB} />
        <label className="tool-select narrow">
          <span>Nível</span>
          <select
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            aria-label="Nível da comparação"
          >
            {[25, 50, 75, 100].map((l) => (
              <option key={l} value={l}>
                Nv. {l}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="compare-heads">
        {[
          [a, buildA],
          [b, buildB],
        ].map(([p, build], i) => (
          <article key={i} style={{ '--poke-color': typeColors[p.types[0]] }}>
            <img src={`${BASE}sprites/${p.id}.png`} alt={p.name} />
            <div>
              <strong>{p.name}</strong>
              <span className="type-row">
                {p.types.map((t) => (
                  <TypeBadge key={t} type={t} />
                ))}
              </span>
              <small>
                {build.role.label} · {build.nature.name}
              </small>
            </div>
          </article>
        ))}
      </div>
      <table className="compare-table">
        <thead>
          <tr>
            <th>{a.name}</th>
            <th>Atributo base</th>
            <th>{b.name}</th>
          </tr>
        </thead>
        <tbody>
          {STAT_KEYS.map((key) => {
            const va = a.stats[key],
              vb = b.stats[key];
            return (
              <tr key={key}>
                <td className={va > vb ? 'wins' : ''}>
                  <span className="compare-bar left">
                    <i
                      style={{ width: `${(va / 255) * 100}%`, background: typeColors[a.types[0]] }}
                    />
                  </span>
                  <b>{va}</b>
                </td>
                <th scope="row">{STAT_LABELS[key]}</th>
                <td className={vb > va ? 'wins' : ''}>
                  <b>{vb}</b>
                  <span className="compare-bar">
                    <i
                      style={{ width: `${(vb / 255) * 100}%`, background: typeColors[b.types[0]] }}
                    />
                  </span>
                </td>
              </tr>
            );
          })}
          <tr className="compare-total">
            <td className={total(a) > total(b) ? 'wins' : ''}>
              <b>{total(a)}</b>
            </td>
            <th scope="row">Total</th>
            <td className={total(b) > total(a) ? 'wins' : ''}>
              <b>{total(b)}</b>
            </td>
          </tr>
        </tbody>
      </table>
      <div className="compare-insights">
        <article>
          <Gauge size={18} />
          <p>
            Com a build sugerida no Nv. {level}, {a.name} tem <strong>{statsA.Speed}</strong> de
            Velocidade e {b.name} tem <strong>{statsB.Speed}</strong>.{' '}
            {speed === 'tie'
              ? 'Empate: quem age primeiro é sorteado.'
              : `${speed === 'first' ? a.name : b.name} age primeiro.`}
          </p>
        </article>
        <article>
          <Zap size={18} />
          <p>
            Melhor golpe do mesmo tipo: {a.name} causa{' '}
            <strong>{multiplierText(bestVs(a, b))}</strong> em {b.name}; {b.name} causa{' '}
            <strong>{multiplierText(bestVs(b, a))}</strong> em {a.name}.
          </p>
        </article>
      </div>
      <div className="damage-grid">
        <DamageBlock
          key={`${aId}-${bId}`}
          attacker={a}
          defender={b}
          level={level}
          title={`${a.name} ataca ${b.name}`}
        />
        <DamageBlock
          key={`${bId}-${aId}`}
          attacker={b}
          defender={a}
          level={level}
          title={`${b.name} ataca ${a.name}`}
        />
      </div>
      <p className="fine-print">
        Estimativa com a fórmula da Geração III, builds sugeridas (IV 31), sem críticos, clima,
        itens, habilidades ou mudanças de atributo. Faixa de dano: variação aleatória de 85% a 100%.
      </p>
    </div>
  );
}

export default function BattleToolsPage() {
  const [tab, setTab] = useState('types');
  return (
    <section className="tools-page">
      <div className="page-title">
        <div>
          <div className="eyebrow">DECIDA NO CALOR DA BATALHA</div>
          <h1>Ferramentas de batalha.</h1>
          <p>Calcule vantagens de tipo, compare Pokémon e estime o dano antes de atacar.</p>
        </div>
        <span className="reference-chip">
          <Calculator size={14} /> Fórmulas da Geração III
        </span>
      </div>
      <div className="team-tabs" role="tablist" aria-label="Ferramentas">
        <button
          role="tab"
          aria-selected={tab === 'types'}
          className={tab === 'types' ? 'active' : ''}
          onClick={() => setTab('types')}
        >
          <Swords size={15} /> Calculadora de tipos
        </button>
        <button
          role="tab"
          aria-selected={tab === 'compare'}
          className={tab === 'compare' ? 'active' : ''}
          onClick={() => setTab('compare')}
        >
          <Scale size={15} /> Comparar e calcular dano
        </button>
      </div>
      {tab === 'types' ? <TypeCalculator /> : <Comparator />}
      <p className="source-note">
        <Info size={14} />
        Tabela de tipos da Geração III (FireRed/LeafGreen), com Aço e Sombrio. Habilidades como
        Levitate não são consideradas.
      </p>
    </section>
  );
}
