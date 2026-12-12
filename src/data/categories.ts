import type { Category, CategoryId } from '../types';

export const categories: Category[] = [
  {
    id: 'veterinaria',
    name: 'Veterinaria',
    description: 'Consultas, vacunas y cuidados médicos',
  },
  {
    id: 'peluqueria',
    name: 'Peluquería',
    description: 'Baño, corte y cuidado estético',
  },
  {
    id: 'paseo',
    name: 'Paseo',
    description: 'Paseadores de confianza para tu mascota',
  },
  {
    id: 'cuidado',
    name: 'Cuidado temporal',
    description: 'Guarderías y cuidadores temporales',
  },
];

export function isCategoryId(value: string | null): value is CategoryId {
  return categories.some((category) => category.id === value);
}

export function getCategoryName(id: CategoryId): string {
  return categories.find((category) => category.id === id)?.name ?? id;
}
