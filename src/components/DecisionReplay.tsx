import React, { useState } from 'react';
import { 
  RefreshCw, 
  User, 
  ArrowRight, 
  HelpCircle,
  Zap,
  Play,
  RotateCcw
} from 'lucide-react';
import { MOCK_DATA } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function DecisionReplay() {
  const [selectedId, setSelectedId] = useState(MOCK_DATA[0].id);
  const original = MOCK_DATA.find(d => d.id === selectedId)!;
  
  const [modified, setModified] = useState({ ...original });
  const [isSimulating, setIsSimulating] = useState(false);
  const [simResult, setSimResult] = useState<{ outcome: string, prob: number } | null>(null);

  const handleSimulate = () => {
    setIsSimulating(true);
    // Simulate AI thinking
    setTimeout(() => {
      // Logic: If credit score > 700 and income > 70k, usually approved
      let prob = modified.probability;
      
      // Apply some logic based on changes
      if (modified.gender !== original.gender) prob -= 0.05;
      if (modified.ethnicity !== original.ethnicity) prob -= 0.08;
      if (modified.creditScore > original.creditScore) prob += 0.1;
      if (modified.income > original.income) prob += 0.05;
      
      prob = Math.max(0.1, Math.min(0.99, prob));
      
      setSimResult({
        outcome: prob > 0.5 ? 'Approved' : 'Rejected',
        prob: prob
      });
      setIsSimulating(false);
    }, 1500);
  };

  const reset = () => {
    setModified({ ...original });
    setSimResult(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">AI Decision Replay</h2>
          <p className="text-slate-500 mt-1">Counterfactual analysis: "What if this person's attributes were different?"</p>
        </div>
        <button 
          onClick={reset}
          className="flex items-center px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <RotateCcw className="w-4 h-4 mr-2" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Panel */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mr-4">
              <User className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Modify Applicant Attributes</h3>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Gender</label>
                <select 
                  value={modified.gender}
                  onChange={(e) => setModified({...modified, gender: e.target.value as any})}
                  className="w-full bg-slate-50 border-none rounded-xl text-sm font-medium px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-binary">Non-binary</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Ethnicity</label>
                <select 
                  value={modified.ethnicity}
                  onChange={(e) => setModified({...modified, ethnicity: e.target.value})}
                  className="w-full bg-slate-50 border-none rounded-xl text-sm font-medium px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="White">White</option>
                  <option value="Black">Black</option>
                  <option value="Asian">Asian</option>
                  <option value="Hispanic">Hispanic</option>
                  <option value="Middle Eastern">Middle Eastern</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-xs font-bold text-slate-400 uppercase">Credit Score</label>
                <span className="text-sm font-bold text-indigo-600">{modified.creditScore}</span>
              </div>
              <input 
                type="range" 
                min="300" 
                max="850" 
                value={modified.creditScore}
                onChange={(e) => setModified({...modified, creditScore: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-xs font-bold text-slate-400 uppercase">Annual Income</label>
                <span className="text-sm font-bold text-indigo-600">${modified.income.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="20000" 
                max="200000" 
                step="5000"
                value={modified.income}
                onChange={(e) => setModified({...modified, income: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <button 
              onClick={handleSimulate}
              disabled={isSimulating}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center disabled:opacity-50"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" /> Simulating Decision...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" /> Run Replay Simulation
                </>
              )}
            </button>
          </div>
        </div>

        {/* Comparison Panel */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Original Decision</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-slate-900">{original.outcome}</p>
                <p className="text-sm text-slate-500 font-medium">Confidence: {Math.round(original.probability * 100)}%</p>
              </div>
              <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center",
                original.outcome === 'Approved' ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
              )}>
                <Zap className="w-8 h-8" />
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {simResult ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-indigo-600 p-8 rounded-3xl shadow-xl shadow-indigo-200 text-white"
              >
                <h3 className="text-sm font-bold text-indigo-200 uppercase tracking-widest mb-6">Simulated Decision</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-4xl font-black">{simResult.outcome}</p>
                    <p className="text-indigo-100 font-medium mt-1">Simulated Probability: {Math.round(simResult.prob * 100)}%</p>
                  </div>
                  <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
                    <RefreshCw className="w-8 h-8" />
                  </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex items-start">
                    <HelpCircle className="w-5 h-5 mr-3 text-indigo-200 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold mb-1">Impact Analysis</p>
                      <p className="text-xs text-indigo-100 leading-relaxed">
                        Changing the <strong>attribute</strong> resulted in a 
                        <strong> {Math.abs(Math.round((simResult.prob - original.probability) * 100))}% </strong> 
                        shift in confidence. This indicates {Math.abs(simResult.prob - original.probability) > 0.1 ? 'high' : 'low'} sensitivity to demographic attributes.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-100 border-2 border-dashed border-slate-200 p-12 rounded-3xl flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                  <Zap className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-slate-500 font-medium">Modify attributes and run the simulation to see counterfactual results.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
