import { LEVELS } from "../data/levels";
import type { User } from "../contexts/UserContext";
import type { KycRequirement } from "../data/levels";

export type KycTierStatus = {
  level: number;
  summary: string;
  required: KycRequirement[];
  completed: KycRequirement[];
  pending: KycRequirement[];
  isSatisfied: boolean;
};

export const getKycStatusForUser = (user: User): KycTierStatus[] => {
  const completedIds = user.kyc?.completed ?? [];

  return LEVELS.map((lvl) => {
    const required = lvl.kyc.requirements;

    const completed = required.filter(r =>
      completedIds.includes(r.id)
    );

    const pending = required.filter(r =>
      !completedIds.includes(r.id)
    );

    return {
      level: lvl.level,
      summary: lvl.kyc.summary,
      required,
      completed,
      pending,
      isSatisfied: pending.length === 0
    };
  });
};
