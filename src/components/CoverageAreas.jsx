import React, { useState } from 'react';
import { Search, MapPin, MessageCircle } from 'lucide-react';

export default function CoverageAreas() {
  const allComunas = [
    "Santiago Centro", "Providencia", "Las Condes", "Vitacura", 
    "Ñuñoa", "Lo Barnechea", "La Reina", "Peñalolén", 
    "Macul", "San Miguel", "Maipú", "Pudahuel", "Quilicura"
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const filteredComunas = allComunas.filter(comuna => 
    comuna.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="coverage-section" id="coverage">
      <div className="container">
        <div className="coverage-card-wrapper">
          <div className="coverage-grid">
            <div className="coverage-info">
              <span className="coverage-tagline">ZONAS DE SERVICIO</span>
              <h2 className="coverage-title">Cobertura Inmediata en la Región Metropolitana</h2>
              <p className="coverage-description">
                Nuestras unidades móviles están distribuidas estratégicamente por las principales autopistas e intersecciones de Santiago para asegurar un arribo express.
              </p>

              {/* Comuna Search Filter */}
              <div className="search-box">
                <Search className="search-icon" />
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Busca tu comuna..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Buscar comuna de cobertura"
                />
              </div>

              {/* Extension Warning/CTA */}
              <div className="coverage-notice-box">
                <h4 className="notice-title">¿Tu comuna no aparece en la lista?</h4>
                <p className="notice-text">
                  Consúltanos directamente por WhatsApp; cubrimos zonas periféricas y autopistas bajo condiciones especiales.
                </p>
                <a 
                  href="https://wa.me/56912345678?text=Hola,%20mi%20comuna%20no%20est%C3%A1%20en%20la%20lista%20principal.%20%C2%BFCubren%20[Escribe%20tu%20comuna]%20para%20asistencia%20vial?" 
                  className="btn-whatsapp-small"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Consultar cobertura por WhatsApp"
                >
                  <MessageCircle className="btn-icon-svg" />
                  Consultar Cobertura
                </a>
              </div>
            </div>

            {/* Interactive Comunas Grid */}
            <div className="coverage-list-wrapper">
              <div className="list-header">
                <MapPin className="pin-icon animate-bounce" />
                <span>Comunas Activas ({filteredComunas.length})</span>
              </div>
              
              {filteredComunas.length > 0 ? (
                <div className="comunas-grid">
                  {filteredComunas.map((comuna, index) => (
                    <div key={index} className="comuna-badge animate-fade-in">
                      <span className="badge-dot"></span>
                      <span className="comuna-name">{comuna}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <p>No encontramos "{searchTerm}" en la cobertura directa.</p>
                  <p className="subtext">Pero no te preocupes, ¡escríbenos al WhatsApp y enviaremos una unidad de asistencia!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
