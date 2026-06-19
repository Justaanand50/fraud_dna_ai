"use client";

import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { mockRiskDistribution } from '../../common/mockData';

export default function RiskDistribution() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-sm font-bold text-gray-800">Risk Distribution</h3>
        <p className="text-[10px] text-gray-500">Breakdown of total account risk states</p>
      </div>

      <div className="h-48 my-3 flex items-center justify-center relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={mockRiskDistribution}
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {mockRiskDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
          </PieChart>
        </ResponsiveContainer>
        {/* Total indicators inside donut */}
        <div className="absolute text-center">
          <span className="text-lg font-black text-gray-900 block leading-none">1,25,430</span>
          <span className="text-[9px] text-gray-400 uppercase font-semibold">Total Accounts</span>
        </div>
      </div>

      {/* Legend List */}
      <div className="space-y-1.5 mt-auto">
        {mockRiskDistribution.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-gray-600 font-medium">{entry.name}</span>
            </div>
            <span className="font-extrabold text-gray-900">{entry.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
