# AI/120 teaching plan

Start here when working on the next batch. [The curriculum](../CURRICULUM.md) holds the day-by-day scope. This file tracks teaching gaps, decisions and the next handoff.

## Audit of the first two weeks

The original starters ran, but running them alone left several questions unanswered. Learners needed a way to predict behavior, inspect an intermediate result and diagnose a failure. Keep each explanation close to the code it describes.

| Days | Teaching gap | Evidence the learner should produce |
| --- | --- | --- |
| 1–3 | Boolean conditions, return values and record identity were easy to copy without understanding | Trace two branches, preserve an ID and catch a duplicate |
| 4–6 | File position, error categories and test failures were disconnected | Report a bad line, keep the next valid row and reproduce a defect |
| 7 | The checkpoint assumed learners already knew how to combine five skills | Run five supplied records and account for every accepted and rejected row |
| 8–10 | The baseline, error costs and context budget lacked decision tests | Defend a routing choice and handle a question that cannot fit |
| 11–12 | A final score hid the arithmetic and the difference between attention and token selection | Reconstruct one weighted sum and explain a confident wrong answer |
| 13–14 | Response parsing, model accuracy and replay were easy to confuse | Separate transport, shape and label errors, then grade three fixed responses |

## Next batch

**Days 29–35** — finish the streaming chatbot and start FAQ retrieval.

- Days 29–30 integrate the Week 4 components. Demonstrate three completed turns, cancel the fourth, then open an empty session. Include a clean-folder setup check and a short release demo.
- Days 31–32 compare paraphrases with unrelated questions. Use small, clearly labeled illustrative vectors for cosine arithmetic, including a zero-vector failure.
- Days 33–35 build a versioned FAQ index and exact search. Keep a runnable offline fixture distinct from live embedding results. Freeze relevant document IDs before comparing keyword and semantic retrieval. Diagnose one false match and one unanswered question in the weekly mock interview.

## Later weeks

| Days | Topics | Weekly evidence |
| --- | --- | --- |
| 22–30 | History and context, streaming and cancellation, recovery and demo | Replay a broken stream without duplicating a reply |
| 31–60 | Embeddings, SQL search, ingestion, grounded answers, retrieval evaluation | Compare rankings, trace a citation, diagnose a miss |
| 61–90 | Tool contracts, state, MCP, orchestration, approval and retries | Replay a denied action and prove no duplicate write |
| 91–120 | Graders, FastAPI, privacy, performance, deployment and capstone | Present a measured tradeoff, failure recovery and a reproducible demo |

## How to work in weekly batches

1. Complete seven consecutive lessons per request, or the remaining days if fewer than seven are left. Read only their rows in the curriculum, the corresponding MDX, lab and interview entries, and the previous handoff. Reuse the same fixtures where they help.
2. Write a decision the learner must make, a prediction before running code and a worked trace behind a disclosure. Give a new input that exposes a limitation. Include one debugging clue and a measurable success condition.
3. Keep the exercise runnable with Python and offline examples. Separate live observations from replay. Check new technical claims against primary sources and open new links. Keep the two existing recall slots stable so older study histories stay meaningful.
4. Run the affected snippets, compare expected output and try a failing case. At the weekly checkpoint run the course tests, lint, type checks and the production build. Check the rendered lesson and keyboard access.
5. Before publishing new days, update the lesson imports, publication boundary, storage validation, dashboard and roadmap copy, tests and README together. Check a prior backup. Record the next day range, shared inputs and unresolved questions here.

### Reusable request

> Continue the next seven-day batch from docs/content-plan.md. Follow its handoff and checks, update the plan, and commit the verified changes locally.

### Handoff

Days 1–14 received the first teaching pass. Days 15–17 are published. Five synthetic tickets on local Qwen 3.5 2B scored 4/5 with the policy alone, 4/5 with two demonstrations and 3/5 with the priority instruction. These are development cases.

Days 18–19 are published. The offline fixtures are synthetic. C is a valid unknown, D demonstrates a rejected label and E shows that schema validity cannot establish correctness. The fallback distinguishes uncertainty from malformed replies.

Days 20–21 finish Week 3. On ten frozen synthetic tickets, majority, rules and local Qwen 3.5 2B scored 4/10, 6/10 and 6/10. The model sent five to review, including three invalid labels. T8 was a valid but wrong dispatch. Preserve the raw replay. Use fresh data for any new independent estimate. Day 21 reuses the Day 17 development runs. C regressed and E remained wrong.

Days 22–28 finish Week 4. The synthetic follow-up “Where is it?” refers to Café Luna in A and platform 3 in B. Day 23 uses Day 10’s 1,024-token window. Days 24 and 28 share the text-only chatStream decoder. Day 25 displays snapshots, Day 26 cancels a real asyncio task with simulated late events and Day 27 uses a virtual retry clock. Day 28 saves one pair after truncation, a deadline and an explicit restart. No live model is needed for these replays.

For Day 29, combine the separate components. Protect writes with the active attempt ID, time out silent reads and accept a complete answer only once. Keep failed drafts out of history. Reuse the stream tests, including the split UTF-8 character and a mid-stream error. Verify the second project checklist. For Day 31, turn the synthetic shop’s pickup, refund and order questions into an FAQ corpus.
