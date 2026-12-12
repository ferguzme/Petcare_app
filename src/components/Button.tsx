import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'accent' | 'success' | 'danger';

interface CommonProps {
  variant?: ButtonVariant;
  compact?: boolean;
  block?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { to?: undefined };

type ButtonAsLink = CommonProps & { to: string; 'aria-label'?: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function buildClassName({ variant = 'primary', compact, block, className }: CommonProps): string {
  return ['btn', `btn--${variant}`, compact && 'btn--compact', block && 'btn--block', className]
    .filter(Boolean)
    .join(' ');
}

/**
 * Botón del sistema de diseño. Con `to` se renderiza como enlace de navegación
 * (mismo aspecto visual, semántica de enlace).
 */
export function Button(props: ButtonProps) {
  const classes = buildClassName(props);

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} aria-label={props['aria-label']}>
        {props.children}
      </Link>
    );
  }

  const { variant: _variant, compact: _compact, block: _block, className: _className, children, type, ...rest } = props;
  return (
    <button type={type ?? 'button'} className={classes} {...rest}>
      {children}
    </button>
  );
}
