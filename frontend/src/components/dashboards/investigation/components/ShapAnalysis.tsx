"use client";

import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { SHAPFactor } from '../../common/mockData';

interface ShapAnalysisProps {
  shapFactors: SHAPFactor[];
}

export default function ShapAnalysis({ shapFactors }: ShapAnalysisProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">Top Risk Factors (SHAP Analysis)</h3>
        <p className="text-[9px] text-gray-405 text-gray-400">Feature contributions to the overall risk prediction</p>
      </div>

      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={shapFactors}
            layout="vertical"
            margin={{ top: 0, right: 10, left: 35, bottom: 0 }}
          >
            <XAxis type="number" domain={[0, 0.25]} tick={{ fontSize: 8, fill: '#9ca3af' }} />
            <YAxis
              type="category"
              dataKey="factor"
              tick={{ fontSize: 8, fill: '#4b5563', width: 60 }}
              width={60}
            />
            <Tooltip formatter={(value) => `${Number(value).toFixed(2)} Impact`} />
            <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
              {shapFactors.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="#64748b" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
