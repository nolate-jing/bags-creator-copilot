"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { FeePlanTable } from "@/components/FeePlanTable";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { StepProgress } from "@/components/StepProgress";
import { generateFeePlan } from "@/lib/mockGenerators";
import { getFeePlanResult, getFeeRoles, saveFeePlanResult, saveFeeRoles } from "@/lib/storage";
import type { FeePlanResult, FeeRoleInput } from "@/lib/types";

const initialRoles: FeeRoleInput[] = [
  { id: "role-1", role: "Creator lead", person: "", contribution: "" },
  { id: "role-2", role: "Community lead", person: "", contribution: "" },
  { id: "role-3", role: "Technical support", person: "", contribution: "" }
];

export default function FeePlannerPage() {
  const [roles, setRoles] = useState<FeeRoleInput[]>(initialRoles);
  const [result, setResult] = useState<FeePlanResult>();

  useEffect(() => {
    const storedRoles = getFeeRoles();
    setRoles(storedRoles.length > 0 ? storedRoles : initialRoles);
    setResult(getFeePlanResult());
  }, []);

  function updateRole(id: string, key: keyof FeeRoleInput, value: string) {
    setRoles((current) => current.map((role) => (role.id === id ? { ...role, [key]: value } : role)));
  }

  function addRole() {
    setRoles((current) => [
      ...current,
      { id: `role-${Date.now()}`, role: "", person: "", contribution: "" }
    ]);
  }

  function generate() {
    saveFeeRoles(roles);
    const nextResult = generateFeePlan(roles);
    setResult(nextResult);
    saveFeePlanResult(nextResult);
  }

  return (
    <div className="container-page py-10">
      <StepProgress current="/fee-planner" />
      <PageHeader
        eyebrow="Step 4"
        title="Fee sharing planner"
        description="Draft a simple contributor allocation plan for launch preparation. Keep it transparent, conservative, and easy to review."
      />

      <div className="mb-6 rounded-lg border-2 border-coral bg-coral/10 p-4 text-sm font-semibold text-ink">
        This is not financial advice. This is a planning draft for creator launch preparation.
      </div>

      <section className="section-card">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-ink">Team roles</h2>
          <button
            type="button"
            onClick={addRole}
            className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-mint hover:text-mint"
          >
            Add role
          </button>
        </div>
        <div className="grid gap-4">
          {roles.map((role) => (
            <div key={role.id} className="grid gap-3 rounded-lg border border-slate-200 p-4 md:grid-cols-3">
              <input
                value={role.role}
                onChange={(event) => updateRole(role.id, "role", event.target.value)}
                placeholder="Role"
                className="rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-mint focus:ring-2 focus:ring-mint/20"
              />
              <input
                value={role.person}
                onChange={(event) => updateRole(role.id, "person", event.target.value)}
                placeholder="Person or TBD"
                className="rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-mint focus:ring-2 focus:ring-mint/20"
              />
              <input
                value={role.contribution}
                onChange={(event) => updateRole(role.id, "contribution", event.target.value)}
                placeholder="Contribution"
                className="rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-mint focus:ring-2 focus:ring-mint/20"
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={generate}
          className="mt-5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          {result ? "Regenerate fee plan" : "Generate fee plan"}
        </button>
      </section>

      <div className="mt-6">
        {result ? (
          <div className="grid gap-5">
            <ResultCard title="Suggested allocation table">
              <FeePlanTable allocations={result.allocations} />
            </ResultCard>
            <ResultCard title="Explanation by role">
              <ul className="list-disc space-y-2 pl-5">{result.explanationByRole.map((item) => <li key={item}>{item}</li>)}</ul>
            </ResultCard>
            <ResultCard title="Alternative conservative plan">
              <FeePlanTable allocations={result.conservativePlan} />
            </ResultCard>
            <ResultCard title="Risks">
              <ul className="list-disc space-y-2 pl-5">{result.risks.map((item) => <li key={item}>{item}</li>)}</ul>
            </ResultCard>
            <ResultCard title="Disclaimer">
              <p>{result.disclaimer}</p>
            </ResultCard>
            <div className="flex justify-end">
              <Link
                href="/export"
                className="rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Continue to Export
              </Link>
            </div>
          </div>
        ) : (
          <EmptyState title="Ready to plan" description="Add or edit contributor roles, then generate a fee sharing planning draft." />
        )}
      </div>
    </div>
  );
}
