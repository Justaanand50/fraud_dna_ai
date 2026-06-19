"use client";

import React from 'react';
import { Eye } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface HighRiskQueueProps {
  accounts: AccountProfile[];
  selectedAccount: AccountProfile;
  onSelectAccount: (account: AccountProfile) => void;
}

export default function HighRiskQueue({ accounts, selectedAccount, onSelectAccount }: HighRiskQueueProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden h-full">
      <div className="px-5 py-4 border-b border-gray-150 flex justify-between items-center bg-gray-50/50">
        <div>
          <h3 className="text-sm font-bold text-gray-800">High Risk Queue</h3>
          <p className="text-[10px] text-gray-500">Immediate operations queue requiring audit actions</p>
        </div>
        <span className="px-2.5 py-1 bg-red-100 border border-red-200 text-red-700 text-[10px] font-bold rounded-lg uppercase tracking-wide">
          Active Alerts: {accounts.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/30 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
              <th className="px-4 py-3">Account No</th>
              <th className="px-4 py-3">Customer Name</th>
              <th className="px-4 py-3">Risk Score</th>
              <th className="px-4 py-3">Mule Prob.</th>
              <th className="px-4 py-3">Risk Level</th>
              <th className="px-4 py-3">Trigger Source</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {accounts.map((acc) => (
              <tr
                key={acc.id}
                onClick={() => onSelectAccount(acc)}
                className={`hover:bg-gray-50/80 cursor-pointer text-xs transition-colors ${selectedAccount.id === acc.id ? 'bg-red-50/40 border-l-2 border-red-500' : ''}`}
              >
                <td className="px-4 py-3.5 font-mono text-gray-600">{acc.accountNo}</td>
                <td className="px-4 py-3.5 font-semibold text-gray-900">{acc.customerName}</td>
                <td className="px-4 py-3.5">
                  <span className={`font-black ${acc.riskScore >= 80 ? 'text-red-600' : 'text-amber-500'}`}>
                    {acc.riskScore}
                  </span>
                  <span className="text-[10px] text-gray-400">/100</span>
                </td>
                <td className="px-4 py-3.5 font-bold text-gray-750">{acc.muleProbability}%</td>
                <td className="px-4 py-3.5">
                  <span className={`px-2 py-0.5 text-[9px] font-bold rounded-md ${
                    acc.riskLevel === 'High' ? 'bg-red-50 border border-red-200 text-red-700' : 'bg-amber-50 border border-amber-200 text-amber-700'
                  }`}>
                    {acc.riskLevel}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-gray-500 max-w-[130px] truncate">{acc.alertSource}</td>
                <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => onSelectAccount(acc)}
                    className="p-1 border border-gray-200 hover:border-red-500 hover:text-red-500 bg-white rounded-md transition-colors"
                    title="Inspect Profile"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
