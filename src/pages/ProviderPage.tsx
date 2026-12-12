import { useParams } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { getProvider } from '../data/providers';
import { getCategoryName } from '../data/categories';
import { formatCOP, formatDuration } from '../utils/format';
import { BackButton } from '../components/BackButton';
import { Button } from '../components/Button';
import { CategoryIcon } from '../components/CategoryIcon';
import { StarRating } from '../components/StarRating';
import { NotFoundPage } from './NotFoundPage';
import './ProviderPage.css';

export function ProviderPage() {
  const { id } = useParams();
  const provider = getProvider(id);

  if (!provider) {
    return <NotFoundPage title="Proveedor no encontrado" message="El proveedor que buscas no existe o ya no está disponible." />;
  }

  const [firstService] = provider.services;
  const average = provider.reviews.reduce((sum, review) => sum + review.rating, 0) / (provider.reviews.length || 1);

  return (
    <div className="container page">
      <div className="back-row">
        <BackButton fallback="/buscar" />
      </div>

      <section className="card profile__header" aria-labelledby="provider-name">
        <img className="profile__image" src={provider.image} alt={provider.imageAlt} width={800} height={450} />
        <div className="profile__info">
          <h1 id="provider-name" className="page-title">
            {provider.name}
          </h1>
          <p className="profile__meta">
            <span className="profile__chip">
              <CategoryIcon category={provider.category} size={18} />
              Categoría: {getCategoryName(provider.category)}
            </span>
            <span className="profile__chip">
              <MapPin size={18} aria-hidden="true" />
              Ubicación: {provider.location}
            </span>
          </p>
          <p>{provider.description}</p>
          <p className="profile__price text-success">Desde {formatCOP(provider.priceFrom)}</p>
          {firstService && (
            <Button to={`/reserva/${provider.id}/${firstService.id}`} className="profile__cta">
              Reservar servicio
            </Button>
          )}
        </div>
      </section>

      <section aria-labelledby="services-title" className="profile__section">
        <h2 id="services-title" className="section-title">
          Servicios disponibles
        </h2>
        <ul className="grid profile__services">
          {provider.services.map((service) => (
            <li key={service.id} className="card profile__service">
              <h3 className="card-title">{service.name}</h3>
              <p className="text-success profile__service-price">{formatCOP(service.price)}</p>
              <p className="meta profile__duration">
                <Clock size={16} aria-hidden="true" />
                Duración: {formatDuration(service.durationMin)}
              </p>
              <Button
                to={`/reserva/${provider.id}/${service.id}`}
                compact
                className="profile__select"
                aria-label={`Seleccionar ${service.name}`}
              >
                Seleccionar
              </Button>
            </li>
          ))}
        </ul>
        <p className="meta profile__hours">Horario de atención: lunes a sábado, de 08:00 a 17:00.</p>
      </section>

      <section aria-labelledby="reviews-title" className="profile__section">
        <h2 id="reviews-title" className="section-title">
          Reseñas <span className="profile__average">({average.toFixed(1)} de 5)</span>
        </h2>
        <ul className="list">
          {provider.reviews.map((review) => (
            <li key={review.author} className="card profile__review">
              <StarRating rating={review.rating} />
              <p>“{review.comment}”</p>
              <p className="meta">— {review.author}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
