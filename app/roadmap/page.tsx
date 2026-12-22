"use client";
import { dateKey } from "@/lib/schedule";
import { useState } from "react";
import Link from "next/link";
import { lessons, months, href } from "@/data/course";
import { useProgress } from "@/components/learning/store";
import { Save } from "@/components/learning/shared";
export default function Roadmap() {
  const [search, set] = useState(""),
    [filter, choose] = useState("All statuses");
  const { p } = useProgress();
  const matches = lessons.filter(
    (l) =>
      [
        "Day " + l.day,
        l.title,
        l.task,
        l.check,
        l.category,
        l.source,
        l.review,
        months[l.month - 1],
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (filter === "All statuses" ||
        filter === l.status ||
        (filter === "Completed" && p.completed[l.day]) ||
        (filter === "Bookmarked" && p.saved.includes(l.day)) ||
        (filter === "To study" &&
          l.status === "Published" &&
          !p.completed[l.day])),
  );
  return (
    <div className="stack">
      <h1>Roadmap</h1>
      <p className="sub">
        Follow the days in order at your own pace. Days 1–7 include full
        lessons. Days 8–120 include study tasks and references while the
        detailed lessons are in progress.
      </p>
      <div className="row">
        <input
          type="search"
          aria-label="Search curriculum"
          placeholder="Search topics, tools or skills…"
          className="flex-1 basis-52"
          value={search}
          onChange={(e) => set(e.target.value)}
        />
        <select
          aria-label="Filter by status"
          value={filter}
          onChange={(e) => choose(e.target.value)}
        >
          {[
            "All statuses",
            "Published",
            "To study",
            "Completed",
            "Planned",
            "Bookmarked",
          ].map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
      <span className="sub">{matches.length} of 120 days</span>
      {months.map((m, i) => {
        const list = matches.filter((l) => l.month === i + 1);
        return list.length ? (
          <section
            key={m}
            id={"month-" + (i + 1)}
            className="stack scroll-mt-6"
          >
            <div>
              <span className="label">
                Month {i + 1} · Days {i * 30 + 1}–{i * 30 + 30}
              </span>
              <h2>{m}</h2>
            </div>
            {[...new Set(list.map((l) => l.week))].map((w) => {
              const group = list.filter((l) => l.week === w);
              return (
                <details
                  key={w + search + filter}
                  className="panel"
                  open={
                    !!search ||
                    filter !== "All statuses" ||
                    group[0] === list[0]
                  }
                >
                  <summary className="font-semibold">
                    Week {w}{" "}
                    <span className="sub ml-2">
                      {search || filter !== "All statuses"
                        ? group.length + " matching"
                        : "Days " + group[0].day + "–" + group.at(-1)?.day}
                    </span>
                  </summary>
                  {group.map((l) => (
                    <div
                      key={l.id}
                      className="mt-4 flex items-center gap-3 border-t pt-4"
                    >
                      <Link
                        className="min-w-0 flex-1 hover:text-primary"
                        href={href(l.day)}
                      >
                        <div className="sub">
                          Day {l.day} · {l.minutes} min ·{" "}
                          <span className="pill">{l.difficulty}</span>
                          {p.start &&
                            " · " +
                              dateKey(
                                new Date(p.start + "T12:00:00"),
                                l.day - 1,
                              )}
                        </div>
                        <h3 className="my-1">{l.title}</h3>
                        <p className="sub">{l.task}</p>
                        <span
                          className={
                            l.status === "Planned" ? "sub" : "pill mt-2"
                          }
                        >
                          {p.completed[l.day] ? "✓ Completed" : l.status}
                        </span>
                      </Link>
                      <Save day={l.day} />
                    </div>
                  ))}
                </details>
              );
            })}
          </section>
        ) : null;
      })}
    </div>
  );
}
