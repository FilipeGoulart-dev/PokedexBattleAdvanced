import { useMemo, useState } from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import KantoDrawing from '../KantoDrawing.jsx';
import { mapNodes } from '../data/kanto-map.js';
import { regionalCityPlaques } from '../data/regional-city-plaques.js';
import { dexCount, pokemonById } from '../pokedex.js';
import PokemonOptions from '../components/PokemonOptions.jsx';
import PokemonSprite from '../components/PokemonSprite.jsx';
import { normalizeSearch } from '../lib.js';
import { versions, regions, getPlaces, getEncounters, nodeForSlug } from '../officialEncounters.js';

const defaultVersions = { 1: 10, 2: 15, 3: 9, 4: 14, 5: 17, 6: 23, 7: 27, 8: 33, 10: 40 };
const versionNames = {
  red: 'Red',
  blue: 'Blue',
  yellow: 'Yellow',
  gold: 'Gold',
  silver: 'Silver',
  crystal: 'Crystal',
  ruby: 'Ruby',
  sapphire: 'Sapphire',
  emerald: 'Emerald',
  firered: 'FireRed',
  leafgreen: 'LeafGreen',
  diamond: 'Diamond',
  pearl: 'Pearl',
  platinum: 'Platinum',
  heartgold: 'HeartGold',
  soulsilver: 'SoulSilver',
  black: 'Black',
  white: 'White',
  'black-2': 'Black 2',
  'white-2': 'White 2',
  x: 'X',
  y: 'Y',
  sun: 'Sun',
  moon: 'Moon',
  'ultra-sun': 'Ultra Sun',
  'ultra-moon': 'Ultra Moon',
  sword: 'Sword',
  shield: 'Shield',
  scarlet: 'Scarlet',
  violet: 'Violet',
};

export default function OfficialMapPage({ onPokemon }) {
  const [regionId, setRegionId] = useState(1);
  const [version, setVersion] = useState(10);
  const [placeId, setPlaceId] = useState(null);
  const [pokemonId, setPokemonId] = useState(null);
  const [emptyCity, setEmptyCity] = useState(null);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(30);
  const region = regions.find((r) => r.id === regionId);
  const places = useMemo(
    () => getPlaces(regionId, version, pokemonId),
    [regionId, version, pokemonId],
  );
  const search = normalizeSearch(query);
  const filtered = places.filter((p) => normalizeSearch(p.name).includes(search));
  const place = emptyCity ? null : filtered.find((p) => p.id === placeId) || filtered[0];
  const encounters = useMemo(
    () => (place ? getEncounters(place.id, version, pokemonId) : []),
    [place, version, pokemonId],
  );
  const mapPlaces = places.map((p) => ({ ...p, node: nodeForSlug(p.slug) })).filter((p) => p.node);
  const markers =
    regionId === 1
      ? mapNodes.filter((node) => node.kind === 'city' || mapPlaces.some((p) => p.node === node.id))
      : regionalCityPlaques[regionId];
  const selectedNode =
    emptyCity?.id || (place && (regionId === 1 ? nodeForSlug(place.slug) : place.slug));
  function changeRegion(id) {
    setRegionId(id);
    setVersion(defaultVersions[id]);
    setPlaceId(null);
    setEmptyCity(null);
    setQuery('');
    setLimit(30);
  }
  function selectPlace(id) {
    setEmptyCity(null);
    setPlaceId(id);
    setLimit(30);
  }
  return (
    <section className="map-page official-map-page">
      <div className="page-title">
        <div>
          <div className="eyebrow">ENCONTROS DOS JOGOS OFICIAIS</div>
          <h1>Explore as regiões.</h1>
          <p>Escolha a região, o jogo e uma área para consultar os registros.</p>
        </div>
      </div>
      <div className="official-filters">
        <label>
          Região
          <select
            aria-label="Região do mapa"
            value={regionId}
            onChange={(e) => changeRegion(Number(e.target.value))}
          >
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Jogo
          <select
            aria-label="Jogo dos encontros"
            value={version}
            onChange={(e) => {
              setVersion(Number(e.target.value));
              setPlaceId(null);
              setEmptyCity(null);
              setLimit(30);
            }}
          >
            {versions.map((v) => (
              <option value={v.id} key={v.id}>
                {versionNames[v.name] || v.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Pokémon
          <select
            aria-label="Filtrar encontros por Pokémon"
            value={pokemonId ?? ''}
            onChange={(e) => {
              setPokemonId(Number(e.target.value) || null);
              setQuery('');
              setPlaceId(null);
              setEmptyCity(null);
              setLimit(30);
            }}
          >
            <option value="">Todos os Pokémon ({dexCount})</option>
            <PokemonOptions />
          </select>
        </label>
        <label>
          Buscar local
          <input
            aria-label="Buscar local oficial"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPlaceId(null);
              setEmptyCity(null);
              setLimit(30);
            }}
            placeholder="Cidade, rota ou área"
          />
        </label>
      </div>
      <p className="fine-print">
        O PokeStats oferece mapas de encontros até a geração IV. Os registros exibidos aqui vêm da
        PokeAPI, têm cobertura variável e não representam os encontros do mod Battle Advanced.
      </p>
      <div className="official-map-layout">
        <div>
          <div
            className="map-canvas official-map-canvas"
            style={{ aspectRatio: `1509 / ${region.mapHeight || 1042}` }}
          >
            <KantoDrawing
              image={region.image}
              regionName={region.name}
              mapHeight={region.mapHeight || 1042}
              selected={selectedNode || ''}
              nodes={markers}
              onSelect={(node) => {
                const marker = markers.find((m) => m.id === node);
                const match =
                  regionId === 1
                    ? mapPlaces.find((p) => p.node === node)
                    : places.find((p) => p.slug === node);
                setQuery('');
                if (match) selectPlace(match.id);
                else if (marker) {
                  setPlaceId(null);
                  setEmptyCity(marker);
                  setLimit(30);
                }
              }}
            />
          </div>
          <p className="map-disclaimer">
            Clique nas plaquinhas ou use a lista para consultar os encontros. As posições nas
            ilustrações fora de Kanto são aproximadas e não representam coordenadas oficiais.
          </p>
        </div>
        <aside className="destination-panel official-destination">
          <label>
            Local
            <select
              aria-label="Local oficial"
              value={place?.id || ''}
              onChange={(e) => selectPlace(Number(e.target.value))}
              disabled={!filtered.length}
            >
              <option value="" disabled>
                Selecione um local
              </option>
              {filtered.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          {pokemonId && (
            <button className="text-button" onClick={() => onPokemon?.(pokemonId)}>
              Ver ficha de {pokemonById[pokemonId].name}
            </button>
          )}
          {regionId === 10 && (version === 40 || version === 41) && (
            <p className="fine-print">
              A PokeAPI ainda não fornece dados de encontros de Scarlet/Violet. A ausência de
              registros não significa que não haja Pokémon no local.
            </p>
          )}
          {emptyCity ? (
            <>
              <h2>
                <MapPin size={18} /> {emptyCity.name}
              </h2>
              <p>
                Não há dados de encontros disponíveis nesta cidade com os filtros atuais. Isso não
                confirma a ausência de Pokémon; consulte também outros locais na lista.
              </p>
            </>
          ) : place ? (
            <>
              <h2>
                <MapPin size={18} /> {place.name}
              </h2>
              <p>
                {encounters.length} registros ·{' '}
                {versionNames[versions.find((v) => v.id === version)?.name]}
              </p>
              <p className="fine-print">
                As porcentagens são pesos dos slots para cada método e condição; não são uma chance
                total somada por Pokémon. Condições não traduzidas são mantidas em inglês.
              </p>
              <div className="destination-encounters">
                {encounters.slice(0, limit).map((e, i) => (
                  <button
                    key={`${e.pokemonId}-${i}`}
                    className="map-encounter"
                    onClick={() => onPokemon?.(e.pokemonId)}
                  >
                    <PokemonSprite id={e.pokemonId} loading="lazy" />
                    <span className="map-encounter-copy">
                      <strong>
                        {e.name}
                        {e.form ? ' · forma alternativa' : ''}
                      </strong>
                      <small>
                        {e.area} · {e.method}
                      </small>
                      <small>
                        Nv. {e.min}
                        {e.max !== e.min ? `–${e.max}` : ''} ·{' '}
                        {e.rarity == null ? 'peso não informado' : `peso do slot: ${e.rarity}%`}
                      </small>
                      {e.conditions.length > 0 && <small>{e.conditions.join(' · ')}</small>}
                    </span>
                  </button>
                ))}
              </div>
              {limit < encounters.length && (
                <button className="secondary-button" onClick={() => setLimit((n) => n + 30)}>
                  Mostrar mais
                </button>
              )}
            </>
          ) : (
            <p>
              Nenhum dado de encontro disponível
              {pokemonId ? ` para ${pokemonById[pokemonId].name}` : ''} com os filtros atuais. Isso
              não confirma a ausência de Pokémon.
            </p>
          )}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noreferrer"
            className="map-source-link"
          >
            Dados: PokeAPI · encontros dos jogos oficiais <ExternalLink size={12} />
          </a>
        </aside>
      </div>
    </section>
  );
}
