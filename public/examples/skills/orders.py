"""Days 61–64. A proposed tool call is data until our registry permits it."""
from langchain.tools import tool
from pydantic import BaseModel, ConfigDict, Field, ValidationError


class Lookup(BaseModel):
    model_config = ConfigDict(extra="forbid")
    order_id: str = Field(pattern=r"^O-[0-9]{3}$")


calls = []


@tool(args_schema=Lookup)
def lookup(order_id: str) -> str:
    """Return the shipping status of one synthetic order."""
    calls.append(order_id)
    return {"O-123": "shipped"}.get(order_id, "missing")


registry = {lookup.name: lookup}


def dispatch(name, arguments):
    if name not in registry:
        return "unknown tool"
    try:
        checked = Lookup.model_validate(arguments)
    except ValidationError:
        return "invalid"
    return registry[name].invoke(checked.model_dump())


proposal = {"name": "lookup", "args": {"order_id": "O-123"}, "id": "call-7"}
print(lookup.args)
assert dispatch("write", proposal["args"]) == "unknown tool"
assert dispatch("lookup", {"order_id": "123"}) == "invalid"
assert dispatch("lookup", {**proposal["args"], "extra": True}) == "invalid"
assert not calls
result = dispatch(proposal["name"], proposal["args"])
print({"role": "tool", "tool_call_id": proposal["id"], "content": result})
assert result == "shipped"
assert dispatch("lookup", {"order_id": "O-999"}) == "missing"
assert calls == ["O-123", "O-999"]
