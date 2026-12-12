import { Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { categories } from '../data/categories';
import { providers } from '../data/providers';
import { Button } from '../components/Button';
import { CategoryCard } from '../components/CategoryCard';
import { ProviderCard } from '../components/ProviderCard';
import './HomePage.css';

export function HomePage() {
  const { currentUser } = useAuth();
  const featured = providers.filter((provider) => provider.featured);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__text">
            <h1 id="hero-title" className="hero__title">
              Hola, {currentUser?.name ?? 'invitado'}
            </h1>
            <p className="hero__subtitle">¿Qué necesita tu mascota hoy?</p>
            <Button to="/buscar" variant="accent">
              <Search size={20} aria-hidden="true" />
              Buscar servicios
            </Button>
          </div>
          <img
            className="hero__image"
            src="/images/hero.jpg"
            alt="Perro y gato descansando juntos sobre la hierba"
            width={1000}
            height={588}
          />
        </div>
      </section>

      <div className="container page">
        <section aria-labelledby="categories-title" className="home__section">
          <h2 id="categories-title" className="section-title">
            Categorías principales
          </h2>
          <div className="grid">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        <section aria-labelledby="featured-title" className="home__section">
          <h2 id="featured-title" className="section-title">
            Proveedores destacados
          </h2>
          <div className="grid">
            {featured.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} variant="featured" />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
