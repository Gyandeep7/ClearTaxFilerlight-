import React from 'react';
import { PROCESS_STEPS, COMPANY_INFO } from '../data/taxData';
import TiltCard3D from './TiltCard3D';
import { 
  FileUp, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  Coffee, 
  Clock, 
  Award, 
  Zap, 
  ArrowRight, 
  Sparkles,
  Lock
} from 'lucide-react';

export default function TripleCheckProcess({ onOpenDraftModal }) {
  const stepIcons = [
    <FileUp className="w-6 h-6 text-emerald-600" />,
    <Search className="w-6 h-6 text-teal-600" />,
    <ShieldCheck className="w-6 h-6 text-emerald-700" />
  ];

  const stepDetails = [
    {
      role: "Client Intake Specialist",
      checks: [
        "Bank-grade 256-bit encrypted document intake",
        "Immediate verification of W-2s, 1099s & IDs",
        "Fast missing document prompt within 2 hours"
      ]
    },
    {
      role: "Enrolled Agent (EA)",
      checks: [
        "Itemized deduction vs. Standard deduction review",
        "DTAA tax treaty benefits & FICA exemptions checked",
        "Line-by-line tax draft delivered in 24 hours ($0 cost)"
      ]
    },
    {
      role: "Certified Public Accountant (CPA)",
      checks: [
        "Final mathematical audit & IRS compliance inspection",
        "Secure e-file transmission with instant IRS ack ID",
        "Direct deposit tracking & 100% accuracy sign-off"
      ]
    }
  ];

  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden border-t border-b border-slate-100">
      
      {/* 3D Background Accents */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            Zero-Error Guarantee
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            The ClearTax Triple-Check Method: <br />
            <span className="gradient-text">How We Ensure 100% Filing Accuracy</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every single tax return undergoes a rigorous 3-tier inspection before it ever touches the IRS e-file servers. 
            Enjoy a cup of coffee while our certified specialists do the heavy lifting.
          </p>
        </div>

        {/* 3-Step 3D Visual Progression with Interactive Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connecting Track (Desktop) */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-1 bg-gradient-to-r from-emerald-200 via-teal-300 to-emerald-200 z-0"></div>

          {PROCESS_STEPS.map((step, idx) => {
            const detail = stepDetails[idx] || stepDetails[0];
            return (
              <TiltCard3D key={step.step || idx} maxTilt={10} scale={1.03} className="h-full">
                <div className="relative z-10 card-3d-deep rounded-3xl p-7 flex flex-col justify-between h-full group preserve-3d">
                  <div>
                    {/* Step Number & 3D Icon Header (translateZ 25px) */}
                    <div 
                      className="flex items-center justify-between mb-6 transition-transform duration-200"
                      style={{ transform: 'translateZ(25px)' }}
                    >
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-100 border border-emerald-200/80 flex items-center justify-center shadow-[0_4px_12px_rgba(16,185,129,0.2)] group-hover:scale-110 transition-transform">
                        {stepIcons[idx]}
                      </div>
                      <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-mono font-black text-xs shadow-md">
                        Step {step.step}
                      </div>
                    </div>

                    {/* Subtitle / Role Badge */}
                    <div className="mb-2">
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60 uppercase tracking-wider inline-block shadow-sm">
                        {step.short || detail.role}
                      </span>
                    </div>

                    {/* Title (translateZ 20px) */}
                    <h3 
                      className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors"
                      style={{ transform: 'translateZ(20px)' }}
                    >
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {step.desc}
                    </p>

                    {/* Bullet Highlights (translateZ 15px) */}
                    <div 
                      className="space-y-2.5 border-t border-slate-100 pt-4 mb-6"
                      style={{ transform: 'translateZ(15px)' }}
                    >
                      {detail.checks.map((check, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-medium">{check}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Card Footer */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {idx === 0 ? "Under 4 Hours" : idx === 1 ? "24h Draft" : "Final Sign-off"}
                    </span>
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" /> Verified
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 card-3d p-8 rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50 to-white border border-emerald-200/80 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_30px_rgba(16,185,129,0.1)]">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-bold text-slate-900 flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              Ready to see your tax numbers calculated risk-free?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              No credit card needed. Receive an itemized draft within 24 hours with zero upfront obligation.
            </p>
          </div>

          <button
            onClick={onOpenDraftModal}
            className="btn-3d-primary px-7 py-3.5 text-xs uppercase tracking-wider shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span>Start Free Tax Draft</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}