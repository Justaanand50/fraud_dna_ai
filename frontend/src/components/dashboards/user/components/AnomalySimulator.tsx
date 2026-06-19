"use client";

import React from 'react';
import { Zap, Moon, Workflow, RotateCcw, AlertOctagon } from 'lucide-react';

interface AnomalySimulatorProps {
  onTriggerAnomaly: (type: 'structuring' | 'outlier' | 'syndicate' | 'reset') => void;
}

export default function AnomalySimulator({ onTriggerAnomaly }: AnomalySimulatorProps) {
  const simulationScenarios = [
    {
      type: 'outlier' as const,
      title: "High-Velocity Outlier Txn",
      desc: "Simulate a ₹3.5L outbound transfer to an unregistered target account in a narrow time window.",
      color: "border-orange-200 hover:border-orange-500 hover:shadow-orange-50/50",
      iconColor: "text-orange-500 bg-orange-50",
      icon: <Zap className="w-4.5 h-4.5" />
    },
    {
      type: 'structuring' as const,
      title: "Midnight Smurfing / Structuring",
      desc: "Simulate multiple multi-source cash inflows followed by rapid redistribution at 3:00 AM.",
      color: "border-red-200 hover:border-red-500 hover:shadow-red-50/50",
      iconColor: "text-red-500 bg-red-50",
      icon: <Moon className="w-4.5 h-4.5" />
    },
    {
      type: 'syndicate' as const,
      title: "Multi-Account Syndicate Loop",
      desc: "Simulate multi-hop routing of small transactions connecting directly to blacklisted syndicates.",
      color: "border-purple-200 hover:border-purple-500 hover:shadow-purple-50/50",
      iconColor: "text-purple-500 bg-purple-50",
      icon: <Workflow className="w-4.5 h-4.5" />
    }
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
      <div>
        <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
          <AlertOctagon className="w-4 h-4 text-red-500 animate-pulse" />
          FraudDNA AI Simulator Panel
        </h3>
        <p className="text-[10px] text-gray-500">
          Simulate threat behaviors on this active account to test the downstream Risk Operations and Investigation Desk feeds in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {simulationScenarios.map((scenario) => (
          <button
            key={scenario.type}
            onClick={() => onTriggerAnomaly(scenario.type)}
            className={`p-4 text-left border rounded-xl bg-white shadow-3xs transition-all hover:shadow-md cursor-pointer flex flex-col justify-between ${scenario.color}`}
          >
            <div>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${scenario.iconColor}`}>
                {scenario.icon}
              </div>
              <h4 className="text-xs font-bold text-gray-900">{scenario.title}</h4>
              <p className="text-[10px] text-gray-500 mt-1 leading-normal">
                {scenario.desc}
              </p>
            </div>
            <span className="text-[9px] font-bold text-slate-400 mt-3 inline-block">Trigger Behavior →</span>
          </button>
        ))}
      </div>

      <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs">
        <span className="text-[10px] text-gray-400 font-medium">
          Tested behavior resets automatically or can be manually cleared.
        </span>
        <button
          onClick={() => onTriggerAnomaly('reset')}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 hover:border-indigo-500 hover:text-indigo-600 rounded-lg font-semibold bg-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Profile Health
        </button>
      </div>
    </div>
  );
}
