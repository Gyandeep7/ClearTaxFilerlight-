import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/taxData';
import { 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  ArrowUp,
  Heart,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function Footer({ onOpenDraftModal, onOpenChecklist }) {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !agreed) return;
    setSubscribed(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        
        {/* Tax Alerts & Updates + Social Media Links */}
        <div className="mb-14 pb-12 border-b border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:items-center justify-between">
            
            {/* Left Column: Tax Alerts & Updates */}
            <div className="lg:col-span-7 max-w-xl space-y-4">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                  Tax Alerts &amp; Updates
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tax tips, IRS deadline reminders and savings strategies — straight to your inbox.
                </p>
              </div>

              {subscribed ? (
                <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Thank you for subscribing! You will receive key tax deadline reminders and updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-md">
                    <div className="relative flex-grow flex items-center bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 shadow-sm focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                      <Mail className="w-4 h-4 text-emerald-600 shrink-0 mr-2.5" />
                      <input
                        type="email"
                        required
                        placeholder="Your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-transparent border-0 outline-none text-slate-900 text-xs sm:text-sm placeholder-slate-400 w-full font-medium"
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-3d-primary px-5 py-2.5 text-xs sm:text-sm cursor-pointer shrink-0"
                    >
                      Subscribe
                    </button>
                  </div>

                  <label className="flex items-start gap-2.5 text-[11px] text-slate-500 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />
                    <span>
                      I agree to the{' '}
                      <a
                        href="https://cleartaxfiler.com/terms-and-conditions.php"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-bold hover:underline"
                      >
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a
                        href="https://cleartaxfiler.com/privacy-policy.php"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-bold hover:underline"
                      >
                        Privacy Policy
                      </a>{' '}
                      and consent to receive tax update emails.
                    </span>
                  </label>
                </form>
              )}
            </div>

            {/* Right Column: Social Media Links */}
            <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10 space-y-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Follow &amp; Connect
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Connect with ClearTax Filer on social platforms for IRS news, deduction strategies &amp; daily updates.
                </p>
              </div>

              {/* Social Icons Row */}
              <div className="flex items-center gap-2.5 flex-wrap pt-1">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/cleartaxfiler"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="Follow ClearTax Filer on LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#0077b5] hover:text-[#0077b5] text-slate-600 shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
                >
                  <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.02-3.28 1.64 1.64 0 0 0 .02 3.28m1.4 9.74v-8.37H5.06v8.37z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/cleartaxfiler"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Follow ClearTax Filer on Facebook"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#1877f2] hover:text-[#1877f2] text-slate-600 shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
                >
                  <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>

                {/* X (Twitter) */}
                <a
                  href="https://x.com/cleartaxfiler"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  title="Follow ClearTax Filer on X"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-slate-800 hover:text-slate-900 text-slate-600 shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
                >
                  <svg className="w-3.5 h-3.5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/cleartaxfiler"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Follow ClearTax Filer on Instagram"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#e4405f] hover:text-[#e4405f] text-slate-600 shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@cleartaxfiler"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  title="Watch ClearTax Filer on YouTube"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#ff0000] hover:text-[#ff0000] text-slate-600 shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
                >
                  <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#ffffff" />
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#25D366] hover:text-[#25D366] text-slate-600 shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
                >
                  <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.983zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                <span className="font-black text-white text-base">CT</span>
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-slate-900">
                  Clear<span className="text-emerald-600">Tax</span> Filer
                </span>
                <p className="text-[10px] text-slate-500 font-medium">Say Goodbye to Tax Stress</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Clear Tax Filer is an IRS Authorized e-File Provider and a New Hampshire registered tax consultancy firm. 
              Our team of licensed Enrolled Agents (EAs) and Certified Public Accountants (CPAs) has assisted over 75,000+ taxpayers across the USA for more than two decades.
            </p>

            <div className="flex items-center gap-2 pt-1 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] text-emerald-800 font-bold shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Circular 230 Compliant
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] text-teal-800 font-bold shadow-sm">
                PTIN Certified EAs &amp; CPAs
              </span>
            </div>
          </div>

          {/* Individual & Expat Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Individual &amp; Expat Taxes
            </h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">Federal Form 1040 Standard</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">Itemized Return (Schedule A)</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">1040-NR Non-Resident Alien</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">FBAR &amp; FATCA Compliance</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">ITIN W-7 &amp; Spouse Election</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">Form 1040-X Amendments</a></li>
            </ul>
          </div>

          {/* Business & Specialty */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Business &amp; Specialty
            </h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">LLC Tax Filing (Form 1065)</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">S-Corporation (Form 1120-S)</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">C-Corporation (Form 1120)</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">Indian NRI Tax Returns</a></li>
              <li><a href="#services" className="hover:text-emerald-700 transition-colors">IRS Audit Defense &amp; Representation</a></li>
              <li><a href="#pricing" className="hover:text-emerald-700 transition-colors">Fee Estimator Tool</a></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Contact &amp; Quick Tools
            </h4>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-center gap-1.5 font-medium">
                <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-emerald-700">{COMPANY_INFO.phoneFormatted}</a>
              </li>
              <li className="flex items-center gap-1.5 font-medium">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700">WhatsApp Chat</a>
              </li>
              <li className="flex items-center gap-1.5 font-medium">
                <Mail className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-teal-700 break-all">{COMPANY_INFO.email}</a>
              </li>
              <li className="pt-1">
                <button 
                  onClick={onOpenChecklist}
                  className="text-amber-700 hover:text-amber-800 underline font-bold"
                >
                  Document Checklist
                </button>
              </li>
              <li>
                <a href="https://www.irs.gov/refunds" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold hover:underline">
                  IRS Refund Tracker
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Circular 230 Disclosure & Legal Notice */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-[11px] leading-relaxed text-slate-500 mb-8 space-y-2 shadow-sm">
          <p>
            <strong className="text-slate-700">IRS Circular 230 Disclosure:</strong> Pursuant to regulations governing practice before the Internal Revenue Service, any tax advice contained on this website or in our communications is not intended or written to be used, and cannot be used, for the purpose of avoiding tax-related penalties under the Internal Revenue Code.
          </p>
          <p>
            ClearTax Filer guarantees that returns prepared by our EAs and CPAs are checked for mathematical and legal accuracy based on documentation submitted by the client. We do not deduct any percentage commission from your federal or state refund.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span>© {new Date().getFullYear()} Clear Tax Filer. All rights reserved.</span>
            <a href="https://cleartaxfiler.com/privacy-policy.php" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800">Privacy Policy</a>
            <a href="https://cleartaxfiler.com/terms-and-conditions.php" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800">Terms &amp; Conditions</a>
            <a href="https://cleartaxfiler.com/refund-policy.php" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800">Refund Policy</a>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}