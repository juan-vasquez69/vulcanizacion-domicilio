import React from 'react';
import { Phone, ShieldCheck, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg className="footer-tire-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
            </svg>
            <span className="footer-brand-name">TuMarca <span className="highlight">Vulca</span></span>
          </div>
          <p className="footer-tagline">
            Asistencia vial express y vulcanización móvil en Santiago de Chile. Llegamos donde estés las 24 horas del día, los 365 días del año.
          </p>
        </div>

        <div className="footer-info-group">
          <h4 className="footer-section-title">Contáctanos</h4>
          <ul className="footer-contact-list">
            <li>
              <a href="tel:+56912345678" className="footer-contact-link">
                <Phone className="contact-icon text-amber" />
                <span>+56 9 1234 5678</span>
              </a>
            </li>
            <li>
              <div className="footer-contact-item">
                <MapPin className="contact-icon text-amber" />
                <span>Santiago, Región Metropolitana, Chile</span>
              </div>
            </li>
            <li>
              <div className="footer-contact-item">
                <ShieldCheck className="contact-icon text-green" />
                <span>Técnicos certificados y herramientas premium</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} TuMarca Vulca. Todos los derechos reservados.</p>
          <div className="footer-meta-links">
            <a href="#privacy">Términos del Servicio</a>
            <span className="bullet"></span>
            <a href="#pricing">Tarifas</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
