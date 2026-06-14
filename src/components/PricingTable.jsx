import React from 'react';
import { DollarSign, Moon, Sun, Info } from 'lucide-react';

export default function PricingTable() {
  const prices = [
    {
      service: "Vulcanización a Domicilio Base",
      dayPrice: "Desde $24.990",
      nightPrice: "Desde $34.990",
      highlight: true
    },
    {
      service: "Cambio de Rueda de Repuesto",
      dayPrice: "Desde $19.990",
      nightPrice: "Desde $29.990",
      highlight: false
    },
    {
      service: "Asistencia Express en Carretera",
      dayPrice: "Cotización inmediata",
      nightPrice: "Cotización inmediata",
      highlight: false
    }
  ];

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <div className="section-header">
          <span className="section-tagline">TARIFAS CLARAS</span>
          <h2 className="section-title">Estrategia de Precios Transparentes</h2>
          <div className="section-divider"></div>
        </div>

        {/* Pricing Layout for desktop (table) and mobile (cards) */}
        <div className="pricing-table-wrapper">
          <table className="pricing-table">
            <thead>
              <tr>
                <th className="th-service">Servicio</th>
                <th className="th-price">
                  <span className="th-icon-text">
                    <Sun className="price-type-icon text-amber" />
                    Horario Hábil (08:00 - 20:00)
                  </span>
                </th>
                <th className="th-price">
                  <span className="th-icon-text">
                    <Moon className="price-type-icon text-indigo" />
                    Horario Nocturno / Festivos
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {prices.map((item, idx) => (
                <tr key={idx} className={item.highlight ? "row-highlight" : ""}>
                  <td className="td-service">
                    <div className="service-name-container">
                      <span className="bullet"></span>
                      {item.service}
                    </div>
                  </td>
                  <td className="td-price day-price">{item.dayPrice}</td>
                  <td className="td-price night-price">{item.nightPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View Card Grid */}
        <div className="pricing-mobile-cards">
          {prices.map((item, idx) => (
            <div key={idx} className={`pricing-card ${item.highlight ? "card-highlight" : ""}`}>
              <div className="pricing-card-header">
                <h3>{item.service}</h3>
                {item.highlight && <span className="popular-badge">Recomendado</span>}
              </div>
              <div className="pricing-card-row">
                <div className="pricing-card-col">
                  <div className="time-header">
                    <Sun className="card-icon text-amber" />
                    <span>Día (08:00 - 20:00)</span>
                  </div>
                  <div className="card-price">{item.dayPrice}</div>
                </div>
                <div className="pricing-card-col">
                  <div className="time-header">
                    <Moon className="card-icon text-indigo" />
                    <span>Noche / Festivos</span>
                  </div>
                  <div className="card-price">{item.nightPrice}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote / Disclaimer */}
        <div className="pricing-disclaimer">
          <Info className="disclaimer-icon" />
          <p className="disclaimer-text">
            Los valores base incluyen el traslado técnico. El valor final puede variar según la comuna exacta y la complejidad del vehículo. <strong>¡Te daremos el precio cerrado antes de salir!</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
