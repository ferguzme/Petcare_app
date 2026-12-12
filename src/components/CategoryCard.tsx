import type { Category } from '../types';
import { Button } from './Button';
import { CategoryIcon } from './CategoryIcon';
import './CategoryCard.css';

export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="card category-card">
      <div className="category-card__icon">
        <CategoryIcon category={category.id} />
      </div>
      <h3 className="card-title">{category.name}</h3>
      <p className="category-card__description text-success">{category.description}</p>
      <Button
        to={`/buscar?categoria=${category.id}`}
        compact
        className="category-card__action"
        aria-label={`Ver servicios de ${category.name}`}
      >
        Ver servicios
      </Button>
    </article>
  );
}
