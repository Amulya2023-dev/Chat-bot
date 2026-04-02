from typing import List, Dict


def chunk_text(text: str, chunk_size: int = 1000, overlap: int = 150) -> List[str]:
    chunks = []
    start = 0
    n = len(text)

    while start < n:
        end = start + chunk_size
        chunks.append(text[start:end])
        start += chunk_size - overlap

    return chunks


def chunk_documents(documents: List[Dict]) -> List[Dict]:
    rows = []

    for doc in documents:
        chunks = chunk_text(doc["content"])
        for idx, chunk in enumerate(chunks):
            rows.append({
                "content": chunk,
                "source": doc["source"],
                "policy_name": doc["policy_name"],
                "section_name": f"chunk_{idx + 1}",
                "file_hash": doc["file_hash"]
            })

    return rows