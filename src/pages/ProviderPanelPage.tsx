import { useCallback, useMemo, useState } from 'react';
import { Inbox, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingsContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/Button';
import { BookingCard, getBookingNames } from '../components/BookingCard';
import { ConfirmDialog } from '../components/ConfirmDialog';
import './ProviderPanelPage.css';

export function ProviderPanelPage() {
  const { bookings, setStatus, reset: resetBookings } = useBookings();
  const { reset: resetAuth } = useAuth();
  const { showToast } = useToast();
  const [confirmReset, setConfirmReset] = useState(false);

  // Más recientes primero.
  const sorted = useMemo(() => [...bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [bookings]);
  const pendingCount = bookings.filter((booking) => booking.status === 'pendiente').length;

  const closeReset = useCallback(() => setConfirmReset(false), []);

  const handleReset = () => {
    resetBookings();
    resetAuth();
    setConfirmReset(false);
    showToast('Datos de la demo reiniciados');
  };

  return (
    <div className="container page">
      <div className="panel__heading">
        <div>
          <h1 className="page-title">Panel del proveedor</h1>
          <p className="page-subtitle">Gestiona las reservas recibidas</p>
        </div>
        {bookings.length > 0 && (
          <p className="panel__pending meta">
            {pendingCount === 1 ? '1 solicitud pendiente' : `${pendingCount} solicitudes pendientes`}
          </p>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className="empty-state card panel__content">
          <span className="empty-state__icon">
            <Inbox size={28} aria-hidden="true" />
          </span>
          <p>No tienes reservas recibidas.</p>
        </div>
      ) : (
        <ul className="list panel__content">
          {sorted.map((booking) => {
            const { providerName, serviceName } = getBookingNames(booking);
            const label = `${serviceName} de ${booking.clientName}`;
            return (
              <BookingCard
                key={booking.id}
                booking={booking}
                details={
                  <>
                    <span>Cliente: {booking.clientName}</span>
                    <span>Proveedor: {providerName}</span>
                    <span>Fecha: {booking.date}</span>
                    <span>Hora: {booking.time}</span>
                  </>
                }
                actions={
                  booking.status === 'pendiente' ? (
                    <>
                      <Button
                        variant="success"
                        compact
                        onClick={() => setStatus(booking.id, 'confirmada')}
                        aria-label={`Confirmar reserva: ${label}`}
                      >
                        Confirmar
                      </Button>
                      <Button
                        variant="danger"
                        compact
                        onClick={() => setStatus(booking.id, 'rechazada')}
                        aria-label={`Rechazar reserva: ${label}`}
                      >
                        Rechazar
                      </Button>
                    </>
                  ) : undefined
                }
              />
            );
          })}
        </ul>
      )}

      <section className="panel__reset" aria-labelledby="reset-title">
        <h2 id="reset-title" className="card-title">
          Datos de la demo
        </h2>
        <p className="meta">
          Todo se guarda en el almacenamiento local de este navegador. Puedes borrar usuarios, sesión y reservas para empezar de cero.
        </p>
        <button type="button" className="link panel__reset-btn" onClick={() => setConfirmReset(true)}>
          <RotateCcw size={16} aria-hidden="true" />
          Reiniciar datos de la demo
        </button>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="¿Reiniciar los datos de la demo?"
        message="Se borrarán todos los usuarios registrados, la sesión y las reservas guardadas en este navegador."
        confirmLabel="Sí, reiniciar"
        cancelLabel="Cancelar"
        onConfirm={handleReset}
        onCancel={closeReset}
      />
    </div>
  );
}
