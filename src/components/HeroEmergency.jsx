import React from 'react';
import { Clock, Wrench, CreditCard, Phone, ListCollapse } from 'lucide-react';

export default function HeroEmergency() {
  const handleRequestAssistance = () => {
    // Initiate phone call directly as primary urgency action
    window.location.href = "tel:+56912345678";
  };

  const handleScrollToPricing = (e) => {
    e.preventDefault();
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-grid container">
        <div className="hero-content">
          <div className="urgent-tag animate-pulse">
            <span className="pulsing-red-dot"></span>
            ASISTENCIA DE EMERGENCIA ACTIVA
          </div>
          
          <h1 className="hero-title">
            Vulcanización a Domicilio y Asistencia en Ruta 24 Horas
          </h1>
          
          <p className="hero-subtitle">
            ¿Te quedaste en pana? Vamos hacia tu ubicación de inmediato. Equipos de última generación para autos, SUVs y camionetas en toda la Región Metropolitana.
          </p>
          
          {/* Trust Badges */}
          <div className="trust-badges-grid">
            <div className="trust-badge-card">
              <div className="badge-icon-wrapper">
                <Clock className="badge-icon" />
              </div>
              <div className="badge-text-group">
                <span className="badge-label">Llegada estimada</span>
                <span className="badge-value">20 a 35 minutos</span>
              </div>
            </div>

            <div className="trust-badge-card">
              <div className="badge-icon-wrapper">
                <Wrench className="badge-icon" />
              </div>
              <div className="badge-text-group">
                <span className="badge-label">Servicios</span>
                <span className="badge-value">Parches, ruedas y desmontaje</span>
              </div>
            </div>

            <div className="trust-badge-card">
              <div className="badge-icon-wrapper">
                <CreditCard className="badge-icon" />
              </div>
              <div className="badge-text-group">
                <span className="badge-label">Pagos seguros</span>
                <span className="badge-value">Efectivo, Transf. y Tarjetas</span>
              </div>
            </div>
          </div>
          
          {/* Call-to-actions */}
          <div className="hero-actions">
            <button 
              onClick={handleRequestAssistance} 
              className="btn-primary animate-glow"
              aria-label="Solicitar asistencia vial por teléfono"
            >
              <Phone className="btn-icon-svg" />
              SOLICITAR ASISTENCIA VIAL
            </button>
            <a 
              href="#pricing" 
              onClick={handleScrollToPricing}
              className="btn-secondary"
              aria-label="Ver tarifas del servicio"
            >
              <ListCollapse className="btn-icon-svg" />
              Ver Tarifas Transparentes
            </a>
          </div>
        </div>

        {/* Visual road assistance illustration / background detail */}
        <div className="hero-visual">
          <div className="road-background">
            <div className="road-line"></div>
            <div className="tire-glowing-wrapper">
              <svg className="glowing-tire" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" stroke="url(#tireGrad)" />
                <circle cx="12" cy="12" r="7" stroke="url(#tireGrad)" strokeDasharray="3 2" />
                <circle cx="12" cy="12" r="3" stroke="url(#tireGrad)" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="url(#tireGrad)" />
                <defs>
                  <linearGradient id="tireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#D97706" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="hud-metric metric-1">
              <span className="hud-title">Velocidad de Ruta</span>
              <span className="hud-data text-amber">30 min prom.</span>
            </div>
            <div className="hud-metric metric-2">
              <span className="hud-title">Cobertura Metropolitana</span>
              <span className="hud-data text-green">13 Comunas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
