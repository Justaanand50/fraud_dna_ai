"use client";

import React from 'react';
import { FileText } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface CaseSummaryProps {
  activeAccount: AccountProfile;
  onOpenReport: () => void;
}

export default function CaseSummary({ activeAccount, onOpenReport }: CaseSummaryProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <div className="border-b border-gray-150 pb-3 mb-4 flex justify-between items-start">
        <div>
          <span className="text-[8px] font-bold bg-amber-105 border border-amber-200 text-amber-800 px-2 py-0.5 rounded uppercase tracking-wider">
            Active Case Workbench
          </span>
          <h3 className="text-base font-bold text-gray-900 mt-1.5">
            {activeAccount.customerName}
          </h3>
          <p className="font-mono text-xs text-gray-500 mt-0.5">
            Case ID: INV-2025-{activeAccount.id} | Account: {activeAccount.accountNo}
          </p>
        </div>
        <button
          onClick={onOpenReport}
          className="py-1.5 px-3 border border-amber-300 hover:bg-amber-50 text-amber-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          View Full AI Report
        </button>
      </div>

      {/* Score Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
        <div>
          <span className="text-[9px] font-bold text-gray-400 uppercase">Mule Probability</span>
          <h4 className="text-lg font-black text-amber-655 mt-0.5">{activeAccount.muleProbability}%</h4>
        </div>
        <div>
          <span className="text-[9px] font-bold text-gray-400 uppercase">Behavior Score</span>
          <h4 className="text-lg font-black text-red-500 mt-0.5">{activeAccount.behaviorScore}/100</h4>
        </div>
        <div>
          <span className="text-[9px] font-bold text-gray-400 uppercase">Anomaly Score</span>
          <h4 className="text-lg font-black text-purple-600 mt-0.5">{activeAccount.anomalyScore}/100</h4>
        </div>
        <div>
          <span className="text-[9px] font-bold text-gray-400 uppercase">Current Status</span>
          <h4 className="text-xs font-extrabold text-white mt-1.5 py-0.5 px-2 bg-amber-500 rounded-md inline-block">
            {activeAccount.status}
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs">
        <div className="space-y-2">
          <div className="flex justify-between border-b border-gray-100 pb-1">
            <span className="text-gray-500">Assigned Investigator:</span>
            <span className="font-bold text-gray-800">{activeAccount.assignedTo}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-1">
            <span className="text-gray-500">Trigger Source:</span>
            <span className="font-bold text-gray-800">{activeAccount.sourceOfAlert}</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between border-b border-gray-100 pb-1">
            <span className="text-gray-500">Detected On:</span>
            <span className="font-bold text-gray-800">{activeAccount.detectedOn}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-1">
            <span className="text-gray-500">Linked Cluster:</span>
            <span className="font-bold text-indigo-600">{activeAccount.similarAccounts[0]?.cluster || 'None'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
