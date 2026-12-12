import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProvider, getService } from '../data/providers';
import { useBookings } from '../context/BookingsContext';
import { TIME_SLOTS, formatCOP, todayISO } from '../utils/format';
import { MESSAGES } from '../utils/validation';
import { BackButton } from '../components/BackButton';
import { Button } from '../components/Button';
import { FormField, fieldA11y } from '../components/FormField';
import { NotFoundPage } from './NotFoundPage';
import './BookingPage.css';

interface BookingErrors {
  date?: string;
  time?: string;
}

export function BookingPage() {
  const { proveedorId, servicioId } = useParams();
  const navigate = useNavigate();
  const { addBooking, isSlotTaken } = useBookings();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});

  const provider = getProvider(proveedorId);
  const service = provider ? getService(provider, servicioId) : undefined;

  if (!provider || !service) {
    return <NotFoundPage title="Servicio no encontrado" message="El servicio que quieres reservar no existe." />;
  }

  const today = todayISO();

  const handleDateChange = (value: string) => {
    setDate(value);
    setErrors((previous) => ({ ...previous, date: undefined }));
    // Si la hora elegida queda ocupada en la nueva fecha, se limpia.
    if (time && value && isSlotTaken(provider.id, value, time)) setTime('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: BookingErrors = {};

    if (!date) nextErrors.date = MESSAGES.dateRequired;
    else if (date < today) nextErrors.date = MESSAGES.datePast;

    if (!time) nextErrors.time = MESSAGES.timeRequired;
    else if (date && isSlotTaken(provider.id, date, time)) nextErrors.time = MESSAGES.timeTaken;

    setErrors(nextErrors);
    if (nextErrors.date || nextErrors.time) return;

    const booking = addBooking({ providerId: provider.id, serviceId: service.id, date, time });
    navigate(`/confirmacion/${booking.id}`);
  };

  return (
    <div className="container page">
      <div className="back-row">
        <BackButton fallback={`/proveedor/${provider.id}`} />
      </div>

      <div className="booking">
        <h1 className="page-title">Selecciona fecha y hora</h1>
        <p className="booking__summary">
          Servicio: <strong>{service.name}</strong> | Proveedor: <strong>{provider.name}</strong>
        </p>
        <p className="meta">Precio: {formatCOP(service.price)}</p>

        <form className="card form booking__form" onSubmit={handleSubmit} noValidate>
          <FormField id="booking-date" label="Fecha" error={errors.date}>
            <input
              {...fieldA11y('booking-date', errors.date)}
              className="field__control"
              type="date"
              min={today}
              value={date}
              onChange={(event) => handleDateChange(event.target.value)}
            />
          </FormField>

          <FormField id="booking-time" label="Hora" error={errors.time}>
            <select
              {...fieldA11y('booking-time', errors.time)}
              className="field__control"
              value={time}
              onChange={(event) => {
                setTime(event.target.value);
                setErrors((previous) => ({ ...previous, time: undefined }));
              }}
            >
              <option value="">Selecciona una hora</option>
              {TIME_SLOTS.map((slot) => {
                const taken = date !== '' && isSlotTaken(provider.id, date, slot);
                return (
                  <option key={slot} value={slot} disabled={taken}>
                    {taken ? `${slot} (ocupado)` : slot}
                  </option>
                );
              })}
            </select>
          </FormField>
          {!date && <p className="meta">Elige una fecha para ver los horarios disponibles.</p>}

          <Button type="submit" block>
            Confirmar reserva
          </Button>
        </form>
      </div>
    </div>
  );
}
