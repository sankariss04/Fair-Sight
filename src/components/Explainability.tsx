import React, { useState } from 'react';
import { 
  Eye, 
  Search, 
  Info, 
  ChevronRight, 
  BarChart3,
  FileText,
  BrainCircuit
} from 'lucide-react';
import { MOCK_DATA, FEATURE_IMPORTANCE } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Explainability() {
  const [selectedId, setSelectedId] = useState(MOCK_DATA[0].id);
  const selectedDecision = MOCK_DATA.find(d => d.id === selectedId)!;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Explainable AI Panel</h2>
        <p className="text-slate-500 mt-1">Transparent insights into why decisions were made using SHAP-style attribution.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Applicant List */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-fit">
          <div className="p-6 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search applicants..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {MOCK_DATA.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedId(d.id)}
                className={cn(
                  "w-full px-6 py-4 text-left flex items-center justify-between transition-colors border-b border-slate-50 last:border-0",
                  selectedId === d.id ? "bg-indigo-50" : "hover:bg-slate-50"
                )}
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{d.name}</p>
                  <p className="text-xs text-slate-500">{d.education} • {d.experience}y Exp</p>
                </div>
                <div className={cn(
                  "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                  d.outcome === 'Approved' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                )}>
                  {d.outcome}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Explanation Detail */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            key={selectedId}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold mr-4 shadow-lg shadow-indigo-100">
                  {selectedDecision.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{selectedDecision.name}</h3>
                  <p className="text-slate-500 font-medium">Application ID: #APP-{selectedDecision.id}2024</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Final Decision</p>
                <span className={cn(
                  "text-lg font-black uppercase tracking-tighter",
                  selectedDecision.outcome === 'Approved' ? "text-green-600" : "text-red-600"
                )}>
                  {selectedDecision.outcome}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Confidence</p>
                <p className="text-xl font-bold text-slate-900">{Math.round(selectedDecision.probability * 100)}%</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Credit Score</p>
                <p className="text-xl font-bold text-slate-900">{selectedDecision.creditScore}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Income</p>
                <p className="text-xl font-bold text-slate-900">${selectedDecision.income.toLocaleString()}</p>
              </div>
            </div>

            <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
              <BrainCircuit className="w-5 h-5 mr-2 text-indigo-600" />
              Decision Attribution (SHAP)
            </h4>
            
            <div className="space-y-6">
              {FEATURE_IMPORTANCE.map((feature, i) => {
                const isPositive = selectedDecision.outcome === 'Approved' ? i < 3 : i > 3;
                return (
                  <div key={feature.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-bold text-slate-700">{feature.name}</span>
                      <span className={cn(
                        "font-bold",
                        isPositive ? "text-green-600" : "text-red-600"
                      )}>
                        {isPositive ? '+' : '-'}{(feature.importance * 10).toFixed(1)}
                      </span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden flex">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-1000",
                          isPositive ? "bg-green-500" : "bg-red-500"
                        )}
                        style={{ width: `${feature.importance * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <h5 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
                <FileText className="w-4 h-4 mr-2 text-indigo-600" />
                Natural Language Explanation
              </h5>
              <p className="text-sm text-slate-600 leading-relaxed">
                The decision to <strong>{selectedDecision.outcome.toLowerCase()}</strong> this application was primarily driven by the 
                <strong> Credit Score ({selectedDecision.creditScore})</strong> and <strong>Annual Income (${selectedDecision.income.toLocaleString()})</strong>. 
                {selectedDecision.outcome === 'Rejected' 
                  ? " While the applicant has significant experience, the credit-to-income ratio fell below the required threshold for this tier."
                  : " The strong credit history combined with stable master-level education provided high confidence in repayment capability."}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
