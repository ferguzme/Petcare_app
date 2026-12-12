import { CircleCheck, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import './Toast.css';

/** Aviso de éxito propio (reemplaza a window.alert). */
export function Toast() {
  const { toast, dismissToast } = useToast();

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          <CircleCheck size={22} aria-hidden="true" />
          <span className="toast__message">{toast.message}</span>
          <button type="button" className="toast__close" onClick={dismissToast} aria-label="Cerrar aviso">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
