"use client";

import React from 'react';
import { CreditCard, ShieldCheck, ShieldAlert, Coins } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface AccountOverviewProps {
  account: AccountProfile;
}

export default function AccountOverview({ account }: AccountOverviewProps) {
  const isRestricted = account.status === 'Closed' || account.status === 'Escalated';
  const isReview = account.status === 'Under Review' || account.status === 'In Progress';

  return (
    <div className="space-y-6">
      {/* Visual Premium Credit Card */}
      <div className="relative h-48 w-full bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 rounded-2xl p-6 text-white shadow-xl overflow-hidden border border-white/10 group hover:shadow-indigo-500/10 transition-all duration-500">
        {/* Glow effect */}
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />

        <div className="h-full flex flex-col justify-between relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest block">
                FraudDNA Premium Debit
              </span>
              <h3 className="text-sm font-extrabold tracking-wide mt-0.5">
                FraudDNA Bank
              </h3>
            </div>
            <div className="w-10 h-7 bg-white/10 rounded-md backdrop-blur-xs flex items-center justify-center border border-white/10">
              <span className="text-[8px] font-black italic tracking-tighter">FD</span>
            </div>
          </div>

          <div className="my-2">
            <span className="text-[9px] text-slate-400 block">Available Balance</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-black text-white">{account.availableBalance}</span>
            </div>
          </div>

          <div className="flex justify-between items-end border-t border-white/10 pt-3">
            <div>
              <span className="text-[8px] text-slate-400 uppercase tracking-wider block">Card Holder</span>
              <span className="text-xs font-bold tracking-wide">{account.customerName}</span>
            </div>
            <div className="text-right">
              <span className="text-[8px] text-slate-400 uppercase tracking-wider block">Account No</span>
              <span className="font-mono text-xs tracking-wider font-semibold">{account.accountNo}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Security Status Badge */}
      <div className={`p-4 rounded-xl border flex gap-3 shadow-2xs transition-colors duration-300 ${
        isRestricted 
          ? 'bg-red-50/80 border-red-200 text-red-800' 
          : isReview 
            ? 'bg-amber-50/80 border-amber-200 text-amber-800' 
            : 'bg-emerald-50/80 border-emerald-200 text-emerald-800'
      }`}>
        <div className="mt-0.5 flex-shrink-0">
          {isRestricted ? (
            <ShieldAlert className="w-5 h-5 text-red-650 animate-bounce" />
          ) : isReview ? (
            <ShieldAlert className="w-5 h-5 text-amber-600 animate-pulse" />
          ) : (
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          )}
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wide">
            {isRestricted 
              ? 'Account Suspended' 
              : isReview 
                ? 'Account Under Review' 
                : 'Security Status Normal'}
          </h4>
          <p className="text-[10px] opacity-90 mt-1 leading-relaxed">
            {isRestricted 
              ? 'Our automated ML engine has restricted outward payments. Please contact customer service immediately to resolve this security block.' 
              : isReview 
                ? 'System behavior flags detected. Transaction velocities and volumes are currently monitored under heightened review.' 
                : 'Behavior signature matches your baseline pattern. All systems online and protected by active AI threat detection.'}
          </p>
        </div>
      </div>
    </div>
  );
}
