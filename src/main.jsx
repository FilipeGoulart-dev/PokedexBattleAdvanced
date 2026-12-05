import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BookOpen,
  Map,
  Compass,
  Heart,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Search,
  SlidersHorizontal,
  Check,
  CheckCircle2,
  X,
  Menu,
  Sun,
  Moon,
  Flame,
  Leaf,
  Droplets,
  Zap,
  Shield,
  Sparkles,
  RotateCcw,
  Settings,
  ExternalLink,
  Info,
  VolumeX,
  Flag,
  MapPin,
  Trophy,
  Plus,
  Filter,
  LayoutGrid,
  List,
  Footprints,
  Target,
} from 'lucide-react';
import pokemon from './data/pokemon.json';
import { BASE } from './assetPath.js';
import { leaders, elite, chapters } from './data/guide';
import { typeNames, typeColors, pad, descriptions, filterPokemon } from './lib';
import WorldMap, { KantoDrawing } from './WorldMap';
import { defenseMatchups } from './typeChart';
import PokemonLocations from './PokemonLocations';
import wikiLocations from './data/pba-locations.js';
import TrainerProfileEditor from './TrainerProfileEditor.jsx';
import WelcomeOnboarding from './WelcomeOnboarding.jsx';
import {
  resolveTrainerProfile,
  trainerAvatarPath,
  DEFAULT_TRAINER_NAME,
  DEFAULT_TRAINER_AVATAR,
  hasCompletedOnboarding,
  markOnboardingCompleted,
} from './trainerProfile.js';
import TypeBadge from './TypeBadge.jsx';
import { MovesPage, ItemsPage } from './ReferenceCatalogues.jsx';
import { BreedingSimulatorPage } from './BreedingSimulator.jsx';
import { Swords, Backpack, Egg } from 'lucide-react';
import './styles.css';
import './dark-theme.css';

function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return Array.isArray(initial)
        ? Array.isArray(v)
          ? v
          : initial
        : typeof v === typeof initial
          ? v
          : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}
function Pokeball({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2.5" />
      <path d="M3 16h9m8 0h9" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
function PokemonCard({ p, favorite, caught, onFavorite, onOpen, list, still }) {
  return (
    <article
      className={`pokemon-card ${list ? 'list-card' : ''} card-${p.types[0].toLowerCase()}`}
      style={{ '--poke-color': typeColors[p.types[0]] }}
    >
      <button className="card-open" aria-label={`Ver detalhes de ${p.name}`} onClick={onOpen}>
        <div className="card-top">
          <span className="dex-number">Nº {pad(p.id)}</span>
          {caught && (
            <span className="caught-indicator">
              <Check size={12} /> Capturado
            </span>
          )}
        </div>
        <div className="pokemon-stage">
          <div className="stage-orbit" />
          <img
            src={still ? `${BASE}sprites/${p.id}.png` : `${BASE}pokemon/${p.id}.gif`}
            alt={p.name}
            loading="lazy"
          />
        </div>
        <div className="card-bottom">
          <div>
            <h3>{p.name}</h3>
            <div className="type-row">
              {p.types.map((t) => (
                <TypeBadge key={t} type={t} />
              ))}
            </div>
          </div>
          <span className="card-arrow">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </button>
      <button
        className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
        onClick={onFavorite}
        aria-label={`${favorite ? 'Remover' : 'Adicionar'} ${p.name} ${favorite ? 'dos' : 'aos'} favoritos`}
        aria-pressed={favorite}
      >
        <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
      </button>
    </article>
  );
}
function Modal({ onClose, children, className = '', label }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    function key(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const els = ref.current?.querySelectorAll('button,input,select,a[href],[tabindex="0"]');
        if (!els?.length) return;
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener('keydown', key);
      prev?.focus();
    };
  }, [onClose]);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`modal ${className}`}
      >
        <button className="modal-close icon-button" onClick={onClose} aria-label="Fechar janela">
          <X size={20} />
        </button>
        {children}
      </section>
    </div>
  );
}
function PokemonDetail({
  p,
  onClose,
  caught,
  favorite,
  toggleCaught,
  toggleFavorite,
  onSelect,
  still,
  initialTab = 'about',
}) {
  const [tab, setTab] = useState(initialTab);
  const prev = p.evolution.prev && pokemon.find((x) => x.id === Number(p.evolution.prev[0]));
  const next = (p.evolution.next || [])
    .map(([id, method]) => ({ p: pokemon.find((x) => x.id === Number(id)), method }))
    .filter((x) => x.p);
  return (
    <Modal onClose={onClose} className="pokemon-modal" label={`Detalhes de ${p.name}`}>
      <div className="detail-hero" style={{ '--poke-color': typeColors[p.types[0]] }}>
        <span className="eyebrow">
          POKÉDEX DE KANTO <span>· Nº {pad(p.id)}</span>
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
      </div>
      <div className="detail-tabs" role="tablist">
        {[
          ['about', 'Informações'],
          ['locations', 'Onde encontrar'],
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
            <div className="detail-section-label">HABILIDADES DA GERAÇÃO III</div>
            <div className="abilities">
              {p.abilities.map((a) => (
                <span key={a}>
                  <Sparkles size={14} />
                  {a}
                </span>
              ))}
            </div>
            <h3>
              Atributos base <span>FR / LG</span>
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
        {tab !== 'locations' && (
          <p className="source-note">
            <Info size={13} />
            Localizações: PBA Wiki, a partir do Markdown fornecido. Atributos e evoluções:
            referência de FireRed/LeafGreen. Sprites animados: Black/White; sprites estáticos:
            FR/LG.
          </p>
        )}
      </div>
      <div className="detail-pagination">
        <button disabled={p.id === 1} onClick={() => onSelect(p.id - 1)}>
          <ChevronLeft size={16} /> Anterior
        </button>
        <span>{pad(p.id)} / 151</span>
        <button disabled={p.id === 151} onClick={() => onSelect(p.id + 1)}>
          Próximo <ChevronRight size={16} />
        </button>
      </div>
    </Modal>
  );
}
function TrainerCard({ trainer, onPokemon }) {
  return (
    <article className="trainer-card">
      <div className="trainer-overview">
        <div className="trainer-portrait" style={{ '--poke-color': typeColors[trainer.type] }}>
          <img src={`${BASE}trainers/${trainer.id}.png`} alt={trainer.name} />
        </div>
        <div>
          <span className="eyebrow">
            {trainer.badge ? `INSÍGNIA ${trainer.badge.toUpperCase()}` : trainer.city.toUpperCase()}
          </span>
          <h3>{trainer.name}</h3>
          <p>{trainer.badge ? trainer.city : 'Liga Pokémon'}</p>
          <TypeBadge type={trainer.type} />
        </div>
        <span className="trainer-level">Nv. {trainer.level}</span>
      </div>
      <div className="trainer-team">
        {trainer.team.map(([id, level], i) => (
          <button
            key={`${id}-${i}`}
            onClick={() => onPokemon(id)}
            title={`Ver ${pokemon[id - 1].name}`}
          >
            <img src={`${BASE}sprites/${id}.png`} alt={pokemon[id - 1].name} />
            <strong>{pokemon[id - 1].name}</strong>
            <small>Nv. {level}</small>
          </button>
        ))}
      </div>
      <div className="trainer-tip">
        <Sparkles size={17} />
        <p>{trainer.tip}</p>
      </div>
      {trainer.id === 'champion_rival' && (
        <p className="fine-print">
          Acima: três membros fixos. A equipe completa depende da escolha do inicial.
        </p>
      )}
    </article>
  );
}
function Guide({ progress, setProgress, chapter, setChapter, onPokemon, onLeaders }) {
  const current = chapters.find((c) => c.id === chapter) || chapters[0];
  const toggle = (id) =>
    setProgress((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  return (
    <section>
      <div className="page-title">
        <div>
          <div className="eyebrow">UM PASSO DE CADA VEZ</div>
          <h1>A sua jornada por Kanto.</h1>
          <p>Do primeiro parceiro ao Hall da Fama. Vamos juntos?</p>
        </div>
        <span className="reference-chip">
          <BookOpen size={14} /> Roteiro de referência · FR/LG
        </span>
      </div>
      <div className="guide-intro">
        <div>
          <span className="round-icon">
            <Flag size={20} />
          </span>
          <div>
            <strong>Cada conquista conta.</strong>
            <p>Marque as etapas concluídas e continue de onde parou.</p>
          </div>
        </div>
        <span>
          {progress.length} de {chapters.length} etapas
        </span>
        <div className="progress-track">
          <i style={{ width: `${(progress.length / chapters.length) * 100}%` }} />
        </div>
      </div>
      <div className="guide-layout">
        <aside className="chapter-list">
          {chapters.map((c) => (
            <button
              className={`${chapter === c.id ? 'active' : ''} ${progress.includes(c.id) ? 'completed' : ''}`}
              key={c.id}
              onClick={() => setChapter(c.id)}
            >
              <span className="chapter-number">
                {progress.includes(c.id) ? <Check size={15} /> : String(c.id).padStart(2, '0')}
              </span>
              <span>
                <strong>{c.title}</strong>
                <small>{c.tag}</small>
              </span>
              <ChevronRight size={14} />
            </button>
          ))}
        </aside>
        <article className="chapter-content">
          <div className="chapter-art">
            <div>
              <span className="eyebrow">
                ETAPA {pad(current.id)} · {current.tag.toUpperCase()}
              </span>
              <h2>{current.title}</h2>
              <p>
                <MapPin size={14} />
                {current.area}
              </p>
            </div>
            <img
              className="chapter-trainer"
              src={`${BASE}trainers/${current.trainer}.png`}
              alt={current.trainer.replaceAll('_', ' ')}
            />
            <img
              className="chapter-pokemon"
              src={`${BASE}sprites/${current.pokemon}.png`}
              alt={pokemon[current.pokemon - 1].name}
            />
          </div>
          <div className="chapter-body">
            <h3>O que fazer nesta etapa</h3>
            <ol className="step-list">
              {current.steps.map((s, i) => (
                <li key={s}>
                  <span>{i + 1}</span>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
            <div className="beginner-tip">
              <span>
                <Sparkles size={18} /> DICA DE TREINADOR
              </span>
              <p>{current.tip}</p>
            </div>
            <div className="chapter-related">
              <button className="secondary-button" onClick={() => onPokemon(current.pokemon)}>
                <Pokeball size={18} /> Conhecer {pokemon[current.pokemon - 1].name}
                <ArrowUpRight size={15} />
              </button>
              <button className="text-button" onClick={onLeaders}>
                Ver adversários <ArrowRight size={15} />
              </button>
            </div>
            <button
              className={`complete-chapter ${progress.includes(chapter) ? 'done' : ''}`}
              onClick={() => toggle(chapter)}
            >
              <CheckCircle2 size={18} />
              {progress.includes(chapter)
                ? 'Etapa concluída · clique para desfazer'
                : 'Marcar etapa como concluída'}
            </button>
            <div className="chapter-navigation">
              <button disabled={chapter === 1} onClick={() => setChapter((c) => c - 1)}>
                <ChevronLeft size={16} /> Etapa anterior
              </button>
              <button
                disabled={chapter === chapters.length}
                onClick={() => setChapter((c) => c + 1)}
              >
                Próxima etapa <ChevronRight size={16} />
              </button>
            </div>
            <p className="source-note">
              <Info size={14} />
              Este roteiro segue FireRed/LeafGreen. A ordem de eventos e os requisitos de Battle
              Advanced precisam ser confirmados na versão que você joga.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
function App() {
  const initialPage = () => {
    const p = window.location.hash.slice(1);
    return [
      'pokedex',
      'map',
      'guide',
      'leaders',
      'favorites',
      'moves',
      'items',
      'breeding',
    ].includes(p)
      ? p
      : 'pokedex';
  };
  const [page, setPage] = useState(initialPage),
    [mobileMenu, setMobileMenu] = useState(false),
    [search, setSearch] = useState(''),
    [type, setType] = useState('all'),
    [status, setStatus] = useState('all'),
    [sort, setSort] = useState('number'),
    [limit, setLimit] = useState(12),
    [layout, setLayout] = useState('grid'),
    [showFilters, setShowFilters] = useState(false),
    [selected, setSelected] = useState(null),
    [detailInitialTab, setDetailInitialTab] = useState('about'),
    [settings, setSettings] = useState(false),
    [editingProfile, setEditingProfile] = useState(false),
    [about, setAbout] = useState(false),
    [toast, setToast] = useState(''),
    [chapter, setChapter] = useState(1),
    [trainerTab, setTrainerTab] = useState('gyms');
  const [trainerName, setTrainerName] = useSaved('pokeatlas-trainer-name', DEFAULT_TRAINER_NAME);
  const [trainerAvatar, setTrainerAvatar] = useSaved(
    'pokeatlas-trainer-avatar',
    DEFAULT_TRAINER_AVATAR,
  );
  const [showOnboarding, setShowOnboarding] = useState(() => !hasCompletedOnboarding());
  const profile = resolveTrainerProfile(trainerName, trainerAvatar);
  const [caught, setCaught] = useSaved('pokeatlas-caught', []),
    [favorites, setFavorites] = useSaved('pokeatlas-favorites', []),
    [progress, setProgress] = useSaved('pokeatlas-progress', []),
    [dark, setDark] = useSaved(
      'pokeatlas-dark',
      window.matchMedia('(prefers-color-scheme: dark)').matches,
    ),
    [reduced, setReduced] = useSaved(
      'pokeatlas-still',
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  const flash = (message) => setToast(message);
  const navigate = (p) => {
    setPage(p);
    window.location.hash = p;
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  useEffect(() => {
    const update = () => setPage(initialPage());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#141e1d' : '#f8f9f6');
    document.documentElement.classList.toggle('still-pokemon', reduced);
  }, [dark, reduced]);
  useEffect(() => {
    setLimit(12);
  }, [search, type, status, sort, page]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2800);
    return () => clearTimeout(t);
  }, [toast]);
  const toggleFavorite = (id) =>
    setFavorites((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  const toggleCaught = (id) => {
    setCaught((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
    flash(
      caught.includes(id)
        ? 'Captura removida do seu registro.'
        : `${pokemon[id - 1].name} registrado. Mais um para a coleção!`,
    );
  };
  const list = filterPokemon(pokemon, {
    search,
    type,
    status: page === 'favorites' ? 'favorites' : status,
    caught,
    favorites,
    sort,
  });
  const activeChapter =
    chapters.find((c) => !progress.includes(c.id)) || chapters[chapters.length - 1];
  const nav = [
    ['pokedex', 'Pokédex', BookOpen],
    ['map', 'Mapa de Kanto', Map],
    ['guide', 'Guia da jornada', Compass],
    ['leaders', 'Líderes e adversários', Shield],
    ['moves', 'Golpes', Swords],
    ['items', 'Itens', Backpack],
    ['breeding', 'PokeCriação', Egg],
    ['favorites', 'Meus favoritos', Heart],
  ];
  const title = {
    pokedex: 'Pokédex',
    map: 'Mapa de Kanto',
    guide: 'Guia da jornada',
    leaders: 'Líderes e adversários',
    favorites: 'Meus favoritos',
    moves: 'Golpes',
    items: 'Itens',
    breeding: 'PokeCriação',
  }[page];
  const completeOnboarding = (targetPage) => {
    markOnboardingCompleted();
    setShowOnboarding(false);
    if (targetPage) {
      navigate(targetPage);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  if (showOnboarding) {
    return (
      <WelcomeOnboarding
        profile={profile}
        dark={dark}
        onToggleDark={() => setDark(!dark)}
        onSaveProfile={(nextName, nextAvatar) => {
          setTrainerName(nextName);
          setTrainerAvatar(nextAvatar);
        }}
        onComplete={completeOnboarding}
      />
    );
  }
  return (
    <div className="app">
      <aside className={`sidebar ${mobileMenu ? 'mobile-open' : ''}`}>
        <a
          className="brand"
          href="#pokedex"
          onClick={(e) => {
            e.preventDefault();
            navigate('pokedex');
          }}
        >
          <span className="brand-mark">
            <Pokeball size={30} />
          </span>
          <span>
            Poké<span className="brand-light">Atlas</span>
            <small>BATTLE ADVANCED</small>
          </span>
        </a>
        <div className="sidebar-caption">SEU COMPANHEIRO DE JORNADA</div>
        <nav>
          {nav.map(([id, label, Icon]) => (
            <button
              key={id}
              className={page === id ? 'nav-link active' : 'nav-link'}
              onClick={() => navigate(id)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {id === 'pokedex' ? (
                <span className="nav-count">151</span>
              ) : id === 'favorites' && favorites.length > 0 ? (
                <span className="nav-count">{favorites.length}</span>
              ) : null}
            </button>
          ))}
        </nav>
        <div className="sidebar-progress">
          <div className="collection-icon">
            <Pokeball size={23} />
            <span className="tiny-stars">✦</span>
          </div>
          <h3>Sua coleção, sua história.</h3>
          <p>Cada Pokémon é uma nova descoberta.</p>
          <div className="collection-label">
            <span>Pokémon capturados</span>
            <strong>
              {caught.length}
              <small> / 151</small>
            </strong>
          </div>
          <div className="progress-track">
            <i style={{ width: `${(caught.length / 151) * 100}%` }} />
          </div>
          <button
            onClick={() => {
              setStatus('caught');
              navigate('pokedex');
              setTimeout(
                () =>
                  document.querySelector('#pokemon-list')?.scrollIntoView({ behavior: 'smooth' }),
                80,
              );
            }}
          >
            Ver minha coleção <ArrowRight size={14} />
          </button>
        </div>
        <div className="sidebar-bottom">
          <button onClick={() => setSettings(true)}>
            <Settings size={17} />
            Preferências
          </button>
          <button onClick={() => setAbout(true)}>
            <Info size={17} />
            Sobre o projeto <ArrowUpRight size={14} />
          </button>
          <div className="sidebar-footer">
            <span className="live-dot" /> Criado por{' '}
            <a href="https://github.com/FilipeGoulart-dev" target="_blank" rel="noreferrer">
              Filipe Goulart
            </a>
            <small>Projeto de fã · Não oficial</small>
          </div>
        </div>
      </aside>
      {mobileMenu && (
        <button
          className="mobile-scrim"
          aria-label="Fechar menu"
          onClick={() => setMobileMenu(false)}
        />
      )}
      <div className="app-body">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-button mobile-toggle"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Abrir menu"
            >
              <Menu size={21} />
            </button>
            <span>Seu guia de Kanto</span>
            <ChevronRight size={13} />
            <strong>{title}</strong>
          </div>
          <div className="topbar-right">
            <span className="edition-label">
              <span className="live-dot" /> 1ª geração · Kanto
            </span>
            <button
              className="icon-button theme-toggle"
              onClick={() => setDark(!dark)}
              aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="trainer-profile-button"
              onClick={() => setEditingProfile(true)}
              aria-label={`Personalizar treinador: ${profile.name}`}
              title="Personalizar nome e avatar"
            >
              <span className="profile-avatar">
                <img
                  src={trainerAvatarPath(profile.avatar)}
                  alt={`Avatar: ${profile.avatar.name}`}
                />
              </span>
              <span className="profile-text">
                <strong>Olá, {profile.name}!</strong>
                <small>
                  Editar meu treinador <ChevronDown size={10} />
                </small>
              </span>
            </button>
          </div>
        </header>
        <main className="main-content">
          {(page === 'pokedex' || page === 'favorites') && (
            <>
              <section className="hero">
                <div className="hero-copy">
                  <div className="hero-kicker">
                    <span /> O SEU GUIA PARA POKÉMON BATTLE ADVANCED
                  </div>
                  <h1>
                    Uma região inteira.
                    <br />
                    <span>Infinitas aventuras.</span>
                  </h1>
                  <p>
                    Conheça seus parceiros, descubra novos caminhos
                    <br className="desktop-break" /> e escreva a sua história em Kanto.
                  </p>
                  <div className="hero-actions">
                    <button className="dark-button" onClick={() => navigate('guide')}>
                      Começar minha jornada <ArrowUpRight size={16} />
                    </button>
                    <button className="hero-map-link" onClick={() => navigate('map')}>
                      <Map size={16} />
                      Explorar o mapa <ArrowRight size={15} />
                    </button>
                  </div>
                  <div className="hero-meta">
                    <span>
                      <Pokeball size={15} />
                      <strong>151</strong> Pokémon
                    </span>
                    <i />
                    <span>
                      <Flag size={14} />
                      <strong>8</strong> ginásios
                    </span>
                    <i />
                    <span>
                      <Compass size={14} />
                      <strong>Uma</strong> grande jornada
                    </span>
                  </div>
                </div>
                <div className="hero-art">
                  <span className="hero-ring ring-one" />
                  <span className="hero-ring ring-two" />
                  <span className="hero-ring ring-three" />
                  <span className="hero-spark spark-one">✦</span>
                  <span className="hero-spark spark-two">✧</span>
                  <span className="hero-spark spark-three">+</span>
                  <div className="hero-number">#006</div>
                  <img src={`${BASE}art/6.png`} alt="Charizard, o Pokémon de Fogo e Voador" />
                  <div className="hero-pokemon-tag">
                    <span className="fire-medallion">
                      <Flame size={17} />
                    </span>
                    <div>
                      <strong>Charizard</strong>
                      <span>O céu é só o começo.</span>
                    </div>
                    <span className="tag-number">Nº 006</span>
                  </div>
                </div>
              </section>
              <div className="dex-layout">
                <section className="dex-section" id="pokemon-list">
                  <div className="section-heading dex-heading">
                    <div>
                      <div className="eyebrow">
                        {page === 'favorites'
                          ? 'SEUS PARCEIROS PREFERIDOS'
                          : 'ENCONTRE O SEU PRÓXIMO PARCEIRO'}
                      </div>
                      <h2>
                        {page === 'favorites' ? 'Meus favoritos' : 'Pokédex de Kanto'}{' '}
                        <span>{page === 'favorites' ? favorites.length : '151'} Pokémon</span>
                      </h2>
                    </div>
                    <div className="view-switch">
                      <button
                        aria-label="Visualizar em grade"
                        className={layout === 'grid' ? 'active' : ''}
                        onClick={() => setLayout('grid')}
                      >
                        <LayoutGrid size={16} />
                      </button>
                      <button
                        aria-label="Visualizar em lista"
                        className={layout === 'list' ? 'active' : ''}
                        onClick={() => setLayout('list')}
                      >
                        <List size={17} />
                      </button>
                    </div>
                  </div>
                  <div className="dex-toolbar">
                    <label className="search-box">
                      <Search size={18} />
                      <input
                        aria-label="Buscar Pokémon"
                        placeholder="Buscar por nome ou número..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                      {search && (
                        <button aria-label="Limpar busca" onClick={() => setSearch('')}>
                          <X size={14} />
                        </button>
                      )}
                    </label>
                    <div className="type-select">
                      <span
                        className="select-type-dot"
                        style={{ background: type === 'all' ? '#8e938a' : typeColors[type] }}
                      />
                      <select
                        aria-label="Filtrar por tipo"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                      >
                        <option value="all">Todos os tipos</option>
                        {Object.keys(typeColors)
                          .filter((t) => pokemon.some((p) => p.types.includes(t)))
                          .map((t) => (
                            <option value={t} key={t}>
                              {typeNames[t]}
                            </option>
                          ))}
                      </select>
                    </div>
                    <button
                      className={`filter-button ${showFilters || status !== 'all' ? 'active' : ''}`}
                      onClick={() => setShowFilters(!showFilters)}
                      aria-expanded={showFilters}
                    >
                      <SlidersHorizontal size={16} />
                      <span>Filtros</span>
                      {status !== 'all' && <i />}
                    </button>
                  </div>
                  {showFilters && (
                    <div className="expanded-filters">
                      <label>
                        Status da coleção
                        <select value={status} onChange={(e) => setStatus(e.target.value)}>
                          <option value="all">Todos os Pokémon</option>
                          <option value="caught">Capturados</option>
                          <option value="missing">Não capturados</option>
                          <option value="favorites">Favoritos</option>
                        </select>
                      </label>
                      <button
                        className="text-button"
                        onClick={() => {
                          setSearch('');
                          setType('all');
                          setStatus('all');
                          setSort('number');
                        }}
                      >
                        <RotateCcw size={14} />
                        Limpar filtros
                      </button>
                    </div>
                  )}
                  <div className="results-line">
                    <span>
                      Mostrando <strong>{Math.min(limit, list.length)}</strong> de {list.length}{' '}
                      Pokémon {status === 'caught' && 'capturados'}
                    </span>
                    <label>
                      Ordenar por:{' '}
                      <select
                        aria-label="Ordenar Pokémon"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                      >
                        <option value="number">Nº da Pokédex</option>
                        <option value="name">Nome (A–Z)</option>
                        <option value="total">Total de atributos</option>
                      </select>
                    </label>
                  </div>
                  {list.length ? (
                    <div className={`pokemon-grid ${layout === 'list' ? 'is-list' : ''}`}>
                      {list.slice(0, limit).map((p) => (
                        <PokemonCard
                          key={p.id}
                          still={reduced}
                          p={p}
                          list={layout === 'list'}
                          favorite={favorites.includes(p.id)}
                          caught={caught.includes(p.id)}
                          onOpen={() => setSelected(p.id)}
                          onFavorite={() => toggleFavorite(p.id)}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <Pokeball size={45} />
                      <h3>
                        {page === 'favorites'
                          ? 'Seus favoritos moram aqui.'
                          : 'Nenhum Pokémon por aqui.'}
                      </h3>
                      <p>
                        {page === 'favorites'
                          ? 'Toque no coração de um Pokémon para guardá-lo nesta lista.'
                          : 'Tente outro nome, número ou combinação de filtros.'}
                      </p>
                      <button
                        className="secondary-button"
                        onClick={() => {
                          setSearch('');
                          setType('all');
                          setStatus('all');
                          if (page === 'favorites') navigate('pokedex');
                        }}
                      >
                        {page === 'favorites' ? 'Explorar a Pokédex' : 'Limpar filtros'}
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  )}
                  {limit < list.length && (
                    <div className="load-more">
                      <button className="secondary-button" onClick={() => setLimit((n) => n + 12)}>
                        Descobrir mais Pokémon <Plus size={16} />
                      </button>
                      <span>
                        {Math.min(limit, list.length)} de {list.length} descobertas à vista
                      </span>
                    </div>
                  )}
                </section>
                <aside className="right-rail">
                  <section className="journey-card">
                    <div className="rail-eyebrow">
                      <span>
                        <Compass size={16} /> SUA JORNADA
                      </span>
                      <span className="mini-tag">PASSO A PASSO</span>
                    </div>
                    <h3>
                      {progress.length === chapters.length
                        ? 'Você chegou longe!'
                        : 'Todo mestre começa\nem algum lugar.'}
                    </h3>
                    <p>
                      {progress.length
                        ? `Continue sua aventura: ${activeChapter.title.toLowerCase()}.`
                        : 'Do primeiro Pokémon à Liga. Um guia para não perder nenhum passo.'}
                    </p>
                    <div className="journey-progress-label">
                      <span>Seu progresso</span>
                      <strong>{Math.round((progress.length / chapters.length) * 100)}%</strong>
                    </div>
                    <div className="progress-track">
                      <i style={{ width: `${(progress.length / chapters.length) * 100}%` }} />
                    </div>
                    <div className="journey-next">
                      <span className="chapter-number">
                        {String(activeChapter.id).padStart(2, '0')}
                      </span>
                      <span>
                        <strong>{activeChapter.title}</strong>
                        <small>{activeChapter.area.split(' → ')[0]}</small>
                      </span>
                    </div>
                    <button
                      className="rail-button"
                      onClick={() => {
                        setChapter(activeChapter.id);
                        navigate('guide');
                      }}
                    >
                      {progress.length ? 'Continuar jornada' : 'Abrir guia da jornada'}
                      <ArrowRight size={16} />
                    </button>
                  </section>
                  <section className="map-preview-card">
                    <div className="rail-eyebrow">
                      <span>
                        <Map size={16} /> CADA CAMINHO, UMA HISTÓRIA
                      </span>
                    </div>
                    <h3>O seu mundo é Kanto.</h3>
                    <p>Encontre cidades, rotas e o seu próximo destino.</p>
                    <button
                      className="mini-map"
                      aria-label="Abrir mapa interativo de Kanto"
                      onClick={() => navigate('map')}
                    >
                      <KantoDrawing compact />
                      <span>
                        <MapPin size={11} /> KANTO
                      </span>
                    </button>
                    <button className="map-open-link" onClick={() => navigate('map')}>
                      Explorar mapa interativo <ArrowUpRight size={16} />
                    </button>
                  </section>
                  <section className="tip-card">
                    <span className="tip-icon">
                      <Sparkles size={18} />
                    </span>
                    <div>
                      <h4>Uma ajudinha no começo</h4>
                      <p>
                        A vantagem de tipo pode mudar uma batalha. Conheça seu adversário antes do
                        desafio.
                      </p>
                      <button onClick={() => navigate('leaders')}>
                        Conhecer os líderes <ArrowRight size={14} />
                      </button>
                    </div>
                  </section>
                  <div className="data-note">
                    <Shield size={17} />
                    <p>
                      Fontes separadas, dados mais claros.
                      <br />
                      <strong>Locais: PBA Wiki · demais dados: FR/LG.</strong>
                      <button onClick={() => setAbout(true)}>
                        Entenda as referências <ArrowUpRight size={12} />
                      </button>
                    </p>
                  </div>
                </aside>
              </div>
            </>
          )}
          {page === 'moves' && <MovesPage />}
          {page === 'items' && <ItemsPage />}
          {page === 'breeding' && <BreedingSimulatorPage onPokemon={setSelected} />}
          {page === 'map' && (
            <WorldMap
              onPokemon={(id) => {
                setDetailInitialTab('locations');
                setSelected(id);
              }}
              onGuide={(id) => {
                setChapter(id);
                navigate('guide');
              }}
            />
          )}
          {page === 'guide' && (
            <Guide
              progress={progress}
              setProgress={setProgress}
              chapter={chapter}
              setChapter={setChapter}
              onPokemon={setSelected}
              onLeaders={() => navigate('leaders')}
            />
          )}
          {page === 'leaders' && (
            <section>
              <div className="page-title">
                <div>
                  <div className="eyebrow">CONHEÇA O PRÓXIMO DESAFIO</div>
                  <h1>Prepare-se para a batalha.</h1>
                  <p>Equipes, vantagens e dicas para os encontros que marcam a jornada.</p>
                </div>
                <span className="reference-chip">
                  <Shield size={14} /> Equipes originais · FR/LG
                </span>
              </div>
              <div className="leaders-banner">
                <Trophy size={29} />
                <div>
                  <h3>Não é só sobre força. É sobre estratégia.</h3>
                  <p>Explore os tipos do adversário, equilibre sua equipe e leve itens de cura.</p>
                </div>
                <img src={`${BASE}sprites/25.png`} alt="Pikachu" />
              </div>
              <div className="leader-tabs">
                <button
                  className={trainerTab === 'gyms' ? 'active' : ''}
                  onClick={() => setTrainerTab('gyms')}
                >
                  Líderes de ginásio <span>8</span>
                </button>
                <button
                  className={trainerTab === 'elite' ? 'active' : ''}
                  onClick={() => setTrainerTab('elite')}
                >
                  Liga Pokémon <span>5</span>
                </button>
                <button
                  className={trainerTab === 'rivals' ? 'active' : ''}
                  onClick={() => setTrainerTab('rivals')}
                >
                  Rival e Equipe Rocket
                </button>
              </div>
              {trainerTab === 'rivals' ? (
                <div className="rival-grid">
                  <article className="story-card">
                    <img src={`${BASE}trainers/rival_early.png`} alt="Blue, seu rival" />
                    <h2>Blue, seu rival</h2>
                    <p>
                      Escolhe o inicial com vantagem sobre o seu. Os encontros importantes acontecem
                      no laboratório, na Rota 22, em Cerulean, no S.S. Anne, na Pokémon Tower, na
                      Silph Co. e antes da Liga.
                    </p>
                    <h4>Seu inicial → inicial do rival</h4>
                    <div className="rival-starters">
                      {[
                        [1, 4],
                        [4, 7],
                        [7, 1],
                      ].map(([a, b]) => (
                        <div key={a}>
                          <button onClick={() => setSelected(a)}>
                            <img src={`${BASE}sprites/${a}.png`} alt={pokemon[a - 1].name} />
                            {pokemon[a - 1].name}
                          </button>
                          <ArrowRight size={15} />
                          <button onClick={() => setSelected(b)}>
                            <img src={`${BASE}sprites/${b}.png`} alt={pokemon[b - 1].name} />
                            {pokemon[b - 1].name}
                          </button>
                        </div>
                      ))}
                    </div>
                    <p className="info-note">
                      A equipe muda durante a história. As imagens mostram os iniciais; nas fases
                      seguintes eles evoluem.
                    </p>
                  </article>
                  <article className="story-card">
                    <img src={`${BASE}trainers/giovanni.png`} alt="Giovanni" />
                    <h2>Giovanni e a Equipe Rocket</h2>
                    <p>
                      Os confrontos principais com Giovanni acontecem no Rocket Hideout de Celadon,
                      na Silph Co. e no ginásio de Viridian.
                    </p>
                    <div className="story-pokemon">
                      {[95, 111, 31, 34].map((id) => (
                        <button onClick={() => setSelected(id)} key={id}>
                          <img src={`${BASE}sprites/${id}.png`} alt={pokemon[id - 1].name} />
                          <span>{pokemon[id - 1].name}</span>
                        </button>
                      ))}
                    </div>
                    <div className="beginner-tip">
                      <span>
                        <Sparkles size={16} /> PLANEJE SUA EQUIPE
                      </span>
                      <p>
                        Água e Planta ajudam contra a base de Pedra e Terra de Giovanni. Na Silph
                        Co., cuidado também com Kangaskhan. Veja o último ginásio na aba de líderes.
                      </p>
                    </div>
                    <button
                      className="secondary-button"
                      onClick={() => {
                        setChapter(8);
                        navigate('guide');
                      }}
                    >
                      Ver a etapa da Silph Co.
                      <ArrowRight size={16} />
                    </button>
                  </article>
                </div>
              ) : (
                <div className="trainers-grid">
                  {(trainerTab === 'gyms' ? leaders : elite).map((t) => (
                    <TrainerCard trainer={t} key={t.id} onPokemon={setSelected} />
                  ))}
                </div>
              )}
              <p className="source-note">
                <Info size={14} />
                Referência: primeiras batalhas de FireRed/LeafGreen, sem rematches. Battle Advanced
                possui combate e balanceamento próprios; equipes e níveis precisam de confirmação.
              </p>
            </section>
          )}
          <footer className="main-footer">
            <span>
              <Pokeball size={15} /> Criado por{' '}
              <a href="https://github.com/FilipeGoulart-dev" target="_blank" rel="noreferrer">
                Filipe Goulart
              </a>{' '}
              · A sua próxima descoberta está logo ali.
            </span>
            <span>
              Feito por fãs, para treinadores.{' '}
              <button onClick={() => setAbout(true)}>
                Sobre & créditos <ArrowUpRight size={12} />
              </button>
            </span>
          </footer>
        </main>
      </div>
      {selected && (
        <PokemonDetail
          key={selected}
          still={reduced}
          p={pokemon[selected - 1]}
          initialTab={detailInitialTab}
          onClose={() => {
            setSelected(null);
            setDetailInitialTab('about');
          }}
          caught={caught.includes(selected)}
          favorite={favorites.includes(selected)}
          toggleCaught={() => toggleCaught(selected)}
          toggleFavorite={() => toggleFavorite(selected)}
          onSelect={setSelected}
        />
      )}
      {editingProfile && (
        <Modal
          onClose={() => setEditingProfile(false)}
          label="Personalizar treinador"
          className="trainer-profile-modal"
        >
          <TrainerProfileEditor
            profile={profile}
            onCancel={() => setEditingProfile(false)}
            onSave={(name, avatar) => {
              setTrainerName(name);
              setTrainerAvatar(avatar);
              setEditingProfile(false);
              flash('Perfil do treinador atualizado!');
            }}
          />
        </Modal>
      )}
      {settings && (
        <Modal onClose={() => setSettings(false)} label="Preferências" className="settings-modal">
          <div className="eyebrow">DO SEU JEITO</div>
          <h2>Preferências</h2>
          <p className="subtle">Suas escolhas e conquistas ficam salvas neste navegador.</p>
          <button
            className="settings-profile-button"
            onClick={() => {
              setSettings(false);
              setEditingProfile(true);
            }}
          >
            <img src={trainerAvatarPath(profile.avatar)} alt="" />
            <span>
              <strong>{profile.name}</strong>
              <small>Personalizar nome e avatar</small>
            </span>
            <ArrowUpRight size={17} />
          </button>
          <label className="setting-row">
            <span>
              <Moon size={19} />
              <span>
                <strong>Tema escuro</strong>
                <small>Uma luz mais suave para explorar.</small>
              </span>
            </span>
            <input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} />
          </label>
          <label className="setting-row">
            <span>
              <VolumeX size={19} />
              <span>
                <strong>Usar sprites estáticos</strong>
                <small>Desativa os Pokémon animados nos cards.</small>
              </span>
            </span>
            <input
              type="checkbox"
              checked={reduced}
              onChange={(e) => setReduced(e.target.checked)}
            />
          </label>
          <div className="settings-stats">
            <span>
              <strong>{caught.length}</strong>capturas
            </span>
            <span>
              <strong>{favorites.length}</strong>favoritos
            </span>
            <span>
              <strong>{progress.length}</strong>etapas
            </span>
          </div>
          <button
            className="secondary-button"
            style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}
            onClick={() => {
              setSettings(false);
              setShowOnboarding(true);
            }}
          >
            <Sparkles size={15} />
            Rever tela de boas-vindas
          </button>
          <button
            className="danger-button"
            onClick={() => {
              if (
                window.confirm(
                  'Apagar capturas, favoritos e etapas concluídas deste navegador? Esta ação não pode ser desfeita.',
                )
              ) {
                setCaught([]);
                setFavorites([]);
                setProgress([]);
                flash('Seu progresso foi reiniciado. Uma nova aventura começa!');
              }
            }}
          >
            <RotateCcw size={16} />
            Reiniciar meu progresso
          </button>
        </Modal>
      )}
      {about && (
        <Modal onClose={() => setAbout(false)} label="Sobre o PokéAtlas" className="about-modal">
          <span className="brand-mark">
            <Pokeball size={30} />
          </span>
          <div className="eyebrow">FEITO POR FÃS, PARA TREINADORES</div>
          <h2>Um atlas. Muitas descobertas.</h2>
          <p>
            PokéAtlas é um guia independente para acompanhar sua aventura em Pokémon Battle
            Advanced, de Daigan Games.
          </p>
          <div className="author-credit-card">
            <div className="eyebrow">IDEALIZAÇÃO E DESENVOLVIMENTO</div>
            <strong>Filipe Goularte de Andrade Resende</strong>
            <p>
              Projeto criado e mantido por <strong>@FilipeGoulart-dev</strong> para reunir em um
              único guia offline a Pokédex de Kanto, o Mapa Isométrico interativo com plaquinhas, os
              catálogos de Golpes e Itens e o simulador de PokeCriação.
            </p>
            <div className="author-credit-links">
              <a href="https://github.com/FilipeGoulart-dev" target="_blank" rel="noreferrer">
                GitHub · @FilipeGoulart-dev <ExternalLink size={12} />
              </a>
              <a
                href="https://github.com/FilipeGoulart-dev/PokedexBattleAdvanced"
                target="_blank"
                rel="noreferrer"
              >
                Repositório do Projeto <ExternalLink size={12} />
              </a>
            </div>
          </div>
          <div className="info-note">
            <Shield size={21} />
            <p>
              <strong>Cada informação tem sua fonte.</strong>
              <br />
              As localizações são lidas do Markdown fornecido, extraído da PBA Wiki. A base cobre os
              151 Pokémon de Kanto; ausência de encontro registrado não significa impossibilidade de
              obtenção. Tipos, atributos, evoluções, equipes, grupos de ovos e roteiro seguem como
              referência de FireRed/LeafGreen. Este não é um guia oficial do fangame.
            </p>
          </div>
          <h3>Fontes e créditos</h3>
          <ul className="sources-list">
            <li>
              <a href={wikiLocations.source.url} target="_blank" rel="noreferrer">
                PBA Wiki · localizações de Battle Advanced <ExternalLink size={14} />
              </a>
              <span>
                Dados do arquivo {wikiLocations.source.fileName}:{' '}
                {wikiLocations.coverage.includedSpecies} Pokémon de Kanto e{' '}
                {wikiLocations.coverage.includedRecords.toLocaleString('pt-BR')} registros de
                aparição. O arquivo é lido localmente, sem consultas à rede. Nomes, níveis, chances
                e horários são preservados conforme o Markdown.
              </span>
            </li>
            <li>
              <a href="https://www.patreon.com/cw/DaiganGames" target="_blank" rel="noreferrer">
                Daigan Games · página do criador <ExternalLink size={14} />
              </a>
              <span>Resumos públicos consultados. Publicações completas com acesso restrito.</span>
            </li>
            <li>
              <a href="https://pbawiki.server.tec.br/pt/golpes" target="_blank" rel="noreferrer">
                PBA Wiki · golpes <ExternalLink size={14} />
              </a>
              <span>
                155 golpes da primeira geração em pba_golpes_pokemon.md, com nomes em inglês, tipos
                e informações em português.
              </span>
            </li>
            <li>
              <a href="https://pbawiki.server.tec.br/pt/itens" target="_blank" rel="noreferrer">
                PBA Wiki · itens <ExternalLink size={14} />
              </a>
              <span>
                78 itens da primeira geração em pba_itens_pokemon.md. Preços, efeitos e obtenção
                seguem o documento fornecido; imagens são referências dos jogos Pokémon, não
                extrações de Battle Advanced.
              </span>
            </li>
            <li>
              <a href="https://github.com/pret/pokefirered" target="_blank" rel="noreferrer">
                pret/pokefirered · dados e PokeCriação <ExternalLink size={14} />
              </a>
              <span>
                Atributos, tipos, habilidades, grupos de ovos, ciclos de eclosão e movimentos de ovo
                da Geração III (species_info.h e egg_moves.h) para os 151 Pokémon de Kanto, além de
                sprites de treinadores. Não é fonte de localizações.
              </span>
            </li>
            <li>
              <a href="https://github.com/PokeAPI/sprites" target="_blank" rel="noreferrer">
                PokéAPI / sprites <ExternalLink size={14} />
              </a>
              <span>
                Sprites animados de Black/White, sprites estáticos de FR/LG usados na PokeCriação e
                nos guias, ilustrações oficiais e imagens de itens (artes Dream World e sprites de
                inventário).
              </span>
            </li>
            <li>
              <a
                href="https://github.com/Purukitto/pokemon-data.json"
                target="_blank"
                rel="noreferrer"
              >
                Pokémon data <ExternalLink size={14} />
              </a>
              <span>Nomes, medidas e metadados de evolução, limitados aos Pokémon de Kanto.</span>
            </li>
          </ul>
          <p className="fine-print">
            O mapa utiliza arte isométrica ilustrada da região de Kanto com plaquinhas interativas
            esquemáticas, não um modelo extraído dos mapas do fangame. Pokémon e personagens
            pertencem a Nintendo, Game Freak e Creatures. Projeto independente desenvolvido por
            Filipe Goularte de Andrade Resende, sem afiliação oficial. Seus dados ficam salvos
            apenas localmente.
          </p>
        </Modal>
      )}
      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={19} />
          {toast}
          <button aria-label="Fechar aviso" onClick={() => setToast('')}>
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
