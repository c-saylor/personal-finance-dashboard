import { Expense, Budget } from '../context/FinanceContext';

export const DEMO_EXPENSES: Expense[] = [
  // ── December 2025 ──────────────────────────────────────────────────────────
  { id: 'demo_e_001', description: 'Monthly Rent', category: 'Rent', amount: 1200, date: '2025-12-01' },
  { id: 'demo_e_002', description: 'Grocery run', category: 'Groceries', amount: 75.43, date: '2025-12-03' },
  { id: 'demo_e_003', description: 'Electric bill', category: 'Utilities', amount: 145.20, date: '2025-12-05' },
  { id: 'demo_e_004', description: 'Internet', category: 'Utilities', amount: 62.00, date: '2025-12-08' },
  { id: 'demo_e_005', description: 'Gas station', category: 'Transportation', amount: 45.00, date: '2025-12-06' },
  { id: 'demo_e_006', description: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2025-12-01' },
  { id: 'demo_e_007', description: 'Spotify', category: 'Entertainment', amount: 12.99, date: '2025-12-01' },
  { id: 'demo_e_008', description: 'Weekly groceries', category: 'Groceries', amount: 82.10, date: '2025-12-10' },
  { id: 'demo_e_009', description: 'Doctor copay', category: 'Healthcare', amount: 30.00, date: '2025-12-12' },
  { id: 'demo_e_010', description: 'Uber', category: 'Transportation', amount: 34.50, date: '2025-12-13' },
  { id: 'demo_e_011', description: 'Holiday gifts', category: 'Other', amount: 85.00, date: '2025-12-15' },
  { id: 'demo_e_012', description: 'Grocery run', category: 'Groceries', amount: 68.90, date: '2025-12-17' },
  { id: 'demo_e_013', description: 'Gas station', category: 'Transportation', amount: 28.00, date: '2025-12-20' },
  { id: 'demo_e_014', description: 'Holiday dinner out', category: 'Entertainment', amount: 65.00, date: '2025-12-20' },
  { id: 'demo_e_015', description: 'Christmas groceries', category: 'Groceries', amount: 91.25, date: '2025-12-24' },

  // ── January 2026 ───────────────────────────────────────────────────────────
  { id: 'demo_e_016', description: 'Monthly Rent', category: 'Rent', amount: 1200, date: '2026-01-01' },
  { id: 'demo_e_017', description: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2026-01-01' },
  { id: 'demo_e_018', description: 'Spotify', category: 'Entertainment', amount: 12.99, date: '2026-01-01' },
  { id: 'demo_e_019', description: 'Electric bill', category: 'Utilities', amount: 158.40, date: '2026-01-05' },
  { id: 'demo_e_020', description: 'Gas station', category: 'Transportation', amount: 52.00, date: '2026-01-06' },
  { id: 'demo_e_021', description: 'Internet', category: 'Utilities', amount: 62.00, date: '2026-01-09' },
  { id: 'demo_e_022', description: 'New year supplies', category: 'Other', amount: 120.00, date: '2026-01-10' },
  { id: 'demo_e_023', description: 'Weekly groceries', category: 'Groceries', amount: 88.20, date: '2026-01-07' },
  { id: 'demo_e_024', description: 'Weekly groceries', category: 'Groceries', amount: 72.35, date: '2026-01-14' },
  { id: 'demo_e_025', description: 'Gas station', category: 'Transportation', amount: 38.50, date: '2026-01-15' },
  { id: 'demo_e_026', description: 'Dinner out', category: 'Entertainment', amount: 45.00, date: '2026-01-18' },
  { id: 'demo_e_027', description: 'Weekly groceries', category: 'Groceries', amount: 95.10, date: '2026-01-21' },
  { id: 'demo_e_028', description: 'Weekly groceries', category: 'Groceries', amount: 61.80, date: '2026-01-28' },

  // ── February 2026 ──────────────────────────────────────────────────────────
  { id: 'demo_e_029', description: 'Monthly Rent', category: 'Rent', amount: 1200, date: '2026-02-01' },
  { id: 'demo_e_030', description: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2026-02-01' },
  { id: 'demo_e_031', description: 'Spotify', category: 'Entertainment', amount: 12.99, date: '2026-02-01' },
  { id: 'demo_e_032', description: 'Gas station', category: 'Transportation', amount: 42.00, date: '2026-02-03' },
  { id: 'demo_e_033', description: 'Electric bill', category: 'Utilities', amount: 132.60, date: '2026-02-05' },
  { id: 'demo_e_034', description: 'Dental visit', category: 'Healthcare', amount: 150.00, date: '2026-02-08' },
  { id: 'demo_e_035', description: 'Internet', category: 'Utilities', amount: 62.00, date: '2026-02-09' },
  { id: 'demo_e_036', description: 'Grocery run', category: 'Groceries', amount: 79.40, date: '2026-02-04' },
  { id: 'demo_e_037', description: 'Grocery run', category: 'Groceries', amount: 85.15, date: '2026-02-11' },
  { id: 'demo_e_038', description: 'Valentine\'s Uber', category: 'Transportation', amount: 55.00, date: '2026-02-14' },
  { id: 'demo_e_039', description: 'Valentine\'s dinner', category: 'Entertainment', amount: 95.00, date: '2026-02-14' },
  { id: 'demo_e_040', description: 'Grocery run', category: 'Groceries', amount: 70.25, date: '2026-02-18' },
  { id: 'demo_e_041', description: 'Miscellaneous', category: 'Other', amount: 40.00, date: '2026-02-20' },

  // ── March 2026 ─────────────────────────────────────────────────────────────
  { id: 'demo_e_042', description: 'Monthly Rent', category: 'Rent', amount: 1200, date: '2026-03-01' },
  { id: 'demo_e_043', description: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2026-03-01' },
  { id: 'demo_e_044', description: 'Spotify', category: 'Entertainment', amount: 12.99, date: '2026-03-01' },
  { id: 'demo_e_045', description: 'Gas station', category: 'Transportation', amount: 48.00, date: '2026-03-04' },
  { id: 'demo_e_046', description: 'Electric bill', category: 'Utilities', amount: 118.80, date: '2026-03-05' },
  { id: 'demo_e_047', description: 'Grocery run', category: 'Groceries', amount: 92.30, date: '2026-03-05' },
  { id: 'demo_e_048', description: 'Internet', category: 'Utilities', amount: 62.00, date: '2026-03-08' },
  { id: 'demo_e_049', description: 'Home supplies', category: 'Other', amount: 75.00, date: '2026-03-10' },
  { id: 'demo_e_050', description: 'Grocery run', category: 'Groceries', amount: 78.45, date: '2026-03-12' },
  { id: 'demo_e_051', description: 'Prescription', category: 'Healthcare', amount: 25.00, date: '2026-03-15' },
  { id: 'demo_e_052', description: 'Gas station', category: 'Transportation', amount: 62.00, date: '2026-03-17' },
  { id: 'demo_e_053', description: 'Grocery run', category: 'Groceries', amount: 84.60, date: '2026-03-19' },
  { id: 'demo_e_054', description: 'Concert tickets', category: 'Entertainment', amount: 55.00, date: '2026-03-22' },
  { id: 'demo_e_055', description: 'Gas station', category: 'Transportation', amount: 29.00, date: '2026-03-25' },
  { id: 'demo_e_056', description: 'Grocery run', category: 'Groceries', amount: 67.80, date: '2026-03-26' },

  // ── April 2026 ─────────────────────────────────────────────────────────────
  { id: 'demo_e_057', description: 'Monthly Rent', category: 'Rent', amount: 1200, date: '2026-04-01' },
  { id: 'demo_e_058', description: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2026-04-01' },
  { id: 'demo_e_059', description: 'Spotify', category: 'Entertainment', amount: 12.99, date: '2026-04-01' },
  { id: 'demo_e_060', description: 'Grocery run', category: 'Groceries', amount: 86.10, date: '2026-04-02' },
  { id: 'demo_e_061', description: 'Electric bill', category: 'Utilities', amount: 108.50, date: '2026-04-05' },
  { id: 'demo_e_062', description: 'Gas station', category: 'Transportation', amount: 55.00, date: '2026-04-07' },
  { id: 'demo_e_063', description: 'Internet', category: 'Utilities', amount: 62.00, date: '2026-04-08' },
  { id: 'demo_e_064', description: 'Doctor copay', category: 'Healthcare', amount: 45.00, date: '2026-04-10' },
  { id: 'demo_e_065', description: 'Grocery run', category: 'Groceries', amount: 73.20, date: '2026-04-09' },
  { id: 'demo_e_066', description: 'Gas station', category: 'Transportation', amount: 43.00, date: '2026-04-14' },
  { id: 'demo_e_067', description: 'Home supplies', category: 'Other', amount: 95.00, date: '2026-04-15' },
  { id: 'demo_e_068', description: 'Grocery run', category: 'Groceries', amount: 91.55, date: '2026-04-16' },
  { id: 'demo_e_069', description: 'Concert', category: 'Entertainment', amount: 78.00, date: '2026-04-19' },
  { id: 'demo_e_070', description: 'Gas station', category: 'Transportation', amount: 38.00, date: '2026-04-21' },
  { id: 'demo_e_071', description: 'Grocery run', category: 'Groceries', amount: 64.90, date: '2026-04-23' },

  // ── May 2026 ───────────────────────────────────────────────────────────────
  { id: 'demo_e_072', description: 'Monthly Rent', category: 'Rent', amount: 1200, date: '2026-05-01' },
  { id: 'demo_e_073', description: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2026-05-01' },
  { id: 'demo_e_074', description: 'Spotify', category: 'Entertainment', amount: 12.99, date: '2026-05-01' },
  { id: 'demo_e_075', description: 'Grocery run', category: 'Groceries', amount: 94.20, date: '2026-05-03' },
  { id: 'demo_e_076', description: 'Electric bill', category: 'Utilities', amount: 115.30, date: '2026-05-05' },
  { id: 'demo_e_077', description: 'Gas station', category: 'Transportation', amount: 49.00, date: '2026-05-06' },
  { id: 'demo_e_078', description: 'Internet', category: 'Utilities', amount: 62.00, date: '2026-05-08' },
  { id: 'demo_e_079', description: 'Grocery run', category: 'Groceries', amount: 81.45, date: '2026-05-10' },
  { id: 'demo_e_080', description: 'Gas station', category: 'Transportation', amount: 67.00, date: '2026-05-13' },
  { id: 'demo_e_081', description: 'Grocery run', category: 'Groceries', amount: 76.30, date: '2026-05-17' },
  { id: 'demo_e_082', description: 'Home supplies', category: 'Other', amount: 55.00, date: '2026-05-20' },
  { id: 'demo_e_083', description: 'Dinner out', category: 'Entertainment', amount: 42.00, date: '2026-05-24' },
];

const MONTHS = ['2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05'];
const BUDGET_LIMITS: Record<string, number> = {
  Rent: 1200,
  Groceries: 400,
  Utilities: 200,
  Transportation: 150,
  Entertainment: 120,
  Healthcare: 150,
  Other: 100,
};

let budgetCounter = 1;
export const DEMO_BUDGETS: Budget[] = MONTHS.flatMap(month =>
  Object.entries(BUDGET_LIMITS).map(([category, limit]) => ({
    id: `demo_b_${String(budgetCounter++).padStart(3, '0')}`,
    category,
    limit,
    month,
  }))
);
