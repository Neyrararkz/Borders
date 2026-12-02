// src/api/data.js — загрузка данных и справка из Википедии с кешем.

const COUNTRIES_URL =
  'https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json';

let countriesPromise = null;

// Набор стран скачивается один раз за сессию (кешируем сам промис,
// чтобы параллельные вызовы тоже не делали второй запрос).
export function loadCountries() {
  if (!countriesPromise) {
    countriesPromise = fetch(COUNTRIES_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .catch((err) => {
        countriesPromise = null; // ошибку не кешируем — можно повторить
        throw err;
      });
  }
  return countriesPromise;
}

const summaryCache = new Map();

// Возвращает { status: 'ok' | 'notfound' | 'ambiguous', title, extract, thumbnail, url }.
// Сетевые ошибки выбрасываются и в кеш не попадают.
export function getSummary(title) {
  if (!summaryCache.has(title)) {
    const p = fetchSummary(title).catch((err) => {
      summaryCache.delete(title);
      throw err;
    });
    summaryCache.set(title, p);
  }
  return summaryCache.get(title);
}

async function fetchSummary(title) {
  const url =
    'https://ru.wikipedia.org/api/rest_v1/page/summary/' +
    encodeURIComponent(title);
  const res = await fetch(url);
  if (res.status === 404) return { status: 'notfound', title };
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.type === 'disambiguation') {
    return { status: 'ambiguous', title: data.title ?? title };
  }
  return {
    status: 'ok',
    title: data.title,
    extract: data.extract,
    thumbnail: data.thumbnail?.source ?? null,
    url: data.content_urls?.desktop?.page ?? null,
  };
}
