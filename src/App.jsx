import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import TripleCheckProcess from './components/TripleCheckProcess';
import VisaExpatSpecialty from './components/VisaExpatSpecialty';
import PriceCalculator from './components/PriceCalculator';
import RefundStatusLookup from './components/RefundStatusLookup';
import Testimonials from './components/Testimonials';
import TaxInsights from './components/TaxInsights';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DraftRequestModal from './components/DraftRequestModal';
import DocumentChecklistModal from './components/DocumentChecklistModal';
import { COMPANY_INFO } from './data/taxData';

export default function App() {
  const [isDraftModalOpen, setIsDraftModalOpen] = useState(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Top Header */}
      <Header 
        onOpenDraftModal={() => setIsDraftModalOpen(true)}
        onOpenChecklist={() => setIsChecklistOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero with 3D Live Simulation */}
        <Hero 
          onOpenDraftModal={() => setIsDraftModalOpen(true)}
        />

        {/* 2. Services Spectrum */}
        <ServicesSection 
          onOpenDraftModal={() => setIsDraftModalOpen(true)}
        />

        {/* 3. 3-Tier Quality Review Process */}
        <TripleCheckProcess 
          onOpenDraftModal={() => setIsDraftModalOpen(true)}
        />

        {/* 4. Specialized Visa, Expat & Cross-Border Desk */}
        <VisaExpatSpecialty 
          onOpenDraftModal={() => setIsDraftModalOpen(true)}
        />

        {/* 5. 100% Transparent Fee Calculator */}
        <PriceCalculator 
          onOpenDraftModal={() => setIsDraftModalOpen(true)}
        />

        {/* 6. IRS & State Refund Status Tracker */}
        <RefundStatusLookup />

        {/* 7. Client Reviews & Social Proof */}
        <Testimonials />

        {/* 8. Tax Insights & IRS Updates */}
        <TaxInsights 
          onOpenDraftModal={() => setIsDraftModalOpen(true)}
        />

        {/* 9. Frequently Asked Questions */}
        <FaqSection 
          onOpenDraftModal={() => setIsDraftModalOpen(true)}
        />

        {/* 10. Contact & Message Desk */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer 
        onOpenDraftModal={() => setIsDraftModalOpen(true)}
        onOpenChecklist={() => setIsChecklistOpen(true)}
      />

      {/* Interactive Modals */}
      <DraftRequestModal 
        isOpen={isDraftModalOpen}
        onClose={() => setIsDraftModalOpen(false)}
      />

      <DocumentChecklistModal 
        isOpen={isChecklistOpen}
        onClose={() => setIsChecklistOpen(false)}
        onOpenDraftModal={() => setIsDraftModalOpen(true)}
      />

      {/* Floating 3D Action Buttons (Bottom Right: Gmail & WhatsApp) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
        
        {/* Gmail Direct Button with 3D drop shadow */}
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(COMPANY_INFO.email)}&su=${encodeURIComponent('Tax Filing Inquiry - ClearTax Filer')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#0288D1] hover:bg-[#0277BD] text-white shadow-[0_8px_20px_rgba(2,136,209,0.35)] hover:shadow-[0_12px_25px_rgba(2,136,209,0.45)] hover:-translate-y-1 active:translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group"
          title={`Email us on Gmail (${COMPANY_INFO.email})`}
          aria-label="Open Gmail to contact ClearTax Filer"
        >
          <svg 
            viewBox="0 0 24 24" 
            className="w-6 h-6 sm:w-7 sm:h-7 fill-white group-hover:scale-105 transition-transform" 
            aria-hidden="true"
          >
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
        </a>

        {/* WhatsApp Direct Button with 3D drop shadow */}
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white shadow-[0_8px_20px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_25px_rgba(37,211,102,0.45)] hover:-translate-y-1 active:translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group"
          title="Chat with CPA on WhatsApp"
          aria-label="Chat with us on WhatsApp"
        >
          <svg 
            viewBox="0 0 24 24" 
            className="w-6 h-6 sm:w-7 sm:h-7 fill-white group-hover:scale-105 transition-transform" 
            aria-hidden="true"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.983zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </a>

      </div>

    </div>
  );
}