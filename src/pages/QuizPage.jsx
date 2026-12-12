import { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Flame, Trophy, ArrowRight, Check, X, RotateCcw, Info } from 'lucide-react';
import { pokemon, dexCount } from '../pokedex.js';
import PokemonSprite from '../components/PokemonSprite.jsx';
import { pad, generationRegions, pokemonGeneration } from '../lib';
import TypeBadge from '../TypeBadge.jsx';
import { createRound, nextStreak, quizRank, QUIZ_OPTIONS } from '../quiz.js';

function TextClue({ pokemon: p }) {
  const generation = pokemonGeneration(p.id);
  return (
    <div className="quiz-text-clue">
      <small>Imagem indisponível. Use estas pistas:</small>
      <strong>{p.name[0] + p.name.slice(1, -1).replace(/\S/g, '·') + p.name.at(-1)}</strong>
      <span>
        Nº {pad(p.id)} · {generation}ª geração · {generationRegions[generation - 1]}
      </span>
      <span>
        {p.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </span>
    </div>
  );
}

export default function QuizPage({ caught, quizBest, setQuizBest, onPokemon }) {
  const [selectedSource, setSource] = useState('all');
  const captured = useMemo(() => {
    const owned = new Set(caught);
    return pokemon.filter((p) => owned.has(p.id));
  }, [caught]);
  const source =
    selectedSource === 'caught' && captured.length < QUIZ_OPTIONS ? 'all' : selectedSource;
  const [recent, setRecent] = useState([]);
  const [round, setRound] = useState(() => createRound(pokemon));
  const [chosen, setChosen] = useState(null);
  const [streak, setStreak] = useState(0);
  const [stats, setStats] = useState({ right: 0, total: 0 });
  const [hint, setHint] = useState(false);

  const next = (selected = source) => {
    const pool =
      selected === 'caught'
        ? captured
        : selected === 'all'
          ? pokemon
          : pokemon.filter((p) => pokemonGeneration(p.id) === Number(selected));
    const previous =
      selected === source
        ? [round.answer.id, ...recent].slice(0, Math.min(pool.length - 1, 20))
        : [];
    setRound(createRound(pool, { recent: previous }));
    setRecent(previous);
    setChosen(null);
    setHint(false);
  };

  const answer = (option) => {
    if (chosen) return;
    const correct = option.id === round.answer.id;
    setChosen(option.id);
    const updated = nextStreak(streak, correct);
    setStreak(updated);
    setStats((s) => ({ right: s.right + (correct ? 1 : 0), total: s.total + 1 }));
    if (updated > quizBest) setQuizBest(updated);
  };

  useEffect(() => {
    const key = (e) => {
      if (e.target.closest?.('input, select, textarea, [role="dialog"]')) return;
      if (!chosen && ['1', '2', '3', '4'].includes(e.key)) answer(round.options[Number(e.key) - 1]);
      else if (chosen && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  const revealed = Boolean(chosen);
  const correct = chosen === round.answer.id;

  return (
    <section className="quiz-page">
      <div className="page-title">
        <div>
          <div className="eyebrow">TESTE SEUS CONHECIMENTOS</div>
          <h1>Quem é esse Pokémon?</h1>
          <p>Adivinhe pela silhueta ou, se a imagem não carregar, pelas pistas.</p>
        </div>
        <span className="reference-chip">
          <Trophy size={14} /> Recorde: {quizBest} · {quizRank(quizBest)}
        </span>
      </div>
      <div className="quiz-layout">
        <div className="quiz-stage-card">
          <div className="quiz-toolbar">
            <label className="tool-select">
              <span>Pokémon do quiz</span>
              <select
                value={source}
                onChange={(e) => {
                  setSource(e.target.value);
                  setStreak(0);
                  next(e.target.value);
                }}
                aria-label="Pokémon do quiz"
              >
                <option value="all">Pokédex nacional ({dexCount})</option>
                <option value="caught" disabled={captured.length < QUIZ_OPTIONS}>
                  Só os que capturei ({captured.length})
                </option>
                <optgroup label="Por geração">
                  {generationRegions.map((region, index) => (
                    <option key={region} value={index + 1}>
                      {index + 1}ª geração · {region}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>
            <span className="quiz-streak" aria-live="polite">
              <Flame size={16} /> Sequência: <strong>{streak}</strong>
            </span>
          </div>
          <div className={`quiz-stage ${revealed ? (correct ? 'is-right' : 'is-wrong') : ''}`}>
            <PokemonSprite
              key={round.answer.id}
              id={round.answer.id}
              fallback={<TextClue pokemon={round.answer} />}
              alt={revealed ? round.answer.name : 'Pokémon misterioso'}
              className={revealed ? 'revealed' : 'silhouette'}
              draggable="false"
            />
            {revealed && (
              <div className="quiz-reveal" role="status">
                {correct ? <Check size={18} /> : <X size={18} />}
                <span>
                  {correct ? 'Acertou! ' : 'Era '}
                  <strong>{round.answer.name}</strong> · Nº {pad(round.answer.id)}
                </span>
              </div>
            )}
          </div>
          <div className="quiz-options">
            {round.options.map((option, i) => {
              const state = !revealed
                ? ''
                : option.id === round.answer.id
                  ? 'right'
                  : option.id === chosen
                    ? 'wrong'
                    : 'dim';
              return (
                <button
                  key={option.id}
                  className={`quiz-option ${state}`}
                  onClick={() => answer(option)}
                  disabled={revealed && state === 'dim'}
                  aria-label={`Opção ${i + 1}: ${option.name}`}
                >
                  <kbd>{i + 1}</kbd>
                  {option.name}
                </button>
              );
            })}
          </div>
          <div className="quiz-actions">
            {!revealed ? (
              <button className="text-button" onClick={() => setHint(true)} disabled={hint}>
                <HelpCircle size={15} /> {hint ? 'Dica revelada' : 'Pedir uma dica'}
              </button>
            ) : (
              <button className="text-button" onClick={() => onPokemon(round.answer.id)}>
                Ver ficha de {round.answer.name}
              </button>
            )}
            {revealed && (
              <button className="primary-button" onClick={() => next()} autoFocus>
                Próximo <ArrowRight size={15} />
              </button>
            )}
          </div>
          {hint && !revealed && (
            <div className="quiz-hint">
              <span>Tipo:</span>
              {round.answer.types.map((t) => (
                <TypeBadge key={t} type={t} />
              ))}
              <span>· Começa com “{round.answer.name[0]}”</span>
            </div>
          )}
        </div>
        <aside className="quiz-side">
          <article>
            <strong>{stats.total ? Math.round((stats.right / stats.total) * 100) : 0}%</strong>
            <span>
              de acertos nesta sessão ({stats.right}/{stats.total})
            </span>
          </article>
          <article>
            <strong>{quizBest}</strong>
            <span>melhor sequência · {quizRank(quizBest)}</span>
          </article>
          <button
            className="secondary-button"
            onClick={() => {
              setStats({ right: 0, total: 0 });
              setStreak(0);
              next();
            }}
          >
            <RotateCcw size={15} /> Recomeçar sessão
          </button>
          <p className="fine-print">
            <Info size={12} /> Atalhos: teclas 1–4 para responder, Enter para o próximo. Acertar 10
            e 25 seguidos desbloqueia conquistas.
          </p>
        </aside>
      </div>
    </section>
  );
}
