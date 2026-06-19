export interface Transaction {
  id: string;
  name: string;
  date: string;
  amount: string;
  type: 'inflow' | 'outflow';
  category: string;
}

export interface SHAPFactor {
  factor: string;
  impact: number;
}

export interface SimilarAccount {
  accountNo: string;
  riskScore: number;
  similarity: number;
  cluster: string;
}

export interface TransactionNode {
  id: string;
  label: string;
  type: 'source' | 'target' | 'destination';
  amount: string;
}

export interface TransactionEdge {
  from: string;
  to: string;
  amount: string;
}

export interface AccountProfile {
  id: string;
  accountNo: string;
  customerName: string;
  riskScore: number;
  muleProbability: number;
  behaviorScore: number;
  anomalyScore: number;
  riskLevel: 'High' | 'Medium' | 'Low';
  alertSource: string;
  detectedOn: string;
  status: 'In Progress' | 'Under Review' | 'Closed' | 'Escalated';
  assignedTo: string;
  sourceOfAlert: string;
  availableBalance: string;
  totalBalance: string;
  spendAnalysis: { category: string; value: number; color: string }[];
  recentTransactions: Transaction[];
  shapFactors: SHAPFactor[];
  similarAccounts: SimilarAccount[];
  transactionFlow: {
    nodes: TransactionNode[];
    edges: TransactionEdge[];
  };
  behaviorSummary: string;
  anomalySummary: string;
  copilotQA: { query: string; answer: string }[];
  recommendedActions: string[];
}

export const mockAccounts: AccountProfile[] = [
  {
    id: "A123",
    accountNo: "XXXX-3212-3492",
    customerName: "Rohit Sharma",
    riskScore: 92,
    muleProbability: 86.4,
    behaviorScore: 18,
    anomalyScore: 85,
    riskLevel: "High",
    alertSource: "Transaction Monitoring",
    detectedOn: "May 28, 2025 10:24 AM",
    status: "In Progress",
    assignedTo: "Arjun Mehta",
    sourceOfAlert: "Transaction Monitoring",
    availableBalance: "₹1,98,450.20",
    totalBalance: "₹2,45,680.50",
    spendAnalysis: [
      { category: "Shopping", value: 40, color: "#f87171" },
      { category: "Bills", value: 25, color: "#60a5fa" },
      { category: "Food & Dining", value: 15, color: "#34d399" },
      { category: "Transfers", value: 10, color: "#fbbf24" },
      { category: "Others", value: 10, color: "#a78bfa" }
    ],
    recentTransactions: [
      { id: "T1", name: "Amazon India Pvt Ltd", date: "May 28, 2025 - 10:24 AM", amount: "-₹1,299.00", type: "outflow", category: "Shopping" },
      { id: "T2", name: "Salary Credit", date: "May 27, 2025 - 09:15 AM", amount: "+₹75,000.00", type: "inflow", category: "Salary" },
      { id: "T3", name: "John Doe", date: "May 27, 2025 - 04:40 PM", amount: "-₹5,000.00", type: "outflow", category: "Transfer" },
      { id: "T4", name: "Electricity Bill", date: "May 26, 2025 - 11:20 AM", amount: "-₹1,650.00", type: "outflow", category: "Bills" },
      { id: "T5", name: "Swiggy", date: "May 26, 2025 - 03:10 PM", amount: "-₹450.00", type: "outflow", category: "Food & Dining" }
    ],
    shapFactors: [
      { factor: "Rapid Fund Movement", impact: 0.18 },
      { factor: "High Cash In / Cash Out", impact: 0.16 },
      { factor: "Multiple Accounts Linkage", impact: 0.14 },
      { factor: "Structuring / Smurfing", impact: 0.12 },
      { factor: "Unusual Transaction Time", impact: 0.10 }
    ],
    similarAccounts: [
      { accountNo: "XXXX-0765-4321", riskScore: 91, similarity: 92, cluster: "C-17" },
      { accountNo: "XXXX-9888-7766", riskScore: 89, similarity: 89, cluster: "C-17" },
      { accountNo: "XXXX-1122-3344", riskScore: 87, similarity: 85, cluster: "C-17" }
    ],
    transactionFlow: {
      nodes: [
        { id: "N-SRC1", label: "Acct XXXX-8821", type: "source", amount: "₹4,50,000" },
        { id: "N-SRC2", label: "Acct XXXX-9942", type: "source", amount: "₹3,20,000" },
        { id: "N-TGT", label: "Rohit Sharma (Target)", type: "target", amount: "₹7,70,000" },
        { id: "N-DST1", label: "Acct XXXX-4321", type: "destination", amount: "₹3,90,000" },
        { id: "N-DST2", label: "Acct XXXX-7766", type: "destination", amount: "₹3,50,000" }
      ],
      edges: [
        { from: "N-SRC1", to: "N-TGT", amount: "₹4,50,000" },
        { from: "N-SRC2", to: "N-TGT", amount: "₹3,20,000" },
        { from: "N-TGT", to: "N-DST1", amount: "₹3,90,000" },
        { from: "N-TGT", to: "N-DST2", amount: "₹3,50,000" }
      ]
    },
    behaviorSummary: "Account exhibits layered structure matching Mule patterns: quick multi-source inflows followed by rapid redistribution to secondary accounts. The transaction times are clustered between 2:00 AM and 4:30 AM, highly aberrant for standard consumer profiles.",
    anomalySummary: "Isolation Forest flagged abnormal transaction density and high velocity. Path length of 3.8 indicates high outlier score (top 1.2% in user segment). Significant deviation in average transaction size (₹3.5L vs ₹12K baseline).",
    copilotQA: [
      {
        query: "Why was Account A123 flagged?",
        answer: "Account A123 (Rohit Sharma) was flagged with a Risk Score of 92/100 due to intense layering indicators. Two source accounts transferred a total of ₹7.7L within 4 hours, which was immediately redistributed (96% drain rate) to two destination accounts in Cluster C-17. The transfers occurred between 2:00 AM and 4:00 AM."
      },
      {
        query: "Show similar risky accounts.",
        answer: "There are 3 highly similar accounts in cluster C-17: XXXX-0765-4321 (92% match, Risk Score: 91), XXXX-9888-7766 (89% match, Risk Score: 89), and XXXX-1122-3344 (85% match, Risk Score: 87). These accounts all show identical automated routing triggers."
      },
      {
        query: "Explain the fraud score.",
        answer: "The Fraud Risk Score of 92/100 is driven by three main model outputs: XGBoost predicts a Mule Account Probability of 86.4%, Isolation Forest records an Anomaly Score of 85/100 (abnormal velocity and night activity), and SHAP analysis attributes the highest weights to Rapid Fund Movement (+0.18) and High Cash In/Out (+0.16)."
      },
      {
        query: "Summarize investigation findings.",
        answer: "Investigation reveals high-confidence Digital Mule activity. The account has no historical business footprint, yet handled ₹7.7L in rapid transit. All endpoint destinations lead to accounts flagged by other cyber cells, indicating a coordinated smurfing syndicate."
      }
    ],
    recommendedActions: [
      "Freeze Account immediately (Temporary Hold)",
      "Block all Outward Transactions",
      "Escalate dossier to cyber cell & law enforcement",
      "Request enhanced physical KYC verification & source of funds documentation"
    ]
  },
  {
    id: "A124",
    accountNo: "XXXX-8765-4321",
    customerName: "Neha Singh",
    riskScore: 89,
    muleProbability: 75.2,
    behaviorScore: 25,
    anomalyScore: 78,
    riskLevel: "High",
    alertSource: "Fraud Monitoring",
    detectedOn: "May 28, 2025 10:21 AM",
    status: "Under Review",
    assignedTo: "Ritika Sharma",
    sourceOfAlert: "Velocity Monitoring",
    availableBalance: "₹45,210.00",
    totalBalance: "₹49,800.00",
    spendAnalysis: [
      { category: "Transfers", value: 70, color: "#fbbf24" },
      { category: "Bills", value: 10, color: "#60a5fa" },
      { category: "Shopping", value: 10, color: "#f87171" },
      { category: "Others", value: 10, color: "#a78bfa" }
    ],
    recentTransactions: [
      { id: "T1", name: "Peer Transfer In", date: "May 28, 2025 - 10:21 AM", amount: "+₹1,50,000.00", type: "inflow", category: "Transfer" },
      { id: "T2", name: "Peer Transfer Out", date: "May 28, 2025 - 10:23 AM", amount: "-₹1,48,000.00", type: "outflow", category: "Transfer" },
      { id: "T3", name: "ATM Withdrawal", date: "May 27, 2025 - 01:10 PM", amount: "-₹10,000.00", type: "outflow", category: "Bills" }
    ],
    shapFactors: [
      { factor: "Structuring / Smurfing", impact: 0.19 },
      { factor: "Rapid Fund Movement", impact: 0.17 },
      { factor: "Unusual Transaction Time", impact: 0.11 },
      { factor: "High Cash In / Cash Out", impact: 0.08 },
      { factor: "Multiple Accounts Linkage", impact: 0.05 }
    ],
    similarAccounts: [
      { accountNo: "XXXX-3212-3492", riskScore: 92, similarity: 92, cluster: "C-17" },
      { accountNo: "XXXX-9888-7766", riskScore: 89, similarity: 94, cluster: "C-17" }
    ],
    transactionFlow: {
      nodes: [
        { id: "N-SRC1", label: "Acct XXXX-1122", type: "source", amount: "₹1,50,000" },
        { id: "N-TGT", label: "Neha Singh (Target)", type: "target", amount: "₹1,50,000" },
        { id: "N-DST1", label: "Acct XXXX-9888", type: "destination", amount: "₹1,48,000" }
      ],
      edges: [
        { from: "N-SRC1", to: "N-TGT", amount: "₹1,50,000" },
        { from: "N-TGT", to: "N-DST1", amount: "₹1,48,000" }
      ]
    },
    behaviorSummary: "Rapid pass-through behavior. Funds received are transferred out within 2 minutes. Minimal static balance maintained.",
    anomalySummary: "Isolation Forest detects an extreme anomaly in the transit time (under 120 seconds). Velocity profile is flagged.",
    copilotQA: [
      {
        query: "Why was Account A124 flagged?",
        answer: "Account A124 was flagged due to rapid pass-through activity: a credit of ₹1.5L was immediately transferred out (₹1.48L) to another cluster account within 120 seconds, leaving virtually zero float balance."
      },
      {
        query: "Explain the fraud score.",
        answer: "The risk score is 89/100, driven by theStructuring/Smurfing index (+0.19) and Rapid Fund Movement (+0.17). Mule probability is predicted at 75.2% by XGBoost."
      }
    ],
    recommendedActions: [
      "Freeze Outflows",
      "Request Source of Funds proof",
      "Link with Rohit Sharma case"
    ]
  },
  {
    id: "A125",
    accountNo: "XXXX-1122-3344",
    customerName: "Amit Kumar",
    riskScore: 81,
    muleProbability: 72.6,
    behaviorScore: 30,
    anomalyScore: 70,
    riskLevel: "High",
    alertSource: "Regulatory Feed",
    detectedOn: "May 28, 2025 10:19 AM",
    status: "In Progress",
    assignedTo: "Arjun Mehta",
    sourceOfAlert: "Regulatory Watchlist",
    availableBalance: "₹12,450.00",
    totalBalance: "₹15,000.00",
    spendAnalysis: [
      { category: "Transfers", value: 80, color: "#fbbf24" },
      { category: "Others", value: 20, color: "#a78bfa" }
    ],
    recentTransactions: [
      { id: "T1", name: "Inflow", date: "May 28, 2025 - 10:15 AM", amount: "+₹50,000.00", type: "inflow", category: "Transfer" },
      { id: "T2", name: "Transfer Out", date: "May 28, 2025 - 10:17 AM", amount: "-₹48,500.00", type: "outflow", category: "Transfer" }
    ],
    shapFactors: [
      { factor: "Multiple Accounts Linkage", impact: 0.21 },
      { factor: "Structuring / Smurfing", impact: 0.15 },
      { factor: "Rapid Fund Movement", impact: 0.10 },
      { factor: "Unusual Transaction Time", impact: 0.05 },
      { factor: "High Cash In / Cash Out", impact: 0.03 }
    ],
    similarAccounts: [
      { accountNo: "XXXX-3212-3492", riskScore: 92, similarity: 85, cluster: "C-17" }
    ],
    transactionFlow: {
      nodes: [
        { id: "N-SRC1", label: "Acct XXXX-4421", type: "source", amount: "₹50,000" },
        { id: "N-TGT", label: "Amit Kumar (Target)", type: "target", amount: "₹50,000" },
        { id: "N-DST1", label: "Acct XXXX-3212", type: "destination", amount: "₹48,500" }
      ],
      edges: [
        { from: "N-SRC1", to: "N-TGT", amount: "₹50,000" },
        { from: "N-TGT", to: "N-DST1", amount: "₹48,500" }
      ]
    },
    behaviorSummary: "Linked with regulatory watchlist phone numbers. Account shows continuous small-ticket layering activity.",
    anomalySummary: "Network connectivity algorithm flagged the account due to 5+ hop link with a known blacklisted gaming merchant.",
    copilotQA: [
      {
        query: "Why was Account A125 flagged?",
        answer: "Account A125 was flagged due to high linkage density with regulatory watchlists. It connects directly to known Mule destination XXXX-3212-3492."
      }
    ],
    recommendedActions: [
      "Restrict internet banking",
      "Perform full KYC review"
    ]
  },
  {
    id: "A126",
    accountNo: "XXXX-9888-7766",
    customerName: "Pooja Sharma",
    riskScore: 77,
    muleProbability: 68.1,
    behaviorScore: 42,
    anomalyScore: 65,
    riskLevel: "Medium",
    alertSource: "Cyber Fraud Alert",
    detectedOn: "May 28, 2025 10:17 AM",
    status: "Under Review",
    assignedTo: "Ritika Sharma",
    sourceOfAlert: "Cyber Cell Hotline",
    availableBalance: "₹89,200.00",
    totalBalance: "₹91,400.00",
    spendAnalysis: [
      { category: "Shopping", value: 30, color: "#f87171" },
      { category: "Transfers", value: 60, color: "#fbbf24" },
      { category: "Others", value: 10, color: "#a78bfa" }
    ],
    recentTransactions: [
      { id: "T1", name: "Inflow", date: "May 28, 2025 - 10:10 AM", amount: "+₹1,10,000.00", type: "inflow", category: "Transfer" },
      { id: "T2", name: "Transfer Out", date: "May 28, 2025 - 10:13 AM", amount: "-₹1,05,000.00", type: "outflow", category: "Transfer" }
    ],
    shapFactors: [
      { factor: "Rapid Fund Movement", impact: 0.16 },
      { factor: "Multiple Accounts Linkage", impact: 0.12 },
      { factor: "Structuring / Smurfing", impact: 0.11 },
      { factor: "High Cash In / Cash Out", impact: 0.08 },
      { factor: "Unusual Transaction Time", impact: 0.04 }
    ],
    similarAccounts: [
      { accountNo: "XXXX-3212-3492", riskScore: 92, similarity: 89, cluster: "C-17" }
    ],
    transactionFlow: {
      nodes: [
        { id: "N-SRC1", label: "Acct XXXX-8989", type: "source", amount: "₹1,10,000" },
        { id: "N-TGT", label: "Pooja Sharma (Target)", type: "target", amount: "₹1,10,000" },
        { id: "N-DST1", label: "Acct XXXX-3212", type: "destination", amount: "₹1,05,000" }
      ],
      edges: [
        { from: "N-SRC1", to: "N-TGT", amount: "₹1,10,000" },
        { from: "N-TGT", to: "N-DST1", amount: "₹1,05,000" }
      ]
    },
    behaviorSummary: "Receives multiple high-value domestic deposits which are swiftly channeled outward. Customer profile registered as a student with no taxable income, making these ticket sizes extremely anomalous.",
    anomalySummary: "isolation Forest score: 0.65. Low transaction frequency normally, but sudden burst of transfers in the last 48 hours.",
    copilotQA: [
      {
        query: "Why was Account A126 flagged?",
        answer: "It was flagged because the account belongs to a registered student profile but suddenly transacted over ₹1.1L in single-burst entries. The velocity score deviates by 4.5 standard deviations from student average behavior."
      }
    ],
    recommendedActions: [
      "Contact account holder for employment verification",
      "Block transfers above ₹25,000"
    ]
  },
  {
    id: "A127",
    accountNo: "XXXX-4433-2211",
    customerName: "Rohit Das",
    riskScore: 75,
    muleProbability: 62.7,
    behaviorScore: 45,
    anomalyScore: 60,
    riskLevel: "Medium",
    alertSource: "Transaction Monitoring",
    detectedOn: "May 28, 2025 10:16 AM",
    status: "Closed",
    assignedTo: "None",
    sourceOfAlert: "Transaction Velocity",
    availableBalance: "₹3,450.00",
    totalBalance: "₹3,450.00",
    spendAnalysis: [
      { category: "Others", value: 100, color: "#a78bfa" }
    ],
    recentTransactions: [
      { id: "T1", name: "Cash Deposit", date: "May 27, 2025 - 04:00 PM", amount: "+₹50,000.00", type: "inflow", category: "Deposit" },
      { id: "T2", name: "Transfer Out", date: "May 27, 2025 - 04:10 PM", amount: "-₹49,800.00", type: "outflow", category: "Transfer" }
    ],
    shapFactors: [
      { factor: "High Cash In / Cash Out", impact: 0.22 },
      { factor: "Structuring / Smurfing", impact: 0.12 },
      { factor: "Rapid Fund Movement", impact: 0.10 },
      { factor: "Multiple Accounts Linkage", impact: 0.05 },
      { factor: "Unusual Transaction Time", impact: 0.02 }
    ],
    similarAccounts: [],
    transactionFlow: {
      nodes: [
        { id: "N-SRC1", label: "Cash Branch Deposit", type: "source", amount: "₹50,000" },
        { id: "N-TGT", label: "Rohit Das (Target)", type: "target", amount: "₹50,000" },
        { id: "N-DST1", label: "Acct XXXX-1122", type: "destination", amount: "₹49,800" }
      ],
      edges: [
        { from: "N-SRC1", to: "N-TGT", amount: "₹50,000" },
        { from: "N-TGT", to: "N-DST1", amount: "₹49,800" }
      ]
    },
    behaviorSummary: "Exhibits structuring via physical cash deposits at branches, immediately followed by electronic transfers. This is a common method to convert cash to digital ledgers for mules.",
    anomalySummary: "Cash transaction size is just under the regulatory reporting threshold (₹50k vs ₹50,001 alert threshold). Indicates intentional smurfing/structuring.",
    copilotQA: [
      {
        query: "Why was Account A127 flagged?",
        answer: "It was flagged for cash structuring. The customer deposited exactly ₹50,000 in physical cash (just under the ₹50,000 limit that triggers PAN card validation for deposits in branches) and transferred ₹49,800 electronically 10 minutes later."
      }
    ],
    recommendedActions: [
      "Require physical identity verification for cash withdrawals/deposits",
      "Monitor transaction volume thresholds"
    ]
  }
];

export const mockRiskStats = {
  totalMonitored: "1,25,430",
  totalMonitoredDelta: "+12.5%",
  suspiciousTransactions: "12,842",
  suspiciousTransactionsDelta: "+18.7%",
  highRiskAccounts: "3,842",
  highRiskAccountsDelta: "+15.3%",
  muleProbabilityAvg: "68.7%",
  muleProbabilityAvgDelta: "+8.6%",
  totalAlerts: "8,523",
  totalAlertsDelta: "+10.2%"
};

export const mockRiskDistribution = [
  { name: "Low Risk (0-30)", value: 68.7, color: "#10b981" },
  { name: "Medium Risk (30-70)", value: 22.1, color: "#f59e0b" },
  { name: "High Risk (70-100)", value: 9.2, color: "#ef4444" }
];

export const mockRiskTrend = [
  { day: "May 22", score: 48 },
  { day: "May 23", score: 55 },
  { day: "May 24", score: 42 },
  { day: "May 25", score: 68 },
  { day: "May 26", score: 82 },
  { day: "May 27", score: 79 },
  { day: "May 28", score: 92 }
];

export const mockInvestigationStats = {
  openInvestigations: 124,
  openInvestigationsDelta: "+12 this week",
  accountsInReview: 58,
  accountsInReviewDelta: "+7 this week",
  closedCases: 312,
  closedCasesDelta: "+28 this week",
  highRiskClusters: 16,
  highRiskClustersDelta: "+3 new clusters"
};
