"use client";
import { useMemo, useSyncExternalStore } from "react";
import { initial, progressSchema, type Progress } from "@/lib/progress";
const key = "ai120.v1";
const signal = "ai120-change";
function read() {
  try {
    return localStorage.getItem(key);
  } catch {
    return "unavailable";
  }
}
function subscribe(fn: () => void) {
  window.addEventListener(signal, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(signal, fn);
    window.removeEventListener("storage", fn);
  };
}
export function download(name: string, value: unknown) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  a.download = name + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export function replace(value?: Progress) {
  try {
    if (value)
      localStorage.setItem(key, JSON.stringify(progressSchema.parse(value)));
    else localStorage.removeItem(key);
    window.dispatchEvent(new Event(signal));
    return true;
  } catch {
    alert("Could not save. Check browser storage and available space.");
    return false;
  }
}
export function update(edit: (draft: Progress) => void) {
  const raw = read();
  try {
    const draft =
      raw === null ? initial() : progressSchema.parse(JSON.parse(raw));
    edit(draft);
    return replace(draft);
  } catch {
    return false;
  }
}
export function useProgress() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => {
    try {
      return {
        p: raw === null ? initial() : progressSchema.parse(JSON.parse(raw)),
        invalid: false,
      };
    } catch {
      return { p: initial(), invalid: true };
    }
  }, [raw]);
}
export function StorageWarning() {
  const { invalid } = useProgress();
  if (!invalid) return null;
  return (
    <div role="alert" className="panel mb-5">
      Saved data is unreadable or storage is disabled. Changes are paused. Back
      up the original before restoring or clearing in Settings.{" "}
      <button
        className="link"
        onClick={() => download("ai120-recovery", read())}
      >
        Download raw data
      </button>
    </div>
  );
}
