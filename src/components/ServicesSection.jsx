import React, { useState } from 'react';
import { SERVICES } from '../data/taxData';
import { 
  Briefcase, 
  Check, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  Phone
} from 'lucide-react';

export default function ServicesSection({ onOpenDraftModal }) {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Tax Services' },
    { id: 'individual', label: 'US Individual & Salaried' },
    { id: 'business', label: 'Business, LLC & S-Corp' },
    { id: 'cross-border', label: 'Expat & NRI Cross-Border' },
    { id: 'compliance', label: 'ITIN & Audit Defense' },
  ];

  const filteredServices = activeTab === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeTab);

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
            Complete Tax Spectrum
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Comprehensive Tax Solutions for <br />
            <span className="gradient-text">Individuals, Expats &amp; Businesses</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From straightforward W-2 returns to complex dual-status immigration taxes, foreign bank disclosures (FBAR), 
            and multi-state corporate entities — our licensed CPAs and Enrolled Agents deliver complete compliance.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-[0_4px_12px_rgba(16,185,129,0.3)] scale-105'
                    : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid with 3D Hover Lift */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="card-3d rounded-3xl p-6 flex flex-col justify-between group"
            >
              {/* Top Accent line on hover */}
              <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-0 group-hover:opacity-100 rounded-b transition-opacity"></div>

              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                    {service.code}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {service.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 mb-6 border-t border-slate-100 pt-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Footer Details & 3D CTA */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs text-slate-500 font-medium">Starting at</span>
                    <span className="text-2xl font-black text-slate-900">
                      ${service.priceFed}
                    </span>
                    {service.priceState > 0 && (
                      <span className="text-[11px] text-slate-500">+${service.priceState}/state</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    <span>{service.turnaround}</span>
                  </div>
                </div>

                <button
                  onClick={onOpenDraftModal}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-900 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-slate-200 group-hover:border-emerald-600 shadow-sm"
                >
                  <span>Start Free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner for Custom Consultation in Light Mode */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50 to-white border border-emerald-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_30px_rgba(16,185,129,0.08)]">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="text-xl font-bold text-slate-900 flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Not sure which tax form or category fits your situation?
            </h4>
            <p className="text-sm text-slate-600 max-w-2xl">
              Upload your documents for our complimentary 24-hour assessment. Our Enrolled Agents will review your situation and recommend the most beneficial filing structure at no obligation.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenDraftModal}
              className="btn-3d-primary px-6 py-3.5 text-xs uppercase tracking-wider cursor-pointer"
            >
              Get Free 24h Review
            </button>
            <a
              href="tel:+16263823299"
              className="btn-3d-secondary px-5 py-3.5 text-xs font-bold"
            >
              Call +1 626-382-3299
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}