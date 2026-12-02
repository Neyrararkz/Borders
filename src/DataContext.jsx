import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { loadCountries } from './api/data.js';
import { buildGraph } from './lib/borders.js';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [countries, setCountries] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    setError(null);
    loadCountries().then(setCountries).catch((e) => setError(e.message));
  }, []);

  useEffect(load, [load]);

  const value = useMemo(() => {
    if (!countries) return { countries: null, graph: null, byCode: null, error, reload: load };
    return {
      countries,
      graph: buildGraph(countries),
      byCode: new Map(countries.map((c) => [c.cca3, c])),
      error,
      reload: load,
    };
  }, [countries, error, load]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
