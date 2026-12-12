import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { categories, getCategoryName, isCategoryId } from '../data/categories';
import { providers } from '../data/providers';
import { normalizeText } from '../utils/format';
import { Button } from '../components/Button';
import { FormField } from '../components/FormField';
import { ProviderCard } from '../components/ProviderCard';
import type { Provider } from '../types';
import './SearchPage.css';

const LOCATIONS = Array.from(new Set(providers.map((provider) => provider.location))).sort();

function matchesQuery(provider: Provider, query: string): boolean {
  const haystack = normalizeText(
    [
      provider.name,
      provider.description,
      provider.location,
      getCategoryName(provider.category),
      ...provider.services.map((service) => service.name),
    ].join(' '),
  );
  return normalizeText(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('categoria');
  const category = isCategoryId(categoryParam) ? categoryParam : '';
  const location = searchParams.get('ubicacion') ?? '';
  const query = searchParams.get('q') ?? '';

  const [categoryInput, setCategoryInput] = useState(category);
  const [locationInput, setLocationInput] = useState(location);

  // Si la URL cambia (menú, encabezado, botón atrás), los filtros la reflejan.
  useEffect(() => {
    setCategoryInput(category);
    setLocationInput(location);
  }, [category, location]);

  const results = useMemo(
    () =>
      providers.filter(
        (provider) =>
          (!category || provider.category === category) &&
          (!location || normalizeText(provider.location).includes(normalizeText(location))) &&
          (!query || matchesQuery(provider, query)),
      ),
    [category, location, query],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = new URLSearchParams();
    if (categoryInput) next.set('categoria', categoryInput);
    if (locationInput.trim()) next.set('ubicacion', locationInput.trim());
    if (query) next.set('q', query);
    setSearchParams(next);
  };

  const clearQuery = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    setSearchParams(next);
  };

  return (
    <div className="container page">
      <h1 className="page-title">Buscar servicios</h1>

      <form className="card search__filters" onSubmit={handleSubmit} aria-label="Filtros de búsqueda">
        <FormField id="filter-category" label="Categoría">
          <select
            id="filter-category"
            className="field__control"
            value={categoryInput}
            onChange={(event) => setCategoryInput(isCategoryId(event.target.value) ? event.target.value : '')}
          >
            <option value="">Todas las categorías</option>
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="filter-location" label="Ubicación">
          <input
            id="filter-location"
            className="field__control"
            type="text"
            list="locations"
            placeholder="Ej.: Chapinero"
            value={locationInput}
            onChange={(event) => setLocationInput(event.target.value)}
          />
          <datalist id="locations">
            {LOCATIONS.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        </FormField>

        <Button type="submit" className="search__submit">
          Buscar
        </Button>
      </form>

      <div className="search__summary">
        <p role="status" className="meta">
          {results.length === 1 ? '1 resultado' : `${results.length} resultados`}
          {query && <> para “{query}”</>}
        </p>
        {query && (
          <button type="button" className="link" onClick={clearQuery}>
            Quitar búsqueda “{query}”
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid">
          {results.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      ) : (
        <div className="empty-state card">
          <span className="empty-state__icon">
            <SearchX size={28} aria-hidden="true" />
          </span>
          <p>No encontramos servicios con esos filtros</p>
        </div>
      )}
    </div>
  );
}
