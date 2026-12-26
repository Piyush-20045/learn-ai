export const originalFirstDay = [
  [
    "Did this program learn from data?",
    "No. A person supplied the condition. A trained classifier estimates a decision rule from labeled examples.",
  ],
  [
    "Explain why a fluent reply cannot authorize a refund.",
    "Generation predicts plausible text. Only a trusted policy check against actual order data can establish eligibility.",
  ],
];
export const interviews = [
  [
    "Why does if 'False' take the true branch?",
    "Any nonempty string is truthy. Parse the input against an explicit set of allowed values before branching.",
    "A condition decides which block runs. Check the type of the value driving it.",
  ],
  [
    "A customer ID changes after cleanup. How would you debug it?",
    "Compare each field before and after normalization. Normalize only message text and add a test preserving a mixed-case ID.",
    "Make cleanup a function and preserve the input for display.",
  ],
  [
    "Your API returns a quoted JSON string instead of an array. What happened?",
    "Inspect the parsed type. The producer may have serialized an already encoded payload. Fix the boundary and validate the result.",
    "Serialization moves data across a boundary. Validate its structure when it returns.",
  ],
  [
    "An export grows to 5 GB. Where could memory still grow?",
    "Look for collected results, a large individual line or an unbounded deduplication set. Stream output and bound per-record processing.",
    "Iteration bounds working memory when you also limit retained results.",
  ],
  [
    "Should a batch proceed after one bad ticket?",
    "Isolate a malformed record and report its position. Stop on a broken source or widespread format change to avoid silently losing data.",
    "Handle known input errors narrowly and keep evidence for repair.",
  ],
  [
    "Why did the word-match fix break punctuation?",
    "Whitespace splitting leaves punctuation attached. Add a failing case and define token boundaries before choosing a rule.",
    "Keep the case that originally failed alongside the new edge case.",
  ],
  [
    "A rule passes every example but fails in production. What would you ask for?",
    "Check how examples were selected, inspect failures across categories and keep independent cases for the next evaluation.",
    "A reproducible pipeline turns raw records into predictions and makes misses visible.",
  ],
  [
    "Does adding examples to a chat train the model?",
    "They condition generation within this request. Fitting updates learned parameters. Test the same prompt in a fresh conversation to distinguish the effects.",
    "Fit on training examples and measure on separate cases.",
  ],
  [
    "Which metric matters if a missed urgent ticket is costly?",
    "Prioritize urgent-class recall, then check precision against human review capacity. Estimate the cost of both kinds of error.",
    "Choose metrics around the decision and include the counts behind them.",
  ],
  [
    "A long conversation fails after a provider change. What would you inspect?",
    "Compare tokenizer, chat template, reserved generation space and provider limits. Measure the final formatted request.",
    "Budget the complete request and protect essential context.",
  ],
  [
    "Why does doubling prompt length make dense attention expensive?",
    "Every position can compare against many earlier keys. The number of causal pairs grows roughly fourfold during prefill. Cached decoding reuses earlier keys and values.",
    "A query weights visible values according to key similarity.",
  ],
  [
    "Would greedy decoding prevent an invented refund date?",
    "It can consistently select a wrong token. Retrieve the current policy, verify the date and abstain if evidence is missing.",
    "Decoding controls selection. Evidence determines whether a claim is supported.",
  ],
  [
    "The provider returned HTTP 200. Why did routing fail?",
    "Inspect the JSON structure, content type, allowed label and expected result separately. Add the first failing response as a fixture.",
    "Transport, parsing and task correctness need separate checks.",
  ],
  [
    "Your laptop demo is fast but the first customer waits. How would you investigate?",
    "Compare cold and warm timings, queue delay, input size and output length before deciding whether to keep the model loaded.",
    "Keep replay tests reproducible and measure live inference independently.",
  ],
  [
    "Why add unknown when the product owner wants every ticket assigned?",
    "A forced decision hides ambiguity. Define when to escalate, measure the review workload and compare it with the cost of misrouting.",
    "Write the policy first. Separate the ticket from instructions and reserve the human answer for grading.",
  ],
  [
    "Both prompts score 80%. Which one would you deploy?",
    "Compare the individual errors and their costs. If the predictions match, keep the shorter candidate provisionally and test more boundary cases before release.",
    "Examples cost context. Keep them when independent evaluation shows a useful change.",
  ],
  [
    "A teammate reports a different result for the same prompt. What would you compare?",
    "Compare the serialized requests, ordered examples, model digest and runtime, then the raw outputs and parser versions. Replay the stored output to isolate grading changes.",
    "Version the exact request and save the observation so each change can be investigated.",
  ],
  [
    "The API reports 100% schema compliance, but refunds reach the wrong queue. What would you inspect?",
    "Compare valid predictions against human labels by category. Inspect mixed requests and the exact messages saved for those runs. Schema compliance measures shape, while the confusion counts show routing errors.",
    "A schema defines acceptable responses. The routing policy and reference cases determine whether a response is useful.",
  ],
  [
    "The review queue doubled after a model update. How would you isolate the cause?",
    "Compare rates by reason and model version for similar traffic. Replay saved failures against the old parser. An increase in extra keys suggests a contract change, while valid unknown replies warrant a policy review.",
    "Preserve the reason for every escalation so that human workload and integration failures can be measured independently.",
  ],
  [
    "A classifier gets six of seven valid replies right on ten tickets. Which accuracy would you show the team?",
    "Report 6/10 across all tickets and three invalid replies. The conditional 6/7 helps diagnose label quality but hides the work caused by rejected replies. Count valid unknowns separately when planning manual review.",
    "Keep every ticket in the denominator and measure the work handed to humans.",
  ],
  [
    "A new policy fixes one mixed ticket and breaks one vague ticket. The total score holds steady. What do you do?",
    "Inspect the two decisions by ID and compare the cost of each mistake. Preserve both cases, check for unrelated request changes and test on fresh examples before rollout. If risks and results tie, keep the simpler prompt.",
    "A paired comparison exposes failures that an aggregate score can hide.",
  ],
  [
    "A customer sees another person’s pickup location. How would you investigate?",
    "Reproduce the request with two synthetic sessions and inspect the exact outgoing roles and IDs. Check for shared lists, cache keys and missing ownership checks before blaming generation. Verify that a fresh chat gets no prior turns.",
    "Build each request from the authorized session’s completed turns and one pending question.",
  ],
  [
    "A long receipt pushes the location out of the prompt. Would you summarize the history?",
    "First preserve required instructions and the question. For a precise location I would retain a verified current order record or ask for clarification. Summaries save space but can lose corrections. Count the formatted request again before sending.",
    "A context budget controls size. Check separately whether the retained turns still support an answer.",
  ],
  [
    "The chat works locally but intermittently fails to parse behind a proxy. Which test would you write?",
    "Replay the same raw bytes split at each position, including inside an accented letter, and combine several lines in one read. Check that all partitions yield the same events. Then truncate a frame and require an explicit error.",
    "Frame bytes into complete records before decoding and verify a terminal event.",
  ],
  [
    "Customers see repeated prefixes such as CaCaCafé. Where would you look?",
    "Compare the incoming fragments with the view updates. Append each delta once to a draft. If the view receives cumulative snapshots, replace the displayed text each time. Check the saved answer separately.",
    "Render one evolving draft and save one accepted answer.",
  ],
  [
    "The Stop button clears the screen but text comes back. How would you fix it?",
    "Invalidate the current request ID immediately, cancel the reader and close its response during cleanup. Check the ID again at the point of display. Test with an old callback arriving after a new request starts.",
    "Cancellation frees local resources and an ownership check protects the next draft.",
  ],
  [
    "A thousand clients receive a 503 together. What happens if all retry after exactly 100 ms?",
    "They can overload the service together again. Spread retries with random jitter, respect the server’s minimum wait, cap attempts and stop when the remaining deadline cannot cover another call. Confirm the operation is safe to repeat.",
    "Retry selected transient failures only within a shared time and attempt budget.",
  ],
  [
    "HTTP returned 200 but the user saw half an answer. What evidence would distinguish a timeout from a server error?",
    "Check the last complete event, any in-stream error, elapsed time and local cancellation reason for that attempt. A missing terminal event alone does not identify the cause. Reproduce both failures and verify that neither writes a completed turn.",
    "A successful connection can still carry a failed generation. Keep each attempt separate until completion.",
  ],
  [
    "The cancelled request finishes after its replacement starts. Which line protects history?",
    "After the read returns, compare the attempt token with the session owner before rendering or committing. Test with a late terminal event and assert the replacement owns the only saved pair.",
    "Stopping a reader and authorizing a state update solve different problems.",
  ],
  [
    "Someone ran the verifier and it passed without a chatbot installed. What did they demonstrate?",
    "They ran its bundled transcript. Ask for a clean run of the release, the captured output and the checker invocation with that file. Corrupt one outcome and establish that the checker catches it.",
    "A reproducible release includes setup, a runnable artifact and evidence from that artifact.",
  ],
  [
    "A nearby passage gives a pickup address. Can the assistant promise Sunday collection?",
    "Read the passage under the returned ID. It gives an address only. Ask for a source covering hours or decline the specific claim, and keep the query as an unsupported example.",
    "A vector locates candidate evidence. The passage determines which claims it supports.",
  ],
  [
    "A refactor doubles every query coordinate and rankings change. How would you investigate?",
    "Run the scaling test with the same passage vectors. Log the dot product and both norms. Check for a raw dot product or an omitted norm, then confirm identical ordering and tie handling.",
    "Positive scaling preserves direction, so cosine should preserve the order up to numerical ties.",
  ],
  [
    "Search quality falls after a model upgrade, but vector lengths still match. What would you compare?",
    "Compare corpus text, model tag and digest for indexing and querying. Rebuild a separate index using one pinned encoder and rerun a frozen query set before switching traffic.",
    "Compatible shapes alone cannot establish a shared embedding space.",
  ],
  [
    "The keyword system got a tracking paraphrase right with a score of zero. How can that happen?",
    "Inspect every score and the secondary sort. All three passages tied at zero and O sorted first. Report the hit, then add a paraphrase whose relevant ID sorts last to test the explanation.",
    "Inspect the scores behind a ranking and keep the tie rule reproducible.",
  ],
  [
    "The team removed every false acceptance on the development set. Should the new threshold ship?",
    "At 0.99 one answer is accepted, two supported queries are missed and one unsupported query is declined. Compare those costs with the prior setting and verify the choice on fresh labeled queries using the production encoder.",
    "Choose a retrieval policy using error costs, coverage and evidence from the intended model.",
  ],
  [
    "A customer asks about third-party pickup and the search clears your cutoff. Should you answer?",
    "Inspect O, the selected passage. It explains tracking, so it cannot establish an authorization policy. Decline, record the case and separate this failure from a low retrieval score.",
    "Similarity proposes evidence. Check the specific requested fact before returning a citation.",
  ],
  [
    "Both model cards advertise the same context length. Which model would you put on a laptop?",
    "Apply license and resource constraints, check the installed manifests, and benchmark the feasible candidates with the same local support questions. A larger file earns its place through measured quality at an acceptable latency.",
    "A model card narrows a choice. A deployment decision also needs measurements of the actual artifact.",
  ],
  [
    "The weight estimate is 2.14 GiB but RSS approaches 4 GiB. Is that a leak?",
    "Separate ideal weight payload, packaged size, resident mapped pages and runtime state. Repeat the same request at fixed context and concurrency and observe whether memory stabilizes. One high snapshot cannot establish a leak.",
    "Measure a defined process and workload before attributing memory growth.",
  ],
  [
    "Warm decoding runs at eight tokens per second. Why can an FAQ answer take over three seconds?",
    "Decode rate covers output-token evaluation. The client also waits for loading, input processing and a complete verdict. Time first content and final answer on the same request, then measure retrieval separately.",
    "Report which work each timer includes, alongside an answer-quality check.",
  ],
  [
    "A search hit refers to a passage that no longer has a document. How would you reproduce it?",
    "Try an orphan insert in the same database and inspect the foreign-key definition and transaction. Check whether the report joined on stable source IDs or on text. Reconnect and verify the committed rows.",
    "A durable citation requires source identity and a version you can recover.",
  ],
  [
    "The importer padded a short vector with zeros and the insert succeeded. What would you change?",
    "Reject incompatible dimensions before any padding and keep the declared width in the column type. Compare the encoder digest with the manifest and re-embed stale rows from source text.",
    "Fix the representation at its source before ranking it.",
  ],
  [
    "The SQL and Python top-three sets match but their first answers disagree. What do you inspect?",
    "Compare the query vectors and corpus revision, then list every ID with similarity and distance. Verify the direction of the operator, the order before LIMIT and the tie rule. Reproduce Q1 and the equal-score case.",
    "Keep an exhaustive, ordered reference run before trying an approximate index.",
  ],
];
