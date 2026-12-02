const HISTORY_KEY = 'borders:history';
const BEST_KEY = 'borders:best';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* приватный режим или переполнение — работаем без сохранения */
  }
}

export function getHistory() {
  const h = read(HISTORY_KEY, []);
  return Array.isArray(h) ? h : [];
}

export function getBest() {
  const b = read(BEST_KEY, 0);
  return typeof b === 'number' ? b : 0;
}

// game: { from, to, status, steps, optimal, hints, score, date }
export function saveGame(game) {
  write(HISTORY_KEY, [game, ...getHistory()].slice(0, 20));
  if (game.score > getBest()) write(BEST_KEY, game.score);
}
