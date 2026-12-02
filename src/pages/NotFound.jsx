import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
      <h2>404 — страница не найдена</h2>
      <Link to="/">На главную</Link>
    </section>
  );
}
