import { screen } from '@testing-library/react';
import { renderWithProviders } from '../test/renderWithProviders';

describe('Búsqueda por categoría (HU2)', () => {
  it('con ?categoria=veterinaria solo muestra VetCare y PetSalud', () => {
    renderWithProviders('/buscar?categoria=veterinaria');

    expect(screen.getByRole('heading', { level: 1, name: 'Buscar servicios' })).toBeInTheDocument();
    expect(screen.getByLabelText('Categoría')).toHaveValue('veterinaria');

    const names = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
    expect(names).toEqual(['VetCare', 'PetSalud']);

    expect(screen.getByRole('link', { name: 'Ver perfil de VetCare' })).toHaveAttribute('href', '/proveedor/vetcare');
    expect(screen.queryByRole('heading', { name: 'PetSpa' })).not.toBeInTheDocument();
  });
});
