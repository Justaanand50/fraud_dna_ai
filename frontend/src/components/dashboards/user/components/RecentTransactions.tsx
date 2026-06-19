"use client";

import React from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Transaction } from '../../common/mockData';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col h-[380px]">
      <div className="px-5 py-4 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-gray-800">Recent Transactions</h3>
          <p className="text-[10px] text-gray-500">Live feed of account credits and debits</p>
        </div>
        <span className="bg-slate-100 text-slate-700 text-[9px] px-2 py-0.5 rounded-full font-bold">
          {transactions.length} total
        </span>
      </div>

      <div className="flex-grow overflow-y-auto divide-y divide-gray-100 scrollbar-thin">
        {transactions.length > 0 ? (
          transactions.map((txn) => {
            const isInflow = txn.type === 'inflow';
            return (
              <div key={txn.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50/50 transition-colors text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                    isInflow 
                      ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
                      : 'bg-red-50 border-red-100 text-red-500'
                  }`}>
                    {isInflow ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <span className="font-semibold text-gray-900 block truncate">{txn.name}</span>
                    <span className="text-[9px] text-gray-400 block mt-0.5">{txn.date}</span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className={`font-black ${isInflow ? 'text-emerald-600' : 'text-gray-900'}`}>
                    {txn.amount}
                  </span>
                  <span className="text-[9px] bg-slate-100 text-slate-500 border border-slate-200/50 px-1.5 py-0.5 rounded-md block w-max ml-auto mt-0.5">
                    {txn.category}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="h-full flex items-center justify-center text-xs text-gray-400 italic">
            No transactions found.
          </div>
        )}
      </div>
    </div>
  );
}
