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

**Days 43–49** — compare retrieval indexes, filter by workspace and trace ingestion failures.

- Day 43 grows the three-row fixture into a reproducible larger corpus. Keep an exact baseline, measure HNSW overlap at ten, inspect the query plan and report search time separately from build time.
- Days 44–45 add a similar private passage in another workspace and an exact product ID. Verify workspace filtering before results leave search, then compare keyword, vector and reciprocal-rank fusion on frozen labels.
- Days 46–49 ingest a synthetic handbook with a heading, page number, exception and overlapping chunks. Version the source, repeat an import without duplicates and diagnose five misses by stage in the weekly interview.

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

Days 29–30 finish Project 2. The terminal replay uses session-owned attempts, a bounded message history and a read timeout. Three accepted turns precede a cancelled fourth. A fresh session times out with no saved pair. Day 30 ships the clean-folder transcript. Repeat the capture before checking a new release.

Days 31–35 use shop-v1. P is pickup at Café Luna, R is the five-day refund timeline and O is order tracking. The frozen judgments for Q1–Q4 are P, R, no supporting passage, O. Keyword top-one hits 2/3 answerable cases, including a zero-score tie on Q4. Hand-assigned vectors hit 3/3. At 0.85 they falsely accept Q3 and miss Q1 and Q4.

The separate local all-minilm:latest run used digest `1b226e2802dbb772b5fc32a58f103ca1804ef7501331012de126ab22f67475ef` and 384 dimensions. Live top IDs and rounded cosines were P 0.440, R 0.504, P 0.305 and O 0.411 in query order. For Day 36 keep these as development observations. Which threshold handles fresh unsupported pickup questions, and does the generator limit its answer to the retrieved passage? Label new cases before running either component.

Days 36–39 finish Project 3 with shop-v1 and the Day 33 local embedding digest. The chat runner used Ollama 0.17.5, qwen3.5:2b Q8_0, digest `324d162be6ca5629ae4517c8710434d0bd2d665bc94dbad46e9af8fbf8a2f0df`. The qwen3.5:4b comparison was manifest-only (Q4_K_M, digest `2a654d98e6fba55d452b7043684e9b57a947e393bbffa62485a7aac05ee4eefd`). With threshold 0.40, pickup cites P and Sunday skips chat. Two additional prelabelled questions ask about parcel tracking (O) and third-party collection (unsupported). Third-party collection scored 0.502 against O, but the chat verdict declined. Exact sentence matching previously rejected a valid short location. Keep these examples as development cases after adapter iteration.

On a CPU-only i5-12450H with 14.8 GiB RAM, the 2B runner showed 3,884,852 KiB RSS after the resident request. Requested context was 1,024, runtime allocation 2,048. Unloaded/resident first-content times were 5.80/2.28 seconds, terminal times 6.92/3.38 seconds. These time only the chat decision on a fixed passage. Day 39 preserves counters, settings and the live rerun path.

Days 40–42 persist the teaching vectors using PostgreSQL 17.5 with pgvector 0.8.0, verified in PGlite. Three downloadable SQL scripts build and join the source, enforce vector width and compare five exact top-three rankings. All 15 ordered IDs and distances match Python within 1e-6, including the three-way tie O, P, R. A duplicate passage, missing document, two-coordinate row, zero vector and wrong encoder were rejected. For Day 43 keep this fixture for correctness and use a larger seeded dataset for index evaluation. At what size does indexed search help on the chosen hardware, and how does recall change with search settings?
