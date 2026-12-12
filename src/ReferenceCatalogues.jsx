import { useMemo, useState } from 'react';
import {
  Search,
  X,
  Swords,
  Backpack,
  ArrowUpRight,
  Plus,
  Info,
  Crosshair,
  Sparkles,
  Shield,
  Package,
  ShoppingBag,
  Disc3,
} from 'lucide-react';
import TypeBadge from './TypeBadge.jsx';
import { BASE } from './assetPath.js';
import { typeNames, typeColors, matchesPokemon, normalizeSearch } from './lib.js';
import { movesGuide, itemsGuide } from './data/pba-guides.js';
import {
  filterMoves,
  filterItems,
  itemImage,
  displayItemName,
  portugueseGuideText,
} from './guideCatalogue.js';
import { generationOneSources } from './generationOne.js';
import { formatSourceDate } from './locations.js';
import { learnersOf, levelLabel, referenceGame } from './learnsets.js';
import { pokemonById } from './pokedex.js';
import PokemonSprite from './components/PokemonSprite.jsx';
import './catalogues.css';

const categories = { Físico: Crosshair, Especial: Sparkles, Status: Shield };
function MoveLearners({ move, onPokemon }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const learners = useMemo(() => (open ? learnersOf(move.name) : []), [open, move.name]);
  const search = normalizeSearch(query);
  const filtered = learners.filter(({ id }) => matchesPokemon(pokemonById[id], search));
  return (
    <details className="move-learners" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Quem aprende · Pokédex nacional</summary>
      {open &&
        (learners.length ? (
          <>
            <p>Por nível ou máquina no jogo indicado. A numeração das máquinas varia por jogo.</p>
            <label className="search-box">
              <Search size={14} />
              <input
                type="search"
                aria-label={`Buscar Pokémon que aprende ${move.name}`}
                placeholder="Nome ou número..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            {!filtered.length && <p>Nenhum Pokémon encontrado.</p>}
            <ul>
              {filtered.map(({ id, level, machine }) => {
                const { name } = pokemonById[id];
                const source = [
                  level != null && levelLabel(level),
                  machine,
                  referenceGame(id) || 'FR/LG',
                ]
                  .filter(Boolean)
                  .join(' · ');
                return (
                  <li key={id}>
                    <button onClick={() => onPokemon?.(id)} title={`${name} · ${source}`}>
                      <PokemonSprite id={id} loading="lazy" />
                      <span>{name}</span>
                      <small>{source}</small>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p>Sem registro de aprendizado por nível ou máquina nos jogos de referência.</p>
        ))}
    </details>
  );
}
const categoryShort = (name) =>
  ({
    'Frutas (Bagas)': 'Bagas',
    'MTs (Máquinas Técnicas)': 'Máquinas Técnicas',
    'Itens de Batalha': 'Batalha',
  })[name] || name;
function Heading({ items = false }) {
  const Icon = items ? Backpack : Swords;
  return (
    <div className="page-title">
      <div>
        <div className="eyebrow">
          {items ? 'TUDO PRONTO PARA A AVENTURA' : 'CONHEÇA CADA MOVIMENTO'}
        </div>
        <h1>{items ? 'Sua mochila, bem preparada.' : 'O próximo golpe faz a diferença.'}</h1>
        <p>
          {items
            ? 'Efeitos, preços e como obter os itens do seu caminho.'
            : 'Explore os tipos, efeitos e atributos dos golpes de Battle Advanced.'}
        </p>
      </div>
      <span className="reference-chip">
        <Icon size={14} />
        {items ? `${itemsGuide.entries.length} itens` : `${movesGuide.entries.length} golpes`} · 1ª
        geração
      </span>
    </div>
  );
}
function SearchField({ query, onChange, items = false }) {
  return (
    <label className="search-box">
      <Search size={17} />
      <input
        aria-label={items ? 'Buscar itens' : 'Buscar golpes'}
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          items
            ? 'Nome em inglês, português ou efeito...'
            : 'Nome em inglês, português, efeito ou TM...'
        }
      />
      {query && (
        <button aria-label="Limpar busca" onClick={() => onChange('')}>
          <X size={14} />
        </button>
      )}
    </label>
  );
}
function SourceNote({ guide, items = false }) {
  return (
    <footer className="catalogue-source">
      <Info size={15} />
      <div>
        <p>
          Seleção da primeira geração · Markdown fornecido ·{' '}
          <a href={guide.source.url} target="_blank" rel="noreferrer">
            PBA Wiki <ArrowUpRight size={11} />
          </a>{' '}
          · Extração declarada em {formatSourceDate(guide.source.extractedAt)}.
        </p>
        <small>
          {items
            ? 'Preços e efeitos seguem o arquivo; preço 0 não confirma gratuidade. Artes e sprites de referência via PokeAPI/sprites; imagem da Pokédex fornecida pelo usuário. Não são extrações verificadas de Battle Advanced.'
            : 'Valores e categorias seguem o arquivo, sem substituição por dados de outras versões. “—” indica informação não fornecida; precisão -1 é exibida como não informada.'}
        </small>
        <small>
          Filtro por geração de estreia. Tipos e valores continuam os do guia de Battle Advanced
          {items
            ? '; MT01–TM50 apenas com golpes da Geração I, preservando a numeração PBA, não a tabela de Red/Blue/Yellow'
            : ''}
          .
        </small>
        <a
          className="catalogue-art-credit"
          href={generationOneSources[items ? 'items' : 'moves'].url}
          target="_blank"
          rel="noreferrer"
        >
          Referência de classificação <ArrowUpRight size={10} />
        </a>
        {items && (
          <a
            className="catalogue-art-credit"
            href="https://github.com/PokeAPI/sprites/tree/master/sprites/items"
            target="_blank"
            rel="noreferrer"
          >
            Créditos das imagens <ArrowUpRight size={10} />
          </a>
        )}
      </div>
    </footer>
  );
}
function Empty({ onClear }) {
  return (
    <div className="empty-state catalogue-empty">
      <Search size={25} />
      <h3>Nenhum resultado encontrado.</h3>
      <p>Tente outro nome, efeito ou combinação de filtros.</p>
      <button className="secondary-button" onClick={onClear}>
        Limpar filtros
      </button>
    </div>
  );
}
function LoadMore({ items = false, count, total, onClick }) {
  return (
    <div className="catalogue-more">
      <p>
        Mostrando {Math.min(count, total)} de {total} {items ? 'itens' : 'golpes'}
      </p>
      {count < total && (
        <button className="secondary-button" onClick={onClick}>
          <Plus size={15} />
          Mostrar mais {items ? 'itens' : 'golpes'}
        </button>
      )}
    </div>
  );
}
const initialMoveFilters = { query: '', type: 'all', category: 'all', tmOnly: false, sort: 'name' };
export function MovesPage({ onPokemon }) {
  const [filters, setFilters] = useState(initialMoveFilters);
  const [limit, setLimit] = useState(24);
  const update = (key, value) => {
    setFilters((old) => ({ ...old, [key]: value }));
    setLimit(24);
  };
  const reset = () => {
    setFilters(initialMoveFilters);
    setLimit(24);
  };
  const results = filterMoves(movesGuide.entries, filters);
  return (
    <section className="catalogue-page moves-page">
      <Heading />
      <div className="catalogue-intro">
        <span className="catalogue-intro-icon">
          <Swords size={23} />
        </span>
        <div>
          <strong>Estratégia começa por conhecer seus golpes.</strong>
          <p>Somente golpes introduzidos na primeira geração, com as informações do guia PBA.</p>
        </div>
        <span className="catalogue-intro-total">
          <strong>{movesGuide.groups.length}</strong>
          <small>grupos de tipo</small>
        </span>
      </div>
      <div className="catalogue-filters">
        <SearchField query={filters.query} onChange={(value) => update('query', value)} />
        <select
          aria-label="Tipo do golpe"
          value={filters.type}
          onChange={(e) => update('type', e.target.value)}
        >
          <option value="all">Todos os tipos</option>
          {movesGuide.groups.map((group) => {
            const move = movesGuide.entries.find((move) => move.sourceType === group.name);
            return (
              <option key={group.name} value={move.type || 'unknown'}>
                {typeNames[move.type] || 'Não informado'} ({group.count})
              </option>
            );
          })}
        </select>
        <select
          aria-label="Ordenar golpes"
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
        >
          <option value="name">Nome: A–Z</option>
          <option value="power">Maior poder</option>
          <option value="pp">Mais PP</option>
        </select>
      </div>
      <div className="catalogue-secondary-filters">
        <div className="catalogue-category-tabs" aria-label="Categoria dos golpes">
          {['all', 'Físico', 'Especial', 'Status'].map((category) => {
            const Icon = categories[category] || Swords;
            return (
              <button
                key={category}
                aria-pressed={filters.category === category}
                className={filters.category === category ? 'active' : ''}
                onClick={() => update('category', category)}
              >
                <Icon size={13} />
                {category === 'all' ? 'Todas as categorias' : category}
              </button>
            );
          })}
        </div>
        <label className="catalogue-tm-check">
          <input
            type="checkbox"
            checked={filters.tmOnly}
            onChange={(e) => update('tmOnly', e.target.checked)}
          />{' '}
          Com TM indicada
        </label>
      </div>
      <div className="catalogue-results">
        <span role="status">
          {results.length} {results.length === 1 ? 'golpe encontrado' : 'golpes encontrados'}
        </span>
        <button className="text-button" onClick={reset}>
          Limpar filtros <X size={12} />
        </button>
      </div>
      {results.length ? (
        <>
          <div className="reference-grid moves-grid">
            {results.slice(0, limit).map((move) => {
              const CategoryIcon = categories[move.category];
              return (
                <article
                  className="move-card reference-card"
                  key={move.id}
                  style={{ '--move-color': typeColors[move.type] || '#8b9490' }}
                >
                  <div className="move-card-type">
                    <span className="move-category">
                      <CategoryIcon size={12} />
                      {move.category}
                    </span>
                    <TypeBadge type={move.type} />
                  </div>
                  <h2>{move.name}</h2>
                  <span className="reference-portuguese-name">
                    {portugueseGuideText(move.portugueseName)}
                  </span>
                  <p className="reference-description">
                    {portugueseGuideText(move.description) || 'Descrição não informada no guia.'}
                  </p>
                  <dl className="move-attributes">
                    <div>
                      <dt>Poder</dt>
                      <dd title={move.power === 0 ? 'Poder 0 no arquivo' : undefined}>
                        {move.power === 0 ? '—' : move.power}
                      </dd>
                    </div>
                    <div>
                      <dt>Precisão</dt>
                      <dd
                        title={
                          move.accuracy === -1
                            ? 'Valor -1 no arquivo; precisão não informada'
                            : undefined
                        }
                      >
                        {move.accuracy === -1 ? '—' : `${move.accuracy}%`}
                      </dd>
                    </div>
                    <div>
                      <dt>PP</dt>
                      <dd>{move.pp}</dd>
                    </div>
                    <div>
                      <dt>MT / TM</dt>
                      <dd className={move.tm ? 'move-tm-value' : ''}>{move.tm || '—'}</dd>
                    </div>
                  </dl>
                  <MoveLearners move={move} onPokemon={onPokemon} />
                </article>
              );
            })}
          </div>
          <LoadMore count={limit} total={results.length} onClick={() => setLimit((n) => n + 24)} />
        </>
      ) : (
        <Empty onClear={reset} />
      )}
      <SourceNote guide={movesGuide} />
    </section>
  );
}
const initialItemFilters = { query: '', category: 'all', sort: 'name' };
export function ItemsPage() {
  const [filters, setFilters] = useState(initialItemFilters);
  const [limit, setLimit] = useState(24);
  const update = (key, value) => {
    setFilters((old) => ({ ...old, [key]: value }));
    setLimit(24);
  };
  const reset = () => {
    setFilters(initialItemFilters);
    setLimit(24);
  };
  const results = filterItems(itemsGuide.entries, filters);
  return (
    <section className="catalogue-page items-page">
      <Heading items />
      <div className="catalogue-intro">
        <span className="catalogue-intro-icon">
          <Backpack size={23} />
        </span>
        <div>
          <strong>O item certo para cada momento.</strong>
          <p>Somente itens da primeira geração e MTs de golpes dessa geração.</p>
        </div>
        <span className="catalogue-intro-total">
          <strong>{itemsGuide.groups.length}</strong>
          <small>categorias</small>
        </span>
      </div>
      <div className="catalogue-filters">
        <SearchField items query={filters.query} onChange={(value) => update('query', value)} />
        <select
          aria-label="Categoria do item"
          value={filters.category}
          onChange={(e) => update('category', e.target.value)}
        >
          <option value="all">Todas as categorias</option>
          {itemsGuide.groups.map((group) => (
            <option key={group.name} value={group.name}>
              {categoryShort(group.name)} ({group.count})
            </option>
          ))}
        </select>
        <select
          aria-label="Ordenar itens"
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
        >
          <option value="name">Nome: A–Z</option>
          <option value="price-asc">Menor preço informado</option>
          <option value="price-desc">Maior preço informado</option>
        </select>
      </div>
      <div className="catalogue-results">
        <span role="status">
          {results.length} {results.length === 1 ? 'item encontrado' : 'itens encontrados'}
        </span>
        <button className="text-button" onClick={reset}>
          Limpar filtros <X size={12} />
        </button>
      </div>
      {results.length ? (
        <>
          <div className="reference-grid items-grid">
            {results.slice(0, limit).map((item) => (
              <ItemCard item={item} key={item.id} />
            ))}
          </div>
          <LoadMore
            items
            count={limit}
            total={results.length}
            onClick={() => setLimit((n) => n + 24)}
          />
        </>
      ) : (
        <Empty onClear={reset} />
      )}
      <SourceNote guide={itemsGuide} items />
    </section>
  );
}
function ItemCard({ item }) {
  const image = itemImage(item, movesGuide.entries);
  const [failed, setFailed] = useState(false);
  const move = item.move && movesGuide.entries.find((move) => move.name === item.move.name);
  const Icon = item.move ? Disc3 : Package;
  return (
    <article className="item-card reference-card">
      <div className="item-card-top">
        <span className="item-category-chip">{categoryShort(item.category)}</span>
        <span className={`item-art ${image?.kind === 'sprite' ? 'pixel-art' : ''}`}>
          {image && !failed ? (
            <img
              src={`${BASE}items/${image.file}`}
              alt={displayItemName(item)}
              loading="lazy"
              onError={() => setFailed(true)}
            />
          ) : (
            <span className="item-art-missing">
              <Icon size={30} />
              <small>
                Sem imagem
                <br />
                confirmada
              </small>
            </span>
          )}
        </span>
      </div>
      <h2>{displayItemName(item)}</h2>
      <span className="reference-portuguese-name">{portugueseGuideText(item.portugueseName)}</span>
      {item.move ? (
        <div className="item-taught-move">
          <span>Golpe ensinado</span>
          <strong>{item.move.name}</strong>
          {move && <TypeBadge type={move.type} />}
        </div>
      ) : (
        <p className="reference-description">
          {portugueseGuideText(item.description) || 'Descrição não informada no guia.'}
        </p>
      )}
      <div className="item-price">
        <span>Preço informado</span>
        <strong>
          <span aria-hidden="true">₽</span> {new Intl.NumberFormat('pt-BR').format(item.price)}
        </strong>
      </div>
      <details className="item-obtain">
        <summary>
          <ShoppingBag size={13} />
          Como obter
        </summary>
        <p>{portugueseGuideText(item.obtain) || 'Obtenção não informada no guia.'}</p>
      </details>
    </article>
  );
}
