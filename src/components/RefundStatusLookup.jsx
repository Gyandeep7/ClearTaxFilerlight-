import React, { useState } from 'react';
import { 
  Search, 
  ExternalLink, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Building2, 
  FileCheck, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function RefundStatusLookup() {
  const [trackingEmail, setTrackingEmail] = useState('');
  const [trackingTaxYear, setTrackingTaxYear] = useState('2024');
  const [lookupResult, setLookupResult] = useState(null);

  const handleClientLookup = (e) => {
    e.preventDefault();
    if (!trackingEmail) return;

    // Simulate look up
    setLookupResult({
      status: "E-Filed & Accepted by IRS",
      step: 3,
      dateSubmitted: "Within 24-48 Hours",
      directDepositEstimate: "Direct deposit typically arrives in 14-21 days from IRS acceptance.",
      irsRef: "IRS Form 1040 Certified"
    });
  };

  const stateRefundLinks = [
    { state: "California", agency: "FTB Check Refund", url: "https://www.ftb.ca.gov/refund/index.asp" },
    { state: "New York", agency: "NY Dept of Tax & Finance", url: "https://www.tax.ny.gov/pit/file/refund.htm" },
    { state: "Illinois", agency: "IL Dept of Revenue", url: "https://mytax.illinois.gov/" },
    { state: "New Jersey", agency: "NJ Division of Taxation", url: "https://www.state.nj.us/treasury/taxation/checkrefundstatus.shtml" },
    { state: "Georgia", agency: "GA Dept of Revenue", url: "https://gtc.dor.ga.gov/" },
    { state: "Virginia", agency: "VA Dept of Taxation", url: "https://www.tax.virginia.gov/wheres-my-refund" }
  ];

  return (
    <section id="refund-status" className="py-24 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Search className="w-3.5 h-3.5 text-emerald-600" />
            Direct Tax Refund Tracker
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Track Your Tax Refund Status <br />
            <span className="gradient-text">Federal &amp; State Direct Portals</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Wondering when your IRS refund check or direct deposit will arrive? 
            Check through our internal client database or directly with the IRS official portal.
          </p>
        </div>

        {/* 2 Column Tracker Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: ClearTax Filer Return Tracker */}
          <div className="lg:col-span-6 card-3d-deep rounded-3xl p-7 sm:p-8 space-y-6">
            <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shadow-sm">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  ClearTax Client Filing Tracker
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Track internal draft, EA review, and CPA e-file status
                </p>
              </div>
            </div>

            <form onSubmit={handleClientLookup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Your Registered Email Address:
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter email used during filing"
                  value={trackingEmail}
                  onChange={(e) => setTrackingEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tax Filing Year:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['2024', '2023', '2022'].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setTrackingTaxYear(yr)}
                      className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        trackingTaxYear === yr
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {yr} Return
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-3d-primary w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search ClearTax Status</span>
              </button>
            </form>

            {/* Dynamic Result Display */}
            {lookupResult && (
              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-bold">Current Phase:</span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white font-extrabold text-[11px] shadow-sm">
                    {lookupResult.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-700">
                  <p><strong>Timeline:</strong> {lookupResult.directDepositEstimate}</p>
                  <p className="text-[11px] text-slate-500">
                    IRS Acceptance Acknowledgement (Submission ID verified).
                  </p>
                </div>

                <a 
                  href="https://www.irs.gov/refunds" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 hover:underline pt-1"
                >
                  <span>Proceed to Official IRS Where's My Refund</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Official IRS & State Portals */}
          <div className="lg:col-span-6 card-3d-deep rounded-3xl p-7 sm:p-8 space-y-6">
            
            {/* IRS Official Link */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/40 border border-slate-200 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider">
                  Official Federal Portal
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                  IRS.gov
                </span>
              </div>

              <h4 className="text-base font-bold text-slate-900">
                IRS "Where's My Refund?" Tool
              </h4>

              <p className="text-xs text-slate-600 leading-relaxed">
                The official Internal Revenue Service system updates once daily, usually overnight. 
                You will need your <strong>SSN or ITIN</strong>, <strong>Filing Status</strong>, and <strong>Exact Refund Amount</strong> from your ClearTax Form 1040.
              </p>

              <a
                href="https://www.irs.gov/refunds"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-secondary inline-flex items-center gap-2 px-5 py-2.5 text-xs"
              >
                <span>Launch IRS.gov Refund Tool</span>
                <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
              </a>
            </div>

            {/* Popular State Portals */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Check Popular State Refund Status:
              </h4>

              <div className="grid grid-cols-2 gap-2.5">
                {stateRefundLinks.map((st, i) => (
                  <a
                    key={i}
                    href={st.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all flex items-center justify-between text-xs group"
                  >
                    <div>
                      <span className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors block">
                        {st.state}
                      </span>
                      <span className="text-[11px] text-slate-500 truncate block">
                        {st.agency}
                      </span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}