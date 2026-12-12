import { Star } from 'lucide-react';

/** Calificación de 1 a 5 estrellas con texto alternativo. */
export function StarRating({ rating }: { rating: number }) {
  return (
    <span className="star-rating" role="img" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={18}
          aria-hidden="true"
          fill={index < rating ? 'var(--color-accent)' : 'none'}
          color={index < rating ? 'var(--color-accent)' : 'var(--color-input-border)'}
        />
      ))}
    </span>
  );
}
