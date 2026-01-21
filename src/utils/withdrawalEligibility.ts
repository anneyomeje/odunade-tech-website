import type { User } from "../contexts/UserContext";

export type WithdrawCheck = {
    label: string;
    passed: boolean;
    hint?: string;
};

export const getWithdrawEligibility = (user: User) => {
    const checks: WithdrawCheck[] = [
        {
            label: "KYC completed",
            passed: !!user.kyc?.completed?.length,
            hint: "Complete verification to withdraw funds",
        }, {
            label: "No active cooldown",
            passed: !user.withdrawalCooldown,
            hint: `Next withdrawal available in ${user.withdrawalCooldown}`,
        }, {
            label: "Within withdrawal limit",
            passed: (user.availableWithdrawal || 0) > 0,
            hint: "You’ve reached your withdrawal limit",
        }
    ];

    const eligible = checks.every(c => c.passed);

    return {eligible, checks};
}