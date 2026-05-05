import type {
  FeePlanResult,
  FeeRoleInput,
  FitCheckResult,
  LaunchKitResult,
  ProjectInput
} from "@/lib/types";

export const demoProject: ProjectInput = {
  projectName: "Moon Rabbit Studio",
  creatorName: "Lina Chen",
  creatorType: "Independent animation creator",
  projectCategory: "Animated short series",
  projectStage: "Prototype and early community",
  shortDescription:
    "A cozy sci-fi animated short series about a rabbit mechanic repairing memories on abandoned moons.",
  targetAudience: "Animation fans, cozy sci-fi communities, indie creator supporters",
  currentAssets: "Character sketches, one teaser animatic, soundtrack drafts, lore notes",
  communityStatus: "Small Discord with 180 members and weekly art updates on X",
  supportGoal: "Fund a polished pilot episode and reward early community contributors",
  contributorRoles: "Animator, background artist, composer, community lead, lore editor",
  longTermVision:
    "Build a community-backed animation universe with shorts, music drops, art books, and open collaboration prompts."
};

export function generateFitCheck(project: ProjectInput): FitCheckResult {
  const hasProjectName = project.projectName.trim().length > 0;
  const hasCategory = project.projectCategory.trim().length > 0;
  const hasStage = project.projectStage.trim().length > 0;
  const hasDescription = project.shortDescription.trim().length > 0;
  const hasAudience = project.targetAudience.trim().length > 0;
  const hasVision = project.longTermVision.trim().length > 0;
  const hasCommunity = project.communityStatus.trim().length > 0;
  const hasAssets = project.currentAssets.trim().length > 0;
  const hasSupportGoal = project.supportGoal.trim().length > 0;
  const hasContributors = project.contributorRoles.trim().length > 0;
  const coreFields = [hasProjectName, hasCategory, hasStage, hasDescription, hasAudience, hasVision];
  const bonusFields = [hasCommunity, hasAssets, hasSupportGoal, hasContributors];
  const coreCount = coreFields.filter(Boolean).length;
  const bonusCount = bonusFields.filter(Boolean).length;
  const hasCompleteCore = coreCount === coreFields.length;

  const rawScore = (hasCompleteCore ? 65 : 24 + coreCount * 7) + bonusCount * 4 + (hasAssets && hasCommunity ? 2 : 0);
  const score = Math.min(88, Math.max(0, rawScore));
  const creatorReadinessScore = Math.min(
    100,
    50 + (hasProjectName ? 8 : 0) + (hasDescription ? 12 : 0) + (hasAssets ? 14 : 0) + (hasVision ? 10 : 0)
  );
  const communityPotentialScore = Math.min(
    100,
    42 + (hasAudience ? 14 : 0) + (hasCommunity ? 18 : 0) + (hasSupportGoal ? 8 : 0) + (hasContributors ? 8 : 0)
  );
  const tokenizedSuitabilityScore = Math.min(
    100,
    40 + (hasCategory ? 10 : 0) + (hasStage ? 8 : 0) + (hasSupportGoal ? 12 : 0) + (hasContributors ? 12 : 0)
  );
  const fitLevel = score >= 80 ? "Strong" : score >= 60 ? "Medium" : "Weak";
  const name = project.projectName || "This project";
  const category = project.projectCategory || "creative project";

  return {
    score,
    fitLevel,
    creatorReadiness: {
      score: Math.min(100, creatorReadinessScore),
      summary: hasAssets
        ? "The creator has tangible proof-of-work that can anchor a launch page."
        : "The creator should collect visible proof-of-work before asking supporters to evaluate the launch."
    },
    communityPotential: {
      score: Math.min(100, communityPotentialScore),
      summary: hasCommunity
        ? "There is early community context that can be turned into launch momentum."
        : "The community story is still early and needs a clear pre-launch engagement plan."
    },
    tokenizedProjectSuitability: {
      score: Math.min(100, tokenizedSuitabilityScore),
      summary: hasContributors
        ? "The project has contributor roles that make a tokenized creator launch easier to explain."
        : "The project needs clearer contributor roles before tokenized launch mechanics will feel credible."
    },
    whyFits: [
      `${name} has a clear creative identity that can be explained without Web3 jargon.`,
      `The project category, ${category}, works well for community-backed launch storytelling.`,
      hasAssets
        ? "Existing assets give supporters something concrete to evaluate before launch."
        : "The idea can become Bags-ready once early visuals, samples, or prototypes are collected.",
      hasCommunity
        ? "There is already early community context, which helps make a launch feel participatory."
      : "The project can still fit Bags if a simple pre-launch community plan is created."
    ],
    improvements: [
      "Prepare a concise launch page with the project promise, current progress, and creator background.",
      "Collect proof-of-work materials such as sketches, demos, short clips, screenshots, or behind-the-scenes notes.",
      "Define contributor roles before launch so fee sharing conversations stay transparent.",
      "Write a public roadmap with near-term deliverables and realistic update cadence."
    ],
    missingMaterials: [
      hasAssets ? "Polished logo or launch thumbnail" : "Visual/audio/demo proof-of-work",
      "Public launch description",
      "Demo video or short walkthrough",
      hasCommunity ? "Community rules and update cadence" : "Initial community channel and engagement plan",
      "Contributor role definitions",
      "Transparency statement"
    ],
    riskNotes: [
      "Supporters may not understand what is ready now versus what is still experimental.",
      "Fee sharing expectations can become unclear if roles and contribution windows are not documented.",
      "The launch should avoid language that implies investment returns or financial promises.",
      "Missing visual assets, timeline details, or community rules may weaken launch confidence."
    ],
    recommendedNextStep:
      fitLevel === "Strong"
        ? "Move to Launch Kit generation and turn this project into public-facing launch copy."
        : fitLevel === "Medium"
          ? "Strengthen the missing materials list, then regenerate the fit check before writing launch copy."
          : "Return to the project input and clarify assets, audience, community status, support goal, and contributor roles.",
    positioning: `${name} should be positioned as a creator-led ${category} launch where supporters help turn an existing creative direction into a public release.`,
    risks: [
      "Supporters may not understand what is ready now versus what is still experimental.",
      "Fee sharing expectations can become unclear if roles and contribution windows are not documented.",
      "The launch should avoid language that implies investment returns or financial promises.",
      "Missing visual assets, timeline details, or community rules may weaken launch confidence."
    ]
  };
}

export function generateLaunchKit(project: ProjectInput, fitCheck?: FitCheckResult): LaunchKitResult {
  const name = project.projectName || "Untitled Creator Project";
  const creator = project.creatorName || "the creator";
  const category = project.projectCategory || "creative project";
  const fitLevel = fitCheck?.fitLevel ? `${fitCheck.fitLevel} fit` : "fit check pending";
  const nextStep =
    fitCheck?.recommendedNextStep ||
    "Complete the fit check when possible, then refine this launch kit with the missing materials list.";
  const bagsProjectDescription = `${name} is a creator-led ${category} prepared for a Bags-style launch. The project starts from ${project.shortDescription || "a clear creative concept"} and focuses on transparent progress, community participation, and practical contributor coordination. Current stage: ${project.projectStage || "early preparation"}. Fit context: ${fitLevel}. Recommended preparation step: ${nextStep}`;

  return {
    bagsProjectDescription,
    oneLinePitch: `${name} is a creator-led ${category} inviting early supporters to follow the build and help shape the next public milestone.`,
    shortDescription:
      project.shortDescription ||
      `${name} is an early-stage creative launch built for supporters who want transparent progress and community participation.`,
    longDescription: bagsProjectDescription,
    creatorStory: `${creator} is building from a simple belief: creative projects become stronger when early supporters can see the process, understand the tradeoffs, and contribute in practical ways. ${name} is designed to make that relationship more transparent from the beginning.`,
    roadmap30: [
      "Publish the Bags project description, one-line pitch, and current asset preview.",
      "Share weekly creator updates with progress notes, screenshots, clips, or drafts.",
      "Confirm contributor roles, responsibilities, and the launch communication rhythm."
    ],
    roadmap90: [
      "Release the first polished creative milestone based on the support goal.",
      "Host community feedback sessions and document requested improvements.",
      "Publish a transparent production progress recap and scope update."
    ],
    roadmap180: [
      "Deliver a larger public release or showcase package.",
      "Expand the contributor system for recurring creative support.",
      "Prepare the next launch cycle with lessons from the first community-backed phase."
    ],
    communityPlan: [
      "Use one primary community channel for updates and questions.",
      "Post weekly proof-of-work updates with images, clips, builds, drafts, or changelogs.",
      "Create contributor guidelines so people know how to help without confusion.",
      "Keep launch language focused on participation, access, transparency, and creative progress."
    ],
    supporterFaq: [
      {
        question: "Do I need to understand Web3 to support this project?",
        answer: "No. The launch materials should explain the project in simple creative terms first."
      },
      {
        question: "What will supporters see after launch?",
        answer: "Supporters should receive regular progress updates, milestone previews, and clear notes about what changed."
      },
      {
        question: "Is this a promise of upside or resale value?",
        answer: "No. This launch draft is about creative participation, transparency, and project updates."
      }
    ],
    transparencyStatement:
      "This project will share progress, known risks, contributor roles, and roadmap changes openly. Timelines may change as production needs become clearer, and any major scope changes will be communicated to the community. Supporters should evaluate the creative work, roadmap, and transparency practices rather than expecting price-based outcomes.",
    demoVideoScript: `Opening: Meet ${name}, a ${category} by ${creator}.\nProblem: Independent creators often have strong ideas but weak launch materials.\nSolution: This launch turns the idea, assets, roadmap, and contributor roles into a clear community-backed plan.\nProof: Show current assets, community activity, and the next milestone.\nCall to action: Follow the project, review the roadmap, and join the community if you want to support the next creative milestone.`,
    socialPostDrafts: [
      `We are preparing ${name} for a Bags-ready creator launch. The goal is simple: show the work, explain the roadmap, and invite the right early community feedback.`,
      `${name} is moving from raw idea to launch materials: project description, roadmap, contributor roles, transparency notes, and a short demo script.`,
      `Building in public update: ${name} now has a clearer launch kit. Next step is tightening the community plan and preparing the first milestone preview.`
    ]
  };
}

export function generateFeePlan(roles: FeeRoleInput[]): FeePlanResult {
  const activeRoles = roles.filter((role) => role.role.trim() || role.person.trim() || role.contribution.trim());
  const fallbackRoles =
    activeRoles.length > 0
      ? activeRoles
      : [
          {
            id: "creator",
            role: "Creator lead",
            person: "Project owner",
            contribution: "Concept, direction, production, public updates"
          },
          {
            id: "community",
            role: "Community lead",
            person: "TBD",
            contribution: "Community operations and launch communication"
          }
        ];

  const base = Math.floor(100 / fallbackRoles.length);
  const allocations = fallbackRoles.map((role, index) => ({
    role: role.role || "Contributor",
    person: role.person || "TBD",
    allocation: index === fallbackRoles.length - 1 ? 100 - base * (fallbackRoles.length - 1) : base,
    rationale: role.contribution || "Allocation should reflect documented contribution and ongoing responsibility."
  }));

  return {
    allocations,
    explanationByRole: allocations.map(
      (item) =>
        `${item.role} (${item.person}) receives ${item.allocation}% in this draft because their contribution should be visible before launch and reviewed as responsibilities change.`
    ),
    conservativePlan: allocations.map((item) => ({
      ...item,
      allocation: Math.max(5, Math.round(item.allocation * 0.75))
    })),
    risks: [
      "The team may overestimate future contributions before work is delivered.",
      "Roles can change after launch, so the plan needs a review process.",
      "Public messaging should avoid implying price-based outcomes.",
      "Legal, tax, and platform-specific requirements are not covered by this planning draft."
    ],
    disclaimer:
      "This is not financial advice. This is a planning draft for creator launch preparation."
  };
}
