import React from 'react';
import { REVIEWS } from '../data/taxData';
import { Star, Quote, CheckCircle2, Award } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50/70 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            4.9 Out of 5 Stars Rating
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Trusted by Over 75,000+ <br />
            <span className="gradient-text">Taxpayers Across the United States</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            See why software engineers, business owners, healthcare workers, and international scholars 
            choose ClearTax Filer year after year.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="card-3d rounded-3xl p-6 flex flex-col justify-between group"
            >
              <div>
                {/* Rating & Service */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                    {rev.service}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-6 italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-xs shrink-0 shadow-sm">
                  {rev.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <span>{rev.name}</span>
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate max-w-[170px]">{rev.role}</p>
                  <p className="text-[10px] text-emerald-700 font-bold">{rev.location}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Aggregate Trust Ribbon in 3D Light Box */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl card-3d-deep bg-white border border-slate-200 flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <div className="text-3xl font-black text-slate-900 tracking-tight">75,000+</div>
            <p className="text-xs text-slate-500 font-medium">Returns Successfully Filed</p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
          <div>
            <div className="text-3xl font-black text-emerald-700 tracking-tight">20+ Years</div>
            <p className="text-xs text-slate-500 font-medium">Excellence in US Taxation</p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
          <div>
            <div className="text-3xl font-black text-teal-700 tracking-tight">100%</div>
            <p className="text-xs text-slate-500 font-medium">Accuracy Triple-Checked</p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
          <div>
            <div className="text-3xl font-black text-amber-600 tracking-tight">24 Hours</div>
            <p className="text-xs text-slate-500 font-medium">Average Free Draft Turnaround</p>
          </div>
        </div>

      </div>
    </section>
  );
}