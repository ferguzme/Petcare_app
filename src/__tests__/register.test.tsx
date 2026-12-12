import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readStoredUsers, renderWithProviders } from '../test/renderWithProviders';

describe('Registro de usuarios (HU1)', () => {
  it('muestra errores con datos inválidos y no guarda ningún usuario', async () => {
    const user = userEvent.setup();
    renderWithProviders('/registro');

    await user.type(screen.getByLabelText('Nombre completo'), 'Ana Pérez');
    await user.type(screen.getByLabelText('Correo electrónico'), 'correo-sin-formato');
    await user.type(screen.getByLabelText('Contraseña'), 'clave1234');
    await user.type(screen.getByLabelText('Confirmar contraseña'), 'otraclave99');
    await user.click(screen.getByRole('button', { name: 'Registrarse' }));

    expect(screen.getByText('Introduce un correo válido')).toBeInTheDocument();
    expect(screen.getByText('Las contraseñas no coinciden')).toBeInTheDocument();
    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('heading', { name: 'Crear cuenta' })).toBeInTheDocument();
    expect(readStoredUsers()).toHaveLength(0);
  });

  it('registra al usuario, muestra el aviso y el Home lo saluda por su nombre', async () => {
    const user = userEvent.setup();
    renderWithProviders('/registro');

    await user.type(screen.getByLabelText('Nombre completo'), 'Ana Pérez');
    await user.type(screen.getByLabelText('Correo electrónico'), 'ana@correo.com');
    await user.type(screen.getByLabelText('Contraseña'), 'clave1234');
    await user.type(screen.getByLabelText('Confirmar contraseña'), 'clave1234');
    await user.selectOptions(screen.getByLabelText('Tipo de usuario'), 'proveedor');
    await user.click(screen.getByRole('button', { name: 'Registrarse' }));

    expect(await screen.findByText('Registro exitoso. Bienvenido a PetCare')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Hola, Ana Pérez' })).toBeInTheDocument();

    const users = readStoredUsers();
    expect(users).toHaveLength(1);
    expect(users[0]).toMatchObject({ name: 'Ana Pérez', email: 'ana@correo.com', role: 'proveedor' });
  });
});
