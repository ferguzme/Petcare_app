import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { makeBooking, readStoredBookings, renderWithProviders, seedBookings } from '../test/renderWithProviders';

describe('Panel del proveedor (HU5)', () => {
  it('confirma una reserva pendiente y el cambio queda en localStorage', async () => {
    seedBookings([makeBooking({ clientName: 'Laura Gómez', userId: 'usuario-1' })]);
    const user = userEvent.setup();
    renderWithProviders('/panel-proveedor');

    expect(screen.getByRole('heading', { name: 'Panel del proveedor' })).toBeInTheDocument();
    expect(screen.getByText('Cliente: Laura Gómez')).toBeInTheDocument();
    expect(screen.getByText('Pendiente')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Confirmar reserva/ }));

    expect(screen.getByText('Confirmada')).toBeInTheDocument();
    expect(screen.queryByText('Pendiente')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Rechazar reserva/ })).not.toBeInTheDocument();
    expect(readStoredBookings()[0].status).toBe('confirmada');
  });
});
