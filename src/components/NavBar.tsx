import { NavLink } from 'react-router-dom';
import './NavBar.css';

export const NAV_ITEMS = [
  { to: '/', label: 'Inicio', short: 'Inicio' },
  { to: '/buscar', label: 'Buscar servicios', short: 'Buscar' },
  { to: '/mis-reservas', label: 'Mis reservas', short: 'Reservas' },
  { to: '/panel-proveedor', label: 'Panel proveedor', short: 'Panel' },
] as const;

/** Menú superior (escritorio y tablet). */
export function NavBar() {
  return (
    <nav className="navbar" aria-label="Menú principal">
      <ul className="navbar__list">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.to === '/'} className="navbar__link">
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
