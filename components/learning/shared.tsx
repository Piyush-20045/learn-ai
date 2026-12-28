"use client";
import { Bookmark } from "lucide-react";
import { useProgress, update } from "./store";
import { useState } from "react";

export function Save({ day }: { day: number }) {
  const { p } = useProgress(),
    saved = p.saved.includes(day);
  return (
    <button
      className="secondary"
      aria-pressed={saved}
      aria-label={saved ? "Remove bookmark" : "Bookmark"}
      title={saved ? "Remove bookmark" : "Bookmark"}
      onClick={() =>
        update((d) => {
          d.saved = saved
            ? d.saved.filter((n) => n !== day)
            : [day, ...d.saved];
        })
      }
    >
      <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
export function Note({ day }: { day: number }) {
  const { p } = useProgress(),
    note = p.notes[day];
  const [draft, set] = useState<string | null>(null);
  const text = draft ?? note?.text ?? "";
  function save() {
    if (!text.trim() || text === note?.text) return;
    if (update(d => {
      d.notes[day] = { text, at: new Date().toISOString() };
    })) set(null);
  }
  return (
    <div className="stack">
      <textarea
        aria-label="Personal notes"
        rows={4}
        placeholder="Explain the idea in your own words…"
        value={text}
        onChange={(e) => set(e.target.value)}
        onBlur={save}
      />
      <div className="row">
        <button
          className="secondary"
          disabled={!text.trim() || text === note?.text}
          onClick={save}
        >
          {note && text === note.text ? "Saved" : "Save note"}
        </button>
        <button
          className="link disabled:opacity-50"
          disabled={!note}
          title={note && "Saved " + new Date(note.at).toLocaleString()}
          onClick={() => {
            if (confirm("Delete this note?")) {
              update((d) => {
                delete d.notes[day];
              });
              set(null);
            }
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
export function Meter({ n, total }: { n: number; total: number }) {
  return (
    <div className="meter" aria-hidden>
      <span style={{ width: (n / total) * 100 + "%" }} />
    </div>
  );
}
