export const labs = [
  {
    code: `ticket = "Please refund my order"
label = "billing" if "refund" in ticket.lower() else "unknown"
print(label)`,
    exercise:
      "Change the input to “Money back please”. Add a second phrase to the rule and test both inputs plus “Hello”.",
    stretch:
      "Return unknown on conflicting intents and write a small decision table.",
    verify: "Both refund phrases print billing. Hello prints unknown.",
    questions: [
      [
        "Did this program learn from data?",
        "No. A person supplied the condition. A trained classifier estimates a decision rule from labeled examples.",
      ],
      [
        "Explain why a fluent reply cannot authorize a refund.",
        "Generation predicts plausible text. Only a trusted policy check against actual order data can establish eligibility.",
      ],
    ],
  },
  {
    code: `def normalize(text):
    return " ".join(text.lower().split())

assert normalize("  RESET   Password ") == "reset password"
print(normalize("  Pay   NOW "))`,
    exercise:
      "Write route(text) using normalize. Return access for reset password and unknown for blank text.",
    stretch:
      "Test tabs, line breaks and mixed case. Keep an unchanged copy for display.",
    verify:
      "Add assertions for a mixed-case reset request and whitespace. Running the file prints pay now without AssertionError.",
    questions: [
      [
        "Why use split without a separator?",
        "It groups runs of whitespace and ignores leading and trailing whitespace. Joining inserts exactly one space.",
      ],
      [
        "When could normalization hurt?",
        "Case-sensitive IDs or code can change meaning. Normalize only the field used for comparison.",
      ],
    ],
  },
  {
    code: `import json
tickets = [
    {"id": 1, "text": "refund", "expected": "billing"},
    {"id": 2, "text": "login", "expected": "access"}
]
payload = json.dumps(tickets)
restored = json.loads(payload)
assert restored == tickets
for row in restored:
    print(row["id"], row["expected"])`,
    exercise:
      "Add an unknown example with id 3. Collect the IDs into a list and compare its length to the length of set(ids).",
    stretch:
      "Reject missing text or an expected label outside the three allowed categories.",
    verify:
      "Three lines appear, ending in 3 unknown. A duplicate ID should fail your uniqueness assertion.",
    questions: [
      [
        "Why keep expected separate from text?",
        "It is the reference answer for scoring. Sending it to the classifier leaks the answer.",
      ],
      [
        "Does valid JSON guarantee a valid ticket?",
        "No. A number alone is valid JSON. Check the required fields and types after parsing.",
      ],
    ],
  },
  {
    code: `from collections import Counter
train = ["billing", "access", "billing"]
fitted = Counter(train).most_common(1)[0][0]

def predict(text):
    return fitted

print(predict("login failed"))`,
    exercise:
      "Add two access examples to train and fit again. Then change only the string passed to predict.",
    stretch:
      "Split six labeled tickets by ID before fitting and assert the two ID sets are disjoint.",
    verify:
      "Initially the prediction is billing. Refitting changes it to access. Changing only the input never changes this baseline.",
    questions: [
      [
        "Which line fits the baseline?",
        "Counting training labels and selecting the most frequent one estimates a parameter from data.",
      ],
      [
        "Why keep such a weak model?",
        "A majority predictor gives a cheap comparison. A complex router can look accurate by ignoring minority classes.",
      ],
    ],
  },
  {
    code: `pairs = [("billing","billing"), ("access","billing"),
         ("access","access"), ("billing","unknown")]
correct = sum(actual == guess for actual, guess in pairs)
fp = sum(a != "billing" and g == "billing" for a, g in pairs)
print(correct / len(pairs), fp)`,
    exercise:
      "Count false negatives for billing. Fix only the access ticket sent to billing and run both versions.",
    stretch:
      "Compute billing precision and recall, handling the case where no billing labels are predicted.",
    verify:
      "Initially accuracy is 0.5 with one false positive and one false negative. The fix raises accuracy to 0.75 and removes the false positive.",
    questions: [
      [
        "Is a missed billing request a false positive for billing?",
        "No. It is a false negative because the true class was billing and the prediction was something else.",
      ],
      [
        "Teach back why accuracy can mislead.",
        "If 95 of 100 tickets are billing, always guessing billing gets 95% while missing every other ticket. Inspect each class.",
      ],
    ],
  },
  {
    code: `def remaining(limit, instructions, history, reply):
    return limit - instructions - history - reply

budget = remaining(1024, 120, 600, 200)
print(budget)
assert budget >= 0`,
    exercise:
      "Add a 130-token question. If it exceeds budget, remove a 60-token old turn and recompute. Never trim the instructions.",
    stretch:
      "Write a function that drops oldest complete turns until the question fits or raises an error.",
    verify:
      "The initial budget is 104. The question exceeds it by 26. Removing the old turn leaves 34 tokens spare after the question.",
    questions: [
      [
        "Can you budget using word count alone?",
        "No. Tokenizers can split words and punctuation differently. Use counts from the selected model and include message formatting.",
      ],
      [
        "Why reserve output space?",
        "When prompt and generation share a context window, a full prompt leaves no space for a reply. Check separate provider limits too.",
      ],
    ],
  },
  {
    code: `def route(text):
    clean = " ".join(text.lower().split())
    if "refund" in clean:
        return "billing"
    return "unknown"

cases = [("REFUND", "billing"), ("money back", "billing"),
         ("hello", "unknown")]
misses = [(x, y) for x, y in cases if route(x) != y]
print(misses)`,
    exercise:
      "Rebuild the router without looking. Add money back and password reset rules. Test a paraphrase, whitespace and a genuinely unrelated message.",
    stretch:
      "Compare against a majority baseline fitted on separate examples. Document the cost of conflicting requests.",
    verify:
      "The starter misses money back. The revised version prints [] on the original cases and passes at least three new assertions.",
    questions: [
      [
        "Why keep the original failure after fixing it?",
        "It becomes a regression test. Later changes should preserve behavior you deliberately added.",
      ],
      [
        "Does a perfect result prove generalization?",
        "No. These examples shaped the rules. Score a separate untouched sample to estimate behavior on new tickets.",
      ],
    ],
  },
];
