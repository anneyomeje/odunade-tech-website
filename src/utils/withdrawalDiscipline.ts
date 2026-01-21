import type { User } from "../contexts/UserContext";

export type DisciplineResult = {
  score: number;
  label: "Excellent" | "Good" | "Risky" | "Poor";
};

export const calculateWithdrawalDiscipline = (
  user: User
): DisciplineResult => {
  if (!user.totalEarnings || user.totalEarnings === 0) {
    return { score: 100, label: "Excellent" };
  }

  const ratio = (user.totalWithdrawn || 0) / user.totalEarnings;
  let score = 100;

  if (ratio > 0.6) score -= 50;
  else if (ratio > 0.4) score -= 35;
  else if (ratio > 0.2) score -= 20;

  // Level expectations (soft penalty)
  if ((user.level || 1) >= 3 && ratio > 0.3) {
    score -= 10;
  }

  // Clamp
  score = Math.max(0, Math.min(100, score));

  let label: DisciplineResult["label"] = "Excellent";
  if (score < 80) label = "Good";
  if (score < 60) label = "Risky";
  if (score < 40) label = "Poor";

  return { score, label };
};
