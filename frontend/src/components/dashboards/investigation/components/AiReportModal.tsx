"use client";

import React from 'react';
import { FileCheck, X, AlertOctagon, Download } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface AiReportModalProps {
  activeAccount: AccountProfile;
  onClose: () => void;
}

export default function AiReportModal({ activeAccount, onClose }: AiReportModalProps) {
  const sources = activeAccount.transactionFlow.nodes.filter(n => n.type === 'source');
  const similarCluster = activeAccount.similarAccounts[0]?.cluster || 'C-17';

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden flex flex-col h-[90vh] border border-gray-100 max-h-[750px]">
        {/* Header */}
        <div className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <FileCheck className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider">AI Investigation Report Dossier</h2>
              <p className="text-[10px] text-gray-400 font-medium">Generated via Gemini 3.5 Flash for Compliance Audit</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Document Body */}
        <div className="p-8 flex-grow overflow-y-auto space-y-6 text-xs text-gray-700 border-b border-gray-100 font-sans leading-relaxed">
          {/* Header Box */}
          <div className="border border-gray-300 p-4 rounded-lg bg-gray-50 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-black text-gray-900 uppercase">FraudDNA intelligence report</h3>
              <span className="font-mono text-[9px] text-gray-400 block mt-1">DOC-REF: FRAUD-DNA-2025-{activeAccount.id}</span>
            </div>
            <div className="text-right">
              <span className="text-[9px] text-gray-400 block">GENERATED DATE</span>
              <span className="font-bold text-gray-900 block">June 18, 2026</span>
            </div>
          </div>

          {/* Case Metadata */}
          <div className="grid grid-cols-2 gap-4 border-b border-gray-200 pb-4">
            <div>
              <h4 className="font-bold text-gray-900 uppercase text-[9px] mb-1 tracking-wide">Suspect Profile</h4>
              <table className="w-full">
                <tbody>
                  <tr>
                    <td className="text-gray-400 py-0.5">Name:</td>
                    <td className="font-bold text-gray-800 py-0.5">{activeAccount.customerName}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-400 py-0.5">Account No:</td>
                    <td className="font-bold text-gray-800 py-0.5">{activeAccount.accountNo}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-400 py-0.5">Est. Role:</td>
                    <td className="font-bold text-red-650 py-0.5">Digital Mule Profile</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 uppercase text-[9px] mb-1 tracking-wide">Threat Scores</h4>
              <table className="w-full">
                <tbody>
                  <tr>
                    <td className="text-gray-400 py-0.5">XGBoost Risk Score:</td>
                    <td className="font-bold text-gray-800 py-0.5">{activeAccount.riskScore}/100</td>
                  </tr>
                  <tr>
                    <td className="text-gray-400 py-0.5">Mule Probability:</td>
                    <td className="font-bold text-gray-800 py-0.5">{activeAccount.muleProbability}%</td>
                  </tr>
                  <tr>
                    <td className="text-gray-400 py-0.5">Anomaly Index:</td>
                    <td className="font-bold text-gray-800 py-0.5">{activeAccount.anomalyScore}/100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Behavior Analysis */}
          <div className="space-y-2">
            <h4 className="font-bold text-gray-900 uppercase text-[10px] tracking-wide border-b border-gray-100 pb-1">
              1. Behavior & Anomaly Assessment Summary
            </h4>
            <p className="text-gray-650 italic">
              "{activeAccount.behaviorSummary}"
            </p>
            <p className="text-gray-650">
              {activeAccount.anomalySummary}
            </p>
          </div>

          {/* Evidence Flow */}
          <div className="space-y-2">
            <h4 className="font-bold text-gray-900 uppercase text-[10px] tracking-wide border-b border-gray-100 pb-1">
              2. Evidence Analysis & Transaction Tracing
            </h4>
            <p className="text-gray-650">
              Audit logs reveal layered transactions. Initial deposits entered the account from source channels, then were immediately drained to secondary target accounts in Cluster{" "}
              <span className="font-bold text-indigo-650">
                {similarCluster}
              </span>{" "}
              within a narrow time velocity window. This confirms classic digital mule layering practices.
            </p>
          </div>

          {/* Recommended Actions */}
          <div className="space-y-2 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <h4 className="font-extrabold text-red-800 uppercase text-[10px] tracking-wide flex items-center gap-1">
              <AlertOctagon className="w-4 h-4 text-red-600" />
              3. Recommended Investigative Actions
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-gray-705 mt-2">
              {activeAccount.recommendedActions.map((action, i) => (
                <li key={i} className="font-semibold">{action}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="bg-gray-55 border-t border-gray-150 px-6 py-4 flex justify-between items-center flex-shrink-0">
          <span className="text-[10px] text-gray-400 italic">
            Report generated automatically by FraudDNA AI Agent Suite.
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              Close Dossier
            </button>
            <button
              onClick={() => alert('Dossier downloaded successfully (Mock).')}
              className="px-4 py-2 bg-gray-900 hover:bg-gray-850 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
