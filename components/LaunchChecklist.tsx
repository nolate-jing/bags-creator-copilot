"use client";

import { useEffect, useState } from "react";
import { launchChecklistLabels } from "@/lib/exportMarkdown";
import type { LaunchChecklistState } from "@/lib/types";

const CHECKLIST_STORAGE_KEY = "bags_creator_copilot_launch_checklist";

type LaunchChecklistProps = {
  onChange?: (state: LaunchChecklistState) => void;
};

export function LaunchChecklist({ onChange }: LaunchChecklistProps) {
  const [checked, setChecked] = useState<LaunchChecklistState>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      const saved = raw ? (JSON.parse(raw) as LaunchChecklistState) : {};
      setChecked(saved);
      onChange?.(saved);
    } catch {
      setChecked({});
      onChange?.({});
    }
  }, []);

  function update(label: string, value: boolean) {
    const nextState = { ...checked, [label]: value };
    setChecked(nextState);
    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(nextState));
    onChange?.(nextState);
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {launchChecklistLabels.map((label) => (
        <label
          key={label}
          className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-ink"
        >
          <input
            type="checkbox"
            checked={Boolean(checked[label])}
            onChange={(event) => update(label, event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-mint focus:ring-mint"
          />
          {label}
        </label>
      ))}
    </div>
  );
}
