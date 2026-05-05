export type ProjectInput = {
  projectName: string;
  creatorName: string;
  creatorType: string;
  projectCategory: string;
  projectStage: string;
  shortDescription: string;
  targetAudience: string;
  currentAssets: string;
  communityStatus: string;
  supportGoal: string;
  contributorRoles: string;
  longTermVision: string;
};

export type FitCheckResult = {
  score: number;
  fitLevel: "Strong" | "Medium" | "Weak";
  creatorReadiness: {
    score: number;
    summary: string;
  };
  communityPotential: {
    score: number;
    summary: string;
  };
  tokenizedProjectSuitability: {
    score: number;
    summary: string;
  };
  whyFits: string[];
  improvements: string[];
  missingMaterials: string[];
  riskNotes: string[];
  recommendedNextStep: string;
  positioning: string;
  risks: string[];
};

export type LaunchKitResult = {
  bagsProjectDescription: string;
  oneLinePitch: string;
  shortDescription: string;
  longDescription: string;
  creatorStory: string;
  roadmap30: string[];
  roadmap90: string[];
  roadmap180: string[];
  communityPlan: string[];
  supporterFaq: Array<{ question: string; answer: string }>;
  transparencyStatement: string;
  demoVideoScript: string;
  socialPostDrafts: string[];
};

export type FeeRoleInput = {
  id: string;
  role: string;
  person: string;
  contribution: string;
};

export type FeeAllocation = {
  role: string;
  person: string;
  allocation: number;
  rationale: string;
};

export type FeePlanResult = {
  allocations: FeeAllocation[];
  explanationByRole: string[];
  conservativePlan: FeeAllocation[];
  risks: string[];
  disclaimer: string;
};

export type LaunchChecklistItem = {
  label: string;
  checked: boolean;
};

export type LaunchChecklistState = Record<string, boolean>;

export type StoredWorkspace = {
  project?: ProjectInput;
  fitCheck?: FitCheckResult;
  launchKit?: LaunchKitResult;
  feeRoles?: FeeRoleInput[];
  feePlan?: FeePlanResult;
};
