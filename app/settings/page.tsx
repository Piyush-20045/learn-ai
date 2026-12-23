"use client";
import { useTheme } from "next-themes";
import { ThemePicker } from "@/components/layout/theme-picker";
import {
  useProgress,
  update,
  replace,
  download,
} from "@/components/learning/store";
import { backupSchema } from "@/lib/progress";

export default function Settings() {
  const { p, invalid } = useProgress(),
    { theme, setTheme } = useTheme();
  async function restore(file: File) {
    try {
      const data = backupSchema.parse(JSON.parse(await file.text()));
      if (
        confirm(
          "Replace all AI/120 progress and preferences with this backup?",
        ) &&
        replace(data.progress)
      )
        setTheme(data.theme);
    } catch {
      alert(
        "Invalid or unsupported backup. Your current progress is unchanged.",
      );
    }
  }
  return (
    <div className="stack max-w-2xl">
      <h1>Settings</h1>
      <section className="panel stack">
        <h2>Appearance</h2>
        <ThemePicker />
        <p className="sub">Light · Dark · Follow device</p>
      </section>
      <section className="panel stack">
        <h2>Learning preferences</h2>
        <label className="row">
          Daily minutes
          <input
            key={p.target}
            type="number"
            min={1}
            max={480}
            defaultValue={p.target}
            onBlur={(e) => {
              const field = e.currentTarget;
              if (field.value && field.validity.valid)
                update((d) => {
                  d.target = +field.value;
                });
              else field.value = String(p.target);
            }}
          />
        </label>
        <label className="row">
          Exercise level
          <select
            value={p.level}
            onChange={(e) =>
              update((d) => {
                d.level =
                  e.target.value === "Developer" ? "Developer" : "Beginner";
              })
            }
          >
            <option>Beginner</option>
            <option>Developer</option>
          </select>
        </label>
        <label className="row">
          Challenge start (optional)
          <input
            type="date"
            value={p.start}
            onChange={(e) =>
              update((d) => {
                d.start = e.target.value;
              })
            }
          />
        </label>
      </section>
      <section className="panel stack">
        <h2>Local data</h2>
        <p className="sub">
          Progress lives in this browser. Export a JSON backup before changing
          devices or clearing site data.
        </p>
        <div className="row">
          <button
            className="btn"
            disabled={invalid}
            onClick={() =>
              download("ai120", { theme: theme ?? "system", progress: p })
            }
          >
            Export progress
          </button>
          <button
            className="secondary"
            disabled={invalid}
            onClick={() => download("notes", p.notes)}
          >
            Export notes
          </button>
          <button
            className="secondary"
            onClick={() => {
              if (
                confirm("Permanently clear all AI/120 data on this device?") &&
                replace()
              )
                setTheme("system");
            }}
          >
            Clear all data
          </button>
        </div>
        <label className="grid gap-2">
          Import progress
          <input
            className="file:mr-2 file:font-medium file:text-primary"
            type="file"
            accept=".json"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void restore(file);
            }}
          />
        </label>
      </section>
    </div>
  );
}
