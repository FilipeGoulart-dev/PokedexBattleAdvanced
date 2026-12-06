// "Quem é esse Pokémon?" — sorteio de rodadas sem dependências externas.

export const QUIZ_OPTIONS = 4;

/** Gerador pseudoaleatório determinístico (para testes e rodadas reproduzíveis). */
export function seededRandom(seed = 1) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return ((state >>> 0) % 1_000_000) / 1_000_000;
  };
}

function pick(list, random) {
  return list[Math.floor(random() * list.length)];
}

/**
 * Cria uma rodada: a resposta e alternativas embaralhadas.
 * Evita repetir as últimas respostas (`recent`) e prefere alternativas parecidas
 * (mesmo tipo principal) para deixar a escolha mais interessante.
 */
export function createRound(
  pool,
  { random = Math.random, recent = [], options = QUIZ_OPTIONS } = {},
) {
  if (pool.length < options) throw new Error('Pokémon insuficientes para o quiz.');
  const fresh = pool.filter((p) => !recent.includes(p.id));
  const answer = pick(fresh.length ? fresh : pool, random);
  const shuffle = (list) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const similar = shuffle(pool.filter((p) => p.id !== answer.id && p.types[0] === answer.types[0]));
  const near = similar.slice(0, 2);
  const rest = shuffle(pool.filter((p) => p.id !== answer.id && !near.includes(p)));
  const choices = shuffle([answer, ...near, ...rest].slice(0, options));
  return { answer, options: choices };
}

export function nextStreak(streak, correct) {
  return correct ? streak + 1 : 0;
}

export function quizRank(best) {
  if (best >= 50) return 'Professor Pokémon';
  if (best >= 25) return 'Mestre do quiz';
  if (best >= 10) return 'Olho de treinador';
  if (best >= 3) return 'Pesquisador iniciante';
  return 'Novato';
}
