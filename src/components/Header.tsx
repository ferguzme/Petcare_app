import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { CalendarDays, LogOut, Search, User } from 'lucide-react';
import { Logo } from './Logo';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingsContext';
import './Header.css';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { currentUser, logout } = useAuth();
  const { myBookings } = useBookings();
  const [query, setQuery] = useState('');

  // Mantiene el buscador sincronizado con ?q= cuando se está en /buscar.
  useEffect(() => {
    setQuery(location.pathname === '/buscar' ? searchParams.get('q') ?? '' : '');
  }, [location.pathname, searchParams]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = query.trim();
    navigate(text ? `/buscar?q=${encodeURIComponent(text)}` : '/buscar');
  };

  const count = myBookings.length;

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <form className="header__search" role="search" onSubmit={handleSubmit}>
          <label htmlFor="header-search" className="sr-only">
            Buscar servicios
          </label>
          <Search className="header__search-icon" size={20} aria-hidden="true" />
          <input
            id="header-search"
            type="search"
            className="header__search-input"
            placeholder="Buscar servicio, baño, paseo..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </form>

        <div className="header__actions">
          {currentUser ? (
            <div className="header__user">
              <span className="header__user-name" title={currentUser.name}>
                <User size={20} aria-hidden="true" />
                <span className="header__user-label">{currentUser.name.split(' ')[0]}</span>
              </span>
              <button type="button" className="header__icon-btn" onClick={logout} aria-label="Cerrar sesión">
                <LogOut size={20} aria-hidden="true" />
                <span className="header__logout-label">Cerrar sesión</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="header__icon-btn" aria-label="Iniciar sesión">
              <User size={22} aria-hidden="true" />
            </Link>
          )}

          <Link
            to="/mis-reservas"
            className="header__counter"
            aria-label={`Mis reservas: ${count} ${count === 1 ? 'reserva' : 'reservas'}`}
          >
            <CalendarDays size={20} aria-hidden="true" />
            <span data-testid="booking-count">{count}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
