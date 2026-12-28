"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { discoveries } from "@/data/discoveries";
import { href } from "@/data/course";

// Space the two facts about each paper half a cycle apart.
const facts = [0, 1].flatMap((part) =>
  discoveries.map(({ day, topic, paper, facts }) => ({
    day, topic, paper, text: facts[part],
  })),
);

export function FactCard({ today }: { today: string }) {
  const [offset, setOffset] = useState(0);
  // Parse the local calendar label as UTC so daylight saving never skips a fact.
  const start = today ? Math.floor(Date.parse(today) / 86400000) : 0;
  const index = (start + offset) % facts.length;
  const fact = facts[index];

  return (
    <section className="panel grid gap-4 border-primary/20 bg-gradient-to-br from-accent to-card" aria-label="AI fun facts">
      <div className="row">
        <h2 className="flex items-center gap-2 text-base">
          <Lightbulb size={19} className="text-primary" />
          {offset === 0 ? "Today’s AI fact" : "AI fun facts"}
        </h2>
        <div className="flex items-center gap-2">
          <span className="sub tabular-nums">{index + 1} / {facts.length}</span>
          <button className="secondary p-2.5" aria-label="Previous fact"
            onClick={() => setOffset(value => (value + facts.length - 1) % facts.length)}>
            <ArrowLeft size={16} />
          </button>
          <button className="secondary p-2.5" aria-label="Next fact"
            onClick={() => setOffset(value => (value + 1) % facts.length)}>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="grid gap-1">
        <h3 className="text-lg">{fact.topic}</h3>
        <p className="leading-relaxed">{fact.text}</p>
      </div>
      <div className="row">
        <Link className="link" href={href(fact.day) + "#challenge"}>
          Try the Day {fact.day} challenge →
        </Link>
        <a className="link" target="_blank" rel="noreferrer" href={`https://arxiv.org/abs/${fact.paper}`}>
          Read the paper ↗
        </a>
      </div>
    </section>
  );
}
