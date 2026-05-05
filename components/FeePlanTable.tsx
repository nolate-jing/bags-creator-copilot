import type { FeeAllocation } from "@/lib/types";

type FeePlanTableProps = {
  allocations: FeeAllocation[];
};

export function FeePlanTable({ allocations }: FeePlanTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Role</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Person</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Allocation</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Rationale</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {allocations.map((item) => (
            <tr key={`${item.role}-${item.person}`}>
              <td className="px-4 py-3 text-sm font-medium text-ink">{item.role}</td>
              <td className="px-4 py-3 text-sm text-slate-600">{item.person}</td>
              <td className="px-4 py-3 text-sm font-semibold text-mint">{item.allocation}%</td>
              <td className="px-4 py-3 text-sm leading-6 text-slate-600">{item.rationale}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
