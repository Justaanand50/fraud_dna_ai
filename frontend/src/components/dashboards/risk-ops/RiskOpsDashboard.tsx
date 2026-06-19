"use client";

import React, { useState } from 'react';
import {
  ShieldAlert,
  Search,
  Bell,
  Layers,
  AlertTriangle,
  UserCheck,
  FileCheck2,
  Activity,
  LogOut
} from 'lucide-react';
import { AccountProfile } from '../common/mockData';
import RiskStats from './components/RiskStats';
import RiskDistribution from './components/RiskDistribution';
import RiskTrend from './components/RiskTrend';
import HighRiskQueue from './components/HighRiskQueue';
import ProfileDrawer from './components/ProfileDrawer';

interface RiskOpsDashboardProps {
  accounts: AccountProfile[];
  selectedAccount: AccountProfile;
  setSelectedAccount: (account: AccountProfile) => void;
  onSelectAccount: (accountId: string) => void;
  onNavigate: (tab: 'user' | 'ops' | 'investigation' | 'flow') => void;
}

export default function RiskOpsDashboard({
  accounts,
  selectedAccount,
  setSelectedAccount,
  onSelectAccount,
  onNavigate
}: RiskOpsDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTab, setCurrentTab] = useState<'overview' | 'queue' | 'alerts'>('overview');

  // Filter accounts based on query
  const filteredAccounts = accounts.filter(acc =>
    acc.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    acc.accountNo.includes(searchQuery)
  );

  return (
    <div className="flex bg-gray-50 text-gray-800 h-full w-full font-sans overflow-hidden">
      {/* Sidebar - Labels are clearly marked with [Risk Ops Portal] */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between p-4 flex-shrink-0 h-full overflow-y-auto scrollbar-thin">
        <div>
          {/* Logo & Portal Label */}
          <div className="flex items-center gap-2.5 px-2 py-3 border-b border-gray-800 mb-6">
            <div className="bg-red-500 p-1.5 rounded-lg text-white">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm tracking-wide">FraudDNA Bank</h1>
              <span className="text-[10px] text-red-400 font-semibold tracking-wider block leading-none mt-0.5">
                [Risk Operations Portal]
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <button
              onClick={() => setCurrentTab('overview')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                currentTab === 'overview' ? 'bg-red-500 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4" />
                <span>Overview</span>
              </div>
            </button>

            <button
              onClick={() => setCurrentTab('queue')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                currentTab === 'queue' ? 'bg-red-500 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4" />
                <span>High Risk Queue</span>
              </div>
              <span className="bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {accounts.filter(a => a.riskLevel === 'High').length}
              </span>
            </button>

            <button
              onClick={() => setCurrentTab('alerts')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                currentTab === 'alerts' ? 'bg-red-500 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4" />
                <span>Alerts Center</span>
              </div>
              <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                9
              </span>
            </button>

            <div className="pt-4 border-t border-gray-800 mt-4 space-y-1">
              <span className="px-3 text-[10px] uppercase font-bold text-gray-500 tracking-wider">Analysis Tooling</span>
              <button
                onClick={() => setCurrentTab('queue')}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Account Search</span>
              </button>
              <button
                onClick={() => {}}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>FraudDNA Profiles</span>
              </button>
              <button
                onClick={() => {}}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Regulatory Feeds</span>
              </button>
              <button
                onClick={() => onNavigate('flow')}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-amber-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Activity className="w-4 h-4 text-amber-400" />
                <span>System Connection Flow</span>
              </button>
            </div>
          </nav>
        </div>

        {/* User Details */}
        <div className="border-t border-gray-800 pt-4 mt-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center font-bold text-xs select-none">
              RS
            </div>
            <div className="min-w-0 flex-grow">
              <h2 className="text-xs font-bold truncate">Ritika Sharma</h2>
              <p className="text-[10px] text-gray-400 font-medium">Risk Analyst [Ops]</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('flow')}
            className="w-full mt-4 flex items-center justify-center gap-2 py-1.5 border border-gray-800 hover:bg-gray-800 text-gray-400 hover:text-white rounded-lg text-[10px] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Switch Portals
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col min-w-0 h-full overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center flex-shrink-0">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Risk Operations Control Room</h2>
            <p className="text-xs text-gray-500">Monitor and manage suspicious active banking sessions.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Account / Customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 border border-gray-200 bg-gray-50/55 rounded-lg text-xs w-64 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
              />
            </div>
            <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-55 transition-colors relative cursor-pointer">
              <Bell className="w-4.5 h-4.5" />
              <span className="w-2 h-2 bg-red-500 rounded-full absolute top-1.5 right-1.5 border border-white" />
            </button>
          </div>
        </header>

        {/* Inner Grid */}
        <div className="p-6 space-y-6 flex-grow">
          {/* KPI metrics row */}
          <RiskStats accounts={accounts} />

          {/* Charts split row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <RiskDistribution />
            </div>
            <div className="md:col-span-2">
              <RiskTrend />
            </div>
          </div>

          {/* Table & Drawer Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2">
              <HighRiskQueue
                accounts={filteredAccounts}
                selectedAccount={selectedAccount}
                onSelectAccount={setSelectedAccount}
              />
            </div>
            <div className="lg:col-span-1">
              <ProfileDrawer
                selectedAccount={selectedAccount}
                onEscalate={(id) => {
                  onSelectAccount(id);
                  onNavigate('investigation');
                }}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
