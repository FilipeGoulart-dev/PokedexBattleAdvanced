import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Baby,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Dna,
  Egg,
  ExternalLink,
  GitBranch,
  HeartHandshake,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  BREEDING_ITEMS,
  EGG_GROUP_COLORS,
  EGG_GROUP_NAMES,
  GENERATIONS,
  NATURES,
  POKE_BALLS,
  STAT_KEYS,
  STAT_LABELS_PT,
  defaultParentConfig,
  evaluateBreeding,
  filterBreedingPokemon,
  findBreedingPaths,
  findCompatiblePartners,
  formatOddsPercent,
  kantoBreedingCatalogue,
} from './breeding';
import './breeding.css';

const BASE = import.meta.env.BASE_URL;
const spriteUrl = (id) => `${BASE}sprites/${id}.png`;
const itemSpriteUrl = (filename) => `${BASE}items/${filename}`;

const BY_ID = new Map(kantoBreedingCatalogue.map((p) => [p.id, p]));
const GENDERLESS_KANTO_IDS = [81, 82, 100, 101, 120, 121, 137];

function formatNumberPt(value) {
  return Number(value).toLocaleString('pt-BR');
}

function EggGroupPill({ groupKey }) {
  const label = EGG_GROUP_NAMES[groupKey] || groupKey;
  const color = EGG_GROUP_COLORS[groupKey] || '#6a7c6e';
  return (
    <span className="egg-group-pill" style={{ '--egg-color': color }}>
      {label}
    </span>
  );
}

function ParentSelectorCard({
  slotKey,
  title,
  roleLabel,
  pokemonId,
  onSelectPokemon,
  config,
  onChangeConfig,
  gen,
  onOpenPokemon,
}) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [eggGroupFilter, setEggGroupFilter] = useState('all');

  const species = BY_ID.get(Number(pokemonId)) || null;
  const maxIv = gen.num === 2 ? 15 : 31;
  const ivLabel = gen.num === 2 ? 'DVs (0–15)' : 'IVs (0–31)';

  const filteredSpecies = useMemo(
    () =>
      filterBreedingPokemon(kantoBreedingCatalogue, {
        query,
        eggGroup: eggGroupFilter,
      }),
    [query, eggGroupFilter],
  );

  const handleChoose = (id) => {
    onSelectPokemon(Number(id));
    onChangeConfig({ ...config, abilitySlot: '0' });
    setPickerOpen(false);
    setQuery('');
  };

  const handleIvChange = (statKey, rawVal) => {
    const num = Math.max(0, Math.min(maxIv, Number(rawVal) || 0));
    onChangeConfig({
      ...config,
      ivs: { ...config.ivs, [statKey]: num },
    });
  };

  const setAllIvs = (val) => {
    const next = {};
    STAT_KEYS.forEach((k) => {
      next[k] = val;
    });
    onChangeConfig({ ...config, ivs: next });
  };

  const abilityOptions = useMemo(() => {
    if (!species) return [{ slot: '0', label: '1ª Habilidade' }];
    const opts = species.abilitiesPt.map((abPt, idx) => ({
      slot: String(idx),
      label: `${idx + 1}ª: ${abPt}`,
    }));
    if (gen.haMode !== 'none') {
      opts.push({ slot: 'ha', label: 'Habilidade Oculta (HO)' });
    }
    return opts;
  }, [species, gen.haMode]);

  return (
    <div className="parent-card" data-testid={`parent-card-${slotKey}`}>
      <div className="parent-card-header">
        <span className="parent-slot-label">{title}</span>
        {roleLabel && <span className="parent-role-badge">{roleLabel}</span>}
      </div>

      <button
        type="button"
        className="parent-picker-trigger"
        aria-expanded={pickerOpen}
        aria-label={`Selecionar ${title}`}
        onClick={() => setPickerOpen((prev) => !prev)}
      >
        <span className="parent-picker-trigger-left">
          {species ? (
            <>
              <img src={spriteUrl(species.id)} alt={species.name} />
              <span>
                <strong>
                  #{String(species.id).padStart(3, '0')} {species.name}
                </strong>
              </span>
            </>
          ) : (
            <span>Escolher Pokémon de Kanto...</span>
          )}
        </span>
        <ChevronDown size={15} />
      </button>

      {pickerOpen && (
        <div className="parent-picker-dropdown" role="region" aria-label={`Lista para ${title}`}>
          <div className="parent-picker-filters">
            <label className="search-box">
              <Search size={13} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nome, nº ou grupo..."
                aria-label={`Buscar Pokémon para ${title}`}
              />
            </label>
            <select
              value={eggGroupFilter}
              onChange={(e) => setEggGroupFilter(e.target.value)}
              aria-label={`Filtrar grupo de ovos para ${title}`}
            >
              <option value="all">Todos os grupos</option>
              {Object.entries(EGG_GROUP_NAMES).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="parent-picker-list">
            {filteredSpecies.map((entry) => (
              <button
                type="button"
                key={entry.id}
                className={`parent-picker-option ${species?.id === entry.id ? 'selected' : ''}`}
                onClick={() => handleChoose(entry.id)}
              >
                <span className="parent-picker-option-main">
                  <img src={spriteUrl(entry.id)} alt={entry.name} loading="lazy" />
                  <span>
                    <strong>
                      #{String(entry.id).padStart(3, '0')} {entry.name}
                    </strong>
                    <small>{entry.eggGroupLabels.join(' · ')}</small>
                  </span>
                </span>
                <span className="mono" style={{ fontSize: 9.5, color: 'var(--breed-subtext)' }}>
                  {entry.genderInfo.short}
                </span>
              </button>
            ))}
            {filteredSpecies.length === 0 && (
              <div style={{ padding: 12, fontSize: 11, color: 'var(--breed-subtext)' }}>
                Nenhum Pokémon encontrado entre os 151 de Kanto.
              </div>
            )}
          </div>
        </div>
      )}

      {species && (
        <div className="parent-selected-summary">
          <div className="parent-sprite-frame">
            <img src={spriteUrl(species.id)} alt={species.name} />
          </div>
          <div className="parent-summary-info">
            <div className="parent-summary-top">
              <h3>{species.name}</h3>
              {onOpenPokemon && (
                <button
                  type="button"
                  className="parent-dex-link"
                  onClick={() => onOpenPokemon(species.id)}
                >
                  Ver na Pokédex <ExternalLink size={11} />
                </button>
              )}
            </div>
            <div className="egg-group-row">
              {species.eggGroups.map((g) => (
                <EggGroupPill key={g} groupKey={g} />
              ))}
            </div>
            <div className="parent-meta-line">
              <span>{species.genderInfo.label}</span>
              <span>· {species.eggCycles} ciclos base</span>
            </div>
          </div>
        </div>
      )}

      <details className="parent-advanced">
        <summary>Opções avançadas ({ivLabel}, item, natureza e Pokébola)</summary>
        <div className="parent-advanced-body">
          <div className="iv-presets">
            <span>{ivLabel}</span>
            <div>
              <button type="button" onClick={() => setAllIvs(maxIv)}>
                6×{maxIv} Perfeito
              </button>
              <button type="button" onClick={() => setAllIvs(0)}>
                Zerar (0)
              </button>
            </div>
          </div>

          <div className="iv-inputs-grid">
            {STAT_KEYS.map((statKey) => (
              <label key={statKey}>
                {STAT_LABELS_PT[statKey]}
                <input
                  type="number"
                  min={0}
                  max={maxIv}
                  value={Math.min(maxIv, config.ivs?.[statKey] ?? maxIv)}
                  onChange={(e) => handleIvChange(statKey, e.target.value)}
                />
              </label>
            ))}
          </div>

          <div className="advanced-selects-grid">
            <label>
              Item segurado
              <select
                value={config.item}
                onChange={(e) => onChangeConfig({ ...config, item: e.target.value })}
              >
                {BREEDING_ITEMS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            {gen.num >= 3 && (
              <label>
                Natureza
                <select
                  value={config.nature}
                  onChange={(e) => onChangeConfig({ ...config, nature: e.target.value })}
                >
                  {NATURES.map((nat) => (
                    <option key={nat.id} value={nat.id}>
                      {nat.name} ({nat.effect})
                    </option>
                  ))}
                </select>
              </label>
            )}

            {gen.num >= 3 && (
              <label>
                Habilidade
                <select
                  value={config.abilitySlot}
                  onChange={(e) => onChangeConfig({ ...config, abilitySlot: e.target.value })}
                >
                  {abilityOptions.map((opt) => (
                    <option key={opt.slot} value={opt.slot}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {gen.num >= 3 && (
              <label>
                Pokébola
                <select
                  value={config.ball}
                  onChange={(e) => onChangeConfig({ ...config, ball: e.target.value })}
                >
                  {POKE_BALLS.map((ball) => (
                    <option key={ball.id} value={ball.id}>
                      {ball.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          {gen.num === 2 && (
            <label className="breeding-toggle-pill">
              <input
                type="checkbox"
                checked={Boolean(config.shinyParent)}
                onChange={(e) => onChangeConfig({ ...config, shinyParent: e.target.checked })}
              />
              <span>Este parceiro é Brilhante (1/64 na 2ª Geração)</span>
            </label>
          )}
        </div>
      </details>
    </div>
  );
}

export function BreedingSimulatorPage({ onPokemon }) {
  const [generationId, setGenerationId] = useState('gen3-frlg');
  const [parentAId, setParentAId] = useState(6); // Charizard
  const [parentBId, setParentBId] = useState(131); // Lapras
  const [configA, setConfigA] = useState(defaultParentConfig);
  const [configB, setConfigB] = useState(defaultParentConfig);
  const [femaleSlot, setFemaleSlot] = useState('B');
  const [differentOT, setDifferentOT] = useState(false);
  const [masuda, setMasuda] = useState(false);
  const [shinyCharm, setShinyCharm] = useState(false);
  const [flameBody, setFlameBody] = useState(false);
  const [partnerGroupFilter, setPartnerGroupFilter] = useState('all');

  const result = useMemo(
    () =>
      evaluateBreeding({
        parentAId,
        parentBId,
        generationId,
        femaleSlot,
        differentOT,
        masuda,
        shinyCharm,
        flameBody,
        configA,
        configB,
      }),
    [
      parentAId,
      parentBId,
      generationId,
      femaleSlot,
      differentOT,
      masuda,
      shinyCharm,
      flameBody,
      configA,
      configB,
    ],
  );

  const gen = result.generation;
  const speciesA = result.parentA;
  const speciesB = result.parentB;

  const chainResult = useMemo(
    () => findBreedingPaths(parentAId, parentBId),
    [parentAId, parentBId],
  );

  const compatiblePartners = useMemo(() => findCompatiblePartners(parentAId), [parentAId]);

  const filteredPartners = useMemo(() => {
    if (partnerGroupFilter === 'all') return compatiblePartners;
    if (partnerGroupFilter === 'ditto') {
      return compatiblePartners.filter((p) => p.id === 132);
    }
    return compatiblePartners.filter(
      (p) => p.id !== 132 && p.eggGroups.includes(partnerGroupFilter),
    );
  }, [compatiblePartners, partnerGroupFilter]);

  const handleSwapParents = () => {
    setParentAId(parentBId);
    setParentBId(parentAId);
    setConfigA(configB);
    setConfigB(configA);
    setFemaleSlot((prev) => (prev === 'A' ? 'B' : 'A'));
  };

  const handleReset = () => {
    setParentAId(6);
    setParentBId(131);
    setConfigA(defaultParentConfig());
    setConfigB(defaultParentConfig());
    setFemaleSlot('B');
    setDifferentOT(false);
    setMasuda(false);
    setShinyCharm(false);
    setFlameBody(false);
  };

  const handleAssignDitto = () => {
    if (parentBId !== 132) {
      setParentBId(132);
    } else {
      setParentAId(132);
    }
  };

  const getRoleBadge = (slot) => {
    if (!result.compatible) return null;
    if (result.viaDitto) {
      return result.dittoSlot === slot ? 'Metamorfo (Ditto)' : 'Define a espécie do ovo';
    }
    return result.femaleSlot === slot
      ? '♀ Fêmea (define a espécie)'
      : '♂ Macho (transmite movimentos)';
  };

  return (
    <section className="breeding-page">
      <div className="page-title">
        <div>
          <div className="eyebrow">COMPATIBILIDADE, HERANÇA E CADEIAS DE OVOS</div>
          <h1>Simulador de PokeCriação.</h1>
          <p>
            Calcule compatibilidade na creche, ciclos para chocar, probabilidades de IVs, Brilhante
            e Natureza e descubra pontes de cruzamento entre os 151 Pokémon de Kanto.
          </p>
        </div>
        <span className="reference-chip">
          <Egg size={14} /> 151 Pokémon · 1ª geração
        </span>
      </div>

      {/* Barra global de geração e modificadores */}
      <div className="breeding-controls-bar">
        <label className="breeding-gen-field">
          <span>Geração das regras:</span>
          <select
            value={generationId}
            onChange={(e) => setGenerationId(e.target.value)}
            aria-label="Geração das regras"
          >
            {GENERATIONS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </label>

        <div className="breeding-toggles">
          <label className={`breeding-toggle-pill ${differentOT ? 'is-on' : ''}`}>
            <input
              type="checkbox"
              checked={differentOT}
              onChange={(e) => setDifferentOT(e.target.checked)}
            />
            <span>Treinadores originais diferentes</span>
          </label>

          {gen.masudaRolls > 0 && (
            <label className={`breeding-toggle-pill ${masuda ? 'is-on' : ''}`}>
              <input
                type="checkbox"
                checked={masuda}
                onChange={(e) => setMasuda(e.target.checked)}
              />
              <span>Método Masuda (idiomas diferentes)</span>
            </label>
          )}

          {gen.shinyCharmWorks && (
            <label className={`breeding-toggle-pill ${shinyCharm ? 'is-on' : ''}`}>
              <input
                type="checkbox"
                checked={shinyCharm}
                onChange={(e) => setShinyCharm(e.target.checked)}
              />
              <span>Amuleto Brilhante</span>
            </label>
          )}

          <label className={`breeding-toggle-pill ${flameBody ? 'is-on' : ''}`}>
            <input
              type="checkbox"
              checked={flameBody}
              onChange={(e) => setFlameBody(e.target.checked)}
            />
            <span>Corpo de Chama / Armadura de Magma</span>
          </label>
        </div>
      </div>

      {/* Seletores dos dois parceiros */}
      <div className="breeding-parents-grid">
        <ParentSelectorCard
          slotKey="A"
          title="Parceiro A"
          roleLabel={getRoleBadge('A')}
          pokemonId={parentAId}
          onSelectPokemon={setParentAId}
          config={configA}
          onChangeConfig={setConfigA}
          gen={gen}
          onOpenPokemon={onPokemon}
        />

        <div className="breeding-center-actions">
          <button
            type="button"
            onClick={handleSwapParents}
            aria-label="Inverter parceiros"
            title="Inverter Parceiro A e Parceiro B"
          >
            <ArrowLeftRight size={14} /> Inverter pais
          </button>
          <button
            type="button"
            className="ditto-shortcut-btn"
            onClick={handleAssignDitto}
            aria-label="Usar Ditto como parceiro"
          >
            <img src={spriteUrl(132)} alt="Ditto" /> Usar Ditto
          </button>
          <button type="button" onClick={handleReset} aria-label="Reiniciar simulador">
            <RotateCcw size={13} /> Reiniciar
          </button>
        </div>

        <ParentSelectorCard
          slotKey="B"
          title="Parceiro B"
          roleLabel={getRoleBadge('B')}
          pokemonId={parentBId}
          onSelectPokemon={setParentBId}
          config={configB}
          onChangeConfig={setConfigB}
          gen={gen}
          onOpenPokemon={onPokemon}
        />
      </div>

      {/* Pergunta "Qual parceiro é a fêmea?" quando ambos podem ser ♂ ou ♀ */}
      {result.compatible && result.canChooseFemale && speciesA && speciesB && (
        <div className="female-selector-bar" data-testid="female-selector">
          <div>
            <strong>Qual parceiro é a fêmea (♀)?</strong>
            <small>
              A fêmea define a espécie do ovo, os ciclos para chocar, a herança de habilidade e a
              Pokébola.
            </small>
          </div>
          <div className="female-choice-buttons">
            <button
              type="button"
              className={result.femaleSlot === 'A' ? 'active' : ''}
              onClick={() => setFemaleSlot('A')}
            >
              <img src={spriteUrl(speciesA.id)} alt={speciesA.name} />♀ {speciesA.name} (Parceiro A)
            </button>
            <button
              type="button"
              className={result.femaleSlot === 'B' ? 'active' : ''}
              onClick={() => setFemaleSlot('B')}
            >
              <img src={spriteUrl(speciesB.id)} alt={speciesB.name} />♀ {speciesB.name} (Parceiro B)
            </button>
          </div>
        </div>
      )}

      {/* Faixa de status de compatibilidade */}
      <div
        className={`compatibility-banner ${result.compatible ? 'is-compatible' : 'is-incompatible'}`}
        data-testid="compatibility-banner"
      >
        <div>
          <div className="compatibility-status-title">
            {result.compatible ? (
              <>
                <CheckCircle2 size={18} />
                <span>
                  {result.viaDitto
                    ? 'Compatíveis para criação (via Ditto)'
                    : 'Compatíveis para criação'}
                </span>
              </>
            ) : (
              <>
                <XCircle size={18} />
                <span>Incompatíveis para cruzamento direto</span>
              </>
            )}
          </div>
          <p>{result.reason}</p>
          {result.sharedGroups?.length > 0 && (
            <div className="egg-group-row" style={{ marginTop: 8 }}>
              {result.sharedGroups.map((g) => (
                <EggGroupPill key={g} groupKey={g} />
              ))}
            </div>
          )}
        </div>

        {result.dayCare && (
          <div className="daycare-quote-box">
            <span>
              {result.dayCare.tier} · {result.dayCare.chancePerCycle}% por ciclo de 256 passos
            </span>
            <em>{result.dayCare.quote}</em>
          </div>
        )}
      </div>

      {/* Grade de resultados quando o cruzamento produz ovos */}
      {result.compatible && (
        <div className="breeding-results-grid" data-testid="breeding-results">
          {/* Card 1: Filhote e passos para chocar */}
          <div className="result-card">
            <h3>
              <Baby size={16} /> Filhote e Tempo de Eclosão
            </h3>

            <div className="offspring-list">
              {result.offspring.map(({ pokemon, chance }) => (
                <button
                  type="button"
                  key={pokemon.id}
                  className="offspring-item"
                  onClick={() => onPokemon && onPokemon(pokemon.id)}
                >
                  <img src={spriteUrl(pokemon.id)} alt={pokemon.name} />
                  <span>
                    <strong>
                      #{String(pokemon.id).padStart(3, '0')} {pokemon.name}
                    </strong>
                    <small>{pokemon.genderInfo.label}</small>
                  </span>
                  <span className="offspring-chance-badge">{chance}%</span>
                </button>
              ))}
            </div>

            {result.hatch && (
              <div className="hatch-metrics">
                <div className="hatch-metric-box">
                  <small>Ciclos de ovo</small>
                  <strong>
                    {result.hatch.effectiveCycles} ciclos
                    {result.hatch.flameBodyApplied ? ` (base ${result.hatch.baseCycles})` : ''}
                  </strong>
                </div>
                <div className="hatch-metric-box">
                  <small>Passos estimados</small>
                  <strong>{formatNumberPt(result.hatch.steps)} passos</strong>
                </div>
              </div>
            )}

            {result.hatch?.flameBodyIgnored && (
              <div className="breeding-inline-warning">
                Atenção: na 3ª Geração · Kanto, as habilidades Corpo de Chama e Armadura de Magma
                ainda não reduzem os passos para chocar (efeito introduzido a partir de Esmeralda).
              </div>
            )}

            {result.primaryOffspring?.eggMovesPt?.length > 0 && (
              <div className="egg-moves-block">
                <small>
                  Movimentos de Ovo possíveis de {result.primaryOffspring.name} (
                  {result.primaryOffspring.eggMovesPt.length}):
                </small>
                <div className="egg-moves-tags">
                  {result.primaryOffspring.eggMovesPt.map((movePt, i) => (
                    <span key={`${movePt}-${i}`}>{movePt}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Card 2: Herança de IVs / DVs */}
          <div className="result-card">
            <h3>
              <Dna size={16} /> Probabilidades de {result.ivOdds.isGen2Dv ? 'DVs' : 'IVs'}
            </h3>

            {result.ivOdds.note && (
              <p
                style={{
                  margin: 0,
                  fontSize: 10.5,
                  color: 'var(--breed-subtext)',
                  lineHeight: 1.55,
                }}
              >
                {result.ivOdds.note}
              </p>
            )}

            {result.ivOdds.warnings?.map((warn) => (
              <div key={warn} className="breeding-inline-warning">
                {warn}
              </div>
            ))}

            <div className="iv-summary-boxes">
              <div className="hatch-metric-box">
                <small>Chance de 6×{result.ivOdds.maxValue} Perfeitos</small>
                <strong>{formatOddsPercent(result.ivOdds.prob6Perfect)}</strong>
                <small style={{ marginTop: 2 }}>
                  {result.ivOdds.prob6Perfect > 0
                    ? `~1 em ${formatNumberPt(Math.round(1 / result.ivOdds.prob6Perfect))} ovos`
                    : 'Impossível com estes pais'}
                </small>
              </div>
              <div className="hatch-metric-box">
                <small>Chance de 5+ atributos {result.ivOdds.maxValue}</small>
                <strong>{formatOddsPercent(result.ivOdds.prob5PlusPerfect)}</strong>
                <small style={{ marginTop: 2 }}>
                  {result.ivOdds.inheritedCount} atributos herdados
                  {result.ivOdds.overlapBug ? ' (com sobreposição)' : ''}
                </small>
              </div>
            </div>

            <div className="stat-odds-bars">
              {STAT_KEYS.map((statKey) => {
                const pct = result.ivOdds.perStatPerfect?.[statKey] ?? 0;
                return (
                  <div key={statKey} className="stat-odds-row">
                    <span>{STAT_LABELS_PT[statKey]}</span>
                    <div className="stat-odds-track">
                      <i style={{ width: `${Math.min(100, pct)}%` }} />
                    </div>
                    <strong>{String(pct).replace('.', ',')}%</strong>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 3: Brilhante, Natureza, Habilidade e Pokébola */}
          <div className="result-card">
            <h3>
              <Sparkles size={16} /> Brilhante, Natureza e Herança
            </h3>

            <div className="inheritance-list">
              <div className="inheritance-item">
                <div className="inheritance-item-label">
                  <span>Chance de Brilhante</span>
                  <span>{result.shinyOdds.label}</span>
                </div>
                <div className="inheritance-item-value">
                  <strong>{formatOddsPercent(result.shinyOdds.probability)}</strong>
                  {result.shinyOdds.note ? ` · ${result.shinyOdds.note}` : ''}
                </div>
              </div>

              <div className="inheritance-item">
                <div className="inheritance-item-label">
                  <span>Natureza</span>
                </div>
                <div className="inheritance-item-value">{result.natureOdds.summary}</div>
              </div>

              <div className="inheritance-item">
                <div className="inheritance-item-label">
                  <span>Habilidade</span>
                </div>
                <div className="inheritance-item-value">{result.abilityOdds.summary}</div>
              </div>

              <div className="inheritance-item">
                <div className="inheritance-item-label">
                  <span>Pokébola do filhote</span>
                </div>
                {result.ballOdds.balls.length > 0 && (
                  <div className="ball-preview-row">
                    {result.ballOdds.balls.map(({ ball, chance }) => (
                      <span key={ball.id} className="ball-preview-chip">
                        <img src={itemSpriteUrl(ball.sprite)} alt={ball.name} />
                        {ball.name} ({chance}%)
                      </span>
                    ))}
                  </div>
                )}
                <small
                  style={{
                    display: 'block',
                    marginTop: 5,
                    fontSize: 9.5,
                    color: 'var(--breed-subtext)',
                  }}
                >
                  {result.ballOdds.summary}
                </small>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Caminhos de Criação em Cadeia (direto, 1 ponte, 2 pontes) */}
      <section className="breeding-section-card" data-testid="breeding-paths-section">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div>
            <div className="eyebrow">ROTAS DE GRUPOS DE OVOS EM KANTO</div>
            <h2 style={{ margin: '4px 0 0', fontSize: 18 }}>
              <GitBranch size={16} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              Caminhos de Criação em Cadeia
            </h2>
          </div>
          {!chainResult.direct && chainResult.hops && (
            <span className="reference-chip">
              {chainResult.hops === 1 ? 'Cadeia de 1 ponte' : 'Cadeia de 2 pontes'}
            </span>
          )}
        </div>

        <p
          style={{
            margin: '8px 0 0',
            fontSize: 11,
            color: 'var(--breed-subtext)',
            lineHeight: 1.6,
          }}
        >
          {chainResult.reason ||
            (chainResult.direct
              ? 'Estes dois Pokémon já compartilham grupo de ovos (ou Ditto) e cruzam diretamente sem necessidade de intermediários.'
              : 'Use um Pokémon intermediário com dois grupos de ovos (capaz de gerar filhote macho) para transferir movimentos e linhagens entre grupos diferentes:')}
        </p>

        {chainResult.paths.length > 0 && (
          <div className="chain-paths-list">
            {chainResult.paths.map((path, idx) => (
              <div key={idx} className="chain-path-row">
                {path.nodes.map((node, nodeIdx) => {
                  const isBridge = nodeIdx > 0 && nodeIdx < path.nodes.length - 1;
                  const stepGroup = nodeIdx < path.groups.length ? path.groups[nodeIdx] : null;
                  return (
                    <React.Fragment key={`${node.id}-${nodeIdx}`}>
                      {isBridge ? (
                        <button
                          type="button"
                          className="chain-node-chip is-bridge"
                          onClick={() => setParentBId(node.id)}
                          title={`Testar cruzamento com ${node.name}`}
                        >
                          <img src={spriteUrl(node.id)} alt={node.name} />
                          <span>{node.name}</span>
                        </button>
                      ) : (
                        <span className="chain-node-chip">
                          <img src={spriteUrl(node.id)} alt={node.name} />
                          <span>{node.name}</span>
                        </span>
                      )}

                      {stepGroup && (
                        <span className="chain-step-arrow">
                          <EggGroupPill groupKey={stepGroup} />
                          <ArrowRight size={13} />
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Explorador de parceiros compatíveis em Kanto */}
      {speciesA && (
        <section className="breeding-section-card" data-testid="compatible-partners-section">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div>
              <div className="eyebrow">PARCEIROS DIRETOS ENTRE OS 151</div>
              <h2 style={{ margin: '4px 0 0', fontSize: 18 }}>
                <HeartHandshake size={16} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                Parceiros compatíveis com {speciesA.name} ({filteredPartners.length})
              </h2>
            </div>

            {compatiblePartners.length > 0 && (
              <select
                value={partnerGroupFilter}
                onChange={(e) => setPartnerGroupFilter(e.target.value)}
                aria-label="Filtrar parceiros compatíveis por grupo"
                style={{
                  fontSize: 10.5,
                  padding: '7px 28px 7px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--line)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--text)',
                }}
              >
                <option value="all">Todos os compatíveis ({compatiblePartners.length})</option>
                {speciesA.eggGroups
                  .filter((g) => g !== 'undiscovered' && g !== 'ditto')
                  .map((g) => (
                    <option key={g} value={g}>
                      Grupo {EGG_GROUP_NAMES[g]}
                    </option>
                  ))}
                {speciesA.id !== 132 && <option value="ditto">Via Ditto</option>}
              </select>
            )}
          </div>

          {filteredPartners.length > 0 ? (
            <div className="partners-grid">
              {filteredPartners.map((partner) => {
                const shared =
                  partner.id === 132 || speciesA.id === 132
                    ? ['Via Ditto']
                    : speciesA.eggGroups
                        .filter((g) => partner.eggGroups.includes(g))
                        .map((g) => EGG_GROUP_NAMES[g]);
                return (
                  <button
                    type="button"
                    key={partner.id}
                    className="partner-mini-card"
                    onClick={() => setParentBId(partner.id)}
                  >
                    <img src={spriteUrl(partner.id)} alt={partner.name} loading="lazy" />
                    <span>
                      <strong>{partner.name}</strong>
                      <small>{shared.join(' · ')}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p style={{ margin: '12px 0 0', fontSize: 11, color: 'var(--breed-subtext)' }}>
              {speciesA.name} pertence ao grupo Sem Ovos Descobertos e não pode cruzar na creche.
            </p>
          )}
        </section>
      )}

      {/* Guia Completo de Criação de Kanto (baseado no material em PT-BR) */}
      <section className="breeding-section-card" data-testid="breeding-guide-section">
        <div className="eyebrow">MANUAL DE CAMPO · CRECHE POKÉMON DE KANTO</div>
        <h2 style={{ margin: '4px 0 0', fontSize: 18 }}>
          <BookOpen size={16} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Guia Completo de Criação Pokémon
        </h2>

        <div className="breeding-guide-grid">
          <div className="breeding-guide-card">
            <h3>1. Onde criar ovos em Kanto</h3>
            <p>
              Na região de Kanto, a creche da <strong>Rota 5</strong> (ao sul de Cerulean) cuida de
              apenas um Pokémon por vez para subir nível. Para cruzar dois Pokémon e gerar ovos,
              visite a <strong>Creche Pokémon da Quarta Ilha</strong> (Ilhas Sevii, após a Liga
              Pokémon e o passe Arco-Íris).
            </p>
            <p>
              <strong>Regra de ouro:</strong> o ovo sempre nasce na forma inicial da{' '}
              <strong>fêmea</strong> (ou do parceiro que não é <strong>Ditto</strong>), enquanto o{' '}
              <strong>macho</strong> transmite os Movimentos de Ovo compatíveis.
            </p>
          </div>

          <div className="breeding-guide-card">
            <h3>2. Como chocar ovos mais rápido</h3>
            <p>
              A cada <strong>256 passos</strong>, o contador de ciclos de todos os ovos na equipe
              diminui em 1. Equipe a Bicicleta e use retas longas como a{' '}
              <strong>Ciclovia (Rota 17)</strong> para acumular passos rapidamente.
            </p>
            <p>
              <strong>Dica do Esconderijo Rocket (Celadon):</strong> posicione o personagem diante
              das setas giratórias do piso e mantenha o direcional pressionado para somar passos
              automaticamente. Lembre-se: na 3ª Geração de Kanto, <em>Corpo de Chama</em> e{' '}
              <em>Armadura de Magma</em> ainda não aceleram a eclosão (apenas a partir de
              Esmeralda).
            </p>
          </div>

          <div className="breeding-guide-card">
            <h3>3. Exemplos práticos de Grupos de Ovos</h3>
            <p>
              Um macho e uma fêmea geram ovos sempre que compartilham pelo menos um dos 15 Grupos de
              Ovos:
            </p>
            <table className="guide-example-table">
              <thead>
                <tr>
                  <th>Parceiro 1</th>
                  <th>Parceiro 2</th>
                  <th>Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="guide-poke-inline">
                      <img src={spriteUrl(131)} alt="Lapras" /> Lapras
                    </span>
                  </td>
                  <td>
                    <span className="guide-poke-inline">
                      <img src={spriteUrl(61)} alt="Poliwhirl" /> Poliwhirl
                    </span>
                  </td>
                  <td>✔ Compatíveis (Água 1)</td>
                </tr>
                <tr>
                  <td>
                    <span className="guide-poke-inline">
                      <img src={spriteUrl(131)} alt="Lapras" /> Lapras
                    </span>
                  </td>
                  <td>
                    <span className="guide-poke-inline">
                      <img src={spriteUrl(143)} alt="Snorlax" /> Snorlax
                    </span>
                  </td>
                  <td>✔ Compatíveis (Monstro)</td>
                </tr>
                <tr>
                  <td>
                    <span className="guide-poke-inline">
                      <img src={spriteUrl(131)} alt="Lapras" /> Lapras
                    </span>
                  </td>
                  <td>
                    <span className="guide-poke-inline">
                      <img src={spriteUrl(130)} alt="Gyarados" /> Gyarados
                    </span>
                  </td>
                  <td>✖ Incompatíveis (Água 1/Monstro vs Água 2/Dragão)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="breeding-guide-card">
            <h3>4. Pokémon sem gênero, exclusivos e Ditto</h3>
            <p>
              Pokémon sem gênero ou 100% machos (como <strong>Hitmonlee</strong>,{' '}
              <strong>Hitmonchan</strong> e <strong>Tauros</strong>) só geram ovos da própria
              espécie ao cruzar com <strong>Ditto</strong>. Lendários (<strong>Articuno</strong>,{' '}
              <strong>Zapdos</strong>, <strong>Moltres</strong>, <strong>Mewtwo</strong> e{' '}
              <strong>Mew</strong>), além de <strong>Nidorina</strong> e <strong>Nidoqueen</strong>,
              não podem cruzar.
            </p>
            <div className="genderless-strip">
              {[132, ...GENDERLESS_KANTO_IDS].map((id) => {
                const poke = BY_ID.get(id);
                if (!poke) return null;
                return (
                  <button
                    type="button"
                    key={id}
                    className="genderless-chip"
                    onClick={() => setParentAId(id)}
                  >
                    <img src={spriteUrl(id)} alt={poke.name} loading="lazy" />
                    <span>{poke.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
