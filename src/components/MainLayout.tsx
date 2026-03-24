import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Eye, 
  RefreshCw, 
  MessageSquare, 
  Database, 
  Settings,
  Scale,
  ChevronRight,
  Menu,
  X,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import Dashboard from './Dashboard';
import BiasDetection from './BiasDetection';
import Explainability from './Explainability';
import DecisionReplay from './DecisionReplay';
import Chatbot from './Chatbot';
import ModelComparison from './ModelComparison';

import AuditTrail from './AuditTrail';

type View = 'dashboard' | 'bias' | 'explain' | 'replay' | 'chatbot' | 'compare' | 'audit';

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200 rounded-xl mb-1 group text-left",
      active 
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    )}
  >
    <Icon className={cn("w-5 h-5 mr-3 transition-transform duration-200", active ? "scale-110" : "group-hover:scale-110")} />
    {label}
    {active && <ChevronRight className="w-4 h-4 ml-auto" />}
  </button>
);

export default function MainLayout() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'bias': return <BiasDetection />;
      case 'explain': return <Explainability />;
      case 'replay': return <DecisionReplay />;
      case 'chatbot': return <Chatbot />;
      case 'compare': return <ModelComparison />;
      case 'audit': return <AuditTrail />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
          !isSidebarOpen && "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full p-4">
          <div className="flex items-center px-2 mb-8">
            <div className="flex items-center justify-center w-10 h-10 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200 mr-3">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">FairSight AI</h1>
          </div>

          <nav className="flex-1 space-y-1">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Dashboard" 
              active={activeView === 'dashboard'} 
              onClick={() => setActiveView('dashboard')} 
            />
            <SidebarItem 
              icon={ShieldAlert} 
              label="Bias Detection" 
              active={activeView === 'bias'} 
              onClick={() => setActiveView('bias')} 
            />
            <SidebarItem 
              icon={Eye} 
              label="Explainability" 
              active={activeView === 'explain'} 
              onClick={() => setActiveView('explain')} 
            />
            <SidebarItem 
              icon={RefreshCw} 
              label="Decision Replay" 
              active={activeView === 'replay'} 
              onClick={() => setActiveView('replay')} 
            />
            <SidebarItem 
              icon={Zap} 
              label="Model Comparison" 
              active={activeView === 'compare'} 
              onClick={() => setActiveView('compare')} 
            />
            <SidebarItem 
              icon={MessageSquare} 
              label="Ethics Chatbot" 
              active={activeView === 'chatbot'} 
              onClick={() => setActiveView('chatbot')} 
            />
          </nav>

          <div className="pt-4 mt-4 border-t border-slate-100">
            <SidebarItem 
              icon={Database} 
              label="Audit Trail" 
              active={activeView === 'audit'} 
              onClick={() => setActiveView('audit')} 
            />
            <SidebarItem 
              icon={Settings} 
              label="Settings" 
              active={false} 
              onClick={() => {}} 
            />
          </div>
          
          <div className="mt-6 p-4 bg-indigo-50 rounded-2xl">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">System Status</p>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
              <p className="text-xs text-slate-600 font-medium">Bias Engine Active</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-bottom border-slate-200 flex items-center justify-between px-6 lg:px-8">
          <button 
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex items-center space-x-4 ml-auto">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-semibold text-slate-900">Admin Panel</span>
              <span className="text-xs text-slate-500">Decision Intelligence</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
}
