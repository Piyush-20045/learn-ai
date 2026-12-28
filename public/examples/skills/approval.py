"""Days 81–83. In-memory checkpoints survive a pause in this process only."""
from typing import TypedDict
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import StateGraph, START, END
from langgraph.types import Command, interrupt


class State(TypedDict, total=False):
    topic: str
    policy: str
    proposal: str
    result: str


lookups = []


def find_policy(state):
    lookups.append(state["topic"])
    return {"policy": {"refund": "Allow five days."}.get(state["topic"], "")}


def review(state):
    # This node restarts on resume. Keep side effects out of the review step.
    decision = interrupt({"proposal": state["proposal"], "policy": state["policy"]})
    permitted = decision == {"approve": True, "proposal": state["proposal"]}
    return {"result": "approved" if permitted else "blocked"}


builder = StateGraph(State)
builder.add_node("find", find_policy)
builder.add_node("review", review)
builder.add_edge(START, "find")
builder.add_conditional_edges("find", lambda s: "review" if s["policy"] else END)
builder.add_edge("review", END)
graph = builder.compile(checkpointer=InMemorySaver())

for number, topic, approved_text, expected in [
    (1, "gift card", "", "clarify"),
    (2, "refund", "refund O-123 $7", "blocked"),
    (3, "refund", "refund O-123 $5", "approved"),
]:
    config = {"configurable": {"thread_id": str(number)}}
    state = graph.invoke({"topic": topic, "proposal": "refund O-123 $5"}, config)
    if state.get("__interrupt__"):
        decision = {"approve": True, "proposal": approved_text}
        state = graph.invoke(Command(resume=decision), config)
    result = state.get("result", "clarify")
    print(number, result)
    assert result == expected and len(lookups) == number
