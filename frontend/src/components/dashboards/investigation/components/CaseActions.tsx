"use client";

import React from 'react';
import { Lock, Skull, Share2, UserCheck, FileCheck } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface CaseActionsProps {
  activeAccount: AccountProfile;
  onAction: (actionType: 'freeze' | 'block' | 'escalate' | 'kyc') => void;
  onOpenReport: () => void;
}

export default function CaseActions({ activeAccount, onAction, onOpenReport }: CaseActionsProps) {
  const isFrozen = activeAccount.status === 'Closed';
  const isEscalated = activeAccount.status === 'Escalated';

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-3 border-b border-gray-100 pb-2">
        Case Actions
      </h3>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <button
          onClick={() => onAction('freeze')}
          disabled={isFrozen}
          className={`flex items-center gap-2 p-2 border font-bold rounded-lg transition-colors justify-center cursor-pointer ${
            isFrozen 
              ? 'bg-red-50 border-red-200 text-red-400 cursor-not-allowed' 
              : 'border-red-200 hover:bg-red-50 text-red-750'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          {isFrozen ? "Account Frozen" : "Freeze Account"}
        </button>

        <button
          onClick={() => onAction('block')}
          className="flex items-center gap-2 p-2 border border-red-200 hover:bg-red-50 text-red-700 font-bold rounded-lg transition-colors justify-center cursor-pointer"
        >
          <Skull className="w-3.5 h-3.5" />
          Block Outward
        </button>

        <button
          onClick={() => onAction('escalate')}
          disabled={isEscalated}
          className={`flex items-center gap-2 p-2 border font-bold rounded-lg transition-colors justify-center cursor-pointer ${
            isEscalated 
              ? 'bg-amber-50 border-amber-250 text-amber-550 cursor-not-allowed' 
              : 'border-amber-200 hover:bg-amber-50 text-amber-800'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          {isEscalated ? "Escalated" : "Escalate Case"}
        </button>

        <button
          onClick={() => onAction('kyc')}
          className="flex items-center gap-2 p-2 border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold rounded-lg transition-colors justify-center cursor-pointer"
        >
          <UserCheck className="w-3.5 h-3.5" />
          Request KYC
        </button>
      </div>

      <button
        onClick={onOpenReport}
        className="w-full mt-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors shadow flex items-center justify-center gap-2 cursor-pointer"
      >
        <FileCheck className="w-4 h-4" />
        Compile PDF Investigation Report
      </button>
    </div>
  );
}
