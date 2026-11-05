import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/taxData';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  User, 
  ArrowRight, 
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';

export default function TaxInsights({ onOpenDraftModal }) {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="insights" className="py-24 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              Tax Insights &amp; IRS Updates
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Stay Informed on the Latest <br />
              <span className="gradient-text">Tax Trends, Regulations &amp; Savings</span>
            </h2>
            <p className="text-slate-600 text-sm">
              Authored by our in-house Enrolled Agents and CPAs to keep you compliant and maximize deductions.
            </p>
          </div>

          <button
            onClick={onOpenDraftModal}
            className="btn-3d-secondary self-start md:self-auto px-5 py-2.5 text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <span>Ask a Tax Question</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              className="card-3d rounded-3xl p-6 flex flex-col justify-between group"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between text-xs mb-3.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold text-[11px] border border-emerald-200">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500 text-[11px] font-medium">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug mb-3">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              {/* Author and Date Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1 font-bold text-slate-700">
                  <User className="w-3 h-3 text-emerald-600" />
                  {post.author}
                </span>

                <button
                  onClick={() => setSelectedArticle(post)}
                  className="text-emerald-700 hover:text-emerald-800 font-extrabold flex items-center gap-0.5 cursor-pointer"
                >
                  <span>Read</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Article Reader Modal in Light Mode */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4 shadow-2xl animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  {selectedArticle.category}
                </span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-2xl font-black text-slate-900">
                {selectedArticle.title}
              </h3>

              <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                <span>By {selectedArticle.author}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <div className="text-sm text-slate-600 leading-relaxed space-y-3 pt-2">
                <p>{selectedArticle.excerpt}</p>
                <p>
                  As IRS tax regulations continue to evolve with inflation adjustments, standard deduction increases, and heightened foreign account audits, taxpayers must proactively organize documentation. 
                  ClearTax Filer's team of Certified Public Accountants and Enrolled Agents continuously monitor IRS bulletins to ensure all clients claim 100% of legal exemptions.
                </p>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
                  💡 <strong>Pro Tip from ClearTax:</strong> Don't wait until the deadline rush. Upload your tax documents as soon as you receive them to get your Free 24-Hour Tax Draft and claim your direct deposit before IRS processing backlogs build up.
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedArticle(null);
                    onOpenDraftModal();
                  }}
                  className="btn-3d-primary px-6 py-2.5 text-xs uppercase tracking-wider cursor-pointer"
                >
                  File With ClearTax Now
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}