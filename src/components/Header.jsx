import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/taxData';
import { 
  Phone, 
  MessageSquare, 
  Menu, 
  X, 
  FileText, 
  Calculator, 
  ShieldCheck, 
  UserCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function Header({ onOpenDraftModal, onOpenChecklist }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Triple-Check", href: "#process" },
    { label: "Visa & Expat", href: "#visa-expat" },
    { label: "Pricing Calculator", href: "#pricing" },
    { label: "Refund Status", href: "#refund-status" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      {/* Top Announcement Bar with Scrolling Marquee */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 border-b border-emerald-500/40 text-white text-xs sm:text-sm py-2 px-3 sm:px-6 relative z-50 overflow-hidden shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Scrolling Ticker / Marquee */}
          <div className="flex-1 overflow-hidden relative">
            <div className="animate-marquee items-center gap-10 font-semibold tracking-wide text-xs sm:text-sm">
              <span className="flex items-center gap-2 shrink-0">
                <span>⏰</span>
                <span>2026 Tax Season Open! File Early &amp; Secure Your Maximum Legal Refund in 24 Hours</span>
              </span>
              <span className="flex items-center gap-2 shrink-0">
                <span>🛡️</span>
                <span>100% Free Initial Tax Draft by Licensed CPAs &amp; Enrolled Agents • $0 Upfront Fee</span>
              </span>
              <span className="flex items-center gap-2 shrink-0">
                <span>🌍</span>
                <span>Specialized Support for H-1B, L-1, F-1 OPT, 1040-NR &amp; FBAR Foreign Account Filers</span>
              </span>
              <span className="flex items-center gap-2 shrink-0">
                <span>⚡</span>
                <span>Triple-Checked Return Quality • Zero Percentage Cut Taken from Your Refund</span>
              </span>
            </div>
          </div>

          {/* Right Phone & Request Call Back Button */}
          <div className="flex items-center gap-3 shrink-0 pl-3 border-l border-white/20">
            <a 
              href={`tel:${COMPANY_INFO.phone}`} 
              className="hidden sm:flex items-center gap-1.5 text-white hover:text-emerald-100 font-bold text-xs whitespace-nowrap transition-colors"
              title="Call ClearTax Filer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{COMPANY_INFO.phoneFormatted}</span>
            </a>
            <button 
              onClick={onOpenDraftModal}
              className="bg-white text-emerald-800 hover:bg-emerald-50 font-extrabold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg text-xs shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              Request Call Back
            </button>
          </div>

        </div>
      </div>

      {/* Main Glass Header - Clean White & Light Theme */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-md shadow-slate-900/5 py-3' 
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-100 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          
          {/* Logo with 3D Bevel Box */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-[0_4px_10px_rgba(16,185,129,0.35)] group-hover:shadow-[0_6px_15px_rgba(16,185,129,0.45)] group-hover:-translate-y-0.5 transition-all">
              <span className="font-black text-white text-xl tracking-tight drop-shadow-sm">CT</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-slate-900 group-hover:text-emerald-600 transition-colors">
                  Clear<span className="text-emerald-600">Tax</span>
                </span>
                <span className="text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Filer
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide">
                20+ Yrs • 75k+ US Filers
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-emerald-500 after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenChecklist}
              className="text-xs font-bold text-slate-700 hover:text-emerald-700 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              Checklist
            </button>

            <a 
              href="https://cleartaxfiler.com/users/authentication-signin.php" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs font-bold text-slate-700 hover:text-slate-900 px-3.5 py-2 rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-1.5"
            >
              <UserCheck className="w-3.5 h-3.5 text-slate-500" />
              Portal
            </a>
            
            <button
              onClick={onOpenDraftModal}
              className="btn-3d-primary px-4 py-2 text-xs flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get Free Draft</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none border border-slate-200"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 mt-3 space-y-3 shadow-xl">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenChecklist();
                }}
                className="text-left px-3 py-2 text-sm font-semibold text-amber-600 hover:bg-amber-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Document Checklist
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDraftModal();
                }}
                className="btn-3d-primary w-full py-3 text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Claim Free Tax Draft (24h Turnaround)
              </button>
              <div className="flex items-center justify-between px-2 pt-2 text-xs text-slate-500">
                <a href={`tel:${COMPANY_INFO.phone}`} className="flex items-center gap-1 hover:text-emerald-600 font-semibold">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  {COMPANY_INFO.phone}
                </a>
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-600 font-bold hover:underline">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}