"""Days 100–109. A local fixture, without a production identity provider."""
import os
from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()


class Question(BaseModel):
    text: str = Field(min_length=1)


class Answer(BaseModel):
    answer: str


def lookup():
    return "Collect at Café Luna."


@app.get("/ready")
def ready():
    if os.getenv("MODEL_VERSION", "v1") != "v1":
        raise HTTPException(503, "Unavailable version")
    return {"ready": True}


@app.post("/ask", response_model=Answer)
def ask(question: Question, evidence: str = Depends(lookup)):
    text = evidence if question.text == "pickup" else "No evidence"
    return {"answer": text, "internal": "fixture-only"}


if __name__ == "__main__":
    from fastapi.testclient import TestClient
    client = TestClient(app)
    assert client.post("/ask", json={}).status_code == 422
    assert client.post("/ask", json={"text": "pickup"}).json() == {"answer": lookup()}
    for code in (403, 504):
        def unavailable():
            raise HTTPException(code, "Fixture failure")
        app.dependency_overrides[lookup] = unavailable
        assert client.post("/ask", json={"text": "pickup"}).status_code == code
    app.dependency_overrides.clear()
    assert client.get("/ready").status_code == 200
    os.environ["MODEL_VERSION"] = "bad"
    assert client.get("/ready").status_code == 503
    os.environ["MODEL_VERSION"] = "v1"
    assert client.get("/ready").status_code == 200
    print("filtered, invalid, denied, timeout, ready / unavailable / ready")
