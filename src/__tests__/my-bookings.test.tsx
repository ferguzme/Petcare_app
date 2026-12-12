import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { makeBooking, readStoredBookings, renderWithProviders, seedBookings } from '../test/renderWithProviders';

describe('Mis reservas (RF-08)', () => {
  it('cancela una reserva tras confirmar en el diálogo y muestra el estado vacío', async () => {
    seedBookings([makeBooking()]);
    const user = userEvent.setup();
    renderWithProviders('/mis-reservas');

    expect(screen.getByRole('heading', { name: 'Baño completo' })).toBeInTheDocument();
    expect(screen.getByText('Proveedor: PetSpa')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mis reservas: 1 reserva' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Cancelar reserva/ }));
    const dialog = screen.getByRole('dialog', { name: '¿Cancelar esta reserva?' });
    await user.click(within(dialog).getByRole('button', { name: 'Sí, cancelar' }));

    expect(await screen.findByText('No tienes reservas registradas.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mis reservas: 0 reservas' })).toBeInTheDocument();
    expect(readStoredBookings()).toHaveLength(0);
  });
});
