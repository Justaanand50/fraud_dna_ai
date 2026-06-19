"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface ProfileDrawerProps {
  selectedAccount: AccountProfile;
  onEscalate: (accountId: string) => void;
}

export default function ProfileDrawer({ selectedAccount, onEscalate }: ProfileDrawerProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-md flex flex-col gap-4 relative h-full">
      <div className="border-b border-gray-150 pb-3 flex justify-between items-start">
        <div>
          <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-[8px] font-bold rounded-md uppercase tracking-wider block w-max mb-1">
            FraudDNA Profile Engine
          </span>
          <h3 className="text-sm font-bold text-gray-900">{selectedAccount.customerName}</h3>
          <span className="font-mono text-[10px] text-gray-400">{selectedAccount.accountNo}</span>
        </div>
        <div className="text-right">
          <div className="text-xl font-black text-red-650 leading-none">{selectedAccount.riskScore}</div>
          <span className="text-[8px] uppercase font-bold text-gray-450">Risk Score</span>
        </div>
      </div>

      {/* Behavior Fingerprint */}
      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
        <h4 className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1.5 mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          1. Behavior DNA Fingerprint
        </h4>
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-500">Behavior Score</span>
          <span className="font-bold text-red-600">{selectedAccount.behaviorScore}/100</span>
        </div>
        <p className="text-[10px] text-gray-600 mt-1.5 leading-relaxed bg-white/70 p-2 rounded border border-gray-100 italic">
          "{selectedAccount.behaviorSummary}"
        </p>
      </div>

      {/* Anomaly Detection */}
      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
        <h4 className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1.5 mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          2. Anomaly DNA (Isolation Forest)
        </h4>
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-500">Anomaly Index Score</span>
          <span className="font-bold text-amber-600">{selectedAccount.anomalyScore}/100</span>
        </div>
        <p className="text-[10px] text-gray-600 mt-1.5 leading-relaxed bg-white/70 p-2 rounded border border-gray-100">
          {selectedAccount.anomalySummary}
        </p>
      </div>

      {/* XGBoost Risk Score & Mule Account Probability */}
      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
        <h4 className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1.5 mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          3. Risk DNA (XGBoost Prediction)
        </h4>
        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-500">Mule Probability</span>
            <span className="font-extrabold text-blue-600">{selectedAccount.muleProbability}%</span>
          </div>
          <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full transition-all duration-500" style={{ width: `${selectedAccount.muleProbability}%` }} />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-auto pt-2 space-y-2">
        <button
          onClick={() => onEscalate(selectedAccount.id)}
          className="w-full py-2.5 px-4 bg-gray-900 text-white rounded-lg text-xs font-bold shadow-md hover:bg-indigo-600 transition-colors flex items-center justify-center gap-1.5 group cursor-pointer"
        >
          Escalate to Investigation Workbench
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
        <div className="text-center">
          <span className="text-[9px] text-gray-400 italic">
            Assigned Analyst: {selectedAccount.assignedTo === 'None' ? 'Unassigned' : selectedAccount.assignedTo}
          </span>
        </div>
      </div>
    </div>
  );
}
