"use client";

import React from 'react';
import { User, ShieldAlert, BadgeInfo } from 'lucide-react';
import AccountOverview from './components/AccountOverview';
import TransactionForm from './components/TransactionForm';
import RecentTransactions from './components/RecentTransactions';
import AnomalySimulator from './components/AnomalySimulator';
import { AccountProfile } from '../common/mockData';

interface UserDashboardProps {
  account: AccountProfile;
  onTransfer: (name: string, amount: number, category: string) => void;
  onTriggerAnomaly: (type: 'structuring' | 'outlier' | 'syndicate' | 'reset') => void;
}

export default function UserDashboard({ account, onTransfer, onTriggerAnomaly }: UserDashboardProps) {
  return (
    <div className="bg-gray-50 text-gray-800 h-full w-full overflow-y-auto font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-250 px-6 py-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <div className="bg-indigo-100 text-indigo-700 p-1 rounded-lg">
              <User className="w-5 h-5" />
            </div>
            Customer Banking Sandbox
          </h2>
          <p className="text-xs text-gray-500">
            Simulate everyday banking portal actions as customer <strong>{account.customerName}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {account.status === 'Closed' && (
            <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2.5 py-1 rounded-lg text-[10px] font-bold text-red-750">
              <ShieldAlert className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              Debit Operations Blocked
            </div>
          )}
          <div className="bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-600">
            Sandbox Environment
          </div>
        </div>
      </header>

      {/* Main Sandbox Grid */}
      <div className="p-6 space-y-6 max-w-6xl mx-auto">
        {/* Simulator at top */}
        <AnomalySimulator onTriggerAnomaly={onTriggerAnomaly} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: Card & Form */}
          <div className="lg:col-span-1 space-y-6">
            <AccountOverview account={account} />
            <TransactionForm account={account} onTransfer={onTransfer} />
          </div>

          {/* Right Column: Transactions & Details */}
          <div className="lg:col-span-2 space-y-6">
            <RecentTransactions transactions={account.recentTransactions} />

            {/* Simulated Mobile app overlay or Security guidelines */}
            <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-xl p-5 border border-white/10 shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 flex items-center justify-center pointer-events-none">
                <BadgeInfo className="w-32 h-32 text-indigo-400" />
              </div>
              <div className="relative z-10 space-y-2.5 max-w-xl">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  How Sandbox Simulation Interacts
                </h4>
                <p className="text-[11px] text-indigo-150 leading-relaxed">
                  Every debit transfer you execute in the form above calculates real-time transaction speeds. If you trigger an **anomaly scenario** from the simulator above, our mock machine learning pipeline automatically recalculates behavioral signals. Switching to the **Risk Operations Portal** or **Investigation Desk** will let you inspect this account's ML fingerprints.
                </p>
                <div className="text-[10px] text-indigo-200/70 italic">
                  Note: Any action taken by analysts (e.g. Freezing Account) immediately affects the balance access in this sandbox.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
