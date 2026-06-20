import React, { useState, lazy, Suspense } from 'react';

const ConnectionFlow = lazy(() => import('./components/ConnectionFlow'));
const RiskOpsDashboard = lazy(() => import('../risk-ops/RiskOpsDashboard'));
const InvestigationDashboard = lazy(() => import('../investigation/InvestigationDashboard'));
const UserDashboard = lazy(() => import('../user/UserDashboard'));
import { Activity, ShieldAlert, Bot, User } from 'lucide-react';
import { mockAccounts, AccountProfile, Transaction } from './mockData';

export default function DashboardHub() {
  const [accounts, setAccounts] = useState<AccountProfile[]>(mockAccounts);
  const [activePortal, setActivePortal] = useState<'flow' | 'user' | 'ops' | 'investigation'>('flow');
  const [escalatedAccountId, setEscalatedAccountId] = useState<string | null>(null);

  // Active profiles in the respective portals
  const [selectedUserAccountId, setSelectedUserAccountId] = useState<string>("A123");
  const [selectedRiskOpsAccountId, setSelectedRiskOpsAccountId] = useState<string>("A123");
  const [selectedInvestigationAccountId, setSelectedInvestigationAccountId] = useState<string>("A123");

  const currentUserAccount = accounts.find(a => a.id === selectedUserAccountId) || accounts[0];
  const currentRiskOpsAccount = accounts.find(a => a.id === selectedRiskOpsAccountId) || accounts[0];
  const currentInvestigationAccount = accounts.find(a => a.id === selectedInvestigationAccountId) || accounts[0];

  const handleSelectAccount = (id: string) => {
    setEscalatedAccountId(id);
    setSelectedInvestigationAccountId(id);
  };

  const handleNavigate = (portal: 'flow' | 'user' | 'ops' | 'investigation') => {
    setActivePortal(portal);
  };

  // 1. Transaction creation handler (User Portal)
  const handleTransfer = (recipientName: string, amount: number, category: string) => {
    setAccounts(prevAccounts =>
      prevAccounts.map(acc => {
        if (acc.id === selectedUserAccountId) {
          // Parse balance
          const balanceNum = parseFloat(acc.availableBalance.replace(/[^\d.]/g, ''));
          const newBalance = Math.max(0, balanceNum - amount);
          const formattedBalance = `₹${newBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

          // Create new transaction object
          const newTxn: Transaction = {
            id: `T_USER_${Date.now()}`,
            name: recipientName,
            date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }),
            amount: `-₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
            type: 'outflow',
            category: category
          };

          return {
            ...acc,
            availableBalance: formattedBalance,
            recentTransactions: [newTxn, ...acc.recentTransactions]
          };
        }
        return acc;
      })
    );
  };

  // 2. Anomaly Simulator Handler (User Portal)
  const handleTriggerAnomaly = (type: 'structuring' | 'outlier' | 'syndicate' | 'reset') => {
    setAccounts(prevAccounts =>
      prevAccounts.map(acc => {
        if (acc.id === selectedUserAccountId) {
          if (type === 'reset') {
            // Restore to default baseline
            const defaultAcc = mockAccounts.find(a => a.id === selectedUserAccountId) || mockAccounts[0];
            return {
              ...defaultAcc,
              status: 'In Progress' as const,
              riskLevel: 'High' as const,
              riskScore: 92,
              availableBalance: "₹1,98,450.20",
              recentTransactions: defaultAcc.recentTransactions
            };
          }

          let updatedAcc = { ...acc };

          if (type === 'outlier') {
            // Trigger outlier transaction
            const anomalyAmount = 350000;
            const newTxn: Transaction = {
              id: `T_ANOMALY_${Date.now()}`,
              name: 'Rapid Outward Syndicate Target',
              date: 'Just now',
              amount: `-₹${anomalyAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
              type: 'outflow' as const,
              category: 'Transfer'
            };

            updatedAcc.riskScore = 96;
            updatedAcc.muleProbability = 94.2;
            updatedAcc.anomalyScore = 98;
            updatedAcc.behaviorScore = 8;
            updatedAcc.riskLevel = 'High';
            updatedAcc.alertSource = 'Velocity Outlier Alert';
            updatedAcc.sourceOfAlert = 'High-Volume Velocity Outlier';
            updatedAcc.status = 'In Progress';
            updatedAcc.recentTransactions = [newTxn, ...updatedAcc.recentTransactions];
            updatedAcc.behaviorSummary = "Outbound transfer of ₹3.5L executed, representing 175% deviation from customer's average 30-day baseline transfer size.";
            updatedAcc.anomalySummary = "Isolation Forest isolated transaction path as critical outlier (Outlier index 98/100). Money flow indicates layered routing to unverified digital wallets.";
            updatedAcc.shapFactors = [
              { factor: "Velocity Outlier", impact: 0.24 },
              { factor: "Unregistered Recipient", impact: 0.20 },
              { factor: "Rapid Fund Movement", impact: 0.17 },
              { factor: "Structuring / Smurfing", impact: 0.08 },
              { factor: "Unusual Transaction Time", impact: 0.04 }
            ];
          } else if (type === 'structuring') {
            // Trigger smurfing / cash layering loop
            const t1: Transaction = { id: `T_STRUCT_${Date.now()}_1`, name: 'Cash Deposit Branch', date: '3:05 AM', amount: '+₹49,000.00', type: 'inflow', category: 'Deposit' };
            const t2: Transaction = { id: `T_STRUCT_${Date.now()}_2`, name: 'Cash Deposit ATM', date: '3:10 AM', amount: '+₹49,500.00', type: 'inflow', category: 'Deposit' };
            const t3: Transaction = { id: `T_STRUCT_${Date.now()}_3`, name: 'Instant IMPS P2P Out', date: '3:12 AM', amount: '-₹98,000.00', type: 'outflow', category: 'Transfer' };

            updatedAcc.riskScore = 94;
            updatedAcc.muleProbability = 89.8;
            updatedAcc.anomalyScore = 88;
            updatedAcc.behaviorScore = 14;
            updatedAcc.riskLevel = 'High';
            updatedAcc.alertSource = 'Midnight Smurfing Alert';
            updatedAcc.sourceOfAlert = 'Threshold Cash Structuring';
            updatedAcc.status = 'In Progress';
            updatedAcc.recentTransactions = [t1, t2, t3, ...updatedAcc.recentTransactions];
            updatedAcc.behaviorSummary = "Physical cash deposits structured just under reporting limits (₹50,000 threshold), followed by instant electronic layering at 3:10 AM.";
            updatedAcc.anomalySummary = "System flagged consecutive transactions triggering smurfing watchlists. Inflow-outflow transit completed within 420 seconds.";
            updatedAcc.shapFactors = [
              { factor: "Structuring / Smurfing", impact: 0.23 },
              { factor: "Midnight Transit Velocity", impact: 0.19 },
              { factor: "Threshold Inflows", impact: 0.15 },
              { factor: "Multiple Accounts Linkage", impact: 0.09 },
              { factor: "High Cash In / Cash Out", impact: 0.06 }
            ];
          } else if (type === 'syndicate') {
            // Trigger 5-hop syndicate loop
            const newTxn: Transaction = {
              id: `T_SYND_${Date.now()}`,
              name: 'Crypto-Escrow Gateway P2P',
              date: 'Just now',
              amount: '-₹22,000.00',
              type: 'outflow' as const,
              category: 'Transfer'
            };

            updatedAcc.riskScore = 85;
            updatedAcc.muleProbability = 78.4;
            updatedAcc.anomalyScore = 74;
            updatedAcc.behaviorScore = 24;
            updatedAcc.riskLevel = 'High';
            updatedAcc.alertSource = 'Syndicate Watchlist Alert';
            updatedAcc.sourceOfAlert = 'Multi-hop Link Analysis';
            updatedAcc.status = 'In Progress';
            updatedAcc.recentTransactions = [newTxn, ...updatedAcc.recentTransactions];
            updatedAcc.behaviorSummary = "Account routed funds to a peer account linked to blacklisted crypto exchanges. Multi-hop path tracing confirms connection to Cluster C-17.";
            updatedAcc.anomalySummary = "Graph neural network (GNN) identified a 3-hop connection loop with active cyber fraud police helpline complaints.";
            updatedAcc.shapFactors = [
              { factor: "Multiple Accounts Linkage", impact: 0.22 },
              { factor: "Blacklisted Gateway Node", impact: 0.18 },
              { factor: "Structuring / Smurfing", impact: 0.12 },
              { factor: "Rapid Fund Movement", impact: 0.08 },
              { factor: "Unusual Transaction Time", impact: 0.03 }
            ];
          }

          return updatedAcc;
        }
        return acc;
      })
    );
  };

  // 3. Operational Action Handler (Risk Ops / Investigation desk)
  const handleAction = (accountId: string, actionType: 'freeze' | 'block' | 'escalate' | 'kyc') => {
    setAccounts(prevAccounts =>
      prevAccounts.map(acc => {
        if (acc.id === accountId) {
          let updatedStatus = acc.status;
          let balance = acc.availableBalance;
          let recommendations = [...acc.recommendedActions];

          if (actionType === 'freeze') {
            updatedStatus = 'Closed'; // Marks as closed/suspended
            balance = "₹0.00 (Frozen)";
            recommendations = ["ACCOUNT FROZEN BY ANALYST", ...recommendations];
          } else if (actionType === 'block') {
            updatedStatus = 'Closed';
            recommendations = ["OUTGOING TRANSACTIONS LOCKED", ...recommendations];
          } else if (actionType === 'escalate') {
            updatedStatus = 'Escalated';
            recommendations = ["ESCALATED TO CYBER CELL DIVISION", ...recommendations];
          } else if (actionType === 'kyc') {
            updatedStatus = 'Under Review';
            recommendations = ["KYC VERIFICATION INITIATED", ...recommendations];
          }

          return {
            ...acc,
            status: updatedStatus,
            availableBalance: balance,
            recommendedActions: recommendations
          };
        }
        return acc;
      })
    );
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      {/* Universal Portal Switching Bar */}
      <header className="bg-gray-900 border-b border-gray-800 text-white px-6 py-3.5 flex justify-between items-center shadow-md z-40 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center font-black text-sm text-white select-none">
            F
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-wider uppercase flex items-center gap-1.5">
              FraudDNA AI Suite
            </h1>
            <span className="text-[9px] text-indigo-400 font-semibold block leading-none">
              Intelligence & Investigation Platform
            </span>
          </div>
        </div>

        {/* Tab Toggles */}
        <div className="flex gap-2 bg-gray-950 p-1.5 rounded-xl border border-gray-800">
          <button
            onClick={() => handleNavigate('flow')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activePortal === 'flow'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Connection Flow</span>
          </button>

          <button
            onClick={() => handleNavigate('user')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activePortal === 'user'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Customer Sandbox</span>
          </button>

          <button
            onClick={() => handleNavigate('ops')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activePortal === 'ops'
                ? 'bg-red-500 text-white shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Risk Ops Portal</span>
          </button>

          <button
            onClick={() => handleNavigate('investigation')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activePortal === 'investigation'
                ? 'bg-amber-500 text-black shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Investigation Desk</span>
          </button>
        </div>

        {/* System Health Badge */}
        <div className="hidden md:flex items-center gap-2 bg-gray-800/60 px-3 py-1 rounded-full border border-gray-700/50">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] text-gray-300 font-bold">Risk Engine Online</span>
        </div>
      </header>

      {/* Main Panel Viewport */}
      <div className="flex-grow overflow-hidden relative flex flex-col">
        <Suspense fallback={
          <div className="flex-grow flex items-center justify-center bg-gray-50 text-gray-400 font-medium text-xs">
            Loading Portal Component...
          </div>
        }>
          {activePortal === 'flow' && (
            <div className="p-6 md:p-12 flex justify-center items-center h-full w-full overflow-y-auto">
              <ConnectionFlow onNavigate={handleNavigate} />
            </div>
          )}

          {activePortal === 'user' && (
            <UserDashboard
              account={currentUserAccount}
              onTransfer={handleTransfer}
              onTriggerAnomaly={handleTriggerAnomaly}
            />
          )}

          {activePortal === 'ops' && (
            <RiskOpsDashboard
              accounts={accounts}
              selectedAccount={currentRiskOpsAccount}
              setSelectedAccount={(acc) => setSelectedRiskOpsAccountId(acc.id)}
              onSelectAccount={handleSelectAccount}
              onNavigate={handleNavigate}
            />
          )}

          {activePortal === 'investigation' && (
            <InvestigationDashboard
              accounts={accounts}
              activeAccount={currentInvestigationAccount}
              setActiveAccount={(acc) => setSelectedInvestigationAccountId(acc.id)}
              onNavigate={handleNavigate}
              onAction={handleAction}
            />
          )}
        </Suspense>
      </div>
    </div>
  );
}
