import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion() {
  const faqData = [
    {
      question: "¿Cuánto tardan en llegar a mi ubicación?",
      answer: "Nuestro tiempo promedio de respuesta es de 20 a 40 minutos, dependiendo del tráfico y tu comuna exacta en Santiago. Te enviaremos la ubicación del técnico en tiempo real por WhatsApp."
    },
    {
      question: "¿Qué pasa si no tengo neumático de repuesto ni se puede reparar el mío?",
      answer: "No te preocupes. Al llamarnos, indícanos la medida de tu neumático (ej. 205/55 R16) y podemos llevarte un neumático nuevo o de segunda mano listo para instalar."
    },
    {
      question: "¿Cuáles son los medios de pago aceptados?",
      answer: "Para tu comodidad en ruta, nuestros técnicos portan máquinas Transbank para pagos con tarjetas de débito/crédito. También aceptamos transferencias electrónicas inmediatas y efectivo."
    },
    {
      question: "¿Reparan neumáticos con tecnología RunFlat?",
      answer: "Sí, contamos con herramientas especializadas en nuestras unidades móviles para trabajar con neumáticos RunFlat sin dañar la llanta ni los sensores de presión (TPMS)."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-tagline">PREGUNTAS COMUNES</span>
          <h2 className="section-title">Preguntas Frecuentes</h2>
          <div className="section-divider"></div>
        </div>

        <div className="faq-accordion-wrapper">
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}
              >
                <button 
                  className="faq-trigger" 
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <ChevronDown className="faq-chevron" />
                </button>
                
                <div 
                  id={`faq-answer-${index}`}
                  className="faq-content-pane"
                  role="region"
                  style={{ 
                    maxHeight: isOpen ? '250px' : '0px',
                    opacity: isOpen ? 1 : 0
                  }}
                >
                  <div className="faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
