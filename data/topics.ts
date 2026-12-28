// Each entry points to the first lesson where the skill is used or illustrated.
// Project IDs are the existing milestone days, independent of checklist positions.
type TopicGroup = {
  start: number;
  name: string;
  project: number;
  skills: [day: number, role: "Prerequisite" | "Worked example" | "Optional", topic: string][];
};

export const groups: TopicGroup[] = [
  { start: 1, name: "Python and data", project: 20, skills: [
    [7, "Prerequisite", "Virtual environments"],
    [7, "Worked example", "Git snapshots"],
    [9, "Optional", "pandas DataFrames"],
    [11, "Optional", "NumPy arrays"],
  ] },
  { start: 8, name: "How models learn", project: 20, skills: [
    [8, "Worked example", "Probability and class frequency"],
    [8, "Worked example", "Loss and gradient descent"],
    [11, "Worked example", "Vectors and matrices"],
    [11, "Optional", "Neural networks and hidden layers"],
  ] },
  { start: 15, name: "Prompting and classification", project: 20, skills: [
    [9, "Prerequisite", "Class imbalance"],
    [16, "Worked example", "Training, validation and test splits"],
    [16, "Prerequisite", "Data leakage"],
  ] },
  { start: 22, name: "Conversational apps", project: 29, skills: [
    [22, "Prerequisite", "Session state"],
    [24, "Prerequisite", "HTTP streams"],
    [26, "Worked example", "Async I/O and cancellation"],
  ] },
  { start: 31, name: "Semantic search", project: 36, skills: [
    [11, "Prerequisite", "Dot products"],
    [32, "Worked example", "Vector norms"],
    [35, "Prerequisite", "Similarity thresholds"],
  ] },
  { start: 37, name: "Local models", project: 36, skills: [
    [10, "Prerequisite", "Hugging Face tokenizers"],
    [36, "Worked example", "Hugging Face model cards and inference hardware"],
  ] },
  { start: 40, name: "Vector databases", project: 59, skills: [
    [40, "Prerequisite", "SQL joins"],
    [43, "Worked example", "Indexes and HNSW"],
    [45, "Worked example", "Reciprocal rank fusion"],
  ] },
  { start: 46, name: "Document processing", project: 59, skills: [
    [46, "Worked example", "PDF text extraction and source metadata"],
    [46, "Optional", "OCR for scanned pages"],
  ] },
  { start: 50, name: "Retrieval-augmented generation", project: 59, skills: [
    [52, "Worked example", "Candidate recall and context precision"],
    [57, "Worked example", "Citation accuracy"],
  ] },
  { start: 61, name: "Tools and LangChain", project: 89, skills: [
    [61, "Worked example", "Function calling with LangChain"],
    [62, "Worked example", "Pydantic schemas"],
    [66, "Prerequisite", "Concurrent reads"],
  ] },
  { start: 68, name: "Workflows and memory", project: 89, skills: [
    [71, "Worked example", "State transitions"],
    [72, "Prerequisite", "Thread identity"],
    [74, "Prerequisite", "Event logs"],
  ] },
  { start: 75, name: "Model Context Protocol", project: 89, skills: [
    [75, "Worked example", "JSON-RPC and transports"],
    [77, "Worked example", "Capability negotiation and discovery"],
  ] },
  { start: 80, name: "Agents and LangGraph", project: 89, skills: [
    [81, "Worked example", "Graph nodes and conditional edges"],
    [83, "Optional", "Multi-agent handoffs"],
  ] },
  { start: 91, name: "Quality and safety", project: 120, skills: [
    [91, "Worked example", "Sampling bias"],
    [93, "Worked example", "Evaluator agreement"],
    [98, "Prerequisite", "Authorization checks"],
  ] },
  { start: 100, name: "APIs and deployment", project: 120, skills: [
    [101, "Worked example", "Queues and rate limits"],
    [107, "Prerequisite", "Distributed tracing"],
    [108, "Prerequisite", "CI/CD"],
    [109, "Worked example", "Docker and rollback"],
  ] },
  { start: 111, name: "Capstone and interviews", project: 120, skills: [
    [110, "Prerequisite", "Architecture diagrams"],
    [119, "Worked example", "Tradeoffs and incident reviews"],
  ] },
];
