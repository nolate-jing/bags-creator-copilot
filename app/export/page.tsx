"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { EmptyState } from "@/components/EmptyState";
import { LaunchChecklist } from "@/components/LaunchChecklist";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { StepProgress } from "@/components/StepProgress";
import { exportWorkspaceMarkdown } from "@/lib/exportMarkdown";
import { getFeePlanResult, getFitCheckResult, getLaunchKitResult, getProjectInput } from "@/lib/storage";
import type {
  FeePlanResult,
  FitCheckResult,
  LaunchChecklistState,
  LaunchKitResult,
  ProjectInput,
  StoredWorkspace
} from "@/lib/types";

type MissingCardProps = {
  title: string;
  description: string;
  href: string;
  label: string;
};

function MissingCard({ title, description, href, label }: MissingCardProps) {
  return (
    <div className="rounded-lg border border-coral/30 bg-coral/10 p-4">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:text-coral"
      >
        {label}
      </Link>
    </div>
  );
}

function listText(items?: string[]) {
  return items?.join("\n") || "Not generated yet";
}

export default function ExportPage() {
  const [project, setProject] = useState<ProjectInput>();
  const [fitCheck, setFitCheck] = useState<FitCheckResult>();
  const [launchKit, setLaunchKit] = useState<LaunchKitResult>();
  const [feePlan, setFeePlan] = useState<FeePlanResult>();
  const [checklistState, setChecklistState] = useState<LaunchChecklistState>({});

  const workspace: StoredWorkspace = useMemo(
    () => ({ project, fitCheck, launchKit, feePlan }),
    [project, fitCheck, launchKit, feePlan]
  );
  const markdown = exportWorkspaceMarkdown(workspace, checklistState);
  const handleChecklistChange = useCallback((state: LaunchChecklistState) => {
    setChecklistState(state);
  }, []);

  useEffect(() => {
    setProject(getProjectInput());
    setFitCheck(getFitCheckResult());
    setLaunchKit(getLaunchKitResult());
    setFeePlan(getFeePlanResult());
  }, []);

  function downloadMarkdown() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${project?.projectName || "bags-creator-copilot"}-launch-export.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!project) {
    return (
      <div className="container-page py-10">
        <StepProgress current="/export" />
        <EmptyState
          title="No project input found"
          description="No project input found. Start from Create to build your launch kit."
          actionLabel="Go to Create"
          actionHref="/create"
        />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <StepProgress current="/export" />
      <PageHeader
        eyebrow="Step 5"
        title="Export launch preparation"
        description="Review saved project inputs, generated launch materials, fee planning, checklist status, and export a Markdown launch package."
      />

      <section className="section-card mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Project overview</p>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project Name</p>
            <p className="mt-1 font-semibold text-ink">{project.projectName || "Untitled project"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project Category</p>
            <p className="mt-1 font-semibold text-ink">{project.projectCategory || "Not provided"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project Stage</p>
            <p className="mt-1 font-semibold text-ink">{project.projectStage || "Not provided"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Target Audience</p>
            <p className="mt-1 font-semibold text-ink">{project.targetAudience || "Not provided"}</p>
          </div>
        </div>
      </section>

      {(!fitCheck || !launchKit || !feePlan) && (
        <section className="mb-6 grid gap-4 md:grid-cols-3">
          {!fitCheck && (
            <MissingCard
              title="Fit Check missing"
              description="Generate the Bags readiness analysis before final export."
              href="/fit-check"
              label="Go to Fit Check"
            />
          )}
          {!launchKit && (
            <MissingCard
              title="Launch Kit missing"
              description="Generate project description, roadmap, demo script, and social posts."
              href="/launch-kit"
              label="Go to Launch Kit"
            />
          )}
          {!feePlan && (
            <MissingCard
              title="Fee Planner missing"
              description="Generate the draft fee sharing plan and disclaimer."
              href="/fee-planner"
              label="Go to Fee Planner"
            />
          )}
        </section>
      )}

      <div className="mb-6 flex flex-wrap gap-3">
        <CopyButton value={markdown} label="Copy All" />
        <CopyButton value={launchKit?.bagsProjectDescription || "Bags Project Description not generated yet."} label="Copy Bags Project Description" />
        <CopyButton value={launchKit?.demoVideoScript || "Demo Video Script not generated yet."} label="Copy Demo Video Script" />
        <button
          type="button"
          onClick={downloadMarkdown}
          className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Export Markdown
        </button>
      </div>

      <div className="grid gap-5">
        <ResultCard title="Launch Checklist">
          <LaunchChecklist onChange={handleChecklistChange} />
        </ResultCard>

        <ResultCard title="Fit Check Summary">
          {fitCheck ? (
            <div className="space-y-3">
              <p className="text-3xl font-bold text-mint">{fitCheck.score}/100</p>
              <p className="font-semibold text-ink">{fitCheck.fitLevel}</p>
              <p>{fitCheck.recommendedNextStep}</p>
            </div>
          ) : (
            <p>No fit check generated yet.</p>
          )}
        </ResultCard>

        <ResultCard title="Launch Kit Summary">
          {launchKit ? (
            <div className="space-y-3">
              <p className="font-semibold text-ink">{launchKit.oneLinePitch}</p>
              <p>{launchKit.bagsProjectDescription}</p>
            </div>
          ) : (
            <p>No launch kit generated yet.</p>
          )}
        </ResultCard>

        <ResultCard title="Fee Sharing Plan Summary">
          {feePlan ? (
            <ul className="list-disc space-y-2 pl-5">
              {feePlan.allocations.map((item) => (
                <li key={`${item.role}-${item.person}`}>
                  {item.role} ({item.person}): {item.allocation}% - {item.rationale}
                </li>
              ))}
            </ul>
          ) : (
            <p>No fee sharing plan generated yet.</p>
          )}
        </ResultCard>

        <ResultCard title="Demo Video Script" copyValue={launchKit?.demoVideoScript}>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-6">
            {launchKit?.demoVideoScript || "No demo video script generated yet."}
          </pre>
        </ResultCard>

        <ResultCard title="Social Post Drafts" copyValue={listText(launchKit?.socialPostDrafts)}>
          {launchKit ? (
            <div className="space-y-3">
              {launchKit.socialPostDrafts.map((post) => (
                <p key={post} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                  {post}
                </p>
              ))}
            </div>
          ) : (
            <p>No social post drafts generated yet.</p>
          )}
        </ResultCard>

        <ResultCard title="Markdown Preview">
          <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-4 text-xs leading-6 text-slate-100">
            {markdown}
          </pre>
        </ResultCard>
      </div>
    </div>
  );
}
