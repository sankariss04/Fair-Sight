import React from 'react';
import { 
  History, 
  Search, 
  Download, 
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';

const AUDIT_LOGS = [
  { id: '1', action: 'Model Audit', user: 'System', timestamp: '2024-03-24 10:30:00', status: 'Success', detail: 'Full bias audit completed for Loan Model v2.1' },
  { id: '2', action: 'Bias Mitigation', user: 'Admin Felix', timestamp: '2024-03-24 09:15:00', status: 'Warning', detail: 'Reweighing strategy applied to Gender attribute' },
  { id: '3', action: 'Decision Replay', user: 'Analyst Sarah', timestamp: '2024-03-24 08:45:00', status: 'Success', detail: 'Counterfactual analysis run for App #724' },
  { id: '4', action: 'Threshold Update', user: 'Admin Felix', timestamp: '2024-03-23 16:20:00', status: 'Success', detail: 'Bias threshold adjusted to 0.85' },
  { id: '5', action: 'Data Ingestion', user: 'System', timestamp: '2024-03-23 14:00:00', status: 'Success', detail: 'Batch #402 processed (5,000 records)' },
  { id: '6', action: 'Model Deployment', user: 'Admin Felix', timestamp: '2024-03-23 11:30:00', status: 'Success', detail: 'FairSight Optimized model deployed to production' },
];

export default function AuditTrail() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Audit Trail System</h2>
          <p className="text-slate-500 mt-1">Immutable record of all system actions and decision history.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
          <Download className="w-4 h-4 mr-2" /> Export Logs
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search audit logs..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 bg-slate-50 rounded-xl text-slate-500 hover:text-slate-900 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
            <select className="bg-slate-50 border-none rounded-xl text-sm font-medium px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none">
              <option>All Actions</option>
              <option>Model Updates</option>
              <option>Bias Mitigation</option>
              <option>User Access</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Action</th>
                <th className="px-8 py-4">User / Actor</th>
                <th className="px-8 py-4">Timestamp</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AUDIT_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center">
                      <div className="p-2 bg-indigo-50 rounded-lg mr-3">
                        <History className="w-4 h-4 text-indigo-600" />
                      </div>
                      <span className="text-sm font-bold text-slate-900">{log.action}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-medium text-slate-600">{log.user}</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center text-xs text-slate-500">
                      <Clock className="w-3 h-3 mr-1.5" />
                      {log.timestamp}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className={cn(
                      "flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase w-fit",
                      log.status === 'Success' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"
                    )}>
                      {log.status === 'Success' ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <AlertTriangle className="w-3 h-3 mr-1" />}
                      {log.status}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm text-slate-500 truncate max-w-[300px] inline-block">
                      {log.detail}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing 6 of 1,248 audit entries</p>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">Previous</button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
