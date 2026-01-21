export type WeeklyEarningsDelta = {
  delta: number;
  percentage: number;
  trend: "up" | "down";
};

export const getWeeklyEarningsDelta = (
  thisWeek: number,
  lastWeek: number
): WeeklyEarningsDelta => {
  const delta = thisWeek - lastWeek;

  const percentage =
    lastWeek === 0 ? 100 : Math.round((delta / lastWeek) * 100);

  return {
    delta,
    percentage,
    trend: delta >= 0 ? "up" : "down",
  };
};
