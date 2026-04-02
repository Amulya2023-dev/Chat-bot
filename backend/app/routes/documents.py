from fastapi import APIRouter
from app.services.pdf_loader import load_hr_documents
from app.services.vector_store import save_chunks_for_document

router = APIRouter()


@router.post("/ingest")
def ingest_documents():
    documents = load_hr_documents()
    results = []

    for document in documents:
        result = save_chunks_for_document(document)
        results.append(result)

    return {
        "message": "Ingestion completed",
        "results": results
    }