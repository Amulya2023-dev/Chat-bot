from pathlib import Path
from hashlib import md5
from pypdf import PdfReader
from app.config import HR_DOCS_PATH


def load_pdf_text(file_path: str) -> str:
    reader = PdfReader(file_path)
    pages = []

    for page in reader.pages:
        text = page.extract_text()
        if text:
            pages.append(text)

    return "\n".join(pages)


def get_file_hash(file_path: Path) -> str:
    data = file_path.read_bytes()
    return md5(data).hexdigest()


def load_hr_documents():
    docs = []
    folder = Path(HR_DOCS_PATH)

    if not folder.exists():
        raise FileNotFoundError(f"Folder not found: {HR_DOCS_PATH}")

    for file_path in folder.glob("*.pdf"):
        text = load_pdf_text(str(file_path))
        if text.strip():
            docs.append({
                "source": file_path.name,
                "policy_name": file_path.stem.replace("_", " ").title(),
                "content": text,
                "file_hash": get_file_hash(file_path)
            })

    return docs