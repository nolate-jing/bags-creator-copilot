import { PageHeader } from "@/components/PageHeader";

const lessons = [
  {
    title: "What is Bags?",
    body: "Bags is a platform where creators, artists, and project teams can prepare and launch tokenized projects. For a creator, the important part is not the jargon. It is having a clear project story, roadmap, community plan, and launch materials."
  },
  {
    title: "What is a tokenized project?",
    body: "A tokenized project is a project with a token-based community layer. The token can help organize attention, participation, or project activity, but it should not be described as a guaranteed investment or a promise of profit."
  },
  {
    title: "What is a token?",
    body: "A token is a digital item connected to a project, community, or launch. In simple terms, it is a way to represent participation or access inside a digital ecosystem. It is not a guaranteed investment."
  },
  {
    title: "What is creator fee?",
    body: "Creator fee is a mechanism that may help creators receive fees from platform activity, depending on the platform rules. Creators should explain this carefully and avoid promising fixed outcomes."
  },
  {
    title: "What is fee sharing?",
    body: "Fee sharing is a way to plan contributor roles and transparent allocation. It helps teams discuss who did what and how project-related fees may be shared. It is not guaranteed profit."
  },
  {
    title: "What is BUIDL?",
    body: "In a hackathon context, BUIDL usually means the project submission or build page where teams show what they made. It is the place to explain the idea, show the demo, and make the project easy to understand."
  },
  {
    title: "What is a demo?",
    body: "A demo is a working prototype or walkthrough video. It does not have to be perfect. It should show what the project is, how it works, and why someone should care."
  },
  {
    title: "What should creators prepare before launch?",
    body: "Creators should prepare a project description, roadmap, visuals, demo, community plan, transparency statement, and contributor roles. These materials help supporters understand the creative project before they see token-related details."
  }
];

export default function LearnPage() {
  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="Bags basics"
        title="Learn Bags Basics for Creators"
        description="Simple explanations for creators who are new to Web3 and Bags."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {lessons.map((lesson) => (
          <section key={lesson.title} className="section-card">
            <h2 className="text-xl font-semibold text-ink">{lesson.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{lesson.body}</p>
          </section>
        ))}
      </div>

      <section className="section-card mt-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-mint">Why Bags Creator Copilot helps</p>
        <h2 className="mt-2 text-2xl font-bold text-ink">From raw creative idea to Bags-ready launch materials</h2>
        <p className="mt-3 leading-7 text-slate-600">
          Bags Creator Copilot helps non-Web3 creators organize their idea into practical launch materials: project
          description, fit check, pitch, roadmap, community plan, fee sharing draft, demo video script, social posts,
          and launch checklist. The goal is to make the project easier to explain before any real platform integration
          or API connection.
        </p>
      </section>

      <section className="mt-6 rounded-lg border-2 border-coral bg-coral/10 p-5">
        <h2 className="text-lg font-semibold text-ink">Disclaimer</h2>
        <p className="mt-2 leading-7 text-slate-700">
          This product does not provide financial advice, investment advice, or promised outcomes.
        </p>
      </section>
    </div>
  );
}
