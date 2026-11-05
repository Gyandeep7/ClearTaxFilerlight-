import React from 'react';
import { 
  Globe, 
  ShieldAlert, 
  GraduationCap, 
  Building2, 
  Check, 
  DollarSign, 
  FileCheck,
  ArrowRight,
  Info,
  Sparkles
} from 'lucide-react';

export default function VisaExpatSpecialty({ onOpenDraftModal }) {
  const visaFeatures = [
    {
      title: "H-1B & L-1 Tech Professionals",
      icon: <Building2 className="w-5 h-5 text-emerald-600" />,
      tag: "Dual-Status & First Year Choice",
      points: [
        "First-year choice election for highest deductions",
        "Stock compensation (RSUs, ESPP, ISOs) cost basis adjustment to prevent double tax",
        "Moving expense & foreign income exclusion analysis",
        "Spouse ITIN W-7 with Married Filing Jointly (MFJ) election"
      ]
    },
    {
      title: "F-1 Students & OPT / CPT Scholars",
      icon: <GraduationCap className="w-5 h-5 text-teal-600" />,
      tag: "Form 1040-NR & Treaty Benefits",
      points: [
        "US-India Treaty Article 21(2) standard deduction application ($14,600 tax-free)",
        "FICA tax (Medicare & Social Security) refund claims if withheld by error",
        "Mandatory Form 8843 compliance for exempt individuals",
        "OPT to H-1B transition dual-status filing optimization"
      ]
    },
    {
      title: "FBAR & FATCA Asset Compliance",
      icon: <ShieldAlert className="w-5 h-5 text-amber-600" />,
      tag: "Avoid $10,000+ IRS Penalties",
      points: [
        "FinCEN 114 reporting for foreign bank accounts exceeding $10k aggregate",
        "Form 8938 reporting for overseas mutual funds, shares, and PF deposits",
        "Elimination of double taxation via Foreign Tax Credit (Form 1116)",
        "Past year streamlined quiet disclosure assistance"
      ]
    },
    {
      title: "Indian Tax Filing (ITR for NRIs)",
      icon: <Globe className="w-5 h-5 text-cyan-600" />,
      tag: "Dual Country Compliance",
      points: [
        "ITR filing for NRO/NRE interest, rental income & capital gains in India",
        "TDS recovery from Indian banks under lower tax deduction certificates",
        "Form 67 filing to claim US Foreign Tax Credit against Indian tax paid",
        "DTAA Article 25 mutual agreement procedure support"
      ]
    }
  ];

  const benefitsList = [
    "No Cost W-4 Form Withholding Assistance",
    "No Cost Tax Estimates in 24 Hours",
    "No Cost Federal & State 6-Month Extensions",
    "Prepared Exclusively by PTIN-Certified CPAs & EAs",
    "Industry Lowest Flat Rates (Starting at $40)",
    "Zero Percentage-Basis Fee from Your Refund",
    "100% Guarantee for Tax Return Accuracy",
    "256-bit Encrypted Bank-Grade Data Security",
    "Round-the-Clock WhatsApp & Phone Support"
  ];

  return (
    <section id="visa-expat" className="py-24 bg-slate-50/70 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Globe className="w-3.5 h-3.5 text-teal-600" />
            Specialized Visa &amp; Cross-Border Desk
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Specialized in US Tax Returns for <br />
            <span className="gradient-text">H-1B, L-1, OPT Students &amp; Expats</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Filing US taxes as a visa holder or dual-country citizen involves complex international treaties, 
            residency status tests, and strict foreign reporting laws. ClearTax Filer is the trusted tax partner 
            for tens of thousands of global professionals across the USA.
          </p>
        </div>

        {/* 4 Cards Grid with 3D elevation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {visaFeatures.map((item, idx) => (
            <div
              key={idx}
              className="card-3d rounded-3xl p-7 border border-slate-200/90 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-xs text-emerald-700 font-bold">
                      {item.tag}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                {item.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 3D Elevated Advantage Box in Crisp White */}
        <div className="card-3d-deep rounded-3xl bg-white border border-emerald-100 p-8 sm:p-10 shadow-[0_20px_50px_-10px_rgba(15,23,42,0.08)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 blur-[90px] rounded-full pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                The ClearTax Advantage
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                Everything You Need for Total Peace of Mind.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Whether you just landed in the US on an F-1/H-1B visa or have lived here for two decades, 
                our IRS-certified CPAs and Enrolled Agents ensure every dollar is maximized legally.
              </p>
              
              <div className="pt-2">
                <button
                  onClick={onOpenDraftModal}
                  className="btn-3d-primary px-6 py-3.5 text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request Free 24h Draft</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefitsList.map((benefit, bIdx) => (
                  <div 
                    key={bIdx}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 font-medium"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}