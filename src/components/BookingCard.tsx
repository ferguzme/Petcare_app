import type { ReactNode } from 'react';
import type { Booking } from '../types';
import { getProvider, getService } from '../data/providers';
import { StatusBadge } from './StatusBadge';
import './BookingCard.css';

interface BookingCardProps {
  booking: Booking;
  /** Líneas extra de detalle (por ejemplo, "Cliente: X"). */
  details: ReactNode;
  /** Botones de acción. */
  actions?: ReactNode;
}

/** Tarjeta de reserva usada en Mis reservas y en el Panel del proveedor. */
export function BookingCard({ booking, details, actions }: BookingCardProps) {
  const provider = getProvider(booking.providerId);
  const service = provider ? getService(provider, booking.serviceId) : undefined;

  return (
    <li className="card booking-card">
      <div className="booking-card__info">
        <div className="booking-card__heading">
          <h2 className="card-title">{service?.name ?? 'Servicio no disponible'}</h2>
          <StatusBadge status={booking.status} />
        </div>
        <div className="booking-card__details">{details}</div>
      </div>
      {actions && <div className="booking-card__actions">{actions}</div>}
    </li>
  );
}

export function getBookingNames(booking: Booking): { providerName: string; serviceName: string } {
  const provider = getProvider(booking.providerId);
  const service = provider ? getService(provider, booking.serviceId) : undefined;
  return {
    providerName: provider?.name ?? 'Proveedor no disponible',
    serviceName: service?.name ?? 'Servicio no disponible',
  };
}
