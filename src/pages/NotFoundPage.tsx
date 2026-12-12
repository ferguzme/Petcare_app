import { PawPrint } from 'lucide-react';
import { Button } from '../components/Button';

interface NotFoundPageProps {
  title?: string;
  message?: string;
}

export function NotFoundPage({
  title = 'Página no encontrada',
  message = 'La página que buscas no existe o cambió de dirección.',
}: NotFoundPageProps) {
  return (
    <div className="container page">
      <div className="empty-state card">
        <span className="empty-state__icon">
          <PawPrint size={28} aria-hidden="true" />
        </span>
        <h1 className="page-title">{title}</h1>
        <p>{message}</p>
        <Button to="/" variant="accent">
          Volver al inicio
        </Button>
      </div>
    </div>
  );
}
