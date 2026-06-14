import React from 'react';
import Header from './components/Header';
import HeroEmergency from './components/HeroEmergency';
import ServicesGrid from './components/ServicesGrid';
import PricingTable from './components/PricingTable';
import CoverageAreas from './components/CoverageAreas';
import FAQAccordion from './components/FAQAccordion';
import FloatingActionButton from './components/FloatingActionButton';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      {/* Persistant elements */}
      <FloatingActionButton />
      <Header />
      
      {/* Page layout sections */}
      <main>
        <HeroEmergency />
        <ServicesGrid />
        <PricingTable />
        <CoverageAreas />
        <FAQAccordion />
      </main>

      <Footer />
    </div>
  );
}

export default App;
