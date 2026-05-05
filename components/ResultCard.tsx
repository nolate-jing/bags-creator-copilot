import type { ReactNode } from "react";
import { CopyButton } from "@/components/CopyButton";

type ResultCardProps = {
  title: string;
  children: ReactNode;
  copyValue?: string;
};

export function ResultCard({ title, children, copyValue }: ResultCardProps) {
  return (
    <section className="section-card">
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        {copyValue ? <CopyButton value={copyValue} /> : null}
      </div>
      <div className="text-sm leading-6 text-slate-600">{children}</div>
    </section>
  );
}
