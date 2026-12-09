import { useMemo, useState } from 'react';
import {
  Users,
  Plus,
  X,
  Search,
  ShieldAlert,
  ShieldCheck,
  Swords,
  Trophy,
  Sparkles,
  Info,
  MapPin,
  Dumbbell,
  Trash2,
  ArrowUpRight,
  Lightbulb,
} from 'lucide-react';
import catalogue from '../data/pokemon.json';
import locations from '../data/pba-locations.js';
import { leaders, elite } from '../data/guide';
import { BASE } from '../assetPath.js';
import { typeNames, typeColors, pad } from '../lib';
import { TYPES } from '../typeChart';
import TypeBadge from '../TypeBadge.jsx';
import BuildSummary, { SuggestedMovesTabs } from '../components/BuildSummary.jsx';
import {
  MAX_TEAM,
  STAT_LABELS,
  analyzeTeam,
  evTrainingSpots,
  recommendBuild,
  suggestMoveSets,
  suggestTeammates,
  teamVsTrainer,
  trainerReadiness,
} from '../teamBuilder.js';
import { learnableMoves, evYield } from '../learnsets.js';
import { moveCatalogue } from '../moveCatalogue.js';
import { formatChance } from '../locations.js';

// Ferramentas usam regras de Kanto/Coop, não dados nacionais não verificados.
const pokemon = catalogue.filter((p) => !p.referenceOnly);

const byId = Object.fromEntries(pokemon.map((p) => [p.id, p]));
const finalForms = pokemon.filter((p) => !p.evolution?.next?.length);
const kanto = pokemon.filter((p) => p.id <= 151);
const trainers = [...leaders, ...elite];
const multiplierLabel = (m) =>
  m === 0 ? '0' : m === 0.25 ? '¼' : m === 0.5 ? '½' : m === 1 ? '' : `${m}`;

function useMemberData(team) {
  return useMemo(
    () =>
      team
        .map((id) => byId[id])
        .filter(Boolean)
        .map((p) => {
          const build = recommendBuild(p);
          const { primary, alternate } = suggestMoveSets(
            p,
            build,
            learnableMoves(p.id, moveCatalogue),
          );
          return { p, build, moves: primary, alternateMoves: alternate };
        }),
    [team.join(',')],
  );
}

function Picker({ team, onAdd, caught, favorites }) {
  const [query, setQuery] = useState('');
  const [source, setSource] = useState('all');
  const [limit, setLimit] = useState(24);
  const q = query.trim().toLowerCase().replace('#', '');
  const pool =
    source === 'caught'
      ? pokemon.filter((p) => caught.includes(p.id))
      : source === 'favorites'
        ? pokemon.filter((p) => favorites.includes(p.id))
        : source === 'final'
          ? finalForms
          : pokemon;
  const list = pool.filter(
    (p) =>
      !team.includes(p.id) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        pad(p.id).includes(q) ||
        p.types.some((t) => typeNames[t].toLowerCase().includes(q))),
  );
  const full = team.length >= MAX_TEAM;
  return (
    <section className="team-picker" aria-label="Escolher Pokémon para a equipe">
      <div className="team-picker-filters">
        <label className="search-box">
          <Search size={17} />
          <input
            aria-label="Buscar Pokémon para a equipe"
            placeholder="Nome, número ou tipo..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(24);
            }}
          />
          {query && (
            <button aria-label="Limpar busca da equipe" onClick={() => setQuery('')}>
              <X size={14} />
            </button>
          )}
        </label>
        <select
          aria-label="Origem dos Pokémon"
          value={source}
          onChange={(e) => {
            setSource(e.target.value);
            setLimit(24);
          }}
        >
          <option value="all">Todos os Pokémon</option>
          <option value="final">Só formas finais</option>
          <option value="caught">Meus capturados ({caught.length})</option>
          <option value="favorites">Meus favoritos ({favorites.length})</option>
        </select>
      </div>
      {full && (
        <p className="team-full-note">
          <Info size={14} /> Equipe completa. Remova alguém para trocar.
        </p>
      )}
      {list.length ? (
        <div className="team-picker-grid">
          {list.slice(0, limit).map((p) => (
            <button
              key={p.id}
              disabled={full}
              onClick={() => onAdd(p.id)}
              aria-label={`Adicionar ${p.name} à equipe`}
              style={{ '--poke-color': typeColors[p.types[0]] }}
            >
              <img src={`${BASE}sprites/${p.id}.png`} alt="" loading="lazy" />
              <strong>{p.name}</strong>
              <small>Nº {pad(p.id)}</small>
            </button>
          ))}
        </div>
      ) : (
        <p className="empty-inline">
          {source === 'caught' || source === 'favorites'
            ? 'Nenhum Pokémon nesta lista ainda. Marque capturas e favoritos na Pokédex.'
            : 'Nenhum Pokémon encontrado.'}
        </p>
      )}
      {limit < list.length && (
        <button className="secondary-button team-more" onClick={() => setLimit((n) => n + 36)}>
          Mostrar mais <Plus size={15} />
        </button>
      )}
    </section>
  );
}

function DefenseMatrix({ members, analysis }) {
  return (
    <div className="matrix-wrap">
      <table className="type-matrix">
        <caption className="sr-only">Dano recebido por tipo de ataque</caption>
        <thead>
          <tr>
            <th scope="col">Ataque</th>
            {members.map(({ p }) => (
              <th scope="col" key={p.id}>
                <img src={`${BASE}sprites/${p.id}.png`} alt={p.name} title={p.name} />
              </th>
            ))}
            <th scope="col">Fracos</th>
            <th scope="col">Resistem</th>
          </tr>
        </thead>
        <tbody>
          {analysis.defense.map((row) => {
            const danger =
              row.weak.length >= 2 && row.weak.length > row.resist.length + row.immune.length;
            return (
              <tr key={row.type} className={danger ? 'danger-row' : ''}>
                <th scope="row">
                  <TypeBadge type={row.type} />
                </th>
                {members.map(({ p }) => {
                  const m = row.multipliers[p.id];
                  return (
                    <td
                      key={p.id}
                      className={`mult mult-${String(m).replace('.', '_')}`}
                      title={`${p.name} recebe ×${m} de ${typeNames[row.type]}`}
                    >
                      {multiplierLabel(m)}
                    </td>
                  );
                })}
                <td className={row.weak.length >= 2 ? 'count-bad' : ''}>{row.weak.length}</td>
                <td className={row.resist.length + row.immune.length ? 'count-good' : ''}>
                  {row.resist.length + row.immune.length}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function TypeList({ types, empty }) {
  if (!types.length) return <p className="team-ok">{empty}</p>;
  return (
    <div className="type-row wrap">
      {types.map((t) => (
        <TypeBadge key={t} type={t} />
      ))}
    </div>
  );
}

function TrainerMatchups({ members, attackTypes, onPokemon }) {
  const [trainerId, setTrainerId] = useState(trainers[0].id);
  const trainer = trainers.find((t) => t.id === trainerId);
  const enemies = trainer.team.map(([id, level]) => ({ ...byId[id], level }));
  const matchups = teamVsTrainer(
    members.map((m) => m.p),
    enemies,
    attackTypes,
  );
  const readiness = trainerReadiness(matchups);
  return (
    <div className="trainer-matchups">
      <div className="trainer-picker" role="tablist" aria-label="Escolher adversário">
        {trainers.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === trainerId}
            className={t.id === trainerId ? 'active' : ''}
            onClick={() => setTrainerId(t.id)}
            title={t.name}
          >
            <img src={`${BASE}trainers/${t.id}.png`} alt="" />
            <span>{t.name}</span>
          </button>
        ))}
      </div>
      <div className="readiness">
        <div>
          <strong>{readiness}%</strong>
          <span>
            dos Pokémon de {trainer.name} têm uma boa resposta na sua equipe (super efetivo sem ser
            fraco ao adversário).
          </span>
        </div>
        <span className="progress-track" aria-hidden="true">
          <i style={{ width: `${readiness}%` }} />
        </span>
      </div>
      <div className="matchup-cards">
        {matchups.map(({ enemy, best, risky }, i) => (
          <article key={`${enemy.id}-${i}`} className="matchup-card">
            <button className="matchup-enemy" onClick={() => onPokemon(enemy.id)}>
              <img src={`${BASE}sprites/${enemy.id}.png`} alt="" />
              <span>
                <strong>{enemy.name}</strong>
                <small>Nv. {enemy.level}</small>
                <span className="type-row">
                  {enemy.types.map((t) => (
                    <TypeBadge key={t} type={t} />
                  ))}
                </span>
              </span>
            </button>
            <div className="matchup-answers">
              <span className="answers-label good">
                <ShieldCheck size={13} /> Boas respostas
              </span>
              {best.length ? (
                <div className="mini-sprites">
                  {best.map((id) => (
                    <img
                      key={id}
                      src={`${BASE}sprites/${id}.png`}
                      alt={byId[id].name}
                      title={byId[id].name}
                    />
                  ))}
                </div>
              ) : (
                <small className="muted">Nenhuma vantagem clara.</small>
              )}
              {risky.length > 0 && (
                <>
                  <span className="answers-label bad">
                    <ShieldAlert size={13} /> Cuidado
                  </span>
                  <div className="mini-sprites">
                    {risky.map((id) => (
                      <img
                        key={id}
                        src={`${BASE}sprites/${id}.png`}
                        alt={byId[id].name}
                        title={byId[id].name}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="beginner-tip-inline">
        <Sparkles size={15} /> {trainer.tip}
      </p>
    </div>
  );
}

function EvSpots({ build }) {
  return (
    <div className="ev-spots">
      <h4 className="build-subtitle">
        <Dumbbell size={15} /> Onde treinar os EVs
      </h4>
      {build.focus.map((stat) => {
        const spots = evTrainingSpots(stat, {
          pokemon: kanto,
          evYieldFor: evYield,
          encountersFor: (id) => locations.species[id]?.encounters,
        });
        return (
          <div key={stat} className="ev-spot-row">
            <span className="ev-stat">{STAT_LABELS[stat]}</span>
            <ul>
              {spots.map(({ pokemon: p, amount, encounter }) => (
                <li key={p.id}>
                  <img src={`${BASE}sprites/${p.id}.png`} alt="" loading="lazy" />
                  <span>
                    <strong>
                      {p.name} <em>+{amount}</em>
                    </strong>
                    <small>
                      <MapPin size={10} /> {encounter.location} · {formatChance(encounter.chance)}
                    </small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export default function TeamBuilderPage({ team, setTeam, caught, favorites, onPokemon, flash }) {
  const [tab, setTab] = useState('defense');
  const [coverageMode, setCoverageMode] = useState('stab');
  const [openBuild, setOpenBuild] = useState(null);
  const members = useMemberData(team);
  const attackTypes =
    coverageMode === 'moves'
      ? Object.fromEntries(
          members.map(({ p, moves }) => [
            p.id,
            [...new Set(moves.filter((m) => m.category !== 'Status').map((m) => m.type))],
          ]),
        )
      : undefined;
  const analysis = analyzeTeam(
    members.map((m) => m.p),
    attackTypes,
  );
  const suggestionPool =
    caught.length >= 6 ? pokemon.filter((p) => caught.includes(p.id)) : finalForms;
  const suggestions = suggestTeammates(
    members.map((m) => m.p),
    suggestionPool,
    3,
  );
  const add = (id) => {
    if (team.includes(id) || team.length >= MAX_TEAM) return;
    setTeam([...team, id]);
    flash?.(`${byId[id].name} entrou na equipe!`);
  };
  const remove = (id) => setTeam(team.filter((x) => x !== id));
  const shown = openBuild && team.includes(openBuild) ? openBuild : members[0]?.p.id;
  const detailed = members.find((m) => m.p.id === shown);

  return (
    <section className="team-page">
      <div className="page-title">
        <div>
          <div className="eyebrow">MONTE A SUA EQUIPE IDEAL</div>
          <h1>Seis parceiros. Uma estratégia.</h1>
          <p>Cubra fraquezas, amplie a cobertura e veja a melhor build de cada Pokémon.</p>
        </div>
        <span className="reference-chip">
          <Users size={14} /> {team.length} / {MAX_TEAM} na equipe
        </span>
      </div>

      <div className="team-slots" aria-label="Sua equipe">
        {Array.from({ length: MAX_TEAM }, (_, i) => {
          const member = members[i];
          if (!member)
            return (
              <div className="team-slot empty" key={`empty-${i}`}>
                <Plus size={20} />
                <span>Espaço livre</span>
              </div>
            );
          const { p, build } = member;
          return (
            <article
              className={`team-slot ${shown === p.id ? 'active' : ''}`}
              key={p.id}
              style={{ '--poke-color': typeColors[p.types[0]] }}
            >
              <button
                className="team-slot-main"
                onClick={() => setOpenBuild(p.id)}
                aria-label={`Ver build de ${p.name}`}
              >
                <img src={`${BASE}sprites/${p.id}.png`} alt="" />
                <strong>{p.name}</strong>
                <span className="type-row">
                  {p.types.map((t) => (
                    <TypeBadge key={t} type={t} />
                  ))}
                </span>
                <small className="team-slot-role">{build.role.label}</small>
              </button>
              <button
                className="team-slot-remove"
                onClick={() => remove(p.id)}
                aria-label={`Remover ${p.name} da equipe`}
              >
                <X size={14} />
              </button>
            </article>
          );
        })}
      </div>
      {team.length > 0 && (
        <div className="team-toolbar">
          <button
            className="text-button"
            onClick={() => {
              if (window.confirm('Esvaziar a equipe atual?')) setTeam([]);
            }}
          >
            <Trash2 size={14} /> Esvaziar equipe
          </button>
        </div>
      )}

      <div className="team-layout">
        <div className="team-main">
          {!members.length ? (
            <div className="empty-state team-empty">
              <Users size={40} />
              <h3>Comece escolhendo seu primeiro parceiro.</h3>
              <p>
                Use a lista ao lado (ou o botão “Adicionar à equipe” na ficha de qualquer Pokémon).
                A análise aparece assim que a equipe tiver alguém.
              </p>
            </div>
          ) : (
            <>
              <div className="team-summary-cards">
                <article className={analysis.sharedWeaknesses.length ? 'warn' : 'ok'}>
                  <ShieldAlert size={18} />
                  <div>
                    <strong>Fraquezas compartilhadas</strong>
                    <TypeList
                      types={analysis.sharedWeaknesses.map((r) => r.type)}
                      empty="Nenhuma fraqueza em comum. Ótimo equilíbrio!"
                    />
                  </div>
                </article>
                <article className={analysis.uncovered.length > 4 ? 'warn' : 'ok'}>
                  <Swords size={18} />
                  <div>
                    <strong>
                      Cobertura ofensiva {analysis.coverage}/{TYPES.length}
                    </strong>
                    <TypeList
                      types={analysis.uncovered}
                      empty="Sua equipe acerta todos os tipos com super efetivo!"
                    />
                    {analysis.uncovered.length > 0 && (
                      <small>Tipos acima: ninguém acerta super efetivo.</small>
                    )}
                  </div>
                </article>
                <article className={analysis.unresisted.length > 4 ? 'warn' : 'ok'}>
                  <ShieldCheck size={18} />
                  <div>
                    <strong>Sem ninguém que resista</strong>
                    <TypeList
                      types={analysis.unresisted}
                      empty="Há quem resista a todos os tipos."
                    />
                  </div>
                </article>
              </div>
              {analysis.repeatedTypes.length > 0 && (
                <p className="team-hint">
                  <Info size={14} /> Três ou mais membros de tipo{' '}
                  {analysis.repeatedTypes.map((t) => typeNames[t]).join(', ')}: considere variar.
                </p>
              )}

              <div className="team-tabs" role="tablist" aria-label="Análise da equipe">
                {[
                  ['defense', 'Defesa', ShieldCheck],
                  ['offense', 'Ataque', Swords],
                  ['trainers', 'Contra líderes', Trophy],
                  ['builds', 'Melhor build', Dumbbell],
                ].map(([id, label, Icon]) => (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={tab === id}
                    className={tab === id ? 'active' : ''}
                    onClick={() => setTab(id)}
                  >
                    <Icon size={15} /> {label}
                  </button>
                ))}
              </div>

              {tab !== 'defense' && tab !== 'builds' && (
                <div className="coverage-mode" role="radiogroup" aria-label="Base da cobertura">
                  <span>Calcular ataque por:</span>
                  <label>
                    <input
                      type="radio"
                      name="coverage"
                      checked={coverageMode === 'stab'}
                      onChange={() => setCoverageMode('stab')}
                    />
                    Tipos dos Pokémon (STAB)
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="coverage"
                      checked={coverageMode === 'moves'}
                      onChange={() => setCoverageMode('moves')}
                    />
                    Golpes sugeridos
                  </label>
                </div>
              )}

              {tab === 'defense' && <DefenseMatrix members={members} analysis={analysis} />}
              {tab === 'offense' && (
                <div className="offense-grid">
                  {analysis.offense.map((row) => (
                    <div
                      key={row.type}
                      className={`offense-cell ${row.hitters.length ? '' : 'uncovered'}`}
                      style={{ '--type-color': typeColors[row.type] }}
                    >
                      <TypeBadge type={row.type} />
                      <div className="mini-sprites">
                        {row.hitters.map((id) => (
                          <img
                            key={id}
                            src={`${BASE}sprites/${id}.png`}
                            alt={byId[id].name}
                            title={byId[id].name}
                          />
                        ))}
                        {!row.hitters.length && <small>Sem super efetivo</small>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'trainers' && (
                <TrainerMatchups
                  members={members}
                  attackTypes={attackTypes}
                  onPokemon={onPokemon}
                />
              )}
              {tab === 'builds' && detailed && (
                <div className="team-build-detail">
                  <div className="build-member-switch" role="tablist" aria-label="Membro da equipe">
                    {members.map(({ p }) => (
                      <button
                        key={p.id}
                        role="tab"
                        aria-selected={p.id === detailed.p.id}
                        className={p.id === detailed.p.id ? 'active' : ''}
                        onClick={() => setOpenBuild(p.id)}
                      >
                        <img src={`${BASE}sprites/${p.id}.png`} alt="" />
                        {p.name}
                      </button>
                    ))}
                  </div>
                  <BuildSummary
                    p={detailed.p}
                    build={detailed.build}
                    moves={detailed.moves}
                    alternateMoves={detailed.alternateMoves}
                  >
                    {!detailed.moves.length && detailed.p.special && (
                      <p className="fine-print">
                        Golpes da linha Coop não documentados; a build de atributos continua válida.
                      </p>
                    )}
                    <EvSpots build={detailed.build} />
                    <button className="text-button" onClick={() => onPokemon(detailed.p.id)}>
                      Abrir ficha de {detailed.p.name} <ArrowUpRight size={14} />
                    </button>
                  </BuildSummary>
                </div>
              )}
              {tab !== 'builds' && (
                <div className="team-moves-overview">
                  <h3>Golpes sugeridos da equipe</h3>
                  <div className="team-moves-grid">
                    {members.map(({ p, build, moves, alternateMoves }) => (
                      <article key={p.id}>
                        <header>
                          <img src={`${BASE}sprites/${p.id}.png`} alt="" />
                          <span>
                            <strong>{p.name}</strong>
                            <small>
                              {build.nature.name} · {build.role.label}
                            </small>
                          </span>
                        </header>
                        {moves.length || alternateMoves.length ? (
                          <SuggestedMovesTabs primary={moves} alternate={alternateMoves} />
                        ) : (
                          <small className="muted">Golpes não documentados (mod Coop).</small>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {suggestions.length > 0 && (
                <section className="teammate-suggestions">
                  <h3>
                    <Lightbulb size={17} /> Sugestões para completar
                    <small>
                      {suggestionPool === finalForms
                        ? 'entre as formas finais'
                        : 'entre seus capturados'}
                    </small>
                  </h3>
                  <div className="suggestion-grid">
                    {suggestions.map(({ pokemon: p, fixes, adds }) => (
                      <article key={p.id}>
                        <img src={`${BASE}sprites/${p.id}.png`} alt="" />
                        <div>
                          <strong>{p.name}</strong>
                          {fixes.length > 0 && (
                            <small>Resiste a: {fixes.map((t) => typeNames[t]).join(', ')}</small>
                          )}
                          {adds.length > 0 && (
                            <small>Acerta: {adds.map((t) => typeNames[t]).join(', ')}</small>
                          )}
                        </div>
                        <button
                          className="secondary-button"
                          onClick={() => add(p.id)}
                          aria-label={`Adicionar ${p.name} sugerido à equipe`}
                        >
                          <Plus size={14} />
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
          <p className="source-note">
            <Info size={14} />
            Tabela de tipos e fórmulas da Geração III (FR/LG). Builds e golpes são sugestões
            automáticas a partir dos atributos base e golpes aprendidos; Battle Advanced pode ter
            ajustes próprios.
          </p>
        </div>
        <Picker team={team} onAdd={add} caught={caught} favorites={favorites} />
      </div>
    </section>
  );
}
