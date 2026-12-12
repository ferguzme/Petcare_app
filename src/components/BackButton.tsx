import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  /** Ruta a la que se vuelve si no hay historial previo (por ejemplo, al abrir un enlace directo). */
  fallback: string;
}

/** Botón de acento "← Volver". */
export function BackButton({ fallback }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    const state: unknown = window.history.state;
    const index = typeof state === 'object' && state !== null && 'idx' in state ? Number(state.idx) : 0;
    if (index > 0) navigate(-1);
    else navigate(fallback);
  };

  return (
    <button type="button" className="btn btn--accent btn--compact" onClick={handleClick}>
      <ArrowLeft size={20} aria-hidden="true" />
      Volver
    </button>
  );
}
