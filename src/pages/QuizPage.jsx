import { useCallback, useEffect, useState } from 'react';
import { HelpCircle, Flame, Trophy, ArrowRight, Check, X, RotateCcw, Info } from 'lucide-react';
import pokemon from '../data/pokemon.json';
import { BASE } from '../assetPath.js';
import { pad } from '../lib';
import TypeBadge from '../TypeBadge.jsx';
import { createRound, nextStreak, quizRank } from '../quiz.js';

const kanto = pokemon.filter((p) => p.id <= 151);

export default function QuizPage({ caught, quizBest, setQuizBest, onPokemon }) {
  const [source, setSource] = useState('all');
  const pool = source === 'caught' ? kanto.filter((p) => caught.includes(p.id)) : kanto;
  const usable = pool.length >= 4 ? pool : kanto;
  const [recent, setRecent] = useState([]);
  const [round, setRound] = useState(() => createRound(kanto));
  const [chosen, setChosen] = useState(null);
  const [streak, setStreak] = useState(0);
  const [stats, setStats] = useState({ right: 0, total: 0 });
  const [hint, setHint] = useState(false);

  const next = useCallback(() => {
    const nextRound = createRound(usable, { recent });
    setRound(nextRound);
    setRecent((old) => [nextRound.answer.id, ...old].slice(0, 20));
    setChosen(null);
    setHint(false);
  }, [usable, recent]);

  useEffect(() => {
    next();
    // Novo conjunto de Pokémon: recomeça a sequência.
    setStreak(0);
  }, [source]);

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
      if (e.target.closest?.('input, select, textarea')) return;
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
          <p>Adivinhe pela silhueta. Funciona offline, no seu ritmo.</p>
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
                onChange={(e) => setSource(e.target.value)}
                aria-label="Pokémon do quiz"
              >
                <option value="all">Todos os 151 de Kanto</option>
                <option value="caught" disabled={caught.filter((id) => id <= 151).length < 4}>
                  Só os que capturei
                </option>
              </select>
            </label>
            <span className="quiz-streak" aria-live="polite">
              <Flame size={16} /> Sequência: <strong>{streak}</strong>
            </span>
          </div>
          <div className={`quiz-stage ${revealed ? (correct ? 'is-right' : 'is-wrong') : ''}`}>
            <img
              key={round.answer.id}
              src={`${BASE}sprites/${round.answer.id}.png`}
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
              <button className="primary-button" onClick={next} autoFocus>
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
