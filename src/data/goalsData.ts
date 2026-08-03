// ─── Types ────────────────────────────────────────────────────────────────────

export type GoalActivity = {
  label: string;
  amount: number;
  date: string;
};

export type Goal = {
  id: string;
  name: string;
  saved: number;
  target: number;
  daysLeft: number;
  deadline: string;
  color: string;
  icon: string;
  activity: GoalActivity[];
};

// ─── Data ─────────────────────────────────────────────────────────────────────

export const GOALS: Goal[] = [
  {
    id: '1',
    name: 'MacBook Pro',
    saved: 850,
    target: 1250,
    daysLeft: 12,
    deadline: 'December 23, 2026',
    color: '#3A5CFF',
    icon: 'monitor',
    activity: [
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 30' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 23' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 16' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 9' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 2' },
    ],
  },
  {
    id: '2',
    name: 'iPhone 16 Pro',
    saved: 340,
    target: 1000,
    daysLeft: 32,
    deadline: 'September 4, 2026',
    color: '#8B5CF6',
    icon: 'smartphone',
    activity: [
      { label: 'Manual Deposit', amount: 100, date: 'Jul 28' },
      { label: 'Automatic Deposit', amount: 40, date: 'Jul 21' },
    ],
  },
  {
    id: '3',
    name: 'Emergency Fund',
    saved: 1200,
    target: 5000,
    daysLeft: 90,
    deadline: 'November 1, 2026',
    color: '#1FC98C',
    icon: 'shield',
    activity: [
      { label: 'Automatic Deposit', amount: 200, date: 'Jul 30' },
      { label: 'Automatic Deposit', amount: 200, date: 'Jul 23' },
      { label: 'Bonus Deposit', amount: 400, date: 'Jul 15' },
    ],
  },
  {
    id: '4',
    name: 'Vacation – Bali',
    saved: 600,
    target: 2000,
    daysLeft: 60,
    deadline: 'October 3, 2026',
    color: '#F59E0B',
    icon: 'sun',
    activity: [
      { label: 'Manual Deposit', amount: 200, date: 'Jul 25' },
      { label: 'Automatic Deposit', amount: 100, date: 'Jul 18' },
      { label: 'Automatic Deposit', amount: 100, date: 'Jul 11' },
    ],
  },
];

export const GOALS_MAP: Record<string, Goal> = Object.fromEntries(
  GOALS.map((g) => [g.id, g])
);

export const TOTAL_SAVED = GOALS.reduce((sum, g) => sum + g.saved, 0);

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function formatAmount(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2 });
}

export function formatMoney(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0 });
}
