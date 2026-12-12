import type { Provider } from '../types';
import { getCategoryName } from '../data/categories';
import { formatCOP } from '../utils/format';
import { Button } from './Button';
import './ProviderCard.css';

interface ProviderCardProps {
  provider: Provider;
  /** "featured": tarjeta del Home (nombre + categoría). "result": tarjeta de búsqueda (más datos). */
  variant?: 'featured' | 'result';
}

export function ProviderCard({ provider, variant = 'result' }: ProviderCardProps) {
  return (
    <article className="card provider-card">
      <img
        className="provider-card__image"
        src={provider.image}
        alt={provider.imageAlt}
        width={800}
        height={450}
        loading="lazy"
      />
      <div className="provider-card__body">
        <h3 className="card-title">{provider.name}</h3>
        {variant === 'featured' ? (
          <p className="provider-card__category text-success">{getCategoryName(provider.category)}</p>
        ) : (
          <>
            <p className="provider-card__category text-success">{provider.description}</p>
            <p className="meta">Ubicación: {provider.location}</p>
            <p className="meta">Precio: Desde {formatCOP(provider.priceFrom)}</p>
          </>
        )}
      </div>
      <Button
        to={`/proveedor/${provider.id}`}
        compact
        className="provider-card__action"
        aria-label={`Ver perfil de ${provider.name}`}
      >
        Ver perfil
      </Button>
    </article>
  );
}
