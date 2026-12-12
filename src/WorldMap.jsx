import { useEffect, useRef, useState } from 'react';
import {
  MapPin,
  Plus,
  Minus,
  RotateCcw,
  ArrowUpRight,
  Mountain,
  Layers,
  Compass,
  Search,
  X,
  Sun,
  Moon,
  Clock,
  Leaf,
  Route,
  MapPinOff,
  ArrowRight,
  CircleDashed,
} from 'lucide-react';
import mapPlaces from './data/pue-world-map.json';
import { BASE } from './assetPath.js';
import PokemonSprite from './components/PokemonSprite.jsx';
import locations from './data/pba-locations.js';
import { normalizeMapText, searchMapGroups, filterMapRecords, missingByGroup } from './kantoMap.js';
import { formatChance, periodLabels } from './locations.js';
import { region } from './mapRegion.js';

const categoryNames = {
  city: 'Cidade',
  route: 'Rota',
  cave: 'Caverna',
  forest: 'Área natural',
  poi: 'Ponto de interesse',
  league: 'Liga Pokémon',
  unmapped: 'Posição não definida',
};
const iconFor = (node) =>
  node.kind === 'route'
    ? Route
    : node.kind === 'unmapped'
      ? MapPinOff
      : node.kind === 'forest'
        ? Leaf
        : node.kind === 'city'
          ? MapPin
          : Mountain;

export default function WorldMap({ onGuide, onPokemon, caught = [] }) {
  const [selected, setSelected] = useState('pallet');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState(null);
  const dragMoved = useRef(false);
  const [query, setQuery] = useState('');
  const [layer, setLayer] = useState('all');
  const [period, setPeriod] = useState('all');
  const [area, setArea] = useState('all');
  const [limit, setLimit] = useState(6);
  const [missingOnly, setMissingOnly] = useState(false);
  const missing = missingByGroup(region.groups, caught, period);
  const owned = new Set(caught);
  const results = searchMapGroups(region.groups, { query, layer, period }).filter(
    (group) => !missingOnly || missing[group.id] > 0,
  );
  const town =
    region.groups.find((t) => t.id === selected && (!missingOnly || missing[t.id] > 0)) ||
    results[0] ||
    region.groups.find((t) => t.id === selected);
  const nameMatches = normalizeMapText(
    `${town.name} ${town.pt} ${(town.plaque || []).join(' ')}`,
  ).includes(normalizeMapText(query));
  const records = filterMapRecords(town.records, {
    period,
    area,
    query: nameMatches ? '' : query,
  }).filter((record) => !missingOnly || !owned.has(record.pokemonId));
  const speciesCount = new Set(records.map((e) => e.pokemonId)).size;
  const townSpecies = new Set(filterMapRecords(town.records, { period }).map((e) => e.pokemonId));
  const townMissing = missing[town.id] || 0;

  function selectDestination(id) {
    if (dragMoved.current) {
      dragMoved.current = false;
      return;
    }
    setSelected(id);
    setArea('all');
    setLimit(6);
  }
  useEffect(() => {
    if (results.length && !results.some((t) => t.id === selected)) selectDestination(results[0].id);
  }, [query, layer, period, selected, missingOnly]);
  useEffect(() => {
    setLimit(6);
  }, [query, period, area, missingOnly]);
  function clearFilters() {
    setQuery('');
    setLayer('all');
    setPeriod('all');
    setArea('all');
    setMissingOnly(false);
  }
  function resetView() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  return (
    <section className="map-page">
      <div className="page-title">
        <div>
          <div className="eyebrow">EXPLORE CADA CAMINHO</div>
          <h1>Seu próximo destino.</h1>
          <p>Explore Kanto e encontre seus parceiros, incluindo a adição do mod Coop.</p>
        </div>
        <span className="reference-chip">
          <Compass size={14} /> Encontros · PBA Wiki e Coop
        </span>
      </div>
      <div className="region-overview">
        <div>
          <span className="region-mark">
            <MapPin size={21} />
          </span>
          <div>
            <strong>Um mapa. Muitas descobertas.</strong>
            <p>Selecione uma cidade, rota ou ponto de interesse.</p>
          </div>
        </div>
        <div className="region-totals">
          <span>
            <strong>{region.areaCount}</strong> áreas
          </span>
          <span>
            <strong>25</strong> rotas
          </span>
          <span>
            <strong>{region.recordCount.toLocaleString('pt-BR')}</strong> registros
          </span>
        </div>
      </div>
      <div className="region-filters">
        <label className="search-box">
          <Search size={17} />
          <input
            aria-label="Buscar no mapa"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cidade, área, Pokémon ou número..."
          />
          {query && (
            <button aria-label="Limpar busca do mapa" onClick={() => setQuery('')}>
              <X size={14} />
            </button>
          )}
        </label>
        <select
          aria-label="Filtrar pontos do mapa"
          value={layer}
          onChange={(e) => setLayer(e.target.value)}
        >
          <option value="all">Todos os destinos</option>
          <option value="cities">Cidades</option>
          <option value="routes">Rotas</option>
          <option value="points">Pontos de interesse</option>
        </select>
        <select
          aria-label="Horário dos encontros no mapa"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="all">Todos os horários</option>
          <option value="dia">Dia</option>
          <option value="noite">Noite</option>
        </select>
        <label className={`missing-toggle ${missingOnly ? 'active' : ''}`}>
          <input
            type="checkbox"
            checked={missingOnly}
            onChange={(e) => setMissingOnly(e.target.checked)}
          />
          <CircleDashed size={15} />
          Só o que falta capturar
        </label>
      </div>
      <div className="map-workspace">
        <div className="map-main">
          <div className="map-toolbar">
            <span className="map-drag-hint"><Layers size={14} /> Mapa 3D de Kanto · arraste para explorar</span>
          </div>
          <div
            className={`map-canvas ${drag?.captured ? 'dragging' : ''}`}
            onPointerDown={(e) => {
              if (e.button !== 0 || e.target.closest('button')) return;
              dragMoved.current = false;
              setDrag({ x: e.clientX, y: e.clientY, pan, captured: false });
            }}
            onPointerMove={(e) => {
              if (!drag) return;
              const dx = e.clientX - drag.x;
              const dy = e.clientY - drag.y;
              if (!drag.captured && Math.hypot(dx, dy) > 4) {
                dragMoved.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                setDrag((d) => (d ? { ...d, captured: true } : null));
              }
              if (drag.captured || Math.hypot(dx, dy) > 4) {
                setPan({
                  x: Math.max(-520, Math.min(520, drag.pan.x + dx)),
                  y: Math.max(-520, Math.min(520, drag.pan.y + dy)),
                });
              }
            }}
            onPointerUp={() => {
              setDrag(null);
              setTimeout(() => {
                dragMoved.current = false;
              }, 0);
            }}
            onPointerCancel={() => {
              setDrag(null);
              dragMoved.current = false;
            }}
          >
            <div
              className="map-transform"
              style={{ '--zoom': zoom, '--pan-x': `${pan.x}px`, '--pan-y': `${pan.y}px` }}
            >
              <div className="pue-map-stage">
                <img src={BASE + 'maps/pue_world_pokeatlas_3d.jpg'} alt="Mapa 3D de Kanto do Pokémon Ultimate Evolved" draggable="false" />
                {mapPlaces.map((place) => {
                  if (!results.some((node) => node.id === place.mapId)) return null;
                  const city = place.kind === 'city' || place.kind === 'town';
                  const route = place.kind === 'route';
                  return (
                    <button
                      key={place.id}
                      type="button"
                      className={`pue-map-marker ${city ? 'city' : route ? 'route' : 'poi'} ${town.id === place.mapId ? 'selected' : ''}`}
                      style={{ left: `${place.x * 100}%`, top: `${place.y * 100}%` }}
                      title={place.display}
                      aria-label={`Abrir ${place.display}`}
                      aria-pressed={town.id === place.mapId}
                      onClick={() => selectDestination(place.mapId)}
                    >
                      {city ? (
                        <span className="pue-map-plaque"><small>{place.kind === 'town' ? 'VILA' : 'CIDADE'}</small><strong>{place.plaque}</strong></span>
                      ) : route ? (
                        <span className="pue-route-pin">{place.plaque}</span>
                      ) : (
                        <span className="pue-poi-pin"><MapPin size={12} /></span>
                      )}
                    </button>
                  );
                })}
              </div>           </div>
            {!results.length && (
              <div className="map-no-results">
                <Search size={22} />
                <strong>Nenhum destino encontrado</strong>
                <button onClick={clearFilters}>Limpar filtros</button>
              </div>
            )}
            <span className="map-corner">
              <span className="live-dot" /> KANTO ·{' '}
              MAPA 3D · PUE
            </span>
            <div className="map-zoom">
              <button
                aria-label="Aproximar mapa"
                disabled={zoom >= 2.2}
                onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.15).toFixed(2)))}
              >
                <Plus size={17} />
              </button>
              <button
                aria-label="Afastar mapa"
                disabled={zoom <= 0.7}
                onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
              >
                <Minus size={17} />
              </button>
              <button aria-label="Restaurar visão" onClick={resetView}>
                <RotateCcw size={15} />
              </button>
            </div>
          </div>
          <div className="map-legend">
            <span>
              <i className="legend-city" /> Cidades
            </span>
            <span>
              <i className="legend-route-number">1</i> Rotas
            </span>
            <span>
              <i className="legend-poi" /> Pontos de interesse
            </span>
          </div>
          <p className="map-disclaimer">
            Mapa 3D do Pokémon Ultimate Evolved, sem escala. Selecione uma plaquinha ou ponto para consultar os Pokémon registrados neste destino.
          </p>
        </div>
        <aside className="destination-panel" aria-label="Detalhes do destino">
          <div className="destination-heading">
            <MapPin size={17} />
            <span>{categoryNames[town.kind].toUpperCase()}</span>
          </div>
          <h2>{town.name}</h2>
          <span className="subtle">{town.pt}</span>
          <p className="destination-description">
            {town.kind === 'unmapped'
              ? town.desc
              : `${town.areas.length} ${town.areas.length === 1 ? 'área registrada' : 'áreas registradas'} nas fontes.`}
          </p>
          {town.areas.length > 1 && (
            <label className="destination-area-select">
              Área de encontro
              <select
                aria-label="Área de encontro no destino"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                <option value="all">Todas as áreas deste destino</option>
                {town.areas.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {townSpecies.size > 0 && (
            <div className={`destination-missing ${townMissing ? '' : 'complete'}`}>
              <span>
                {townMissing
                  ? `Faltam ${townMissing} de ${townSpecies.size} espécies aqui`
                  : `Você já capturou todas as ${townSpecies.size} espécies daqui!`}
              </span>
              <span className="progress-track" aria-hidden="true">
                <i
                  style={{
                    width: `${((townSpecies.size - townMissing) / townSpecies.size) * 100}%`,
                  }}
                />
              </span>
            </div>
          )}
          <div className="destination-encounter-heading">
            <h4>{missingOnly ? 'Ainda não capturados' : 'Pokémon registrados'}</h4>
            <span>{speciesCount} espécies</span>
          </div>
          {records.length ? (
            <>
              <div className="destination-encounters">
                {records.slice(0, limit).map((e, i) => {
                  const PeriodIcon = e.period === 'dia' ? Sun : e.period === 'noite' ? Moon : Clock;
                  return (
                    <button
                      className="map-encounter"
                      key={`${e.pokemonId}-${e.location}-${e.period}-${i}`}
                      onClick={() => onPokemon?.(e.pokemonId)}
                      aria-label={`Ver captura de ${e.pokemonName} em ${e.location}`}
                    >
                      <PokemonSprite id={e.pokemonId} alt={e.pokemonName} />
                      <span className="map-encounter-copy">
                        <strong>
                          {e.pokemonName}
                          {owned.has(e.pokemonId) && (
                            <span className="map-caught-tag">Capturado</span>
                          )}
                          <ArrowUpRight size={12} />
                        </strong>
                        <small>{e.location}</small>
                        <span className="map-encounter-values">
                          <span>
                            {e.min == null
                              ? 'Nível não informado'
                              : `Nv. ${e.min}${e.min !== e.max ? `–${e.max}` : ''}`}
                          </span>
                          <b>
                            {formatChance(e.chance)}
                            {e.estimated ? ' estimada · Coop' : ''}
                          </b>
                          <span title={periodLabels[e.period]}>
                            <PeriodIcon size={10} />
                            {e.period === 'sempre'
                              ? 'Sempre'
                              : periodLabels[e.period] || 'Horário não informado'}
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              {limit < records.length && (
                <button className="map-more-records" onClick={() => setLimit((n) => n + 8)}>
                  Mostrar mais <Plus size={13} />
                </button>
              )}
            </>
          ) : (
            <div className="map-encounter-empty">
              <Leaf size={20} />
              <p>
                {missingOnly && town.records.length
                  ? 'Tudo capturado por aqui com estes filtros. Parabéns!'
                  : town.records.length
                    ? 'Nenhum registro corresponde aos filtros.'
                    : 'Nenhum encontro registrado para este destino nas fontes.'}
              </p>
            </div>
          )}
          {town.pois?.length > 0 && (
            <details className="map-reference-pois">
              <summary>Pontos de interesse · guia de referência</summary>
              <ul>
                {town.pois.map((poi) => (
                  <li key={poi}>{poi}</li>
                ))}
              </ul>
            </details>
          )}
          {town.chapter && (
            <button
              className="primary-button map-guide-button"
              title="Etapa no roteiro de referência de FireRed/LeafGreen"
              onClick={() => onGuide(town.chapter)}
            >
              Ver esta etapa do guia <ArrowUpRight size={15} />
            </button>
          )}
          <a
            className="map-source-link"
            href={locations.source.url}
            target="_blank"
            rel="noreferrer"
          >
            Dados do Markdown · PBA Wiki <ArrowUpRight size={11} />
          </a>
        </aside>
      </div>
      <div className="destinations-list">
        <div className="section-heading">
          <div>
            <div className="eyebrow">CIDADES, ROTAS E ÁREAS NATURAIS</div>
            <h2>
              Encontre seu caminho <span>{results.length} destinos</span>
            </h2>
          </div>
          {(query || layer !== 'all' || period !== 'all' || missingOnly) && (
            <button className="text-button" onClick={clearFilters}>
              Limpar filtros <X size={13} />
            </button>
          )}
        </div>
        <div className="destination-grid">
          {results.map((t) => {
            const Icon = iconFor(t);
            return (
              <button
                className={`destination-item ${town.id === t.id ? 'active' : ''}`}
                key={t.id}
                onClick={() => {
                  selectDestination(t.id);
                  document
                    .querySelector('.map-workspace')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                <Icon size={18} />
                <span>
                  <strong>{t.name}</strong>
                  <small>
                    {t.areas.length} áreas · {t.pokemonIds.length} Pokémon
                    {missing[t.id] > 0 && caught.length > 0 && (
                      <b className="destination-missing-count"> · {missing[t.id]} faltando</b>
                    )}
                  </small>
                </span>
                <ArrowRight size={14} />
              </button>
            );
          })}
        </div>
        {!results.length && (
          <p className="empty-inline">
            Nenhum destino encontrado nas fontes de Battle Advanced e Coop. Tente outro nome ou
            limpe os filtros.
          </p>
        )}
      </div>
    </section>
  );
}
