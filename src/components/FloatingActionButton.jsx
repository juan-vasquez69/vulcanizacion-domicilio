import React from 'react';

export default function FloatingActionButton() {
  return (
    /* Floating action buttons container, visible only on mobile */
    <div className="fixed-fab-container">
      <a 
        href="tel:+56912345678" 
        className="fab-button btn-call"
        aria-label="Llamar asistencia"
      >
        <svg className="fab-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
        </svg>
        <span>LLAMAR AHORA</span>
      </a>
      
      <a 
        href="https://wa.me/56912345678?text=Hola,%20necesito%20asistencia%20de%20vulcanizaci%C3%B3n%20en%20mi%20ubicaci%C3%B3n" 
        className="fab-button btn-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="fab-icon fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.333 4.982L2 22l5.233-1.371a9.994 9.994 0 004.777 1.21h.005c5.505 0 9.989-4.478 9.99-9.985A9.998 9.998 0 0012.012 2zm5.72 14.158c-.244.688-1.215 1.252-1.68 1.293-.464.04-1.042.062-1.68-.146-2.585-.845-4.254-3.486-4.383-3.658-.129-.171-1.049-1.398-1.049-2.667 0-1.269.664-1.892.9-.215.236-.323.515-.403.687-.403.173 0 .344.004.494.011.162.007.378-.061.593.456.216.518.743 1.815.807 1.946.065.13.108.281.021.455-.086.173-.13.281-.258.434l-.258.26c-.129.13-.263.272-.113.528.15.256.666 1.096 1.43 1.776.983.876 1.811 1.146 2.069 1.275.258.128.409.108.56-.067.15-.175.645-.75.817-1.006.172-.256.344-.214.58-.128.237.086 1.503.709 1.761.838.258.128.43.192.494.301.065.11.065.632-.178 1.32z"/>
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
