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

**Days 22–28** — build and test the pieces of the streaming chatbot in one week.

- Days 22–24 introduce separate conversation histories, context trimming and stream decoding.
- Days 25–27 show partial replies, cancel a request, discard late chunks and limit retries.
- Day 28 replays a broken stream. Have the learner explain when a retry would duplicate visible text and demonstrate recovery in a mock interview. Keep the integrated project for Day 29.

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

> Complete the next weekly batch in docs/content-plan.md. Read the relevant day sections and the previous handoff. Verify the examples and update the handoff. Report changed days, checks and the next batch in five lines.

### Handoff

Days 1–14 received the first teaching pass. Days 15–17 are published. Five synthetic tickets on local Qwen 3.5 2B scored 4/5 with the policy alone, 4/5 with two demonstrations and 3/5 with the priority instruction. These are development cases.

Days 18–19 are published. The offline fixtures are synthetic. C is a valid unknown, D demonstrates a rejected label and E shows that schema validity cannot establish correctness. The fallback distinguishes uncertainty from malformed replies.

Days 20–21 finish Week 3. On ten frozen synthetic tickets, majority, rules and local Qwen 3.5 2B scored 4/10, 6/10 and 6/10. The model sent five to review, including three invalid labels. T8 was a valid but wrong dispatch. Preserve the raw replay. Use fresh data for any new independent estimate. Day 21 reuses the Day 17 development runs. C regressed and E remained wrong.

Next, carry one synthetic follow-up through Days 22–28. Start with two separate histories that would yield different answers to the same question. Preserve the system message and latest user turn, handle a request that cannot fit and test a multibyte character split across chunks. Reuse Day 10’s budget and Day 14’s offline/live distinction.
