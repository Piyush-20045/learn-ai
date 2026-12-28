"""Day 70. Local prompt construction with an explicit stop before drafting."""
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableLambda

policies = {"refund": "Allow five days."}
prompt = ChatPromptTemplate.from_template("Explain this policy: {policy}")
drafts = []


def extract(ticket):
    return ticket.strip().lower()


def draft(policy):
    if policy is None:
        return "clarify"
    message = prompt.invoke({"policy": policy}).to_messages()[0].content
    drafts.append(message)
    return message


chain = RunnableLambda(extract) | RunnableLambda(policies.get) | RunnableLambda(draft)
print(chain.invoke(" Refund "))
print(chain.invoke("gift card"))
assert drafts == ["Explain this policy: Allow five days."]
