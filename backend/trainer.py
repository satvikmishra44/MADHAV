import os
from typing import List
from PyPDF2 import PdfReader
from tqdm import tqdm
import chromadb
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from chromadb.config import Settings
from google import genai
from dotenv import load_dotenv
import time

def configuration():
    load_dotenv()
    key = os.getenv("GEMINI_API_KEY")
    print(key)
    if not key:
        raise ValueError("Gemini API Key Missing")
    return genai.Client(api_key=key)

load_dotenv()
gemini = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def startChroma(path: str = "./gita_db") -> chromadb.Client:
    os.makedirs(path, exist_ok=True)
    client = chromadb.PersistentClient(path=path, settings=Settings(anonymized_telemetry=False))
    print(f"Chroma Initialised at {path}")
    return client

def textExtraction(path: str):
    with open(path, "rb") as file:
        reader = PdfReader(file)
        start = 24
        end = 499

        print(f"\n Extracting shlokas from pages {start} - {end}")
        texts = []

        # Progress Bar
        for i in tqdm(range(start, end), desc="Extracting Pages", unit="page"):
            page_text = reader.pages[i].extract_text() or ""
            texts.append(page_text)

        print(f"Extracted {len(texts)} pages succesfully")
        return texts

def chunking(texts: List[str]) -> List[Document]:
    print("Starting Chunking...")
    full_text = "\n".join(texts)
    splitter = RecursiveCharacterTextSplitter(chunk_size=1800, chunk_overlap=200)
    docs = splitter.create_documents([full_text])

    for _ in tqdm(docs, desc="Chunking Text", unit="chunk"):
        pass

    print(f"Created {len(docs)} chunks")
    return docs

def create_embeddings(texts: List[str]) -> List[List[float]]:
    '''Generate Embeddings For Each Chunk'''

    print("Generating Embeddings...")
    embeddings = []

    for text in tqdm(texts, desc="Embeddings Chunks", unit="chunk"):

        retry_delay = 5

        while True:
            try:
                r = gemini.models.embed_content(model="gemini-embedding-001", contents=text)
                embeddings.append(r.embeddings[0].values)
                time.sleep(0.5)
                break
            except Exception as e:
                if "RESOURCE_EXHAUSTED" in str(e):
                    print(f"Rate limit hit. Waiting {retry_delay}s before retry...")
                    time.sleep(retry_delay)
                    retry_delay = min(retry_delay * 2, 60)  # exponential backoff up to 60s
                    continue
                else:
                    print(f"⚠️ Embedding Error: {e}")
                    embeddings.append([0.0] * 3072)
                    break

    print("Embeddings Generated")

    return embeddings

def store_vectors(client: chromadb.Client(), docs: List[Document], collection_name="bhagavad_gita"):
    try:
        collection = client.get_or_create_collection(collection_name)
        print("Collection Created Or Found")
    except Exception as e:
        print(f"Error Creating Collection: {e}")
        return

    texts = [d.page_content for d in docs]
    ids = [f"chunk{i}" for i in range(len(docs))]
    embeddings = create_embeddings(texts)

    print("\n Storing Vectors into ChromaDB")

    for i in tqdm(range(len(texts)), desc="Saving To ChromaDB", unit="vector"):
        collection.add(ids=[ids[i]], documents=[texts[i]], embeddings=[embeddings[i]], metadatas=[{"chunk_index": i}],)

    print(f"Stored {collection.count()} vectors succesfully")

def main():
    configuration()

    page_texts = textExtraction("Gita.pdf")
    docs = chunking(page_texts)

    chroma_client = startChroma()
    store_vectors(chroma_client, docs)

if __name__ == '__main__':
    main()