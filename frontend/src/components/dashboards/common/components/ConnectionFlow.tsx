"use client";

import React, { useState } from 'react';
import { User, Cpu, AlertOctagon, FileCheck, ArrowRight, Activity, Zap } from 'lucide-react';

interface FlowStep {
  id: number;
  title: string;
  icon: React.ReactNode;
  color: string;
  borderColor: string;
  bgColor: string;
  shadowColor: string;
  bulletPoints: string[];
  description: string;
  dashboardLink: 'ops' | 'investigation' | 'flow' | 'user' | null;
}
interface ConnectionFlowProps {
  onNavigate: (tab: 'ops' | 'investigation' | 'flow' | 'user') => void;
}

export default function ConnectionFlow({ onNavigate }: ConnectionFlowProps) {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps: FlowStep[] = [
    {
      id: 1,
      title: "Customer Performs Actions",
      icon: <User className="w-6 h-6 text-indigo-500 animate-pulse" />,
      color: "text-indigo-500",
      borderColor: "border-indigo-200",
      bgColor: "bg-indigo-50/50",
      shadowColor: "shadow-indigo-100",
      description: "Everyday user activity represents the raw input layer for our ML engine.",
      bulletPoints: [
        "Digital Transactions & Payments",
        "Instant Peer-to-Peer Transfers",
        "Account Detail/Profile Updates",
        "Beneficiary Registrations & Logins"
      ],
      dashboardLink: 'user'
    },
    {
      id: 2,
      title: "FraudDNA AI Engine",
      icon: <Cpu className="w-6 h-6 text-blue-500 animate-spin-slow" />,
      color: "text-blue-500",
      borderColor: "border-blue-200",
      bgColor: "bg-blue-50/50",
      shadowColor: "shadow-blue-100",
      description: "Processes data through behavioral fingerprinting algorithms and SHAP explainers.",
      bulletPoints: [
        "Analyzes raw features (3924+ behavioral signals)",
        "Isolates anomalous paths (Isolation Forest)",
        "Estimates Mule Account probabilities (XGBoost)",
        "Calculates Explainable weights (SHAP values)"
      ],
      dashboardLink: null
    },
    {
      id: 3,
      title: "High Risk Detected & Flagged",
      icon: <AlertOctagon className="w-6 h-6 text-orange-500" />,
      color: "text-orange-500",
      borderColor: "border-orange-200",
      bgColor: "bg-orange-50/50",
      shadowColor: "shadow-orange-100",
      description: "High-risk signals trigger alarms and dispatch profiles directly to operators.",
      bulletPoints: [
        "Account immediately marked suspicious",
        "Pushed to Real-Time Monitoring Queue",
        "SHAP factor explanation loaded for overview",
        "Ops dashboard flags alerting trigger source"
      ],
      dashboardLink: 'ops'
    },
    {
      id: 4,
      title: "Investigation Initiated",
      icon: <FileCheck className="w-6 h-6 text-purple-500" />,
      color: "text-purple-500",
      borderColor: "border-purple-200",
      bgColor: "bg-purple-50/50",
      shadowColor: "shadow-purple-100",
      description: "Detailed investigation workbench is opened, requiring deep forensic review.",
      bulletPoints: [
        "Forensic case generated for investigator",
        "Interactive transaction flow graphed",
        "Similar fraud clusters identified",
        "Gen-AI report and Copilot activated for action"
      ],
      dashboardLink: 'investigation'
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl">
      <div className="text-center mb-10">
        <span className="px-3 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full uppercase tracking-wider">
          System Architecture
        </span>
        <h2 className="text-3xl font-extrabold text-gray-900 mt-2">
          How the Portals are Connected
        </h2>
        <p className="text-sm text-gray-500 mt-2 max-w-xl mx-auto">
          FraudDNA AI transforms raw user transactions into deep-dive forensic investigation files through our continuous machine learning pipeline.
        </p>
      </div>

      {/* Connection Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
        {/* Animated Connection Lines for desktop */}
        <div className="hidden md:block absolute top-[45px] left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-red-200 via-blue-200 via-orange-200 to-purple-200 -z-10">
          <div className="w-full h-full relative overflow-hidden">
            <div className="absolute top-0 bottom-0 left-0 w-20 bg-indigo-500/80 rounded-full blur-[1px] animate-flow-pulse" />
          </div>
        </div>

        {steps.map((step, idx) => (
          <div
            key={step.id}
            onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
            className={`flex flex-col h-full bg-white border ${step.borderColor} rounded-xl p-5 shadow-sm hover:${step.shadowColor} hover:shadow-lg transition-all duration-300 cursor-pointer relative ${activeStep === step.id ? 'ring-2 ring-indigo-500 ring-offset-2 scale-[1.02]' : ''}`}
          >
            {/* Step Badge */}
            <div className="absolute top-3 right-3 text-xs font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
              0{step.id}
            </div>

            {/* Header Icon */}
            <div className={`w-12 h-12 rounded-xl ${step.bgColor} flex items-center justify-center mb-4 border ${step.borderColor}`}>
              {step.icon}
            </div>

            {/* Title */}
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-1.5">
              {step.title}
            </h3>

            {/* Short Desc */}
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              {step.description}
            </p>

            {/* Bullet Points */}
            <ul className="mt-4 space-y-2 flex-grow">
              {step.bulletPoints.map((pt, i) => (
                <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                  <span className="text-indigo-400 mt-1 select-none">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Dashboard Navigation button if applicable */}
            {step.dashboardLink && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (step.dashboardLink) onNavigate(step.dashboardLink);
                }}
                className="mt-5 w-full py-2 px-3 text-xs font-semibold text-white bg-gray-900 rounded-lg hover:bg-indigo-600 transition-colors flex items-center justify-center gap-1.5 shadow-sm group cursor-pointer"
              >
                {step.dashboardLink === 'user' ? 'Go to Customer Sandbox' : 'Go to Dashboard'}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Pipeline Explanation Banner */}
      <div className="mt-12 bg-gradient-to-r from-gray-900 to-indigo-950 text-white rounded-xl p-6 shadow-md relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 flex items-center justify-center">
          <Activity className="w-48 h-48 animate-pulse text-indigo-400" />
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-400" />
              End-to-End Real-Time Threat Signal Loop
            </h4>
            <p className="text-xs text-indigo-200 mt-2 leading-relaxed max-w-2xl">
              Our dual dashboard architecture bridges immediate response and forensic analysis. When an operations specialist locks down a suspicious transaction in the **Risk Operations Portal**, the account's complete digital signature is instantly compiled and routed to the **Investigation & Intelligence Portal** for in-depth clustering, network graph tracing, and filing regulatory compliance reports.
            </p>
          </div>
          <div className="flex justify-end gap-3 flex-wrap">
            <button
              onClick={() => onNavigate('user')}
              className="py-2.5 px-4 bg-indigo-500 hover:bg-indigo-650 rounded-lg text-xs font-semibold shadow-md shadow-indigo-550/20 transition-all hover:scale-[1.02] cursor-pointer"
            >
              Test Customer Sandbox
            </button>
            <button
              onClick={() => onNavigate('ops')}
              className="py-2.5 px-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-xs font-semibold transition-all hover:scale-[1.02] cursor-pointer"
            >
              Inspect Risk Ops
            </button>
            <button
              onClick={() => onNavigate('investigation')}
              className="py-2.5 px-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-xs font-semibold transition-all hover:scale-[1.02] cursor-pointer"
            >
              Open Investigation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
