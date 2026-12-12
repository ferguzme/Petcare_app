import { MessageCircle } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© 2026 PetCare</p>
        <a
          className="footer__contact"
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contáctanos por WhatsApp (se abre en una pestaña nueva)"
        >
          <MessageCircle size={20} aria-hidden="true" />
          Contáctanos
        </a>
      </div>
    </footer>
  );
}
