import { useState } from 'react';
import { countryName } from '../lib/borders.js';

// Поиск по названию (рус/англ/код) + список для выбора.
export default function CountryPicker({ label, countries, value, onChange }) {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const list = countries
    .filter(
      (c) =>
        !query ||
        countryName(c).toLowerCase().includes(query) ||
        c.name.common.toLowerCase().includes(query) ||
        c.cca3.toLowerCase() === query,
    )
    .sort((a, b) => countryName(a).localeCompare(countryName(b), 'ru'));

  return (
    <fieldset>
      <legend>{label}</legend>
      <input
        type="search"
        placeholder="Поиск по названию"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <select size={6} value={value} onChange={(e) => onChange(e.target.value)}>
        {list.map((c) => (
          <option key={c.cca3} value={c.cca3}>
            {countryName(c)} ({c.cca3})
          </option>
        ))}
      </select>
    </fieldset>
  );
}
