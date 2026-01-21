export const getRankPercentile = (
  usersBelowYou: number,
  totalUsers: number
): number => {
  if (totalUsers === 0) return 0;

  return Math.round((usersBelowYou / totalUsers) * 100);
};
