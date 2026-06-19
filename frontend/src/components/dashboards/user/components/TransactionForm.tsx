"use client";

import React, { useState } from 'react';
import { Send, Lock, Landmark, Check } from 'lucide-react';
import { AccountProfile } from '../../common/mockData';

interface TransactionFormProps {
  account: AccountProfile;
  onTransfer: (name: string, amount: number, category: string) => void;
}

export const mockBeneficiaries = [
  { id: 'b1', name: 'John Doe', acc: 'XXXX-9898-1122', bank: 'HDFC Bank' },
  { id: 'b2', name: 'Samantha Smith', acc: 'XXXX-4433-2211', bank: 'ICICI Bank' },
  { id: 'b3', name: 'Electricity Board', acc: 'XXXX-0011-8899', bank: 'SBI' },
  { id: 'b4', name: 'Zomato India Ltd', acc: 'XXXX-8787-9911', bank: 'Yes Bank' }
];

export default function TransactionForm({ account, onTransfer }: TransactionFormProps) {
  const [recipientId, setRecipientId] = useState(mockBeneficiaries[0].id);
  const [customRecipient, setCustomRecipient] = useState('');
  const [useCustom, setUseCustom] = useState(false);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Transfer');
  const [showSuccess, setShowSuccess] = useState(false);

  const isRestricted = account.status === 'Closed' || account.status === 'Escalated';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRestricted || !amount || isNaN(Number(amount)) || Number(amount) <= 0) return;

    const recipientName = useCustom
      ? customRecipient || 'Unknown Recipient'
      : mockBeneficiaries.find(b => b.id === recipientId)?.name || 'Unknown Recipient';

    onTransfer(recipientName, Number(amount), category);
    setAmount('');
    setCustomRecipient('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <div className="border-b border-gray-100 pb-3 mb-4 flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-gray-800">Quick Fund Transfer</h3>
          <p className="text-[10px] text-gray-500">Initiate domestic electronic transfers instantly</p>
        </div>
        <Landmark className="w-4 h-4 text-slate-400" />
      </div>

      {isRestricted ? (
        <div className="py-6 text-center bg-red-50/50 border border-dashed border-red-200 rounded-xl">
          <Lock className="w-8 h-8 text-red-500 mx-auto animate-pulse" />
          <h4 className="text-xs font-bold text-red-800 mt-2">Transactions Restricted</h4>
          <p className="text-[10px] text-red-650 max-w-xs mx-auto mt-1 leading-normal">
            Outward transactions have been locked on this account due to suspicious layering activity flagged by FraudDNA Core ML.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Recipient Selector */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="font-semibold text-gray-700">Choose Recipient</label>
              <button
                type="button"
                onClick={() => setUseCustom(!useCustom)}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
              >
                {useCustom ? "Select Saved Beneficiary" : "Enter New Account"}
              </button>
            </div>

            {useCustom ? (
              <input
                type="text"
                placeholder="Enter Recipient Name or Account No"
                value={customRecipient}
                onChange={(e) => setCustomRecipient(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            ) : (
              <select
                value={recipientId}
                onChange={(e) => setRecipientId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
              >
                {mockBeneficiaries.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.bank} - {b.acc})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Amount and Category Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1.5">Amount (INR)</label>
              <input
                type="number"
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
              >
                <option value="Transfer">Transfer</option>
                <option value="Shopping">Shopping</option>
                <option value="Food & Dining">Food & Dining</option>
                <option value="Bills">Bills</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>

          {/* Speed Selection */}
          <div>
            <label className="block font-semibold text-gray-700 mb-1.5">Transfer Speed</label>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 p-2 border border-indigo-150 bg-indigo-50/20 rounded-lg">
                <input type="radio" id="instant" name="speed" defaultChecked className="text-indigo-600" />
                <label htmlFor="instant" className="font-medium text-[11px]">Instant P2P (IMPS)</label>
              </div>
              <div className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg opacity-60">
                <input type="radio" id="standard" name="speed" disabled className="text-indigo-650" />
                <label htmlFor="standard" className="font-medium text-[11px]">Standard (NEFT)</label>
              </div>
            </div>
          </div>

          {/* Submit / Success Display */}
          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-gray-900 text-white rounded-lg font-bold shadow-md hover:bg-indigo-600 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Send Money
          </button>

          {showSuccess && (
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold rounded-lg text-center flex items-center justify-center gap-2 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-600" />
              Transfer successful!
            </div>
          )}
        </form>
      )}
    </div>
  );
}
