export type CategoryId = 'veterinaria' | 'peluqueria' | 'paseo' | 'cuidado';
export type UserRole = 'propietario' | 'proveedor';
export type BookingStatus = 'pendiente' | 'confirmada' | 'rechazada';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface Session {
  userId: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  durationMin: number;
}

export interface Review {
  author: string;
  rating: number;
  comment: string;
}

export interface Provider {
  id: string;
  name: string;
  category: CategoryId;
  location: string;
  description: string;
  priceFrom: number;
  services: Service[];
  reviews: Review[];
  featured: boolean;
  /** Ruta pública de la foto (servida desde /public/images). */
  image: string;
  /** Texto alternativo de la foto. */
  imageAlt: string;
}

export interface Booking {
  id: string;
  providerId: string;
  serviceId: string;
  userId: string;
  clientName: string;
  date: string;
  time: string;
  status: BookingStatus;
  createdAt: string;
}
