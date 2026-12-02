import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DataGate from '../components/DataGate.jsx';
import CountryPicker from '../components/CountryPicker.jsx';
import { useData } from '../DataContext.jsx';
import { crossings, countryName } from '../lib/borders.js';
import { dailyTask } from '../lib/daily.js';

const START_DEFAULT = 'KAZ'; // вариант 1

function NewGame() {
  const { countries, graph, byCode } = useData();
  const navigate = useNavigate();
  const [from, setFrom] = useState(START_DEFAULT);
  const [to, setTo] = useState('FRA');

  const go = (f, t) => navigate('/play', { state: { from: f, to: t } });
  const daily = dailyTask(graph, START_DEFAULT);
  const same = from === to;
  const reachable = !same && crossings(graph, from, to) !== null;

  return (
    <>
      <div className="pickers">
        <CountryPicker label="Старт" countries={countries} value={from} onChange={setFrom} />
        <CountryPicker label="Цель" countries={countries} value={to} onChange={setTo} />
      </div>
      <p>
        {countryName(byCode.get(from))} → {countryName(byCode.get(to))}
      </p>
      {same && <p className="error">Выберите разные страны.</p>}
      {!same && !reachable && <p className="error">По суше не добраться.</p>}
      <button disabled={!reachable} onClick={() => go(from, to)}>Играть</button>{' '}
      {daily && (
        <button onClick={() => go(daily.from, daily.to)}>
          Задание дня: {countryName(byCode.get(daily.from))} → {countryName(byCode.get(daily.to))}
        </button>
      )}
    </>
  );
}

export default function Home() {
  return (
    <section>
      <h2>Новая игра</h2>
      <DataGate>
        <NewGame />
      </DataGate>
    </section>
  );
}
