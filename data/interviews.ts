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
];
