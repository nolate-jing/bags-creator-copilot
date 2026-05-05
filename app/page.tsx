import Link from "next/link";

const features = [
  {
    title: "Project Fit Check",
    description: "Score whether a creator idea is clear, community-ready, and suitable for a Bags-style launch."
  },
  {
    title: "AI Launch Kit",
    description: "Generate pitch copy, project descriptions, creator story, roadmap, FAQ, and transparency notes."
  },
  {
    title: "Fee Sharing Planner",
    description: "Draft a simple role-based allocation plan for launch preparation without making financial promises."
  },
  {
    title: "Demo Script Generator",
    description: "Turn the project story into a short video script creators can use for launch demos and pitches."
  },
  {
    title: "Launch Checklist",
    description: "Export the required launch materials into one practical checklist and Markdown package."
  }
];

const whyItems = [
  "Creators need to explain the project before they explain tokens.",
  "Supporters need clear proof of work, roadmap, and community expectations.",
  "Teams need contributor roles and fee sharing drafts before public launch.",
  "Hackathon judges need to see the full launch flow without real API dependencies."
];

const previewStats = [
  ["Fit Score", "82 / 100"],
  ["Launch Kit", "Ready"],
  ["Fee Plan", "Drafted"],
  ["Export", "Markdown package"]
];

const previewSteps = ["Input project", "Check Bags fit", "Generate launch kit", "Export materials"];

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-14">
          <div>
            <p className="inline-flex rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-sm font-semibold text-mint">
              Bags Creator Copilot
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-ink sm:text-6xl">
              Turn creative ideas into Bags-ready launches.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Bags Creator Copilot helps non-Web3 creators prepare project descriptions, roadmaps, fee-sharing drafts,
              demo scripts, and launch checklists.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/create"
                className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                Start building
              </Link>
              <Link
                href="/learn"
                className="rounded-md border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-mint hover:text-mint"
              >
                Learn Bags basics
              </Link>
            </div>
            <div className="mt-7 flex max-w-2xl flex-wrap gap-3">
              {["No Web3 jargon", "Launch materials in minutes", "Built for creator onboarding"].map((item) => (
                <div key={item} className="rounded-full border border-slate-200 bg-paper px-4 py-2">
                  <p className="text-sm font-semibold text-ink">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-paper p-4 shadow-soft">
            <div className="rounded-lg border border-slate-100 bg-white p-5">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-mint">Creator Launch Preview</p>
                  <h2 className="mt-2 text-2xl font-bold text-ink">Indie Animation Project</h2>
                  <p className="mt-1 text-sm text-slate-500">Bags-ready launch workspace</p>
                </div>
                <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-semibold text-mint">
                  Demo
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {previewStats.map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-slate-200 bg-paper p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                    <p className="mt-2 text-lg font-bold text-ink">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-slate-200 p-4">
                <p className="text-sm font-semibold text-ink">Workflow</p>
                <div className="mt-3 space-y-2">
                  {previewSteps.map((step, index) => (
                    <div key={step} className="flex items-center gap-3 rounded-md bg-slate-50 px-3 py-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <p className="text-sm font-semibold text-ink">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-lg bg-ink p-4 text-white">
                <p className="text-sm font-semibold text-lemon">Next output</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  Project description, roadmap, demo script, social posts, and launch checklist.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-10 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="section-card">
          <h2 className="text-2xl font-bold text-ink">Problem</h2>
          <p className="mt-3 leading-7 text-slate-600">
            Non-Web3 creators often have strong characters, music, games, videos, communities, and prototypes, but
            the launch language is unfamiliar. Tokens, fee sharing, contributor roles, roadmaps, and transparency
            expectations can make a good creative project feel too hard to publish.
          </p>
        </div>
        <div className="section-card">
          <h2 className="text-2xl font-bold text-ink">Solution</h2>
          <p className="mt-3 leading-7 text-slate-600">
            Bags Creator Copilot turns a raw idea into Bags-ready launch materials. It structures the project context,
            runs a launch readiness analysis, drafts launch copy, plans contributor roles, and exports a practical
            package that creators can keep editing before launch.
          </p>
        </div>
      </section>

      <section className="bg-ink py-10 text-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-mint">Why Bags creators need this</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">A launch assistant before the launch page.</h2>
            <p className="mt-4 leading-7 text-slate-200">
              Bags-ready creators need more than an idea. They need a clear story, evidence of progress, contributor
              expectations, and launch materials that avoid confusing Web3 language.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {whyItems.map((item) => (
              <div key={item} className="rounded-lg border border-white/15 bg-white/5 p-5">
                <p className="leading-7 text-slate-100">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-ink">Core features</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-lg border border-slate-200 p-5 shadow-sm">
                <p className="font-semibold text-ink">{feature.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-ink">How it works</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {[
            "Describe the creator project",
            "Generate Bags fit analysis",
            "Create launch materials",
            "Export a launch prep package"
          ].map((step, index) => (
            <div key={step} className="section-card">
              <p className="text-sm font-semibold text-mint">Step {index + 1}</p>
              <p className="mt-2 font-semibold text-ink">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
