"use client";

import React, { useState, useEffect } from 'react';
import { Bot, Send } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface CopilotChatProps {
  activeAccount: AccountProfile;
}

export default function CopilotChat({ activeAccount }: CopilotChatProps) {
  // Chatbot Copilot State
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([]);
  const [customQuery, setCustomQuery] = useState('');

  // Reset chatbot context whenever active account changes
  useEffect(() => {
    setMessages([
      { 
        sender: 'bot', 
        text: `Context loaded: Case review of ${activeAccount.customerName} (${activeAccount.accountNo}). I have processed behavioral parameters and SHAP values. How can I help Arjun today?` 
      }
    ]);
  }, [activeAccount]);

  const handleQuerySelect = (queryText: string) => {
    // Add user query
    setMessages(prev => [...prev, { sender: 'user', text: queryText }]);

    // Find predefined answer or fallback
    setTimeout(() => {
      const matchedQA = activeAccount.copilotQA.find(q => q.query.toLowerCase() === queryText.toLowerCase());
      const answer = matchedQA
        ? matchedQA.answer
        : `Analyzing account metrics for ${activeAccount.customerName}... The Isolation Forest engine flags a high density deviation of ${activeAccount.anomalyScore}/100 and XGBoost predicts a ${activeAccount.muleProbability}% digital mule probability. Check the Transaction Flow visualization for details.`;

      setMessages(prev => [...prev, { sender: 'bot', text: answer }]);
    }, 600);
  };

  const handleSendCustom = () => {
    if (!customQuery.trim()) return;
    const text = customQuery;
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setCustomQuery('');

    setTimeout(() => {
      let answer = `I've analyzed your request: "${text}". Running in Sandbox mode. Behavioral signature scans show risk correlation of ${activeAccount.riskScore}% in Cluster ${activeAccount.similarAccounts[0]?.cluster || 'C-17'}. Recommended action is to freeze the account.`;

      const lowQuery = text.toLowerCase();
      if (lowQuery.includes('why') || lowQuery.includes('flag')) {
        answer = activeAccount.copilotQA.find(q => q.query.toLowerCase().includes('why'))?.answer || answer;
      } else if (lowQuery.includes('similar') || lowQuery.includes('cluster')) {
        answer = activeAccount.copilotQA.find(q => q.query.toLowerCase().includes('similar'))?.answer || answer;
      } else if (lowQuery.includes('score') || lowQuery.includes('fraud')) {
        answer = activeAccount.copilotQA.find(q => q.query.toLowerCase().includes('score'))?.answer || answer;
      } else if (lowQuery.includes('summarize') || lowQuery.includes('findings')) {
        answer = activeAccount.copilotQA.find(q => q.query.toLowerCase().includes('findings'))?.answer || answer;
      }

      setMessages(prev => [...prev, { sender: 'bot', text: answer }]);
    }, 700);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden flex flex-col h-[400px]">
      {/* Chat Header */}
      <div className="px-4 py-3 border-b border-gray-150 bg-gray-900 text-white flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-amber-400" />
          <div>
            <h3 className="text-xs font-extrabold tracking-wide uppercase">Investigation Copilot</h3>
            <span className="text-[8px] text-amber-400 leading-none block font-bold">Gen AI Workbench</span>
          </div>
        </div>
        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
      </div>

      {/* Messages Display */}
      <div className="p-4 flex-grow overflow-y-auto space-y-3 scrollbar-thin">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-amber-500 text-black font-semibold rounded-tr-none'
                : 'bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Sample Queries / Quick Actions */}
      <div className="px-4 py-2 border-t border-gray-100 bg-gray-50/70 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
        {activeAccount.copilotQA.map((qa, i) => (
          <button
            key={i}
            onClick={() => handleQuerySelect(qa.query)}
            className="px-2.5 py-1 bg-white border border-gray-200 hover:border-amber-400 hover:text-amber-700 rounded-full text-[9px] font-semibold text-gray-650 transition-colors shadow-2xs cursor-pointer"
          >
            {qa.query}
          </button>
        ))}
      </div>

      {/* Chat Input */}
      <div className="p-3 border-t border-gray-150 bg-white flex gap-2">
        <input
          type="text"
          placeholder="Ask Copilot a question..."
          value={customQuery}
          onChange={(e) => setCustomQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendCustom()}
          className="flex-grow px-3 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
        />
        <button
          onClick={handleSendCustom}
          className="p-1.5 bg-gray-900 text-white rounded-lg hover:bg-amber-500 hover:text-black transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
