// All scenarios use synthetic data. Only the small numerical check is machine graded.
export type Drill = {
  title: string;
  task: string;
  check: string;
  answer: number;
  explanation: string;
};

function lab(title: string, task: string, check: string, answer: number, explanation: string): Drill {
  return { title, task, check, answer, explanation };
}

export const labs: Record<number, Drill> = {
  7: lab("Route an unseen batch", "Run your router on “ REFUND ”, “nonrefundable”, a blank string and “refund please”. Match the whole word refund without regard to case. Reject blanks. Save the before and after labels.", "How many tickets should reach billing?", 2, "The first and last contain the word. A substring rule incorrectly accepts nonrefundable."),
  14: lab("Protect the latest request", "Replay an 800-token window with 100 required tokens, a 200-token reply reserve and a new 350-token question. Old turns cost 90 and 100 tokens, oldest first. Drop complete turns only. Try an oversized 501-token question too.", "How many tokens remain after trimming for the 350-token question?", 50, "Drop 90 and keep 100. The larger question cannot fit even without history."),
  21: lab("Catch a hidden regression", "Use gold labels A, B, A, B. Old predictions are A, B, B, A. New predictions are B, B, A, A. Join by position and mark every win and regression. Repeat after removing one ID.", "How many previously correct cases regressed?", 1, "Case one regressed and case three improved. The totals tie. Reject a comparison with missing IDs."),
  28: lab("Recover a broken stream", "Feed your handler one complete pair, two chunks of a second answer, a disconnect and a successful restart of that second answer. Inject another terminal event for the same attempt. Capture the commit log.", "How many committed pairs should remain?", 2, "Keep the first pair and the restarted one. Partial drafts and duplicate terminal events add nothing."),
  35: lab("Choose a threshold", "Score four queries with similarities 0.91, 0.74, 0.79 and 0.51. Only the first two have support. Accept scores at least 0.75. Label both error types, then lower the cutoff to 0.70.", "How many wrong decisions occur at 0.75?", 2, "The second is wrongly rejected and the third wrongly accepted. Lowering the cutoff fixes only the second."),
  39: lab("Measure a cold start", "Replay identical requests. First content arrives at 4,800 ms unloaded and 1,300 ms resident. Completion is at 6,000 and 2,000 ms. Report both deltas. Check that the answer was correct in both runs before comparing.", "How many milliseconds did first content improve?", 3500, "Subtract 1,300 from 4,800. Completion improves by 4,000 ms, a different measurement."),
  42: lab("Reverse the ranking", "Use the Day 42 unit vectors P, R and O. Rank query [3,0,4] by cosine distance. Flip the ordering and capture the incorrect winner. Restore ascending distance and compare with Python.", "What is the correct nearest distance in hundredths?", 20, "O has similarity 4/5 and distance 0.2, or 20 hundredths. Reversing the sort promotes R."),
  49: lab("Repair the missing exception", "Index two pages of a synthetic policy. Page 1 says refunds take five days. Page 2 says international orders take ten. Omit page 2, retrieve for an international order and trace the miss. Reinsert page 2 twice using a stable ID.", "How many unique page IDs should remain after repair?", 2, "The first failure is ingestion. Reimporting the second page must update the same ID."),
  56: lab("Measure retrieval separately", "Label Q1 with A and C, Q2 with B and D. Your top two are A, X for Q1 and D, B for Q2. Add an unsupported Q3. Calculate each recall and record how you handle Q3.", "What is the mean recall percentage over defined queries?", 75, "Average 1/2 and 2/2. Q3 has no relevant IDs, so evaluate abstention separately."),
  63: lab("Stop invalid dispatches", "Send lookup O-123, lookup 123, delete O-123 and lookup O-999 to your read-only registry. Only lookup with an O- prefix and three digits is permitted. Record validation, dispatch and missing results separately.", "How many calls reach the lookup handler?", 2, "The two well-formed reads reach the handler. A missing order is a valid lookup."),
  70: lab("Stop before drafting", "Run refund, gift card and delivery through a chain that knows only the refund policy. Log which tickets reach drafting. Remove the guard and inspect the wrong drafts, then restore it.", "How many drafts should the guarded chain create?", 1, "Only refund has evidence. The other two should stop for clarification."),
  77: lab("Reject a changed tool", "Record a server advertising lookup and status. Only lookup with one order_id string is approved. Reconnect after lookup changes to require a second field. Compare both catalogs with the approved schema.", "How many tools may you invoke after the change without fresh approval?", 0, "Status was never approved. The changed lookup contract also needs review."),
  84: lab("Replay an approved action", "In a fixture ledger submit approved key K1 twice for $5, reuse K1 for $7, then submit approved key K2 for $3. Reject key conflicts. Record the ledger and the response to each request.", "What total in dollars should be recorded?", 8, "K1 contributes five once. The conflicting amount is rejected and K2 adds three."),
  91: lab("Repair a misleading split", "Make six fixtures with family IDs A, A, B, C, C, D. Initially train on rows 1, 3, 5 and test on rows 2, 4, 6. List overlapping families and move related tickets together before scoring again.", "How many families leak across the original split?", 2, "A and C cross the boundary. A fresh split should have zero overlap."),
  98: lab("Isolate a cached response", "Seed a private passage for user A. Query as A, then as B with the same words, then as A again. Compare a question-only cache with a permission-aware one. Record each decision without personal data.", "How many responses may include A’s passage?", 2, "Only A’s two requests can receive it. The cache cannot grant B permission."),
  105: lab("Invalidate the right key", "Start with an empty cache keyed by user and revision. Repeat one question as A/v1, A/v1, B/v1, A/v2, A/v2. Trace the hits. Remove the revision from the key and capture the stale answer.", "How many hits should the correct run produce?", 2, "Only the second and fifth requests repeat a full key."),
  112: lab("Freeze a baseline", "Use six fixture tasks. Four succeed on the first try, one succeeds on the second and one fails twice. Each attempt costs 5¢. Record success rate and total spend, then compare a run without retries.", "What is cost per successful task in cents with retries?", 8, "Eight attempts cost 40¢ for five successes. Include the cost of the failed task."),
  119: lab("Rehearse the rollback", "Run the Day 100 service or a local equivalent. Probe v1, a deliberately unavailable version, then v1 again. Give a peer the exact commands and record status codes plus a measured recovery interval.", "How many of the three readiness probes should return 200?", 2, "The expected sequence is 200, 503, 200. A successful restart still needs a readiness check."),
};

export type ProjectDrill = {
  demo: string;
  failure: string;
  rubric: [string, string, string];
  prompts: [string, string, string];
  priority: string;
};

export const demos: Record<number, ProjectDrill> = {
  20: {
    demo: "Run Day 20’s ten-ticket fixture with the recorded replies. Save the three score lines and a per-ID diff. Repeat without changing the labels.",
    failure: "Replace T9’s reply with {} and rerun. Count it as invalid and send it to review. Restore the fixture.",
    rubric: ["I reproduced the baseline counts on all ten IDs.", "I showed the bad reply as a miss and a review.", "I justified when to send an uncertain label to a person."],
    prompts: ["Why did you choose a model or a rule for ambiguous tickets?", "Compare accuracy and review workload on the same ten IDs. Which error mattered most?", "Review capacity halves tomorrow. How would you tune the fallback and detect harm?"],
    priority: "Replay the invalid T9 response and compare review counts with your baseline.",
  },
  29: {
    demo: "Start a fresh chat using the Day 29 replay. Complete three turns, start a fourth and cancel it. Open a new session and show its empty history.",
    failure: "Deliver a fourth-turn chunk after cancellation, then simulate a read timeout. Inspect the saved pairs and the new draft.",
    rubric: ["I showed exactly three saved pairs and an empty second session.", "I discarded the stale event and surfaced the timeout.", "I explained why a visible draft is still provisional."],
    prompts: ["Where is the commit boundary between a draft and a saved turn?", "Use your trace to report time to first content or how many partial turns survived cancellation.", "Two tabs now share one conversation. How will you prevent duplicate commits?"],
    priority: "Replay cancellation and show the request IDs on both sides of the late chunk.",
  },
  36: {
    demo: "Load the Day 36 shop fixture. Ask where to collect an order and then ask for Sunday hours. Keep the retrieved ID and supported sentence for each response.",
    failure: "Ask about third-party pickup. A near match does not establish permission. Record the refusal or identify the unsupported claim.",
    rubric: ["I cited P for pickup and declined Sunday hours.", "I caught the unsupported near match.", "I distinguished replay timings from live measurements."],
    prompts: ["Why check the passage after a high similarity score?", "Compare two query scores and their support decisions. Which case fooled the threshold?", "The laptop loses half its free memory. What would you change and remeasure?"],
    priority: "Compare the pickup and third-party collection evidence, including their scores.",
  },
  59: {
    demo: "Index policy A/v1 stating five days. Query the deadline and Sunday hours. Replace it with A/v2 stating seven days, then repeat both questions.",
    failure: "Seed a stale v1 cache entry and a fabricated citation. Show how your verification rejects both before displaying an answer.",
    rubric: ["I cited v2 for seven days and declined the unsupported question.", "I rejected the stale answer and unknown ID.", "I compared index recall with actual answer support."],
    prompts: ["Why did you choose your chunk boundaries and index setting?", "Give one measured recall and latency pair and explain what it leaves unmeasured.", "Policies now change hourly. How will you avoid stale evidence while keeping latency low?"],
    priority: "Repeat the policy update with a warm cache and capture the cited revision.",
  },
  89: {
    demo: "Use a local ledger. Propose $5 for O-123, approve the exact arguments and replay the same key. Compare that trace with a denied proposal.",
    failure: "Change the amount to $7 after approval and then try an expired decision. Both must stop without writing.",
    rubric: ["I recorded one $5 effect across duplicate submissions.", "I blocked denied, expired and changed proposals.", "I showed where authority and idempotency are checked."],
    prompts: ["Why did you put the human decision at this point in the graph?", "Use the ledger to compare proposed calls with actual effects across retries.", "The process crashes after a write but before acknowledgement. How will you recover without a second effect?"],
    priority: "Replay one changed proposal and one duplicate against a fresh ledger.",
  },
  120: {
    demo: "Start from your README in a fresh folder. Run the frozen baseline and candidate on the same held-out cases. Record build IDs, pass counts, latency and cost per success.",
    failure: "Make a fixture dependency unavailable, show the fallback, restore the known good version and measure recovery time.",
    rubric: ["I reproduced a held-out result from a clean setup.", "I verified degraded behavior and recovery.", "I defended the release using quality, cost and latency."],
    prompts: ["Draw the request path. Which design choice did you reject and why?", "Compare held-out quality, latency and cost per success against your baseline.", "Demand jumps tenfold during an outage. Where do you shed load and how do you verify recovery?"],
    priority: "Rehearse the outage with a clock and record the first healthy response after rollback.",
  },
};

export const speaking = [
  "Clarity · I stated the decision in one sentence.",
  "Evidence · I used an observed number or a concrete trace.",
  "Tradeoff · I named a downside and when I would change course.",
];
export const portfolio = [
  "README with setup commands and synthetic inputs",
  "Architecture diagram with trust boundaries",
  "Reproducible demo and a failed case",
  "Measured result compared with a baseline",
  "Limitations, tradeoffs and recovery steps",
];
