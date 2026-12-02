import { useEffect, useReducer, useRef, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import DataGate from '../components/DataGate.jsx';
import Flag from '../components/Flag.jsx';
import { useData } from '../DataContext.jsx';
import { gameReducer, initialGame, shortestPath, scoreGame, countryName } from '../lib/borders.js';
import { saveGame } from '../lib/storage.js';

function Game({ from, to }) {
  const { graph, byCode } = useData();
  const name = (c) => countryName(byCode.get(c));
  const [game, dispatch] = useReducer(
    (s, a) => gameReducer(s, a, graph),
    initialGame,
    () => gameReducer(initialGame, { type: 'START', from, to }, graph),
  );
  const [hint, setHint] = useState(null);
  const saved = useRef(false);

  const optimalPath = shortestPath(graph, from, to);
  const current = game.path[game.path.length - 1];
  const steps = game.path.length - 1;
  const finished = game.status === 'won';
  const over = game.status === 'won' || game.status === 'gaveup';
  const score = optimalPath
    ? scoreGame({ finished, steps, optimal: optimalPath.length - 1, hints: game.hints })
    : 0;

  useEffect(() => {
    if (over && !saved.current) {
      saved.current = true;
      saveGame({
        from, to, status: game.status, steps,
        optimal: optimalPath.length - 1, hints: game.hints, score,
        date: new Date().toISOString(),
      });
    }
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps

  if (game.status === 'idle' || !optimalPath) {
    return (
      <>
        <p className="error">По суше не добраться: {name(from)} → {name(to)}.</p>
        <Link to="/">Выбрать другие страны</Link>
      </>
    );
  }

  const move = (code) => { setHint(null); dispatch({ type: 'MOVE', to: code }); };
  const undo = () => { setHint(null); dispatch({ type: 'UNDO' }); };
  const giveHint = () => {
    const next = shortestPath(graph, current, to)[1];
    setHint(next);
    dispatch({ type: 'HINT' });
  };

  return (
    <>
      <p>
        <Flag country={byCode.get(from)} /> {name(from)} → <Flag country={byCode.get(to)} /> {name(to)}
      </p>
      <p>Ходов: {steps} · Подсказок: {game.hints}</p>
      <p>Путь: {game.path.map(name).join(' → ')}</p>

      {!over && (
        <>
          <h3>Сейчас: <Flag country={byCode.get(current)} /> {name(current)}</h3>
          <div className="neighbors">
            {graph.get(current).map((code) => (
              <button key={code} onClick={() => move(code)}>
                <Flag country={byCode.get(code)} size={24} /> {name(code)}
              </button>
            ))}
          </div>
          {hint && <p className="hint">Подсказка: идите в {name(hint)}</p>}
          <p>
            <button onClick={undo} disabled={steps === 0}>Отменить ход</button>{' '}
            <button onClick={giveHint}>Подсказка (−100)</button>{' '}
            <button onClick={() => dispatch({ type: 'GIVE_UP' })}>Сдаться</button>
          </p>
        </>
      )}

      {over && (
        <section className="result">
          <h3>{finished ? 'Победа!' : 'Вы сдались'}</h3>
          <p>Очки: {score}</p>
          <p>Ваш путь ({steps}): {game.path.map(name).join(' → ')}</p>
          <p>Кратчайший ({optimalPath.length - 1}): {optimalPath.map(name).join(' → ')}</p>
          <Link to="/">Новая игра</Link> · <Link to="/history">История</Link>
        </section>
      )}
    </>
  );
}

export default function Play() {
  const { state } = useLocation();
  if (!state?.from || !state?.to) return <Navigate to="/" replace />;
  return (
    <section>
      <h2>Игра</h2>
      <DataGate>
        <Game key={`${state.from}-${state.to}`} from={state.from} to={state.to} />
      </DataGate>
    </section>
  );
}
