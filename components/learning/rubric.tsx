import type { Rubric } from "@/lib/practice";

export function SelfCheck({ labels, checks, onChange }: {
  labels: string[];
  checks: Rubric;
  onChange: (next: Rubric) => void;
}) {
  return (
    <fieldset className="grid min-w-0 gap-2">
      <legend className="mb-2 font-semibold">Self-assessment</legend>
      {labels.map((label, i) => (
        <label className="flex items-start gap-3 py-1 text-sm" key={label}>
          <input
            className="mt-0.5 size-4 shrink-0 accent-primary"
            type="checkbox"
            checked={checks[i]}
            onChange={() => {
              const next: Rubric = [...checks];
              next[i] = !checks[i];
              onChange(next);
            }}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
