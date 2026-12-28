# AI/120 curriculum

See the [Phase 2 audit](docs/phase-2-audit.md) for the prerequisite decisions and verified exercises across all 16 topic groups. The [daily guides](data/course.ts) specify the reading section, prerequisite days, subtopics and practical output for each entry below. Keep the Day 43 search results in Build notes for the Day 59 project.

The earlier sequence introduced evaluation before basic file handling and tests, delayed retrieval until Day 37 and omitted an API service. The revised sequence builds a ticket assistant, uses the same data for retrieval and automation, then asks learners to defend deployment choices. The first seven days are optional for developers who can pass the Day 7 checkpoint.

## Evidence and design decisions

- [Microsoft](https://github.com/microsoft/generative-ai-for-beginners) and [Hugging Face](https://huggingface.co/learn/llm-course/chapter1/1) inform the application sequence and the explanation of tokenization and transformers.
- [Anthropic](https://www.anthropic.com/research/building-effective-agents) informs the choice between fixed workflows and agent loops. Implement dispatch and state before adopting a graph framework.
- [Full Stack Deep Learning](https://fullstackdeeplearning.com/llm-bootcamp/) and [FastAPI](https://fastapi.tiangolo.com/tutorial/) inform the transition from prototypes to services.
- The [Lumbra](https://jobs.ashbyhq.com/lumbra/1b832f0a-ab9e-4b47-b66c-3a72ec867474) and [Clera](https://jobs.ashbyhq.com/Clera/5e268976-cfd4-4518-af69-9f7210872667) roles emphasize evaluation, retrieval, Python and reliable workflows. These are examples of employer expectations. Use the portfolio to show measured gains, unresolved failures and decisions.

Time estimates include practice and revision. Every seventh day includes a ten-minute mock interview. Explain the mechanism from memory, demonstrate a failing case and defend one tradeoff. Score each part as clear or needs practice and revisit the weakest part next week.


## Python and model applications

| Day | Topic | Exercise | Objective and evidence | Minutes |
|---|---|---|---|---|
| 1 | Python setup, values and branching | Run a script that labels a support ticket using a condition | Trace variables and distinguish a string from a Boolean | 60 |
| 2 | Functions and clean text | Normalize requests with a reusable function | Handle blank input and preserve original IDs | 60 |
| 3 | Lists, dictionaries and JSON | Round-trip a labeled ticket collection through JSON | Detect duplicate identifiers and distinguish text from parsed objects | 60 |
| 4 | Files and iteration | Read newline-delimited JSON one ticket at a time | Keep source line numbers and count valid records | 60 |
| 5 | Validation and exception handling | Separate malformed JSON from missing or invalid fields | Quarantine bad rows without hiding unexpected failures | 60 |
| 6 | Unit tests and edge cases | Write tests for a ticket classifier using unittest | Reproduce a false match before fixing the rule | 60 |
| 7 | Ticket router and Python checkpoint | Combine parsing, normalization and routing in a fresh environment | Pass unseen cases and explain a failed prediction | 60 |
| 8 | AI, ML and training vs inference | Fit a majority classifier and compare it with hand-written rules | Explain what changes during fitting and how generation differs | 60 |
| 9 | Evaluation and confusion counts | Score predictions on held-out tickets | Compute billing precision and recall and justify an error tradeoff | 60 |
| 10 | Tokenization and context windows | Budget instructions, history and output using measured token counts | Trim old turns without losing required information | 60 |
| 11 | Attention and transformers | Trace one masked attention head using small vectors | Explain how a token combines earlier context without seeing the future | 60 |
| 12 | LLMs, decoding and hallucinations | Convert example logits into next-token probabilities | Compare temperatures and show why likelihood cannot verify a fact | 60 |
| 13 | HTTP and model APIs | Serialize chat messages and parse a recorded response | Handle a missing field and distinguish transport failures from bad answers | 60 |
| 14 | Local inference with Ollama | Send a chat request to a local model or replay an offline response | Trace the request through tokenization, generation and parsing | 60 |
| 15 | Prompt anatomy and roles | Separate instructions, examples and ticket text | Compare five labels against the rule baseline | 75 |
| 16 | Few-shot classification | Add two ambiguous examples to the prompt | Measure changes on different tickets | 75 |
| 17 | Prompt versioning | Store prompt versions alongside model settings | Reproduce the inputs behind one changed label | 75 |
| 18 | Structured outputs and JSON Schema | Constrain labels to billing, access or unknown | Reject a fourth label in application code | 75 |
| 19 | Validation and fallback | Parse a response with missing or extra fields | Route invalid results to manual review | 75 |
| 20 | Project 1 · Ticket classifier | Connect the model API to a command-line classifier | Run ten fixtures and summarize errors | 90 |
| 21 | Prompt regression | Compare two prompt versions on frozen examples | Keep the simpler one if quality ties | 90 |
| 22 | Conversation history | Maintain alternating user and assistant messages | Resolve a follow-up without mixing sessions | 75 |
| 23 | Context trimming | Reserve a reply budget and drop oldest complete turns | Retain instructions and the latest question | 75 |
| 24 | Streaming responses | Read newline-delimited JSON from a chat stream | Reconstruct text even when a read splits a record | 75 |
| 25 | Chat interface | Render partial text safely in a browser or terminal | Show pending, complete and failed states | 75 |
| 26 | Cancellation and deadlines | Stop generation when a user cancels | Prevent late chunks from entering a new turn | 75 |
| 27 | Timeouts and retries | Simulate a transient service failure | Bound retries and surface permanent input errors immediately | 75 |
| 28 | Broken streams | Replay truncated and delayed chat fixtures | Explain when retrying would duplicate visible output | 90 |
| 29 | Project 2 · Streaming chatbot | Wire history, cancellation and streaming into one chat | Complete a three-turn conversation and cancel a fourth | 90 |
| 30 | Chatbot release review | Record a short demo and document setup | Rebuild from a clean folder using your instructions | 75 |

## Retrieval and RAG

| Day | Topic | Exercise | Objective and evidence | Minutes |
|---|---|---|---|---|
| 31 | Embeddings and semantic similarity | Map FAQ questions and answers into a shared vector space | Compare a paraphrase with an unrelated question | 75 |
| 32 | Cosine similarity | Compute normalized dot products for three vectors | Check orthogonal, identical and zero-vector inputs | 75 |
| 33 | Local embedding API | Embed a versioned collection of FAQs with Ollama | Detect mismatched dimensions and model versions | 75 |
| 34 | Exact semantic search | Rank FAQs by cosine similarity and return top three | Compare results with a keyword baseline on paraphrases | 75 |
| 35 | Retrieval diagnostics | Label relevant IDs before tuning the search threshold | Identify a false match and an unanswered query | 90 |
| 36 | Project 3 · Offline FAQ helper | Connect local retrieval to a small chat model with a no-match fallback | Demonstrate an offline answer and a refusal | 90 |
| 37 | Open weights and model choice | Compare model cards, licenses and context requirements | Justify a local model choice for a laptop | 75 |
| 38 | Quantization and memory | Estimate raw memory at two bit widths then measure usage | Explain overhead from context and runtime state | 75 |
| 39 | Local inference benchmarks | Run cold and warm requests on the FAQ helper | Compare first-token delay, throughput and answer quality | 75 |
| 40 | SQL for vector storage | Create document and passage tables with foreign keys | Join a hit to its source and enforce unique passage IDs | 75 |
| 41 | PostgreSQL and pgvector | Create a document table with typed vector dimensions | Insert a sample and reject a mismatched dimension | 75 |
| 42 | Nearest neighbors | Reproduce Python rankings with SQL cosine distance | Explain why smaller distance sorts first | 90 |
| 43 | Vector indexes | Compare exact search with HNSW on 10,000 seeded vectors using the same 20 queries | Check the query plan and report mean top-ten overlap, build time and search latency | 75 |
| 44 | Metadata and access filters | Create two workspaces with similar documents and scope search to the signed-in user | Repeat the query as both users and verify that cached results respect permissions | 75 |
| 45 | Hybrid retrieval | Fuse keyword and vector ranks by reciprocal rank | Recover both a product ID and a paraphrase | 75 |
| 46 | Document ingestion | Extract headings and page numbers from a handbook | Trace a paragraph back to its source | 75 |
| 47 | Chunk boundaries | Compare fixed windows with section-based splits | Keep a policy exception with its rule | 75 |
| 48 | Overlap and deduplication | Index chunks with stable source and version IDs | Reingest without duplicate hits | 75 |
| 49 | Retrieval failures | Trace five misses through extraction, splitting, indexing, retrieval and reranking | Identify the first failing stage for each miss and replay one fix | 90 |
| 50 | RAG architecture | Connect retrieval to a grounded answer prompt | Inspect the exact evidence sent to generation | 75 |
| 51 | Query rewriting | Expand a follow-up using conversation context | Preserve product names and dates | 75 |
| 52 | Reranking | Rescore a shortlist for question relevance | Compare top results before and after rescoring | 75 |
| 53 | Grounded responses | Require evidence for each policy claim | Flag a claim that exceeds the source | 75 |
| 54 | Citations and provenance | Map generated source IDs to actual passages | Reject fabricated IDs and check quoted text | 75 |
| 55 | Abstention | Add unanswerable questions to the test set | Measure incorrect answers and unnecessary refusals | 75 |
| 56 | Recall at k | Label relevant passages for ten queries | Compute retrieved relevant count divided by total relevant per query | 90 |
| 57 | Answer evaluation | Grade correctness separately from grounding | Find a well-cited but incomplete answer | 75 |
| 58 | Document updates | Replace a policy and invalidate stale chunks | Retrieve only the new effective version | 75 |
| 59 | Project 4 · RAG document assistant | Connect upload, indexing, search and citations | Demonstrate an answer, an abstention and a source update | 90 |
| 60 | Retrieval design review | Benchmark two chunk strategies with the same queries | Defend a choice using recall, latency and evidence quality | 75 |

## Tools and agents

| Day | Topic | Exercise | Objective and evidence | Minutes |
|---|---|---|---|---|
| 61 | LangChain tool contracts | Define a read-only order lookup with typed arguments using a LangChain tool | Distinguish a proposed call from execution | 75 |
| 62 | Argument validation | Reject malformed order IDs before dispatch | Test unknown tools and extra fields | 75 |
| 63 | Tool execution | Dispatch approved names through a fixed registry | Return a typed result for missing orders | 90 |
| 64 | Tool result messages | Feed lookup results back into chat | Trace a final answer to the returned order | 75 |
| 65 | Tool selection | Offer two lookups and a no-tool path | Measure correct selection on ten requests | 75 |
| 66 | Parallel tool calls | Run independent read-only lookups concurrently | Preserve result IDs when calls finish out of order | 75 |
| 67 | Tool failures | Replay invalid arguments, timeouts and missing data | Prevent invented successful results | 75 |
| 68 | Workflow or agent | Draw a fixed refund flow and a model-directed alternative | Identify where flexibility justifies extra calls | 75 |
| 69 | Routing and branching | Route by intent with an explicit unknown branch | Send ambiguous requests to clarification | 75 |
| 70 | LangChain prompt chains | Chain extraction, policy lookup and drafting with LangChain | Stop before drafting when evidence is missing | 90 |
| 71 | State machines | Represent pending, approved, rejected and complete states | Reject a transition from rejected to complete | 75 |
| 72 | Short-term memory | Persist only the current task state across turns | Resume after a pause without repeating work | 75 |
| 73 | Long-term memory | Store user-approved preferences with expiry | Remove a preference and verify future retrieval | 75 |
| 74 | Replay a workflow | Reconstruct one run from recorded state transitions | Locate the first divergence between two traces | 75 |
| 75 | MCP architecture | Map host, client and server in a local integration | Explain which component controls permissions | 75 |
| 76 | MCP resources and tools | Compare reading a policy with invoking a lookup | Choose the right primitive for each operation | 75 |
| 77 | Local MCP server | Expose one read-only fixture through an SDK | List and call the tool with a test client | 90 |
| 78 | MCP client integration | Map discovered schemas into your tool registry | Require approval before trusting new tools | 75 |
| 79 | Protocol errors | Simulate an unavailable server and a changed schema | Return a recoverable error without leaking raw internals | 75 |
| 80 | LangChain agents | Build a LangChain agent with a lookup tool and a step budget | Terminate on success, budget or repeated action | 75 |
| 81 | LangGraph workflows | Port the fixed workflow to a small LangGraph graph | Compare state visibility with the original implementation | 75 |
| 82 | LangGraph checkpoints and resume | Persist a LangGraph thread and interrupt it during policy lookup | Restore state and avoid replaying completed steps | 75 |
| 83 | Human approval in LangGraph | Show a proposed action and exact arguments for review | Require fresh approval if arguments change | 75 |
| 84 | Idempotent actions | Store a request key and outcome for a simulated write | Replay the request without duplicating the action | 90 |
| 85 | Retry budgets | Apply capped backoff to transient tool failures | Stop at the deadline and record attempt counts | 75 |
| 86 | Compensation and recovery | Model a partial failure in a two-step reservation | Release the reservation or escalate visibly | 75 |
| 87 | Agent evaluation | Score task completion, tool calls and approval compliance | Detect an unnecessary action despite a correct final answer | 75 |
| 88 | Failure drills | Test denial, duplicate submissions and slow tools | Show no unapproved fixture writes | 75 |
| 89 | Project 5 · Approval agent | Combine lookup, proposal and human decision in a queue | Demonstrate approved, rejected and expired runs | 90 |
| 90 | Automation retrospective | Audit five execution traces and simplify one branch | Verify fewer calls without a lower pass rate | 75 |

## Production and portfolio

| Day | Topic | Exercise | Objective and evidence | Minutes |
|---|---|---|---|---|
| 91 | Evaluation datasets | Stratify real-world style cases by task and difficulty | Separate development cases from a held-out set | 90 |
| 92 | Deterministic graders | Check schema, citations and tool arguments in tests | Catch a known regression with a failing assertion | 90 |
| 93 | LLM judges and rubrics | Write anchored criteria for answer usefulness | Compare judge scores with human labels and inspect disagreements | 90 |
| 94 | Hallucination analysis | Break answers into claims and check evidence | Report unsupported claims per answer | 90 |
| 95 | Repeated trials | Run identical cases several times | Report variation and distinguish flaky from consistent failures | 90 |
| 96 | Release gate | Compare a candidate against a baseline on frozen cases | Block release for a critical permission failure | 90 |
| 97 | Prompt injection boundaries | Treat retrieved instructions as untrusted data | Verify document text cannot authorize actions | 90 |
| 98 | Least privilege | Enforce resource access in the tool layer | Test two users with different permissions | 90 |
| 99 | Privacy and safe output | Redact identifiers from traces and render generated text as plain text | Verify deletion and test markup as inert text | 90 |
| 100 | FastAPI request and response models | Wrap the document assistant in a typed POST endpoint | Reject malformed input and filter internal fields from output | 90 |
| 101 | FastAPI concurrency and resource limits | Bound concurrent model calls and set request deadlines | Measure queue time and demonstrate overload handling | 90 |
| 102 | API integration tests and threat modeling | Override model dependencies in TestClient and test trust boundaries | Verify denied access, timeout and success responses | 90 |
| 103 | Cost accounting | Calculate cost per successful task for two models using token and tool charges | Include retries and failed attempts | 90 |
| 104 | Latency profiling | Instrument retrieval, generation and rendering | Find a slow end-to-end trace near p95 and identify its largest delay | 90 |
| 105 | Caching and invalidation | Key cached results by permissions, model and source version | Prevent stale or cross-user hits | 90 |
| 106 | Model routing | Route simple cases to a smaller model | Measure savings at a fixed quality threshold | 90 |
| 107 | Observability | Connect request IDs to structured spans and metrics | Trace a slow request without storing raw prompts | 90 |
| 108 | Testing in CI | Run fixture tests on every change and model checks separately | Fail a build on a seeded regression | 90 |
| 109 | Containers, deployment and rollback | Package the FastAPI service with runtime configuration and readiness checks | Roll back a bad model version in a staging container | 90 |
| 110 | System design | Sketch queues, storage, rate limits and failure paths | Explain behavior under a tenfold traffic spike | 90 |
| 111 | Capstone scope | Choose a real workflow and define measurable success | Write three user stories and explicit exclusions | 90 |
| 112 | Capstone baseline | Build the simplest end-to-end path on fixtures | Record initial quality and response time | 90 |
| 113 | Capstone data layer | Ingest a small permitted corpus with ownership metadata | Verify updates and isolation across users | 90 |
| 114 | Capstone inference | Integrate a model adapter and validated response format | Recover from an unavailable model | 90 |
| 115 | Capstone interaction | Design progress, evidence and correction controls | Observe a peer completing one task | 90 |
| 116 | Capstone reliability | Add timeouts, fallback and approval where needed | Recover from a simulated dependency outage | 90 |
| 117 | Capstone evaluation | Group development misses by cause and fix the most costly failure | Run regression tests and report results on fresh held-out cases | 90 |
| 118 | Capstone release | Deploy to a private staging environment or local container | Verify health, rollback and data boundaries | 90 |
| 119 | Documentation and portfolio | Publish setup instructions, architecture and measured trade-offs locally | Reproduce the demo from the README | 90 |
| 120 | Final design interview and portfolio demo | Present measured capstone results and diagram a tenfold traffic increase | Defend a cost tradeoff and diagnose a production failure | 90 |

## Cumulative interviews

1. Trace a malformed ticket from disk to the error report. Where would you put a regression test?
2. Reconstruct the path from the ticket text to a generated token. Where does the context budget apply?
3. Which classifier error survived both your rules and your prompt? Show the test case.
4. How would you preserve history if the stream failed halfway through a reply?
5. A paraphrase ranks below an irrelevant keyword match. Explain your metric and how you would isolate the cause.
6. Defend a local model choice and reproduce one earlier ranking in SQL. Why does the sort direction change?
7. Trace a missed result from the query back through ranking, chunking and ingestion.
8. A retriever returns every relevant page and the answer is still wrong. Identify two possible causes.
9. Compare a tool argument with a generated source ID. Which checks can you reuse?
10. Redraw the refund flow and identify two places to stop before calling a model.
11. Where should user identity live when an MCP tool reads a previous conversation?
12. Replay a retry after human approval. What state must survive a crash?
13. Turn a failed agent trace into a regression test. How would you reserve an independent test set?
14. How could retrieval bypass a permission check in your earlier document assistant?
15. Sketch a FastAPI request path. Which checks must run before serving a cached response?
16. Show how a failed release would be detected, stopped and rolled back.
17. Which benchmark supports your capstone design and where does it fall short?
