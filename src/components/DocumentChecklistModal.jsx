import React, { useState } from 'react';
import { DOCUMENT_CHECKLIST } from '../data/taxData';
import { 
  X, 
  CheckSquare, 
  Square, 
  FileText, 
  AlertCircle, 
  Sparkles, 
  Download, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function DocumentChecklistModal({ isOpen, onClose, onOpenDraftModal }) {
  const [checkedItems, setCheckedItems] = useState({
    w2: true,
    ssn: true,
    bank: true
  });

  if (!isOpen) return null;

  const toggleItem = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Calculate readiness score
  const allItems = DOCUMENT_CHECKLIST.flatMap(c => c.items);
  const totalRequired = allItems.filter(i => i.required).length;
  const checkedRequired = allItems.filter(i => i.required && checkedItems[i.id]).length;
  const readinessPercent = Math.min(100, Math.round((checkedRequired / totalRequired) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shadow-sm">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">
                Tax Document Preparation Checklist
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Check off your documents to determine if you are ready to file for 2024-2025.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Readiness Meter */}
        <div className="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">Core Document Preparedness:</span>
            <span className={`font-extrabold ${readinessPercent >= 100 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {readinessPercent}% Ready ({checkedRequired} of {totalRequired} Essential Docs)
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300 rounded-full"
              style={{ width: `${readinessPercent}%` }}
            ></div>
          </div>

          <p className="text-[11px] text-slate-600">
            {readinessPercent >= 100 
              ? "✨ Fantastic! You have the necessary core documents to receive your Free 24-Hour Tax Draft."
              : "⚠️ Missing a few essential items? You can still submit your W-2 to start your draft while gathering the rest."}
          </p>
        </div>

        {/* Categories Checklist */}
        <div className="space-y-6">
          {DOCUMENT_CHECKLIST.map((cat, cIdx) => (
            <div key={cIdx} className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 inline-block">
                {cat.category}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {cat.items.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className={`flex items-start gap-2.5 p-3 rounded-2xl border cursor-pointer select-none transition-all ${
                        isChecked 
                          ? 'bg-emerald-50/70 border-emerald-400 text-slate-900 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="shrink-0 mt-0.5">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                      <div className="text-xs leading-snug">
                        <span className={isChecked ? 'font-bold text-slate-900' : 'font-medium'}>{item.label}</span>
                        {item.required && (
                          <span className="ml-1.5 text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200 font-bold">*Required</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Bank-grade 256-bit encrypted upload</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenDraftModal();
              }}
              className="btn-3d-primary w-full sm:w-auto px-6 py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Submit &amp; Start Free Draft</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}