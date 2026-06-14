import React from 'react';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container container">
        <a href="/" className="logo-link">
          <svg className="tire-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" strokeDasharray="3 3" />
            <circle cx="12" cy="12" r="2" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
          <span className="brand-name">TuMarca <span className="highlight">Vulca</span></span>
        </a>

        <div className="header-right">
          <div className="status-badge" aria-label="Abierto ahora, asistencia 24/7">
            <span className="pulsing-dot"></span>
            <span className="status-text">Abierto Ahora - Asistencia 24/7</span>
          </div>

          <a href="tel:+56912345678" className="desktop-cta-btn">
            <svg className="btn-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            <span>Fono Emergencia: +56 9 1234 5678</span>
          </a>
        </div>
      </div>
    </header>
  );
}
