"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { StepProgress } from "@/components/StepProgress";
import { generateFitCheck } from "@/lib/mockGenerators";
import { getFitCheckResult, getProjectInput, saveFitCheckResult } from "@/lib/storage";
import type { FitCheckResult, ProjectInput } from "@/lib/types";

function resultToText(result: FitCheckResult) {
  return `Bags Fit Score: ${result.score}
Fit Level: ${result.fitLevel}

Creator Readiness: ${result.creatorReadiness.score}/100
${result.creatorReadiness.summary}

Community Potential: ${result.communityPotential.score}/100
${result.communityPotential.summary}

Tokenized Project Suitability: ${result.tokenizedProjectSuitability.score}/100
${result.tokenizedProjectSuitability.summary}

Why this fits:
${result.whyFits.map((item) => `- ${item}`).join("\n")}

What to improve:
${result.improvements.map((item) => `- ${item}`).join("\n")}

Missing Materials:
${result.missingMaterials.map((item) => `- ${item}`).join("\n")}

Risk Notes:
${result.riskNotes.map((item) => `- ${item}`).join("\n")}

Recommended Next Step:
${result.recommendedNextStep}`;
}

export default function FitCheckPage() {
  const [project, setProject] = useState<ProjectInput>();
  const [result, setResult] = useState<FitCheckResult>();

  useEffect(() => {
    const storedProject = getProjectInput();
    setProject(storedProject);
    setResult(getFitCheckResult());
  }, []);

  function generate() {
    if (!project) return;
    const nextResult = generateFitCheck(project);
    setResult(nextResult);
    saveFitCheckResult(nextResult);
  }

  if (!project) {
    return (
      <div className="container-page py-10">
        <StepProgress current="/fit-check" />
        <EmptyState
          title="No project input yet"
          description="No project input was found in localStorage. Go back to Create, fill in the project context, then return here to generate the Bags fit check."
          actionLabel="Go to Create"
          actionHref="/create"
        />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <StepProgress current="/fit-check" />
      <PageHeader
        eyebrow="Step 2"
        title="Bags project fit check"
        description="Generate a launch readiness analysis for the creator project. This is an MVP planning draft, not platform approval."
      />

      <section className="section-card mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Project summary</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project Name</p>
            <p className="mt-1 font-semibold text-ink">{project.projectName || "Untitled project"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project Type</p>
            <p className="mt-1 font-semibold text-ink">{project.projectCategory || project.creatorType || "Not provided"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project Stage</p>
            <p className="mt-1 font-semibold text-ink">{project.projectStage || "Not provided"}</p>
          </div>
        </div>
      </section>

      <div className="mb-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={generate}
          className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          {result ? "Regenerate" : "Generate Fit Check"}
        </button>
        {result ? <CopyButton value={resultToText(result)} label="Copy Result" /> : null}
      </div>

      {result ? (
        <div className="grid gap-5">
          <div className="section-card grid gap-6 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Bags Fit Score</p>
              <p className="mt-2 text-7xl font-bold text-mint">{result.score}</p>
              <p className="mt-1 text-sm text-slate-500">out of 100</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Fit Level</p>
              <p className="mt-2 text-3xl font-bold text-ink">{result.fitLevel}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This score estimates whether the creator has enough clarity, community context, and tokenized
                project structure to continue preparing a Bags launch.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Creator Readiness", result.creatorReadiness],
              ["Community Potential", result.communityPotential],
              ["Tokenized Project Suitability", result.tokenizedProjectSuitability]
            ].map(([title, item]) => (
              <ResultCard key={title as string} title={title as string}>
                <p className="text-3xl font-bold text-mint">{(item as { score: number }).score}</p>
                <p className="mt-3">{(item as { summary: string }).summary}</p>
              </ResultCard>
            ))}
          </div>

          <ResultCard title="Why this project fits Bags">
            <ul className="list-disc space-y-2 pl-5">{result.whyFits.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="What to improve before launch">
            <ul className="list-disc space-y-2 pl-5">{result.improvements.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="Missing Materials">
            <ul className="list-disc space-y-2 pl-5">{result.missingMaterials.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="Risk Notes">
            <ul className="list-disc space-y-2 pl-5">{result.riskNotes.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="Recommended Next Step">
            <p>{result.recommendedNextStep}</p>
          </ResultCard>
          <div className="flex justify-end">
            <Link
              href="/launch-kit"
              className="rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Continue to Launch Kit
            </Link>
          </div>
        </div>
      ) : (
        <EmptyState title="Ready to generate" description="Click Generate Fit Check to create a Bags launch readiness analysis from the saved project input." />
      )}
    </div>
  );
}
