"use client";

import type {
  FeePlanResult,
  FeeRoleInput,
  FitCheckResult,
  LaunchKitResult,
  ProjectInput,
  StoredWorkspace
} from "@/lib/types";

const STORAGE_KEY = "bags-creator-copilot-workspace";
const FIT_CHECK_STORAGE_KEY = "bags_creator_copilot_fit_check_result";
const LAUNCH_KIT_STORAGE_KEY = "bags_creator_copilot_launch_kit_result";

function readWorkspace(): StoredWorkspace {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredWorkspace) : {};
  } catch {
    return {};
  }
}

function writeWorkspace(workspace: StoredWorkspace) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
}

function isFitCheckResult(value: unknown): value is FitCheckResult {
  if (!value || typeof value !== "object") {
    return false;
  }

  const result = value as Partial<FitCheckResult>;
  return (
    typeof result.score === "number" &&
    typeof result.fitLevel === "string" &&
    Boolean(result.creatorReadiness) &&
    Boolean(result.communityPotential) &&
    Boolean(result.tokenizedProjectSuitability) &&
    Array.isArray(result.whyFits) &&
    Array.isArray(result.improvements) &&
    Array.isArray(result.missingMaterials) &&
    Array.isArray(result.riskNotes) &&
    typeof result.recommendedNextStep === "string"
  );
}

function isLaunchKitResult(value: unknown): value is LaunchKitResult {
  if (!value || typeof value !== "object") {
    return false;
  }

  const result = value as Partial<LaunchKitResult>;
  return (
    typeof result.bagsProjectDescription === "string" &&
    typeof result.oneLinePitch === "string" &&
    typeof result.creatorStory === "string" &&
    Array.isArray(result.roadmap30) &&
    Array.isArray(result.roadmap90) &&
    Array.isArray(result.roadmap180) &&
    Array.isArray(result.communityPlan) &&
    Array.isArray(result.supporterFaq) &&
    typeof result.transparencyStatement === "string" &&
    typeof result.demoVideoScript === "string" &&
    Array.isArray(result.socialPostDrafts)
  );
}

export function getProjectInput() {
  return readWorkspace().project;
}

export function saveProjectInput(project: ProjectInput) {
  writeWorkspace({ ...readWorkspace(), project });
}

export function getFitCheckResult() {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const raw = window.localStorage.getItem(FIT_CHECK_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isFitCheckResult(parsed)) {
        return parsed;
      }
    }
  } catch {
    const fitCheck = readWorkspace().fitCheck;
    return isFitCheckResult(fitCheck) ? fitCheck : undefined;
  }

  const fitCheck = readWorkspace().fitCheck;
  return isFitCheckResult(fitCheck) ? fitCheck : undefined;
}

export function saveFitCheckResult(fitCheck: FitCheckResult) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(FIT_CHECK_STORAGE_KEY, JSON.stringify(fitCheck));
  }

  writeWorkspace({ ...readWorkspace(), fitCheck });
}

export function getLaunchKitResult() {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const raw = window.localStorage.getItem(LAUNCH_KIT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isLaunchKitResult(parsed)) {
        return parsed;
      }
    }
  } catch {
    const launchKit = readWorkspace().launchKit;
    return isLaunchKitResult(launchKit) ? launchKit : undefined;
  }

  const launchKit = readWorkspace().launchKit;
  return isLaunchKitResult(launchKit) ? launchKit : undefined;
}

export function saveLaunchKitResult(launchKit: LaunchKitResult) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(LAUNCH_KIT_STORAGE_KEY, JSON.stringify(launchKit));
  }

  writeWorkspace({ ...readWorkspace(), launchKit });
}

export function getFeeRoles() {
  return readWorkspace().feeRoles ?? [];
}

export function saveFeeRoles(feeRoles: FeeRoleInput[]) {
  writeWorkspace({ ...readWorkspace(), feeRoles });
}

export function getFeePlanResult() {
  return readWorkspace().feePlan;
}

export function saveFeePlanResult(feePlan: FeePlanResult) {
  writeWorkspace({ ...readWorkspace(), feePlan });
}

export function getWorkspace() {
  return readWorkspace();
}

export function clearWorkspace() {
  writeWorkspace({});
}
