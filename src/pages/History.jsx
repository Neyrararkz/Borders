import { getHistory, getBest } from '../lib/storage.js';
import { useData } from '../DataContext.jsx';
import { countryName } from '../lib/borders.js';

export default function History() {
  const { byCode } = useData();
  const history = getHistory();
  const name = (c) => (byCode ? countryName(byCode.get(c)) : c);

  return (
    <section>
      <h2>История</h2>
      <p>Лучший результат: {getBest()}</p>
      {history.length === 0 ? (
        <p>Пока нет сыгранных игр.</p>
      ) : (
        <ul>
          {history.map((g, i) => (
            <li key={i}>
              {new Date(g.date).toLocaleString('ru-RU')} — {name(g.from)} → {name(g.to)}:{' '}
              {g.status === 'won' ? `${g.steps} из ${g.optimal}` : 'сдался'}, очки {g.score}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
