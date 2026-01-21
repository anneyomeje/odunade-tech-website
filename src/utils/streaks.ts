export const BONUS_INTERVAL = 7;

export function getDaysToNextBonus(loginStreak: number) {
  if (loginStreak <= 0) return BONUS_INTERVAL;

  const remainder = loginStreak % BONUS_INTERVAL;

  return remainder === 0
    ? 0
    : BONUS_INTERVAL - remainder;
}
