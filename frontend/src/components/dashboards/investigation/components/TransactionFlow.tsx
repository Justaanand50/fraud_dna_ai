"use client";

import React from 'react';
import { AccountProfile } from '../../common/mockData';

interface TransactionFlowProps {
  activeAccount: AccountProfile;
}

export default function TransactionFlow({ activeAccount }: TransactionFlowProps) {
  const sources = activeAccount.transactionFlow.nodes.filter(n => n.type === 'source');
  const destinations = activeAccount.transactionFlow.nodes.filter(n => n.type === 'destination');

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">Transaction Flow</h3>
        <p className="text-[9px] text-gray-400">Pulsing arrows indicate money transfer routes</p>
      </div>

      {/* Flow Visualization */}
      <div className="h-48 flex items-center justify-center relative bg-gray-50 rounded-xl mt-4 border border-gray-100 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 320 200">
          {/* Definitions for arrow markers */}
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
            </marker>
            <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
            </marker>
          </defs>

          {/* Connection Lines */}
          {/* Src 1 to Target */}
          <line x1="50" y1="50" x2="160" y2="100" stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" className="animate-flow-dash" markerEnd="url(#arrow)" />
          {/* Src 2 to Target */}
          <line x1="50" y1="150" x2="160" y2="100" stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" className="animate-flow-dash" markerEnd="url(#arrow)" />
          {/* Target to Dst 1 */}
          <line x1="160" y1="100" x2="270" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,4" className="animate-flow-dash-reverse" markerEnd="url(#arrow-red)" />
          {/* Target to Dst 2 */}
          <line x1="160" y1="100" x2="270" y2="150" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,4" className="animate-flow-dash-reverse" markerEnd="url(#arrow-red)" />

          {/* Source Nodes */}
          <circle cx="50" cy="50" r="14" fill="#d1fae5" stroke="#10b981" strokeWidth="1.5" />
          <text x="50" y="52" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#065f46">SRC1</text>

          <circle cx="50" cy="150" r="14" fill="#d1fae5" stroke="#10b981" strokeWidth="1.5" />
          <text x="50" y="152" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#065f46">SRC2</text>

          {/* Target Node */}
          <circle cx="160" cy="100" r="22" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" className="animate-pulse" />
          <text x="160" y="102" textAnchor="middle" fontSize="8" fontWeight="black" fill="#991b1b">TARGET</text>

          {/* Destination Nodes */}
          <circle cx="270" cy="50" r="14" fill="#ffedd5" stroke="#f97316" strokeWidth="1.5" />
          <text x="270" y="52" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#7c2d12">DST1</text>

          <circle cx="270" cy="150" r="14" fill="#ffedd5" stroke="#f97316" strokeWidth="1.5" />
          <text x="270" y="152" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#7c2d12">DST2</text>
        </svg>

        {/* Miniature overlays */}
        <div className="absolute top-2 left-2 text-[7px] text-emerald-700 bg-emerald-50 px-1 border border-emerald-100 rounded">
          Inflows: {sources.length}
        </div>
        <div className="absolute top-2 right-2 text-[7px] text-orange-700 bg-orange-50 px-1 border border-orange-100 rounded">
          Outflows: {destinations.length}
        </div>
      </div>
    </div>
  );
}
