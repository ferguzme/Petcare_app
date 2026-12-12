import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { NavBar } from './NavBar';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { Toast } from './Toast';
import './Layout.css';

export function Layout() {
  const { pathname } = useLocation();

  // Al cambiar de página, vuelve al inicio del documento.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="layout">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <NavBar />
      <main id="contenido" className="layout__main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <Toast />
    </div>
  );
}
