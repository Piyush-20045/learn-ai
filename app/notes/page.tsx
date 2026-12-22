"use client";
import { useState } from "react";
import Link from "next/link";
import { lessons, href } from "@/data/course";
import { useProgress, download } from "@/components/learning/store";
import { Save, Note } from "@/components/learning/shared";
export default function Notes() {
  const { p } = useProgress();
  const [query, set] = useState(""),
    [day, select] = useState(1);
  const visible = lessons.filter(
    (l) =>
      (p.notes[l.day] || p.saved.includes(l.day)) &&
      (l.title + " " + (p.notes[l.day]?.text ?? ""))
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <div className="stack">
      <div className="row">
        <h1>Notes & bookmarks</h1>
        <button
          className="secondary"
          onClick={() =>
            download(
              "notes",
              lessons
                .filter((l) => p.notes[l.day])
                .map((l) => ({
                  day: l.day,
                  title: l.title,
                  ...p.notes[l.day],
                })),
            )
          }
        >
          Export notes
        </button>
      </div>
      <details className="panel">
        <summary className="font-semibold">Write or edit a lesson note</summary>
        <select
          className="my-4 w-full"
          aria-label="Lesson"
          value={day}
          onChange={(e) => select(+e.target.value)}
        >
          {lessons.map((l) => (
            <option key={l.id} value={l.day}>
              {l.day} · {l.title}
            </option>
          ))}
        </select>
        <Note key={day} day={day} />
      </details>
      <input
        aria-label="Search notes"
        placeholder="Search notes and bookmarked topics…"
        type="search"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      {!visible.length && (
        <p className="sub">
          {query
            ? "No matches."
            : "Write a note above or bookmark a lesson from the roadmap."}
        </p>
      )}
      {visible.map((l) => (
        <section className="panel stack" key={l.id}>
          <div className="row">
            <Link className="link" href={href(l.day)}>
              Day {l.day} · {l.title}
            </Link>
            <Save day={l.day} />
          </div>
          {p.notes[l.day] && <Note day={l.day} />}
        </section>
      ))}
    </div>
  );
}
