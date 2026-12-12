import { useParams } from 'react-router-dom';
import { CircleCheck, Mail } from 'lucide-react';
import { useBookings } from '../context/BookingsContext';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import { getBookingNames } from '../components/BookingCard';
import { NotFoundPage } from './NotFoundPage';
import './ConfirmationPage.css';

export function ConfirmationPage() {
  const { reservaId } = useParams();
  const { getBooking } = useBookings();
  const booking = getBooking(reservaId);

  if (!booking) {
    return <NotFoundPage title="Reserva no encontrada" message="Esta reserva no existe o fue cancelada." />;
  }

  const { providerName, serviceName } = getBookingNames(booking);

  return (
    <div className="container page">
      <div className="confirmation">
        <span className="confirmation__icon">
          <CircleCheck size={56} aria-hidden="true" />
        </span>
        <h1 className="page-title">Reserva confirmada</h1>

        <dl className="card confirmation__details">
          <div>
            <dt>Servicio</dt>
            <dd>{serviceName}</dd>
          </div>
          <div>
            <dt>Proveedor</dt>
            <dd>{providerName}</dd>
          </div>
          <div>
            <dt>Fecha</dt>
            <dd>{booking.date}</dd>
          </div>
          <div>
            <dt>Hora</dt>
            <dd>{booking.time}</dd>
          </div>
          <div>
            <dt>Estado</dt>
            <dd>
              <StatusBadge status={booking.status} />
            </dd>
          </div>
        </dl>

        <p className="confirmation__notice" role="status">
          <Mail size={20} aria-hidden="true" />
          Se ha enviado una notificación a tu correo electrónico.
        </p>

        <div className="confirmation__actions">
          <Button to="/mis-reservas">Ver mis reservas</Button>
          <Button to="/" variant="accent">
            Volver al inicio
          </Button>
        </div>
      </div>
    </div>
  );
}
