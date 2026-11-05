import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/taxData';
import { 
  X, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  FileCheck,
  Send,
  PhoneCall
} from 'lucide-react';

export default function DraftRequestModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visaStatus: 'H-1B',
    taxYear: '2024',
    incomeSources: ['W-2'],
    statesCount: '1',
    hasForeignAccounts: 'No',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleIncomeToggle = (source) => {
    setFormData(prev => {
      const exists = prev.incomeSources.includes(source);
      return {
        ...prev,
        incomeSources: exists 
          ? prev.incomeSources.filter(s => s !== source)
          : [...prev.incomeSources, source]
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetModal = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 my-8 animate-fade-in">
        
        {/* Close Button */}
        <button
          onClick={resetModal}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                Zero Upfront Cost • Free 24h Review
              </div>
              <h3 className="text-2xl font-black text-slate-900">
                Request Your Free Tax Draft
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Step {step} of 3 — Our Enrolled Agents &amp; CPAs will prepare an itemized preview within 24 hours.
              </p>
            </div>

            {/* Step Indicators */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-2 rounded-full transition-all ${
                    step >= s ? 'bg-emerald-600 shadow-sm' : 'bg-slate-100'
                  }`}
                ></div>
              ))}
            </div>

            {/* Step 1: Contact Details */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma / Sarah Miller"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email Address (Where to send draft) *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    US Phone Number (for WhatsApp / SMS update) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (626) 382-3299"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!formData.name || !formData.email || !formData.phone) {
                        alert("Please fill in your name, email, and phone number.");
                        return;
                      }
                      setStep(2);
                    }}
                    className="btn-3d-primary w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Next: Tax Situation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Tax Status & Immigration */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Residency or Visa Category:
                  </label>
                  <select
                    value={formData.visaStatus}
                    onChange={(e) => setFormData({ ...formData, visaStatus: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors font-medium"
                  >
                    <option value="US Citizen">US Citizen</option>
                    <option value="Permanent Resident (Green Card)">Permanent Resident (Green Card)</option>
                    <option value="H-1B Visa">H-1B Specialty Occupation</option>
                    <option value="L-1 Intracompany Transferee">L-1 Intracompany Transferee</option>
                    <option value="F-1 Student / OPT / CPT">F-1 Student / OPT / CPT</option>
                    <option value="O-1 / TN / Other Visa">O-1 / TN / Other Visa</option>
                    <option value="Business Owner / S-Corp / LLC">Business Owner (LLC / S-Corp)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Tax Year:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['2024', '2023', 'Past Years'].map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setFormData({ ...formData, taxYear: yr })}
                        className={`py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          formData.taxYear === yr 
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' 
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {yr}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Do you have Foreign Accounts (FBAR &gt; $10k)?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Yes, need FBAR review', 'No foreign accounts'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFormData({ ...formData, hasForeignAccounts: opt })}
                        className={`py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          formData.hasForeignAccounts === opt 
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' 
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-3d-secondary px-4 py-3.5 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="btn-3d-primary flex-1 py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Next: Income Sources</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Income & Submission */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Select All Income Types You Had:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      'W-2 Salary',
                      '1099 Freelance / Gig',
                      'Stock / Crypto (1099-B)',
                      'Bank Interest / Dividends',
                      'Rental Property (Sched E)',
                      'K-1 Partnership / S-Corp'
                    ].map((src) => {
                      const active = formData.incomeSources.includes(src);
                      return (
                        <button
                          key={src}
                          type="button"
                          onClick={() => handleIncomeToggle(src)}
                          className={`p-2.5 rounded-xl border text-xs text-left font-bold flex items-center justify-between transition-all cursor-pointer ${
                            active 
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-800' 
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <span>{src}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Any specific question or notes for our CPA/EA? (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Need ITIN for spouse, have Indian NRE account interest..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  ></textarea>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-900">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    <strong>100% Free Guarantee:</strong> You will receive a line-by-line draft via email within 24 hours. No payment required upfront.
                  </span>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-3d-secondary px-4 py-3.5 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    className="btn-3d-primary flex-1 py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Free Draft (24h Turnaround)</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="py-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-slate-900">
                Tax Draft Request Received!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                Thank you, <strong className="text-emerald-700">{formData.name}</strong>. Our IRS Certified Enrolled Agent has queued your <strong className="text-slate-900">{formData.taxYear} ({formData.visaStatus})</strong> review.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 max-w-sm mx-auto text-left text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span>Confirmation To:</span>
                <span className="font-bold text-slate-900">{formData.email}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>Expected Draft Delivery:</span>
                <span className="font-extrabold text-emerald-700">Within 24 Hours</span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>Total Upfront Due:</span>
                <span className="font-black text-slate-900">$0.00 (Zero)</span>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Need immediate assistance? You can also message our team directly on WhatsApp or call{' '}
              <a href={`tel:${COMPANY_INFO.phone}`} className="text-emerald-700 font-bold underline">
                {COMPANY_INFO.phoneFormatted}
              </a>.
            </p>

            <button
              onClick={resetModal}
              className="btn-3d-secondary px-8 py-3 text-xs font-bold cursor-pointer"
            >
              Done &amp; Return to Site
            </button>
          </div>
        )}

      </div>
    </div>
  );
}