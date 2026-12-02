import { useData } from '../DataContext.jsx';

// Показывает загрузку/ошибку, пока данные не готовы.
export default function DataGate({ children }) {
  const { countries, error, reload } = useData();
  if (error) {
    return (
      <p className="error">
        Не удалось загрузить данные: {error}. <button onClick={reload}>Повторить</button>
      </p>
    );
  }
  if (!countries) return <p>Загрузка стран…</p>;
  return children;
}
