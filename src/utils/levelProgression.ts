import type { User } from "../contexts/UserContext";

export type LevelRequirement = {
  label: string;
  met: boolean;
  hint?: string;
};

export const getNextLevelRequirements = (user: User): LevelRequirement[] => {
  const requirements: LevelRequirement[] = [];

  // Earnings threshold (example)
  requirements.push({
    label: "Earn at least ₦250,000 total",
    met: (user.totalEarnings || 0) >= 250_000,
    hint: "Higher levels require sustained earnings",
  });

  // Login consistency
  requirements.push({
    label: "Maintain a 7-day login streak",
    met: (user.loginStreak || 0) >= 7,
    hint: "Daily activity signals consistency",
  });

  // Withdrawal discipline
  requirements.push({
    label: "Improve withdrawal discipline",
    met: (user.totalWithdrawn || 0) <= (user.totalEarnings || 0) * 0.3,
    hint: "Avoid withdrawing too aggressively",
  });

  // Subscription
  requirements.push({
    label: "Active subscription",
    met: user.subscriptionStatus === "Active",
    hint: "Subscriptions unlock higher limits",
  });

  return requirements;
};
