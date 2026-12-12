import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Booking, BookingStatus } from '../types';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';
import { createId } from '../utils/format';
import { useAuth } from './AuthContext';

export interface NewBookingInput {
  providerId: string;
  serviceId: string;
  date: string;
  time: string;
}

interface BookingsContextValue {
  /** Todas las reservas (para el panel del proveedor). */
  bookings: Booking[];
  /** Reservas del usuario en sesión o del invitado. */
  myBookings: Booking[];
  getBooking: (id: string | undefined) => Booking | undefined;
  addBooking: (input: NewBookingInput) => Booking;
  cancelBooking: (id: string) => void;
  setStatus: (id: string, status: BookingStatus) => void;
  /** Indica si una franja ya está ocupada para ese proveedor y esa fecha (las rechazadas liberan la franja). */
  isSlotTaken: (providerId: string, date: string, time: string) => boolean;
  reset: () => void;
}

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const { activeUserId, activeUserName } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>(() => readStorage<Booking[]>(STORAGE_KEYS.bookings, []));

  useEffect(() => writeStorage(STORAGE_KEYS.bookings, bookings), [bookings]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.bookings) setBookings(readStorage<Booking[]>(STORAGE_KEYS.bookings, []));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const myBookings = useMemo(
    () => bookings.filter((booking) => booking.userId === activeUserId),
    [bookings, activeUserId],
  );

  const getBooking = useCallback((id: string | undefined) => bookings.find((booking) => booking.id === id), [bookings]);

  const addBooking = useCallback(
    (input: NewBookingInput) => {
      const booking: Booking = {
        id: createId(),
        providerId: input.providerId,
        serviceId: input.serviceId,
        userId: activeUserId,
        clientName: activeUserName,
        date: input.date,
        time: input.time,
        status: 'pendiente',
        createdAt: new Date().toISOString(),
      };
      setBookings((previous) => [...previous, booking]);
      return booking;
    },
    [activeUserId, activeUserName],
  );

  const cancelBooking = useCallback((id: string) => {
    setBookings((previous) => previous.filter((booking) => booking.id !== id));
  }, []);

  const setStatus = useCallback((id: string, status: BookingStatus) => {
    setBookings((previous) => previous.map((booking) => (booking.id === id ? { ...booking, status } : booking)));
  }, []);

  const isSlotTaken = useCallback(
    (providerId: string, date: string, time: string) =>
      bookings.some(
        (booking) =>
          booking.providerId === providerId &&
          booking.date === date &&
          booking.time === time &&
          booking.status !== 'rechazada',
      ),
    [bookings],
  );

  const reset = useCallback(() => setBookings([]), []);

  const value = useMemo<BookingsContextValue>(
    () => ({ bookings, myBookings, getBooking, addBooking, cancelBooking, setStatus, isSlotTaken, reset }),
    [bookings, myBookings, getBooking, addBooking, cancelBooking, setStatus, isSlotTaken, reset],
  );

  return <BookingsContext value={value}>{children}</BookingsContext>;
}

export function useBookings(): BookingsContextValue {
  const context = useContext(BookingsContext);
  if (!context) throw new Error('useBookings debe usarse dentro de <BookingsProvider>');
  return context;
}
