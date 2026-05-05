import type { LaunchChecklistState, StoredWorkspace } from "@/lib/types";

const checklist = [
  "Project name",
  "Project description",
  "Logo",
  "Demo video",
  "Roadmap",
  "Community plan",
  "Social posts",
  "Contributor roles",
  "Transparency statement",
  "GitHub link",
  "Website link",
  "Bags launch preparation"
];

function list(items?: string[]) {
  return items?.map((item) => `- ${item}`).join("\n") || "- Not generated yet";
}

function checklistMarkdown(state: LaunchChecklistState = {}) {
  return checklist.map((item) => `- [${state[item] ? "x" : " "}] ${item}`).join("\n");
}

export function exportWorkspaceMarkdown(workspace: StoredWorkspace, checklistState: LaunchChecklistState = {}) {
  const { project, fitCheck, launchKit, feePlan } = workspace;

  return `# ${project?.projectName || "Bags Creator Copilot Export"}

## Project Overview

- Project Name: ${project?.projectName || "Not provided"}
- Creator Name: ${project?.creatorName || "Not provided"}
- Project Category: ${project?.projectCategory || "Not provided"}
- Project Stage: ${project?.projectStage || "Not provided"}
- Target Audience: ${project?.targetAudience || "Not provided"}
- Support Goal: ${project?.supportGoal || "Not provided"}

${launchKit?.bagsProjectDescription || project?.shortDescription || "Project description not generated yet."}

## Bags Fit Check

- Score: ${fitCheck?.score ?? "Not generated"}/100
- Fit Level: ${fitCheck?.fitLevel || "Not generated"}
- Creator Readiness: ${fitCheck?.creatorReadiness.score ?? "Not generated"}/100
- Community Potential: ${fitCheck?.communityPotential.score ?? "Not generated"}/100
- Tokenized Project Suitability: ${fitCheck?.tokenizedProjectSuitability.score ?? "Not generated"}/100

### Why This Fits
${list(fitCheck?.whyFits)}

### What To Improve
${list(fitCheck?.improvements)}

### Risk Notes
${list(fitCheck?.riskNotes)}

### Recommended Next Step
${fitCheck?.recommendedNextStep || "Not generated yet"}

## Launch Materials

### One-line Pitch
${launchKit?.oneLinePitch || "Not generated yet"}

### Creator Story
${launchKit?.creatorStory || "Not generated yet"}

### Transparency Statement
${launchKit?.transparencyStatement || "Not generated yet"}

## Roadmap

### 30 Days
${list(launchKit?.roadmap30)}

### 90 Days
${list(launchKit?.roadmap90)}

### 180 Days
${list(launchKit?.roadmap180)}

## Community Plan
${list(launchKit?.communityPlan)}

### Supporter FAQ
${launchKit?.supporterFaq.map((faq) => `- Q: ${faq.question}\n  A: ${faq.answer}`).join("\n") || "- Not generated yet"}

## Fee Sharing Plan

${feePlan?.allocations.map((item) => `- ${item.role} (${item.person}): ${item.allocation}% - ${item.rationale}`).join("\n") || "- Not generated yet"}

### Notes
${feePlan?.explanationByRole.map((item) => `- ${item}`).join("\n") || "- Not generated yet"}

### Risks
${list(feePlan?.risks)}

## Demo Video Script
${launchKit?.demoVideoScript || "Not generated yet"}

## Social Posts
${list(launchKit?.socialPostDrafts)}

## Launch Checklist

${checklistMarkdown(checklistState)}

## Disclaimer

${feePlan?.disclaimer || "This is not financial advice. This is a planning draft for creator launch preparation."}

This export is generated for creator launch preparation in the MVP demo environment. It does not connect to a real AI API or Bags API, and it should not be treated as legal, tax, or financial advice.
`;
}

export { checklist as launchChecklistLabels };
