import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/taxData';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck,
  Building
} from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Tax Filing Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Mail className="w-3.5 h-3.5 text-emerald-600" />
            Connect With Our Tax Team
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Want to Get in Touch? <br />
            <span className="gradient-text">Let's Discuss Your Taxes.</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Please use the form below for all tax related inquiries or reach out directly via Phone or WhatsApp. 
            We revert within 24 hours or less.
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info & Office Details */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card */}
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="card-3d p-6 rounded-3xl flex items-start gap-4 group block cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-wider block">
                  Call for Quick Support
                </span>
                <p className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {COMPANY_INFO.phoneFormatted}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Direct line to our customer success team
                </p>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-3d p-6 rounded-3xl flex items-start gap-4 group block cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-wider block">
                  Instant Messaging
                </span>
                <p className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Chat on WhatsApp
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Available 24/7 for document updates &amp; quick questions
                </p>
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="card-3d p-6 rounded-3xl flex items-start gap-4 group block cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 border border-teal-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-teal-800 uppercase tracking-wider block">
                  Email Desk
                </span>
                <p className="text-base sm:text-lg font-black text-slate-900 group-hover:text-teal-700 transition-colors break-all">
                  {COMPANY_INFO.email}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Send documents, tax organizers, and general inquiries
                </p>
              </div>
            </a>

            {/* Office Address Card */}
            <div className="card-3d p-6 rounded-3xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-amber-800 uppercase tracking-wider block">
                  Office Location
                </span>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  {COMPANY_INFO.address}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  New Hampshire registered tax firm operating nationwide across all 50 states.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Consultation Form in White 3D Surface */}
          <div className="lg:col-span-7 card-3d-deep rounded-3xl p-7 sm:p-9 relative">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-slate-100 pb-4 mb-2">
                  <h3 className="text-xl font-black text-slate-900">
                    Send Us a Message
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out the form below. A licensed CPA or EA will review your message and reply promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (626) 382-3299"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                    >
                      <option value="Tax Filing Inquiry">Tax Filing Inquiry</option>
                      <option value="H-1B / 1040-NR Question">H-1B / 1040-NR Question</option>
                      <option value="ITIN & Spouse Election">ITIN &amp; Spouse Election</option>
                      <option value="FBAR / FATCA Compliance">FBAR / FATCA Compliance</option>
                      <option value="Corporate / LLC Tax">Corporate / LLC Tax</option>
                      <option value="IRS Audit Notice Assistance">IRS Audit Notice Assistance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    How Can We Help You? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your tax situation, questions, or specific forms you hold..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-3d-primary w-full py-4 text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message (Reply within 24h)</span>
                  </button>
                </div>

                <p className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5 pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Your information is protected under strict attorney-client / CPA confidentiality standards.
                </p>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="text-2xl font-black text-slate-900">Thank You, {formData.name}!</h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                  Your inquiry regarding <strong className="text-emerald-700">"{formData.subject}"</strong> has been assigned to our senior tax advisory desk. We will get back to you via <strong className="text-slate-900">{formData.email}</strong> within 24 hours or less.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-3d-secondary px-6 py-2.5 text-xs font-bold cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}