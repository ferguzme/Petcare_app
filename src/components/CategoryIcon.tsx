import { House, MapPin, Scissors, Stethoscope, type LucideIcon } from 'lucide-react';
import type { CategoryId } from '../types';

const ICONS: Record<CategoryId, LucideIcon> = {
  veterinaria: Stethoscope,
  peluqueria: Scissors,
  paseo: MapPin,
  cuidado: House,
};

interface CategoryIconProps {
  category: CategoryId;
  size?: number;
}

/** Ícono lineal de una categoría. Es decorativo: el nombre siempre va como texto al lado. */
export function CategoryIcon({ category, size = 28 }: CategoryIconProps) {
  const Icon = ICONS[category];
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
