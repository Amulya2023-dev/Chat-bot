import ollama
from app.config import OLLAMA_MODEL
from app.services.vector_store import search_similar_chunks


def detect_policy_name(query: str) -> str | None:
    q = query.lower()

    if "green card" in q or "permanent residency" in q:
        return "Green Card"
    if "leave" in q:
        return "Leave"
    if "travel" in q:
        return "Travel"

    return None


def build_prompt(query: str, contexts: list[dict]) -> str:
    context_text = "\n\n".join(
        [
            f"Policy Name: {c.get('policy_name')}\n"
            f"Source: {c.get('source')}\n"
            f"Section: {c.get('section_name')}\n"
            f"Content: {c.get('content')}"
            for c in contexts
        ]
    )

    return f"""
You are an HR policy chatbot.

Answer only from the provided context.
Do not mix details from different policies unless the user explicitly asks to compare them.
Include all important conditions, disclaimers, and limitations.
If the exact answer is not available in the context, say that clearly.
Mention the relevant policy name in your answer.

Context:
{context_text}

User question:
{query}
""".strip()


def ask_chatbot(query: str) -> dict:
    policy_filter = detect_policy_name(query)
    print("policy_filter in ask_chatbot:", policy_filter)
    contexts = search_similar_chunks(
        query=query,
        top_k=3,
        filter_policy_name=policy_filter
    )

    if not contexts:
        return {
            "answer": "I could not find relevant policy details for this question.",
            "sources": []
        }

    prompt = build_prompt(query, contexts)

    response = ollama.chat(
        model=OLLAMA_MODEL,
        messages=[{"role": "user", "content": prompt}]
    )

    return {
        "answer": response["message"]["content"],
        "sources": [
            {
                "policy_name": c.get("policy_name"),
                "source": c.get("source"),
                "section_name": c.get("section_name"),
                "similarity": c.get("similarity")
            }
            for c in contexts
        ]
    }