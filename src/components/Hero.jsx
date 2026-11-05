import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/taxData';
import TiltCard3D from './TiltCard3D';
import { 
  ShieldCheck, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Calculator, 
  FileCheck, 
  Zap, 
  Users, 
  Award,
  DollarSign,
  TrendingUp,
  FileSpreadsheet,
  Check,
  CheckSquare
} from 'lucide-react';

export default function Hero({ onOpenDraftModal }) {
  const [activeScenario, setActiveScenario] = useState('w2');

  const scenarios = {
    w2: {
      title: "W-2 Professional (Form 1040)",
      federalRefund: "$3,420",
      stateRefund: "$840",
      totalRefund: "$4,260",
      deductions: "$14,600",
      credits: "$2,000",
      filingCost: "$40 Federal + $30 State",
      status: "Triple-Checked by CPA",
      highlight: "Standard & Child Tax Credit Maximized",
      savingsTag: "+$620 vs Standard Software"
    },
    visa: {
      title: "H-1B / OPT / NRI (1040-NR + FBAR)",
      federalRefund: "$4,180",
      stateRefund: "$1,150",
      totalRefund: "$5,330",
      deductions: "Treaty Art. 21(2)",
      credits: "FICA Exemption",
      filingCost: "$80 Federal + $30 State",
      status: "Verified by Enrolled Agent",
      highlight: "DTAA Foreign Tax Credit & FBAR Included",
      savingsTag: "Avoided $10,000+ FBAR Penalty"
    },
    freelance: {
      title: "Freelancer / 1099 (Schedule C)",
      federalRefund: "$2,890",
      stateRefund: "$670",
      totalRefund: "$3,560",
      deductions: "$8,950 Write-offs",
      credits: "SE Tax Minimized",
      filingCost: "$80 Federal + $31 State",
      status: "Audited for Expense Proof",
      highlight: "Home Office & Equipment Expensed",
      savingsTag: "Reduced Taxable Net by 28%"
    }
  };

  const current = scenarios[activeScenario];

  return (
    <section className="relative pt-8 pb-20 lg:pt-14 lg:pb-32 overflow-hidden bg-light-mesh">
      
      {/* 3D Isometric Ground Grid Effect */}
      <div className="absolute inset-0 grid-3d-floor pointer-events-none opacity-40 [transform:perspective(1000px)_rotateX(45deg)_translateY(-10%)]"></div>

      {/* 3D Ambient Light Orbs */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[300px] bg-emerald-400/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-20 right-10 w-[450px] h-[350px] bg-sky-400/15 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-10 left-1/3 w-[400px] h-[250px] bg-amber-400/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top 3D Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-xs font-bold shadow-[0_4px_12px_rgba(16,185,129,0.15),inset_0_1px_0_#fff] hover:scale-105 transition-transform cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></span>
              <span>Say Goodbye to Tax Stress</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-700 font-semibold">IRS Authorized e-File Provider</span>
            </div>

            {/* Main Headline with 3D Depth */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
              Simplifying Taxation, <br />
              <span className="gradient-text drop-shadow-sm">Amplifying Your Savings.</span>
            </h1>

            {/* Subhead with key metrics */}
            <p className="text-base sm:text-lg text-slate-600 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We have helped over <strong className="text-slate-900 font-bold">75,000+ taxpayers</strong> in the USA file accurate returns over the last <strong className="text-slate-900 font-bold">20+ years</strong>. 
              Upload your documents online and receive a <strong className="text-emerald-700 font-bold">Free Line-by-Line Tax Draft in 24 Hours</strong> before you decide to pay a dime.
            </p>

            {/* 3D Value Cards Grid with Tactile Lift */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 pb-2 text-left">
              
              <div className="card-3d p-4 rounded-2xl flex items-center gap-3 group cursor-pointer hover:shadow-[0_15px_30px_-5px_rgba(16,185,129,0.2)]">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(16,185,129,0.4)] group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900">Free 24h Draft</p>
                  <p className="text-[11px] text-slate-500 font-semibold">$0 Upfront Cost</p>
                </div>
              </div>

              <div className="card-3d p-4 rounded-2xl flex items-center gap-3 group cursor-pointer hover:shadow-[0_15px_30px_-5px_rgba(20,184,166,0.2)]">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(20,184,166,0.4)] group-hover:scale-110 group-hover:-rotate-3 transition-all">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900">Triple-Checked</p>
                  <p className="text-[11px] text-slate-500 font-semibold">EA + CPA Guarantee</p>
                </div>
              </div>

              <div className="card-3d p-4 rounded-2xl flex items-center gap-3 group cursor-pointer hover:shadow-[0_15px_30px_-5px_rgba(245,158,11,0.2)]">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(245,158,11,0.4)] group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900">From Just $40</p>
                  <p className="text-[11px] text-slate-500 font-semibold">Zero % Refund Cut</p>
                </div>
              </div>

            </div>

            {/* 3D Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
              <button
                onClick={onOpenDraftModal}
                className="btn-3d-primary w-full sm:w-auto px-8 py-4 text-base flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>Get Your Free Tax Draft</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <a
                href="#pricing"
                className="btn-3d-secondary w-full sm:w-auto px-6 py-4 text-sm flex items-center justify-center gap-2"
              >
                <Calculator className="w-4 h-4 text-emerald-600" />
                <span>Calculate Filing Fee ($40)</span>
              </a>
            </div>

            {/* Social Proof & Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div className="flex -space-x-1.5">
                  {['VK', 'RD', 'AP', 'JM'].map((initials, i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-slate-100 border border-white flex items-center justify-center text-[9px] font-bold text-slate-700">
                      {initials}
                    </div>
                  ))}
                </div>
                <span><strong className="text-slate-900 font-bold">4.9/5</strong> (3,200+ Reviews)</span>
              </div>
              <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                100% Online from Anywhere
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                No Percentage Cut
              </span>
            </div>
          </div>

          {/* Right Column: Interactive 3D Real-Time Tilt Showcase */}
          <div className="lg:col-span-5 relative">
            
            {/* 3D Floating Gold Coin Badge */}
            <div className="absolute -top-7 left-10 z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs shadow-[0_8px_20px_rgba(245,158,11,0.35)] float-coin">
              <span className="text-base">💰</span>
              <span>Max Legal Refund Guarantee</span>
            </div>

            {/* TiltCard3D Wrapper for Real-time Perspective Tilt */}
            <TiltCard3D maxTilt={14} perspective={1200} scale={1.03}>
              
              {/* Outer 3D Soft Glow */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/25 via-teal-400/20 to-sky-400/25 blur-2xl opacity-75"></div>

              {/* Main 3D Card Surface */}
              <div className="relative rounded-3xl bg-white border-2 border-slate-200/90 p-6 sm:p-7 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.18),0_0_0_1px_rgba(255,255,255,1)] space-y-5 preserve-3d">
                
                {/* 3D Layer: Header of Simulated Tax Return (Z-depth 25px) */}
                <div 
                  className="flex items-center justify-between border-b border-slate-100 pb-4 transition-transform duration-200"
                  style={{ transform: 'translateZ(25px)' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-[0_4px_12px_rgba(16,185,129,0.2)]">
                      <FileCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                        <span>2024 Tax Draft Preview</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono font-bold">
                          FREE
                        </span>
                      </h2>
                      <p className="text-xs text-slate-500 font-medium">ClearTax Filer Draft Engine</p>
                    </div>
                  </div>
                  
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-black text-emerald-700 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> 24h Delivery
                  </span>
                </div>

                {/* 3D Layer: Scenario Selector (Z-depth 30px) */}
                <div 
                  className="transition-transform duration-200"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Select Sample Scenario:
                    </p>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {current.savingsTag}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-100/90 border border-slate-200 text-xs">
                    <button
                      onClick={() => setActiveScenario('w2')}
                      className={`py-2 px-2 rounded-xl font-bold transition-all cursor-pointer ${
                        activeScenario === 'w2' 
                          ? 'bg-white text-emerald-800 shadow-[0_4px_10px_rgba(0,0,0,0.06)] border border-slate-200 scale-102' 
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      W-2 Employee
                    </button>
                    <button
                      onClick={() => setActiveScenario('visa')}
                      className={`py-2 px-2 rounded-xl font-bold transition-all cursor-pointer ${
                        activeScenario === 'visa' 
                          ? 'bg-white text-emerald-800 shadow-[0_4px_10px_rgba(0,0,0,0.06)] border border-slate-200 scale-102' 
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      H-1B / 1040-NR
                    </button>
                    <button
                      onClick={() => setActiveScenario('freelance')}
                      className={`py-2 px-2 rounded-xl font-bold transition-all cursor-pointer ${
                        activeScenario === 'freelance' 
                          ? 'bg-white text-emerald-800 shadow-[0_4px_10px_rgba(0,0,0,0.06)] border border-slate-200 scale-102' 
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      1099 Freelance
                    </button>
                  </div>
                </div>

                {/* 3D Layer: High-Impact Refund Highlight (Z-depth 45px - Pops Forward!) */}
                <div 
                  className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50/50 to-white border-2 border-emerald-200/80 space-y-3.5 shadow-[0_10px_25px_-5px_rgba(16,185,129,0.15)] relative overflow-hidden transition-transform duration-200"
                  style={{ transform: 'translateZ(45px)' }}
                >
                  {/* Subtle 3D Watermark Stamp */}
                  <div className="absolute -right-4 -bottom-4 stamp-3d px-3 py-1 bg-emerald-500/10 text-emerald-800 text-[10px] font-black uppercase tracking-widest pointer-events-none opacity-40">
                    CPA Verified
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-bold">Estimated Total Refund</span>
                    <span className="text-emerald-700 font-extrabold">{current.highlight}</span>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight drop-shadow-sm">
                        {current.totalRefund}
                      </span>
                      <span className="text-xs text-slate-500 font-bold ml-2">Direct Deposit</span>
                    </div>
                    <span 
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black shadow-[0_4px_12px_rgba(16,185,129,0.4)]"
                      style={{ transform: 'translateZ(20px)' }}
                    >
                      Max Legal Refund
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-emerald-200/60 text-xs">
                    <div className="bg-white/90 p-2.5 rounded-xl border border-emerald-100 shadow-sm">
                      <span className="text-slate-500 text-[11px] block font-medium">Federal Direct Deposit:</span>
                      <p className="font-black text-slate-900 text-sm">{current.federalRefund}</p>
                    </div>
                    <div className="bg-white/90 p-2.5 rounded-xl border border-emerald-100 shadow-sm">
                      <span className="text-slate-500 text-[11px] block font-medium">State Direct Deposit:</span>
                      <p className="font-black text-slate-900 text-sm">{current.stateRefund}</p>
                    </div>
                  </div>
                </div>

                {/* 3D Layer: Line Items Breakdown (Z-depth 25px) */}
                <div 
                  className="space-y-2 text-xs transition-transform duration-200"
                  style={{ transform: 'translateZ(25px)' }}
                >
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-600 font-medium">Deductions Applied</span>
                    <span className="font-bold text-slate-900 font-mono">{current.deductions}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-600 font-medium">Credits Optimized</span>
                    <span className="font-bold text-slate-900 font-mono">{current.credits}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-600 font-medium">Audit Verification</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      {current.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-slate-600 font-medium">Transparent Filing Fee</span>
                    <span className="font-black text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">{current.filingCost}</span>
                  </div>
                </div>

                {/* 3D Layer: Card CTA Button (Z-depth 35px) */}
                <div 
                  className="pt-1 transition-transform duration-200"
                  style={{ transform: 'translateZ(35px)' }}
                >
                  <button
                    onClick={onOpenDraftModal}
                    className="btn-3d-primary w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Request Your Custom Free Draft Now</span>
                  </button>
                </div>

              </div>

            </TiltCard3D>

            {/* Floating 3D Satellite Trust Badge 1 (Left) */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -left-6 bg-white border-2 border-slate-200/90 rounded-2xl px-4 py-3 shadow-[0_15px_30px_-5px_rgba(15,23,42,0.14)] float-1 z-30">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-white flex items-center justify-center font-black text-sm shadow-sm">
                20+
              </div>
              <div>
                <p className="text-xs font-black text-slate-900">Years of Trust</p>
                <p className="text-[11px] text-slate-500 font-semibold">New Hampshire Reg. Firm</p>
              </div>
            </div>

            {/* Floating 3D Satellite Badge 2 (Right) */}
            <div className="hidden sm:flex items-center gap-3 absolute -top-5 -right-5 bg-white border-2 border-slate-200/90 rounded-2xl px-4 py-3 shadow-[0_15px_30px_-5px_rgba(15,23,42,0.14)] float-2 z-30">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-black text-sm shadow-sm">
                $0
              </div>
              <div>
                <p className="text-xs font-black text-slate-900">Zero Upfront Cost</p>
                <p className="text-[11px] text-slate-500 font-semibold">Review Draft Before Paying</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}