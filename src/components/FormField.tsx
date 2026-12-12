import type { ReactNode } from 'react';

interface FormFieldProps {
  /** id del control; el mensaje de error usa `${id}-error`. */
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

/** Etiqueta visible + control + mensaje de error asociado (role="alert"). */
export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Atributos de accesibilidad para un control con posible error. */
export function fieldA11y(id: string, error?: string) {
  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  } as const;
}
