import React from 'react';
import { 
  Zap, 
  Scale, 
  Target, 
  ShieldCheck,
  ArrowRight,
  Plus,
  Minus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const ModelCard = ({ title, accuracy, fairness, type }: any) => (
  <div className={cn(
    "p-8 rounded-3xl border-2 transition-all duration-300",
    type === 'optimized' 
      ? "bg-indigo-600 border-indigo-500 text-white shadow-xl shadow-indigo-200" 
      : "bg-white border-slate-100 text-slate-900"
  )}>
    <div className="flex items-center justify-between mb-8">
      <h3 className="text-xl font-bold">{title}</h3>
      <div className={cn(
        "p-3 rounded-2xl",
        type === 'optimized' ? "bg-white/10" : "bg-slate-50 text-indigo-600"
      )}>
        <Zap className="w-6 h-6" />
      </div>
    </div>

    <div className="space-y-6">
      <div>
        <div className="flex justify-between mb-2">
          <span className={cn("text-xs font-bold uppercase tracking-widest", type === 'optimized' ? "text-indigo-200" : "text-slate-400")}>Accuracy</span>
          <span className="text-sm font-bold">{accuracy}%</span>
        </div>
        <div className={cn("h-2 rounded-full", type === 'optimized' ? "bg-white/20" : "bg-slate-100")}>
          <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${accuracy}%` }} />
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span className={cn("text-xs font-bold uppercase tracking-widest", type === 'optimized' ? "text-indigo-200" : "text-slate-400")}>Fairness Score</span>
          <span className="text-sm font-bold">{fairness}/100</span>
        </div>
        <div className={cn("h-2 rounded-full", type === 'optimized' ? "bg-white/20" : "bg-slate-100")}>
          <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${fairness}%` }} />
        </div>
      </div>
    </div>

    <div className="mt-10 pt-8 border-t border-white/10 space-y-4">
      <div className="flex items-center">
        <Target className={cn("w-4 h-4 mr-3", type === 'optimized' ? "text-indigo-300" : "text-slate-400")} />
        <span className="text-xs font-medium">Precision: {type === 'optimized' ? '91.2%' : '94.5%'}</span>
      </div>
      <div className="flex items-center">
        <ShieldCheck className={cn("w-4 h-4 mr-3", type === 'optimized' ? "text-indigo-300" : "text-slate-400")} />
        <span className="text-xs font-medium">Bias Mitigation: {type === 'optimized' ? 'Active' : 'None'}</span>
      </div>
    </div>
  </div>
);

export default function ModelComparison() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Model Comparison Mode</h2>
        <p className="text-slate-500 mt-1">Compare standard performance vs. fairness-optimized models.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-16 h-16 bg-white rounded-full border-4 border-slate-50 shadow-lg">
          <Scale className="w-8 h-8 text-indigo-600" />
        </div>

        <ModelCard 
          title="Baseline Model" 
          accuracy={94.5} 
          fairness={62} 
          type="baseline" 
        />
        
        <ModelCard 
          title="FairSight Optimized" 
          accuracy={91.2} 
          fairness={94} 
          type="optimized" 
        />
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-8">Trade-off Analysis</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start">
            <div className="p-3 bg-red-50 rounded-2xl mr-4">
              <Minus className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 mb-1">Accuracy Loss</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Optimizing for fairness resulted in a <strong>3.3%</strong> decrease in overall accuracy.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="p-3 bg-green-50 rounded-2xl mr-4">
              <Plus className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 mb-1">Fairness Gain</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Fairness score increased by <strong>32 points</strong>, ensuring equitable outcomes.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="p-3 bg-indigo-50 rounded-2xl mr-4">
              <ShieldCheck className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 mb-1">Risk Reduction</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Disparate impact ratio improved from <strong>0.62</strong> to <strong>0.94</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center mr-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Recommended Action</p>
              <p className="text-xs text-slate-500">Deploy the FairSight Optimized model for production use.</p>
            </div>
          </div>
          <button className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
            Deploy Model <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
}
