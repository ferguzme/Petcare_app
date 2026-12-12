import type { Provider, Service } from '../types';

export const providers: Provider[] = [
  {
    id: 'petspa',
    name: 'PetSpa',
    category: 'peluqueria',
    location: 'Chapinero',
    description: 'Peluquería canina con más de 10 años de experiencia.',
    priceFrom: 30000,
    featured: true,
    image: '/images/petspa.jpg',
    imageAlt: 'Perro asomado a una bañera junto a una toalla azul',
    services: [
      { id: 'petspa-bano', name: 'Baño completo', price: 30000, durationMin: 60 },
      { id: 'petspa-bano-corte', name: 'Baño + corte', price: 45000, durationMin: 90 },
      { id: 'petspa-unas', name: 'Corte de uñas', price: 15000, durationMin: 20 },
      { id: 'petspa-dental', name: 'Limpieza dental', price: 40000, durationMin: 45 },
    ],
    reviews: [
      { author: 'Andrés A.', rating: 4, comment: 'Excelente servicio' },
      { author: 'Felipe R.', rating: 5, comment: 'Lo recomendamos, muy profesionales.' },
    ],
  },
  {
    id: 'vetcare',
    name: 'VetCare',
    category: 'veterinaria',
    location: 'Usaquén',
    description: 'Veterinaria con servicio de consulta, vacunación y urgencias.',
    priceFrom: 50000,
    featured: true,
    image: '/images/vetcare.jpg',
    imageAlt: 'Veterinario examinando a un perro dachshund',
    services: [
      { id: 'vetcare-consulta', name: 'Consulta general', price: 50000, durationMin: 30 },
      { id: 'vetcare-vacuna', name: 'Vacunación', price: 65000, durationMin: 20 },
      { id: 'vetcare-desparasitacion', name: 'Desparasitación', price: 55000, durationMin: 20 },
      { id: 'vetcare-urgencia', name: 'Atención de urgencias', price: 120000, durationMin: 60 },
    ],
    reviews: [
      { author: 'Laura M.', rating: 5, comment: 'Atendieron a mi gata con mucho cariño.' },
      { author: 'Camilo P.', rating: 4, comment: 'Buena atención y explican todo con claridad.' },
    ],
  },
  {
    id: 'paseos-felices',
    name: 'Paseos Felices',
    category: 'paseo',
    location: 'Suba',
    description: 'Paseadores certificados con rutas seguras.',
    priceFrom: 15000,
    featured: true,
    image: '/images/paseos-felices.jpg',
    imageAlt: 'Personas paseando perros por un sendero del parque',
    services: [
      { id: 'paseos-30', name: 'Paseo de 30 minutos', price: 15000, durationMin: 30 },
      { id: 'paseos-60', name: 'Paseo de 1 hora', price: 25000, durationMin: 60 },
      { id: 'paseos-grupal', name: 'Paseo grupal en parque', price: 20000, durationMin: 90 },
    ],
    reviews: [
      { author: 'Diana C.', rating: 5, comment: 'Mi perro vuelve feliz y cansado.' },
      { author: 'Julián T.', rating: 4, comment: 'Muy puntuales y envían fotos del paseo.' },
    ],
  },
  {
    id: 'guarderia-peludos',
    name: 'Guardería Peludos',
    category: 'cuidado',
    location: 'Kennedy',
    description: 'Cuidado temporal con espacio amplio y personal capacitado.',
    priceFrom: 40000,
    featured: true,
    image: '/images/guarderia-peludos.jpg',
    imageAlt: 'Grupo de perros en una zona de juego al aire libre',
    services: [
      { id: 'guarderia-dia', name: 'Guardería por día', price: 40000, durationMin: 480 },
      { id: 'guarderia-noche', name: 'Hospedaje por noche', price: 60000, durationMin: 720 },
      { id: 'guarderia-fin-semana', name: 'Fin de semana completo', price: 150000, durationMin: 2880 },
    ],
    reviews: [
      { author: 'Natalia G.', rating: 5, comment: 'Espacios limpios y personal muy atento.' },
      { author: 'Sergio V.', rating: 4, comment: 'Dejé a mi perro un fin de semana y todo salió bien.' },
    ],
  },
  {
    id: 'petsalud',
    name: 'PetSalud',
    category: 'veterinaria',
    location: 'Chapinero',
    description: 'Consulta veterinaria a domicilio.',
    priceFrom: 60000,
    featured: false,
    image: '/images/petsalud.jpg',
    imageAlt: 'Veterinario examinando a un gato blanco',
    services: [
      { id: 'petsalud-domicilio', name: 'Consulta a domicilio', price: 60000, durationMin: 45 },
      { id: 'petsalud-vacuna', name: 'Vacunación a domicilio', price: 75000, durationMin: 30 },
      { id: 'petsalud-control', name: 'Control de seguimiento', price: 65000, durationMin: 30 },
    ],
    reviews: [
      { author: 'Mariana L.', rating: 5, comment: 'Muy cómodo que vengan a la casa.' },
      { author: 'Óscar H.', rating: 4, comment: 'El veterinario fue amable y paciente.' },
    ],
  },
  {
    id: 'estetica-canina',
    name: 'Estética Canina',
    category: 'peluqueria',
    location: 'Usaquén',
    description: 'Baño, corte y spa para mascotas.',
    priceFrom: 35000,
    featured: false,
    image: '/images/estetica-canina.jpg',
    imageAlt: 'Perro bichón frisé recién arreglado con corbata azul',
    services: [
      { id: 'estetica-bano', name: 'Baño y secado', price: 35000, durationMin: 60 },
      { id: 'estetica-corte', name: 'Corte de raza', price: 50000, durationMin: 90 },
      { id: 'estetica-spa', name: 'Spa con hidratación', price: 60000, durationMin: 75 },
    ],
    reviews: [
      { author: 'Valentina R.', rating: 5, comment: 'Quedó hermoso y con un olor delicioso.' },
      { author: 'Tomás B.', rating: 4, comment: 'Buen trabajo, recomendado.' },
    ],
  },
];

export function getProvider(id: string | undefined): Provider | undefined {
  return providers.find((provider) => provider.id === id);
}

export function getService(provider: Provider, serviceId: string | undefined): Service | undefined {
  return provider.services.find((service) => service.id === serviceId);
}
