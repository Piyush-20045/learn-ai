"use client";

import { useEffect, useRef, useState } from "react";
import type { Lesson } from "@/data/course";
import { interviews } from "@/data/interviews";
import { questionsFor } from "@/data/questions";

import { speaking as criteria } from "@/data/drills";
import type { Rubric } from "@/lib/practice";
import { SelfCheck } from "./rubric";

export function SpeakingTimer() {
  const [end, setEnd] = useState<number>();
  const [seconds, setSeconds] = useState(120);
  useEffect(() => {
    if (!end) return;
    const tick = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(left);
      if (!left) setEnd(undefined);
    }, 250);
    return () => clearInterval(tick);
  }, [end]);

  return (
    <div className="row">
      <span role="timer" className="font-mono text-2xl">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </span>
      <button className="secondary" onClick={() => {
        setSeconds(120);
        setEnd(end ? undefined : Date.now() + 120000);
      }}>
        {end ? "Reset timer" : "Start timer"}
      </button>
      <span role="status">{seconds === 0 && "Time’s up. Finish your thought."}</span>
    </div>
  );
}

export function Checkpoint({ lesson }: { lesson: Lesson }) {
  const questions = questionsFor(lesson.day);
  const interview = interviews[lesson.day - 1];
  const rounds = [
    ...questions,
    interview ?? [
      lesson.review ?? `Walk a teammate through your work on ${lesson.title}. What went wrong and how did you verify the fix?`,
      `Show how you met this goal in your own example — ${lesson.check}.`,
    ],
  ];
  const names = ["Recall", interview ? "Apply it" : "Troubleshoot", "Explain aloud"];
  const [order, setOrder] = useState([0, 1, 2]);
  const [missed, setMissed] = useState<number[]>([]);
  const [checks, setChecks] = useState<Rubric>([false, false, false]);
  const [shown, setShown] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const current = order[0];
  const speaking = current === 2;

  function advance(next: number[], retry: number[]) {
    setChecks([false, false, false]);
    setShown(false);
    setMissed(retry);
    setOrder(next);
    heading.current?.focus();
  }

  return (
    <section className="panel stack" aria-label="Practice checkpoint">
      <div className="row">
        <h2 ref={heading} tabIndex={-1}>Quick checkpoint</h2>
        <span className="pill">{3 - order.length - missed.length} of 3 clear</span>
      </div>
      <div className="flex gap-2">
        {names.map((name, i) => (
          <span key={name} className={`h-1.5 flex-1 rounded-full ${missed.includes(i) ? "bg-amber-500" : order.includes(i) ? "bg-border" : "bg-primary"}`} />
        ))}
      </div>
      {order.length ? (
        <>
          <div aria-live="polite" className="grid gap-2">
            <span className="label">{names[current]}</span>
            <h3 className="text-lg">{rounds[current][0]}</h3>
          </div>
          {speaking && !shown && (
            <>
              <p className="sub">Take two minutes. Lead with your decision, give an example and explain one tradeoff.</p>
              <SpeakingTimer />
            </>
          )}
          {!shown && !speaking && <p className="sub">Answer from memory, then compare your reasoning.</p>}
          {!shown ? (
            <button className="btn justify-self-start" onClick={() => setShown(true)}>
              {speaking ? "Check my explanation" : "Reveal answer"}
            </button>
          ) : (
            <>
              <div role="status" className="grid gap-2 rounded-xl bg-accent p-4">
                <p>{rounds[current][1]}</p>
                {speaking && (
                  <SelfCheck labels={criteria} checks={checks} onChange={setChecks} />
                )}
                {speaking && interview && <p>{interview[2]}</p>}
              </div>
              <div className="row">
                <button className="secondary" onClick={() => advance(order.slice(1), [...missed, current])}>Practice again</button>
                <button className="btn" onClick={() => advance(order.slice(1), missed)}>Got it</button>
              </div>
            </>
          )}
        </>
      ) : (
        <div className="grid justify-items-start gap-3" role="status">
          <p>{missed.length ? "Try again · " + missed.map(i => names[i]).join(", ") : "All three clear. Save one takeaway in your notes."}</p>
          <button className="secondary" onClick={() => advance(missed.length ? missed : [0, 1, 2], [])}>
            {missed.length ? "Retry missed rounds" : "Play again"}
          </button>
        </div>
      )}
    </section>
  );
}
