import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readStoredBookings, renderWithProviders } from '../test/renderWithProviders';

describe('Flujo de reserva (HU4)', () => {
  it('elige fecha y hora, confirma y la reserva queda registrada como pendiente', async () => {
    const user = userEvent.setup();
    renderWithProviders('/reserva/petspa/petspa-bano');

    expect(screen.getByRole('heading', { name: 'Selecciona fecha y hora' })).toBeInTheDocument();
    expect(screen.getByText('Baño completo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mis reservas: 0 reservas' })).toBeInTheDocument();

    await user.type(screen.getByLabelText('Fecha'), '2030-06-15');
    await user.selectOptions(screen.getByLabelText('Hora'), '09:00');
    await user.click(screen.getByRole('button', { name: 'Confirmar reserva' }));

    expect(await screen.findByRole('heading', { name: 'Reserva confirmada' })).toBeInTheDocument();
    expect(screen.getByText('Se ha enviado una notificación a tu correo electrónico.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mis reservas: 1 reserva' })).toBeInTheDocument();

    const bookings = readStoredBookings();
    expect(bookings).toHaveLength(1);
    expect(bookings[0]).toMatchObject({
      providerId: 'petspa',
      serviceId: 'petspa-bano',
      date: '2030-06-15',
      time: '09:00',
      status: 'pendiente',
      clientName: 'Invitado',
    });
  });
});
