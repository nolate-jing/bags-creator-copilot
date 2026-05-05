"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { demoProject } from "@/lib/mockGenerators";
import { getProjectInput, saveProjectInput } from "@/lib/storage";
import type { ProjectInput } from "@/lib/types";

const emptyProject: ProjectInput = {
  projectName: "",
  creatorName: "",
  creatorType: "",
  projectCategory: "",
  projectStage: "",
  shortDescription: "",
  targetAudience: "",
  currentAssets: "",
  communityStatus: "",
  supportGoal: "",
  contributorRoles: "",
  longTermVision: ""
};

const fields: Array<{
  key: keyof ProjectInput;
  label: string;
  type: "input" | "textarea";
  placeholder: string;
}> = [
  { key: "projectName", label: "Project Name", type: "input", placeholder: "Moon Rabbit Studio" },
  { key: "creatorName", label: "Creator Name", type: "input", placeholder: "Lina Chen" },
  { key: "creatorType", label: "Creator Type", type: "input", placeholder: "Independent animation creator" },
  { key: "projectCategory", label: "Project Category", type: "input", placeholder: "Animation, music, game, comic, AI content" },
  { key: "projectStage", label: "Project Stage", type: "input", placeholder: "Idea, prototype, early community, ready to launch" },
  { key: "shortDescription", label: "Short Description", type: "textarea", placeholder: "Describe the project in 2-3 sentences" },
  { key: "targetAudience", label: "Target Audience", type: "textarea", placeholder: "Who should care about this project?" },
  { key: "currentAssets", label: "Current Assets", type: "textarea", placeholder: "Sketches, demos, clips, GitHub, songs, community posts" },
  { key: "communityStatus", label: "Community Status", type: "textarea", placeholder: "Discord, X, YouTube, newsletter, current supporters" },
  { key: "supportGoal", label: "Support Goal", type: "textarea", placeholder: "What should community support help unlock?" },
  { key: "contributorRoles", label: "Contributor Roles", type: "textarea", placeholder: "Artist, developer, composer, community lead..." },
  { key: "longTermVision", label: "Long-term Vision", type: "textarea", placeholder: "What could this become in 6-18 months?" }
];

export function ProjectForm() {
  const router = useRouter();
  const [project, setProject] = useState<ProjectInput>(emptyProject);

  useEffect(() => {
    setProject(getProjectInput() ?? emptyProject);
  }, []);

  function updateField(key: keyof ProjectInput, value: string) {
    setProject((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveProjectInput(project);
    router.push("/fit-check");
  }

  return (
    <form onSubmit={handleSubmit} className="section-card">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-ink">Project input</h2>
          <p className="mt-1 text-sm text-slate-600">Save the raw creator context before generating launch materials.</p>
        </div>
        <button
          type="button"
          onClick={() => setProject(demoProject)}
          className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-coral hover:text-coral"
        >
          Use Demo Animation Project
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field.key} className={field.type === "textarea" ? "md:col-span-2" : ""}>
            <span className="text-sm font-semibold text-ink">{field.label}</span>
            {field.type === "input" ? (
              <input
                value={project[field.key]}
                onChange={(event) => updateField(field.key, event.target.value)}
                placeholder={field.placeholder}
                className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-mint focus:ring-2 focus:ring-mint/20"
              />
            ) : (
              <textarea
                value={project[field.key]}
                onChange={(event) => updateField(field.key, event.target.value)}
                placeholder={field.placeholder}
                rows={3}
                className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-mint focus:ring-2 focus:ring-mint/20"
              />
            )}
          </label>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Continue
        </button>
      </div>
    </form>
  );
}
