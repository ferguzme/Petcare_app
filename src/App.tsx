import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { SearchPage } from './pages/SearchPage';
import { ProviderPage } from './pages/ProviderPage';
import { BookingPage } from './pages/BookingPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { ProviderPanelPage } from './pages/ProviderPanelPage';
import { NotFoundPage } from './pages/NotFoundPage';

/** Definición de rutas. El router (BrowserRouter o MemoryRouter) lo aporta quien la monta. */
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="registro" element={<RegisterPage />} />
        <Route path="buscar" element={<SearchPage />} />
        <Route path="proveedor/:id" element={<ProviderPage />} />
        <Route path="reserva/:proveedorId/:servicioId" element={<BookingPage />} />
        <Route path="confirmacion/:reservaId" element={<ConfirmationPage />} />
        <Route path="mis-reservas" element={<MyBookingsPage />} />
        <Route path="panel-proveedor" element={<ProviderPanelPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
