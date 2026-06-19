"use client";

import React, { useState, useEffect } from 'react';
import {
  Bot,
  Search,
  Network,
  FileText,
  Users2,
  SlidersHorizontal,
  AlertOctagon,
  FileCheck,
  Activity,
  LogOut,
  Zap
} from 'lucide-react';
import { AccountProfile } from '../common/mockData';
import CaseSummary from './components/CaseSummary';
import ShapAnalysis from './components/ShapAnalysis';
import TransactionFlow from './components/TransactionFlow';
import CopilotChat from './components/CopilotChat';
import CaseActions from './components/CaseActions';
import AiReportModal from './components/AiReportModal';

interface InvestigationDashboardProps {
  accounts: AccountProfile[];
  activeAccount: AccountProfile;
  setActiveAccount: (account: AccountProfile) => void;
  onNavigate: (tab: 'user' | 'ops' | 'investigation' | 'flow') => void;
  onAction: (accountId: string, actionType: 'freeze' | 'block' | 'escalate' | 'kyc') => void;
}

export default function InvestigationDashboard({
  accounts,
  activeAccount,
  setActiveAccount,
  onNavigate,
  onAction
}: InvestigationDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTab, setCurrentTab] = useState<'workbench' | 'reports' | 'clusters'>('workbench');
  const [showReport, setShowReport] = useState(false);

  // Switch active account when searching/typing
  const handleAccountSelect = (accNo: string) => {
    const cleanAccNo = accNo.replace('XXXX-', '');
    const found = accounts.find(a => a.accountNo.includes(cleanAccNo));
    if (found) {
      setActiveAccount(found);
    }
  };

  return (
    <div className="flex bg-gray-50 text-gray-800 h-full w-full font-sans overflow-hidden">
      {/* Sidebar - Labels are clearly marked with [Investigation Portal] */}
      <aside className="w-64 bg-zinc-950 text-white flex flex-col justify-between p-4 flex-shrink-0 h-full overflow-y-auto scrollbar-thin">
        <div>
          {/* Logo & Portal Label */}
          <div className="flex items-center gap-2.5 px-2 py-3 border-b border-zinc-800 mb-6">
            <div className="bg-amber-500 p-1.5 rounded-lg text-black">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm tracking-wide">FraudDNA Bank</h1>
              <span className="text-[10px] text-amber-400 font-semibold tracking-wider block leading-none mt-0.5">
                [Investigation & Intelligence]
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <button
              onClick={() => setCurrentTab('workbench')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                currentTab === 'workbench' ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Network className="w-4 h-4" />
                <span>Investigation Desk</span>
              </div>
            </button>

            <button
              onClick={() => setShowReport(true)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold text-gray-400 hover:bg-zinc-800 hover:text-white transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4" />
                <span>AI Reports</span>
              </div>
              <span className="bg-amber-400/20 text-amber-400 text-[8px] px-1.5 py-0.5 rounded font-bold uppercase">
                Gen
              </span>
            </button>

            <div className="pt-4 border-t border-zinc-900 mt-4 space-y-1">
              <span className="px-3 text-[10px] uppercase font-bold text-gray-650 tracking-wider">Intelligence tools</span>
              {[
                { label: "Similar Accounts", icon: <Users2 className="w-4 h-4" /> },
                { label: "Risk Clusters", icon: <SlidersHorizontal className="w-4 h-4" /> },
                { label: "Evidence Viewer", icon: <AlertOctagon className="w-4 h-4" /> },
                { label: "Case Management", icon: <FileCheck className="w-4 h-4" /> },
                { label: "Investigation Copilot", icon: <Bot className="w-4 h-4" /> }
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {}}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-400 hover:bg-zinc-800 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                onClick={() => onNavigate('flow')}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-amber-400 hover:bg-zinc-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Activity className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>System Connection Flow</span>
              </button>
            </div>
          </nav>
        </div>

        {/* User Details */}
        <div className="border-t border-zinc-850 pt-4 mt-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500/25 border border-amber-500/50 text-amber-400 flex items-center justify-center font-bold text-xs select-none">
              AM
            </div>
            <div className="min-w-0 flex-grow">
              <h2 className="text-xs font-bold truncate">Arjun Mehta</h2>
              <p className="text-[10px] text-gray-400 font-medium">Investigator [Intel]</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('flow')}
            className="w-full mt-4 flex items-center justify-center gap-2 py-1.5 border border-zinc-800 hover:bg-zinc-800 text-gray-400 hover:text-white rounded-lg text-[10px] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Switch Portals
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-grow flex flex-col min-w-0 h-full overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">Intelligence Workbench</h2>
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-250 px-2 py-0.5 rounded text-[10px] font-bold text-amber-800">
              <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
              Gemini 3.5 Active
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search case ID / Account..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  handleAccountSelect(e.target.value);
                }}
                className="pl-9 pr-4 py-2 border border-gray-200 bg-gray-50/50 rounded-lg text-xs w-64 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
              />
            </div>
          </div>
        </header>

        {/* Workspace */}
        <div className="p-6 space-y-6 flex-grow">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Open Investigations", val: 124, delta: "+12 this week", color: "text-amber-605 bg-amber-50 border-amber-100" },
              { label: "Accounts in Review", val: 58, delta: "+7 this week", color: "text-orange-600 bg-orange-50 border-orange-100" },
              { label: "Closed Cases", val: 312, delta: "+28 this week", color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
              { label: "High-Risk Clusters", val: 16, delta: "+3 new clusters", color: "text-red-650 bg-red-50 border-red-100" }
            ].map((stat, i) => (
              <div key={i} className={`bg-white border rounded-xl p-4 shadow-sm flex items-center justify-between ${stat.color}`}>
                <div>
                  <span className="text-[10px] font-bold text-gray-405 uppercase tracking-wide block">{stat.label}</span>
                  <span className="text-2xl font-black text-gray-900 mt-1 block">{stat.val}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold block">{stat.delta}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Workbench Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Case Details & SHAP Bar Chart */}
            <div className="lg:col-span-2 space-y-6">
              <CaseSummary
                activeAccount={activeAccount}
                onOpenReport={() => setShowReport(true)}
              />

              {/* SHAP Explainability & Transaction Flow */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ShapAnalysis shapFactors={activeAccount.shapFactors} />
                <TransactionFlow activeAccount={activeAccount} />
              </div>

              {/* Similar Accounts list */}
              <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">Similar Account Discovery</h3>
                    <p className="text-[9px] text-gray-400">Identified accounts operating in the same behavioral cluster</p>
                  </div>
                  <button className="text-[10px] font-bold text-amber-700 hover:text-amber-800 transition-colors cursor-pointer">
                    View All Similar Accounts
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeAccount.similarAccounts.length > 0 ? (
                    activeAccount.similarAccounts.map((sim, i) => (
                      <div
                        key={i}
                        onClick={() => handleAccountSelect(sim.accountNo)}
                        className="p-3 bg-gray-50 border border-gray-200 rounded-lg hover:border-amber-400 hover:shadow transition-all cursor-pointer flex justify-between items-center"
                      >
                        <div>
                          <span className="font-mono text-xs font-bold text-gray-700 block">{sim.accountNo}</span>
                          <span className="text-[9px] text-gray-400 font-semibold block">Cluster: {sim.cluster}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-black text-amber-600 block">{sim.similarity}% match</span>
                          <span className="text-[8px] uppercase text-gray-400 font-bold">Risk: {sim.riskScore}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="md:col-span-3 text-center py-6 text-xs text-gray-400 italic">
                      No similar anomalies detected in existing transaction pools.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Column 2: Copilot Chatbot & Case Actions */}
            <div className="space-y-6">
              <CopilotChat activeAccount={activeAccount} />
              <CaseActions
                activeAccount={activeAccount}
                onAction={(type) => onAction(activeAccount.id, type)}
                onOpenReport={() => setShowReport(true)}
              />
            </div>
          </div>
        </div>
      </main>

      {/* AI Investigation Report Overlay Modal */}
      {showReport && (
        <AiReportModal
          activeAccount={activeAccount}
          onClose={() => setShowReport(false)}
        />
      )}
    </div>
  );
}
