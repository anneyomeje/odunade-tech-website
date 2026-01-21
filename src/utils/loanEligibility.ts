import type { User } from "../contexts/UserContext";
import { calculateWithdrawalDiscipline } from "./withdrawalDiscipline";
import { getKycStatusForUser } from "./kyc";

export type LoanCheck = {
  label: string;
  passed: boolean;
  hint?: string;
};

export const getLoanEligibilityBreakdown = (user: User): {
  eligible: boolean;
  checks: LoanCheck[];
  blockedReason?: string;
} => {
  const discipline = calculateWithdrawalDiscipline(user);

  const checks: LoanCheck[] = [
    {
      label: "Reach Level 3 or higher",
      passed: (user.level || 0) >= 3,
      hint: "Higher levels unlock loan access",
    },
    {
      label: "Maintain good withdrawal discipline",
      passed: discipline.score >= 70,
      hint: "Avoid withdrawing too aggressively",
    },
    {
      label: "Active subscription required",
      passed: user.subscriptionStatus === "Active",
      hint: "Subscriptions reduce platform risk",
    },
  ];

  //  KYC CHECK (new, integrated properly)
  const tiers = getKycStatusForUser(user);
  const currentTier = tiers.find(t => t.level === user.level);

  const kycPassed = currentTier?.isSatisfied ?? false;

  checks.push({
    label: "Identity verification completed",
    passed: kycPassed,
    hint: "Complete verification to unlock loans",
  });

  const eligible = checks.every(c => c.passed);

  // 🔹 First failing reason (for badges / UI messages)
  const firstFailed = checks.find(c => !c.passed);

  return {
    eligible,
    checks,
    blockedReason: eligible ? undefined : firstFailed?.hint,
  };
};
