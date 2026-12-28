# Phase 2 curriculum audit

The topic list uses [the skill map](../data/topics.ts). Each entry links to a day and names its role. A prerequisite is a skill to demonstrate before the project. A worked example addresses a gap at first use. Optional extensions introduce a technique without adding a completion requirement. [Daily guides](../data/course.ts) hold the goal, linked prerequisites, section, subtopics, output and check. Opening a resource never awards progress.

## Review by project

| Subject group | Project | Decision and practical evidence |
| --- | --- | --- |
| Python and data | 1 · Classifier | Require an isolated environment. Capture a Git snapshot on Day 7. pandas grouping and NumPy arrays on Days 9 and 11 are optional. |
| How models learn | 1 | Explain frequency, fitting and inference. Work through one loss update on Day 8 and a matrix of dot products on Day 11. Hidden layers are introductory. |
| Prompting and classification | 1 | Report minority-class errors on Day 9. Separate demonstrations, validation and test tickets before choosing a prompt on Day 16. |
| Conversational apps | 2 · Chatbot | Combine session identity, byte-safe HTTP streaming and cancellation. An old request cannot overwrite a new draft. |
| Semantic search | 3 · FAQ | Calculate a norm and similarity before ranking. Reject zero vectors and test a threshold on unsupported questions. |
| Local models | 3 | Introduce tokenization on Day 10 and model cards, license and memory checks on Day 36 before the live run. Days 37–39 deepen selection and benchmarking. A replay cannot establish local performance. |
| Vector databases | 4 · RAG | Join a result to a revision. Compare exact and HNSW search on Day 43 and fuse lexical and semantic results on Day 45. |
| Document processing | 4 | Track page identity through extraction, chunking and reingestion. Flag empty pages, with OCR as an extension. |
| Retrieval-augmented generation | 4 | Separate candidate recall, context precision and citation accuracy. Reuse the Day 43 decision on Day 59 and validate it on the actual corpus. |
| Tools and LangChain | 5 · Approval agent | Use a typed registry that separates proposals from calls. Reject invalid fields and correlate concurrent results by ID. |
| Workflows and memory | 5 | Stop when policy evidence is missing. Check transition guards, isolate threads and reconstruct runs from events. |
| Model Context Protocol | 5 | Trace JSON-RPC IDs over stdio. Check capabilities and inspect advertised schemas before allowing a tool. |
| Agents and LangGraph | 5 | Limit tool calls. Trace conditional exits, checkpoint an interrupted node and reject mismatched proposals. Multi-agent handoffs are optional. |
| Quality and safety | 6 · Capstone | Examine skewed sampling and judge disagreement. Check denied requests independently of average quality. |
| APIs and deployment | 6 | Validate requests, bound a queue, trace a slow call, run CI fixtures and rehearse a Docker rollback. |
| Capstone and interviews | 6 | Draw the request path, identify a bottleneck and support one design choice with a reproducible incident report. |

## Acceptance record

The following checks used local synthetic inputs. The first six used the existing core examples in fresh processes. For a new starter, download the file into an empty directory, create an environment and use the exact package command in Build. Run with assertions enabled. The optional examples used Python 3.14.4. No hosted inference or paid account was used.

| Group | Run | Observed result |
| --- | --- | --- |
| 1 | Day 7 local commit and diff | The initial router missed “money back”. Adding that phrase removed the miss. |
| 2 | Day 10 context | 104 spare initially. With no history 704 fits and 705 exceeds the budget. |
| 3 | Day 20 replay | Majority, rules and replay scored 4, 6 and 6 of 10. The invalid-label test failed closed. |
| 4 | Day 29 | Three accepted turns, cancelled fourth, clean session and timeout. |
| 5 | Day 32 | Cosines 0.8, 0.8, 1 and 0. Zero vector rejected. |
| 6 | Day 39 recorded counters | Unloaded and resident first-content times were 5.80 and 2.28 seconds in the existing replay. |
| 7 | Days 40–43 SQL files in order | Fresh PGlite 0.6.4 with the pgvector package 0.2.0. Fifteen ranking rows, then 20 queries per setting and a confirmed HNSW index scan. |
| 8 | Day 46 two-page PDF | Text page returned 30 characters, image-only page zero. Retain both page numbers for review. |
| 9 | Day 56 ten-query example | Mean recall rose from 7/9 to 1 across nine defined cases. Hold out Q10 for abstention. |
| 10 | Days 61–64 orders.py | Three invalid proposals produced zero calls. A valid lookup returned shipped for call-7. |
| 11 | Day 70 policy_chain.py | One prompt for refund, clarification without a second draft for gift card. |
| 12 | Day 77 local_mcp.py | Local client listed lookup and received shipped and missing from the child server. |
| 13 | Days 80–83 agent.py and approval.py | Repetition and budget stops worked. Missing, changed and matching proposals produced clarify, blocked and approved. |
| 14 | Day 93 rubric | Agreement was 3/4. The second case needs review. |
| 15 | Day 100 service.py | Public response excluded the internal field. Invalid, denied and timeout cases returned 422, 403 and 504. |
| 16 | Day 119 clean-folder release rehearsal | Reproduced the fixture service and traced the failed version through readiness and recovery as described below. |

### Sample portfolio handoff

Copy just [service.py](../public/examples/skills/service.py) to a clean folder. Follow Day 100 to create the environment and install the fixture packages. Install uvicorn==0.58.0 with pip. Start the process with `python -m uvicorn service:app --host 127.0.0.1 --port 3197`. Request `/ready`, stop the process, then repeat with MODEL_VERSION set to bad and finally v1.

The local path is client → FastAPI → fixture lookup → filtered answer. The readiness endpoint checks the configured version before traffic reaches this path. The rehearsal returned 200 → 503 → 200. Rejecting an unknown version loses availability until rollback but prevents routing to the wrong model. A production handoff still needs real dependency checks, measured recovery time and held-out results.

### Limits and reproduction

- Day 43 uses a temporary synthetic corpus and cosine distance. Search timings include query planning and array construction. One local run built the index in 5.35 seconds. Exact, ef_search 10 and ef_search 80 averaged 3.55, 0.65 and 1.70 ms with recall 1, 0.84 and 0.905. Index construction and timings can vary. A 90% target rules out the faster low-effort setting in that run. Keep measured results separate from the example.
- The Docker daemon denied access. The Uvicorn process and readiness transitions were tested locally. The Docker image build, health probe in the container and tagged container rollback still need a Docker host. Cloud deployment, paid inference, OCR and remote CI were outside the local run.
- The 116 distinct external reading links were opened over HTTPS. Where a stable fragment was available it was checked against the returned document. Section titles identify the reading on pages without anchors. Recheck when updating links or package pins.
