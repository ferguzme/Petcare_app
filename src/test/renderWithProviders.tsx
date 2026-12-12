import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';
import { AuthProvider, GUEST_ID, GUEST_NAME } from '../context/AuthContext';
import { BookingsProvider } from '../context/BookingsContext';
import { ToastProvider } from '../context/ToastContext';
import { STORAGE_KEYS } from '../utils/storage';
import type { Booking, User } from '../types';

/** Monta la app completa (rutas + layout + contextos) en la ruta indicada. */
export function renderWithProviders(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ToastProvider>
        <AuthProvider>
          <BookingsProvider>
            <App />
          </BookingsProvider>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

/** Crea una reserva de prueba (por defecto: invitado, PetSpa, Baño completo, pendiente). */
export function makeBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    id: 'reserva-1',
    providerId: 'petspa',
    serviceId: 'petspa-bano',
    userId: GUEST_ID,
    clientName: GUEST_NAME,
    date: '2030-06-15',
    time: '09:00',
    status: 'pendiente',
    createdAt: '2030-06-01T10:00:00.000Z',
    ...overrides,
  };
}

export function seedBookings(bookings: Booking[]): void {
  localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
}

export function readStoredBookings(): Booking[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.bookings) ?? '[]') as Booking[];
}

export function readStoredUsers(): User[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) ?? '[]') as User[];
}
