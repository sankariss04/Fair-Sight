import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Info
} from 'lucide-react';
import { MOCK_DATA, FEATURE_IMPORTANCE, BIAS_BY_DEMOGRAPHIC } from '../data/mockData';
import { motion } from 'motion/react';

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-50 rounded-2xl">
        <Icon className="w-6 h-6 text-indigo-600" />
      </div>
      <div className={cn(
        "flex items-center px-2 py-1 rounded-full text-xs font-bold",
        trend === 'up' ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
      )}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
        {change}%
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
  </motion.div>
);

import { cn } from '../lib/utils';

export default function Dashboard() {
  const COLORS = ['#4f46e5', '#818cf8', '#c7d2fe', '#e0e7ff'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">System Overview</h2>
          <p className="text-slate-500 mt-1">Real-time monitoring of decision fairness and model performance.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            Export Report
          </button>
          <button className="px-4 py-2 bg-indigo-600 rounded-xl text-sm font-semibold text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            Run Audit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Decisions" value="12,482" change="12" icon={Users} trend="up" />
        <StatCard title="Fairness Score" value="84/100" change="4" icon={TrendingUp} trend="up" />
        <StatCard title="Bias Alerts" value="24" change="18" icon={AlertTriangle} trend="down" />
        <StatCard title="Accuracy" value="92.4%" change="2" icon={CheckCircle2} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bias by Demographic */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Bias by Demographic</h3>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Info className="w-5 h-5" />
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BIAS_BY_DEMOGRAPHIC}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="group" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="disparateImpact" name="Disparate Impact" radius={[6, 6, 0, 0]}>
                  {BIAS_BY_DEMOGRAPHIC.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.disparateImpact < 0.8 ? '#ef4444' : '#4f46e5'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Feature Importance */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Model Feature Importance</h3>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Info className="w-5 h-5" />
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={FEATURE_IMPORTANCE}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="importance"
                  nameKey="name"
                >
                  {FEATURE_IMPORTANCE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {FEATURE_IMPORTANCE.slice(0, 4).map((item, i) => (
              <div key={item.name} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs font-medium text-slate-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Decisions Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Recent Decisions Audit</h3>
          <button className="text-indigo-600 text-sm font-bold hover:text-indigo-700 transition-colors">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Applicant</th>
                <th className="px-8 py-4">Attributes</th>
                <th className="px-8 py-4">Outcome</th>
                <th className="px-8 py-4">Confidence</th>
                <th className="px-8 py-4">Bias Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_DATA.slice(0, 5).map((d) => (
                <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs mr-3">
                        {d.name.charAt(0)}
                      </div>
                      <span className="text-sm font-semibold text-slate-900">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className="text-xs text-slate-500">{d.gender}, {d.ethnicity}, {d.age}y</span>
                  </td>
                  <td className="px-8 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      d.outcome === 'Approved' ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                    )}>
                      {d.outcome}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center">
                      <div className="w-16 bg-slate-100 h-1.5 rounded-full mr-2 overflow-hidden">
                        <div 
                          className="bg-indigo-600 h-full rounded-full" 
                          style={{ width: `${d.probability * 100}%` }} 
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{Math.round(d.probability * 100)}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className={cn(
                      "text-xs font-bold",
                      d.biasScore > 0.15 ? "text-red-500" : d.biasScore > 0.08 ? "text-amber-500" : "text-green-500"
                    )}>
                      {d.biasScore > 0.15 ? 'High' : d.biasScore > 0.08 ? 'Medium' : 'Low'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
