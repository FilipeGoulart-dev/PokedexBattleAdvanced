import React, { Suspense, lazy, useState } from 'react';
import pokemon from '../data/pokemon.json';
import { BASE } from '../assetPath.js';
import { typeColors, pad, descriptions } from '../lib';
import { defenseMatchups } from '../typeChart';
import PokemonLocations from '../PokemonLocations';
import TypeBadge from '../TypeBadge.jsx';
import Modal from './Modal.jsx';
import Pokeball from './Pokeball.jsx';

// Golpes e build dependem de dados maiores; carregam só quando a aba é aberta.
const PokemonMoves = lazy(() => import('./PokemonMoves.jsx'));
const PokemonBuildTab = lazy(() => import('./PokemonBuildTab.jsx'));
import {
  Heart,
  Users,
  UserMinus,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';

export default function PokemonDetail({
  p,
  onClose,
  caught,
  favorite,
  toggleCaught,
  toggleFavorite,
  onSelect,
  still,
  initialTab = 'about',
  inTeam = false,
  teamFull = false,
  onToggleTeam,
  onOpenTeam,
}) {
  const [tab, setTab] = useState(initialTab);
  const position = pokemon.findIndex((entry) => entry.id === p.id);
  const prev = p.evolution.prev && pokemon.find((x) => x.id === Number(p.evolution.prev[0]));
  const next = (p.evolution.next || [])
    .map(([id, method]) => ({ p: pokemon.find((x) => x.id === Number(id)), method }))
    .filter((x) => x.p);
  return (
    <Modal onClose={onClose} className="pokemon-modal" label={`Detalhes de ${p.name}`}>
      <div className="detail-hero" style={{ '--poke-color': typeColors[p.types[0]] }}>
        <span className="eyebrow">
          {p.special ? 'POKÉMON BATTLE ADVANCED COOP' : 'POKÉDEX DE KANTO'}{' '}
          <span>· Nº {pad(p.id)}</span>
        </span>
        <div className="detail-hero-row">
          <div>
            <h1>{p.name}</h1>
            <div className="type-row">
              {p.types.map((t) => (
                <TypeBadge key={t} type={t} />
              ))}
            </div>
            <div className="detail-measure">
              <span>
                {p.height}
                <small>Altura</small>
              </span>
              <span>
                {p.weight}
                <small>Peso</small>
              </span>
            </div>
          </div>
          <img
            className="detail-pokemon"
            src={still ? `${BASE}sprites/${p.id}.png` : `${BASE}pokemon/${p.id}.gif`}
            alt={still ? p.name : `${p.name} animado`}
          />
        </div>
      </div>
      <div className="detail-actions">
        <button
          className={caught ? 'primary-button captured' : 'primary-button'}
          onClick={toggleCaught}
        >
          {caught ? <CheckCircle2 size={17} /> : <Pokeball size={19} />}{' '}
          {caught ? 'Capturado' : 'Marcar como capturado'}
        </button>
        <button
          className={`secondary-button ${favorite ? 'favorite-active' : ''}`}
          onClick={toggleFavorite}
        >
          <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
          {favorite ? 'Favorito' : 'Favoritar'}
        </button>
        {onToggleTeam && (
          <button
            className={`secondary-button ${inTeam ? 'team-active' : ''}`}
            onClick={onToggleTeam}
            disabled={!inTeam && teamFull}
            title={!inTeam && teamFull ? 'Sua equipe já tem 6 Pokémon' : undefined}
          >
            {inTeam ? <UserMinus size={17} /> : <Users size={17} />}
            {inTeam ? 'Remover da equipe' : 'Adicionar à equipe'}
          </button>
        )}
      </div>
      <div className="detail-tabs" role="tablist">
        {[
          ['about', 'Informações'],
          ['locations', 'Onde encontrar'],
          ['moves', 'Golpes'],
          ['build', 'Melhor build'],
          ['evolution', 'Evoluções'],
        ].map(([id, label]) => (
          <button
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? 'active' : ''}
            key={id}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="detail-content">
        {tab === 'about' && (
          <>
            <p className="pokemon-description">
              {descriptions[p.id] ||
                `${p.name} faz parte dos 151 Pokémon originais de Kanto. Consulte os atributos de FireRed/LeafGreen e os locais de encontro nas outras abas para planejar sua equipe.`}
            </p>
            <div className="detail-section-label">
              {p.special ? 'HABILIDADES OFICIAIS (INCLUI OCULTA)' : 'HABILIDADES DA GERAÇÃO III'}
            </div>
            <div className="abilities">
              {p.abilities.map((a) => (
                <span key={a}>
                  <Sparkles size={14} />
                  {a}
                </span>
              ))}
            </div>
            <h3>
              Atributos base <span>{p.special ? 'Referência oficial' : 'FR / LG'}</span>
            </h3>
            <div className="stat-list">
              {Object.entries(p.stats).map(([name, value], i) => (
                <div className="stat" key={name}>
                  <span>
                    {['HP', 'Ataque', 'Defesa', 'Atq. especial', 'Def. especial', 'Velocidade'][i]}
                  </span>
                  <strong>{value}</strong>
                  <div>
                    <i
                      style={{
                        width: `${(value / 255) * 100}%`,
                        background: typeColors[p.types[0]],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="stat-total">
              Total <strong>{Object.values(p.stats).reduce((a, b) => a + b, 0)}</strong>
            </div>
            <div className="matchup-section">
              <h3>Fraquezas de tipo</h3>
              <div className="matchup-list">
                {defenseMatchups(p.types)
                  .filter((x) => x.multiplier > 1)
                  .map((x) => (
                    <span key={x.type}>
                      <TypeBadge type={x.type} />
                      <strong>×{x.multiplier}</strong>
                    </span>
                  ))}
              </div>
              <p className="fine-print">
                Apenas os tipos são considerados. Habilidades como Levitate podem alterar as
                imunidades.
              </p>
            </div>
          </>
        )}
        {tab === 'locations' && <PokemonLocations p={p} />}
        {(tab === 'moves' || tab === 'build') && (
          <Suspense fallback={<p className="subtle">Carregando…</p>}>
            {tab === 'moves' ? (
              <PokemonMoves p={p} />
            ) : (
              <PokemonBuildTab p={p} onOpenTeam={onOpenTeam} />
            )}
          </Suspense>
        )}
        {tab === 'evolution' && (
          <>
            <h3>Linha evolutiva</h3>
            <p className="subtle">Selecione um Pokémon para abrir sua ficha.</p>
            <div className="evolution-line">
              {prev && (
                <>
                  <button onClick={() => onSelect(prev.id)}>
                    <img src={`${BASE}sprites/${prev.id}.png`} alt={prev.name} />
                    <strong>{prev.name}</strong>
                    <small>{p.evolution.prev[1]?.replace('Level', 'Nível')}</small>
                  </button>
                  <ArrowRight size={19} />
                </>
              )}
              <button className="current" onClick={() => {}}>
                <img src={`${BASE}sprites/${p.id}.png`} alt={p.name} />
                <strong>{p.name}</strong>
                <small>Você está aqui</small>
              </button>
              {next.map(({ p: np, method }) => (
                <React.Fragment key={np.id}>
                  <ArrowRight size={19} />
                  <button onClick={() => onSelect(np.id)}>
                    <img src={`${BASE}sprites/${np.id}.png`} alt={np.name} />
                    <strong>{np.name}</strong>
                    <small>
                      {method
                        .replace('Level', 'Nível')
                        .replace('use ', 'Usar ')
                        .replace('trade', 'Troca')}
                    </small>
                  </button>
                </React.Fragment>
              ))}
            </div>
            {!prev && !next.length && (
              <div className="info-note">
                <Info size={17} />
                <p>Este Pokémon não possui evolução na Pokédex original de Kanto.</p>
              </div>
            )}
          </>
        )}
        {['about', 'evolution'].includes(tab) && (
          <p className="source-note">
            <Info size={13} />
            {p.special
              ? 'Pokémon adicionado com o mod Pokémon Battle Advanced Coop. Atributos, habilidades e evoluções usam dados oficiais de referência; a implementação do mod pode variar. Sprites: Black/White e HeartGold/SoulSilver.'
              : 'Localizações: PBA Wiki, a partir do Markdown fornecido. Atributos e evoluções: referência de FireRed/LeafGreen. Sprites animados: Black/White; sprites estáticos: FR/LG.'}
          </p>
        )}
      </div>
      <div className="detail-pagination">
        <button disabled={position === 0} onClick={() => onSelect(pokemon[position - 1].id)}>
          <ChevronLeft size={16} /> Anterior
        </button>
        <span>
          Nº {pad(p.id)} · {position + 1} / {pokemon.length}
        </span>
        <button
          disabled={position === pokemon.length - 1}
          onClick={() => onSelect(pokemon[position + 1].id)}
        >
          Próximo <ChevronRight size={16} />
        </button>
      </div>
    </Modal>
  );
}
