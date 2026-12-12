import { useCallback, useMemo, useState } from 'react';
import { CalendarX } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingsContext';
import { Button } from '../components/Button';
import { BookingCard, getBookingNames } from '../components/BookingCard';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useToast } from '../context/ToastContext';
import type { Booking } from '../types';

export function MyBookingsPage() {
  const { currentUser } = useAuth();
  const { myBookings, cancelBooking } = useBookings();
  const { showToast } = useToast();
  const [toCancel, setToCancel] = useState<Booking | null>(null);

  const sorted = useMemo(
    () => [...myBookings].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)),
    [myBookings],
  );

  const closeDialog = useCallback(() => setToCancel(null), []);

  const confirmCancel = () => {
    if (!toCancel) return;
    cancelBooking(toCancel.id);
    setToCancel(null);
    showToast('Reserva cancelada');
  };

  return (
    <div className="container page">
      <h1 className="page-title">Mis reservas</h1>
      {!currentUser && (
        <p className="page-subtitle">Estás viendo las reservas hechas como invitado.</p>
      )}

      {sorted.length === 0 ? (
        <div className="empty-state card" style={{ marginTop: 'var(--space-24)' }}>
          <span className="empty-state__icon">
            <CalendarX size={28} aria-hidden="true" />
          </span>
          <p>No tienes reservas registradas.</p>
          <Button to="/buscar">Buscar servicios</Button>
        </div>
      ) : (
        <ul className="list" style={{ marginTop: 'var(--space-24)' }}>
          {sorted.map((booking) => {
            const { providerName, serviceName } = getBookingNames(booking);
            return (
              <BookingCard
                key={booking.id}
                booking={booking}
                details={
                  <>
                    <span>Proveedor: {providerName}</span>
                    <span>
                      Fecha: {booking.date} - {booking.time}
                    </span>
                  </>
                }
                actions={
                  <Button
                    variant="danger"
                    compact
                    onClick={() => setToCancel(booking)}
                    aria-label={`Cancelar reserva de ${serviceName} el ${booking.date} a las ${booking.time}`}
                  >
                    Cancelar
                  </Button>
                }
              />
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={toCancel !== null}
        title="¿Cancelar esta reserva?"
        message="La reserva se eliminará de tu historial. Esta acción no se puede deshacer."
        confirmLabel="Sí, cancelar"
        cancelLabel="No, mantener"
        onConfirm={confirmCancel}
        onCancel={closeDialog}
      />
    </div>
  );
}
