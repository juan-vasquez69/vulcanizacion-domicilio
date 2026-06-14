import React from 'react';
import { Disc, Wrench, Truck, Gauge } from 'lucide-react';

export default function ServicesGrid() {
  const services = [
    {
      icon: <Wrench className="service-card-icon" />,
      title: "Reparación de Pinchazos",
      detail: "Desmontaje técnico, detección de fugas y aplicación de parches interiores o tapones de alta resistencia según el daño del neumático."
    },
    {
      icon: <Disc className="service-card-icon" />,
      title: "Cambio de Neumático de Repuesto",
      detail: "¿No tienes las herramientas o los pernos están rodados? Realizamos el cambio por tu rueda de auxilio de forma rápida y segura."
    },
    {
      icon: <Truck className="service-card-icon" />,
      title: "Vulcanización Móvil Premium",
      detail: "Llevamos maquinaria pesada portátil a tu casa, oficina o carretera para desmontar y reparar neumáticos de perfil bajo o vehículos SUV."
    },
    {
      icon: <Gauge className="service-card-icon" />,
      title: "Inspección y Presión de Aire",
      detail: "Revisión completa del estado de tus neumáticos y ajuste de presión óptima para que continúes tu viaje sin riesgos."
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-tagline">NUESTROS SERVICIOS</span>
          <h2 className="section-title">Soluciones Rápidas en Ruta y Taller</h2>
          <div className="section-divider"></div>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-card-header">
                <div className="service-icon-bg">
                  {service.icon}
                </div>
                <h3 className="service-card-title">{service.title}</h3>
              </div>
              <p className="service-card-detail">{service.detail}</p>
              <div className="service-card-footer">
                <a 
                  href="tel:+56912345678" 
                  className="service-link"
                  aria-label={`Solicitar servicio de ${service.title}`}
                >
                  Pedir Servicio
                  <span className="arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
