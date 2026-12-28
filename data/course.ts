export const months = [
  "AI and LLM Fundamentals",
  "Applied LLM Development",
  "AI Agents and Automation",
  "Production AI Engineering",
];
const guides = [
  { // Day 1 · Python setup, values and branching
    prerequisites: [], subtopics: ["Variables", "strings", "Boolean conditions"],
    source: "Python", section: "3.2. First Steps Towards Programming",
    url: "https://docs.python.org/3/tutorial/introduction.html#first-steps-towards-programming",
    output: "A two-row trace showing the value, condition and route for a refund and a login request.",
  },
  { // Day 2 · Functions and clean text
    prerequisites: ["1"], subtopics: ["Parameters", "return values", "normalization"],
    source: "Python", section: "4.8. Defining Functions",
    url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    output: "A reusable normalizer with before and after values for mixed case, spaces and empty text.",
  },
  { // Day 3 · Lists, dictionaries and JSON
    prerequisites: ["2"], subtopics: ["Lists", "dictionaries", "JSON encoding"],
    source: "Python", section: "Basic Usage",
    url: "https://docs.python.org/3/library/json.html#basic-usage",
    output: "A JSON fixture and a duplicate-ID check that identifies the offending ticket.",
  },
  { // Day 4 · Files and iteration
    prerequisites: ["3"], subtopics: ["File handles", "iteration", "line numbers"],
    source: "Python", section: "7.2.1. Methods of file objects",
    url: "https://docs.python.org/3/tutorial/inputoutput.html#methods-of-file-objects",
    output: "A line-by-line import report that keeps the original positions of two good rows around a blank line.",
  },
  { // Day 5 · Validation and exception handling
    prerequisites: ["4"], subtopics: ["Exception types", "validation", "quarantine"],
    source: "Python", section: "8.3. Handling Exceptions",
    url: "https://docs.python.org/3/tutorial/errors.html#handling-exceptions",
    output: "A rejected-row file with distinct reasons for bad syntax and bad fields, plus the next valid record.",
  },
  { // Day 6 · Unit tests and edge cases
    prerequisites: ["2", "5"], subtopics: ["Assertions", "edge cases", "regression tests"],
    source: "Python", section: "Basic example",
    url: "https://docs.python.org/3/library/unittest.html#basic-example",
    output: "A failing test for a false match and the passing test after the smallest fix.",
  },
  { // Day 7 · Week 1 lab · Ticket router and Python checkpoint
    prerequisites: ["4", "6"], subtopics: ["Virtual environments", "Git", "reproducible runs"],
    source: "Python", section: "Creating virtual environments",
    url: "https://docs.python.org/3/library/venv.html#creating-virtual-environments",
    output: "A local Git commit of the router and tests with one command to rerun five unseen cases in a fresh environment.",
  },
  { // Day 8 · AI, ML and training vs inference
    prerequisites: ["7"], subtopics: ["Fitting", "class frequency", "inference"],
    source: "scikit-learn", section: "DummyClassifier · most_frequent strategy",
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html#dummyclassifier",
    output: "A table comparing rule and majority predictions before and after changing the training labels.",
  },
  { // Day 9 · Evaluation and confusion counts
    prerequisites: ["8"], subtopics: ["Precision", "recall", "class imbalance"],
    source: "Google ML Crash Course", section: "Choice of metric and tradeoffs",
    url: "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall#choice_of_metric_and_tradeoffs",
    output: "A confusion table with counts and fractions for billing, plus the cost of one missed refund.",
  },
  { // Day 10 · Tokenization and context windows
    prerequisites: ["2", "8"], subtopics: ["Subwords", "token IDs", "context budgets"],
    source: "Hugging Face", section: "Byte pair encoding (BPE)",
    url: "https://huggingface.co/docs/transformers/tokenizer_summary#byte-pair-encoding-bpe",
    output: "A budget trace showing which old turn was removed and when a shorter question is required.",
  },
  { // Day 11 · Attention and transformers
    prerequisites: ["10"], subtopics: ["Vectors", "dot products", "causal attention"],
    source: "Hugging Face", section: "Attention layers",
    url: "https://huggingface.co/learn/llm-course/chapter1/4#attention-layers",
    output: "A handwritten score, mask and weighted sum for one token, with the future entry crossed out.",
  },
  { // Day 12 · LLMs, decoding and hallucinations
    prerequisites: ["11"], subtopics: ["Logits", "temperature", "sampling"],
    source: "Hugging Face", section: "Transformers are language models",
    url: "https://huggingface.co/learn/llm-course/chapter1/4#transformers-are-language-models",
    output: "Two probability distributions for the same logits and a likely answer that still needs checking.",
  },
  { // Day 13 · HTTP and model APIs
    prerequisites: ["3", "5"], subtopics: ["HTTP", "request bodies", "response parsing"],
    source: "Ollama", section: "Chat API · Response",
    url: "https://docs.ollama.com/api/chat",
    output: "A saved request and two responses, one missing the field needed to read the answer.",
  },
  { // Day 14 · Week 2 lab · Local inference with Ollama
    prerequisites: ["10", "13"], subtopics: ["Local inference", "chat messages", "replay"],
    source: "Ollama", section: "Run a model locally",
    url: "https://docs.ollama.com/quickstart#run-a-model-locally",
    output: "A request trace from message to parsed label with the runtime or replay clearly identified.",
  },
  { // Day 15 · Prompt anatomy and roles
    prerequisites: ["8", "14"], subtopics: ["Roles", "templates", "instructions"],
    source: "Hugging Face", section: "Using apply_chat_template",
    url: "https://huggingface.co/docs/transformers/chat_templating#using-applychattemplate",
    output: "Five predictions beside the Day 8 baseline, with the instruction and ticket in separate messages.",
  },
  { // Day 16 · Few-shot classification
    prerequisites: ["9", "15"], subtopics: ["Demonstrations", "validation", "data leakage"],
    source: "Google ML Crash Course", section: "Training, validation, and test sets",
    url: "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets#training_validation_and_test_sets",
    output: "A comparison of zero and two examples on the same development IDs, excluding demonstration tickets.",
  },
  { // Day 17 · Prompt versioning
    prerequisites: ["16"], subtopics: ["Version control", "generation settings", "traceability"],
    source: "Ollama", section: "Chat API · Body",
    url: "https://docs.ollama.com/api/chat",
    output: "Two versioned request bodies and a diff explaining exactly which input changed for one ticket.",
  },
  { // Day 18 · Structured outputs and JSON Schema
    prerequisites: ["3", "17"], subtopics: ["JSON Schema", "enums", "structured output"],
    source: "Ollama", section: "Generating structured JSON with a schema",
    url: "https://docs.ollama.com/capabilities/structured-outputs#generating-structured-json-with-a-schema",
    output: "A label schema, one accepted object and a rejected fourth label.",
  },
  { // Day 19 · Validation and fallback
    prerequisites: ["5", "18"], subtopics: ["Required keys", "extra fields", "fallback"],
    source: "JSON Schema", section: "Additional Properties",
    url: "https://json-schema.org/understanding-json-schema/reference/object#additionalproperties",
    output: "A decision table distinguishing valid unknown labels, missing fields and extra keys.",
  },
  { // Day 20 · Project 1 · Ticket classifier
    prerequisites: ["9", "19"], subtopics: ["CLI integration", "fixture replay", "error analysis"],
    source: "Ollama", section: "Tips for reliable structured outputs",
    url: "https://docs.ollama.com/capabilities/structured-outputs#tips-for-reliable-structured-outputs",
    output: "A ten-ticket report comparing majority, rules and model results, including invalid replies and review workload.",
  },
  { // Day 21 · Week 3 lab · Prompt regression
    prerequisites: ["17", "20"], subtopics: ["Regression tests", "frozen cases", "selection bias"],
    source: "scikit-learn", section: "12.2.1. How to avoid data leakage",
    url: "https://scikit-learn.org/stable/common_pitfalls.html#how-to-avoid-data-leakage",
    output: "A per-ticket diff with a regression hidden by the total score and a decision on which prompt to keep.",
  },
  { // Day 22 · Conversation history
    prerequisites: ["14"], subtopics: ["Conversation roles", "session IDs", "history"],
    source: "Ollama", section: "Chat API · Body",
    url: "https://docs.ollama.com/api/chat",
    output: "Two transcripts where the same follow-up resolves to different locations in separate sessions.",
  },
  { // Day 23 · Context trimming
    prerequisites: ["10", "22"], subtopics: ["Token reserves", "turn boundaries", "trimming"],
    source: "Ollama", section: "Check allocated context length and model offloading",
    url: "https://docs.ollama.com/context-length#check-allocated-context-length-and-model-offloading",
    output: "A before-and-after history for a long request with preserved instructions and complete turns.",
  },
  { // Day 24 · Streaming responses
    prerequisites: ["4", "13"], subtopics: ["HTTP streaming", "NDJSON", "UTF-8"],
    source: "Ollama", section: "When to use streaming vs non-streaming",
    url: "https://docs.ollama.com/api/streaming#when-to-use-streaming-vs-non-streaming",
    output: "A reconstructed response for a byte split inside Café and an incomplete final record.",
  },
  { // Day 25 · Chat interface
    prerequisites: ["24"], subtopics: ["Flushing", "draft state", "terminal events"],
    source: "Python", section: "print() · flush",
    url: "https://docs.python.org/3/library/functions.html#print",
    output: "Three terminal snapshots showing the draft during generation, after a failure and on success.",
  },
  { // Day 26 · Cancellation and deadlines
    prerequisites: ["25"], subtopics: ["Async I/O", "cancellation", "stale events"],
    source: "Python", section: "Task cancellation",
    url: "https://docs.python.org/3/library/asyncio-task.html#task-cancellation",
    output: "A trace of a cancelled turn and a new request that ignores a late chunk.",
  },
  { // Day 27 · Timeouts and retries
    prerequisites: ["13", "26"], subtopics: ["Deadlines", "backoff", "retry budgets"],
    source: "AWS", section: "Retries and backoff",
    url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
    output: "An attempt log with elapsed time for a transient error, a permanent error and a deadline.",
  },
  { // Day 28 · Week 4 lab · Broken streams
    prerequisites: ["24", "27"], subtopics: ["Truncation", "restarts", "commit boundaries"],
    source: "Ollama", section: "Streaming errors",
    url: "https://docs.ollama.com/api/errors#streaming-errors",
    output: "A broken stream replay where one explicit restart produces just one saved pair.",
  },
  { // Day 29 · Project 2 · Streaming chatbot
    prerequisites: ["23", "28"], subtopics: ["Chat state", "streaming", "cancellation"],
    source: "Ollama", section: "Handling streamed chunks",
    url: "https://docs.ollama.com/capabilities/streaming#handling-streamed-chunks",
    output: "A three-turn demo, a fourth cancelled turn and an empty second session with a timeout.",
  },
  { // Day 30 · Chatbot release review
    prerequisites: ["29"], subtopics: ["Setup instructions", "reproducibility", "release checks"],
    source: "GitHub", section: "About READMEs",
    url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes#about-readmes",
    output: "A README and a clean-folder transcript matching the Day 29 demo.",
  },
  { // Day 31 · Embeddings and semantic similarity
    prerequisites: ["9", "14"], subtopics: ["Embeddings", "vocabulary mismatch", "relevance"],
    source: "Ollama", section: "Generate embeddings",
    url: "https://docs.ollama.com/capabilities/embeddings#generate-embeddings",
    output: "A keyword versus vector comparison for pickup, refund and one unrelated question.",
  },
  { // Day 32 · Cosine similarity
    prerequisites: ["11", "31"], subtopics: ["Vector norms", "cosine", "zero vectors"],
    source: "scikit-learn", section: "cosine_similarity · formula and examples",
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html#cosine-similarity",
    output: "A calculation sheet for parallel, orthogonal and zero vectors including a rejection rule.",
  },
  { // Day 33 · Local embedding API
    prerequisites: ["13", "32"], subtopics: ["Batch embedding", "model identity", "dimension checks"],
    source: "Ollama", section: "Embed API · Response",
    url: "https://docs.ollama.com/api/embed",
    output: "A manifest with encoder identity and width, plus a refused incompatible query.",
  },
  { // Day 34 · Exact semantic search
    prerequisites: ["32", "33"], subtopics: ["Exact search", "cosine distance", "stable ties"],
    source: "pgvector", section: "Distances",
    url: "https://github.com/pgvector/pgvector#user-content-distances",
    output: "A top-three list with scores and a deterministic order when two passages tie.",
  },
  { // Day 35 · Week 5 lab · Retrieval diagnostics
    prerequisites: ["9", "34"], subtopics: ["Thresholds", "false matches", "missed answers"],
    source: "scikit-learn", section: "3.3.1. Post-tuning the decision threshold",
    url: "https://scikit-learn.org/stable/modules/classification_threshold.html#post-tuning-the-decision-threshold",
    output: "A threshold table on Q1–Q4 with both unsupported matches and missed supported cases.",
  },
  { // Day 36 · Project 3 · Offline FAQ helper
    prerequisites: ["14", "35"], subtopics: ["Local generation", "grounding", "refusal"],
    source: "Ollama", section: "Generating structured JSON with a schema",
    url: "https://docs.ollama.com/capabilities/structured-outputs#generating-structured-json-with-a-schema",
    output: "A pickup answer citing P, a Sunday refusal and a timing log marked live or replay.",
  },
  { // Day 37 · Open weights and model choice
    prerequisites: ["36"], subtopics: ["Hugging Face model cards", "licenses", "context"],
    source: "Hugging Face", section: "Model card metadata",
    url: "https://huggingface.co/docs/hub/model-cards#model-card-metadata",
    output: "A comparison of two candidate models with license, context, artifact size and one reason to reject each.",
  },
  { // Day 38 · Quantization and memory
    prerequisites: ["37"], subtopics: ["Quantization", "weight size", "memory overhead"],
    source: "llama.cpp", section: "Quantize the GGUF",
    url: "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md#user-content-quantize-the-gguf",
    output: "A raw weight estimate at two bit widths beside observed process memory or a labeled replay.",
  },
  { // Day 39 · Local inference benchmarks
    prerequisites: ["36", "38"], subtopics: ["Cold starts", "throughput", "first token"],
    source: "Ollama", section: "Usage metrics · Example response",
    url: "https://docs.ollama.com/api/usage#example-response",
    output: "A timing table separating load, first content and terminal event for the same FAQ request.",
  },
  { // Day 40 · SQL for vector storage
    prerequisites: ["3", "34"], subtopics: ["Primary keys", "foreign keys", "SQL joins"],
    source: "PostgreSQL", section: "5.5.5. Foreign Keys",
    url: "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK",
    output: "A joined passage and revision plus the duplicate and orphan inserts rejected by the database.",
  },
  { // Day 41 · PostgreSQL and pgvector
    prerequisites: ["33", "40"], subtopics: ["pgvector", "typed dimensions", "constraints"],
    source: "pgvector", section: "Storing",
    url: "https://github.com/pgvector/pgvector#user-content-storing",
    output: "A vector table and the failed insert for a two-coordinate vector in a three-coordinate column.",
  },
  { // Day 42 · Week 6 lab · Nearest neighbors
    prerequisites: ["34", "41"], subtopics: ["Nearest neighbors", "distance order", "parity"],
    source: "pgvector", section: "Querying",
    url: "https://github.com/pgvector/pgvector#user-content-querying",
    output: "A 15-row SQL export checked against Python, including the three-way tie in ID order.",
  },
  { // Day 43 · Vector indexes
    prerequisites: ["42"], subtopics: ["HNSW", "recall at ten", "search latency"],
    source: "pgvector", section: "HNSW",
    url: "https://github.com/pgvector/pgvector#user-content-hnsw",
    output: "Keep a benchmark table for Day 59 with build time, plans, mean overlap and milliseconds per query at two search settings.",
  },
  { // Day 44 · Metadata and access filters
    prerequisites: ["43"], subtopics: ["Workspace scope", "authorization", "cache keys"],
    source: "OWASP", section: "Validate the Permissions on Every Request",
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html#validate-the-permissions-on-every-request",
    output: "Two users’ top results for the same query before and after warming the cache. Include a denied document.",
  },
  { // Day 45 · Hybrid retrieval
    prerequisites: ["34", "44"], subtopics: ["Lexical ranking", "reciprocal rank fusion", "tie handling"],
    source: "Microsoft", section: "How RRF ranking works",
    url: "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking#how-rrf-ranking-works",
    output: "A fused ranking for an exact SKU and a paraphrase showing each list’s contribution to the winners.",
  },
  { // Day 46 · Document ingestion
    prerequisites: ["4", "40"], subtopics: ["PDF text extraction", "OCR", "provenance"],
    source: "pypdf", section: "OCR vs. Text Extraction",
    url: "https://pypdf.readthedocs.io/en/stable/user/extract-text.html#ocr-vs-text-extraction",
    output: "A page manifest for a two-page sample with headings, source ID and a flag for a page that needs OCR.",
  },
  { // Day 47 · Chunk boundaries
    prerequisites: ["46"], subtopics: ["Chunk size", "headings", "policy exceptions"],
    source: "LangChain", section: "Text structure-based",
    url: "https://docs.langchain.com/oss/python/integrations/splitters/index#text-structure-based",
    output: "Side-by-side chunks of one policy showing whether its exception survives a boundary.",
  },
  { // Day 48 · Overlap and deduplication
    prerequisites: ["40", "47"], subtopics: ["Overlap", "stable IDs", "deduplication"],
    source: "LangChain", section: "Document structure-based",
    url: "https://docs.langchain.com/oss/python/integrations/splitters/index#document-structure-based",
    output: "An ingestion log with the same unique chunk count after importing the same version twice.",
  },
  { // Day 49 · Week 7 lab · Retrieval failures
    prerequisites: ["45", "48"], subtopics: ["Retrieval traces", "failure isolation", "replay"],
    source: "LangChain", section: "Retrieval pipeline",
    url: "https://docs.langchain.com/oss/python/langchain/retrieval#retrieval-pipeline",
    output: "Five failed queries labeled by first broken stage, with a before-and-after trace for one repair.",
  },
  { // Day 50 · RAG architecture
    prerequisites: ["36", "49"], subtopics: ["Retrieval", "context assembly", "generation"],
    source: "LangChain", section: "2-step RAG",
    url: "https://docs.langchain.com/oss/python/langchain/retrieval#2-step-rag",
    output: "A complete prompt with the user question, numbered evidence and answer side by side.",
  },
  { // Day 51 · Query rewriting
    prerequisites: ["22", "50"], subtopics: ["Follow-ups", "query rewriting", "entity preservation"],
    source: "Microsoft", section: "Evaluate the response",
    url: "https://learn.microsoft.com/en-us/azure/search/semantic-how-to-query-rewrite#evaluate-the-response",
    output: "Three original and rewritten query pairs with product codes and dates checked for drift.",
  },
  { // Day 52 · Reranking
    prerequisites: ["45", "51"], subtopics: ["Candidate recall", "reranking", "context precision"],
    source: "Sentence Transformers", section: "Re-Ranker: Cross-Encoder",
    url: "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html#re-ranker-cross-encoder",
    output: "An annotated shortlist before and after reranking showing how many top passages are useful.",
  },
  { // Day 53 · Grounded responses
    prerequisites: ["50", "52"], subtopics: ["Grounding", "claims", "evidence coverage"],
    source: "LangSmith", section: "Groundedness: Response vs retrieved docs",
    url: "https://docs.langchain.com/langsmith/evaluate-rag-tutorial#groundedness-response-vs-retrieved-docs",
    output: "A claim-to-passage table with one unsupported clause removed from the answer.",
  },
  { // Day 54 · Citations and provenance
    prerequisites: ["46", "53"], subtopics: ["Citation IDs", "provenance", "quote verification"],
    source: "LangSmith", section: "Groundedness: Response vs retrieved docs",
    url: "https://docs.langchain.com/langsmith/evaluate-rag-tutorial#groundedness-response-vs-retrieved-docs",
    output: "A citation checker that rejects an unknown ID and a quote missing from a real passage.",
  },
  { // Day 55 · Abstention
    prerequisites: ["35", "54"], subtopics: ["Abstention", "false refusals", "unsupported answers"],
    source: "Google ML Crash Course", section: "Choice of metric and tradeoffs",
    url: "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall#choice_of_metric_and_tradeoffs",
    output: "A two-by-two answer versus refusal table for supported and unsupported questions.",
  },
  { // Day 56 · Week 8 lab · Recall at k
    prerequisites: ["52", "55"], subtopics: ["Recall at k", "relevance judgments", "averaging"],
    source: "Elasticsearch", section: "Recall at K (R@k)",
    url: "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval#k-recall",
    output: "Per-query recall at two cutoffs on ten labeled queries. Report zero-relevant cases separately.",
  },
  { // Day 57 · Answer evaluation
    prerequisites: ["54", "56"], subtopics: ["Correctness", "completeness", "citation accuracy"],
    source: "LangSmith", section: "Correctness: Response vs reference answer",
    url: "https://docs.langchain.com/langsmith/evaluate-rag-tutorial#correctness-response-vs-reference-answer",
    output: "Two separate scores for a grounded but incomplete answer and the fraction of correct citations.",
  },
  { // Day 58 · Document updates
    prerequisites: ["48", "54"], subtopics: ["Versioning", "deletion", "cache invalidation"],
    source: "PostgreSQL", section: "Examples",
    url: "https://www.postgresql.org/docs/current/sql-update.html#id-1.9.3.184.9",
    output: "A trace proving the old policy disappears from both search and cached answers after an update.",
  },
  { // Day 59 · Project 4 · RAG document assistant
    prerequisites: ["43", "57", "58"], subtopics: ["Ingestion", "retrieval", "grounded answers"],
    source: "LangChain", section: "2-step RAG",
    url: "https://docs.langchain.com/oss/python/langchain/retrieval#2-step-rag",
    output: "A ten-query demo with citations, an abstention, a policy update and the Day 43 index decision.",
  },
  { // Day 60 · Retrieval design review
    prerequisites: ["59"], subtopics: ["Controlled comparison", "quality", "latency"],
    source: "Microsoft", section: "Solving response time challenges",
    url: "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview#solving-response-time-challenges",
    output: "A one-page decision using the same ten questions under two chunk strategies and one counterexample.",
  },
  { // Day 61 · LangChain tool contracts
    prerequisites: ["13", "18"], subtopics: ["LangChain tools", "schemas", "dispatch"],
    source: "LangChain", section: "Basic tool definition",
    url: "https://docs.langchain.com/oss/python/langchain/tools#basic-tool-definition",
    output: "A read-only order lookup with a printed schema and a trace separating proposal from execution.",
  },
  { // Day 62 · Argument validation
    prerequisites: ["19", "61"], subtopics: ["Pydantic", "field constraints", "allowlists"],
    source: "Pydantic", section: "Extra data",
    url: "https://docs.pydantic.dev/latest/concepts/models/#extra-data",
    output: "Three rejected requests for a bad ID, an extra field and an unknown name, with zero dispatches.",
  },
  { // Day 63 · Week 9 lab · Tool execution
    prerequisites: ["62"], subtopics: ["Registries", "typed results", "missing data"],
    source: "LangChain", section: "Advanced schema definition",
    url: "https://docs.langchain.com/oss/python/langchain/tools#advanced-schema-definition",
    output: "A fixed registry returning distinct found, missing and invalid outcomes for three fixtures.",
  },
  { // Day 64 · Tool result messages
    prerequisites: ["22", "63"], subtopics: ["Tool messages", "call IDs", "evidence"],
    source: "LangChain", section: "Tool message",
    url: "https://docs.langchain.com/oss/python/langchain/messages#tool-message",
    output: "A transcript joining one tool call ID to its result and the final answer.",
  },
  { // Day 65 · Tool selection
    prerequisites: ["9", "64"], subtopics: ["Tool descriptions", "routing", "no-tool decisions"],
    source: "LangChain", section: "Custom tool description",
    url: "https://docs.langchain.com/oss/python/langchain/tools#custom-tool-description",
    output: "A ten-row routing scorecard for two lookups and a direct-answer path.",
  },
  { // Day 66 · Parallel tool calls
    prerequisites: ["26", "64"], subtopics: ["Concurrent reads", "ordering", "correlation IDs"],
    source: "Python", section: "Running tasks concurrently",
    url: "https://docs.python.org/3/library/asyncio-task.html#running-tasks-concurrently",
    output: "Two read results completed in reverse order and correctly reassembled by call ID.",
  },
  { // Day 67 · Tool failures
    prerequisites: ["27", "66"], subtopics: ["Tool errors", "timeouts", "recovery"],
    source: "LangChain", section: "Tool error",
    url: "https://docs.langchain.com/oss/python/langchain/middleware/built-in#tool-error",
    output: "A three-case replay that never reports success for invalid, missing or timed-out data.",
  },
  { // Day 68 · Workflow or agent
    prerequisites: ["65", "67"], subtopics: ["Workflows", "agents", "decision points"],
    source: "LangGraph", section: "Workflows and agents",
    url: "https://docs.langchain.com/oss/python/langgraph/workflows-agents#page-title",
    output: "Two refund flow diagrams with the call budget and the decision that needs model judgment.",
  },
  { // Day 69 · Routing and branching
    prerequisites: ["68"], subtopics: ["Intent routing", "branches", "clarification"],
    source: "LangGraph", section: "Routing",
    url: "https://docs.langchain.com/oss/python/langgraph/workflows-agents#routing",
    output: "A routing table for a refund, a delivery question and an ambiguous request.",
  },
  { // Day 70 · Week 10 lab · LangChain prompt chains
    prerequisites: ["63", "69"], subtopics: ["Prompt chaining", "intermediate checks", "early exit"],
    source: "LangGraph", section: "Prompt chaining",
    url: "https://docs.langchain.com/oss/python/langgraph/workflows-agents#prompt-chaining",
    output: "An extraction-to-draft trace and a missing-policy trace that stops before drafting.",
  },
  { // Day 71 · State machines
    prerequisites: ["69"], subtopics: ["State transitions", "guards", "terminal states"],
    source: "LangGraph", section: "State",
    url: "https://docs.langchain.com/oss/python/langgraph/graph-api#state",
    output: "A transition table and a failed attempt to complete an already rejected request.",
  },
  { // Day 72 · Short-term memory
    prerequisites: ["22", "71"], subtopics: ["Thread identity", "checkpoints", "resumption"],
    source: "LangChain", section: "Usage",
    url: "https://docs.langchain.com/oss/python/langchain/short-term-memory#usage",
    output: "Two independent threads with one paused and resumed without another lookup.",
  },
  { // Day 73 · Long-term memory
    prerequisites: ["44", "72"], subtopics: ["Consent", "namespaces", "expiry"],
    source: "LangChain", section: "Memory storage",
    url: "https://docs.langchain.com/oss/python/langchain/long-term-memory#memory-storage",
    output: "A preference record with consent and expiry plus empty reads after deletion and from another user.",
  },
  { // Day 74 · Replay a workflow
    prerequisites: ["71", "72"], subtopics: ["Event logs", "replay", "divergence"],
    source: "LangGraph", section: "Replay",
    url: "https://docs.langchain.com/oss/python/langgraph/use-time-travel#replay",
    output: "A transition log and two reconstructed runs marked at the first differing event.",
  },
  { // Day 75 · MCP architecture
    prerequisites: ["13", "63"], subtopics: ["MCP hosts", "clients", "servers", "JSON-RPC"],
    source: "MCP", section: "Participants",
    url: "https://modelcontextprotocol.io/docs/learn/architecture#participants",
    output: "A sequence diagram labeling who authorizes the call and where the transport boundary sits.",
  },
  { // Day 76 · MCP resources and tools
    prerequisites: ["75"], subtopics: ["Resource URIs", "tool schemas", "capabilities"],
    source: "MCP", section: "Primitives",
    url: "https://modelcontextprotocol.io/docs/learn/architecture#primitives",
    output: "A policy resource and an order tool mapped to read and call operations with required permissions.",
  },
  { // Day 77 · Week 11 lab · Local MCP server
    prerequisites: ["61", "76"], subtopics: ["MCP SDK", "stdio", "tool discovery"],
    source: "MCP Python SDK v1", section: "Quickstart",
    url: "https://github.com/modelcontextprotocol/python-sdk/tree/v1.x#user-content-quickstart",
    output: "A local server and client transcript with the discovered name, input schema and a fixture result.",
  },
  { // Day 78 · MCP client integration
    prerequisites: ["62", "77"], subtopics: ["Discovery", "schema comparison", "approval"],
    source: "MCP", section: "Listing Tools",
    url: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools#listing-tools",
    output: "An allowlist diff that leaves a newly advertised tool disabled until review.",
  },
  { // Day 79 · Protocol errors
    prerequisites: ["67", "78"], subtopics: ["Protocol errors", "tool errors", "reconnection"],
    source: "MCP", section: "Error Handling",
    url: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools#error-handling",
    output: "Two sanitized responses for a disconnected server and an incompatible schema, with next actions.",
  },
  { // Day 80 · LangChain agents
    prerequisites: ["65", "67", "79"], subtopics: ["LangChain agents", "tool budgets", "stop conditions"],
    source: "LangChain", section: "Tool call limit",
    url: "https://docs.langchain.com/oss/python/langchain/middleware/built-in#tool-call-limit",
    output: "Three traces ending in success, budget exhaustion and a repeated proposal respectively.",
  },
  { // Day 81 · LangGraph workflows
    prerequisites: ["70", "71"], subtopics: ["LangGraph nodes", "conditional edges", "state"],
    source: "LangGraph", section: "Conditional edges",
    url: "https://docs.langchain.com/oss/python/langgraph/graph-api#conditional-edges",
    output: "A graph trace for the Day 70 chain with and without evidence, matched against the original.",
  },
  { // Day 82 · LangGraph checkpoints and resume
    prerequisites: ["72", "81"], subtopics: ["Checkpointers", "thread IDs", "interrupts"],
    source: "LangGraph", section: "Resuming interrupts",
    url: "https://docs.langchain.com/oss/python/langgraph/interrupts#resuming-interrupts",
    output: "A paused thread and resumed trace showing which node restarts and which completed work is reused.",
  },
  { // Day 83 · Human approval in LangGraph
    prerequisites: ["62", "82"], subtopics: ["Human review", "exact arguments", "stale approvals"],
    source: "LangGraph", section: "Approve or reject",
    url: "https://docs.langchain.com/oss/python/langgraph/interrupts#approve-or-reject",
    output: "A proposal review showing that editing the amount discards the earlier approval.",
  },
  { // Day 84 · Week 12 lab · Idempotent actions
    prerequisites: ["74", "83"], subtopics: ["Idempotency keys", "outcomes", "retries"],
    source: "LangGraph", section: "Protect side effects with an idempotency key",
    url: "https://docs.langchain.com/oss/python/langgraph/fault-tolerance#protect-side-effects-with-an-idempotency-key",
    output: "A request ledger where two submissions return the same outcome with a single fixture write.",
  },
  { // Day 85 · Retry budgets
    prerequisites: ["27", "84"], subtopics: ["Retry policies", "backoff", "deadlines"],
    source: "LangGraph", section: "Retries",
    url: "https://docs.langchain.com/oss/python/langgraph/fault-tolerance#retries",
    output: "A timed attempt log that stops before the next delay would exceed the remaining budget.",
  },
  { // Day 86 · Compensation and recovery
    prerequisites: ["71", "85"], subtopics: ["Partial failure", "compensation", "escalation"],
    source: "Microsoft", section: "Solution",
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction#solution",
    output: "A reservation trace with a failed second step and either a recorded release or an escalation.",
  },
  { // Day 87 · Agent evaluation
    prerequisites: ["65", "83"], subtopics: ["Trace scoring", "tool efficiency", "compliance"],
    source: "LangSmith", section: "Runs",
    url: "https://docs.langchain.com/langsmith/evaluation-concepts#runs",
    output: "A run scorecard separating final correctness, unnecessary actions and approval violations.",
  },
  { // Day 88 · Failure drills
    prerequisites: ["84", "86", "87"], subtopics: ["Denial", "duplicate submission", "slow dependencies"],
    source: "OWASP", section: "Prevention and Mitigation Strategies",
    url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    output: "A fixture ledger for three failures proving no unauthorized writes and at most one approved write.",
  },
  { // Day 89 · Project 5 · Approval agent
    prerequisites: ["78", "88"], subtopics: ["Approval queues", "expiry", "action binding"],
    source: "LangGraph", section: "Side effects called before interrupt must be idempotent",
    url: "https://docs.langchain.com/oss/python/langgraph/interrupts#side-effects-called-before-interrupt-must-be-idempotent",
    output: "A queue demo for approval, denial and expiry including a changed proposal and a duplicate replay.",
  },
  { // Day 90 · Automation retrospective
    prerequisites: ["89"], subtopics: ["Ablation", "trace comparison", "complexity"],
    source: "LangSmith", section: "Experiment",
    url: "https://docs.langchain.com/langsmith/evaluation-concepts#experiment",
    output: "Five paired traces with pass counts and total calls before and after removing one branch.",
  },
  { // Day 91 · Week 13 lab · Evaluation datasets
    prerequisites: ["9", "90"], subtopics: ["Sampling bias", "stratification", "held-out cases"],
    source: "Google ML Crash Course", section: "Additional problems with test sets",
    url: "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets#additional_problems_with_test_sets",
    output: "A split manifest by task and difficulty with related examples kept together and no shared IDs.",
  },
  { // Day 92 · Deterministic graders
    prerequisites: ["6", "91"], subtopics: ["Deterministic grading", "schema checks", "regressions"],
    source: "LangSmith", section: "Code",
    url: "https://docs.langchain.com/langsmith/evaluation-concepts#code",
    output: "A grader suite with a failing fixture each for schema, citation and tool arguments.",
  },
  { // Day 93 · LLM judges and rubrics
    prerequisites: ["91", "92"], subtopics: ["Rubrics", "evaluator agreement", "disagreements"],
    source: "LangSmith", section: "LLM-as-judge",
    url: "https://docs.langchain.com/langsmith/evaluation-concepts#llm-as-judge",
    output: "An anchored rubric, paired human and recorded judge scores and a review of one disagreement.",
  },
  { // Day 94 · Hallucination analysis
    prerequisites: ["53", "93"], subtopics: ["Atomic claims", "evidence matching", "unsupported rate"],
    source: "LangSmith", section: "Groundedness: Response vs retrieved docs",
    url: "https://docs.langchain.com/langsmith/evaluate-rag-tutorial#groundedness-response-vs-retrieved-docs",
    output: "An answer annotated claim by claim with unsupported counts and the offending passages.",
  },
  { // Day 95 · Repeated trials
    prerequisites: ["91", "94"], subtopics: ["Repeated trials", "variance", "flaky failures"],
    source: "LangSmith", section: "Experiment",
    url: "https://docs.langchain.com/langsmith/evaluation-concepts#experiment",
    output: "Three outcomes per case with a pass fraction and separate counts for intermittent and consistent failures.",
  },
  { // Day 96 · Release gate
    prerequisites: ["92", "95"], subtopics: ["Release thresholds", "critical failures", "baselines"],
    source: "Google SRE", section: "Testing",
    url: "https://sre.google/sre-book/release-engineering/#testing-Nbsrh0uZ",
    output: "A release decision where one failed permission check overrides an improved average.",
  },
  { // Day 97 · Prompt injection boundaries
    prerequisites: ["50", "89"], subtopics: ["Untrusted content", "instruction boundaries", "authorization"],
    source: "OWASP", section: "Prevention and Mitigation Strategies",
    url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    output: "A fixture where a document requests an action and the tool ledger stays empty.",
  },
  { // Day 98 · Week 14 lab · Least privilege
    prerequisites: ["44", "97"], subtopics: ["Least privilege", "ownership", "default denial"],
    source: "OWASP", section: "Enforce Least Privileges",
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html#enforce-least-privileges",
    output: "A two-user access matrix with a denied cross-workspace request checked at the tool boundary.",
  },
  { // Day 99 · Privacy and safe output
    prerequisites: ["73", "98"], subtopics: ["Redaction", "deletion", "plain-text rendering"],
    source: "OWASP", section: "Data to exclude",
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html#data-to-exclude",
    output: "A scrubbed trace and deletion check plus a screenshot showing markup displayed literally.",
  },
  { // Day 100 · FastAPI request and response models
    prerequisites: ["59", "62", "99"], subtopics: ["FastAPI", "request validation", "response filtering"],
    source: "FastAPI", section: "Add an output model",
    url: "https://fastapi.tiangolo.com/tutorial/response-model/#add-an-output-model",
    output: "A local POST test returning a public answer without internal fields and rejecting a malformed request.",
  },
  { // Day 101 · FastAPI concurrency and resource limits
    prerequisites: ["26", "100"], subtopics: ["Concurrency limits", "queue time", "deadlines"],
    source: "Google SRE", section: "Handling Overload Errors",
    url: "https://sre.google/sre-book/handling-overload/#handling-overload-errors-AVsjHJ",
    output: "A bounded queue trace showing one accepted request and one explicit overload response.",
  },
  { // Day 102 · API integration tests and threat modeling
    prerequisites: ["98", "101"], subtopics: ["Dependency overrides", "TestClient", "trust boundaries"],
    source: "FastAPI", section: "Use the app.dependency_overrides attribute",
    url: "https://fastapi.tiangolo.com/advanced/testing-dependencies/#use-the-app-dependency-overrides-attribute",
    output: "Three repeatable API tests for allowed, denied and timed-out requests without calling a model.",
  },
  { // Day 103 · Cost accounting
    prerequisites: ["27", "102"], subtopics: ["Token usage", "tool charges", "retries"],
    source: "LangChain", section: "Token usage",
    url: "https://docs.langchain.com/oss/python/langchain/messages#token-usage",
    output: "A ledger for two models dividing all attempt costs by successful tasks, with explicit units and assumed rates.",
  },
  { // Day 104 · Latency profiling
    prerequisites: ["39", "101"], subtopics: ["Stage timings", "percentiles", "tail latency"],
    source: "Google SRE", section: "Worrying About Your Tail (or, Instrumentation and Performance)",
    url: "https://sre.google/sre-book/monitoring-distributed-systems/#worrying-about-your-tail-or-instrumentation-and-performance-Yms9Ck",
    output: "One slow trace near p95 annotated with retrieval, generation and rendering time.",
  },
  { // Day 105 · Week 15 lab · Caching and invalidation
    prerequisites: ["58", "98", "104"], subtopics: ["Cache keys", "source revisions", "invalidation"],
    source: "RFC 9111", section: "4.4. Invalidating Stored Responses",
    url: "https://www.rfc-editor.org/rfc/rfc9111.html#name-invalidating-stored-respons",
    output: "A hit and miss matrix varying user permissions, model and document revision independently.",
  },
  { // Day 106 · Model routing
    prerequisites: ["96", "103"], subtopics: ["Model selection", "fallback", "cost versus quality"],
    source: "LangGraph", section: "Routing",
    url: "https://docs.langchain.com/oss/python/langgraph/workflows-agents#routing",
    output: "A baseline and routed run on the same cases reporting cost savings at a fixed quality floor.",
  },
  { // Day 107 · Observability
    prerequisites: ["99", "104"], subtopics: ["Distributed tracing", "span relationships", "metrics"],
    source: "OpenTelemetry", section: "Spans",
    url: "https://opentelemetry.io/docs/concepts/signals/traces/#spans",
    output: "A request trace with parent and child spans, safe attributes and the slowest operation highlighted.",
  },
  { // Day 108 · Testing in CI
    prerequisites: ["92", "102"], subtopics: ["CI/CD", "fixture tests", "release gates"],
    source: "GitHub", section: "Testing your code",
    url: "https://docs.github.com/en/actions/tutorials/build-and-test-code/python#testing-your-code",
    output: "A Python CI workflow with a failed regression run and a separate opt-in live check.",
  },
  { // Day 109 · Containers, deployment and rollback
    prerequisites: ["100", "108"], subtopics: ["Docker images", "readiness", "rollback"],
    source: "FastAPI", section: "Dockerfile",
    url: "https://fastapi.tiangolo.com/deployment/docker/#dockerfile",
    output: "Two tagged service builds and a readiness log showing recovery to the good version after a failed rollout.",
  },
  { // Day 110 · System design
    prerequisites: ["101", "107", "109"], subtopics: ["Capacity", "rate limits", "failure paths"],
    source: "Google SRE", section: "Per-Customer Limits",
    url: "https://sre.google/sre-book/handling-overload/#per-customer-limits-K7sAuk",
    output: "A system diagram and a tenfold traffic estimate naming the first saturated resource and fallback.",
  },
  { // Day 111 · Capstone scope
    prerequisites: ["90", "110"], subtopics: ["User stories", "scope", "success metrics"],
    source: "Google ML Crash Course", section: "Define the success metrics",
    url: "https://developers.google.com/machine-learning/problem-framing/ml-framing#define_the_success_metrics",
    output: "A one-page brief with three user stories, exclusions and numeric quality and latency targets.",
  },
  { // Day 112 · Week 16 lab · Capstone baseline
    prerequisites: ["91", "111"], subtopics: ["Fixture baselines", "scoring", "timing"],
    source: "LangSmith", section: "Offline evaluations",
    url: "https://docs.langchain.com/langsmith/evaluation-concepts#offline-evaluations",
    output: "A frozen starter dataset and baseline report with success count and request timings.",
  },
  { // Day 113 · Capstone data layer
    prerequisites: ["58", "112"], subtopics: ["Data ownership", "updates", "isolation"],
    source: "OWASP", section: "Validate the Permissions on Every Request",
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html#validate-the-permissions-on-every-request",
    output: "A small corpus manifest with owner and revision plus a denied read and a verified update.",
  },
  { // Day 114 · Capstone inference
    prerequisites: ["19", "113"], subtopics: ["Model adapters", "validation", "fallback"],
    source: "Ollama", section: "Generating structured JSON with a schema",
    url: "https://docs.ollama.com/capabilities/structured-outputs#generating-structured-json-with-a-schema",
    output: "A stable adapter contract with valid, malformed and unavailable-model results.",
  },
  { // Day 115 · Capstone interaction
    prerequisites: ["99", "114"], subtopics: ["Progress feedback", "evidence display", "corrections"],
    source: "GOV.UK", section: "Design the tasks",
    url: "https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing#design-the-tasks",
    output: "A short observation log from a peer using synthetic data and one interface change tied to a stumble.",
  },
  { // Day 116 · Capstone reliability
    prerequisites: ["89", "101", "115"], subtopics: ["Timeouts", "fallback", "approval gates"],
    source: "AWS", section: "Timeouts",
    url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
    output: "An outage rehearsal with elapsed time, visible recovery and no unapproved side effects.",
  },
  { // Day 117 · Capstone evaluation
    prerequisites: ["95", "112", "116"], subtopics: ["Failure clustering", "regression", "held-out evaluation"],
    source: "LangSmith", section: "Evaluation lifecycle",
    url: "https://docs.langchain.com/langsmith/evaluation-concepts#evaluation-lifecycle",
    output: "A ranked list of development errors and a separate report on fresh cases after fixing the top cause.",
  },
  { // Day 118 · Capstone release
    prerequisites: ["109", "117"], subtopics: ["Staging", "readiness", "rollback"],
    source: "Google SRE", section: "Deployment",
    url: "https://sre.google/sre-book/release-engineering/#deployment-dbsMi8um",
    output: "A local deployment record with health, permission and rollback checks tied to build tags.",
  },
  { // Day 119 · Week 17 lab · Documentation and portfolio
    prerequisites: ["107", "118"], subtopics: ["Setup", "architecture", "reproducibility"],
    source: "GitHub", section: "About READMEs",
    url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes#about-readmes",
    output: "A README, architecture diagram and clean-folder demo log including one measured compromise.",
  },
  { // Day 120 · Final design interview and portfolio demo
    prerequisites: ["103", "110", "119"], subtopics: ["System design", "cost", "incident diagnosis"],
    source: "Google SRE", section: "The Four Golden Signals",
    url: "https://sre.google/sre-book/monitoring-distributed-systems/#xref_monitoring_golden-signals",
    output: "A portfolio demo with held-out quality, latency, cost per success, one failure and a tenfold scaling diagram.",
  },
];
const rows = `
Python setup, values and branching|Run a script that labels a support ticket using a condition|Trace variables and distinguish a string from a Boolean
Functions and clean text|Normalize requests with a reusable function|Handle blank input and preserve original IDs
Lists, dictionaries and JSON|Round-trip a labeled ticket collection through JSON|Detect duplicate identifiers and distinguish text from parsed objects
Files and iteration|Read newline-delimited JSON one ticket at a time|Keep source line numbers and count valid records
Validation and exception handling|Separate malformed JSON from missing or invalid fields|Quarantine bad rows without hiding unexpected failures
Unit tests and edge cases|Write tests for a ticket classifier using unittest|Reproduce a false match before fixing the rule
Week 1 lab · Ticket router and Python checkpoint|Combine parsing, normalization and routing in a fresh environment|Pass unseen cases and explain a failed prediction
AI, ML and training vs inference|Fit a majority classifier and compare it with hand-written rules|Explain what changes during fitting and how generation differs
Evaluation and confusion counts|Score predictions on held-out tickets|Compute billing precision and recall and justify an error tradeoff
Tokenization and context windows|Budget instructions, history and output using measured token counts|Trim old turns without losing required information
Attention and transformers|Trace one masked attention head using small vectors|Explain how a token combines earlier context without seeing the future
LLMs, decoding and hallucinations|Convert example logits into next-token probabilities|Compare temperatures and show why likelihood cannot verify a fact
HTTP and model APIs|Serialize chat messages and parse a recorded response|Handle a missing field and distinguish transport failures from bad answers
Week 2 lab · Local inference with Ollama|Send a chat request to a local model or replay an offline response|Trace the request through tokenization, generation and parsing
Prompt anatomy and roles|Separate instructions, examples and ticket text|Compare five labels against the rule baseline
Few-shot classification|Add two ambiguous examples to the prompt|Measure changes on different tickets
Prompt versioning|Store prompt versions alongside model settings|Reproduce the inputs behind one changed label
Structured outputs and JSON Schema|Constrain labels to billing, access or unknown|Reject a fourth label in application code
Validation and fallback|Parse a response with missing or extra fields|Route invalid results to manual review
Project 1 · Ticket classifier|Connect the model API to a command-line classifier|Run ten fixtures and summarize errors
Week 3 lab · Prompt regression|Compare two prompt versions on frozen examples|Keep the simpler one if quality ties
Conversation history|Maintain alternating user and assistant messages|Resolve a follow-up without mixing sessions
Context trimming|Reserve a reply budget and drop oldest complete turns|Retain instructions and the latest question
Streaming responses|Read newline-delimited JSON from a chat stream|Reconstruct text even when a read splits a record
Chat interface|Render partial text safely in a browser or terminal|Show pending, complete and failed states
Cancellation and deadlines|Stop generation when a user cancels|Prevent late chunks from entering a new turn
Timeouts and retries|Simulate a transient service failure|Bound retries and surface permanent input errors immediately
Week 4 lab · Broken streams|Replay truncated and delayed chat fixtures|Explain when retrying would duplicate visible output
Project 2 · Streaming chatbot|Wire history, cancellation and streaming into one chat|Complete a three-turn conversation and cancel a fourth
Chatbot release review|Record a short demo and document setup|Rebuild from a clean folder using your instructions
Embeddings and semantic similarity|Map FAQ questions and answers into a shared vector space|Compare a paraphrase with an unrelated question
Cosine similarity|Compute normalized dot products for three vectors|Check orthogonal, identical and zero-vector inputs
Local embedding API|Embed a versioned collection of FAQs with Ollama|Detect mismatched dimensions and model versions
Exact semantic search|Rank FAQs by cosine similarity and return top three|Compare results with a keyword baseline on paraphrases
Week 5 lab · Retrieval diagnostics|Label relevant IDs before tuning the search threshold|Identify a false match and an unanswered query
Project 3 · Offline FAQ helper|Connect local retrieval to a small chat model with a no-match fallback|Demonstrate an offline answer and a refusal
Open weights and model choice|Compare model cards, licenses and context requirements|Justify a local model choice for a laptop
Quantization and memory|Estimate raw memory at two bit widths then measure usage|Explain overhead from context and runtime state
Local inference benchmarks|Run cold and warm requests on the FAQ helper|Compare first-token delay, throughput and answer quality
SQL for vector storage|Create document and passage tables with foreign keys|Join a hit to its source and enforce unique passage IDs
PostgreSQL and pgvector|Create a document table with typed vector dimensions|Insert a sample and reject a mismatched dimension
Week 6 lab · Nearest neighbors|Reproduce Python rankings with SQL cosine distance|Explain why smaller distance sorts first
Vector indexes|Compare exact search with HNSW on 10,000 seeded vectors using the same 20 queries|Check the query plan and report mean top-ten overlap, build time and search latency
Metadata and access filters|Create two workspaces with similar documents and scope search to the signed-in user|Repeat the query as both users and verify that cached results respect permissions
Hybrid retrieval|Fuse keyword and vector ranks by reciprocal rank|Recover both a product ID and a paraphrase
Document ingestion|Extract headings and page numbers from a handbook|Trace a paragraph back to its source
Chunk boundaries|Compare fixed windows with section-based splits|Keep a policy exception with its rule
Overlap and deduplication|Index chunks with stable source and version IDs|Reingest without duplicate hits
Week 7 lab · Retrieval failures|Trace five misses through extraction, splitting, indexing, retrieval and reranking|Identify the first failing stage for each miss and replay one fix
RAG architecture|Connect retrieval to a grounded answer prompt|Inspect the exact evidence sent to generation
Query rewriting|Expand a follow-up using conversation context|Preserve product names and dates
Reranking|Rescore a shortlist for question relevance|Compare top results before and after rescoring
Grounded responses|Require evidence for each policy claim|Flag a claim that exceeds the source
Citations and provenance|Map generated source IDs to actual passages|Reject fabricated IDs and check quoted text
Abstention|Add unanswerable questions to the test set|Measure incorrect answers and unnecessary refusals
Week 8 lab · Recall at k|Label relevant passages for ten queries|Compute retrieved relevant count divided by total relevant per query
Answer evaluation|Grade correctness separately from grounding|Find a well-cited but incomplete answer
Document updates|Replace a policy and invalidate stale chunks|Retrieve only the new effective version
Project 4 · RAG document assistant|Connect upload, indexing, search and citations|Demonstrate an answer, an abstention and a source update
Retrieval design review|Benchmark two chunk strategies with the same queries|Defend a choice using recall, latency and evidence quality
LangChain tool contracts|Define a read-only order lookup with typed arguments using a LangChain tool|Distinguish a proposed call from execution
Argument validation|Reject malformed order IDs before dispatch|Test unknown tools and extra fields
Week 9 lab · Tool execution|Dispatch approved names through a fixed registry|Return a typed result for missing orders
Tool result messages|Feed lookup results back into chat|Trace a final answer to the returned order
Tool selection|Offer two lookups and a no-tool path|Measure correct selection on ten requests
Parallel tool calls|Run independent read-only lookups concurrently|Preserve result IDs when calls finish out of order
Tool failures|Replay invalid arguments, timeouts and missing data|Prevent invented successful results
Workflow or agent|Draw a fixed refund flow and a model-directed alternative|Identify where flexibility justifies extra calls
Routing and branching|Route by intent with an explicit unknown branch|Send ambiguous requests to clarification
Week 10 lab · LangChain prompt chains|Chain extraction, policy lookup and drafting with LangChain|Stop before drafting when evidence is missing
State machines|Represent pending, approved, rejected and complete states|Reject a transition from rejected to complete
Short-term memory|Persist only the current task state across turns|Resume after a pause without repeating work
Long-term memory|Store user-approved preferences with expiry|Remove a preference and verify future retrieval
Replay a workflow|Reconstruct one run from recorded state transitions|Locate the first divergence between two traces
MCP architecture|Map host, client and server in a local integration|Explain which component controls permissions
MCP resources and tools|Compare reading a policy with invoking a lookup|Choose the right primitive for each operation
Week 11 lab · Local MCP server|Expose one read-only fixture through an SDK|List and call the tool with a test client
MCP client integration|Map discovered schemas into your tool registry|Require approval before trusting new tools
Protocol errors|Simulate an unavailable server and a changed schema|Return a recoverable error without leaking raw internals
LangChain agents|Build a LangChain agent with a lookup tool and a step budget|Terminate on success, budget or repeated action
LangGraph workflows|Port the fixed workflow to a small LangGraph graph|Compare state visibility with the original implementation
LangGraph checkpoints and resume|Persist a LangGraph thread and interrupt it during policy lookup|Restore state and avoid replaying completed steps
Human approval in LangGraph|Show a proposed action and exact arguments for review|Require fresh approval if arguments change
Week 12 lab · Idempotent actions|Store a request key and outcome for a simulated write|Replay the request without duplicating the action
Retry budgets|Apply capped backoff to transient tool failures|Stop at the deadline and record attempt counts
Compensation and recovery|Model a partial failure in a two-step reservation|Release the reservation or escalate visibly
Agent evaluation|Score task completion, tool calls and approval compliance|Detect an unnecessary action despite a correct final answer
Failure drills|Test denial, duplicate submissions and slow tools|Show no unapproved fixture writes
Project 5 · Approval agent|Combine lookup, proposal and human decision in a queue|Demonstrate approved, rejected and expired runs
Automation retrospective|Audit five execution traces and simplify one branch|Verify fewer calls without a lower pass rate
Week 13 lab · Evaluation datasets|Stratify real-world style cases by task and difficulty|Separate development cases from a held-out set
Deterministic graders|Check schema, citations and tool arguments in tests|Catch a known regression with a failing assertion
LLM judges and rubrics|Write anchored criteria for answer usefulness|Compare judge scores with human labels and inspect disagreements
Hallucination analysis|Break answers into claims and check evidence|Report unsupported claims per answer
Repeated trials|Run identical cases several times|Report variation and distinguish flaky from consistent failures
Release gate|Compare a candidate against a baseline on frozen cases|Block release for a critical permission failure
Prompt injection boundaries|Treat retrieved instructions as untrusted data|Verify document text cannot authorize actions
Week 14 lab · Least privilege|Enforce resource access in the tool layer|Test two users with different permissions
Privacy and safe output|Redact identifiers from traces and render generated text as plain text|Verify deletion and test markup as inert text
FastAPI request and response models|Wrap the document assistant in a typed POST endpoint|Reject malformed input and filter internal fields from output
FastAPI concurrency and resource limits|Bound concurrent model calls and set request deadlines|Measure queue time and demonstrate overload handling
API integration tests and threat modeling|Override model dependencies in TestClient and test trust boundaries|Verify denied access, timeout and success responses
Cost accounting|Calculate cost per successful task for two models using token and tool charges|Include retries and failed attempts
Latency profiling|Instrument retrieval, generation and rendering|Find a slow end-to-end trace near p95 and identify its largest delay
Week 15 lab · Caching and invalidation|Key cached results by permissions, model and source version|Prevent stale or cross-user hits
Model routing|Route simple cases to a smaller model|Measure savings at a fixed quality threshold
Observability|Connect request IDs to structured spans and metrics|Trace a slow request without storing raw prompts
Testing in CI|Run fixture tests on every change and model checks separately|Fail a build on a seeded regression
Containers, deployment and rollback|Package the FastAPI service with runtime configuration and readiness checks|Roll back a bad model version in a staging container
System design|Sketch queues, storage, rate limits and failure paths|Explain behavior under a tenfold traffic spike
Capstone scope|Choose a real workflow and define measurable success|Write three user stories and explicit exclusions
Week 16 lab · Capstone baseline|Build the simplest end-to-end path on fixtures|Record initial quality and response time
Capstone data layer|Ingest a small permitted corpus with ownership metadata|Verify updates and isolation across users
Capstone inference|Integrate a model adapter and validated response format|Recover from an unavailable model
Capstone interaction|Design progress, evidence and correction controls|Observe a peer completing one task
Capstone reliability|Add timeouts, fallback and approval where needed|Recover from a simulated dependency outage
Capstone evaluation|Group development misses by cause and fix the most costly failure|Run regression tests and report results on fresh held-out cases
Capstone release|Deploy to a private staging environment or local container|Verify health, rollback and data boundaries
Week 17 lab · Documentation and portfolio|Publish setup instructions, architecture and measured trade-offs locally|Reproduce the demo from the README
Final design interview and portfolio demo|Present measured capstone results and diagram a tenfold traffic increase|Defend a cost tradeoff and diagnose a production failure
`
  .trim()
  .split("\n");
const topics = [
  "Essential Python",
  "Model fundamentals",
  "Prompt engineering",
  "Chat interfaces",
  "Embeddings and search",
  "Embeddings and storage",
  "Retrieval",
  "Grounded generation",
  "RAG and tools",
  "Tool workflows",
  "State and MCP",
  "Orchestration",
  "Agent evaluation",
  "Quality and safety",
  "Production systems",
  "Deployment",
  "Capstone",
  "Portfolio",
];
export const weeklyPrompts = [
  "Trace a malformed ticket from disk to the error report. Where would you put a regression test?",
  "Reconstruct the path from the ticket text to a generated token. Where does the context budget apply?",
  "Which classifier error survived both your rules and your prompt? Show the test case.",
  "How would you preserve history if the stream failed halfway through a reply?",
  "A paraphrase ranks below an irrelevant keyword match. Explain your metric and how you would isolate the cause.",
  "Defend a local model choice and reproduce one earlier ranking in SQL. Why does the sort direction change?",
  "Trace a missed result from the query back through ranking, chunking and ingestion.",
  "A retriever returns every relevant page and the answer is still wrong. Identify two possible causes.",
  "Compare a tool argument with a generated source ID. Which checks can you reuse?",
  "Redraw the refund flow and identify two places to stop before calling a model.",
  "Where should user identity live when an MCP tool reads a previous conversation?",
  "Replay a retry after human approval. What state must survive a crash?",
  "Turn a failed agent trace into a regression test. How would you reserve an independent test set?",
  "How could retrieval bypass a permission check in your earlier document assistant?",
  "Sketch a FastAPI request path. Which checks must run before serving a cached response?",
  "Show how a failed release would be detected, stopped and rolled back.",
  "Which benchmark supports your capstone design and where does it fall short?",
];
export const lessons = rows.map((row, i) => {
  const day = i + 1,
    month = Math.ceil(day / 30),
    week = Math.ceil(day / 7);
  const [title, task, check] = row.split("|");
  const category = title.startsWith("Week")
    ? "Consolidation"
    : title.includes("Project") || day >= 111
      ? "Project"
      : topics[week - 1];
  return {
    id: String(day),
    slug: "day-" + day,
    day,
    month,
    week,
    title,
    task,
    check,
    category,
    ...guides[i],
    review: day % 7 === 0 ? weeklyPrompts[week - 1] : undefined,
    objectives: [task, check],
    tags: [category, months[month - 1], title],
    difficulty:
      month === 1 ? "Beginner" : month === 4 ? "Advanced" : "Intermediate",
    minutes:
      day >= 91 ||
      [20, 29, 36, 59, 89].includes(day) ||
      (day % 7 === 0 && day > 14)
        ? 90
        : day >= 15
          ? 75
          : 60,
    status: day <= 42 ? "Guided" : "Self-study",
  };
});
export type Lesson = (typeof lessons)[number];
export const href = (day: number) => "/learn/day-" + day;
