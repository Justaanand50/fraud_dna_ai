"use client";

import React from 'react';
import { Users, TrendingUp, AlertTriangle, Percent, Bell } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface RiskStatsProps {
  accounts: AccountProfile[];
}

export default function RiskStats({ accounts }: RiskStatsProps) {
  const highRiskCount = accounts.filter(a => a.riskLevel === 'High').length;
  const avgMuleProb = (accounts.reduce((acc, curr) => acc + curr.muleProbability, 0) / accounts.length).toFixed(1);

  const stats = [
    { 
      label: "Total Monitored", 
      val: "1,25,430", 
      delta: "+12.5%", 
      color: "text-emerald-600 bg-emerald-50", 
      icon: <Users className="w-4 h-4 text-emerald-600" /> 
    },
    { 
      label: "Suspicious Txns", 
      val: "12,842", 
      delta: "+18.7%", 
      color: "text-blue-600 bg-blue-50", 
      icon: <TrendingUp className="w-4 h-4 text-blue-600" /> 
    },
    { 
      label: "High Risk Accounts", 
      val: highRiskCount.toString(), 
      delta: `+${((highRiskCount / accounts.length) * 100).toFixed(1)}% ratio`, 
      color: "text-red-600 bg-red-50", 
      icon: <AlertTriangle className="w-4 h-4 text-red-600" /> 
    },
    { 
      label: "Mule Prob. (Avg)", 
      val: `${avgMuleProb}%`, 
      delta: "+2.4%", 
      color: "text-amber-600 bg-amber-50", 
      icon: <Percent className="w-4 h-4 text-amber-600" /> 
    },
    { 
      label: "Total Alerts Flagged", 
      val: "8,523", 
      delta: "+10.2%", 
      color: "text-red-600 bg-red-50", 
      icon: <Bell className="w-4 h-4 text-red-600" /> 
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{stat.label}</span>
            <div className={`p-1.5 rounded-lg ${stat.color}`}>{stat.icon}</div>
          </div>
          <div className="mt-2.5">
            <h3 className="text-xl font-black text-gray-900">{stat.val}</h3>
            <span className={`text-[10px] font-bold mt-0.5 inline-block ${stat.delta.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
              {stat.delta}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
