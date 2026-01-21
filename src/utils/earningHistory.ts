import type { DailyEarning } from "../data/mockEarningHistory";

export type NormalizedEarning = DailyEarning & {
  percent: number;
};

export const normalizeEarnings = (
  data: DailyEarning[]
): NormalizedEarning[] => {
  const max = Math.max(...data.map(d => d.amount));

  return data.map(d => ({
    ...d,
    percent: max === 0 ? 0 : Math.round((d.amount / max) * 100),
  }));
};
