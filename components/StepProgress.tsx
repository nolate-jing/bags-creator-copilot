import Link from "next/link";

const steps = [
  { href: "/create", label: "Input" },
  { href: "/fit-check", label: "Fit" },
  { href: "/launch-kit", label: "Kit" },
  { href: "/fee-planner", label: "Fees" },
  { href: "/export", label: "Export" }
];

type StepProgressProps = {
  current: string;
};

export function StepProgress({ current }: StepProgressProps) {
  const currentIndex = steps.findIndex((step) => step.href === current);

  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {steps.map((step, index) => {
        const active = index <= currentIndex;
        return (
          <Link
            key={step.href}
            href={step.href}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
              active ? "border-mint bg-mint text-white" : "border-slate-200 bg-white text-slate-500"
            }`}
          >
            {index + 1}. {step.label}
          </Link>
        );
      })}
    </div>
  );
}
