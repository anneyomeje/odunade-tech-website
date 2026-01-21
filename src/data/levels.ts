export type KycRequirement = {
  id: string;
  label: string;
  required: boolean;
};

export type KycDefinition = {
  summary: string;
  requirements: KycRequirement[];
};

export type LevelDefinition = {
  level: number;
  name: string;
  earningCap: number;
  withdrawalSpeed: string;
  loanAccess: boolean;
  perks: string[];
  description: string;

  requirements: {
    key: string;
    label: string;
  }[];

  kyc: KycDefinition;
};

export const LEVELS: LevelDefinition[] = [
  {
    level: 1,
    name: "Starter",
    earningCap: 5000,
    withdrawalSpeed: "Weekly",
    loanAccess: false,
    perks: [
      "Basic earning tasks",
      "Weekly withdrawals",
      "Standard fees"
    ],
    description: "Get started and explore the platform.",
    requirements: [],
    kyc: {
      summary: "No verification required",
      requirements: []
    }
  },
  {
    level: 2,
    name: "Active Earner",
    earningCap: 20000,
    withdrawalSpeed: "48 hours",
    loanAccess: false,
    perks: [
      "Higher earning cap",
      "Faster withdrawals",
      "Reduced fees"
    ],
    description: "Earn more with higher limits.",
    requirements: [
      { key: "streak", label: "Maintain login consistency" },
      { key: "discipline", label: "Controlled withdrawals" }
    ],
    kyc: {
      summary: "Basic identity verification",
      requirements: [
        { id: "full_name", label: "Full legal name", required: true },
        { id: "country", label: "Country of residence", required: true }
      ]
    }
  },
  {
    level: 3,
    name: "Pro Member",
    earningCap: 50000,
    withdrawalSpeed: "24 hours",
    loanAccess: true,
    perks: [
      "Micro-loans access",
      "Priority support",
      "Premium tasks"
    ],
    description: "Unlock loans and faster withdrawals.",
    requirements: [
      { key: "subscription", label: "Active subscription" },
      { key: "discipline", label: "Good withdrawal discipline" }
    ],
    kyc: {
      summary: "Government ID required",
      requirements: [
        { id: "government_id", label: "Government-issued ID", required: true },
        { id: "selfie", label: "Selfie verification", required: true }
      ]
    }
  },
  {
    level: 4,
    name: "Elite",
    earningCap: 150000,
    withdrawalSpeed: "Instant",
    loanAccess: true,
    perks: [
      "Zero/low fees",
      "Dedicated support",
      "Exclusive earning opportunities"
    ],
    description: "Maximum earning power and privileges.",
    requirements: [],
    kyc: {
      summary: "Full KYC verification",
      requirements: [
        { id: "government_id", label: "Government-issued ID", required: true },
        { id: "selfie", label: "Selfie verification", required: true },
        { id: "address", label: "Proof of address", required: true }
      ]
    }
  }
];
