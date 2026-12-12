import { Link } from 'react-router-dom';
import './Logo.css';

/** Logo original de PetCare: huella con corazón en azul y verde. */
export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="PetCare, ir al inicio">
      <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <ellipse cx="18" cy="24" rx="5" ry="7" fill="#2A6F97" />
        <ellipse cx="28" cy="15" rx="5" ry="7" fill="#2A6F97" />
        <ellipse cx="38" cy="15" rx="5" ry="7" fill="#2A6F97" />
        <ellipse cx="48" cy="24" rx="5" ry="7" fill="#2A6F97" />
        <path
          d="M33 54 C20 45 17 38 21 33 C24 29 30 30 33 35 C36 30 42 29 45 33 C49 38 46 45 33 54 Z"
          fill="#2E7D32"
        />
      </svg>
      <span className="logo__text">PetCare</span>
    </Link>
  );
}
