import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Play from './pages/Play.jsx';
import Country from './pages/Country.jsx';
import History from './pages/History.jsx';
import Nearby from './pages/Nearby.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Через границы</h1>
        <nav>
          <NavLink to="/" end>Новая игра</NavLink>
          <NavLink to="/nearby">Рядом</NavLink>
          <NavLink to="/history">История</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Play />} />
          <Route path="/country/:code" element={<Country />} />
          <Route path="/history" element={<History />} />
          <Route path="/nearby" element={<Nearby />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
