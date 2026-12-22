"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { labs } from "@/data/labs";
import { lessons, href } from "@/data/course";
import { update, useProgress } from "@/components/learning/store";
import { ratings, dateKey, nextReview } from "@/lib/schedule";
function subscribe(fn: () => void) {
  const id = setInterval(fn, 30000);
  return () => clearInterval(id);
}
function now() {
  return dateKey();
}
export default function Review() {
  const { p } = useProgress(),
    [shown, reveal] = useState("");
  const day = useSyncExternalStore(subscribe, now, () => "");
  const queue = Object.entries(p.reviews).sort((a, b) =>
    a[1].due.localeCompare(b[1].due),
  );
  const due = queue.filter(([, r]) => r.due <= day);
  const item = due[0];
  return (
    <div className="stack">
      <h1>Review</h1>
      <p className="sub">
        {due.length} due today or overdue ·{" "}
        {queue.filter(([, r]) => r.step >= 4).length} of {queue.length} concepts
        mastered
      </p>
      {item ? (
        (() => {
          const [key, r] = item,
            [n, i] = key.split("-").map(Number),
            [q, a] = labs[n - 1].questions[i];
          return (
            <section key={key} className="panel stack">
              <span className="label">
                Day {n} · {lessons[n - 1].title}
              </span>
              <h2>{q}</h2>
              {shown !== key ? (
                <button className="btn" onClick={() => reveal(key)}>
                  Reveal answer
                </button>
              ) : (
                <>
                  <p>{a}</p>
                  <h3>How did you do?</h3>
                  <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                    {ratings.map((rating) => (
                      <button
                        key={rating}
                        className="secondary flex-col"
                        onClick={() => {
                          update((d) => {
                            const card = d.reviews[key];
                            if (!card || card.due > dateKey()) return;
                            Object.assign(card, nextReview(card.step, rating));
                            card.history.push({
                              at: new Date().toISOString(),
                              rating,
                            });
                          });
                          reveal("");
                        }}
                      >
                        {rating}
                        <span className="sub">
                          {nextReview(r.step, rating).due}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </section>
          );
        })()
      ) : (
        <div className="panel stack">
          <h2>No reviews due</h2>
          <p>
            {queue.length
              ? "Next review · " + queue[0][1].due
              : "Complete a lesson to schedule its first two questions for tomorrow."}
          </p>
          <Link href="/" className="link">
            Return to learning →
          </Link>
        </div>
      )}
      {!!queue.length && (
        <section className="panel stack">
          <h2>Review schedule</h2>
          <p className="sub">
            Good follows days 1, 3, 7, 14 and 30. Again restarts tomorrow. Hard
            steps back. Easy advances faster. Stage 4 marks mastery, with
            continued practice.
          </p>
          {queue.map(([key, r]) => {
            const [n, i] = key.split("-").map(Number);
            return (
              <details key={key}>
                <summary>
                  <span className="font-medium">
                    Day {n} · {labs[n - 1].questions[i][0]}
                  </span>
                  <span className="sub block">
                    {r.due} · {r.step >= 4 ? "Mastered" : "Stage " + r.step} ·{" "}
                    {r.history.filter((h) => h.rating === "Again").length}{" "}
                    missed
                  </span>
                </summary>
                <Link className="link" href={href(n)}>
                  Revisit lesson
                </Link>
                {r.history.map((h) => (
                  <p className="sub" key={h.at}>
                    {new Date(h.at).toLocaleString()} · {h.rating}
                  </p>
                ))}
              </details>
            );
          })}
        </section>
      )}
    </div>
  );
}
