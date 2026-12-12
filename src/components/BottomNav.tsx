import { NavLink } from 'react-router-dom';
import { CalendarDays, House, LayoutDashboard, Search, type LucideIcon } from 'lucide-react';
import { NAV_ITEMS } from './NavBar';
import './BottomNav.css';

const ICONS: Record<(typeof NAV_ITEMS)[number]['to'], LucideIcon> = {
  '/': House,
  '/buscar': Search,
  '/mis-reservas': CalendarDays,
  '/panel-proveedor': LayoutDashboard,
};

/** Barra de navegación inferior fija (móvil, ≤ 600 px). */
export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Menú móvil">
      <ul className="bottom-nav__list">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.to];
          return (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'} className="bottom-nav__link">
                <Icon size={24} aria-hidden="true" />
                <span>{item.short}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
