export const projects = [
  {
    day: 20,
    title: "Model API classifier",
    tasks: [
      "Send a ticket through a chat API",
      "Validate the label against a schema",
      "Score ten examples",
    ],
    test: "An invalid response goes to manual review. Report accuracy against your rule baseline.",
  },
  {
    day: 29,
    title: "Streaming chatbot",
    tasks: [
      "Store turns per session",
      "Render partial responses",
      "Add cancellation and a timeout",
    ],
    test: "Complete three turns, interrupt the fourth and start a new session with no prior messages.",
  },
  {
    day: 36,
    title: "Local Ollama assistant",
    tasks: [
      "Document model setup and license",
      "Connect a local chat adapter",
      "Measure cold and warm latency",
    ],
    test: "Answer a question offline and display a useful error if the model is missing.",
  },
  {
    day: 59,
    title: "RAG document assistant",
    tasks: [
      "Chunk documents with source IDs",
      "Retrieve ranked passages",
      "Show citations and an abstention path",
    ],
    test: "Verify citations on ten queries and decline an unsupported request.",
  },
  {
    day: 89,
    title: "Human-approved agent",
    tasks: [
      "Validate tool arguments",
      "Bind approval to the proposed action",
      "Record idempotent outcomes",
    ],
    test: "Reject a changed proposal and replay an approved action without a duplicate write.",
  },
  {
    day: 120,
    title: "Production AI capstone",
    tasks: [
      "Define a measurable use case",
      "Build a complete workflow",
      "Test access and failure recovery",
      "Document deployment and rollback",
    ],
    test: "Reproduce a demo from a clean setup. Present held-out results, latency, cost and a failure analysis.",
  },
];
