"use client";

import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const options = [
  ["light", Sun],
  ["dark", Moon],
  ["system", Monitor],
] as const;

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <div
      role="group"
      aria-label="Appearance"
      className="flex rounded-xl border bg-background p-1"
    >
      {options.map(([name, Icon]) => (
        <button
          key={name}
          aria-label={name + " theme"}
          title={name + " theme"}
          aria-pressed={ready && theme === name}
          onClick={() => setTheme(name)}
          className="grid h-9 flex-1 place-items-center rounded-lg text-muted-foreground hover:text-primary aria-pressed:bg-card aria-pressed:text-primary aria-pressed:shadow-sm"
        >
          <Icon size={18} />
        </button>
      ))}
    </div>
  );
}
