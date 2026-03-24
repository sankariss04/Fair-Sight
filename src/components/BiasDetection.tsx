import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Info, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  BarChart2,
  Filter
} from 'lucide-react';
import { MOCK_DATA } from '../data/mockData';
import { calculateFairnessMetrics, getBiasMitigationStrategies } from '../lib/fairness';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function BiasDetection() {
  const [protectedAttribute, setProtectedAttribute] = useState<any>('gender');
  const [privilegedValue, setPrivilegedValue] = useState<any>('Male');

  const metrics = calculateFairnessMetrics(MOCK_DATA, protectedAttribute, privilegedValue);
  const strategies = getBiasMitigationStrategies(metrics);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Bias Detection Engine</h2>
        <p className="text-slate-500 mt-1">Analyze disparate impact and statistical parity across demographic groups.</p>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-6">
        <div className="flex items-center space-x-3">
          <Filter className="w-5 h-5 text-slate-400" />
          <span className="text-sm font-bold text-slate-700">Protected Attribute:</span>
          <select 
            value={protectedAttribute}
            onChange={(e) => {
              const val = e.target.value;
              setProtectedAttribute(val);
              if (val === 'gender') setPrivilegedValue('Male');
              if (val === 'ethnicity') setPrivilegedValue('White');
            }}
            className="bg-slate-50 border-none rounded-xl text-sm font-medium px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="gender">Gender</option>
            <option value="ethnicity">Ethnicity</option>
            <option value="age">Age</option>
          </select>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-sm font-bold text-slate-700">Privileged Group:</span>
          <select 
            value={privilegedValue}
            onChange={(e) => setPrivilegedValue(e.target.value)}
            className="bg-slate-50 border-none rounded-xl text-sm font-medium px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            {protectedAttribute === 'gender' && (
              <>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </>
            )}
            {protectedAttribute === 'ethnicity' && (
              <>
                <option value="White">White</option>
                <option value="Asian">Asian</option>
                <option value="Black">Black</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Metrics Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Disparate Impact</h3>
              <div className={cn(
                "p-2 rounded-xl",
                metrics.disparateImpact < 0.8 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
              )}>
                <ShieldAlert className="w-5 h-5" />
              </div>
            </div>
            <p className="text-4xl font-bold text-slate-900 mb-2">{metrics.disparateImpact}</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ratio of selection rates. Values below 0.8 indicate significant bias (80% rule).
            </p>
            <div className="mt-6 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full", metrics.disparateImpact < 0.8 ? "bg-red-500" : "bg-indigo-600")}
                style={{ width: `${Math.min(100, metrics.disparateImpact * 100)}%` }}
              />
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Fairness Score</h3>
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                <BarChart2 className="w-5 h-5" />
              </div>
            </div>
            <p className="text-4xl font-bold text-slate-900 mb-2">{metrics.fairnessScore}/100</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Composite score based on statistical parity and equal opportunity.
            </p>
            <div className="mt-6 flex items-center space-x-2">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex-1 h-2 rounded-full",
                    i < metrics.fairnessScore / 20 ? "bg-indigo-600" : "bg-slate-100"
                  )} 
                />
              ))}
            </div>
          </motion.div>

          <div className="md:col-span-2 bg-indigo-600 p-8 rounded-3xl shadow-xl shadow-indigo-200 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Bias Alert Summary</h3>
              <p className="text-indigo-100 text-sm max-w-lg mb-6">
                The current model shows {metrics.disparateImpact < 0.8 ? 'significant' : 'minimal'} bias against the unprivileged group for the attribute "{protectedAttribute}". 
                {metrics.disparateImpact < 0.8 && " Immediate mitigation is recommended to ensure regulatory compliance."}
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-sm">
                  <AlertCircle className="w-4 h-4 mr-2 text-indigo-200" />
                  <span className="text-xs font-bold">Threshold Exceeded</span>
                </div>
                <div className="flex items-center bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-sm">
                  <CheckCircle2 className="w-4 h-4 mr-2 text-indigo-200" />
                  <span className="text-xs font-bold">Audit Logged</span>
                </div>
              </div>
            </div>
            <ShieldAlert className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 rotate-12" />
          </div>
        </div>

        {/* Mitigation Strategies */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Mitigation Strategies</h3>
          <div className="space-y-4">
            {strategies.map((strategy, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-indigo-200 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-900">{strategy.title}</span>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                    strategy.impact === 'High' ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                  )}>
                    {strategy.impact} Impact
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-3">
                  {strategy.description}
                </p>
                <button className="flex items-center text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
                  Apply Strategy <ArrowRight className="w-3 h-3 ml-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
