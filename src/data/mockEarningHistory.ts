export interface DailyEarning {
  date: string; // YYYY-MM-DD
  amount: number;
}

export const mockEarningsHistory: DailyEarning[] = [
  { date: "2026-01-08", amount: 1200 },
  { date: "2026-01-09", amount: 800 },
  { date: "2026-01-10", amount: 1500 },
  { date: "2026-01-11", amount: 900 },
  { date: "2026-01-12", amount: 1700 },
  { date: "2026-01-13", amount: 1400 },
  { date: "2026-01-14", amount: 2100 }
];
