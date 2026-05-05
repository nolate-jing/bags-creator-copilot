import { PageHeader } from "@/components/PageHeader";
import { ProjectForm } from "@/components/ProjectForm";
import { StepProgress } from "@/components/StepProgress";

export default function CreatePage() {
  return (
    <div className="container-page py-10">
      <StepProgress current="/create" />
      <PageHeader
        eyebrow="Step 1"
        title="Describe the creator project"
        description="Capture the project idea, assets, audience, goals, and contributor context. This is saved locally in your browser."
      />
      <ProjectForm />
    </div>
  );
}
