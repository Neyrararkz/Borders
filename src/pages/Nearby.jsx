import { useState } from 'react';
import { Link } from 'react-router-dom';
import DataGate from '../components/DataGate.jsx';
import { useData } from '../DataContext.jsx';
import { withinCrossings, countryName } from '../lib/borders.js';

const START = 'KAZ'; // вариант 1

function List() {
  const { graph, byCode } = useData();
  const [k, setK] = useState(1);
  const codes = withinCrossings(graph, START, k);

  return (
    <>
      <label>
        Границ: <b>{k}</b>{' '}
        <input type="range" min="1" max="6" value={k} onChange={(e) => setK(Number(e.target.value))} />
      </label>
      <p>Стран в пределах {k} границ от {countryName(byCode.get(START))}: {codes.length}</p>
      <ul className="nearby">
        {codes.map((c) => (
          <li key={c}><Link to={`/country/${c}`}>{countryName(byCode.get(c))}</Link></li>
        ))}
      </ul>
    </>
  );
}

export default function Nearby() {
  return (
    <section>
      <h2>Рядом с Казахстаном</h2>
      <DataGate>
        <List />
      </DataGate>
    </section>
  );
}
