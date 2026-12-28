"""Day 80. A real LangChain agent with a scripted local model and no network."""
from langchain.agents import create_agent
from langchain.agents.middleware import ToolCallLimitMiddleware
from langchain_core.language_models.chat_models import BaseChatModel
from langchain_core.messages import AIMessage, ToolMessage
from langchain_core.outputs import ChatGeneration, ChatResult


class Replay(BaseChatModel):
    scenario: str

    @property
    def _llm_type(self):
        return "order-replay"

    def bind_tools(self, tools, **kwargs):
        return self  # Proposals below are recorded instead of sampled.

    def _generate(self, messages, stop=None, run_manager=None, **kwargs):
        replies = [m for m in messages if isinstance(m, ToolMessage)]
        if replies and self.scenario == "success":
            message = AIMessage(content=replies[-1].content)
        else:
            number = 123 if self.scenario == "repeat" else 123 + len(replies)
            call = {"name": "lookup", "args": {"order_id": f"O-{number}"},
                    "id": f"call-{len(replies)}"}
            message = AIMessage(content="", tool_calls=[call])
        return ChatResult(generations=[ChatGeneration(message=message)])


def run(scenario):
    seen = []

    def lookup(order_id: str) -> str:
        """Read one order status from a local fixture."""
        if order_id in seen:
            raise ValueError("repeated action")
        seen.append(order_id)
        return {"O-123": "shipped"}.get(order_id, "missing")

    agent = create_agent(Replay(scenario=scenario), tools=[lookup],
                         middleware=[ToolCallLimitMiddleware(run_limit=2, exit_behavior="end")])
    try:
        state = agent.invoke({"messages": [{"role": "user", "content": "Track O-123"}]})
    except ValueError as error:
        if str(error) != "repeated action":
            raise
        assert seen == ["O-123"]
        return "repeat blocked"
    assert len(seen) <= 2
    if len(seen) == 2:
        return "budget reached"
    return state["messages"][-1].content


for case, expected in [("success", "shipped"), ("repeat", "repeat blocked"),
                       ("budget", "budget reached")]:
    result = run(case)
    print(case, result)
    assert result == expected
