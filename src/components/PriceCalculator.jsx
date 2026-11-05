import React, { useState } from 'react';
import { PRICING_TABLE, COMPANY_INFO } from '../data/taxData';
import TiltCard3D from './TiltCard3D';
import { 
  Calculator, 
  Check, 
  ShieldCheck, 
  HelpCircle, 
  Sparkles, 
  ArrowRight,
  Info,
  DollarSign
} from 'lucide-react';

export default function PriceCalculator({ onOpenDraftModal }) {
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
  const [numStates, setNumStates] = useState(1);
  const [includeFbar, setIncludeFbar] = useState(false);
  const [includeAuditDefense, setIncludeAuditDefense] = useState(false);
  const [includeIndianTax, setIncludeIndianTax] = useState(false);

  const activePlan = PRICING_TABLE[selectedPlanIndex];

  // Calculate pricing
  const federalCost = activePlan.federal;
  const stateCost = numStates * activePlan.state;
  const fbarCost = includeFbar ? 65 : 0;
  const auditDefenseCost = includeAuditDefense ? 45 : 0;
  const indianTaxCost = includeIndianTax ? 85 : 0;
  const totalCost = federalCost + stateCost + fbarCost + auditDefenseCost + indianTaxCost;

  return (
    <section id="pricing" className="py-24 bg-slate-50/60 border-t border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-emerald-600" />
            100% Transparent Fee Calculator
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Industry Lowest Prices. <br />
            <span className="gradient-text">Zero Percentage Fee. No Hidden Costs.</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Unlike other tax software or firms that charge unpredictable percentage cuts or bill $400+ surprise invoices, 
            ClearTax Filer gives you <strong className="text-slate-900 font-bold">free upfront tax estimates</strong> and fixed, transparent fees.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form & Add-on Selections */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Select Return Type */}
            <div className="card-3d p-6 sm:p-7 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">1</span>
                  Select Your Federal Filing Type:
                </label>
                <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Free 24h Review Included
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PRICING_TABLE.map((plan, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPlanIndex(idx)}
                    className={`p-4 rounded-2xl border text-left transition-all relative cursor-pointer ${
                      selectedPlanIndex === idx
                        ? 'bg-emerald-50/70 border-emerald-500 shadow-[0_4px_14px_rgba(16,185,129,0.2)] ring-2 ring-emerald-500/20 scale-[1.01]'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider block">
                          {plan.tag}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">
                          {plan.title.replace('Federal – ', '')}
                        </h3>
                        <p className="text-xs text-slate-500 font-mono">
                          {plan.form}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">Starts from</span>
                        <span className="text-xl font-black text-slate-900">${plan.federal}</span>
                        <span className="text-[10px] text-slate-500 block">+${plan.state}/state</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Number of States */}
            <div className="card-3d p-6 sm:p-7 rounded-3xl space-y-4">
              <label className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">2</span>
                How many State Returns do you need to file?
              </label>

              <div className="grid grid-cols-4 gap-3">
                {[0, 1, 2, 3].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setNumStates(count)}
                    className={`py-3 px-3 rounded-2xl border text-center font-bold transition-all cursor-pointer ${
                      numStates === count
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-[0_4px_12px_rgba(16,185,129,0.35)] scale-102'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-sm sm:text-base font-black">{count === 0 ? '0' : `${count} State${count > 1 ? 's' : ''}`}</div>
                    <div className="text-[11px] opacity-90 mt-0.5">
                      {count === 0 ? (
                        'No State'
                      ) : (
                        <>
                          <span className="text-[9px] block uppercase tracking-wider leading-tight">From</span>
                          <span>+${count * activePlan.state}</span>
                        </>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                States like TX, WA, FL, NV, AK, WY &amp; SD have no personal state income tax.
              </p>
            </div>

            {/* Step 3: Optional Add-on Services */}
            <div className="card-3d p-6 sm:p-7 rounded-3xl space-y-3">
              <label className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">3</span>
                Optional Add-Ons (Select if applicable):
              </label>

              {/* FBAR */}
              <div 
                onClick={() => setIncludeFbar(!includeFbar)}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  includeFbar 
                    ? 'bg-emerald-50/80 border-emerald-500 shadow-sm' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    includeFbar ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {includeFbar && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">FBAR &amp; FATCA Foreign Account Reporting</p>
                    <p className="text-xs text-slate-500">FinCEN 114 filing for foreign bank accounts &amp; deposits &gt; $10k</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Starts from</span>
                  <span className="text-sm font-extrabold text-emerald-700">+$65</span>
                </div>
              </div>

              {/* Indian Tax Return */}
              <div 
                onClick={() => setIncludeIndianTax(!includeIndianTax)}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  includeIndianTax 
                    ? 'bg-emerald-50/80 border-emerald-500 shadow-sm' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    includeIndianTax ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {includeIndianTax && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Indian Tax Return (ITR for NRIs)</p>
                    <p className="text-xs text-slate-500">NRO/NRE deposits, mutual funds, TDS refund &amp; DTAA credit</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Starts from</span>
                  <span className="text-sm font-extrabold text-emerald-700">+$85</span>
                </div>
              </div>

              {/* Audit Defense */}
              <div 
                onClick={() => setIncludeAuditDefense(!includeAuditDefense)}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  includeAuditDefense 
                    ? 'bg-emerald-50/80 border-emerald-500 shadow-sm' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    includeAuditDefense ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {includeAuditDefense && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Dedicated IRS Audit Defense Protection</p>
                    <p className="text-xs text-slate-500">Full year CPA/EA representation for IRS/State notices &amp; inquiries</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Starts from</span>
                  <span className="text-sm font-extrabold text-emerald-700">+$45</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Live 3D Price Summary Card with TiltCard3D */}
          <div className="lg:col-span-5 sticky top-24">
            <TiltCard3D maxTilt={10} perspective={1100} scale={1.02}>
              <div className="card-3d-deep rounded-3xl p-6 sm:p-8 space-y-6 bg-white border border-slate-200/90 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.14)] preserve-3d">
                
                <div 
                  className="flex items-center justify-between border-b border-slate-100 pb-4 transition-transform duration-200"
                  style={{ transform: 'translateZ(25px)' }}
                >
                  <div>
                    <h3 className="text-lg font-black text-slate-900">Your Filing Fee Summary</h3>
                    <p className="text-xs text-slate-500 font-medium">Triple-Checked &amp; Guaranteed Accurate</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold shadow-sm">
                    $0 Upfront Fee
                  </span>
                </div>

                {/* Itemized Line Items */}
                <div 
                  className="space-y-3 text-sm transition-transform duration-200"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <div className="flex items-center justify-between text-slate-700">
                    <span className="font-medium">{activePlan.title}</span>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Starts from</span>
                      <span className="font-bold text-slate-900 font-mono">${federalCost}</span>
                    </div>
                  </div>

                  {numStates > 0 && (
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="font-medium">{numStates} State Return{numStates > 1 ? 's' : ''} (${activePlan.state}/state)</span>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Starts from</span>
                        <span className="font-bold text-slate-900 font-mono">${stateCost}</span>
                      </div>
                    </div>
                  )}

                  {includeFbar && (
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="font-medium">FBAR / FATCA Compliance</span>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Starts from</span>
                        <span className="font-bold text-slate-900 font-mono">${fbarCost}</span>
                      </div>
                    </div>
                  )}

                  {includeIndianTax && (
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="font-medium">Indian NRI Tax Return</span>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Starts from</span>
                        <span className="font-bold text-slate-900 font-mono">${indianTaxCost}</span>
                      </div>
                    </div>
                  )}

                  {includeAuditDefense && (
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="font-medium">1-Year Audit Defense Protection</span>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Starts from</span>
                        <span className="font-bold text-slate-900 font-mono">${auditDefenseCost}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Total Calculation - 3D Box (translateZ 40px - Pops Forward!) */}
                <div 
                  className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50/50 to-white border-2 border-emerald-200/80 space-y-2 shadow-[0_10px_25px_-5px_rgba(16,185,129,0.15)] transition-transform duration-200"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-extrabold text-slate-900">Total Filing Fee:</span>
                    <div className="text-right">
                      <span className="text-[11px] text-emerald-700 font-bold block uppercase tracking-wider">Starts from</span>
                      <span className="text-3xl font-black text-emerald-800 tracking-tight">
                        ${totalCost}
                      </span>
                      <span className="text-xs text-slate-500 font-medium block">Flat fee • No surprises</span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-emerald-200/60 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">Due Today:</span>
                    <span className="font-black text-emerald-800 bg-white border border-emerald-200 px-2.5 py-0.5 rounded shadow-sm">
                      $0.00 (Pay After Draft Review)
                    </span>
                  </div>
                </div>

                {/* Guarantees List */}
                <div 
                  className="space-y-2.5 text-xs text-slate-600 transition-transform duration-200"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span>Free tax draft delivered to your email within 24-48 hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span>100% guarantee for accuracy and maximum refund allowed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span>No percentage taken from your IRS direct deposit check</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span>Prepared only by Circular 230 qualified EAs and CPAs</span>
                  </div>
                </div>

                {/* Main Action Button (translateZ 30px) */}
                <div 
                  className="pt-1 transition-transform duration-200"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  <button
                    onClick={onOpenDraftModal}
                    className="btn-3d-primary w-full py-4 text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Lock In This Price &amp; Get Free Draft</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-center text-xs text-slate-500">
                  Need customized corporate or LLC tax prep?{' '}
                  <a href="#contact" className="text-emerald-700 font-bold underline hover:text-emerald-600">
                    Talk to our CPA team
                  </a>
                </div>

              </div>
            </TiltCard3D>
          </div>

        </div>
      </div>
    </section>
  );
}
