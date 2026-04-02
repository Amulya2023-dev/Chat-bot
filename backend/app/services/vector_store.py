from hashlib import md5
from app.services.embedder import get_embedding
from app.services.supabase_client import supabase


def get_document_by_source(source: str):
    response = (
        supabase.table("documents")
        .select("*")
        .eq("source", source)
        .limit(1)
        .execute()
    )
    data = response.data or []
    return data[0] if data else None


def upsert_document_metadata(source: str, policy_name: str, file_hash: str, chunks_count: int):
    existing = get_document_by_source(source)

    payload = {
        "source": source,
        "policy_name": policy_name,
        "file_hash": file_hash,
        "chunks_count": chunks_count,
    }

    if existing:
        response = (
            supabase.table("documents")
            .update(payload)
            .eq("source", source)
            .execute()
        )
    else:
        response = supabase.table("documents").insert(payload).execute()

    return response.data


def delete_chunks_by_source(source: str):
    supabase.table("hr_policy_chunks").delete().eq("source", source).execute()


def make_chunk_hash(source: str, section_name: str, content: str) -> str:
    raw = f"{source}|{section_name}|{content}"
    return md5(raw.encode("utf-8")).hexdigest()


def save_chunks_for_document(document: dict) -> dict:
    existing = get_document_by_source(document["source"])

    if existing and existing.get("file_hash") == document["file_hash"]:
        return {
            "source": document["source"],
            "policy_name": document["policy_name"],
            "status": "skipped",
            "reason": "already ingested and unchanged",
            "inserted": 0,
        }

    # file changed or first time
    if existing:
        delete_chunks_by_source(document["source"])

    chunks = []
    text = document["content"]
    chunk_size = 1000
    overlap = 150
    start = 0
    idx = 1

    while start < len(text):
        end = start + chunk_size
        chunk = text[start:end]
        section_name = f"chunk_{idx}"
        chunks.append({
            "content": chunk,
            "source": document["source"],
            "policy_name": document["policy_name"],
            "section_name": section_name,
            "chunk_hash": make_chunk_hash(document["source"], section_name, chunk),
            "embedding": get_embedding(chunk)
        })
        start += chunk_size - overlap
        idx += 1

    if chunks:
        supabase.table("hr_policy_chunks").insert(chunks).execute()

    upsert_document_metadata(
        source=document["source"],
        policy_name=document["policy_name"],
        file_hash=document["file_hash"],
        chunks_count=len(chunks),
    )

    return {
        "source": document["source"],
        "policy_name": document["policy_name"],
        "status": "ingested",
        "inserted": len(chunks),
    }


def search_similar_chunks(query: str, top_k: int = 3, filter_policy_name: str | None = None):
    query_embedding = get_embedding(query)

    response = supabase.rpc(
        "match_hr_chunks",
        {
            "query_embedding": query_embedding,
            "match_count": top_k,
            "filter_policy_name": filter_policy_name,
        }
    ).execute()

    return response.data or []