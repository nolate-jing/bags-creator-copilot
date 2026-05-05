"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { StepProgress } from "@/components/StepProgress";
import { generateLaunchKit } from "@/lib/mockGenerators";
import { getFitCheckResult, getLaunchKitResult, getProjectInput, saveLaunchKitResult } from "@/lib/storage";
import type { FitCheckResult, LaunchKitResult, ProjectInput } from "@/lib/types";

export default function LaunchKitPage() {
  const [project, setProject] = useState<ProjectInput>();
  const [fitCheck, setFitCheck] = useState<FitCheckResult>();
  const [result, setResult] = useState<LaunchKitResult>();
  const [continueWithoutFitCheck, setContinueWithoutFitCheck] = useState(false);

  useEffect(() => {
    const storedProject = getProjectInput();
    const storedFitCheck = getFitCheckResult();
    setProject(storedProject);
    setFitCheck(storedFitCheck);
    setResult(getLaunchKitResult());
  }, []);

  function generate() {
    if (!project) return;
    const nextResult = generateLaunchKit(project, fitCheck);
    setResult(nextResult);
    saveLaunchKitResult(nextResult);
  }

  if (!project) {
    return (
      <div className="container-page py-10">
        <StepProgress current="/launch-kit" />
        <EmptyState
          title="No project input yet"
          description="Create a project first so the launch kit can be generated from real context."
          actionLabel="Go to Create"
          actionHref="/create"
        />
      </div>
    );
  }

  const shouldShowFitCheckPrompt = !fitCheck && !continueWithoutFitCheck && !result;

  return (
    <div className="container-page py-10">
      <StepProgress current="/launch-kit" />
      <PageHeader
        eyebrow="Step 3"
        title="Bags launch kit"
        description="Generate AI-style launch copy, roadmap, community plan, FAQ, transparency statement, and demo video script."
      />

      <section className="section-card mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Project context</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project</p>
            <p className="mt-1 font-semibold text-ink">{project.projectName || "Untitled project"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Category</p>
            <p className="mt-1 font-semibold text-ink">{project.projectCategory || "Not provided"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Fit Check</p>
            <p className="mt-1 font-semibold text-ink">
              {fitCheck ? `${fitCheck.score}/100 - ${fitCheck.fitLevel}` : "Not generated yet"}
            </p>
          </div>
        </div>
      </section>

      {shouldShowFitCheckPrompt ? (
        <section className="section-card mb-6 border-coral/40 bg-coral/10">
          <h2 className="text-lg font-semibold text-ink">Fit Check has not been generated yet</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Fit Check has not been generated yet. You can still generate a launch kit, but we recommend completing the
            fit check first.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/fit-check"
              className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Go to Fit Check
            </Link>
            <button
              type="button"
              onClick={() => setContinueWithoutFitCheck(true)}
              className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-coral hover:text-coral"
            >
              Continue Anyway
            </button>
          </div>
        </section>
      ) : (
        <div className="mb-6">
          <button
            type="button"
            onClick={generate}
            className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {result ? "Regenerate Launch Kit" : "Generate Launch Kit"}
          </button>
        </div>
      )}

      {result ? (
        <div className="grid gap-5">
          <ResultCard title="Bags Project Description" copyValue={result.bagsProjectDescription}>
            <p>{result.bagsProjectDescription}</p>
          </ResultCard>
          <ResultCard title="One-line Pitch" copyValue={result.oneLinePitch}>
            <p>{result.oneLinePitch}</p>
          </ResultCard>
          <ResultCard title="Creator Story" copyValue={result.creatorStory}>
            <p>{result.creatorStory}</p>
          </ResultCard>
          <ResultCard title="30-day Roadmap" copyValue={result.roadmap30.join("\n")}>
            <ul className="list-disc space-y-2 pl-5">{result.roadmap30.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="90-day Roadmap" copyValue={result.roadmap90.join("\n")}>
            <ul className="list-disc space-y-2 pl-5">{result.roadmap90.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="180-day Roadmap" copyValue={result.roadmap180.join("\n")}>
            <ul className="list-disc space-y-2 pl-5">{result.roadmap180.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="Community Plan" copyValue={result.communityPlan.join("\n")}>
            <ul className="list-disc space-y-2 pl-5">{result.communityPlan.map((item) => <li key={item}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard
            title="Supporter FAQ"
            copyValue={result.supporterFaq.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`).join("\n\n")}
          >
            <div className="space-y-4">
              {result.supporterFaq.map((faq) => (
                <div key={faq.question}>
                  <p className="font-semibold text-ink">{faq.question}</p>
                  <p className="mt-1 text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </ResultCard>
          <ResultCard title="Transparency Statement" copyValue={result.transparencyStatement}>
            <p>{result.transparencyStatement}</p>
          </ResultCard>
          <ResultCard title="Demo Video Script" copyValue={result.demoVideoScript}>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-6">{result.demoVideoScript}</pre>
          </ResultCard>
          <ResultCard title="Social Post Drafts" copyValue={result.socialPostDrafts.join("\n\n")}>
            <div className="space-y-3">
              {result.socialPostDrafts.map((post) => (
                <p key={post} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                  {post}
                </p>
              ))}
            </div>
          </ResultCard>
          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={generate}
              className="rounded-md border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-mint hover:text-mint"
            >
              Regenerate Launch Kit
            </button>
            <Link
              href="/fee-planner"
              className="rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Continue to Fee Planner
            </Link>
          </div>
        </div>
      ) : (
        !shouldShowFitCheckPrompt && (
          <EmptyState title="Ready to generate" description="Click Generate Launch Kit to create Bags-ready launch materials from your saved project input." />
        )
      )}
    </div>
  );
}
