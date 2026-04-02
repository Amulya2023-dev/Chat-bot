from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import documents, chat
from app.services.pdf_loader import load_hr_documents
from app.services.vector_store import save_chunks_for_document
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="HR GenAI RAG Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents.router, prefix="/documents", tags=["Documents"])
app.include_router(chat.router, prefix="/chat", tags=["Chat"])


@app.on_event("startup")
def startup_ingestion():
    try:
        documents_list = load_hr_documents()

        for document in documents_list:
            result = save_chunks_for_document(document)
            logger.info(
                f"Startup ingestion: source={result['source']} "
                f"status={result['status']} inserted={result['inserted']}"
            )

    except Exception as e:
        logger.exception(f"Startup ingestion failed: {e}")


@app.get("/")
def root():
    return {"message": "HR GenAI backend is running"}


@app.get("/health")
def health_check():
    return {"status": "ok"}