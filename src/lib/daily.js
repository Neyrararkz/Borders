import { withinCrossings, dailyIndex } from './borders.js';

// Локальная дата вида ГГГГ-ММ-ДД (не UTC, чтобы «сегодня» совпадало с календарём пользователя).
export function todayISO(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// «Задание дня»: старт + страна с индексом dailyIndex в отсортированном по cca3
// списке стран, достижимых из старта по суше (без самой стартовой).
export function dailyTask(graph, start, dateISO = todayISO()) {
  const reachable = withinCrossings(graph, start, 1000); // уже по алфавиту
  if (reachable.length === 0) return null;
  const i = dailyIndex(dateISO, reachable.length);
  return { from: start, to: reachable[i] };
}
