import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import DataGate from '../components/DataGate.jsx';
import Flag from '../components/Flag.jsx';
import { useData } from '../DataContext.jsx';
import { getSummary } from '../api/data.js';
import { countryName } from '../lib/borders.js';

function Info({ code }) {
  const { graph, byCode } = useData();
  const country = byCode.get(code.toUpperCase());
  const [summary, setSummary] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!country) return;
    let alive = true;
    setSummary(null);
    setErr(null);
    getSummary(countryName(country))
      .then((s) => alive && setSummary(s))
      .catch((e) => alive && setErr(e.message));
    return () => { alive = false; };
  }, [country]);

  if (!country) {
    return <p className="error">Страна «{code}» не найдена. <Link to="/">На главную</Link></p>;
  }

  const neighbors = graph.get(country.cca3);
  return (
    <>
      <h2><Flag country={country} size={60} /> {countryName(country)}</h2>
      <p>Столица: {country.capital.length ? country.capital.join(', ') : '—'}</p>
      <p>Площадь: {country.area.toLocaleString('ru-RU')} км²</p>
      <p>
        Соседи:{' '}
        {neighbors.length === 0
          ? 'нет сухопутных границ'
          : neighbors.map((n, i) => (
              <span key={n}>
                {i > 0 && ', '}
                <Link to={`/country/${n}`}>{countryName(byCode.get(n))}</Link>
              </span>
            ))}
      </p>
      <h3>Википедия</h3>
      {err && <p className="error">Не удалось загрузить справку: {err}</p>}
      {!summary && !err && <p>Загрузка справки…</p>}
      {summary?.status === 'ok' && (
        <>
          <p>{summary.extract}</p>
          {summary.url && <a href={summary.url} target="_blank" rel="noreferrer">Читать в Википедии</a>}
        </>
      )}
      {summary?.status === 'notfound' && <p>Статья не найдена.</p>}
      {summary?.status === 'ambiguous' && <p>Название неоднозначно, статья не выбрана.</p>}
    </>
  );
}

export default function Country() {
  const { code } = useParams();
  return (
    <section>
      <DataGate>
        <Info code={code} />
      </DataGate>
    </section>
  );
}
