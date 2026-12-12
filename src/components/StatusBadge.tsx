import type { BookingStatus } from '../types';
import './StatusBadge.css';

const LABELS: Record<BookingStatus, string> = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  rechazada: 'Rechazada',
};

/** Etiqueta de estado: siempre texto + color, nunca solo color. */
export function StatusBadge({ status }: { status: BookingStatus }) {
  return <span className={`status-badge status-badge--${status}`}>{LABELS[status]}</span>;
}
